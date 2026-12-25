var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n)),l=o((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,ne());else{var t=n(l);t!==null&&ie(x,t.startTime-e)}}}var S=!1,C=-1,ee=5,w=-1;function te(){return g?!0:!(e.unstable_now()-w<ee)}function T(){if(g=!1,S){var t=e.unstable_now();w=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&te());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ie(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ne():S=!1}}}var ne;if(typeof y==`function`)ne=function(){y(T)};else if(typeof MessageChannel<`u`){var E=new MessageChannel,re=E.port2;E.port1.onmessage=T,ne=function(){re.postMessage(null)}}else ne=function(){_(T,0)};function ie(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):ee=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,ie(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,ne()))),r},e.unstable_shouldYield=te,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var S=x.prototype=new b;S.constructor=x,_(S,y.prototype),S.isPureReactComponent=!0;var C=Array.isArray;function ee(){}var w={H:null,A:null,T:null,S:null},te=Object.prototype.hasOwnProperty;function T(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ne(e,t){return T(e.type,t,e.props)}function E(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function re(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var ie=/\/+/g;function ae(e,t){return typeof e==`object`&&e&&e.key!=null?re(``+e.key):t.toString(36)}function oe(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(ee,ee):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function se(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,se(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+ae(e,0):a,C(o)?(i=``,c!=null&&(i=c.replace(ie,`$&/`)+`/`),se(o,r,i,``,function(e){return e})):o!=null&&(E(o)&&(o=ne(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ie,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(C(e))for(var u=0;u<e.length;u++)a=e[u],s=l+ae(a,u),c+=se(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+ae(a,u++),c+=se(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return se(oe(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ce(e,t,n){if(e==null)return e;var r=[],i=0;return se(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function le(e){if(e._status===-1){var t=e._result,n=t();n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t,n.status===void 0&&(n.status=`fulfilled`,n.value=t))},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t,n.status===void 0&&(n.status=`rejected`,n.reason=t))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var ue=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function de(e){var t=w.T,n={};n.types=t===null?null:t.types,w.T=n;try{var r=e(),i=w.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(ee,ue)}catch(e){ue(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),w.T=t}}function fe(e){var t=w.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else de(fe.bind(null,e))}var pe={map:ce,forEach:function(e,t,n){ce(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ce(e,function(){t++}),t},toArray:function(e){return ce(e,function(e){return e})||[]},only:function(e){if(!E(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=pe,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return w.H.useMemoCache(e)}},e.addTransitionType=fe,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!te.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return T(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)te.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return T(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=E,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:le}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=de,e.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},e.use=function(e){return w.H.use(e)},e.useActionState=function(e,t,n){return w.H.useActionState(e,t,n)},e.useCallback=function(e,t){return w.H.useCallback(e,t)},e.useContext=function(e){return w.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return w.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return w.H.useEffect(e,t)},e.useEffectEvent=function(e){return w.H.useEffectEvent(e)},e.useId=function(){return w.H.useId()},e.useImperativeHandle=function(e,t,n){return w.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return w.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return w.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return w.H.useMemo(e,t)},e.useOptimistic=function(e,t){return w.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return w.H.useReducer(e,t,n)},e.useRef=function(e){return w.H.useRef(e)},e.useState=function(e){return w.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return w.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return w.H.useTransition()},e.version=`19.3.0`})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=f();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`);function c(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}var l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function u(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return c(e,t,null,r)},e.flushSync=function(e){var t=l.T,n=i.p;try{if(l.T=null,i.p=2,e)return e()}finally{l.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=u(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=u(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.0`})),m=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=u(),n=f(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var x=null,S=null;function C(e,t,n){return e===n||e===t&&(x=e,!0)}function ee(e,t,n){return e===n?(S=e,!1):e===t&&(S!==null&&(x=e),!0)}function w(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function te(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var T=Object.assign,ne=Symbol.for(`react.element`),E=Symbol.for(`react.transitional.element`),re=Symbol.for(`react.portal`),ie=Symbol.for(`react.fragment`),ae=Symbol.for(`react.strict_mode`),oe=Symbol.for(`react.profiler`),se=Symbol.for(`react.consumer`),ce=Symbol.for(`react.context`),le=Symbol.for(`react.forward_ref`),ue=Symbol.for(`react.suspense`),de=Symbol.for(`react.suspense_list`),fe=Symbol.for(`react.memo`),pe=Symbol.for(`react.lazy`),me=Symbol.for(`react.activity`),he=Symbol.for(`react.legacy_hidden`),ge=Symbol.for(`react.memo_cache_sentinel`),_e=Symbol.for(`react.view_transition`),ve=Symbol.for(`react.recoverable`),ye=Symbol.iterator;function be(e){return typeof e!=`object`||!e?null:(e=ye&&e[ye]||e[`@@iterator`],typeof e==`function`?e:null)}var xe=Symbol.for(`react.client.reference`);function Se(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===xe?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case ie:return`Fragment`;case oe:return`Profiler`;case ae:return`StrictMode`;case ue:return`Suspense`;case de:return`SuspenseList`;case me:return`Activity`;case _e:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case re:return`Portal`;case ce:return e.displayName||`Context`;case se:return(e._context.displayName||`Context`)+`.Consumer`;case le:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case fe:return t=e.displayName||null,t===null?Se(e.type)||`Memo`:t;case pe:t=e._payload,e=e._init;try{return Se(e(t))}catch{}}return null}var Ce=Array.isArray,D=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,we=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Te={pending:!1,data:null,method:null,action:null},Ee=[],De=-1;function Oe(e){return{current:e}}function ke(e){0>De||(e.current=Ee[De],Ee[De]=null,De--)}function Ae(e,t){De++,Ee[De]=e.current,e.current=t}var je=Oe(null),Me=Oe(null),Ne=Oe(null),Pe=Oe(null);function Fe(e,t){switch(Ae(Ne,t),Ae(Me,e),Ae(je,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?dp(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=dp(t),e=$(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}ke(je),Ae(je,e)}function Ie(){ke(je),ke(Me),ke(Ne)}function Le(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,Ae(Pe,e)),t=je.current;var n=$(t,e.type);t!==n&&(Ae(Me,e),Ae(je,n))}function Re(e){Me.current===e&&(ke(je),ke(Me)),Pe.current===e&&(ke(Pe),sh._currentValue=Te)}var ze,Be;function Ve(e){if(ze===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);ze=t&&t[1]||``,Be=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+ze+e+Be}var He=!1;function Ue(e,t){if(!e||He)return``;He=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{He=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Ve(n):``}function We(e,t){switch(e.tag){case 26:case 27:case 5:return Ve(e.type);case 16:return Ve(`Lazy`);case 13:return e.child!==t&&t!==null?Ve(`Suspense Fallback`):Ve(`Suspense`);case 19:return Ve(`SuspenseList`);case 0:case 15:return Ue(e.type,!1);case 11:return Ue(e.type.render,!1);case 1:return Ue(e.type,!0);case 31:return Ve(`Activity`);case 30:return Ve(`ViewTransition`);default:return``}}function Ge(e){try{var t=``,n=null;do t+=We(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Ke=Object.prototype.hasOwnProperty,qe=t.unstable_scheduleCallback,Je=t.unstable_cancelCallback,Ye=t.unstable_shouldYield,Xe=t.unstable_requestPaint,Ze=t.unstable_now,Qe=t.unstable_getCurrentPriorityLevel,$e=t.unstable_ImmediatePriority,et=t.unstable_UserBlockingPriority,tt=t.unstable_NormalPriority,nt=t.unstable_LowPriority,rt=t.unstable_IdlePriority,it=t.log,at=t.unstable_setDisableYieldValue,ot=null,st=null;function ct(e){if(typeof it==`function`&&at(e),st&&typeof st.setStrictMode==`function`)try{st.setStrictMode(ot,e)}catch{}}var lt=Math.clz32?Math.clz32:ft,ut=Math.log,dt=Math.LN2;function ft(e){return e>>>=0,e===0?32:31-(ut(e)/dt|0)|0}var pt=256,mt=262144,ht=4194304;function gt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function _t(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=gt(n))):i=gt(o):i=gt(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=gt(n))):i=gt(o)):i=gt(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function vt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function yt(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-lt(n),i=1<<r;t|=e[r],n&=~i}return t}function bt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function xt(){var e=ht;return ht<<=1,!(ht&62914560)&&(ht=4194304),e}function St(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Ct(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function wt(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-lt(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&Tt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function Tt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-lt(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function Et(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-lt(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function Dt(e,t){var n=t&-t;return n=n&42?1:Ot(n),(n&(e.suspendedLanes|t))===0?n:0}function Ot(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function kt(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function At(){var e=we.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function jt(e,t){var n=we.p;try{return we.p=e,t()}finally{we.p=n}}var Mt=Math.random().toString(36).slice(2),Nt=`__reactFiber$`+Mt,Pt=`__reactProps$`+Mt,Ft=`__reactContainer$`+Mt,It=`__reactEvents$`+Mt,Lt=`__reactListeners$`+Mt,Rt=`__reactHandles$`+Mt,zt=`__reactResources$`+Mt,Bt=`__reactMarker$`+Mt,Vt=`__reactLoad$`+Mt;function Ht(e){delete e[Nt],delete e[Pt],delete e[Lt],delete e[Rt]}function Ut(e){var t;if(t=e[Nt])return t;for(var n=e.parentNode;n;){if(t=n[Ft]||n[Nt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[Nt])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Wt(e){if(e=e[Nt]||e[Ft]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Gt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Kt(e){var t=e[zt];return t||=e[zt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function qt(e){e[Bt]=!0}function Jt(e){e[Vt]=void 0}var Yt=new Set,Xt={};function Zt(e,t){Qt(e,t),Qt(e+`Capture`,t)}function Qt(e,t){for(Xt[e]=t,e=0;e<t.length;e++)Yt.add(t[e])}var $t=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),en={},tn={};function nn(e){return Ke.call(tn,e)?!0:Ke.call(en,e)?!1:$t.test(e)?tn[e]=!0:(en[e]=!0,!1)}var rn=!1;function an(){var e=rn;return rn=!1,e}function on(e,t,n){if(nn(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function sn(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function cn(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function ln(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function un(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function dn(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function fn(e){if(!e._valueTracker){var t=un(e)?`checked`:`value`;e._valueTracker=dn(e,t,``+e[t])}}function pn(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=un(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var mn=/[\n"\\]/g;function hn(e){return e.replace(mn,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function gn(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+ln(t)):e.value!==``+ln(t)&&(e.value=``+ln(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):vn(e,ln(n)):o===`number`&&e.value==t?vn(e,ln(e.value)):vn(e,ln(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+ln(s):e.removeAttribute(`name`)}function _n(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){fn(e);return}n=n==null?``:``+ln(n),t=t==null?n:``+ln(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),fn(e)}function vn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function yn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+ln(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function bn(e,t,n){if(t!=null&&(t=``+ln(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n==null?``:``+ln(n)}function xn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(Ce(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=ln(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),fn(e)}function Sn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Cn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function wn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||Cn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function Tn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,rn=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(wn(e,a,r),rn=!0)}else for(var o in t)t.hasOwnProperty(o)&&wn(e,o,t[o])}function En(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var Dn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),On=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function kn(e){return On.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function An(){}var jn=null;function Mn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Nn=null,Pn=null;function Fn(e){var t=Wt(e);if(t&&(e=t.stateNode)){var n=e[Pt]||null;a:switch(e=t.stateNode,t.type){case`input`:if(gn(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+hn(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[Pt]||null;if(!a)throw Error(i(90));gn(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&pn(r)}break a;case`textarea`:bn(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&yn(e,!!n.multiple,t,!1)}}}var In=!1;function Ln(e,t,n){if(In)return e(t,n);In=!0;try{return e(t)}finally{if(In=!1,(Nn!==null||Pn!==null)&&(Bd(),Nn&&(t=Nn,e=Pn,Pn=Nn=null,Fn(t),e)))for(t=0;t<e.length;t++)Fn(e[t])}}function Rn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Pt]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var zn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Bn=!1;if(zn)try{var Vn={};Object.defineProperty(Vn,"passive",{get:function(){Bn=!0}}),window.addEventListener(`test`,Vn,Vn),window.removeEventListener(`test`,Vn,Vn)}catch{Bn=!1}var Hn=null,Un=null,Wn=null;function Gn(){if(Wn)return Wn;var e,t=Un,n=t.length,r,i=`value`in Hn?Hn.value:Hn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Wn=i.slice(e,1<r?1-r:void 0)}function Kn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function O(){return!0}function qn(){return!1}function Jn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?O:qn,this.isPropagationStopped=qn,this}return T(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=O)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=O)},persist:function(){},isPersistent:O}),t}var Yn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Xn=Jn(Yn),Zn=T({},Yn,{view:0,detail:0}),Qn=Jn(Zn),$n,er,tr,nr=T({},Zn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:pr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==tr&&(tr&&e.type===`mousemove`?($n=e.screenX-tr.screenX,er=e.screenY-tr.screenY):er=$n=0,tr=e),$n)},movementY:function(e){return`movementY`in e?e.movementY:er}}),rr=Jn(nr),ir=Jn(T({},nr,{dataTransfer:0})),ar=Jn(T({},Zn,{relatedTarget:0})),or=Jn(T({},Yn,{animationName:0,elapsedTime:0,pseudoElement:0})),sr=Jn(T({},Yn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),cr=Jn(T({},Yn,{data:0})),lr={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},ur={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},dr={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function fr(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=dr[e])?!!t[e]:!1}function pr(){return fr}var mr=Jn(T({},Zn,{key:function(e){if(e.key){var t=lr[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Kn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?ur[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:pr,charCode:function(e){return e.type===`keypress`?Kn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Kn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),hr=Jn(T({},nr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),gr=Jn(T({},Yn,{submitter:0})),_r=Jn(T({},Zn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:pr})),vr=Jn(T({},Yn,{propertyName:0,elapsedTime:0,pseudoElement:0})),yr=Jn(T({},nr,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),br=Jn(T({},Yn,{newState:0,oldState:0,source:0})),xr=[9,13,27,32],Sr=zn&&`CompositionEvent`in window,Cr=null;zn&&`documentMode`in document&&(Cr=document.documentMode);var wr=zn&&`TextEvent`in window&&!Cr,Tr=zn&&(!Sr||Cr&&8<Cr&&11>=Cr),Er=` `,Dr=!1;function Or(e,t){switch(e){case`keyup`:return xr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function kr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var k=!1;function Ar(e,t){switch(e){case`compositionend`:return kr(t);case`keypress`:return t.which===32?(Dr=!0,Er):null;case`textInput`:return e=t.data,e===Er&&Dr?null:e;default:return null}}function jr(e,t){if(k)return e===`compositionend`||!Sr&&Or(e,t)?(e=Gn(),Wn=Un=Hn=null,k=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return Tr&&t.locale!==`ko`?null:t.data;default:return null}}var Mr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function A(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!Mr[e.type]:t===`textarea`}function Nr(e,t,n,r){Nn?Pn?Pn.push(r):Pn=[r]:Nn=r,t=Jf(t,`onChange`),0<t.length&&(n=new Xn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Pr=null,Fr=null;function Ir(e){Vf(e,0)}function Lr(e){if(pn(Gt(e)))return e}function Rr(e,t){if(e===`change`)return t}var zr=!1;if(zn){var Br;if(zn){var Vr=`oninput`in document;if(!Vr){var Hr=document.createElement(`div`);Hr.setAttribute(`oninput`,`return;`),Vr=typeof Hr.oninput==`function`}Br=Vr}else Br=!1;zr=Br&&(!document.documentMode||9<document.documentMode)}function Ur(){Pr&&(Pr.detachEvent(`onpropertychange`,Wr),Fr=Pr=null)}function Wr(e){if(e.propertyName===`value`&&Lr(Fr)){var t=[];Nr(t,Fr,e,Mn(e)),Ln(Ir,t)}}function Gr(e,t,n){e===`focusin`?(Ur(),Pr=t,Fr=n,Pr.attachEvent(`onpropertychange`,Wr)):e===`focusout`&&Ur()}function Kr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Lr(Fr)}function qr(e,t){if(e===`click`)return Lr(t)}function Jr(e,t){if(e===`input`||e===`change`)return Lr(t)}function Yr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Xr=typeof Object.is==`function`?Object.is:Yr;function Zr(e,t){if(Xr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Ke.call(t,i)||!Xr(e[i],t[i]))return!1}return!0}function Qr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function $r(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ei(e,t){var n=$r(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=$r(n)}}function ti(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ti(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ni(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Qr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Qr(e.document)}return t}function ri(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var ii=zn&&`documentMode`in document&&11>=document.documentMode,ai=null,oi=null,si=null,ci=!1;function li(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ci||ai==null||ai!==Qr(r)||(r=ai,`selectionStart`in r&&ri(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),si&&Zr(si,r)||(si=r,r=Jf(oi,`onSelect`),0<r.length&&(t=new Xn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=ai)))}function ui(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var di={animationend:ui(`Animation`,`AnimationEnd`),animationiteration:ui(`Animation`,`AnimationIteration`),animationstart:ui(`Animation`,`AnimationStart`),transitionrun:ui(`Transition`,`TransitionRun`),transitionstart:ui(`Transition`,`TransitionStart`),transitioncancel:ui(`Transition`,`TransitionCancel`),transitionend:ui(`Transition`,`TransitionEnd`)},fi={},pi={};zn&&(pi=document.createElement(`div`).style,`AnimationEvent`in window||(delete di.animationend.animation,delete di.animationiteration.animation,delete di.animationstart.animation),`TransitionEvent`in window||delete di.transitionend.transition);function mi(e){if(fi[e])return fi[e];if(!di[e])return e;var t=di[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in pi)return fi[e]=t[n];return e}var hi=mi(`animationend`),gi=mi(`animationiteration`),_i=mi(`animationstart`),vi=mi(`transitionrun`),yi=mi(`transitionstart`),bi=mi(`transitioncancel`),xi=mi(`transitionend`),Si=new Map,Ci=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);Ci.push(`scrollEnd`);function wi(e,t){Si.set(e,t),Zt(t,[e])}var Ti=0;function Ei(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=xd.identifierPrefix;var n=Ti++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function Di(e){if(e==null||typeof e==`string`)return e;var t=null,n=kd;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function Oi(e,t){return e=Di(e),t=Di(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var ki=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Ai=[],ji=0,Mi=0;function Ni(){for(var e=ji,t=Mi=ji=0;t<e;){var n=Ai[t];Ai[t++]=null;var r=Ai[t];Ai[t++]=null;var i=Ai[t];Ai[t++]=null;var a=Ai[t];if(Ai[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Li(n,i,a)}}function Pi(e,t,n,r){Ai[ji++]=e,Ai[ji++]=t,Ai[ji++]=n,Ai[ji++]=r,Mi|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Fi(e,t,n,r){return Pi(e,t,n,r),Ri(e)}function Ii(e,t){return Pi(e,null,null,t),Ri(e)}function Li(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-lt(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Ri(e){if(50<Ad)throw Ad=0,jd=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var zi={};function Bi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Vi(e,t,n,r){return new Bi(e,t,n,r)}function Hi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ui(e,t){var n=e.alternate;return n===null?(n=Vi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Wi(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Gi(e,t,n,r,a,o){var s=0;if(r=e,typeof r==`function`)Hi(r)&&(s=1);else if(typeof r==`string`)s=qm(e,n,je.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(r){case me:return e=Vi(31,n,t,a),e.elementType=me,e.lanes=o,e;case ie:return Ki(n.children,a,o,t);case ae:s=8,a|=24;break;case oe:return e=Vi(12,n,t,a|2),e.elementType=oe,e.lanes=o,e;case ue:return e=Vi(13,n,t,a),e.elementType=ue,e.lanes=o,e;case de:return e=Vi(19,n,t,a),e.elementType=de,e.lanes=o,e;case he:case _e:return e=a|32,e=Vi(30,n,t,e),e.elementType=_e,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case ce:s=10;break a;case se:s=9;break a;case le:s=11;break a;case fe:s=14;break a;case pe:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=Vi(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function Ki(e,t,n,r){return e=Vi(7,e,r,t),e.lanes=n,e}function qi(e,t,n){return e=Vi(6,e,null,t),e.lanes=n,e}function Ji(e){var t=Vi(18,null,null,0);return t.stateNode=e,t}function Yi(e,t,n){return t=Vi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Xi=new WeakMap;function Zi(e,t){if(typeof e==`object`&&e){var n=Xi.get(e);return n===void 0?(t={value:e,source:t,stack:Ge(t)},Xi.set(e,t),t):n}return{value:e,source:t,stack:Ge(t)}}var Qi=[],$i=0,ea=null,ta=0,na=[],ra=0,ia=null,aa=1,oa=``;function sa(e,t){Qi[$i++]=ta,Qi[$i++]=ea,ea=e,ta=t}function ca(e,t,n){na[ra++]=aa,na[ra++]=oa,na[ra++]=ia,ia=e;var r=aa;e=oa;var i=32-lt(r)-1;r&=~(1<<i),n+=1;var a=32-lt(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,aa=1<<32-lt(t)+i|n<<i|r,oa=a+e}else aa=1<<a|n<<i|r,oa=e}function la(e){e.return!==null&&(sa(e,1),ca(e,1,0))}function ua(e){for(;e===ea;)ea=Qi[--$i],Qi[$i]=null,ta=Qi[--$i],Qi[$i]=null;for(;e===ia;)ia=na[--ra],na[ra]=null,oa=na[--ra],na[ra]=null,aa=na[--ra],na[ra]=null}function da(e,t){na[ra++]=aa,na[ra++]=oa,na[ra++]=ia,aa=t.id,oa=t.overflow,ia=e}var fa=null,pa=null,j=!1,ma=null,ha=!1,ga=Error(i(519));function _a(e){throw Ca(Zi(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),ga}function va(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[Nt]=e,t[Pt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),_n(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),xn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=An),t=!0):t=!1,t||_a(e,!0)}function ya(e){for(fa=e.return;fa;)switch(fa.tag){case 5:case 31:case 13:ha=!1;return;case 27:case 3:ha=!0;return;default:fa=fa.return}}function ba(e){if(e!==fa)return!1;if(!j)return ya(e),j=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&pa&&_a(e),ya(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));pa=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));pa=dm(e)}else t===27?(t=pa,Sp(e.type)?(e=um,um=null,pa=e):pa=t):pa=fa?lm(e.stateNode.nextSibling):null;return!0}function xa(){pa=fa=null,j=!1}function Sa(){var e=ma;return e!==null&&(pd===null?pd=e:pd.push.apply(pd,e),ma=null),e}function Ca(e){ma===null?ma=[e]:ma.push(e)}var M=Oe(null),wa=null,Ta=null;function Ea(e,t,n){Ae(M,t._currentValue),t._currentValue=n}function Da(e){e._currentValue=M.current,ke(M)}function Oa(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function ka(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),Oa(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),Oa(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),Oa(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function Aa(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Xr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===Pe.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}a=a.return}return e!==null&&ka(t,e,n,r),t.flags|=262144,e!==null}function ja(e){for(e=e.firstContext;e!==null;){if(!Xr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ma(e){wa=e,Ta=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Na(e){return Fa(wa,e)}function Pa(e,t){return wa===null&&Ma(e),Fa(e,t)}function Fa(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Ta===null){if(e===null)throw Error(i(308));Ta=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ta=Ta.next=t;return n}var Ia=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},La=t.unstable_scheduleCallback,Ra=t.unstable_NormalPriority,za={$$typeof:ce,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ba(){return{controller:new Ia,data:new Map,refCount:0}}function Va(e){e.refCount--,e.refCount===0&&La(Ra,function(){e.controller.abort()})}function Ha(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Ua=null;function Wa(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ga=null,Ka=0,qa=0,Ja=null;function Ya(e,t){if(Ga===null){var n=Ga=[];Ka=0,qa=Pf(),Ja={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Ka++,t.then(Xa,Xa),t}function Xa(){if(--Ka===0&&(Ua=null,Ga!==null)){Ja!==null&&(Ja.status=`fulfilled`);var e=Ga;Ga=null,qa=0,Ja=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Za(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Qa=D.S;D.S=function(e,t){if(gd=Ze(),typeof t==`object`&&t&&typeof t.then==`function`&&Ya(e,t),Ua!==null)for(var n=bf;n!==null;)Ha(n,Ua),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Ha(r,n),r=r.next;if(qa!==0){r=Ua,r===null&&(r=Ua=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Qa!==null&&Qa(e,t)};var $a=Oe(null);function eo(){var e=$a.current;return e===null?rd.pooledCache:e}function to(e,t){t===null?Ae($a,$a.current):Ae($a,t.pool)}function no(){var e=eo();return e===null?null:{parent:za._currentValue,pool:e}}var ro=Error(i(460)),io=Error(i(474)),ao=Error(i(542)),oo={then:function(){}};function so(e){return e=e.status,e===`fulfilled`||e===`rejected`}function co(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(An,An),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,po(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(An,An);else{if(e=rd,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,po(e),e}throw uo=t,ro}}function lo(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(uo=e,ro):e}}var uo=null;function fo(){if(uo===null)throw Error(i(459));var e=uo;return uo=null,e}function po(e){if(e===ro||e===ao)throw Error(i(483))}var mo=null,ho=0;function go(e){var t=ho;return ho+=1,mo===null&&(mo=[]),co(mo,e,t)}function _o(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function vo(e,t){throw t.$$typeof===ne?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function yo(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=Ui(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=134217730,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=134217730),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=qi(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===ie?(e=d(e,t,n.props.children,r,n.key),_o(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===pe&&lo(i)===t.type)?(t=a(t,n.props),_o(t,n),t.return=e,t):(t=Gi(n.type,n.key,n.props,null,e.mode,r),_o(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Yi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=Ki(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=qi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case E:return n=Gi(t.type,t.key,t.props,null,e.mode,n),_o(n,t),n.return=e,n;case re:return t=Yi(t,e.mode,n),t.return=e,t;case pe:return t=lo(t),f(e,t,n)}if(Ce(t)||be(t))return t=Ki(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,go(t),n);if(t.$$typeof===ce)return f(e,Pa(e,t),n);vo(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case E:return n.key===i?l(e,t,n,r):null;case re:return n.key===i?u(e,t,n,r):null;case pe:return n=lo(n),p(e,t,n,r)}if(Ce(n)||be(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,go(n),r);if(n.$$typeof===ce)return p(e,t,Pa(e,n),r);vo(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case E:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case re:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case pe:return r=lo(r),m(e,t,n,r,i)}if(Ce(r)||be(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,go(r),i);if(r.$$typeof===ce)return m(e,t,n,Pa(t,r),i);vo(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),j&&sa(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return j&&sa(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),j&&sa(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),j&&sa(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return j&&sa(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),j&&sa(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===ie&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case E:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===ie){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),_o(c,o),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===pe&&lo(l)===r.type){n(e,r.sibling),c=a(r,o.props),_o(c,o),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}o.type===ie?(c=Ki(o.props.children,e.mode,c,o.key),_o(c,o),c.return=e,e=c):(c=Gi(o.type,o.key,o.props,null,e.mode,c),_o(c,o),c.return=e,e=c)}return s(e);case re:a:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}c=Yi(o,e.mode,c),c.return=e,e=c}return s(e);case pe:return o=lo(o),_(e,r,o,c)}if(Ce(o))return h(e,r,o,c);if(be(o)){if(l=be(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,go(o),c);if(o.$$typeof===ce)return _(e,r,Pa(e,o),c);vo(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=qi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{ho=0;var i=_(e,t,n,r);return mo=null,i}catch(t){if(t===ro||t===ao)throw t;var a=Vi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var bo=yo(!0),xo=yo(!1),So=!1;function Co(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function wo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function To(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Eo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,nd&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Ri(e),Li(e,null,n),t}return Pi(e,r,t,n),Ri(e)}function Do(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Et(e,n)}}function Oo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var ko=!1;function Ao(){if(ko){var e=Ja;if(e!==null)throw e}}function jo(e,t,n,r){ko=!1;var i=e.updateQueue;So=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(G&f)===f:(r&f)===f){f!==0&&f===qa&&(ko=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break a;d=T({},d,f);break a;case 2:So=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),Y|=o,e.lanes=o,e.memoizedState=d}}function Mo(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function No(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Mo(n[e],t)}var Po=Oe(null),Fo=Oe(0);function Io(e,t){e=od,Ae(Fo,e),Ae(Po,t),od=e|t.baseLanes}function Lo(){Ae(Fo,od),Ae(Po,Po.current)}function Ro(){od=Fo.current,ke(Po),ke(Fo)}var zo=Oe(null),Bo=null;function Vo(e){var t=e.alternate;Ae(N,N.current&1),Ae(zo,e),Bo===null&&(t===null||Po.current!==null||t.memoizedState!==null)&&(Bo=e)}function Ho(e){Ae(N,N.current),Ae(zo,e),Bo===null&&(Bo=e)}function Uo(e){e.tag===22?(Ae(N,N.current),Ae(zo,e),Bo===null&&(Bo=e)):Wo()}function Wo(){Ae(N,N.current),Ae(zo,zo.current)}function Go(e){ke(zo),Bo===e&&(Bo=null),ke(N)}var N=Oe(0);function P(e,t){Ae(zo,zo.current),Ae(N,t)}function Ko(e){ke(N),ke(zo),Bo===e&&(Bo=null)}function qo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Jo=0,F=null,I=null,Yo=null,Xo=!1,Zo=!1,Qo=!1,$o=0,es=0,ts=null,ns=0;function rs(){throw Error(i(321))}function is(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Xr(e[n],t[n]))return!1;return!0}function as(e,t,n,r,i,a){return Jo=a,F=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,D.H=e===null||e.memoizedState===null?xc:Sc,Qo=!1,a=n(r,i),Qo=!1,Zo&&(a=ss(t,n,r,i)),os(e),a}function os(e){D.H=bc;var t=I!==null&&I.next!==null;if(Jo=0,Yo=I=F=null,Xo=!1,es=0,ts=null,t)throw Error(i(300));e===null||zc||(e=e.dependencies,e!==null&&ja(e)&&(zc=!0))}function ss(e,t,n,r){F=e;var a=0;do{if(Zo&&(ts=null),es=0,Zo=!1,25<=a)throw Error(i(301));if(a+=1,Yo=I=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}D.H=Cc,o=t(n,r)}while(Zo);return o}function cs(){var e=D.H,t=e.useState()[0];return t=typeof t.then==`function`?hs(t):t,e=e.useState()[0],(I===null?null:I.memoizedState)!==e&&(F.flags|=1024),t}function ls(){var e=$o!==0;return $o=0,e}function us(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function ds(e){if(Xo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Xo=!1}Jo=0,Yo=I=F=null,Zo=!1,es=$o=0,ts=null}function fs(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Yo===null?F.memoizedState=Yo=e:Yo=Yo.next=e,Yo}function ps(){if(I===null){var e=F.alternate;e=e===null?null:e.memoizedState}else e=I.next;var t=Yo===null?F.memoizedState:Yo.next;if(t!==null)Yo=t,I=e;else{if(e===null)throw F.alternate===null?Error(i(467)):Error(i(310));I=e,e={memoizedState:I.memoizedState,baseState:I.baseState,baseQueue:I.baseQueue,queue:I.queue,next:null},Yo===null?F.memoizedState=Yo=e:Yo=Yo.next=e}return Yo}function ms(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function hs(e){var t=es;return es+=1,ts===null&&(ts=[]),e=co(ts,e,t),t=F,(Yo===null?t.memoizedState:Yo.next)===null&&(t=t.alternate,D.H=t===null||t.memoizedState===null?xc:Sc),e}function gs(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return hs(e);if(e.$$typeof===ve)return;if(e.$$typeof===ce)return Na(e)}throw Error(i(438,String(e)))}function _s(e){var t=null,n=F.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=F.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=ms(),F.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ge;return t.index++,n}function vs(e,t){return typeof t==`function`?t(e):t}function ys(e){return bs(ps(),I,e)}function bs(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Jo&f)===f:(G&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===qa&&(d=!0);else if((Jo&p)===p){u=u.next,p===qa&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,F.lanes|=p,Y|=p;f=u.action,Qo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,F.lanes|=f,Y|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Xr(o,e.memoizedState)&&(zc=!0,d&&(n=Ja,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function xs(e){var t=ps(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Xr(o,t.memoizedState)||(zc=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function Ss(e,t,n){var r=F,a=ps(),o=j;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Xr((I||a).memoizedState,n);if(s&&(a.memoizedState=n,zc=!0),a=a.queue,qs(Ts.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||Yo!==null&&!!(Yo.memoizedState.tag&1),Hs(e?9:8,{destroy:void 0},ws.bind(null,r,a,n,t),null),e){if(r.flags|=2048,rd===null)throw Error(i(349));o||Jo&127||Cs(r,t,n)}return n}function Cs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=F.updateQueue,t===null?(t=ms(),F.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function ws(e,t,n,r){t.value=n,t.getSnapshot=r,Es(t)&&Ds(e)}function Ts(e,t,n){return n(function(){Es(t)&&Ds(e)})}function Es(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Xr(e,n)}catch{return!0}}function Ds(e){var t=Ii(e,2);t!==null&&Fd(t,e,2)}function Os(e){var t=fs();if(typeof e==`function`){var n=e;if(e=n(),Qo){ct(!0);try{n()}finally{ct(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:vs,lastRenderedState:e},t}function ks(e,t,n,r){return e.baseState=n,bs(e,I,typeof r==`function`?r:vs)}function As(e,t,n,r,a){if(_c(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};D.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,js(t,o)):(o.next=n.next,t.pending=n.next=o)}}function js(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=D.T,o={};o.types=a===null?null:a.types,D.T=o;try{var s=n(i,r),c=D.S;c!==null&&c(o,s),Ms(e,t,s)}catch(n){Ps(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),D.T=a}}else try{a=n(i,r),Ms(e,t,a)}catch(n){Ps(e,t,n)}}function Ms(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Ns(e,t,n)},function(n){return Ps(e,t,n)}):Ns(e,t,n)}function Ns(e,t,n){t.status=`fulfilled`,t.value=n,Fs(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,js(e,n)))}function Ps(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Fs(t),t=t.next;while(t!==r)}e.action=null}function Fs(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Is(e,t){return t}function Ls(e,t){if(j){var n=rd.formState;if(n!==null){a:{var r=F;if(j){if(pa){b:{for(var i=pa,a=ha;i.nodeType!==8;){if(!a){i=null;break b}if(i=lm(i.nextSibling),i===null){i=null;break b}}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){pa=lm(i.nextSibling),r=i.data===`F!`;break a}}_a(r)}r=!1}r&&(t=n[0])}}return n=fs(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Is,lastRenderedState:t},n.queue=r,n=mc.bind(null,F,r),r.dispatch=n,r=Os(!1),a=gc.bind(null,F,!1,r.queue),r=fs(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=As.bind(null,F,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Rs(e){return zs(ps(),I,e)}function zs(e,t,n){if(t=bs(e,t,Is)[0],e=ys(vs)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=hs(t)}catch(e){throw e===ro?ao:e}else r=t;t=ps();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(F.flags|=2048,Hs(9,{destroy:void 0},Bs.bind(null,i,n),null)),[r,a,e]}function Bs(e,t){e.action=t}function Vs(e){var t=ps(),n=I;if(n!==null)return zs(t,n,e);ps(),t=t.memoizedState,n=ps();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Hs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=F.updateQueue,t===null&&(t=ms(),F.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Us(){return ps().memoizedState}function Ws(e,t,n,r){var i=fs();F.flags|=e,i.memoizedState=Hs(1|t,{destroy:void 0},n,r===void 0?null:r)}function Gs(e,t,n,r){var i=ps();r=r===void 0?null:r;var a=i.memoizedState.inst;I!==null&&r!==null&&is(r,I.memoizedState.deps)?i.memoizedState=Hs(t,a,n,r):(F.flags|=e,i.memoizedState=Hs(1|t,a,n,r))}function Ks(e,t){Ws(8390656,8,e,t)}function qs(e,t){Gs(2048,8,e,t)}function Js(e){F.flags|=4;var t=F.updateQueue;if(t===null)t=ms(),F.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Ys(e){var t=ps().memoizedState;return Js({ref:t,nextImpl:e}),function(){if(nd&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function Xs(e,t){return Gs(4,2,e,t)}function Zs(e,t){return Gs(4,4,e,t)}function Qs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function $s(e,t,n){n=n==null?null:n.concat([e]),Gs(4,4,Qs.bind(null,t,e),n)}function ec(){}function tc(e,t){var n=ps();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&is(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function nc(e,t){var n=ps();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&is(t,r[1]))return r[0];if(r=e(),Qo){ct(!0);try{e()}finally{ct(!1)}}return n.memoizedState=[r,t],r}function rc(e,t,n){return n===void 0||Jo&1073741824&&!(G&261930)?e.memoizedState=t:(e.memoizedState=n,e=Nd(),F.lanes|=e,Y|=e,n)}function ic(e,t,n,r){return Xr(n,t)?n:Po.current===null?!(Jo&106)||Jo&1073741824&&!(G&261930)?(zc=!0,e.memoizedState=n):(e=Nd(),F.lanes|=e,Y|=e,t):(e=rc(e,n,r),Xr(e,t)||(zc=!0),e)}function ac(e,t,n,r,i){var a=we.p;we.p=a!==0&&8>a?a:8;var o=D.T,s={};s.types=o===null?null:o.types,D.T=s,gc(e,!1,t,n);try{var c=i(),l=D.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?hc(e,t,Za(c,r),Md(e)):hc(e,t,r,Md(e))}catch(n){hc(e,t,{then:function(){},status:`rejected`,reason:n},Md())}finally{we.p=a,o!==null&&s.types!==null&&(o.types=s.types),D.T=o}}function oc(){}function sc(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=cc(e).queue;ac(e,a,t,Te,n===null?oc:function(){return lc(e),n(r)})}function cc(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Te,baseState:Te,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:vs,lastRenderedState:Te},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:vs,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function lc(e){var t=cc(e);t.next===null&&(t=e.alternate.memoizedState),hc(e,t.next.queue,{},Md())}function L(){return Na(sh)}function uc(){return ps().memoizedState}function dc(){return ps().memoizedState}function fc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Md();e=To(n);var r=Eo(t,e,n);r!==null&&(Fd(r,t,n),Do(r,t,n)),t={cache:Ba()},e.payload=t;return}t=t.return}}function pc(e,t,n){var r=Md();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},_c(e)?vc(t,n):(n=Fi(e,t,n,r),n!==null&&(Fd(n,e,r),yc(n,t,r)))}function mc(e,t,n){hc(e,t,n,Md())}function hc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(_c(e))vc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Xr(s,o))return Pi(e,t,i,0),rd===null&&Ni(),!1}catch{}if(n=Fi(e,t,i,r),n!==null)return Fd(n,e,r),yc(n,t,r),!0}return!1}function gc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},_c(e)){if(t)throw Error(i(479))}else t=Fi(e,n,r,2),t!==null&&Fd(t,e,2)}function _c(e){var t=e.alternate;return e===F||t!==null&&t===F}function vc(e,t){Zo=Xo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function yc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Et(e,n)}}var bc={readContext:Na,use:gs,useCallback:rs,useContext:rs,useEffect:rs,useImperativeHandle:rs,useLayoutEffect:rs,useInsertionEffect:rs,useMemo:rs,useReducer:rs,useRef:rs,useState:rs,useDebugValue:rs,useDeferredValue:rs,useTransition:rs,useSyncExternalStore:rs,useId:rs,useHostTransitionStatus:rs,useFormState:rs,useActionState:rs,useOptimistic:rs,useMemoCache:rs,useCacheRefresh:rs,useEffectEvent:rs},xc={readContext:Na,use:gs,useCallback:function(e,t){return fs().memoizedState=[e,t===void 0?null:t],e},useContext:Na,useEffect:Ks,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Ws(4194308,4,Qs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ws(4194308,4,e,t)},useInsertionEffect:function(e,t){Ws(4,2,e,t)},useMemo:function(e,t){var n=fs();t=t===void 0?null:t;var r=e();if(Qo){ct(!0);try{e()}finally{ct(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=fs();if(n!==void 0){var i=n(t);if(Qo){ct(!0);try{n(t)}finally{ct(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=pc.bind(null,F,e),[r.memoizedState,e]},useRef:function(e){var t=fs();return e={current:e},t.memoizedState=e},useState:function(e){e=Os(e);var t=e.queue,n=mc.bind(null,F,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:ec,useDeferredValue:function(e,t){return rc(fs(),e,t)},useTransition:function(){var e=Os(!1);return e=ac.bind(null,F,e.queue,!0,!1),fs().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=F,a=fs();if(j){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),rd===null)throw Error(i(349));G&127||Cs(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Ks(Ts.bind(null,r,o,e),[e]),r.flags|=2048,Hs(9,{destroy:void 0},ws.bind(null,r,o,n,t),null),n},useId:function(){var e=fs(),t=rd.identifierPrefix;if(j){var n=oa,r=aa;n=(r&~(1<<32-lt(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=$o++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=ns++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:L,useFormState:Ls,useActionState:Ls,useOptimistic:function(e){var t=fs();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=gc.bind(null,F,!0,n),n.dispatch=t,[e,t]},useMemoCache:_s,useCacheRefresh:function(){return fs().memoizedState=fc.bind(null,F)},useEffectEvent:function(e){var t=fs(),n={impl:e};return t.memoizedState=n,function(){if(nd&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},Sc={readContext:Na,use:gs,useCallback:tc,useContext:Na,useEffect:qs,useImperativeHandle:$s,useInsertionEffect:Xs,useLayoutEffect:Zs,useMemo:nc,useReducer:ys,useRef:Us,useState:function(){return ys(vs)},useDebugValue:ec,useDeferredValue:function(e,t){return ic(ps(),I.memoizedState,e,t)},useTransition:function(){var e=ys(vs)[0],t=ps().memoizedState;return[typeof e==`boolean`?e:hs(e),t]},useSyncExternalStore:Ss,useId:uc,useHostTransitionStatus:L,useFormState:Rs,useActionState:Rs,useOptimistic:function(e,t){return ks(ps(),I,e,t)},useMemoCache:_s,useCacheRefresh:dc,useEffectEvent:Ys},Cc={readContext:Na,use:gs,useCallback:tc,useContext:Na,useEffect:qs,useImperativeHandle:$s,useInsertionEffect:Xs,useLayoutEffect:Zs,useMemo:nc,useReducer:xs,useRef:Us,useState:function(){return xs(vs)},useDebugValue:ec,useDeferredValue:function(e,t){var n=ps();return I===null?rc(n,e,t):ic(n,I.memoizedState,e,t)},useTransition:function(){var e=xs(vs)[0],t=ps().memoizedState;return[typeof e==`boolean`?e:hs(e),t]},useSyncExternalStore:Ss,useId:uc,useHostTransitionStatus:L,useFormState:Vs,useActionState:Vs,useOptimistic:function(e,t){var n=ps();return I===null?(n.baseState=e,[e,n.queue.dispatch]):ks(n,I,e,t)},useMemoCache:_s,useCacheRefresh:dc,useEffectEvent:Ys};function wc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:T({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Tc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Md(),i=To(r);i.payload=t,n!=null&&(i.callback=n),t=Eo(e,i,r),t!==null&&(Fd(t,e,r),Do(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Md(),i=To(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Eo(e,i,r),t!==null&&(Fd(t,e,r),Do(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Md(),r=To(n);r.tag=2,t!=null&&(r.callback=t),t=Eo(e,r,n),t!==null&&(Fd(t,e,n),Do(t,e,n))}};function Ec(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Zr(n,r)||!Zr(i,a):!0}function Dc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Tc.enqueueReplaceState(t,t.state,null)}function Oc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=T({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function kc(e){ki(e)}function Ac(e){console.error(e)}function jc(e){ki(e)}function Mc(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Nc(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Pc(e,t,n){return n=To(n),n.tag=3,n.payload={element:null},n.callback=function(){Mc(e,t)},n}function Fc(e){return e=To(e),e.tag=3,e}function Ic(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Nc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Nc(t,n,r),typeof i!=`function`&&(yd===null?yd=new Set([this]):yd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Lc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&Aa(t,n,a,!0),n=zo.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Bo===null?qd():n.alternate===null&&sd===0&&(sd=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===oo?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,a)),!1;case 22:return n.flags|=65536,r===oo?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,a)),!1}throw Error(i(435,n.tag))}return mf(e,r,a),qd(),!1}if(j)return t=zo.current,t===null?(r!==ga&&(t=Error(i(423),{cause:r}),Ca(Zi(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Zi(r,n),a=Pc(e.stateNode,r,a),Oo(e,a),sd!==4&&(sd=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==ga&&(e=Error(i(422),{cause:r}),Ca(Zi(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Zi(o,n),fd===null?fd=[o]:fd.push(o),sd!==4&&(sd=2),t===null)return!0;r=Zi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Pc(n.stateNode,r,e),Oo(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(yd===null||!yd.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Fc(a),Ic(a,e,n,r),Oo(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Rc=Error(i(461)),zc=!1;function Bc(e,t,n,r){t.child=e===null?xo(t,null,n,r):bo(t,e.child,n,r)}function Vc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Ma(t),r=as(e,t,n,o,a,i),s=ls(),e!==null&&!zc?(us(e,t,i),hl(e,t,i)):(j&&s&&la(t),t.flags|=1,Bc(e,t,r,i),t.child)}function Hc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Hi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Uc(e,t,a,r,i)):(e=Gi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!gl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Zr:n,n(o,r)&&e.ref===t.ref)return hl(e,t,i)}return t.flags|=1,e=Ui(a,r),e.ref=t.ref,e.return=t,t.child=e}function Uc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Zr(a,r)&&e.ref===t.ref){if(zc=!1,t.pendingProps=r=a,gl(e,i))e.flags&131072&&(zc=!0);else return t.lanes=e.lanes,hl(e,t,i)}}return Zc(e,t,n,r,i)}function Wc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Kc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&to(t,a===null?null:a.cachePool),a===null?Lo():Io(t,a),Uo(t);else return r=t.lanes=536870912,Kc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&to(t,null),Lo(),Wo()):(to(t,a.cachePool),Io(t,a),Wo(),t.memoizedState=null);return Bc(e,t,i,n),t.child}function Gc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Kc(e,t,n,r,i){var a=eo();return a=a===null?null:{parent:za._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&to(t,null),Lo(),Uo(t),e!==null&&Aa(e,t,r,!0),t.childLanes=i,null}function qc(e,t){return t=ol({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Jc(e,t,n){return bo(t,e.child,null,n),e=qc(t,t.pendingProps),e.flags|=2,Go(t),t.memoizedState=null,e}function Yc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(j){if(r.mode===`hidden`)return e=qc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Gc(null,e);if(Ho(t),(e=pa)?(e=am(e,ha),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ia===null?null:{id:aa,overflow:oa},retryLane:536870912,hydrationErrors:null},n=Ji(e),n.return=t,t.child=n,fa=t,pa=null)):e=null,e===null)throw _a(t);return t.lanes=536870912,null}return qc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(Ho(t),a){if(t.flags&256)t.flags&=-257,t=Jc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(zc||Aa(e,t,n,!1),a=(n&e.childLanes)!==0,zc||a){if(Po.current===null){if(r=rd,r!==null&&(s=Dt(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,Ii(e,s),Fd(r,e,s),Rc;qd()}t=Jc(e,t,n)}else e=o.treeContext,pa=lm(s.nextSibling),fa=t,j=!0,ma=null,ha=!1,e!==null&&da(t,e),t=qc(t,r),t.flags|=134221824;return t}return e=Ui(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Xc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Zc(e,t,n,r,i){return Ma(t),n=as(e,t,n,r,void 0,i),r=ls(),e!==null&&!zc?(us(e,t,i),hl(e,t,i)):(j&&r&&la(t),t.flags|=1,Bc(e,t,n,i),t.child)}function Qc(e,t,n,r,i,a){return Ma(t),t.updateQueue=null,n=ss(t,r,n,i),os(e),r=ls(),e!==null&&!zc?(us(e,t,a),hl(e,t,a)):(j&&r&&la(t),t.flags|=1,Bc(e,t,n,a),t.child)}function $c(e,t,n,r,i){if(Ma(t),t.stateNode===null){var a=zi,o=n.contextType;typeof o==`object`&&o&&(a=Na(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Tc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},Co(t),o=n.contextType,a.context=typeof o==`object`&&o?Na(o):zi,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(wc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Tc.enqueueReplaceState(a,a.state,null),jo(t,r,a,i),Ao(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Oc(n,s);a.props=c;var l=a.context,u=n.contextType;o=zi,typeof u==`object`&&u&&(o=Na(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Dc(t,a,r,o),So=!1;var f=t.memoizedState;a.state=f,jo(t,r,a,i),Ao(),l=t.memoizedState,s||f!==l||So?(typeof d==`function`&&(wc(t,n,d,r),l=t.memoizedState),(c=So||Ec(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,wo(e,t),o=t.memoizedProps,u=Oc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=zi,typeof l==`object`&&l&&(c=Na(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Dc(t,a,r,c),So=!1,f=t.memoizedState,a.state=f,jo(t,r,a,i),Ao();var p=t.memoizedState;o!==d||f!==p||So||e!==null&&e.dependencies!==null&&ja(e.dependencies)?(typeof s==`function`&&(wc(t,n,s,r),p=t.memoizedState),(u=So||Ec(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&ja(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Xc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=bo(t,e.child,null,i),t.child=bo(t,null,n,i)):Bc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=hl(e,t,i),e}function el(e,t,n,r){return xa(),t.flags|=256,Bc(e,t,n,r),t.child}var tl={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function nl(e){return{baseLanes:e,cachePool:no()}}function rl(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ud),e}function il(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(N.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(j){if(i?Vo(t):Wo(),(e=pa)?(e=am(e,ha),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ia===null?null:{id:aa,overflow:oa},retryLane:536870912,hydrationErrors:null},n=Ji(e),n.return=t,t.child=n,fa=t,pa=null)):e=null,e===null)throw _a(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Wo(),i=t.mode,a=ol({mode:`hidden`,children:a},i),r=Ki(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=nl(n),r.childLanes=rl(e,o,n),t.memoizedState=tl,Gc(null,r)):(Vo(t),al(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return cl(e,t,a,o,r,c,s,n)}return i?(Wo(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Ui(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&1206910976,c===null?(i=Ki(i,a,n,null),i.flags|=2):i=Ui(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Gc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=nl(n):(a=i.cachePool,a===null?a=no():(s=za._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=rl(e,o,n),t.memoizedState=tl,Gc(e.child,r)):(Vo(t),n=e.child,e=n.sibling,n=Ui(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function al(e,t){return t=ol({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function ol(e,t){return e=Vi(22,e,null,t),e.lanes=0,e}function sl(e,t,n){return bo(t,e.child,null,n),e=al(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function cl(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(Vo(t),t.flags&=-257,sl(e,t,c)):t.memoizedState===null?(Wo(),o=a.fallback,s=t.mode,a=ol({mode:`visible`,children:a.children},s),o=Ki(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,bo(t,e.child,null,c),a=t.child,a.memoizedState=nl(c),a.childLanes=rl(e,r,c),t.memoizedState=tl,Gc(null,a)):(Wo(),t.child=e.child,t.flags|=128,null);if(Vo(t),sm(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var l=r.dgst;return r=l,r!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,Ca({value:a,source:null,stack:null})),sl(e,t,c)}if(zc||Aa(e,t,c,!1),r=(c&e.childLanes)!==0,zc||r){if(Po.current!==null)return sl(e,t,c);if(r=rd,r!==null&&(a=Dt(r,c),a!==0&&a!==s.retryLane))throw s.retryLane=a,Ii(e,a),Fd(r,e,a),Rc;return om(o)||qd(),sl(e,t,c)}return om(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,pa=lm(o.nextSibling),fa=t,j=!0,ma=null,ha=!1,e!==null&&da(t,e),t=al(t,a.children),t.flags|=134221824,t)}function ll(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Oa(e.return,t,n)}function ul(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&qo(n)===null&&(t=e),e=e.sibling}return t}function dl(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function fl(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function pl(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=N.current;if(t.flags&128)return P(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,P(t,o),i===`backwards`&&e!==null?(fl(e),Bc(e,t,r,n),fl(e)):Bc(e,t,r,n),r=j?ta:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ll(e,n,t);else if(e.tag===19)ll(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=ul(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,fl(t)),dl(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&qo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}dl(t,!0,n,null,a,r);break;case`together`:dl(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=ul(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),dl(t,!1,i,n,a,r)}return t.child}function ml(e,t,n){var r=t.pendingProps;return Ea(t,t.type,r.value),Bc(e,t,r.children,n),t.child}function hl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Y|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Aa(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=Ui(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ui(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function gl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&ja(e)))}function _l(e,t,n){switch(t.tag){case 3:Fe(t,t.stateNode.containerInfo),Ea(t,za,e.memoizedState.cache),xa();break;case 27:case 5:Le(t);break;case 4:Fe(t,t.stateNode.containerInfo);break;case 10:Ea(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Ho(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Vo(t),t.flags|=128,null;r=Aa(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?il(e,t,n):(Vo(t),e=hl(e,t,n),e===null?null:e.sibling)}Vo(t);break;case 19:if(t.flags&128)return pl(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(Aa(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return pl(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),P(t,N.current),r)break;return null;case 22:return t.lanes=0,Wc(e,t,n,t.pendingProps);case 24:Ea(t,za,e.memoizedState.cache)}return hl(e,t,n)}function vl(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)zc=!0;else{if(!gl(e,n)&&!(t.flags&128))return zc=!1,_l(e,t,n);zc=!!(e.flags&131072)}}else zc=!1,j&&t.flags&1048576&&ca(t,ta,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=lo(t.elementType),t.type=e,typeof e==`function`)Hi(e)?(r=Oc(e,r),t.tag=1,t=$c(null,t,e,r,n)):(t.tag=0,t=Zc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===le){t.tag=11,t=Vc(null,t,e,r,n);break a}if(a===fe){t.tag=14,t=Hc(null,t,e,r,n);break a}if(a===ce){t.tag=10,t.type=e,t=ml(null,t,n);break a}}throw t=Se(e)||e,Error(i(306,t,``))}}return t;case 0:return Zc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Oc(r,t.pendingProps),$c(e,t,r,a,n);case 3:a:{if(Fe(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,wo(e,t),jo(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Ea(t,za,r),r!==o.cache&&ka(t,[za],n,!0),Ao(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=el(e,t,r,n);break a}if(r!==a){a=Zi(Error(i(424)),t),Ca(a),t=el(e,t,r,n);break a}switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(pa=lm(e.firstChild),fa=t,j=!0,ma=null,ha=!0,n=xo(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(xa(),r===a){t=hl(e,t,n);break a}Bc(e,t,r,n)}t=t.child}return t;case 26:return Xc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:j||(t.stateNode=fp(t.type,t.pendingProps,Ne.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Le(t),e===null&&j&&(r=t.stateNode=hm(t.type,t.pendingProps,Ne.current),fa=t,ha=!0,a=pa,Sp(t.type)?(um=a,pa=lm(r.firstChild)):pa=a),Bc(e,t,t.pendingProps.children,n),Xc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&j&&((a=r=pa)&&(r=rm(r,t.type,t.pendingProps,ha),r===null?a=!1:(t.stateNode=r,fa=t,pa=lm(r.firstChild),ha=!1,a=!0)),a||_a(t)),Le(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,pp(a,o)?r=null:s!==null&&pp(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=as(e,t,cs,null,null,n),sh._currentValue=a),Xc(e,t),Bc(e,t,r,n),t.child;case 6:return e===null&&j&&((e=n=pa)&&(n=im(n,t.pendingProps,ha),n===null?e=!1:(t.stateNode=n,fa=t,pa=null,e=!0)),e||_a(t)),null;case 13:return il(e,t,n);case 4:return Fe(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=bo(t,null,r,n):Bc(e,t,r,n),t.child;case 11:return Vc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Xc(e,t),Bc(e,t,r,n),t.child;case 8:return Bc(e,t,t.pendingProps.children,n),t.child;case 12:return Bc(e,t,t.pendingProps.children,n),t.child;case 10:return ml(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,Ma(t),a=Na(a),r=r(a),t.flags|=1,Bc(e,t,r,n),t.child;case 14:return Hc(e,t,t.type,t.pendingProps,n);case 15:return Uc(e,t,t.type,t.pendingProps,n);case 19:return pl(e,t,n);case 31:return Yc(e,t,n);case 22:return Wc(e,t,n,t.pendingProps);case 24:return Ma(t),r=Na(za),e===null?(a=eo(),a===null&&(a=rd,o=Ba(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},Co(t),Ea(t,za,a)):((e.lanes&n)!==0&&(wo(e,t),jo(t,null,null,n),Ao()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,Ea(t,za,r),r!==a.cache&&ka(t,[za],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Ea(t,za,r))),Bc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:j&&la(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Xc(e,t),Bc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function yl(e){e.flags|=4}function bl(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Wd())e.flags|=8192;else throw uo=oo,io}}else e.flags&=-16777217}function xl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Wd())e.flags|=8192;else throw uo=oo,io}}function Sl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:xt(),e.lanes|=t,dd|=t)}function Cl(e,t){if(!j)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function wl(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&1206910976,r|=i.flags&1206910976,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Tl(e,t,n){var r=t.pendingProps;switch(ua(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return wl(t),null;case 1:return wl(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Da(za),Ie(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ba(t)?yl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Sa())),wl(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(yl(t),o===null?(wl(t),bl(t,a,null,r,n)):(wl(t),xl(t,o))):o?o===e.memoizedState?(wl(t),t.flags&=-16777217):(yl(t),wl(t),xl(t,o)):(e=e.memoizedProps,e!==r&&yl(t),wl(t),bl(t,a,e,r,n)),null;case 27:if(Re(t),n=Ne.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&yl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return wl(t),t.subtreeFlags&=-33554433,null}e=je.current,ba(t)?va(t,e):(e=hm(a,r,n),t.stateNode=e,yl(t))}return wl(t),t.subtreeFlags&=-33554433,null;case 5:if(Re(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&yl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return wl(t),t.subtreeFlags&=-33554433,null}if(o=je.current,ba(t))va(t,o);else{var s=up(Ne.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[Nt]=t,o[Pt]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(rp(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&yl(t)}}return wl(t),t.subtreeFlags&=-33554433,bl(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&yl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=Ne.current,ba(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=fa,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[Nt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||_a(t,!0)}else e=up(e).createTextNode(r),e[Nt]=t,t.stateNode=e}return wl(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=ba(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[Nt]=t}else xa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;wl(t),e=!1}else n=Sa(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Go(t),t):(Go(t),null);if(t.flags&128)throw Error(i(558))}return wl(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=ba(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[Nt]=t}else xa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;wl(t),a=!1}else a=Sa(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Go(t),t):(Go(t),null)}return Go(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Sl(t,t.updateQueue),wl(t),null);case 4:return Ie(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,wl(t),null;case 10:return Da(t.type),wl(t),null;case 19:if(Ko(t),r=t.memoizedState,r===null)return wl(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)Cl(r,!1);else{if(sd!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=qo(e),o!==null){for(t.flags|=128,Cl(r,!1),e=o.updateQueue,t.updateQueue=e,Sl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Wi(n,e),n=n.sibling;return P(t,N.current&1|2),j&&sa(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ze()>_d&&(t.flags|=128,a=!0,Cl(r,!1),t.lanes=4194304)}}else{if(!a){if(e=qo(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Sl(t,e),Cl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!j)return wl(t),null}else 2*Ze()-r.renderingStartTime>_d&&n!==536870912&&(t.flags|=128,a=!0,Cl(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;a:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break a}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ze(),e.sibling=null,o=N.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||j?P(t,o):(n=o,Ae(zo,t),Ae(N,n),Bo===null&&(Bo=t)),j&&sa(t,r.treeForkCount),e}return wl(t),null;case 22:case 23:return Go(t),Ro(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(wl(t),t.subtreeFlags&6&&(t.flags|=8192)):wl(t),n=t.updateQueue,n!==null&&Sl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&ke($a),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Da(za),wl(t),null;case 25:return null;case 30:return t.flags|=33554432,wl(t),null}throw Error(i(156,t.tag))}function El(e,t){switch(ua(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Da(za),Ie(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Re(t),null;case 31:if(t.memoizedState!==null){if(Go(t),t.alternate===null)throw Error(i(340));xa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Go(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));xa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ko(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Ie(),null;case 10:return Da(t.type),null;case 22:case 23:return Go(t),Ro(),e!==null&&ke($a),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Da(za),null;case 25:return null;default:return null}}function Dl(e,t){switch(ua(t),t.tag){case 3:Da(za),Ie();break;case 26:case 27:case 5:Re(t);break;case 4:Ie();break;case 31:t.memoizedState!==null&&Go(t);break;case 13:Go(t);break;case 19:Ko(t);break;case 10:Da(t.type);break;case 22:case 23:Go(t),Ro(),e!==null&&ke($a);break;case 24:Da(za)}}function Ol(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function kl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Al(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{No(t,n)}catch(t){Z(e,e.return,t)}}}function jl(e,t,n){n.props=Oc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Ml(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=Ei(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function Nl(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function Pl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function Fl(e){for(var t=e.return;t!==null&&(Rl(t)&&em(e.stateNode,t.stateNode),!Ll(t));)t=t.return}function Il(e){for(var t=e.return;t!==null&&(Rl(t)&&tm(e.stateNode,t.stateNode),!Ll(t));)t=t.return}function Ll(e){return e.tag===5||e.tag===3||e.tag===27}function Rl(e){return e&&e.tag===7&&e.stateNode!==null}function zl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Bl(e,t,n){try{var r=e.stateNode;ap(r,e.type,n,t),r[Pt]=t}catch(t){Z(e,e.return,t)}}function Vl(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Hl(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Vl(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ul(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=An)),Pl(e,r),rn=!0;else if(i!==4&&(i===27&&(Pl(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Ul(e,t,n,r),e=e.sibling;e!==null;)Ul(e,t,n,r),e=e.sibling}function Wl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),Pl(e,r),rn=!0;else if(i!==4&&(i===27&&(Pl(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Wl(e,t,n,r),e=e.sibling;e!==null;)Wl(e,t,n,r),e=e.sibling}function Gl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);rp(t,r,n),t[Nt]=e,t[Pt]=n}catch(t){Z(e,e.return,t)}}var Kl=!1,ql=null;function Jl(e){(e.tag===30||e.subtreeFlags&33554432)&&(Kl=!0)}var Yl=null;function Xl(){var e=Yl;return Yl=null,e}var Zl=0;function Ql(e,t,n,r,i){return Zl=0,$l(e.child,t,n,r,i)}function $l(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Kl=!0,Tp(o,Zl===0?t:t+`_`+Zl,n),Zl++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&i||$l(e.child,t,n,r,i)&&(a=!0));e=e.sibling}return a}function eu(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||eu(e.child,t)),e=e.sibling}function tu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(tu(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;t=Oi(t.default,t.share),t!==`none`&&(Ql(e,n,t,null,!1)||eu(e.child,!1))}e=e.sibling}}function nu(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=Ei(r,n),a=Oi(r.default,n.paired?r.share:r.enter);a===`none`?tu(e):Ql(e,i,a,null,!1)?(tu(e),n.paired||t||Pd(e,r.onEnter)):eu(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)nu(e,t),e=e.sibling;else tu(e)}function ru(e){if(ql!==null&&ql.size!==0){var t=ql;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=Oi(n.default,n.share);if(a!==`none`&&(Ql(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Pd(e,n.onShare)):eu(e.child,!1)),t.delete(r),t.size===0)break}}}ru(e)}e=e.sibling}}}function iu(e){if(e.tag===30){var t=e.memoizedProps,n=Ei(t,e.stateNode),r=ql===null?void 0:ql.get(n),i=Oi(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Ql(e,n,i,null,!1)?r===void 0?Pd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,ql.delete(n),Pd(e,t.onShare)):eu(e.child,!1)),ql!==null&&ru(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)iu(e),e=e.sibling;else ql!==null&&ru(e)}function au(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Ei(t,e.stateNode);t=Oi(t.default,t.update),e.flags&=-5,t!==`none`&&Ql(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&au(e);e=e.sibling}}function R(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,eu(e.child,!1))}R(e)}e=e.sibling}}function ou(e){if(e.tag===30)e.stateNode.paired=null,eu(e.child,!1),R(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)ou(e),e=e.sibling;else R(e)}function su(e){for(e=e.child;e!==null;)e.tag===30?eu(e.child,!1):e.subtreeFlags&33554432&&su(e),e=e.sibling}function cu(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Zl<a.length){var l=a[Zl],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,Zl===0?n:n+`_`+Zl,i),s&&e.flags&4||(Yl===null&&(Yl=[]),Yl.push(c,Zl===0?r:r+`_`+Zl,t.memoizedProps)),Zl++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:cu(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function lu(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=Ei(n,r),a=Oi(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Zl=0,i=cu(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Pd(e,n.onUpdate))}else e.subtreeFlags&33554432&&lu(e,t);e=e.sibling}}var uu=!1,du=!1,fu=!1,pu=!1,mu=typeof WeakSet==`function`?WeakSet:Set,hu=null,gu=!1,_u=!1,vu=!1,yu=!1;function bu(e,t,n){if(e=e.containerInfo,cp=gh,e=ni(e),ri(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else a:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(lp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,hu=t,t=n?9270:1024;hu!==null;){if(e=hu,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&iu(r[a]);if(e.alternate===null&&e.flags&2)n&&Jl(e),xu(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&iu(r),xu(n);continue}if(r!==null&&r.memoizedState!==null){n&&Jl(e),xu(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,hu=r):(n&&au(e),xu(n))}}ql=null}function xu(e){for(;hu!==null;){var t=hu,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=Oc(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=Ei(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=Oi(a.default,a.update),a!==`none`&&Ql(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if(r=t.sibling,r!==null){r.return=t.return,hu=r;break}hu=t.return}}function Su(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Vu(e,n),r&4&&Ol(5,n);break;case 1:if(Vu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Oc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&Al(n),r&512&&Ml(n,n.return);break;case 3:if(Vu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{No(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Gl(n);case 26:case 5:Vu(e,n),t===null&&r&4&&zl(n),r&512&&Ml(n,n.return);break;case 12:Vu(e,n);break;case 31:Vu(e,n),r&4&&ju(e,n);break;case 13:Vu(e,n),r&4&&Mu(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||uu,!r){var a=t!==null&&t.memoizedState!==null||du;t=uu,i=du,uu=r,(du=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Uu(e,n,r)):Vu(e,n),uu=t,du=i}break;case 30:Vu(e,n),r&512&&Ml(n,n.return);break;case 7:r&512&&Ml(n,n.return);default:Vu(e,n)}}function Cu(e,t){for(e=e.child;e!==null;)wu(e,t),e=e.sibling}function wu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}Tu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,rn=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&Cu(e,t);break;default:Cu(e,t)}}function Tu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){a:{var n=e,r=t;switch(n.tag){case 4:wu(n,r);break a;case 22:n.memoizedState===null&&Tu(n,r);break a;default:Tu(n,r)}}e=e.sibling}}function Eu(e){var t=e.alternate;t!==null&&(e.alternate=null,Eu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ht(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Du=null,Ou=!1;function ku(e,t,n){for(n=n.child;n!==null;)Au(e,t,n),n=n.sibling}function Au(e,t,n){if(st&&typeof st.onCommitFiberUnmount==`function`)try{st.onCommitFiberUnmount(ot,n)}catch{}switch(n.tag){case 26:du||Nl(n,t),ku(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!du&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:du||Nl(n,t),Il(n);var r=Du,i=Ou;Sp(n.type)&&(Du=n.stateNode,Ou=!1),ku(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),Du=r,Ou=i;break;case 5:du||Nl(n,t),Il(n);case 6:if(n.tag===6&&Il(n),r=Du,i=Ou,Du=null,ku(e,t,n),Du=r,Ou=i,Du!==null){if(Ou)try{(Du.nodeType===9?Du.body:Du.nodeName===`HTML`?Du.ownerDocument.body:Du).removeChild(n.stateNode),rn=!0}catch(e){Z(n,t,e)}else try{Du.removeChild(n.stateNode),rn=!0}catch(e){Z(n,t,e)}}break;case 18:Du!==null&&(Ou?(e=Du,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(Du,n.stateNode));break;case 4:r=Du,i=Ou,Du=n.stateNode.containerInfo,Ou=!0,ku(e,t,n),Du=r,Ou=i;break;case 0:case 11:case 14:case 15:kl(2,n,t),du||kl(4,n,t),ku(e,t,n);break;case 1:du||(Nl(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&jl(n,t,r)),ku(e,t,n);break;case 21:ku(e,t,n);break;case 22:du=(r=du)||n.memoizedState!==null,ku(e,t,n),du=r;break;case 30:Nl(n,t),ku(e,t,n);break;case 7:du||Nl(n,t),ku(e,t,n);break;default:ku(e,t,n)}}function ju(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function Mu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Nu(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new mu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new mu),t;default:throw Error(i(435,e.tag))}}function Pu(e,t){var n=Nu(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Fu(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;a:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){Du=l.stateNode,Ou=!1;break a}break;case 5:Du=l.stateNode,Ou=!1;break a;case 3:case 4:Du=l.stateNode.containerInfo,Ou=!0;break a}l=l.return}if(Du===null)throw Error(i(160));Au(s,c,o),Du=null,Ou=!1,s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Lu(t,e,n),t=t.sibling}var Iu=null;function Lu(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}Fu(t,e,n),Ru(e),a&4&&(kl(3,e,e.return),Ol(3,e),kl(5,e,e.return));break;case 1:Fu(t,e,n),Ru(e),a&512&&(du||r===null||Nl(r,r.return)),a&64&&uu&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=Iu,Fu(t,e,n),Ru(e),a&512&&(du||r===null||Nl(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(uu)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{a:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;b:switch(t){case`title`:r=a.getElementsByTagName(`title`)[0],(!r||r[Bt]||r[Nt]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),rp(r,t,n),r[Nt]=e,qt(r),t=r;break a;case`link`:if(o=Gm(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break b}}r=a.createElement(t),rp(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=Gm(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break b}}r=a.createElement(t),rp(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[Nt]=e,qt(r),t=r}e.stateNode=t}}else uu||Km(o,e.type,e.stateNode)}else e.stateNode=Bm(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&Bl(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode,t===null||du||t.parentNode.removeChild(t)):a.count--,n===null?uu||Km(o,e.type,e.stateNode):Bm(o,n,e.memoizedProps))}break;case 27:Fu(t,e,n),Ru(e),a&512&&(du||r===null||Nl(r,r.return)),r!==null&&a&4&&Bl(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=fu,fu=!1,Fu(t,e,n),fu=o,Ru(e),a&512&&(du||r===null||Nl(r,r.return)),e.flags&32){t=e.stateNode;try{Sn(t,``),rn=!0}catch(t){Z(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Bl(e,t,r===null?t:r.memoizedProps)),a&1024&&(pu=!0);break;case 6:if(Fu(t,e,n),Ru(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,rn=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(rn=!1,Wm=null,o=Iu,Iu=bm(t.containerInfo),Fu(t,e,n),Iu=o,Ru(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}pu&&(pu=!1,zu(e)),rn=!1;break;case 4:a=fu,fu=uu,r=an(),o=Iu,Iu=bm(e.stateNode.containerInfo),Fu(t,e,n),Ru(e),Iu=o,rn&&_u&&(vu=!0),rn=r,fu=a;break;case 12:Fu(t,e,n),Ru(e);break;case 31:Fu(t,e,n),Ru(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Pu(e,t)));break;case 13:Fu(t,e,n),Ru(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(hd=Ze()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Pu(e,t)));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=uu,l=du,u=fu;uu=c||o,fu=u||o,du=l||s,Fu(t,e,n),du=l,fu=u,uu=c,Ru(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||uu||du||(t=s||du,n=uu,r=du,uu=o||uu,du=t,Hu(e,2),uu=n,du=r),!o&&fu||Cu(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Pu(e,n))));break;case 19:Fu(t,e,n),Ru(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Pu(e,t)));break;case 30:a&512&&(du||r===null||Nl(r,r.return)),a=an(),o=_u,s=(n&335544064)===n,c=e.memoizedProps,_u=s&&Oi(c.default,c.update)!==`none`,Fu(t,e,n),Ru(e),s&&r!==null&&rn&&(e.flags|=4),_u=o,rn=a;break;case 21:break;case 7:a&512&&(du||r===null||Nl(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Fu(t,e,n),Ru(e)}}function Ru(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Vl(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(Rl(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(Ll(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;Wl(e,Hl(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(Sn(l,``),n.flags&=-33),Wl(e,Hl(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;Ul(e,Hl(e),u,s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function zu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;zu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Bu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)z(t,e),t=t.sibling;else lu(t,!1)}function z(e,t){var n=e.alternate;if(n===null)nu(e,!1);else switch(e.tag){case 3:if(yu=gu=!1,Xl(),Bu(t,e),!gu&&!vu){if(e=Yl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),yu=!0}Yl=null;break;case 5:Bu(t,e);break;case 4:r=gu,gu=!1,Bu(t,e),gu&&(vu=!0),gu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Bu(t,e):nu(e,!1));break;case 30:r=gu,i=Xl(),gu=!1,Bu(t,e),gu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=Ei(a,o),o=Ei(n.memoizedProps,o);var s=Oi(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Zl=0,t=cu(e,n,t,o,s,a,!0),Zl!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Pd(e,e.memoizedProps.onUpdate),Yl=i):i!==null&&(i.push.apply(i,Yl),Yl=i),gu=e.flags&32?!0:r;break;default:Bu(t,e)}}function Vu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Su(e,t.alternate,t),t=t.sibling}function Hu(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:kl(4,n,n.return),Hu(n,r);break;case 1:Nl(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&jl(n,n.return,i),Hu(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:Nl(n,n.return),n.tag!==5&&n.tag!==27||Il(n),Hu(n,r);break;case 6:Il(n);break;case 26:Nl(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||du||i.parentNode.removeChild(i),Hu(n,r);break;case 22:n.memoizedState===null&&Hu(n,r);break;case 30:Nl(n,n.return),Hu(n,r);break;case 7:Nl(n,n.return);default:Hu(n,r)}e=e.sibling}}function Uu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Uu(i,a,n),Ol(4,a);break;case 1:if(Uu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)Mo(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&Al(a),Ml(a,a.return);break;case 27:n&2&&Gl(a);case 5:a.tag!==5&&a.tag!==27||Fl(a),Uu(i,a,n),s&&r===null&&o&4&&zl(a),Ml(a,a.return);break;case 6:Fl(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||uu||Km(bm(c.ownerDocument),a.type,c),Uu(i,a,n),s&&r===null&&o&4&&zl(a),Ml(a,a.return);break;case 12:Uu(i,a,n);break;case 31:Uu(i,a,n),s&&o&4&&ju(i,a);break;case 13:Uu(i,a,n),s&&o&4&&Mu(i,a);break;case 22:a.memoizedState===null&&Uu(i,a,n),Ml(a,a.return);break;case 30:Uu(i,a,n),Ml(a,a.return);break;case 7:Ml(a,a.return);default:Uu(i,a,n)}t=t.sibling}}function B(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Va(n))}function Wu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Va(e))}function Gu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Ku(e,t,n,r),t=t.sibling;else i&&su(t)}function Ku(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&ou(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Gu(e,t,n,r),a&2048&&Ol(9,t);break;case 1:Gu(e,t,n,r);break;case 3:Gu(e,t,n,r),i&&yu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Va(a)));break;case 12:if(a&2048){Gu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Gu(e,t,n,r);break;case 31:Gu(e,t,n,r);break;case 13:Gu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&ou(t),o._visibility&2?Gu(e,t,n,r):(o._visibility|=2,qu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&ou(s),o._visibility&2?Gu(e,t,n,r):V(e,t)),a&2048&&B(s,t);break;case 24:Gu(e,t,n,r),a&2048&&Wu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(eu(a.child,!0),eu(t.child,!0))),Gu(e,t,n,r);break;default:Gu(e,t,n,r)}}function qu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:qu(a,o,s,c,i),Ol(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,qu(a,o,s,c,i)):u._visibility&2?qu(a,o,s,c,i):V(a,o),i&&l&2048&&B(o.alternate,o);break;case 24:qu(a,o,s,c,i),i&&l&2048&&Wu(o.alternate,o);break;default:qu(a,o,s,c,i)}t=t.sibling}}function V(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:V(n,r),i&2048&&B(r.alternate,r);break;case 24:V(n,r),i&2048&&Wu(r.alternate,r);break;default:V(n,r)}t=t.sibling}}var Ju=8192;function Yu(e,t,n){if(e.subtreeFlags&Ju)for(e=e.child;e!==null;)H(e,t,n),e=e.sibling}function H(e,t,n){switch(e.tag){case 26:Yu(e,t,n),e.flags&Ju&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,Iu,e.memoizedState,e.memoizedProps));break;case 5:Yu(e,t,n),e.flags&Ju&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=Iu;Iu=bm(e.stateNode.containerInfo),Yu(e,t,n),Iu=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Ju,Ju=16777216,Yu(e,t,n),Ju=r):Yu(e,t,n));break;case 30:if((e.flags&Ju)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,ql===null&&(ql=new Map),ql.set(r,i)}Yu(e,t,n);break;default:Yu(e,t,n)}}function Xu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Zu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];hu=r,ed(r,e)}Xu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Qu(e),e=e.sibling}function Qu(e){switch(e.tag){case 0:case 11:case 15:Zu(e),e.flags&2048&&kl(9,e,e.return);break;case 3:Zu(e);break;case 12:Zu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,$u(e)):Zu(e);break;default:Zu(e)}}function $u(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];hu=r,ed(r,e)}Xu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:kl(8,t,t.return),$u(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,$u(t));break;default:$u(t)}e=e.sibling}}function ed(e,t){for(;hu!==null;){var n=hu;switch(n.tag){case 0:case 11:case 15:kl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Va(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,hu=r;else a:for(n=e;hu!==null;){r=hu;var i=r.sibling,a=r.return;if(Eu(r),r===n){hu=null;break a}if(i!==null){i.return=a,hu=i;break a}hu=a}}}var U={getCacheForType:function(e){var t=Na(za),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Na(za).controller.signal}},td=typeof WeakMap==`function`?WeakMap:Map,nd=0,rd=null,W=null,G=0,K=0,id=null,ad=!1,q=!1,J=!1,od=0,sd=0,Y=0,cd=0,ld=0,ud=0,dd=0,fd=null,pd=null,md=!1,hd=0,gd=0,_d=1/0,vd=null,yd=null,bd=0,xd=null,Sd=null,Cd=0,wd=0,Td=null,Ed=null,Dd=null,Od=null,kd=null,Ad=0,jd=null;function Md(){return nd&2&&G!==0?G&-G:D.T===null?At():Pf()}function Nd(){if(ud===0){if(!(G&536870912)||j){var e=mt;mt<<=1,!(mt&3932160)&&(mt=262144),ud=e}else ud=536870912}return e=zo.current,e!==null&&(e.flags|=32),ud}function Pd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(Ei(e.memoizedProps,n))),Od===null&&(Od=[]),Od.push(t.bind(null,r))}}function Fd(e,t,n){(e===rd&&(K===2||K===9)||e.cancelPendingCommit!==null)&&(Hd(e,0),zd(e,G,ud,!1)),Ct(e,n),(!(nd&2)||e!==rd)&&(e===rd&&(!(nd&2)&&(cd|=n),sd===4&&zd(e,G,ud,!1)),Ef(e))}function Id(e,t,n){if(nd&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||vt(e,t),a=r?Xd(e,t):Jd(e,t,!0),o=r;do{if(a===0){q&&!r&&zd(e,t,0,!1);break}if(n=e.current.alternate,o&&!Rd(n)){a=Jd(e,t,!1),o=!1;continue}if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=fd;var l=c.current.memoizedState.isDehydrated;if(l&&(Hd(c,s).flags|=256),s=Jd(c,s,!1),s!==2&&s!==6){if(J&&!l){c.errorRecoveryDisabledLanes|=o,cd|=o,a=4;break a}o=pd,pd=a,o!==null&&(pd===null?pd=o:pd.push.apply(pd,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Hd(e,0),zd(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:zd(r,t,ud,!ad);break a;case 2:pd=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=hd+300-Ze(),10<a)){if(zd(r,t,ud,!ad),_t(r,0,!0)!==0)break a;Cd=t,r.timeoutHandle=gp(Ld.bind(null,r,n,pd,vd,md,t,ud,cd,dd,ad,o,`Throttled`,-0,0),a);break a}Ld(r,n,pd,vd,md,t,ud,cd,dd,ad,o,null,-0,0)}break}while(1);Ef(e)}function Ld(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;if(d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:An},ql=null,H(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?hd-Ze():(a&4194048)===a?gd-Ze():0,m=eh(d,m),m!==null)){Cd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),zd(e,a,o,!l);return}nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Rd(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Xr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function zd(e,t,n,r){t=yt(e,t),t&=~ld,t&=~cd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-lt(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&Tt(e,n,t)}function Bd(){return nd&6?!0:(Df(0,!1),!1)}function Vd(){if(W!==null){if(K===0)var e=W.return;else e=W,Ta=wa=null,ds(e),mo=null,ho=0,e=W;for(;e!==null;)Dl(e.alternate,e),e=e.return;W=null}}function Hd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Cd=0,Vd(),rd=e,W=n=Ui(e.current,null),G=t,K=0,id=null,ad=!1,q=vt(e,t),J=!1,dd=ud=ld=cd=Y=sd=0,pd=fd=null,md=!1,od=yt(e,t),Ni(),n}function Ud(e,t){F=null,D.H=bc,t===ro||t===ao?(t=fo(),K=3):t===io?(t=fo(),K=4):K=t===Rc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,id=t,W===null&&(sd=1,Mc(e,Zi(t,e.current)))}function Wd(){var e=zo.current;return e===null?!0:(G&4194048)===G?Bo===null:(G&62914560)===G||G&536870912?e===Bo:!1}function Gd(){var e=D.H;return D.H=bc,e===null?bc:e}function Kd(){var e=D.A;return D.A=U,e}function qd(){sd=4,ad||(G&4194048)!==G&&zo.current!==null||(q=!0),!(Y&134217727)&&!(cd&134217727)||rd===null||zd(rd,G,ud,!1)}function Jd(e,t,n){var r=nd;nd|=2;var i=Gd(),a=Kd();(rd!==e||G!==t)&&(vd=null,Hd(e,t)),t=!1;var o=sd;a:do try{if(K!==0&&W!==null){var s=W,c=id;switch(K){case 8:Vd(),o=6;break a;case 3:case 2:case 9:case 6:zo.current===null&&(t=!0);var l=K;if(K=0,id=null,$d(e,s,c,l),n&&q){o=0;break a}break;default:l=K,K=0,id=null,$d(e,s,c,l)}}Yd(),o=sd;break}catch(t){Ud(e,t)}while(1);return t&&e.shellSuspendCounter++,Ta=wa=null,nd=r,D.H=i,D.A=a,W===null&&(rd=null,G=0,Ni()),o}function Yd(){for(;W!==null;)Qd(W)}function Xd(e,t){var n=nd;nd|=2;var r=Gd(),a=Kd();rd!==e||G!==t?(vd=null,_d=Ze()+500,Hd(e,t)):q=vt(e,t);a:do try{if(K!==0&&W!==null){t=W;var o=id;b:switch(K){case 1:K=0,id=null,$d(e,t,o,1);break;case 2:case 9:if(so(o)){K=0,id=null,X(t);break}t=function(){K!==2&&K!==9||rd!==e||(K=7),Ef(e)},o.then(t,t);break a;case 3:K=7;break a;case 4:K=5;break a;case 7:so(o)?(K=0,id=null,X(t)):(K=0,id=null,$d(e,t,o,7));break;case 5:var s=null;switch(W.tag){case 26:s=W.memoizedState;case 5:case 27:var c=W;if(s?Ym(s):c.stateNode.complete){K=0,id=null;var l=c.sibling;if(l!==null)W=l;else{var u=c.return;u===null?W=null:(W=u,ef(u))}break b}}K=0,id=null,$d(e,t,o,5);break;case 6:K=0,id=null,$d(e,t,o,6);break;case 8:Vd(),sd=6;break a;default:throw Error(i(462))}}Zd();break}catch(t){Ud(e,t)}while(1);return Ta=wa=null,D.H=r,D.A=a,nd=n,W===null?(rd=null,G=0,Ni(),sd):0}function Zd(){for(;W!==null&&!Ye();)Qd(W)}function Qd(e){var t=vl(e.alternate,e,od);e.memoizedProps=e.pendingProps,t===null?ef(e):W=t}function X(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Qc(n,t,t.pendingProps,t.type,void 0,G);break;case 11:t=Qc(n,t,t.pendingProps,t.type.render,t.ref,G);break;case 5:ds(t);var r=t;r===fa&&(j?(ya(r),r.tag===5&&r.stateNode!=null&&(pa=r.stateNode)):(ya(r),j=!0));default:Dl(n,t),t=W=Wi(t,od),t=vl(n,t,od)}e.memoizedProps=e.pendingProps,t===null?ef(e):W=t}function $d(e,t,n,r){Ta=wa=null,ds(t),mo=null,ho=0;var i=t.return;try{if(Lc(e,i,t,n,G)){sd=1,Mc(e,Zi(n,e.current)),W=null;return}}catch(t){if(i!==null)throw W=i,t;sd=1,Mc(e,Zi(n,e.current)),W=null;return}t.flags&32768?(j||r===1?e=!0:q||G&536870912?e=!1:(ad=e=!0,(r===2||r===9||r===3||r===6)&&(r=zo.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,ad);return}e=t.return;var n=Tl(t.alternate,t,od);if(n!==null){W=n;return}if(t=t.sibling,t!==null){W=t;return}W=t=e}while(t!==null);sd===0&&(sd=5)}function tf(e,t){do{var n=El(e.alternate,e);if(n!==null){n.flags&=32767,W=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){W=e;return}W=e=n}while(e!==null);sd=6,W=null}function nf(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(bd!==0);if(nd&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===rd&&(W=rd=null,G=0),Sd=t,xd=e,Cd=n,Td=a,Ed=r,rf(e,t,n,s,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(wd=s,s|=Mi,wt(e,n,s,r,i,a),Od=null,(n&335544064)===n?(kd=Wa(e),r=10262):(kd=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(tt,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),Kl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=D.T,D.T=null,i=we.p,we.p=2,a=nd,nd|=4;try{bu(e,t,n)}finally{nd=a,we.p=i,D.T=r}}bd=1,Kl?Dd=Mp(o,e.containerInfo,kd,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){if(bd!==0){var t=xd.onRecoverableError;t(e,{componentStack:null})}}function of(){bd===3&&(bd=0,z(Sd,xd),bd=4)}function sf(){if(bd===1){bd=0;var e=xd,t=Sd,n=Cd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=D.T,D.T=null;var i=we.p;we.p=2;var a=nd;nd|=4;try{_u=vu=!1,Lu(t,e,n),n=lp;var o=ni(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&ti(s.ownerDocument.documentElement,s)){if(c!==null&&ri(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=ei(s,h),v=ei(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!cp,lp=cp=null}finally{nd=a,we.p=i,D.T=r}}e.current=t,bd=2}}function cf(){if(bd===2){bd=0;var e=xd,t=Sd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=D.T,D.T=null;var r=we.p;we.p=2;var i=nd;nd|=4;try{Su(e,t.alternate,t)}finally{nd=i,we.p=r,D.T=n}}bd=3}}function lf(){if(bd===4||bd===3){bd=0;var e=Dd;Dd=null,Xe();var t=xd,n=Sd,r=Cd,i=Ed,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?bd=5:(bd=0,Sd=xd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(yd=null),kt(r),n=n.stateNode,st&&typeof st.onCommitFiberRoot==`function`)try{st.onCommitFiberRoot(ot,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=D.T,a=we.p,we.p=2,D.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{D.T=n,we.p=a}}if(i=Od,o=kd,kd=null,i!==null&&(Od=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Cd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===jd?Ad++:(Ad=0,jd=t):(Ad=0,jd=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Va(t)))}function df(){return Dd!==null&&(Dd.skipTransition(),Dd=null),sf(),cf(),lf(),ff()}function ff(){if(bd!==5)return!1;var e=xd,t=wd;wd=0;var n=kt(Cd),r=D.T,a=we.p;try{we.p=32>n?32:n,D.T=null,n=Td,Td=null;var o=xd,s=Cd;if(bd=0,Sd=xd=null,Cd=0,nd&6)throw Error(i(331));var c=nd;if(nd|=4,Qu(o.current),Ku(o,o.current,s,n),nd=c,Df(0,!1),st&&typeof st.onPostCommitFiberRoot==`function`)try{st.onPostCommitFiberRoot(ot,o)}catch{}return!0}finally{we.p=a,D.T=r,uf(e,t)}}function pf(e,t,n){t=Zi(n,t),t=Pc(e.stateNode,t,2),e=Eo(e,t,2),e!==null&&(Ct(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(yd===null||!yd.has(r))){e=Zi(n,e),n=Fc(2),r=Eo(t,n,2),r!==null&&(Ic(n,r,t,e),Ct(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new td;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(J=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,rd===e&&(G&n)===n&&(sd===4||sd===3&&(G&62914560)===G&&300>Ze()-hd?nd&2?ld|=n:Hd(e,0):ld|=n,dd===G&&(dd=0)),Ef(e)}function gf(e,t){t===0&&(t=xt()),e=Ii(e,t),e!==null&&(Ct(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return qe(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-lt(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=G,a=_t(r,r===rd?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||vt(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=Ze(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}bd!==0&&bd!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-lt(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=bt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=rd,n=G,n=_t(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(K===2||K===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Je(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||vt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Je(r),kt(n)){case 2:case 8:n=et;break;case 32:n=tt;break;case 268435456:n=rt;break;default:n=tt}return r=jf.bind(null,e),n=qe(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Je(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(bd!==0&&bd!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=G;return r=_t(e,e===rd?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Id(e,r,t),Af(e,Ze()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Id(e,t,!0)}function Nf(){bp(function(){nd&6?qe($e,Of):kf()})}function Pf(){if(Tf===0){var e=qa;e===0&&(e=pt,pt<<=1,!(pt&261888)&&(pt=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:kn(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[Pt]||null).action),o=r.submitter;o&&(t=(t=o[Pt]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Xn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);sc(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),sc(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<Ci.length;Lf++){var Rf=Ci[Lf];wi(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}wi(hi,`onAnimationEnd`),wi(gi,`onAnimationIteration`),wi(_i,`onAnimationStart`),wi(`dblclick`,`onDoubleClick`),wi(`focusin`,`onFocus`),wi(`focusout`,`onBlur`),wi(vi,`onTransitionRun`),wi(yi,`onTransitionStart`),wi(bi,`onTransitionCancel`),wi(xi,`onTransitionEnd`),Qt(`onMouseEnter`,[`mouseout`,`mouseover`]),Qt(`onMouseLeave`,[`mouseout`,`mouseover`]),Qt(`onPointerEnter`,[`pointerout`,`pointerover`]),Qt(`onPointerLeave`,[`pointerout`,`pointerover`]),Zt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Zt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Zt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Zt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Zt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Zt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){ki(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){ki(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[It];n===void 0&&(n=t[It]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Yt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!Bn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Ut(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue a}c=c.parentNode}}r=r.return}Ln(function(){var r=a,i=Mn(n),s=[];a:{var c=Si.get(e);if(c!==void 0){var l=Xn,u=e;switch(e){case`keypress`:if(Kn(n)===0)break a;case`keydown`:case`keyup`:l=mr;break;case`focusin`:u=`focus`,l=ar;break;case`focusout`:u=`blur`,l=ar;break;case`beforeblur`:case`afterblur`:l=ar;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=rr;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=ir;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=_r;break;case hi:case gi:case _i:l=or;break;case xi:l=vr;break;case`scroll`:case`scrollend`:l=Qn;break;case`wheel`:l=yr;break;case`copy`:case`cut`:case`paste`:l=sr;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=hr;break;case`submit`:l=gr;break;case`toggle`:case`beforetoggle`:l=br}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=Rn(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==jn&&(u=n.relatedTarget||n.fromElement)&&(Ut(u)||u[Ft]))break a;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?Ut(l):null,l!==null&&(f=o(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=rr,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=hr,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:Gt(c),h=l==null?u:Gt(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,Ut(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?te(c,l,Yf):null,c!==null&&Xf(s,u,c,d,!1),l!==null&&f!==null&&Xf(s,f,l,d,!0)))}a:{if(c=r?Gt(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var _=Rr;else if(A(c)){if(zr)_=Jr;else{_=Kr;var v=Gr}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&En(r.elementType)&&(_=Rr):_=qr;if(_&&=_(e,r)){Nr(s,_,n,i);break a}v&&v(e,c,r)}switch(v=r?Gt(r):window,e){case`focusin`:(A(v)||v.contentEditable===`true`)&&(ai=v,oi=r,si=null);break;case`focusout`:si=oi=ai=null;break;case`mousedown`:ci=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:ci=!1,li(s,n,i);break;case`selectionchange`:if(ii)break;case`keydown`:case`keyup`:li(s,n,i)}var y;if(Sr)b:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break b;case`compositionend`:b=`onCompositionEnd`;break b;case`compositionupdate`:b=`onCompositionUpdate`;break b}b=void 0}else k?Or(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(Tr&&n.locale!==`ko`&&(k||b!==`onCompositionStart`?b===`onCompositionEnd`&&k&&(y=Gn()):(Hn=i,Un=`value`in Hn?Hn.value:Hn.textContent,k=!0)),v=Jf(r,b),0<v.length&&(b=new cr(b,e,null,n,i),s.push({event:b,listeners:v}),y?b.data=y:(y=kr(n),y!==null&&(b.data=y)))),(y=wr?Ar(e,n):jr(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new cr(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),If(s,e,r,n,i)}Vf(s,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=Rn(e,n),i!=null&&r.unshift(qf(e,i,a)),i=Rn(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Rn(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=Rn(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function tp(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||Sn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&Sn(e,``+r);else return;break;case`className`:sn(e,`class`,r);break;case`tabIndex`:sn(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:sn(e,n,r);break;case`style`:Tn(e,r,o);return;case`data`:if(t!==`object`){sn(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)){e.removeAttribute(n);break}if(r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=kn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&tp(e,t,`name`,a.name,a,null),tp(e,t,`formEncType`,a.formEncType,a,null),tp(e,t,`formMethod`,a.formMethod,a,null),tp(e,t,`formTarget`,a.formTarget,a,null)):(tp(e,t,`encType`,a.encType,a,null),tp(e,t,`method`,a.method,a,null),tp(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=kn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=An);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=kn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),on(e,`popover`,r);break;case`xlinkActuate`:cn(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:cn(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:cn(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:cn(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:cn(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:cn(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:cn(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:cn(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:cn(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:on(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=Dn.get(n)||n,on(e,n,r);else return}rn=!0}function np(e,t,n,r,a,o){switch(n){case`style`:Tn(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)Sn(e,r);else if(typeof r==`number`||typeof r==`bigint`)Sn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=An);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:return;case`innerText`:case`textContent`:return;default:if(!Xt.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[Pt]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break a}rn=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):on(e,n,r)}return}rn=!0}function rp(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:tp(e,t,o,s,n,null)}}a&&tp(e,t,`srcSet`,n.srcSet,n,null),r&&tp(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:tp(e,t,r,d,n,null)}}_n(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:tp(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&yn(e,!!r,n,!0):yn(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:tp(e,t,s,c,n,null)}xn(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:tp(e,t,l,r,n,null)}return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:tp(e,t,u,r,n,null)}return;default:if(En(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&np(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&tp(e,t,c,r,n,null))}var ip={};function ap(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||tp(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(rn=!0),o=m;break;case`name`:m!==f&&(rn=!0),a=m;break;case`checked`:m!==f&&(rn=!0),u=m;break;case`defaultChecked`:m!==f&&(rn=!0),d=m;break;case`value`:m!==f&&(rn=!0),s=m;break;case`defaultValue`:m!==f&&(rn=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&tp(e,t,p,m,r,f)}}gn(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||tp(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(rn=!0),p=o;break;case`defaultValue`:o!==l&&(rn=!0),c=o;break;case`multiple`:o!==l&&(rn=!0),s=o;default:o!==l&&tp(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?yn(e,!!n,n?[]:``,!1):yn(e,!!n,t,!0)):yn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:tp(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(rn=!0),p=a;break;case`defaultValue`:a!==o&&(rn=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&tp(e,t,s,a,r,o)}bn(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:tp(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:p!==m&&(rn=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:tp(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&tp(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:tp(e,t,u,p,r,m)}return;default:if(En(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&np(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||np(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&tp(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||tp(e,t,f,p,r,m)}function op(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function sp(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&op(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&op(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var cp=null,lp=null;function up(e){return e.nodeType===9?e:e.ownerDocument}function dp(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function $(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=up(n).createElement(e),n[Nt]=r,n[Pt]=t,rp(n,e,t),qt(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Bt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:T({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=up(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag!==6&&(e=b(e),t.observe(e),!1)}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag!==6&&(e=b(e),t.unobserve(e),!1)}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){a:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break a}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Ut(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)a:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break a}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;a:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break a}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=te(n,a,w),t===null?t=!1:(h(t,!0,C,a,n),a=x,x=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=te(r,a,w),t===null?t=!1:(h(t,!0,ee,a,r),a=x,S=x=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=b(a),Zp(a,n)):b(a).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Ht(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Bt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=up(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&tp(e,t,r,null,ip,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===An&&(e.onclick=null),Ht(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ht(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=we.d;we.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=Bd();return e||t}function Cm(e){var t=Wt(e);t!==null&&t.tag===5&&t.type===`form`?lc(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=hn(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),rp(t,`link`,e),qt(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+hn(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+hn(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+hn(n.imageSizes)+`"]`)):i+=`[href="`+hn(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=T({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);rp(o,`link`,e),t===`style`&&(o[Vt]=!0,o.onload=o.onerror=function(){Jt(o)}),qt(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+hn(r)+`"][href="`+hn(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=T({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),rp(r,`link`,e),qt(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Kt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=T({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);qt(c),rp(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Kt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=T({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),qt(a),rp(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Kt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=T({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),qt(a),rp(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var a=(a=Ne.current)?bm(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Kt(a).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var o=Kt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(Fm(e)))?o._p||(s.instance=o,s.state.loading=5):(o=vm.get(e),o||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,o)),Lm(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Kt(a).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Pm(e){return`href="`+hn(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return T({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[Vt]){r.loading=1;return}}else t=e.createElement(`link`),t[Vt]=!0,t.onload=t.onerror=Jt.bind(null,t),rp(t,`link`,n),qt(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+hn(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+hn(n.href)+`"]`);if(r)return t.instance=r,qt(r),r;var a=T({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),qt(r),rp(r,`style`,a),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Pm(n.href);var o=e.querySelector(Fm(a));if(o)return t.state.loading|=4,t.instance=o,qt(o),o;r=Im(n),(a=vm.get(a))&&Hm(r,a),o=(e.ownerDocument||e).createElement(`link`),qt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),rp(o,`link`,r),t.state.loading|=4,Vm(o,n.precedence,e),t.instance=o;case`script`:return o=Rm(n.src),(a=e.querySelector(zm(o)))?(t.instance=a,qt(a),a):(r=n,(a=vm.get(o))&&(r=T({},n),Um(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),qt(a),rp(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Bt]||a[Nt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,qt(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),qt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),rp(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*sp());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:ce,Provider:null,Consumer:null,_currentValue:Te,_currentValue2:Te,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=St(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=St(0),this.hiddenUpdates=St(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Vi(3,null,null,t),e.current=a,a.stateNode=e,t=Ba(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},Co(a),e}function uh(e){return e?(e=zi,e):zi}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=To(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=Eo(e,r,t),n!==null&&(Fd(n,e,t),Do(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=Ii(e,67108864);t!==null&&Fd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=Md();t=Ot(t);var n=Ii(e,t);n!==null&&Fd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=D.T;D.T=null;var a=we.p;try{we.p=2,yh(e,t,n,r)}finally{we.p=a,D.T=i}}function vh(e,t,n,r){var i=D.T;D.T=null;var a=we.p;try{we.p=8,yh(e,t,n,r)}finally{we.p=a,D.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Wt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=gt(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-lt(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(nd&6)&&(_d=Ze()+500,Df(0,!1))}}break;case 31:case 13:s=Ii(a,2),s!==null&&Fd(s,a,2),Bd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=Mn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Ut(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Qe()){case $e:return 2;case et:return 8;case tt:case nt:return 32;case rt:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Wt(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Ut(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,jt(e.priority,function(){hh(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,jt(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);jn=r,n.target.dispatchEvent(r),jn=null}else return t=Wt(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Wt(n);a!==null&&(e.splice(t,3),t-=3,sc(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Pt]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Pt]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;dh(n,Md(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),Bd(),t[Ft]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=At();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=n.version;if(Kh!==`19.3.0`)throw Error(i(527,Kh,`19.3.0`));we.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode,e};var qh={bundleType:0,version:`19.3.0`,rendererPackageName:`react-dom`,currentDispatcherRef:D,reconcilerVersion:`19.3.0`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{ot=Jh.inject(qh),st=Jh}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=kc,s=Ac,c=jc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,o,s,c,Uh),e[Ft]=t.current,Wf(e),new Wh(t)}})),g=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=o(((e,t)=>{(function(){var n,r=`Expected a function`,i=`__lodash_hash_undefined__`,a=`__lodash_placeholder__`,o=1,s=2,c=8,l=16,u=32,d=64,f=128,p=256,m=512,h=1/0,g=9007199254740991,_=17976931348623157e292,v=NaN,y=4294967295,b=y-1,x=y>>>1,S=[[`ary`,f],[`bind`,o],[`bindKey`,s],[`curry`,c],[`curryRight`,l],[`flip`,m],[`partial`,u],[`partialRight`,d],[`rearg`,p]],C=`[object Arguments]`,ee=`[object Array]`,w=`[object AsyncFunction]`,te=`[object Boolean]`,T=`[object Date]`,ne=`[object DOMException]`,E=`[object Error]`,re=`[object Function]`,ie=`[object GeneratorFunction]`,ae=`[object Map]`,oe=`[object Number]`,se=`[object Null]`,ce=`[object Object]`,le=`[object Promise]`,ue=`[object Proxy]`,de=`[object RegExp]`,fe=`[object Set]`,pe=`[object String]`,me=`[object Symbol]`,he=`[object Undefined]`,ge=`[object WeakMap]`,_e=`[object WeakSet]`,ve=`[object ArrayBuffer]`,ye=`[object DataView]`,be=`[object Float32Array]`,xe=`[object Float64Array]`,Se=`[object Int8Array]`,Ce=`[object Int16Array]`,D=`[object Int32Array]`,we=`[object Uint8Array]`,Te=`[object Uint8ClampedArray]`,Ee=`[object Uint16Array]`,De=`[object Uint32Array]`,Oe=/\b__p \+= '';/g,ke=/\b(__p \+=) '' \+/g,Ae=/(__e\(.*?\)|\b__t\)) \+\n'';/g,je=/&(?:amp|lt|gt|quot|#39);/g,Me=/[&<>"']/g,Ne=RegExp(je.source),Pe=RegExp(Me.source),Fe=/<%-([\s\S]+?)%>/g,Ie=/<%([\s\S]+?)%>/g,Le=/<%=([\s\S]+?)%>/g,Re=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,ze=/^\w*$/,Be=/[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,Ve=/[\\^$.*+?()[\]{}|]/g,He=RegExp(Ve.source),Ue=/^\s+/,We=/\s/,Ge=/\{(?:\n\/\* \[wrapped with .+\] \*\/)?\n?/,Ke=/\{\n\/\* \[wrapped with (.+)\] \*/,qe=/,? & /,Je=/[^\x00-\x2f\x3a-\x40\x5b-\x60\x7b-\x7f]+/g,Ye=/[()=,{}\[\]\/\s]/,Xe=/\\(\\)?/g,Ze=/\$\{([^\\}]*(?:\\.[^\\}]*)*)\}/g,Qe=/\w*$/,$e=/^[-+]0x[0-9a-f]+$/i,et=/^0b[01]+$/i,tt=/^\[object .+?Constructor\]$/,nt=/^0o[0-7]+$/i,rt=/^(?:0|[1-9]\d*)$/,it=/[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g,at=/($^)/,ot=/['\n\r\u2028\u2029\\]/g,st=`\\ud800-\\udfff`,ct=`\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff`,lt=`\\u2700-\\u27bf`,ut=`a-z\\xdf-\\xf6\\xf8-\\xff`,dt=`\\xac\\xb1\\xd7\\xf7`,ft=`\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf`,pt=`\\u2000-\\u206f`,mt=` \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000`,ht=`A-Z\\xc0-\\xd6\\xd8-\\xde`,gt=`\\ufe0e\\ufe0f`,_t=dt+ft+pt+mt,vt=`['’]`,yt=`[`+st+`]`,bt=`[`+_t+`]`,xt=`[`+ct+`]`,St=`\\d+`,Ct=`[`+lt+`]`,wt=`[`+ut+`]`,Tt=`[^`+st+_t+St+lt+ut+ht+`]`,Et=`\\ud83c[\\udffb-\\udfff]`,Dt=`(?:`+xt+`|`+Et+`)`,Ot=`[^`+st+`]`,kt=`(?:\\ud83c[\\udde6-\\uddff]){2}`,At=`[\\ud800-\\udbff][\\udc00-\\udfff]`,jt=`[`+ht+`]`,Mt=`\\u200d`,Nt=`(?:`+wt+`|`+Tt+`)`,Pt=`(?:`+jt+`|`+Tt+`)`,Ft=`(?:`+vt+`(?:d|ll|m|re|s|t|ve))?`,It=`(?:`+vt+`(?:D|LL|M|RE|S|T|VE))?`,Lt=Dt+`?`,Rt=`[`+gt+`]?`,zt=`(?:`+Mt+`(?:`+[Ot,kt,At].join(`|`)+`)`+Rt+Lt+`)*`,Bt=`\\d*(?:1st|2nd|3rd|(?![123])\\dth)(?=\\b|[A-Z_])`,Vt=`\\d*(?:1ST|2ND|3RD|(?![123])\\dTH)(?=\\b|[a-z_])`,Ht=Rt+Lt+zt,Ut=`(?:`+[Ct,kt,At].join(`|`)+`)`+Ht,Wt=`(?:`+[Ot+xt+`?`,xt,kt,At,yt].join(`|`)+`)`,Gt=RegExp(vt,`g`),Kt=RegExp(xt,`g`),qt=RegExp(Et+`(?=`+Et+`)|`+Wt+Ht,`g`),Jt=RegExp([jt+`?`+wt+`+`+Ft+`(?=`+[bt,jt,`$`].join(`|`)+`)`,Pt+`+`+It+`(?=`+[bt,jt+Nt,`$`].join(`|`)+`)`,jt+`?`+Nt+`+`+Ft,jt+`+`+It,Vt,Bt,St,Ut].join(`|`),`g`),Yt=RegExp(`[`+Mt+st+ct+gt+`]`),Xt=/[a-z][A-Z]|[A-Z]{2}[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/,Zt=`Array.Buffer.DataView.Date.Error.Float32Array.Float64Array.Function.Int8Array.Int16Array.Int32Array.Map.Math.Object.Promise.RegExp.Set.String.Symbol.TypeError.Uint8Array.Uint8ClampedArray.Uint16Array.Uint32Array.WeakMap._.clearTimeout.isFinite.parseInt.setTimeout`.split(`.`),Qt=-1,$t={};$t[be]=$t[xe]=$t[Se]=$t[Ce]=$t[D]=$t[we]=$t[Te]=$t[Ee]=$t[De]=!0,$t[C]=$t[ee]=$t[ve]=$t[te]=$t[ye]=$t[T]=$t[E]=$t[re]=$t[ae]=$t[oe]=$t[ce]=$t[de]=$t[fe]=$t[pe]=$t[ge]=!1;var en={};en[C]=en[ee]=en[ve]=en[ye]=en[te]=en[T]=en[be]=en[xe]=en[Se]=en[Ce]=en[D]=en[ae]=en[oe]=en[ce]=en[de]=en[fe]=en[pe]=en[me]=en[we]=en[Te]=en[Ee]=en[De]=!0,en[E]=en[re]=en[ge]=!1;var tn={À:`A`,Á:`A`,Â:`A`,Ã:`A`,Ä:`A`,Å:`A`,à:`a`,á:`a`,â:`a`,ã:`a`,ä:`a`,å:`a`,Ç:`C`,ç:`c`,Ð:`D`,ð:`d`,È:`E`,É:`E`,Ê:`E`,Ë:`E`,è:`e`,é:`e`,ê:`e`,ë:`e`,Ì:`I`,Í:`I`,Î:`I`,Ï:`I`,ì:`i`,í:`i`,î:`i`,ï:`i`,Ñ:`N`,ñ:`n`,Ò:`O`,Ó:`O`,Ô:`O`,Õ:`O`,Ö:`O`,Ø:`O`,ò:`o`,ó:`o`,ô:`o`,õ:`o`,ö:`o`,ø:`o`,Ù:`U`,Ú:`U`,Û:`U`,Ü:`U`,ù:`u`,ú:`u`,û:`u`,ü:`u`,Ý:`Y`,ý:`y`,ÿ:`y`,Æ:`Ae`,æ:`ae`,Þ:`Th`,þ:`th`,ß:`ss`,Ā:`A`,Ă:`A`,Ą:`A`,ā:`a`,ă:`a`,ą:`a`,Ć:`C`,Ĉ:`C`,Ċ:`C`,Č:`C`,ć:`c`,ĉ:`c`,ċ:`c`,č:`c`,Ď:`D`,Đ:`D`,ď:`d`,đ:`d`,Ē:`E`,Ĕ:`E`,Ė:`E`,Ę:`E`,Ě:`E`,ē:`e`,ĕ:`e`,ė:`e`,ę:`e`,ě:`e`,Ĝ:`G`,Ğ:`G`,Ġ:`G`,Ģ:`G`,ĝ:`g`,ğ:`g`,ġ:`g`,ģ:`g`,Ĥ:`H`,Ħ:`H`,ĥ:`h`,ħ:`h`,Ĩ:`I`,Ī:`I`,Ĭ:`I`,Į:`I`,İ:`I`,ĩ:`i`,ī:`i`,ĭ:`i`,į:`i`,ı:`i`,Ĵ:`J`,ĵ:`j`,Ķ:`K`,ķ:`k`,ĸ:`k`,Ĺ:`L`,Ļ:`L`,Ľ:`L`,Ŀ:`L`,Ł:`L`,ĺ:`l`,ļ:`l`,ľ:`l`,ŀ:`l`,ł:`l`,Ń:`N`,Ņ:`N`,Ň:`N`,Ŋ:`N`,ń:`n`,ņ:`n`,ň:`n`,ŋ:`n`,Ō:`O`,Ŏ:`O`,Ő:`O`,ō:`o`,ŏ:`o`,ő:`o`,Ŕ:`R`,Ŗ:`R`,Ř:`R`,ŕ:`r`,ŗ:`r`,ř:`r`,Ś:`S`,Ŝ:`S`,Ş:`S`,Š:`S`,ś:`s`,ŝ:`s`,ş:`s`,š:`s`,Ţ:`T`,Ť:`T`,Ŧ:`T`,ţ:`t`,ť:`t`,ŧ:`t`,Ũ:`U`,Ū:`U`,Ŭ:`U`,Ů:`U`,Ű:`U`,Ų:`U`,ũ:`u`,ū:`u`,ŭ:`u`,ů:`u`,ű:`u`,ų:`u`,Ŵ:`W`,ŵ:`w`,Ŷ:`Y`,ŷ:`y`,Ÿ:`Y`,Ź:`Z`,Ż:`Z`,Ž:`Z`,ź:`z`,ż:`z`,ž:`z`,Ĳ:`IJ`,ĳ:`ij`,Œ:`Oe`,œ:`oe`,ŉ:`'n`,ſ:`s`},nn={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},rn={"&amp;":`&`,"&lt;":`<`,"&gt;":`>`,"&quot;":`"`,"&#39;":`'`},an={"\\":`\\`,"'":`'`,"\n":`n`,"\r":`r`,"\u2028":`u2028`,"\u2029":`u2029`},on=parseFloat,sn=parseInt,cn=typeof global==`object`&&global&&global.Object===Object&&global,ln=typeof self==`object`&&self&&self.Object===Object&&self,un=cn||ln||Function(`return this`)(),dn=typeof e==`object`&&e&&!e.nodeType&&e,fn=dn&&typeof t==`object`&&t&&!t.nodeType&&t,pn=fn&&fn.exports===dn,mn=pn&&cn.process,hn=function(){try{return fn&&fn.require&&fn.require(`util`).types||mn&&mn.binding&&mn.binding(`util`)}catch{}}(),gn=hn&&hn.isArrayBuffer,_n=hn&&hn.isDate,vn=hn&&hn.isMap,yn=hn&&hn.isRegExp,bn=hn&&hn.isSet,xn=hn&&hn.isTypedArray;function Sn(e,t,n){switch(n.length){case 0:return e.call(t);case 1:return e.call(t,n[0]);case 2:return e.call(t,n[0],n[1]);case 3:return e.call(t,n[0],n[1],n[2])}return e.apply(t,n)}function Cn(e,t,n,r){for(var i=-1,a=e==null?0:e.length;++i<a;){var o=e[i];t(r,o,n(o),e)}return r}function wn(e,t){for(var n=-1,r=e==null?0:e.length;++n<r&&t(e[n],n,e)!==!1;);return e}function Tn(e,t){for(var n=e==null?0:e.length;n--&&t(e[n],n,e)!==!1;);return e}function En(e,t){for(var n=-1,r=e==null?0:e.length;++n<r;)if(!t(e[n],n,e))return!1;return!0}function Dn(e,t){for(var n=-1,r=e==null?0:e.length,i=0,a=[];++n<r;){var o=e[n];t(o,n,e)&&(a[i++]=o)}return a}function On(e,t){return!!(e!=null&&e.length)&&Bn(e,t,0)>-1}function kn(e,t,n){for(var r=-1,i=e==null?0:e.length;++r<i;)if(n(t,e[r]))return!0;return!1}function An(e,t){for(var n=-1,r=e==null?0:e.length,i=Array(r);++n<r;)i[n]=t(e[n],n,e);return i}function jn(e,t){for(var n=-1,r=t.length,i=e.length;++n<r;)e[i+n]=t[n];return e}function Mn(e,t,n,r){var i=-1,a=e==null?0:e.length;for(r&&a&&(n=e[++i]);++i<a;)n=t(n,e[i],i,e);return n}function Nn(e,t,n,r){var i=e==null?0:e.length;for(r&&i&&(n=e[--i]);i--;)n=t(n,e[i],i,e);return n}function Pn(e,t){for(var n=-1,r=e==null?0:e.length;++n<r;)if(t(e[n],n,e))return!0;return!1}var Fn=Wn(`length`);function In(e){return e.split(``)}function Ln(e){return e.match(Je)||[]}function Rn(e,t,n){var r;return n(e,function(e,n,i){if(t(e,n,i))return r=n,!1}),r}function zn(e,t,n,r){for(var i=e.length,a=n+(r?1:-1);r?a--:++a<i;)if(t(e[a],a,e))return a;return-1}function Bn(e,t,n){return t===t?hr(e,t,n):zn(e,Hn,n)}function Vn(e,t,n,r){for(var i=n-1,a=e.length;++i<a;)if(r(e[i],t))return i;return-1}function Hn(e){return e!==e}function Un(e,t){var n=e==null?0:e.length;return n?qn(e,t)/n:v}function Wn(e){return function(t){return t==null?n:t[e]}}function Gn(e){return function(t){return e==null?n:e[t]}}function Kn(e,t,n,r,i){return i(e,function(e,i,a){n=r?(r=!1,e):t(n,e,i,a)}),n}function O(e,t){var n=e.length;for(e.sort(t);n--;)e[n]=e[n].value;return e}function qn(e,t){for(var r,i=-1,a=e.length;++i<a;){var o=t(e[i]);o!==n&&(r=r===n?o:r+o)}return r}function Jn(e,t){for(var n=-1,r=Array(e);++n<e;)r[n]=t(n);return r}function Yn(e,t){return An(t,function(t){return[t,e[t]]})}function Xn(e){return e&&e.slice(0,yr(e)+1).replace(Ue,``)}function Zn(e){return function(t){return e(t)}}function Qn(e,t){return An(t,function(t){return e[t]})}function $n(e,t){return e.has(t)}function er(e,t){for(var n=-1,r=e.length;++n<r&&Bn(t,e[n],0)>-1;);return n}function tr(e,t){for(var n=e.length;n--&&Bn(t,e[n],0)>-1;);return n}function nr(e,t){for(var n=e.length,r=0;n--;)e[n]===t&&++r;return r}var rr=Gn(tn),ir=Gn(nn);function ar(e){return`\\`+an[e]}function or(e,t){return e==null?n:e[t]}function sr(e){return Yt.test(e)}function cr(e){return Xt.test(e)}function lr(e){for(var t,n=[];!(t=e.next()).done;)n.push(t.value);return n}function ur(e){var t=-1,n=Array(e.size);return e.forEach(function(e,r){n[++t]=[r,e]}),n}function dr(e,t){return function(n){return e(t(n))}}function fr(e,t){for(var n=-1,r=e.length,i=0,o=[];++n<r;){var s=e[n];(s===t||s===a)&&(e[n]=a,o[i++]=n)}return o}function pr(e){var t=-1,n=Array(e.size);return e.forEach(function(e){n[++t]=e}),n}function mr(e){var t=-1,n=Array(e.size);return e.forEach(function(e){n[++t]=[e,e]}),n}function hr(e,t,n){for(var r=n-1,i=e.length;++r<i;)if(e[r]===t)return r;return-1}function gr(e,t,n){for(var r=n+1;r--;)if(e[r]===t)return r;return r}function _r(e){return sr(e)?xr(e):Fn(e)}function vr(e){return sr(e)?Sr(e):In(e)}function yr(e){for(var t=e.length;t--&&We.test(e.charAt(t)););return t}var br=Gn(rn);function xr(e){for(var t=qt.lastIndex=0;qt.test(e);)++t;return t}function Sr(e){return e.match(qt)||[]}function Cr(e){return e.match(Jt)||[]}var wr=(function e(t){t=t==null?un:wr.defaults(un.Object(),t,wr.pick(un,Zt));var We=t.Array,Je=t.Date,st=t.Error,ct=t.Function,lt=t.Math,ut=t.Object,dt=t.RegExp,ft=t.String,pt=t.TypeError,mt=We.prototype,ht=ct.prototype,gt=ut.prototype,_t=t[`__core-js_shared__`],vt=ht.toString,yt=gt.hasOwnProperty,bt=0,xt=function(){var e=/[^.]+$/.exec(_t&&_t.keys&&_t.keys.IE_PROTO||``);return e?`Symbol(src)_1.`+e:``}(),St=gt.toString,Ct=vt.call(ut),wt=un._,Tt=dt(`^`+vt.call(yt).replace(Ve,`\\$&`).replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,`$1.*?`)+`$`),Et=pn?t.Buffer:n,Dt=t.Symbol,Ot=t.Uint8Array,kt=Et?Et.allocUnsafe:n,At=dr(ut.getPrototypeOf,ut),jt=ut.create,Mt=gt.propertyIsEnumerable,Nt=mt.splice,Pt=Dt?Dt.isConcatSpreadable:n,Ft=Dt?Dt.iterator:n,It=Dt?Dt.toStringTag:n,Lt=function(){try{var e=Jo(ut,`defineProperty`);return e({},``,{}),e}catch{}}(),Rt=t.clearTimeout!==un.clearTimeout&&t.clearTimeout,zt=Je&&Je.now!==un.Date.now&&Je.now,Bt=t.setTimeout!==un.setTimeout&&t.setTimeout,Vt=lt.ceil,Ht=lt.floor,Ut=ut.getOwnPropertySymbols,Wt=Et?Et.isBuffer:n,qt=t.isFinite,Jt=mt.join,Yt=dr(ut.keys,ut),Xt=lt.max,tn=lt.min,nn=Je.now,rn=t.parseInt,an=lt.random,cn=mt.reverse,ln=Jo(t,`DataView`),dn=Jo(t,`Map`),fn=Jo(t,`Promise`),mn=Jo(t,`Set`),hn=Jo(t,`WeakMap`),Fn=Jo(ut,`create`),In=hn&&new hn,Gn={},hr=js(ln),xr=js(dn),Sr=js(fn),Tr=js(mn),Er=js(hn),Dr=Dt?Dt.prototype:n,Or=Dr?Dr.valueOf:n,kr=Dr?Dr.toString:n;function k(e){if(Su(e)&&!R(e)&&!(e instanceof A)){if(e instanceof Mr)return e;if(yt.call(e,`__wrapped__`))return Ns(e)}return new Mr(e)}var Ar=function(){function e(){}return function(t){if(!xu(t))return{};if(jt)return jt(t);e.prototype=t;var r=new e;return e.prototype=n,r}}();function jr(){}function Mr(e,t){this.__wrapped__=e,this.__actions__=[],this.__chain__=!!t,this.__index__=0,this.__values__=n}k.templateSettings={escape:Fe,evaluate:Ie,interpolate:Le,variable:``,imports:{_:k}},k.prototype=jr.prototype,k.prototype.constructor=k,Mr.prototype=Ar(jr.prototype),Mr.prototype.constructor=Mr;function A(e){this.__wrapped__=e,this.__actions__=[],this.__dir__=1,this.__filtered__=!1,this.__iteratees__=[],this.__takeCount__=y,this.__views__=[]}function Nr(){var e=new A(this.__wrapped__);return e.__actions__=oo(this.__actions__),e.__dir__=this.__dir__,e.__filtered__=this.__filtered__,e.__iteratees__=oo(this.__iteratees__),e.__takeCount__=this.__takeCount__,e.__views__=oo(this.__views__),e}function Pr(){if(this.__filtered__){var e=new A(this);e.__dir__=-1,e.__filtered__=!0}else e=this.clone(),e.__dir__*=-1;return e}function Fr(){var e=this.__wrapped__.value(),t=this.__dir__,n=R(e),r=t<0,i=n?e.length:0,a=Zo(0,i,this.__views__),o=a.start,s=a.end,c=s-o,l=r?s:o-1,u=this.__iteratees__,d=u.length,f=0,p=tn(c,this.__takeCount__);if(!n||!r&&i==c&&p==c)return Va(e,this.__actions__);var m=[];outer:for(;c--&&f<p;){l+=t;for(var h=-1,g=e[l];++h<d;){var _=u[h],v=_.iteratee,y=_.type,b=v(g);if(y==2)g=b;else if(!b){if(y==1)continue outer;break outer}}m[f++]=g}return m}A.prototype=Ar(jr.prototype),A.prototype.constructor=A;function Ir(e){var t=-1,n=e==null?0:e.length;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}function Lr(){this.__data__=Fn?Fn(null):{},this.size=0}function Rr(e){var t=this.has(e)&&delete this.__data__[e];return this.size-=+!!t,t}function zr(e){var t=this.__data__;if(Fn){var r=t[e];return r===i?n:r}return yt.call(t,e)?t[e]:n}function Br(e){var t=this.__data__;return Fn?t[e]!==n:yt.call(t,e)}function Vr(e,t){var r=this.__data__;return this.size+=+!this.has(e),r[e]=Fn&&t===n?i:t,this}Ir.prototype.clear=Lr,Ir.prototype.delete=Rr,Ir.prototype.get=zr,Ir.prototype.has=Br,Ir.prototype.set=Vr;function Hr(e){var t=-1,n=e==null?0:e.length;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}function Ur(){this.__data__=[],this.size=0}function Wr(e){var t=this.__data__,n=hi(t,e);return n<0?!1:(n==t.length-1?t.pop():Nt.call(t,n,1),--this.size,!0)}function Gr(e){var t=this.__data__,r=hi(t,e);return r<0?n:t[r][1]}function Kr(e){return hi(this.__data__,e)>-1}function qr(e,t){var n=this.__data__,r=hi(n,e);return r<0?(++this.size,n.push([e,t])):n[r][1]=t,this}Hr.prototype.clear=Ur,Hr.prototype.delete=Wr,Hr.prototype.get=Gr,Hr.prototype.has=Kr,Hr.prototype.set=qr;function Jr(e){var t=-1,n=e==null?0:e.length;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}function Yr(){this.size=0,this.__data__={hash:new Ir,map:new(dn||Hr),string:new Ir}}function Xr(e){var t=Ko(this,e).delete(e);return this.size-=+!!t,t}function Zr(e){return Ko(this,e).get(e)}function Qr(e){return Ko(this,e).has(e)}function $r(e,t){var n=Ko(this,e),r=n.size;return n.set(e,t),this.size+=n.size==r?0:1,this}Jr.prototype.clear=Yr,Jr.prototype.delete=Xr,Jr.prototype.get=Zr,Jr.prototype.has=Qr,Jr.prototype.set=$r;function ei(e){var t=-1,n=e==null?0:e.length;for(this.__data__=new Jr;++t<n;)this.add(e[t])}function ti(e){return this.__data__.set(e,i),this}function ni(e){return this.__data__.has(e)}ei.prototype.add=ei.prototype.push=ti,ei.prototype.has=ni;function ri(e){var t=this.__data__=new Hr(e);this.size=t.size}function ii(){this.__data__=new Hr,this.size=0}function ai(e){var t=this.__data__,n=t.delete(e);return this.size=t.size,n}function oi(e){return this.__data__.get(e)}function si(e){return this.__data__.has(e)}function ci(e,t){var n=this.__data__;if(n instanceof Hr){var r=n.__data__;if(!dn||r.length<199)return r.push([e,t]),this.size=++n.size,this;n=this.__data__=new Jr(r)}return n.set(e,t),this.size=n.size,this}ri.prototype.clear=ii,ri.prototype.delete=ai,ri.prototype.get=oi,ri.prototype.has=si,ri.prototype.set=ci;function li(e,t){var n=R(e),r=!n&&au(e),i=!n&&!r&&uu(e),a=!n&&!r&&!i&&Lu(e),o=n||r||i||a,s=o?Jn(e.length,ft):[],c=s.length;for(var l in e)(t||yt.call(e,l))&&!(o&&(l==`length`||i&&(l==`offset`||l==`parent`)||a&&(l==`buffer`||l==`byteLength`||l==`byteOffset`)||as(l,c)))&&s.push(l);return s}function ui(e){var t=e.length;return t?e[xa(0,t-1)]:n}function di(e,t){return Os(oo(e),xi(t,0,e.length))}function fi(e){return Os(oo(e))}function pi(e,t,r){(r!==n&&!nu(e[t],r)||r===n&&!(t in e))&&yi(e,t,r)}function mi(e,t,r){var i=e[t];(!(yt.call(e,t)&&nu(i,r))||r===n&&!(t in e))&&yi(e,t,r)}function hi(e,t){for(var n=e.length;n--;)if(nu(e[n][0],t))return n;return-1}function gi(e,t,n,r){return Di(e,function(e,i,a){t(r,e,n(e),a)}),r}function _i(e,t){return e&&so(t,cd(t),e)}function vi(e,t){return e&&so(t,ld(t),e)}function yi(e,t,n){t==`__proto__`&&Lt?Lt(e,t,{configurable:!0,enumerable:!0,value:n,writable:!0}):e[t]=n}function bi(e,t){for(var r=-1,i=t.length,a=We(i),o=e==null;++r<i;)a[r]=o?n:ad(e,t[r]);return a}function xi(e,t,r){return e===e&&(r!==n&&(e=e<=r?e:r),t!==n&&(e=e>=t?e:t)),e}function Si(e,t,r,i,a,o){var s,c=t&1,l=t&2,u=t&4;if(r&&(s=a?r(e,i,a,o):r(e)),s!==n)return s;if(!xu(e))return e;var d=R(e);if(d){if(s=es(e),!c)return oo(e,s)}else{var f=Xo(e),p=f==re||f==ie;if(uu(e))return Xa(e,c);if(f==ce||f==C||p&&!a){if(s=l||p?{}:ts(e),!c)return l?lo(e,vi(s,e)):co(e,_i(s,e))}else{if(!en[f])return a?e:{};s=ns(e,f,c)}}o||=new ri;var m=o.get(e);if(m)return m;o.set(e,s),Pu(e)?e.forEach(function(n){s.add(Si(n,t,r,n,e,o))}):Cu(e)&&e.forEach(function(n,i){s.set(i,Si(n,t,r,i,e,o))});var h=d?n:(u?l?Uo:Ho:l?ld:cd)(e);return wn(h||e,function(n,i){h&&(i=n,n=e[i]),mi(s,i,Si(n,t,r,i,e,o))}),s}function Ci(e){var t=cd(e);return function(n){return wi(n,e,t)}}function wi(e,t,r){var i=r.length;if(e==null)return!i;for(e=ut(e);i--;){var a=r[i],o=t[a],s=e[a];if(s===n&&!(a in e)||!o(s))return!1}return!0}function Ti(e,t,i){if(typeof e!=`function`)throw new pt(r);return ws(function(){e.apply(n,i)},t)}function Ei(e,t,n,r){var i=-1,a=On,o=!0,s=e.length,c=[],l=t.length;if(!s)return c;n&&(t=An(t,Zn(n))),r?(a=kn,o=!1):t.length>=200&&(a=$n,o=!1,t=new ei(t));outer:for(;++i<s;){var u=e[i],d=n==null?u:n(u);if(u=r||u!==0?u:0,o&&d===d){for(var f=l;f--;)if(t[f]===d)continue outer;c.push(u)}else a(t,d,r)||c.push(u)}return c}var Di=po(Ii),Oi=po(Li,!0);function ki(e,t){var n=!0;return Di(e,function(e,r,i){return n=!!t(e,r,i),n}),n}function Ai(e,t,r){for(var i=-1,a=e.length;++i<a;){var o=e[i],s=t(o);if(s!=null&&(c===n?s===s&&!Iu(s):r(s,c)))var c=s,l=o}return l}function ji(e,t,r,i){var a=e.length;for(r=B(r),r<0&&(r=-r>a?0:a+r),i=i===n||i>a?a:B(i),i<0&&(i+=a),i=r>i?0:Wu(i);r<i;)e[r++]=t;return e}function Mi(e,t){var n=[];return Di(e,function(e,r,i){t(e,r,i)&&n.push(e)}),n}function Ni(e,t,n,r,i){var a=-1,o=e.length;for(n||=is,i||=[];++a<o;){var s=e[a];t>0&&n(s)?t>1?Ni(s,t-1,n,r,i):jn(i,s):r||(i[i.length]=s)}return i}var Pi=mo(),Fi=mo(!0);function Ii(e,t){return e&&Pi(e,t,cd)}function Li(e,t){return e&&Fi(e,t,cd)}function Ri(e,t){return Dn(t,function(t){return vu(e[t])})}function zi(e,t){t=Ka(t,e);for(var r=0,i=t.length;e!=null&&r<i;)e=e[As(t[r++])];return r&&r==i?e:n}function Bi(e,t,n){var r=t(e);return R(e)?r:jn(r,n(e))}function Vi(e){return e==null?e===n?he:se:It&&It in ut(e)?F(e):vs(e)}function Hi(e,t){return e>t}function Ui(e,t){return e!=null&&yt.call(e,t)}function Wi(e,t){return e!=null&&t in ut(e)}function Gi(e,t,n){return e>=tn(t,n)&&e<Xt(t,n)}function Ki(e,t,r){for(var i=r?kn:On,a=e[0].length,o=e.length,s=o,c=We(o),l=1/0,u=[];s--;){var d=e[s];s&&t&&(d=An(d,Zn(t))),l=tn(d.length,l),c[s]=!r&&(t||a>=120&&d.length>=120)?new ei(s&&d):n}d=e[0];var f=-1,p=c[0];outer:for(;++f<a&&u.length<l;){var m=d[f],h=t?t(m):m;if(m=r||m!==0?m:0,!(p?$n(p,h):i(u,h,r))){for(s=o;--s;){var g=c[s];if(!(g?$n(g,h):i(e[s],h,r)))continue outer}p&&p.push(h),u.push(m)}}return u}function qi(e,t,n,r){return Ii(e,function(e,i,a){t(r,n(e),i,a)}),r}function Ji(e,t,r){t=Ka(t,e),e=bs(e,t);var i=e==null?e:e[As(ic(t))];return i==null?n:Sn(i,e,r)}function Yi(e){return Su(e)&&Vi(e)==C}function Xi(e){return Su(e)&&Vi(e)==ve}function Zi(e){return Su(e)&&Vi(e)==T}function Qi(e,t,n,r,i){return e===t?!0:e==null||t==null||!Su(e)&&!Su(t)?e!==e&&t!==t:$i(e,t,n,r,Qi,i)}function $i(e,t,n,r,i,a){var o=R(e),s=R(t),c=o?ee:Xo(e),l=s?ee:Xo(t);c=c==C?ce:c,l=l==C?ce:l;var u=c==ce,d=l==ce,f=c==l;if(f&&uu(e)){if(!uu(t))return!1;o=!0,u=!1}if(f&&!u)return a||=new ri,o||Lu(e)?Ro(e,t,n,r,i,a):zo(e,t,c,n,r,i,a);if(!(n&1)){var p=u&&yt.call(e,`__wrapped__`),m=d&&yt.call(t,`__wrapped__`);if(p||m){var h=p?e.value():e,g=m?t.value():t;return a||=new ri,i(h,g,n,r,a)}}return f?(a||=new ri,Bo(e,t,n,r,i,a)):!1}function ea(e){return Su(e)&&Xo(e)==ae}function ta(e,t,r,i){var a=r.length,o=a,s=!i;if(e==null)return!o;for(e=ut(e);a--;){var c=r[a];if(s&&c[2]?c[1]!==e[c[0]]:!(c[0]in e))return!1}for(;++a<o;){c=r[a];var l=c[0],u=e[l],d=c[1];if(s&&c[2]){if(u===n&&!(l in e))return!1}else{var f=new ri;if(i)var p=i(u,d,l,e,t,f);if(!(p===n?Qi(d,u,3,i,f):p))return!1}}return!0}function na(e){return!xu(e)||us(e)?!1:(vu(e)?Tt:tt).test(js(e))}function ra(e){return Su(e)&&Vi(e)==de}function ia(e){return Su(e)&&Xo(e)==fe}function aa(e){return Su(e)&&bu(e.length)&&!!$t[Vi(e)]}function oa(e){return typeof e==`function`?e:e==null?hf:typeof e==`object`?R(e)?fa(e[0],e[1]):da(e):Of(e)}function sa(e){if(!fs(e))return Yt(e);var t=[];for(var n in ut(e))yt.call(e,n)&&n!=`constructor`&&t.push(n);return t}function ca(e){if(!xu(e))return _s(e);var t=fs(e),n=[];for(var r in e)(r!=`constructor`||!t&&yt.call(e,r))&&n.push(r);return n}function la(e,t){return e<t}function ua(e,t){var n=-1,r=su(e)?We(e.length):[];return Di(e,function(e,i,a){r[++n]=t(e,i,a)}),r}function da(e){var t=qo(e);return t.length==1&&t[0][2]?ms(t[0][0],t[0][1]):function(n){return n===e||ta(n,e,t)}}function fa(e,t){return ss(e)&&ps(t)?ms(As(e),t):function(r){var i=ad(r,e);return i===n&&i===t?J(r,e):Qi(t,i,3)}}function pa(e,t,r,i,a){e!==t&&Pi(t,function(o,s){if(a||=new ri,xu(o))j(e,t,s,r,pa,i,a);else{var c=i?i(Ss(e,s),o,s+``,e,t,a):n;c===n&&(c=o),pi(e,s,c)}},ld)}function j(e,t,r,i,a,o,s){var c=Ss(e,r),l=Ss(t,r),u=s.get(l);if(u){pi(e,r,u);return}var d=o?o(c,l,r+``,e,t,s):n,f=d===n;if(f){var p=R(l),m=!p&&uu(l),h=!p&&!m&&Lu(l);d=l,p||m||h?R(c)?d=c:cu(c)?d=oo(c):m?(f=!1,d=Xa(l,!0)):h?(f=!1,d=to(l,!0)):d=[]:ju(l)||au(l)?(d=c,au(c)?d=Ku(c):(!xu(c)||vu(c))&&(d=ts(l))):f=!1}f&&(s.set(l,d),a(d,l,i,o,s),s.delete(l)),pi(e,r,d)}function ma(e,t){var r=e.length;if(r)return t+=t<0?r:0,as(t,r)?e[t]:n}function ha(e,t,n){t=t.length?An(t,function(e){return R(e)?function(t){return zi(t,e.length===1?e[0]:e)}:e}):[hf];var r=-1;return t=An(t,Zn(P())),O(ua(e,function(e,n,i){return{criteria:An(t,function(t){return t(e)}),index:++r,value:e}}),function(e,t){return ro(e,t,n)})}function ga(e,t){return _a(e,t,function(t,n){return J(e,n)})}function _a(e,t,n){for(var r=-1,i=t.length,a={};++r<i;){var o=t[r],s=zi(e,o);n(s,o)&&Ea(a,Ka(o,e),s)}return a}function va(e){return function(t){return zi(t,e)}}function ya(e,t,n,r){var i=r?Vn:Bn,a=-1,o=t.length,s=e;for(e===t&&(t=oo(t)),n&&(s=An(e,Zn(n)));++a<o;)for(var c=0,l=t[a],u=n?n(l):l;(c=i(s,u,c,r))>-1;)s!==e&&Nt.call(s,c,1),Nt.call(e,c,1);return e}function ba(e,t){for(var n=e?t.length:0,r=n-1;n--;){var i=t[n];if(n==r||i!==a){var a=i;as(i)?Nt.call(e,i,1):Ra(e,i)}}return e}function xa(e,t){return e+Ht(an()*(t-e+1))}function Sa(e,t,n,r){for(var i=-1,a=Xt(Vt((t-e)/(n||1)),0),o=We(a);a--;)o[r?a:++i]=e,e+=n;return o}function Ca(e,t){var n=``;if(!e||t<1||t>g)return n;do t%2&&(n+=e),t=Ht(t/2),t&&(e+=e);while(t);return n}function M(e,t){return Ts(ys(e,t,hf),e+``)}function wa(e){return ui(Dd(e))}function Ta(e,t){var n=Dd(e);return Os(n,xi(t,0,n.length))}function Ea(e,t,r,i){if(!xu(e))return e;t=Ka(t,e);for(var a=-1,o=t.length,s=o-1,c=e;c!=null&&++a<o;){var l=As(t[a]),u=r;if(l===`__proto__`||l===`constructor`||l===`prototype`)return e;if(a!=s){var d=c[l];u=i?i(d,l,c):n,u===n&&(u=xu(d)?d:as(t[a+1])?[]:{})}mi(c,l,u),c=c[l]}return e}var Da=In?function(e,t){return In.set(e,t),e}:hf,Oa=Lt?function(e,t){return Lt(e,`toString`,{configurable:!0,enumerable:!1,value:ff(t),writable:!0})}:hf;function ka(e){return Os(Dd(e))}function Aa(e,t,n){var r=-1,i=e.length;t<0&&(t=-t>i?0:i+t),n=n>i?i:n,n<0&&(n+=i),i=t>n?0:n-t>>>0,t>>>=0;for(var a=We(i);++r<i;)a[r]=e[r+t];return a}function ja(e,t){var n;return Di(e,function(e,r,i){return n=t(e,r,i),!n}),!!n}function Ma(e,t,n){var r=0,i=e==null?r:e.length;if(typeof t==`number`&&t===t&&i<=x){for(;r<i;){var a=r+i>>>1,o=e[a];o!==null&&!Iu(o)&&(n?o<=t:o<t)?r=a+1:i=a}return i}return Na(e,t,hf,n)}function Na(e,t,r,i){var a=0,o=e==null?0:e.length;if(o===0)return 0;t=r(t);for(var s=t!==t,c=t===null,l=Iu(t),u=t===n;a<o;){var d=Ht((a+o)/2),f=r(e[d]),p=f!==n,m=f===null,h=f===f,g=Iu(f);if(s)var _=i||h;else _=u?h&&(i||p):c?h&&p&&(i||!m):l?h&&p&&!m&&(i||!g):m||g?!1:i?f<=t:f<t;_?a=d+1:o=d}return tn(o,b)}function Pa(e,t){for(var n=-1,r=e.length,i=0,a=[];++n<r;){var o=e[n],s=t?t(o):o;if(!n||!nu(s,c)){var c=s;a[i++]=o===0?0:o}}return a}function Fa(e){return typeof e==`number`?e:Iu(e)?v:+e}function Ia(e){if(typeof e==`string`)return e;if(R(e))return An(e,Ia)+``;if(Iu(e))return kr?kr.call(e):``;var t=e+``;return t==`0`&&1/e==-1/0?`-0`:t}function La(e,t,n){var r=-1,i=On,a=e.length,o=!0,s=[],c=s;if(n)o=!1,i=kn;else if(a>=200){var l=t?null:Mo(e);if(l)return pr(l);o=!1,i=$n,c=new ei}else c=t?[]:s;outer:for(;++r<a;){var u=e[r],d=t?t(u):u;if(u=n||u!==0?u:0,o&&d===d){for(var f=c.length;f--;)if(c[f]===d)continue outer;t&&c.push(d),s.push(u)}else i(c,d,n)||(c!==s&&c.push(d),s.push(u))}return s}function Ra(e,t){t=Ka(t,e);var n=-1,r=t.length;if(!r)return!0;for(;++n<r;){var i=As(t[n]);if(i===`__proto__`&&!yt.call(e,`__proto__`)||(i===`constructor`||i===`prototype`)&&n<r-1)return!1}var a=bs(e,t);return a==null||delete a[As(ic(t))]}function za(e,t,n,r){return Ea(e,t,n(zi(e,t)),r)}function Ba(e,t,n,r){for(var i=e.length,a=r?i:-1;(r?a--:++a<i)&&t(e[a],a,e););return n?Aa(e,r?0:a,r?a+1:i):Aa(e,r?a+1:0,r?i:a)}function Va(e,t){var n=e;return n instanceof A&&(n=n.value()),Mn(t,function(e,t){return t.func.apply(t.thisArg,jn([e],t.args))},n)}function Ha(e,t,n){var r=e.length;if(r<2)return r?La(e[0]):[];for(var i=-1,a=We(r);++i<r;)for(var o=e[i],s=-1;++s<r;)s!=i&&(a[i]=Ei(a[i]||o,e[s],t,n));return La(Ni(a,1),t,n)}function Ua(e,t,r){for(var i=-1,a=e.length,o=t.length,s={};++i<a;){var c=i<o?t[i]:n;r(s,e[i],c)}return s}function Wa(e){return cu(e)?e:[]}function Ga(e){return typeof e==`function`?e:hf}function Ka(e,t){return R(e)?e:ss(e,t)?[e]:ks(V(e))}var qa=M;function Ja(e,t,r){var i=e.length;return r=r===n?i:r,!t&&r>=i?e:Aa(e,t,r)}var Ya=Rt||function(e){return un.clearTimeout(e)};function Xa(e,t){if(t)return e.slice();var n=e.length,r=kt?kt(n):new e.constructor(n);return e.copy(r),r}function Za(e){var t=new e.constructor(e.byteLength);return new Ot(t).set(new Ot(e)),t}function Qa(e,t){var n=t?Za(e.buffer):e.buffer;return new e.constructor(n,e.byteOffset,e.byteLength)}function $a(e){var t=new e.constructor(e.source,Qe.exec(e));return t.lastIndex=e.lastIndex,t}function eo(e){return Or?ut(Or.call(e)):{}}function to(e,t){var n=t?Za(e.buffer):e.buffer;return new e.constructor(n,e.byteOffset,e.length)}function no(e,t){if(e!==t){var r=e!==n,i=e===null,a=e===e,o=Iu(e),s=t!==n,c=t===null,l=t===t,u=Iu(t);if(!c&&!u&&!o&&e>t||o&&s&&l&&!c&&!u||i&&s&&l||!r&&l||!a)return 1;if(!i&&!o&&!u&&e<t||u&&r&&a&&!i&&!o||c&&r&&a||!s&&a||!l)return-1}return 0}function ro(e,t,n){for(var r=-1,i=e.criteria,a=t.criteria,o=i.length,s=n.length;++r<o;){var c=no(i[r],a[r]);if(c)return r>=s?c:c*(n[r]==`desc`?-1:1)}return e.index-t.index}function io(e,t,n,r){for(var i=-1,a=e.length,o=n.length,s=-1,c=t.length,l=Xt(a-o,0),u=We(c+l),d=!r;++s<c;)u[s]=t[s];for(;++i<o;)(d||i<a)&&(u[n[i]]=e[i]);for(;l--;)u[s++]=e[i++];return u}function ao(e,t,n,r){for(var i=-1,a=e.length,o=-1,s=n.length,c=-1,l=t.length,u=Xt(a-s,0),d=We(u+l),f=!r;++i<u;)d[i]=e[i];for(var p=i;++c<l;)d[p+c]=t[c];for(;++o<s;)(f||i<a)&&(d[p+n[o]]=e[i++]);return d}function oo(e,t){var n=-1,r=e.length;for(t||=We(r);++n<r;)t[n]=e[n];return t}function so(e,t,r,i){var a=!r;r||={};for(var o=-1,s=t.length;++o<s;){var c=t[o],l=i?i(r[c],e[c],c,r,e):n;l===n&&(l=e[c]),a?yi(r,c,l):mi(r,c,l)}return r}function co(e,t){return so(e,I(e),t)}function lo(e,t){return so(e,Yo(e),t)}function uo(e,t){return function(n,r){var i=R(n)?Cn:gi,a=t?t():{};return i(n,e,P(r,2),a)}}function fo(e){return M(function(t,r){var i=-1,a=r.length,o=a>1?r[a-1]:n,s=a>2?r[2]:n;for(o=e.length>3&&typeof o==`function`?(a--,o):n,s&&os(r[0],r[1],s)&&(o=a<3?n:o,a=1),t=ut(t);++i<a;){var c=r[i];c&&e(t,c,i,o)}return t})}function po(e,t){return function(n,r){if(n==null)return n;if(!su(n))return e(n,r);for(var i=n.length,a=t?i:-1,o=ut(n);(t?a--:++a<i)&&r(o[a],a,o)!==!1;);return n}}function mo(e){return function(t,n,r){for(var i=-1,a=ut(t),o=r(t),s=o.length;s--;){var c=o[e?s:++i];if(n(a[c],c,a)===!1)break}return t}}function ho(e,t,n){var r=t&o,i=vo(e);function a(){return(this&&this!==un&&this instanceof a?i:e).apply(r?n:this,arguments)}return a}function go(e){return function(t){t=V(t);var r=sr(t)?vr(t):n,i=r?r[0]:t.charAt(0),a=r?Ja(r,1).join(``):t.slice(1);return i[e]()+a}}function _o(e){return function(t){return Mn(sf(Pd(t).replace(Gt,``)),e,``)}}function vo(e){return function(){var t=arguments;switch(t.length){case 0:return new e;case 1:return new e(t[0]);case 2:return new e(t[0],t[1]);case 3:return new e(t[0],t[1],t[2]);case 4:return new e(t[0],t[1],t[2],t[3]);case 5:return new e(t[0],t[1],t[2],t[3],t[4]);case 6:return new e(t[0],t[1],t[2],t[3],t[4],t[5]);case 7:return new e(t[0],t[1],t[2],t[3],t[4],t[5],t[6])}var n=Ar(e.prototype),r=e.apply(n,t);return xu(r)?r:n}}function yo(e,t,r){var i=vo(e);function a(){for(var o=arguments.length,s=We(o),c=o,l=N(a);c--;)s[c]=arguments[c];var u=o<3&&s[0]!==l&&s[o-1]!==l?[]:fr(s,l);return o-=u.length,o<r?Ao(e,t,So,a.placeholder,n,s,u,n,n,r-o):Sn(this&&this!==un&&this instanceof a?i:e,this,s)}return a}function bo(e){return function(t,r,i){var a=ut(t);if(!su(t)){var o=P(r,3);t=cd(t),r=function(e){return o(a[e],e,a)}}var s=e(t,r,i);return s>-1?a[o?t[s]:s]:n}}function xo(e){return Vo(function(t){var i=t.length,a=i,o=Mr.prototype.thru;for(e&&t.reverse();a--;){var s=t[a];if(typeof s!=`function`)throw new pt(r);if(o&&!l&&Go(s)==`wrapper`)var l=new Mr([],!0)}for(a=l?a:i;++a<i;){s=t[a];var d=Go(s),m=d==`wrapper`?Wo(s):n;l=m&&ls(m[0])&&m[1]==(f|c|u|p)&&!m[4].length&&m[9]==1?l[Go(m[0])].apply(l,m[3]):s.length==1&&ls(s)?l[d]():l.thru(s)}return function(){var e=arguments,n=e[0];if(l&&e.length==1&&R(n))return l.plant(n).value();for(var r=0,a=i?t[r].apply(this,e):n;++r<i;)a=t[r].call(this,a);return a}})}function So(e,t,r,i,a,u,d,p,h,g){var _=t&f,v=t&o,y=t&s,b=t&(c|l),x=t&m,S=y?n:vo(e);function C(){for(var n=arguments.length,o=We(n),s=n;s--;)o[s]=arguments[s];if(b)var c=N(C),l=nr(o,c);if(i&&(o=io(o,i,a,b)),u&&(o=ao(o,u,d,b)),n-=l,b&&n<g){var f=fr(o,c);return Ao(e,t,So,C.placeholder,r,o,f,p,h,g-n)}var m=v?r:this,ee=y?m[e]:e;return n=o.length,p?o=xs(o,p):x&&n>1&&o.reverse(),_&&h<n&&(o.length=h),this&&this!==un&&this instanceof C&&(ee=S||vo(ee)),ee.apply(m,o)}return C}function Co(e,t){return function(n,r){return qi(n,e,t(r),{})}}function wo(e,t){return function(r,i){var a;if(r===n&&i===n)return t;if(r!==n&&(a=r),i!==n){if(a===n)return i;typeof r==`string`||typeof i==`string`?(r=Ia(r),i=Ia(i)):(r=Fa(r),i=Fa(i)),a=e(r,i)}return a}}function To(e){return Vo(function(t){return t=An(t,Zn(P())),M(function(n){var r=this;return e(t,function(e){return Sn(e,r,n)})})})}function Eo(e,t){t=t===n?` `:Ia(t);var r=t.length;if(r<2)return r?Ca(t,e):t;var i=Ca(t,Vt(e/_r(t)));return sr(t)?Ja(vr(i),0,e).join(``):i.slice(0,e)}function Do(e,t,n,r){var i=t&o,a=vo(e);function s(){for(var t=-1,o=arguments.length,c=-1,l=r.length,u=We(l+o),d=this&&this!==un&&this instanceof s?a:e;++c<l;)u[c]=r[c];for(;o--;)u[c++]=arguments[++t];return Sn(d,i?n:this,u)}return s}function Oo(e){return function(t,r,i){return i&&typeof i!=`number`&&os(t,r,i)&&(r=i=n),t=Uu(t),r===n?(r=t,t=0):r=Uu(r),i=i===n?t<r?1:-1:Uu(i),Sa(t,r,i,e)}}function ko(e){return function(t,n){return(typeof t!=`string`||typeof n!=`string`)&&(t=Gu(t),n=Gu(n)),e(t,n)}}function Ao(e,t,r,i,a,l,f,p,m,h){var g=t&c,_=g?f:n,v=g?n:f,y=g?l:n,b=g?n:l;t|=g?u:d,t&=~(g?d:u),t&4||(t&=~(o|s));var x=[e,t,a,y,_,b,v,p,m,h],S=r.apply(n,x);return ls(e)&&Cs(S,x),S.placeholder=i,Es(S,e,t)}function jo(e){var t=lt[e];return function(e,n){if(e=Gu(e),n=n==null?0:tn(B(n),292),n&&qt(e)){var r=(V(e)+`e`).split(`e`);return r=(V(t(r[0]+`e`+(+r[1]+n)))+`e`).split(`e`),+(r[0]+`e`+(+r[1]-n))}return t(e)}}var Mo=mn&&1/pr(new mn([,-0]))[1]==h?function(e){return new mn(e)}:Cf;function No(e){return function(t){var n=Xo(t);return n==ae?ur(t):n==fe?mr(t):Yn(t,e(t))}}function Po(e,t,i,a,f,p,m,h){var g=t&s;if(!g&&typeof e!=`function`)throw new pt(r);var _=a?a.length:0;if(_||(t&=~(u|d),a=f=n),m=m===n?m:Xt(B(m),0),h=h===n?h:B(h),_-=f?f.length:0,t&d){var v=a,y=f;a=f=n}var b=g?n:Wo(e),x=[e,t,i,a,f,v,y,p,m,h];if(b&&gs(x,b),e=x[0],t=x[1],i=x[2],a=x[3],f=x[4],h=x[9]=x[9]===n?g?0:e.length:Xt(x[9]-_,0),!h&&t&(c|l)&&(t&=~(c|l)),!t||t==o)var S=ho(e,t,i);else S=t==c||t==l?yo(e,t,h):(t==u||t==(o|u))&&!f.length?Do(e,t,i,a):So.apply(n,x);return Es((b?Da:Cs)(S,x),e,t)}function Fo(e,t,r,i){return e===n||nu(e,gt[r])&&!yt.call(i,r)?t:e}function Io(e,t,r,i,a,o){return xu(e)&&xu(t)&&(o.set(t,e),pa(e,t,n,Io,o),o.delete(t)),e}function Lo(e){return ju(e)?n:e}function Ro(e,t,r,i,a,o){var s=r&1,c=e.length,l=t.length;if(c!=l&&!(s&&l>c))return!1;var u=o.get(e),d=o.get(t);if(u&&d)return u==t&&d==e;var f=-1,p=!0,m=r&2?new ei:n;for(o.set(e,t),o.set(t,e);++f<c;){var h=e[f],g=t[f];if(i)var _=s?i(g,h,f,t,e,o):i(h,g,f,e,t,o);if(_!==n){if(_)continue;p=!1;break}if(m){if(!Pn(t,function(e,t){if(!$n(m,t)&&(h===e||a(h,e,r,i,o)))return m.push(t)})){p=!1;break}}else if(!(h===g||a(h,g,r,i,o))){p=!1;break}}return o.delete(e),o.delete(t),p}function zo(e,t,n,r,i,a,o){switch(n){case ye:if(e.byteLength!=t.byteLength||e.byteOffset!=t.byteOffset)return!1;e=e.buffer,t=t.buffer;case ve:return!(e.byteLength!=t.byteLength||!a(new Ot(e),new Ot(t)));case te:case T:case oe:return nu(+e,+t);case E:return e.name==t.name&&e.message==t.message;case de:case pe:return e==t+``;case ae:var s=ur;case fe:var c=r&1;if(s||=pr,e.size!=t.size&&!c)return!1;var l=o.get(e);if(l)return l==t;r|=2,o.set(e,t);var u=Ro(s(e),s(t),r,i,a,o);return o.delete(e),u;case me:if(Or)return Or.call(e)==Or.call(t)}return!1}function Bo(e,t,r,i,a,o){var s=r&1,c=Ho(e),l=c.length;if(l!=Ho(t).length&&!s)return!1;for(var u=l;u--;){var d=c[u];if(!(s?d in t:yt.call(t,d)))return!1}var f=o.get(e),p=o.get(t);if(f&&p)return f==t&&p==e;var m=!0;o.set(e,t),o.set(t,e);for(var h=s;++u<l;){d=c[u];var g=e[d],_=t[d];if(i)var v=s?i(_,g,d,t,e,o):i(g,_,d,e,t,o);if(!(v===n?g===_||a(g,_,r,i,o):v)){m=!1;break}h||=d==`constructor`}if(m&&!h){var y=e.constructor,b=t.constructor;y!=b&&`constructor`in e&&`constructor`in t&&!(typeof y==`function`&&y instanceof y&&typeof b==`function`&&b instanceof b)&&(m=!1)}return o.delete(e),o.delete(t),m}function Vo(e){return Ts(ys(e,n,qs),e+``)}function Ho(e){return Bi(e,cd,I)}function Uo(e){return Bi(e,ld,Yo)}var Wo=In?function(e){return In.get(e)}:Cf;function Go(e){for(var t=e.name+``,n=Gn[t],r=yt.call(Gn,t)?n.length:0;r--;){var i=n[r],a=i.func;if(a==null||a==e)return i.name}return t}function N(e){return(yt.call(k,`placeholder`)?k:e).placeholder}function P(){var e=k.iteratee||gf;return e=e===gf?oa:e,arguments.length?e(arguments[0],arguments[1]):e}function Ko(e,t){var n=e.__data__;return cs(t)?n[typeof t==`string`?`string`:`hash`]:n.map}function qo(e){for(var t=cd(e),n=t.length;n--;){var r=t[n],i=e[r];t[n]=[r,i,ps(i)]}return t}function Jo(e,t){var r=or(e,t);return na(r)?r:n}function F(e){var t=yt.call(e,It),r=e[It];try{e[It]=n;var i=!0}catch{}var a=St.call(e);return i&&(t?e[It]=r:delete e[It]),a}var I=Ut?function(e){return e==null?[]:(e=ut(e),Dn(Ut(e),function(t){return Mt.call(e,t)}))}:Mf,Yo=Ut?function(e){for(var t=[];e;)jn(t,I(e)),e=At(e);return t}:Mf,Xo=Vi;(ln&&Xo(new ln(new ArrayBuffer(1)))!=ye||dn&&Xo(new dn)!=ae||fn&&Xo(fn.resolve())!=le||mn&&Xo(new mn)!=fe||hn&&Xo(new hn)!=ge)&&(Xo=function(e){var t=Vi(e),r=t==ce?e.constructor:n,i=r?js(r):``;if(i)switch(i){case hr:return ye;case xr:return ae;case Sr:return le;case Tr:return fe;case Er:return ge}return t});function Zo(e,t,n){for(var r=-1,i=n.length;++r<i;){var a=n[r],o=a.size;switch(a.type){case`drop`:e+=o;break;case`dropRight`:t-=o;break;case`take`:t=tn(t,e+o);break;case`takeRight`:e=Xt(e,t-o)}}return{start:e,end:t}}function Qo(e){var t=e.match(Ke);return t?t[1].split(qe):[]}function $o(e,t,n){t=Ka(t,e);for(var r=-1,i=t.length,a=!1;++r<i;){var o=As(t[r]);if(!(a=e!=null&&n(e,o)))break;e=e[o]}return a||++r!=i?a:(i=e==null?0:e.length,!!i&&bu(i)&&as(o,i)&&(R(e)||au(e)))}function es(e){var t=e.length,n=new e.constructor(t);return t&&typeof e[0]==`string`&&yt.call(e,`index`)&&(n.index=e.index,n.input=e.input),n}function ts(e){return typeof e.constructor==`function`&&!fs(e)?Ar(At(e)):{}}function ns(e,t,n){var r=e.constructor;switch(t){case ve:return Za(e);case te:case T:return new r(+e);case ye:return Qa(e,n);case be:case xe:case Se:case Ce:case D:case we:case Te:case Ee:case De:return to(e,n);case ae:return new r;case oe:case pe:return new r(e);case de:return $a(e);case fe:return new r;case me:return eo(e)}}function rs(e,t){var n=t.length;if(!n)return e;var r=n-1;return t[r]=(n>1?`& `:``)+t[r],t=t.join(n>2?`, `:` `),e.replace(Ge,`{
/* [wrapped with `+t+`] */
`)}function is(e){return R(e)||au(e)||!!(Pt&&e&&e[Pt])}function as(e,t){var n=typeof e;return t??=g,!!t&&(n==`number`||n!=`symbol`&&rt.test(e))&&e>-1&&e%1==0&&e<t}function os(e,t,n){if(!xu(n))return!1;var r=typeof t;return(r==`number`?su(n)&&as(t,n.length):r==`string`&&t in n)?nu(n[t],e):!1}function ss(e,t){if(R(e))return!1;var n=typeof e;return n==`number`||n==`symbol`||n==`boolean`||e==null||Iu(e)?!0:ze.test(e)||!Re.test(e)||t!=null&&e in ut(t)}function cs(e){var t=typeof e;return t==`string`||t==`number`||t==`symbol`||t==`boolean`?e!==`__proto__`:e===null}function ls(e){var t=Go(e),n=k[t];if(typeof n!=`function`||!(t in A.prototype))return!1;if(e===n)return!0;var r=Wo(n);return!!r&&e===r[0]}function us(e){return!!xt&&xt in e}var ds=_t?vu:Nf;function fs(e){var t=e&&e.constructor;return e===(typeof t==`function`&&t.prototype||gt)}function ps(e){return e===e&&!xu(e)}function ms(e,t){return function(r){return r!=null&&r[e]===t&&(t!==n||e in ut(r))}}function hs(e){var t=Rl(e,function(e){return n.size===500&&n.clear(),e}),n=t.cache;return t}function gs(e,t){var n=e[1],r=t[1],i=n|r,l=i<(o|s|f),u=r==f&&n==c||r==f&&n==p&&e[7].length<=t[8]||r==(f|p)&&t[7].length<=t[8]&&n==c;if(!(l||u))return e;r&o&&(e[2]=t[2],i|=n&o?0:4);var d=t[3];if(d){var m=e[3];e[3]=m?io(m,d,t[4]):d,e[4]=m?fr(e[3],a):t[4]}return d=t[5],d&&(m=e[5],e[5]=m?ao(m,d,t[6]):d,e[6]=m?fr(e[5],a):t[6]),d=t[7],d&&(e[7]=d),r&f&&(e[8]=e[8]==null?t[8]:tn(e[8],t[8])),e[9]??=t[9],e[0]=t[0],e[1]=i,e}function _s(e){var t=[];if(e!=null)for(var n in ut(e))t.push(n);return t}function vs(e){return St.call(e)}function ys(e,t,r){return t=Xt(t===n?e.length-1:t,0),function(){for(var n=arguments,i=-1,a=Xt(n.length-t,0),o=We(a);++i<a;)o[i]=n[t+i];i=-1;for(var s=We(t+1);++i<t;)s[i]=n[i];return s[t]=r(o),Sn(e,this,s)}}function bs(e,t){return t.length<2?e:zi(e,Aa(t,0,-1))}function xs(e,t){for(var r=e.length,i=tn(t.length,r),a=oo(e);i--;){var o=t[i];e[i]=as(o,r)?a[o]:n}return e}function Ss(e,t){if((t!==`constructor`||typeof e[t]!=`function`)&&t!=`__proto__`)return e[t]}var Cs=Ds(Da),ws=Bt||function(e,t){return un.setTimeout(e,t)},Ts=Ds(Oa);function Es(e,t,n){var r=t+``;return Ts(e,rs(r,Ms(Qo(r),n)))}function Ds(e){var t=0,r=0;return function(){var i=nn(),a=16-(i-r);if(r=i,a>0){if(++t>=800)return arguments[0]}else t=0;return e.apply(n,arguments)}}function Os(e,t){var r=-1,i=e.length,a=i-1;for(t=t===n?i:t;++r<t;){var o=xa(r,a),s=e[o];e[o]=e[r],e[r]=s}return e.length=t,e}var ks=hs(function(e){var t=[];return e.charCodeAt(0)===46&&t.push(``),e.replace(Be,function(e,n,r,i){t.push(r?i.replace(Xe,`$1`):n||e)}),t});function As(e){if(typeof e==`string`||Iu(e))return e;var t=e+``;return t==`0`&&1/e==-1/0?`-0`:t}function js(e){if(e!=null){try{return vt.call(e)}catch{}try{return e+``}catch{}}return``}function Ms(e,t){return wn(S,function(n){var r=`_.`+n[0];t&n[1]&&!On(e,r)&&e.push(r)}),e.sort()}function Ns(e){if(e instanceof A)return e.clone();var t=new Mr(e.__wrapped__,e.__chain__);return t.__actions__=oo(e.__actions__),t.__index__=e.__index__,t.__values__=e.__values__,t}function Ps(e,t,r){t=(r?os(e,t,r):t===n)?1:Xt(B(t),0);var i=e==null?0:e.length;if(!i||t<1)return[];for(var a=0,o=0,s=We(Vt(i/t));a<i;)s[o++]=Aa(e,a,a+=t);return s}function Fs(e){for(var t=-1,n=e==null?0:e.length,r=0,i=[];++t<n;){var a=e[t];a&&(i[r++]=a)}return i}function Is(){var e=arguments.length;if(!e)return[];for(var t=We(e-1),n=arguments[0],r=e;r--;)t[r-1]=arguments[r];return jn(R(n)?oo(n):[n],Ni(t,1))}var Ls=M(function(e,t){return cu(e)?Ei(e,Ni(t,1,cu,!0)):[]}),Rs=M(function(e,t){var r=ic(t);return cu(r)&&(r=n),cu(e)?Ei(e,Ni(t,1,cu,!0),P(r,2)):[]}),zs=M(function(e,t){var r=ic(t);return cu(r)&&(r=n),cu(e)?Ei(e,Ni(t,1,cu,!0),n,r):[]});function Bs(e,t,r){var i=e==null?0:e.length;return i?(t=r||t===n?1:B(t),Aa(e,t<0?0:t,i)):[]}function Vs(e,t,r){var i=e==null?0:e.length;return i?(t=r||t===n?1:B(t),t=i-t,Aa(e,0,t<0?0:t)):[]}function Hs(e,t){return e&&e.length?Ba(e,P(t,3),!0,!0):[]}function Us(e,t){return e&&e.length?Ba(e,P(t,3),!0):[]}function Ws(e,t,n,r){var i=e==null?0:e.length;return i?(n&&typeof n!=`number`&&os(e,t,n)&&(n=0,r=i),ji(e,t,n,r)):[]}function Gs(e,t,n){var r=e==null?0:e.length;if(!r)return-1;var i=n==null?0:B(n);return i<0&&(i=Xt(r+i,0)),zn(e,P(t,3),i)}function Ks(e,t,r){var i=e==null?0:e.length;if(!i)return-1;var a=i-1;return r!==n&&(a=B(r),a=r<0?Xt(i+a,0):tn(a,i-1)),zn(e,P(t,3),a,!0)}function qs(e){return e!=null&&e.length?Ni(e,1):[]}function Js(e){return e!=null&&e.length?Ni(e,h):[]}function Ys(e,t){return e!=null&&e.length?(t=t===n?1:B(t),Ni(e,t)):[]}function Xs(e){for(var t=-1,n=e==null?0:e.length,r={};++t<n;){var i=e[t];yi(r,i[0],i[1])}return r}function Zs(e){return e&&e.length?e[0]:n}function Qs(e,t,n){var r=e==null?0:e.length;if(!r)return-1;var i=n==null?0:B(n);return i<0&&(i=Xt(r+i,0)),Bn(e,t,i)}function $s(e){return e!=null&&e.length?Aa(e,0,-1):[]}var ec=M(function(e){var t=An(e,Wa);return t.length&&t[0]===e[0]?Ki(t):[]}),tc=M(function(e){var t=ic(e),r=An(e,Wa);return t===ic(r)?t=n:r.pop(),r.length&&r[0]===e[0]?Ki(r,P(t,2)):[]}),nc=M(function(e){var t=ic(e),r=An(e,Wa);return t=typeof t==`function`?t:n,t&&r.pop(),r.length&&r[0]===e[0]?Ki(r,n,t):[]});function rc(e,t){return e==null?``:Jt.call(e,t)}function ic(e){var t=e==null?0:e.length;return t?e[t-1]:n}function ac(e,t,r){var i=e==null?0:e.length;if(!i)return-1;var a=i;return r!==n&&(a=B(r),a=a<0?Xt(i+a,0):tn(a,i-1)),t===t?gr(e,t,a):zn(e,Hn,a,!0)}function oc(e,t){return e&&e.length?ma(e,B(t)):n}var sc=M(cc);function cc(e,t){return e&&e.length&&t&&t.length?ya(e,t):e}function lc(e,t,n){return e&&e.length&&t&&t.length?ya(e,t,P(n,2)):e}function L(e,t,r){return e&&e.length&&t&&t.length?ya(e,t,n,r):e}var uc=Vo(function(e,t){var n=e==null?0:e.length,r=bi(e,t);return ba(e,An(t,function(e){return as(e,n)?+e:e}).sort(no)),r});function dc(e,t){var n=[];if(!(e&&e.length))return n;var r=-1,i=[],a=e.length;for(t=P(t,3);++r<a;){var o=e[r];t(o,r,e)&&(n.push(o),i.push(r))}return ba(e,i),n}function fc(e){return e==null?e:cn.call(e)}function pc(e,t,r){var i=e==null?0:e.length;return i?(r&&typeof r!=`number`&&os(e,t,r)?(t=0,r=i):(t=t==null?0:B(t),r=r===n?i:B(r)),Aa(e,t,r)):[]}function mc(e,t){return Ma(e,t)}function hc(e,t,n){return Na(e,t,P(n,2))}function gc(e,t){var n=e==null?0:e.length;if(n){var r=Ma(e,t);if(r<n&&nu(e[r],t))return r}return-1}function _c(e,t){return Ma(e,t,!0)}function vc(e,t,n){return Na(e,t,P(n,2),!0)}function yc(e,t){if(e!=null&&e.length){var n=Ma(e,t,!0)-1;if(nu(e[n],t))return n}return-1}function bc(e){return e&&e.length?Pa(e):[]}function xc(e,t){return e&&e.length?Pa(e,P(t,2)):[]}function Sc(e){var t=e==null?0:e.length;return t?Aa(e,1,t):[]}function Cc(e,t,r){return e&&e.length?(t=r||t===n?1:B(t),Aa(e,0,t<0?0:t)):[]}function wc(e,t,r){var i=e==null?0:e.length;return i?(t=r||t===n?1:B(t),t=i-t,Aa(e,t<0?0:t,i)):[]}function Tc(e,t){return e&&e.length?Ba(e,P(t,3),!1,!0):[]}function Ec(e,t){return e&&e.length?Ba(e,P(t,3)):[]}var Dc=M(function(e){return La(Ni(e,1,cu,!0))}),Oc=M(function(e){var t=ic(e);return cu(t)&&(t=n),La(Ni(e,1,cu,!0),P(t,2))}),kc=M(function(e){var t=ic(e);return t=typeof t==`function`?t:n,La(Ni(e,1,cu,!0),n,t)});function Ac(e){return e&&e.length?La(e):[]}function jc(e,t){return e&&e.length?La(e,P(t,2)):[]}function Mc(e,t){return t=typeof t==`function`?t:n,e&&e.length?La(e,n,t):[]}function Nc(e){if(!(e&&e.length))return[];var t=0;return e=Dn(e,function(e){if(cu(e))return t=Xt(e.length,t),!0}),Jn(t,function(t){return An(e,Wn(t))})}function Pc(e,t){if(!(e&&e.length))return[];var r=Nc(e);return t==null?r:An(r,function(e){return Sn(t,n,e)})}var Fc=M(function(e,t){return cu(e)?Ei(e,t):[]}),Ic=M(function(e){return Ha(Dn(e,cu))}),Lc=M(function(e){var t=ic(e);return cu(t)&&(t=n),Ha(Dn(e,cu),P(t,2))}),Rc=M(function(e){var t=ic(e);return t=typeof t==`function`?t:n,Ha(Dn(e,cu),n,t)}),zc=M(Nc);function Bc(e,t){return Ua(e||[],t||[],mi)}function Vc(e,t){return Ua(e||[],t||[],Ea)}var Hc=M(function(e){var t=e.length,r=t>1?e[t-1]:n;return r=typeof r==`function`?(e.pop(),r):n,Pc(e,r)});function Uc(e){var t=k(e);return t.__chain__=!0,t}function Wc(e,t){return t(e),e}function Gc(e,t){return t(e)}var Kc=Vo(function(e){var t=e.length,r=t?e[0]:0,i=this.__wrapped__,a=function(t){return bi(t,e)};return t>1||this.__actions__.length||!(i instanceof A)||!as(r)?this.thru(a):(i=i.slice(r,+r+ +!!t),i.__actions__.push({func:Gc,args:[a],thisArg:n}),new Mr(i,this.__chain__).thru(function(e){return t&&!e.length&&e.push(n),e}))});function qc(){return Uc(this)}function Jc(){return new Mr(this.value(),this.__chain__)}function Yc(){this.__values__===n&&(this.__values__=Hu(this.value()));var e=this.__index__>=this.__values__.length;return{done:e,value:e?n:this.__values__[this.__index__++]}}function Xc(){return this}function Zc(e){for(var t,r=this;r instanceof jr;){var i=Ns(r);i.__index__=0,i.__values__=n,t?a.__wrapped__=i:t=i;var a=i;r=r.__wrapped__}return a.__wrapped__=e,t}function Qc(){var e=this.__wrapped__;if(e instanceof A){var t=e;return this.__actions__.length&&(t=new A(this)),t=t.reverse(),t.__actions__.push({func:Gc,args:[fc],thisArg:n}),new Mr(t,this.__chain__)}return this.thru(fc)}function $c(){return Va(this.__wrapped__,this.__actions__)}var el=uo(function(e,t,n){yt.call(e,n)?++e[n]:yi(e,n,1)});function tl(e,t,r){var i=R(e)?En:ki;return r&&os(e,t,r)&&(t=n),i(e,P(t,3))}function nl(e,t){return(R(e)?Dn:Mi)(e,P(t,3))}var rl=bo(Gs),il=bo(Ks);function al(e,t){return Ni(ml(e,t),1)}function ol(e,t){return Ni(ml(e,t),h)}function sl(e,t,r){return r=r===n?1:B(r),Ni(ml(e,t),r)}function cl(e,t){return(R(e)?wn:Di)(e,P(t,3))}function ll(e,t){return(R(e)?Tn:Oi)(e,P(t,3))}var ul=uo(function(e,t,n){yt.call(e,n)?e[n].push(t):yi(e,n,[t])});function dl(e,t,n,r){e=su(e)?e:Dd(e),n=n&&!r?B(n):0;var i=e.length;return n<0&&(n=Xt(i+n,0)),Fu(e)?n<=i&&e.indexOf(t,n)>-1:!!i&&Bn(e,t,n)>-1}var fl=M(function(e,t,n){var r=-1,i=typeof t==`function`,a=su(e)?We(e.length):[];return Di(e,function(e){a[++r]=i?Sn(t,e,n):Ji(e,t,n)}),a}),pl=uo(function(e,t,n){yi(e,n,t)});function ml(e,t){return(R(e)?An:ua)(e,P(t,3))}function hl(e,t,r,i){return e==null?[]:(R(t)||(t=t==null?[]:[t]),r=i?n:r,R(r)||(r=r==null?[]:[r]),ha(e,t,r))}var gl=uo(function(e,t,n){e[+!n].push(t)},function(){return[[],[]]});function _l(e,t,n){var r=R(e)?Mn:Kn,i=arguments.length<3;return r(e,P(t,4),n,i,Di)}function vl(e,t,n){var r=R(e)?Nn:Kn,i=arguments.length<3;return r(e,P(t,4),n,i,Oi)}function yl(e,t){return(R(e)?Dn:Mi)(e,zl(P(t,3)))}function bl(e){return(R(e)?ui:wa)(e)}function xl(e,t,r){return t=(r?os(e,t,r):t===n)?1:B(t),(R(e)?di:Ta)(e,t)}function Sl(e){return(R(e)?fi:ka)(e)}function Cl(e){if(e==null)return 0;if(su(e))return Fu(e)?_r(e):e.length;var t=Xo(e);return t==ae||t==fe?e.size:sa(e).length}function wl(e,t,r){var i=R(e)?Pn:ja;return r&&os(e,t,r)&&(t=n),i(e,P(t,3))}var Tl=M(function(e,t){if(e==null)return[];var n=t.length;return n>1&&os(e,t[0],t[1])?t=[]:n>2&&os(t[0],t[1],t[2])&&(t=[t[0]]),ha(e,Ni(t,1),[])}),El=zt||function(){return un.Date.now()};function Dl(e,t){if(typeof t!=`function`)throw new pt(r);return e=B(e),function(){if(--e<1)return t.apply(this,arguments)}}function Ol(e,t,r){return t=r?n:t,t=e&&t==null?e.length:t,Po(e,f,n,n,n,n,t)}function kl(e,t){var i;if(typeof t!=`function`)throw new pt(r);return e=B(e),function(){return--e>0&&(i=t.apply(this,arguments)),e<=1&&(t=n),i}}var Al=M(function(e,t,n){var r=o;if(n.length){var i=fr(n,N(Al));r|=u}return Po(e,r,t,n,i)}),jl=M(function(e,t,n){var r=o|s;if(n.length){var i=fr(n,N(jl));r|=u}return Po(t,r,e,n,i)});function Ml(e,t,r){t=r?n:t;var i=Po(e,c,n,n,n,n,n,t);return i.placeholder=Ml.placeholder,i}function Nl(e,t,r){t=r?n:t;var i=Po(e,l,n,n,n,n,n,t);return i.placeholder=Nl.placeholder,i}function Pl(e,t,i){var a,o,s,c,l,u,d=0,f=!1,p=!1,m=!0;if(typeof e!=`function`)throw new pt(r);t=Gu(t)||0,xu(i)&&(f=!!i.leading,p=`maxWait`in i,s=p?Xt(Gu(i.maxWait)||0,t):s,m=`trailing`in i?!!i.trailing:m);function h(t){var r=a,i=o;return a=o=n,d=t,c=e.apply(i,r),c}function g(e){return d=e,l=ws(y,t),f?h(e):c}function _(e){var n=e-u,r=e-d,i=t-n;return p?tn(i,s-r):i}function v(e){var r=e-u,i=e-d;return u===n||r>=t||r<0||p&&i>=s}function y(){var e=El();if(v(e))return b(e);l=ws(y,_(e))}function b(e){return l=n,m&&a?h(e):(a=o=n,c)}function x(){l!==n&&Ya(l),d=0,a=u=o=l=n}function S(){return l===n?c:b(El())}function C(){var e=El(),r=v(e);if(a=arguments,o=this,u=e,r){if(l===n)return g(u);if(p)return Ya(l),l=ws(y,t),h(u)}return l===n&&(l=ws(y,t)),c}return C.cancel=x,C.flush=S,C}var Fl=M(function(e,t){return Ti(e,1,t)}),Il=M(function(e,t,n){return Ti(e,Gu(t)||0,n)});function Ll(e){return Po(e,m)}function Rl(e,t){if(typeof e!=`function`||t!=null&&typeof t!=`function`)throw new pt(r);var n=function(){var r=arguments,i=t?t.apply(this,r):r[0],a=n.cache;if(a.has(i))return a.get(i);var o=e.apply(this,r);return n.cache=a.set(i,o)||a,o};return n.cache=new(Rl.Cache||Jr),n}Rl.Cache=Jr;function zl(e){if(typeof e!=`function`)throw new pt(r);return function(){var t=arguments;switch(t.length){case 0:return!e.call(this);case 1:return!e.call(this,t[0]);case 2:return!e.call(this,t[0],t[1]);case 3:return!e.call(this,t[0],t[1],t[2])}return!e.apply(this,t)}}function Bl(e){return kl(2,e)}var Vl=qa(function(e,t){t=t.length==1&&R(t[0])?An(t[0],Zn(P())):An(Ni(t,1),Zn(P()));var n=t.length;return M(function(r){for(var i=-1,a=tn(r.length,n);++i<a;)r[i]=t[i].call(this,r[i]);return Sn(e,this,r)})}),Hl=M(function(e,t){return Po(e,u,n,t,fr(t,N(Hl)))}),Ul=M(function(e,t){return Po(e,d,n,t,fr(t,N(Ul)))}),Wl=Vo(function(e,t){return Po(e,p,n,n,n,t)});function Gl(e,t){if(typeof e!=`function`)throw new pt(r);return t=t===n?t:B(t),M(e,t)}function Kl(e,t){if(typeof e!=`function`)throw new pt(r);return t=t==null?0:Xt(B(t),0),M(function(n){var r=n[t],i=Ja(n,0,t);return r&&jn(i,r),Sn(e,this,i)})}function ql(e,t,n){var i=!0,a=!0;if(typeof e!=`function`)throw new pt(r);return xu(n)&&(i=`leading`in n?!!n.leading:i,a=`trailing`in n?!!n.trailing:a),Pl(e,t,{leading:i,maxWait:t,trailing:a})}function Jl(e){return Ol(e,1)}function Yl(e,t){return Hl(Ga(t),e)}function Xl(){if(!arguments.length)return[];var e=arguments[0];return R(e)?e:[e]}function Zl(e){return Si(e,4)}function Ql(e,t){return t=typeof t==`function`?t:n,Si(e,4,t)}function $l(e){return Si(e,5)}function eu(e,t){return t=typeof t==`function`?t:n,Si(e,5,t)}function tu(e,t){return t==null||wi(e,t,cd(t))}function nu(e,t){return e===t||e!==e&&t!==t}var ru=ko(Hi),iu=ko(function(e,t){return e>=t}),au=Yi(function(){return arguments}())?Yi:function(e){return Su(e)&&yt.call(e,`callee`)&&!Mt.call(e,`callee`)},R=We.isArray,ou=gn?Zn(gn):Xi;function su(e){return e!=null&&bu(e.length)&&!vu(e)}function cu(e){return Su(e)&&su(e)}function lu(e){return e===!0||e===!1||Su(e)&&Vi(e)==te}var uu=Wt||Nf,du=_n?Zn(_n):Zi;function fu(e){return Su(e)&&e.nodeType===1&&!ju(e)}function pu(e){if(e==null)return!0;if(su(e)&&(R(e)||typeof e==`string`||typeof e.splice==`function`||uu(e)||Lu(e)||au(e)))return!e.length;var t=Xo(e);if(t==ae||t==fe)return!e.size;if(fs(e))return!sa(e).length;for(var n in e)if(yt.call(e,n))return!1;return!0}function mu(e,t){return Qi(e,t)}function hu(e,t,r){r=typeof r==`function`?r:n;var i=r?r(e,t):n;return i===n?Qi(e,t,n,r):!!i}function gu(e){if(!Su(e))return!1;var t=Vi(e);return t==E||t==ne||typeof e.message==`string`&&typeof e.name==`string`&&!ju(e)}function _u(e){return typeof e==`number`&&qt(e)}function vu(e){if(!xu(e))return!1;var t=Vi(e);return t==re||t==ie||t==w||t==ue}function yu(e){return typeof e==`number`&&e==B(e)}function bu(e){return typeof e==`number`&&e>-1&&e%1==0&&e<=g}function xu(e){var t=typeof e;return e!=null&&(t==`object`||t==`function`)}function Su(e){return typeof e==`object`&&!!e}var Cu=vn?Zn(vn):ea;function wu(e,t){return e===t||ta(e,t,qo(t))}function Tu(e,t,r){return r=typeof r==`function`?r:n,ta(e,t,qo(t),r)}function Eu(e){return Au(e)&&e!=+e}function Du(e){if(ds(e))throw new st(`Unsupported core-js use. Try https://npms.io/search?q=ponyfill.`);return na(e)}function Ou(e){return e===null}function ku(e){return e==null}function Au(e){return typeof e==`number`||Su(e)&&Vi(e)==oe}function ju(e){if(!Su(e)||Vi(e)!=ce)return!1;var t=At(e);if(t===null)return!0;var n=yt.call(t,`constructor`)&&t.constructor;return typeof n==`function`&&n instanceof n&&vt.call(n)==Ct}var Mu=yn?Zn(yn):ra;function Nu(e){return yu(e)&&e>=-g&&e<=g}var Pu=bn?Zn(bn):ia;function Fu(e){return typeof e==`string`||!R(e)&&Su(e)&&Vi(e)==pe}function Iu(e){return typeof e==`symbol`||Su(e)&&Vi(e)==me}var Lu=xn?Zn(xn):aa;function Ru(e){return e===n}function zu(e){return Su(e)&&Xo(e)==ge}function Bu(e){return Su(e)&&Vi(e)==_e}var z=ko(la),Vu=ko(function(e,t){return e<=t});function Hu(e){if(!e)return[];if(su(e))return Fu(e)?vr(e):oo(e);if(Ft&&e[Ft])return lr(e[Ft]());var t=Xo(e);return(t==ae?ur:t==fe?pr:Dd)(e)}function Uu(e){return e?(e=Gu(e),e===h||e===-1/0?(e<0?-1:1)*_:e===e?e:0):e===0?e:0}function B(e){var t=Uu(e),n=t%1;return t===t?n?t-n:t:0}function Wu(e){return e?xi(B(e),0,y):0}function Gu(e){if(typeof e==`number`)return e;if(Iu(e))return v;if(xu(e)){var t=typeof e.valueOf==`function`?e.valueOf():e;e=xu(t)?t+``:t}if(typeof e!=`string`)return e===0?e:+e;e=Xn(e);var n=et.test(e);return n||nt.test(e)?sn(e.slice(2),n?2:8):$e.test(e)?v:+e}function Ku(e){return so(e,ld(e))}function qu(e){return e?xi(B(e),-g,g):e===0?e:0}function V(e){return e==null?``:Ia(e)}var Ju=fo(function(e,t){if(fs(t)||su(t)){so(t,cd(t),e);return}for(var n in t)yt.call(t,n)&&mi(e,n,t[n])}),Yu=fo(function(e,t){so(t,ld(t),e)}),H=fo(function(e,t,n,r){so(t,ld(t),e,r)}),Xu=fo(function(e,t,n,r){so(t,cd(t),e,r)}),Zu=Vo(bi);function Qu(e,t){var n=Ar(e);return t==null?n:_i(n,t)}var $u=M(function(e,t){e=ut(e);var r=-1,i=t.length,a=i>2?t[2]:n;for(a&&os(t[0],t[1],a)&&(i=1);++r<i;)for(var o=t[r],s=ld(o),c=-1,l=s.length;++c<l;){var u=s[c],d=e[u];(d===n||nu(d,gt[u])&&!yt.call(e,u))&&(e[u]=o[u])}return e}),ed=M(function(e){return e.push(n,Io),Sn(pd,n,e)});function U(e,t){return Rn(e,P(t,3),Ii)}function td(e,t){return Rn(e,P(t,3),Li)}function nd(e,t){return e==null?e:Pi(e,P(t,3),ld)}function rd(e,t){return e==null?e:Fi(e,P(t,3),ld)}function W(e,t){return e&&Ii(e,P(t,3))}function G(e,t){return e&&Li(e,P(t,3))}function K(e){return e==null?[]:Ri(e,cd(e))}function id(e){return e==null?[]:Ri(e,ld(e))}function ad(e,t,r){var i=e==null?n:zi(e,t);return i===n?r:i}function q(e,t){return e!=null&&$o(e,t,Ui)}function J(e,t){return e!=null&&$o(e,t,Wi)}var od=Co(function(e,t,n){t!=null&&typeof t.toString!=`function`&&(t=St.call(t)),e[t]=n},ff(hf)),sd=Co(function(e,t,n){t!=null&&typeof t.toString!=`function`&&(t=St.call(t)),yt.call(e,t)?e[t].push(n):e[t]=[n]},P),Y=M(Ji);function cd(e){return su(e)?li(e):sa(e)}function ld(e){return su(e)?li(e,!0):ca(e)}function ud(e,t){var n={};return t=P(t,3),Ii(e,function(e,r,i){yi(n,t(e,r,i),e)}),n}function dd(e,t){var n={};return t=P(t,3),Ii(e,function(e,r,i){yi(n,r,t(e,r,i))}),n}var fd=fo(function(e,t,n){pa(e,t,n)}),pd=fo(function(e,t,n,r){pa(e,t,n,r)}),md=Vo(function(e,t){var n={};if(e==null)return n;var r=!1;t=An(t,function(t){return t=Ka(t,e),r||=t.length>1,t}),so(e,Uo(e),n),r&&(n=Si(n,7,Lo));for(var i=t.length;i--;)Ra(n,t[i]);return n});function hd(e,t){return _d(e,zl(P(t)))}var gd=Vo(function(e,t){return e==null?{}:ga(e,t)});function _d(e,t){if(e==null)return{};var n=An(Uo(e),function(e){return[e]});return t=P(t),_a(e,n,function(e,n){return t(e,n[0])})}function vd(e,t,r){t=Ka(t,e);var i=-1,a=t.length;for(a||(a=1,e=n);++i<a;){var o=e==null?n:e[As(t[i])];o===n&&(i=a,o=r),e=vu(o)?o.call(e):o}return e}function yd(e,t,n){return e==null?e:Ea(e,t,n)}function bd(e,t,r,i){return i=typeof i==`function`?i:n,e==null?e:Ea(e,t,r,i)}var xd=No(cd),Sd=No(ld);function Cd(e,t,n){var r=R(e),i=r||uu(e)||Lu(e);if(t=P(t,4),n==null){var a=e&&e.constructor;n=i?r?new a:[]:xu(e)&&vu(a)?Ar(At(e)):{}}return(i?wn:Ii)(e,function(e,r,i){return t(n,e,r,i)}),n}function wd(e,t){return e==null||Ra(e,t)}function Td(e,t,n){return e==null?e:za(e,t,Ga(n))}function Ed(e,t,r,i){return i=typeof i==`function`?i:n,e==null?e:za(e,t,Ga(r),i)}function Dd(e){return e==null?[]:Qn(e,cd(e))}function Od(e){return e==null?[]:Qn(e,ld(e))}function kd(e,t,r){return r===n&&(r=t,t=n),r!==n&&(r=Gu(r),r=r===r?r:0),t!==n&&(t=Gu(t),t=t===t?t:0),xi(Gu(e),t,r)}function Ad(e,t,r){return t=Uu(t),r===n?(r=t,t=0):r=Uu(r),e=Gu(e),Gi(e,t,r)}function jd(e,t,r){if(r&&typeof r!=`boolean`&&os(e,t,r)&&(t=r=n),r===n&&(typeof t==`boolean`?(r=t,t=n):typeof e==`boolean`&&(r=e,e=n)),e===n&&t===n?(e=0,t=1):(e=Uu(e),t===n?(t=e,e=0):t=Uu(t)),e>t){var i=e;e=t,t=i}if(r||e%1||t%1){var a=an();return tn(e+a*(t-e+on(`1e-`+((a+``).length-1))),t)}return xa(e,t)}var Md=_o(function(e,t,n){return t=t.toLowerCase(),e+(n?Nd(t):t)});function Nd(e){return of(V(e).toLowerCase())}function Pd(e){return e=V(e),e&&e.replace(it,rr).replace(Kt,``)}function Fd(e,t,r){e=V(e),t=Ia(t);var i=e.length;r=r===n?i:xi(B(r),0,i);var a=r;return r-=t.length,r>=0&&e.slice(r,a)==t}function Id(e){return e=V(e),e&&Pe.test(e)?e.replace(Me,ir):e}function Ld(e){return e=V(e),e&&He.test(e)?e.replace(Ve,`\\$&`):e}var Rd=_o(function(e,t,n){return e+(n?`-`:``)+t.toLowerCase()}),zd=_o(function(e,t,n){return e+(n?` `:``)+t.toLowerCase()}),Bd=go(`toLowerCase`);function Vd(e,t,n){e=V(e),t=B(t);var r=t?_r(e):0;if(!t||r>=t)return e;var i=(t-r)/2;return Eo(Ht(i),n)+e+Eo(Vt(i),n)}function Hd(e,t,n){e=V(e),t=B(t);var r=t?_r(e):0;return t&&r<t?e+Eo(t-r,n):e}function Ud(e,t,n){e=V(e),t=B(t);var r=t?_r(e):0;return t&&r<t?Eo(t-r,n)+e:e}function Wd(e,t,n){return n||t==null?t=0:t&&=+t,rn(V(e).replace(Ue,``),t||0)}function Gd(e,t,r){return t=(r?os(e,t,r):t===n)?1:B(t),Ca(V(e),t)}function Kd(){var e=arguments,t=V(e[0]);return e.length<3?t:t.replace(e[1],e[2])}var qd=_o(function(e,t,n){return e+(n?`_`:``)+t.toLowerCase()});function Jd(e,t,r){return r&&typeof r!=`number`&&os(e,t,r)&&(t=r=n),r=r===n?y:r>>>0,r?(e=V(e),e&&(typeof t==`string`||t!=null&&!Mu(t))&&(t=Ia(t),!t&&sr(e))?Ja(vr(e),0,r):e.split(t,r)):[]}var Yd=_o(function(e,t,n){return e+(n?` `:``)+of(t)});function Xd(e,t,n){return e=V(e),n=n==null?0:xi(B(n),0,e.length),t=Ia(t),e.slice(n,n+t.length)==t}function Zd(e,t,r){var i=k.templateSettings;r&&os(e,t,r)&&(t=n),e=V(e),t=Xu({},t,i,Fo);var a=Xu({},t.imports,i.imports,Fo),o=cd(a),s=Qn(a,o);wn(o,function(e){if(Ye.test(e))throw new st("Invalid `imports` option passed into `_.template`")});var c,l,u=0,d=t.interpolate||at,f=`__p += '`,p=dt((t.escape||at).source+`|`+d.source+`|`+(d===Le?Ze:at).source+`|`+(t.evaluate||at).source+`|$`,`g`),m=`//# sourceURL=`+(yt.call(t,`sourceURL`)?(t.sourceURL+``).replace(/\s/g,` `):`lodash.templateSources[`+ ++Qt+`]`)+`
`;e.replace(p,function(t,n,r,i,a,o){return r||=i,f+=e.slice(u,o).replace(ot,ar),n&&(c=!0,f+=`' +
__e(`+n+`) +
'`),a&&(l=!0,f+=`';
`+a+`;
__p += '`),r&&(f+=`' +
((__t = (`+r+`)) == null ? '' : __t) +
'`),u=o+t.length,t}),f+=`';
`;var h=yt.call(t,`variable`)&&t.variable;if(!h)f=`with (obj) {
`+f+`
}
`;else if(Ye.test(h))throw new st("Invalid `variable` option passed into `_.template`");f=(l?f.replace(Oe,``):f).replace(ke,`$1`).replace(Ae,`$1;`),f=`function(`+(h||`obj`)+`) {
`+(h?``:`obj || (obj = {});
`)+`var __t, __p = ''`+(c?`, __e = _.escape`:``)+(l?`, __j = Array.prototype.join;
function print() { __p += __j.call(arguments, '') }
`:`;
`)+f+`return __p
}`;var g=cf(function(){return ct(o,m+`return `+f).apply(n,s)});if(g.source=f,gu(g))throw g;return g}function Qd(e){return V(e).toLowerCase()}function X(e){return V(e).toUpperCase()}function $d(e,t,r){if(e=V(e),e&&(r||t===n))return Xn(e);if(!e||!(t=Ia(t)))return e;var i=vr(e),a=vr(t);return Ja(i,er(i,a),tr(i,a)+1).join(``)}function ef(e,t,r){if(e=V(e),e&&(r||t===n))return e.slice(0,yr(e)+1);if(!e||!(t=Ia(t)))return e;var i=vr(e);return Ja(i,0,tr(i,vr(t))+1).join(``)}function tf(e,t,r){if(e=V(e),e&&(r||t===n))return e.replace(Ue,``);if(!e||!(t=Ia(t)))return e;var i=vr(e);return Ja(i,er(i,vr(t))).join(``)}function nf(e,t){var r=30,i=`...`;if(xu(t)){var a=`separator`in t?t.separator:a;r=`length`in t?B(t.length):r,i=`omission`in t?Ia(t.omission):i}e=V(e);var o=e.length;if(sr(e)){var s=vr(e);o=s.length}if(r>=o)return e;var c=r-_r(i);if(c<1)return i;var l=s?Ja(s,0,c).join(``):e.slice(0,c);if(a===n)return l+i;if(s&&(c+=l.length-c),Mu(a)){if(e.slice(c).search(a)){var u,d=l;for(a.global||(a=dt(a.source,V(Qe.exec(a))+`g`)),a.lastIndex=0;u=a.exec(d);)var f=u.index;l=l.slice(0,f===n?c:f)}}else if(e.indexOf(Ia(a),c)!=c){var p=l.lastIndexOf(a);p>-1&&(l=l.slice(0,p))}return l+i}function rf(e){return e=V(e),e&&Ne.test(e)?e.replace(je,br):e}var af=_o(function(e,t,n){return e+(n?` `:``)+t.toUpperCase()}),of=go(`toUpperCase`);function sf(e,t,r){return e=V(e),t=r?n:t,t===n?cr(e)?Cr(e):Ln(e):e.match(t)||[]}var cf=M(function(e,t){try{return Sn(e,n,t)}catch(e){return gu(e)?e:new st(e)}}),lf=Vo(function(e,t){return wn(t,function(t){t=As(t),yi(e,t,Al(e[t],e))}),e});function uf(e){var t=e==null?0:e.length,n=P();return e=t?An(e,function(e){if(typeof e[1]!=`function`)throw new pt(r);return[n(e[0]),e[1]]}):[],M(function(n){for(var r=-1;++r<t;){var i=e[r];if(Sn(i[0],this,n))return Sn(i[1],this,n)}})}function df(e){return Ci(Si(e,1))}function ff(e){return function(){return e}}function pf(e,t){return e==null||e!==e?t:e}var Z=xo(),mf=xo(!0);function hf(e){return e}function gf(e){return oa(typeof e==`function`?e:Si(e,1))}function _f(e){return da(Si(e,1))}function vf(e,t){return fa(e,Si(t,1))}var yf=M(function(e,t){return function(n){return Ji(n,e,t)}}),bf=M(function(e,t){return function(n){return Ji(e,n,t)}});function xf(e,t,n){var r=cd(t),i=Ri(t,r);n==null&&(!xu(t)||!i.length&&r.length)&&(n=t,t=e,e=this,i=Ri(t,cd(t)));var a=!(xu(n)&&`chain`in n)||!!n.chain,o=vu(e);return wn(i,function(n){var r=t[n];e[n]=r,o&&(e.prototype[n]=function(){var t=this.__chain__;if(a||t){var n=e(this.__wrapped__);return(n.__actions__=oo(this.__actions__)).push({func:r,args:arguments,thisArg:e}),n.__chain__=t,n}return r.apply(e,jn([this.value()],arguments))})}),e}function Sf(){return un._===this&&(un._=wt),this}function Cf(){}function wf(e){return e=B(e),M(function(t){return ma(t,e)})}var Tf=To(An),Ef=To(En),Df=To(Pn);function Of(e){return ss(e)?Wn(As(e)):va(e)}function kf(e){return function(t){return e==null?n:zi(e,t)}}var Af=Oo(),jf=Oo(!0);function Mf(){return[]}function Nf(){return!1}function Pf(){return{}}function Ff(){return``}function If(){return!0}function Lf(e,t){if(e=B(e),e<1||e>g)return[];var n=y,r=tn(e,y);t=P(t),e-=y;for(var i=Jn(r,t);++n<e;)t(n);return i}function Rf(e){return R(e)?An(e,As):Iu(e)?[e]:oo(ks(V(e)))}function zf(e){var t=++bt;return V(e)+t}var Bf=wo(function(e,t){return e+t},0),Vf=jo(`ceil`),Q=wo(function(e,t){return e/t},1),Hf=jo(`floor`);function Uf(e){return e&&e.length?Ai(e,hf,Hi):n}function Wf(e,t){return e&&e.length?Ai(e,P(t,2),Hi):n}function Gf(e){return Un(e,hf)}function Kf(e,t){return Un(e,P(t,2))}function qf(e){return e&&e.length?Ai(e,hf,la):n}function Jf(e,t){return e&&e.length?Ai(e,P(t,2),la):n}var Yf=wo(function(e,t){return e*t},1),Xf=jo(`round`),Zf=wo(function(e,t){return e-t},0);function Qf(e){return e&&e.length?qn(e,hf):0}function $f(e,t){return e&&e.length?qn(e,P(t,2)):0}return k.after=Dl,k.ary=Ol,k.assign=Ju,k.assignIn=Yu,k.assignInWith=H,k.assignWith=Xu,k.at=Zu,k.before=kl,k.bind=Al,k.bindAll=lf,k.bindKey=jl,k.castArray=Xl,k.chain=Uc,k.chunk=Ps,k.compact=Fs,k.concat=Is,k.cond=uf,k.conforms=df,k.constant=ff,k.countBy=el,k.create=Qu,k.curry=Ml,k.curryRight=Nl,k.debounce=Pl,k.defaults=$u,k.defaultsDeep=ed,k.defer=Fl,k.delay=Il,k.difference=Ls,k.differenceBy=Rs,k.differenceWith=zs,k.drop=Bs,k.dropRight=Vs,k.dropRightWhile=Hs,k.dropWhile=Us,k.fill=Ws,k.filter=nl,k.flatMap=al,k.flatMapDeep=ol,k.flatMapDepth=sl,k.flatten=qs,k.flattenDeep=Js,k.flattenDepth=Ys,k.flip=Ll,k.flow=Z,k.flowRight=mf,k.fromPairs=Xs,k.functions=K,k.functionsIn=id,k.groupBy=ul,k.initial=$s,k.intersection=ec,k.intersectionBy=tc,k.intersectionWith=nc,k.invert=od,k.invertBy=sd,k.invokeMap=fl,k.iteratee=gf,k.keyBy=pl,k.keys=cd,k.keysIn=ld,k.map=ml,k.mapKeys=ud,k.mapValues=dd,k.matches=_f,k.matchesProperty=vf,k.memoize=Rl,k.merge=fd,k.mergeWith=pd,k.method=yf,k.methodOf=bf,k.mixin=xf,k.negate=zl,k.nthArg=wf,k.omit=md,k.omitBy=hd,k.once=Bl,k.orderBy=hl,k.over=Tf,k.overArgs=Vl,k.overEvery=Ef,k.overSome=Df,k.partial=Hl,k.partialRight=Ul,k.partition=gl,k.pick=gd,k.pickBy=_d,k.property=Of,k.propertyOf=kf,k.pull=sc,k.pullAll=cc,k.pullAllBy=lc,k.pullAllWith=L,k.pullAt=uc,k.range=Af,k.rangeRight=jf,k.rearg=Wl,k.reject=yl,k.remove=dc,k.rest=Gl,k.reverse=fc,k.sampleSize=xl,k.set=yd,k.setWith=bd,k.shuffle=Sl,k.slice=pc,k.sortBy=Tl,k.sortedUniq=bc,k.sortedUniqBy=xc,k.split=Jd,k.spread=Kl,k.tail=Sc,k.take=Cc,k.takeRight=wc,k.takeRightWhile=Tc,k.takeWhile=Ec,k.tap=Wc,k.throttle=ql,k.thru=Gc,k.toArray=Hu,k.toPairs=xd,k.toPairsIn=Sd,k.toPath=Rf,k.toPlainObject=Ku,k.transform=Cd,k.unary=Jl,k.union=Dc,k.unionBy=Oc,k.unionWith=kc,k.uniq=Ac,k.uniqBy=jc,k.uniqWith=Mc,k.unset=wd,k.unzip=Nc,k.unzipWith=Pc,k.update=Td,k.updateWith=Ed,k.values=Dd,k.valuesIn=Od,k.without=Fc,k.words=sf,k.wrap=Yl,k.xor=Ic,k.xorBy=Lc,k.xorWith=Rc,k.zip=zc,k.zipObject=Bc,k.zipObjectDeep=Vc,k.zipWith=Hc,k.entries=xd,k.entriesIn=Sd,k.extend=Yu,k.extendWith=H,xf(k,k),k.add=Bf,k.attempt=cf,k.camelCase=Md,k.capitalize=Nd,k.ceil=Vf,k.clamp=kd,k.clone=Zl,k.cloneDeep=$l,k.cloneDeepWith=eu,k.cloneWith=Ql,k.conformsTo=tu,k.deburr=Pd,k.defaultTo=pf,k.divide=Q,k.endsWith=Fd,k.eq=nu,k.escape=Id,k.escapeRegExp=Ld,k.every=tl,k.find=rl,k.findIndex=Gs,k.findKey=U,k.findLast=il,k.findLastIndex=Ks,k.findLastKey=td,k.floor=Hf,k.forEach=cl,k.forEachRight=ll,k.forIn=nd,k.forInRight=rd,k.forOwn=W,k.forOwnRight=G,k.get=ad,k.gt=ru,k.gte=iu,k.has=q,k.hasIn=J,k.head=Zs,k.identity=hf,k.includes=dl,k.indexOf=Qs,k.inRange=Ad,k.invoke=Y,k.isArguments=au,k.isArray=R,k.isArrayBuffer=ou,k.isArrayLike=su,k.isArrayLikeObject=cu,k.isBoolean=lu,k.isBuffer=uu,k.isDate=du,k.isElement=fu,k.isEmpty=pu,k.isEqual=mu,k.isEqualWith=hu,k.isError=gu,k.isFinite=_u,k.isFunction=vu,k.isInteger=yu,k.isLength=bu,k.isMap=Cu,k.isMatch=wu,k.isMatchWith=Tu,k.isNaN=Eu,k.isNative=Du,k.isNil=ku,k.isNull=Ou,k.isNumber=Au,k.isObject=xu,k.isObjectLike=Su,k.isPlainObject=ju,k.isRegExp=Mu,k.isSafeInteger=Nu,k.isSet=Pu,k.isString=Fu,k.isSymbol=Iu,k.isTypedArray=Lu,k.isUndefined=Ru,k.isWeakMap=zu,k.isWeakSet=Bu,k.join=rc,k.kebabCase=Rd,k.last=ic,k.lastIndexOf=ac,k.lowerCase=zd,k.lowerFirst=Bd,k.lt=z,k.lte=Vu,k.max=Uf,k.maxBy=Wf,k.mean=Gf,k.meanBy=Kf,k.min=qf,k.minBy=Jf,k.stubArray=Mf,k.stubFalse=Nf,k.stubObject=Pf,k.stubString=Ff,k.stubTrue=If,k.multiply=Yf,k.nth=oc,k.noConflict=Sf,k.noop=Cf,k.now=El,k.pad=Vd,k.padEnd=Hd,k.padStart=Ud,k.parseInt=Wd,k.random=jd,k.reduce=_l,k.reduceRight=vl,k.repeat=Gd,k.replace=Kd,k.result=vd,k.round=Xf,k.runInContext=e,k.sample=bl,k.size=Cl,k.snakeCase=qd,k.some=wl,k.sortedIndex=mc,k.sortedIndexBy=hc,k.sortedIndexOf=gc,k.sortedLastIndex=_c,k.sortedLastIndexBy=vc,k.sortedLastIndexOf=yc,k.startCase=Yd,k.startsWith=Xd,k.subtract=Zf,k.sum=Qf,k.sumBy=$f,k.template=Zd,k.times=Lf,k.toFinite=Uu,k.toInteger=B,k.toLength=Wu,k.toLower=Qd,k.toNumber=Gu,k.toSafeInteger=qu,k.toString=V,k.toUpper=X,k.trim=$d,k.trimEnd=ef,k.trimStart=tf,k.truncate=nf,k.unescape=rf,k.uniqueId=zf,k.upperCase=af,k.upperFirst=of,k.each=cl,k.eachRight=ll,k.first=Zs,xf(k,function(){var e={};return Ii(k,function(t,n){yt.call(k.prototype,n)||(e[n]=t)}),e}(),{chain:!1}),k.VERSION=`4.18.1`,wn([`bind`,`bindKey`,`curry`,`curryRight`,`partial`,`partialRight`],function(e){k[e].placeholder=k}),wn([`drop`,`take`],function(e,t){A.prototype[e]=function(r){r=r===n?1:Xt(B(r),0);var i=this.__filtered__&&!t?new A(this):this.clone();return i.__filtered__?i.__takeCount__=tn(r,i.__takeCount__):i.__views__.push({size:tn(r,y),type:e+(i.__dir__<0?`Right`:``)}),i},A.prototype[e+`Right`]=function(t){return this.reverse()[e](t).reverse()}}),wn([`filter`,`map`,`takeWhile`],function(e,t){var n=t+1,r=n==1||n==3;A.prototype[e]=function(e){var t=this.clone();return t.__iteratees__.push({iteratee:P(e,3),type:n}),t.__filtered__=t.__filtered__||r,t}}),wn([`head`,`last`],function(e,t){var n=`take`+(t?`Right`:``);A.prototype[e]=function(){return this[n](1).value()[0]}}),wn([`initial`,`tail`],function(e,t){var n=`drop`+(t?``:`Right`);A.prototype[e]=function(){return this.__filtered__?new A(this):this[n](1)}}),A.prototype.compact=function(){return this.filter(hf)},A.prototype.find=function(e){return this.filter(e).head()},A.prototype.findLast=function(e){return this.reverse().find(e)},A.prototype.invokeMap=M(function(e,t){return typeof e==`function`?new A(this):this.map(function(n){return Ji(n,e,t)})}),A.prototype.reject=function(e){return this.filter(zl(P(e)))},A.prototype.slice=function(e,t){e=B(e);var r=this;return r.__filtered__&&(e>0||t<0)?new A(r):(e<0?r=r.takeRight(-e):e&&(r=r.drop(e)),t!==n&&(t=B(t),r=t<0?r.dropRight(-t):r.take(t-e)),r)},A.prototype.takeRightWhile=function(e){return this.reverse().takeWhile(e).reverse()},A.prototype.toArray=function(){return this.take(y)},Ii(A.prototype,function(e,t){var r=/^(?:filter|find|map|reject)|While$/.test(t),i=/^(?:head|last)$/.test(t),a=k[i?`take`+(t==`last`?`Right`:``):t],o=i||/^find/.test(t);a&&(k.prototype[t]=function(){var t=this.__wrapped__,s=i?[1]:arguments,c=t instanceof A,l=s[0],u=c||R(t),d=function(e){var t=a.apply(k,jn([e],s));return i&&f?t[0]:t};u&&r&&typeof l==`function`&&l.length!=1&&(c=u=!1);var f=this.__chain__,p=!!this.__actions__.length,m=o&&!f,h=c&&!p;if(!o&&u){t=h?t:new A(this);var g=e.apply(t,s);return g.__actions__.push({func:Gc,args:[d],thisArg:n}),new Mr(g,f)}return m&&h?e.apply(this,s):(g=this.thru(d),m?i?g.value()[0]:g.value():g)})}),wn([`pop`,`push`,`shift`,`sort`,`splice`,`unshift`],function(e){var t=mt[e],n=/^(?:push|sort|unshift)$/.test(e)?`tap`:`thru`,r=/^(?:pop|shift)$/.test(e);k.prototype[e]=function(){var e=arguments;if(r&&!this.__chain__){var i=this.value();return t.apply(R(i)?i:[],e)}return this[n](function(n){return t.apply(R(n)?n:[],e)})}}),Ii(A.prototype,function(e,t){var n=k[t];if(n){var r=n.name+``;yt.call(Gn,r)||(Gn[r]=[]),Gn[r].push({name:t,func:n})}}),Gn[So(n,s).name]=[{name:`wrapper`,func:n}],A.prototype.clone=Nr,A.prototype.reverse=Pr,A.prototype.value=Fr,k.prototype.at=Kc,k.prototype.chain=qc,k.prototype.commit=Jc,k.prototype.next=Yc,k.prototype.plant=Zc,k.prototype.reverse=Qc,k.prototype.toJSON=k.prototype.valueOf=k.prototype.value=$c,k.prototype.first=k.prototype.head,Ft&&(k.prototype[Ft]=Xc),k})();typeof define==`function`&&typeof define.amd==`object`&&define.amd?(un._=wr,define(function(){return wr})):fn?((fn.exports=wr)._=wr,dn._=wr):un._=wr}).call(e)})),v=c(f(),1),y=g(),b=_(),x=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),S=o(((e,t)=>{t.exports=x()})),C=c(S(),1);function ee(e){if(e.sheet)return e.sheet;for(var t=0;t<document.styleSheets.length;t++)if(document.styleSheets[t].ownerNode===e)return document.styleSheets[t]}function w(e){var t=document.createElement(`style`);return t.setAttribute(`data-emotion`,e.key),e.nonce!==void 0&&t.setAttribute(`nonce`,e.nonce),t.appendChild(document.createTextNode(``)),t.setAttribute(`data-s`,``),t}var te=function(){function e(e){var t=this;this._insertTag=function(e){var n=t.tags.length===0?t.insertionPoint?t.insertionPoint.nextSibling:t.prepend?t.container.firstChild:t.before:t.tags[t.tags.length-1].nextSibling;t.container.insertBefore(e,n),t.tags.push(e)},this.isSpeedy=e.speedy===void 0||e.speedy,this.tags=[],this.ctr=0,this.nonce=e.nonce,this.key=e.key,this.container=e.container,this.prepend=e.prepend,this.insertionPoint=e.insertionPoint,this.before=null}var t=e.prototype;return t.hydrate=function(e){e.forEach(this._insertTag)},t.insert=function(e){this.ctr%(this.isSpeedy?65e3:1)==0&&this._insertTag(w(this));var t=this.tags[this.tags.length-1];if(this.isSpeedy){var n=ee(t);try{n.insertRule(e,n.cssRules.length)}catch{}}else t.appendChild(document.createTextNode(e));this.ctr++},t.flush=function(){this.tags.forEach(function(e){return e.parentNode?.removeChild(e)}),this.tags=[],this.ctr=0},e}(),T=`-ms-`,ne=`-moz-`,E=`-webkit-`,re=`comm`,ie=`rule`,ae=`decl`,oe=`@import`,se=`@keyframes`,ce=`@layer`,le=Math.abs,ue=String.fromCharCode,de=Object.assign;function fe(e,t){return _e(e,0)^45?(((t<<2^_e(e,0))<<2^_e(e,1))<<2^_e(e,2))<<2^_e(e,3):0}function pe(e){return e.trim()}function me(e,t){return(e=t.exec(e))?e[0]:e}function he(e,t,n){return e.replace(t,n)}function ge(e,t){return e.indexOf(t)}function _e(e,t){return e.charCodeAt(t)|0}function ve(e,t,n){return e.slice(t,n)}function ye(e){return e.length}function be(e){return e.length}function xe(e,t){return t.push(e),e}function Se(e,t){return e.map(t).join(``)}var Ce=1,D=1,we=0,Te=0,Ee=0,De=``;function Oe(e,t,n,r,i,a,o){return{value:e,root:t,parent:n,type:r,props:i,children:a,line:Ce,column:D,length:o,return:``}}function ke(e,t){return de(Oe(``,null,null,``,null,null,0),e,{length:-e.length},t)}function Ae(){return Ee}function je(){return Ee=Te>0?_e(De,--Te):0,D--,Ee===10&&(D=1,Ce--),Ee}function Me(){return Ee=Te<we?_e(De,Te++):0,D++,Ee===10&&(D=1,Ce++),Ee}function Ne(){return _e(De,Te)}function Pe(){return Te}function Fe(e,t){return ve(De,e,t)}function Ie(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function Le(e){return Ce=D=1,we=ye(De=e),Te=0,[]}function Re(e){return De=``,e}function ze(e){return pe(Fe(Te-1,He(e===91?e+2:e===40?e+1:e)))}function Be(e){for(;(Ee=Ne())&&Ee<33;)Me();return Ie(e)>2||Ie(Ee)>3?``:` `}function Ve(e,t){for(;--t&&Me()&&!(Ee<48||Ee>102||Ee>57&&Ee<65||Ee>70&&Ee<97););return Fe(e,Pe()+(t<6&&Ne()==32&&Me()==32))}function He(e){for(;Me();)switch(Ee){case e:return Te;case 34:case 39:e!==34&&e!==39&&He(Ee);break;case 40:e===41&&He(e);break;case 92:Me()}return Te}function Ue(e,t){for(;Me()&&e+Ee!==57&&(e+Ee!==84||Ne()!==47););return`/*`+Fe(t,Te-1)+`*`+ue(e===47?e:Me())}function We(e){for(;!Ie(Ne());)Me();return Fe(e,Te)}function Ge(e){return Re(Ke(``,null,null,null,[``],e=Le(e),0,[0],e))}function Ke(e,t,n,r,i,a,o,s,c){for(var l=0,u=0,d=o,f=0,p=0,m=0,h=1,g=1,_=1,v=0,y=``,b=i,x=a,S=r,C=y;g;)switch(m=v,v=Me()){case 40:if(m!=108&&_e(C,d-1)==58){ge(C+=he(ze(v),`&`,`&\f`),`&\f`)!=-1&&(_=-1);break}case 34:case 39:case 91:C+=ze(v);break;case 9:case 10:case 13:case 32:C+=Be(m);break;case 92:C+=Ve(Pe()-1,7);continue;case 47:switch(Ne()){case 42:case 47:xe(Je(Ue(Me(),Pe()),t,n),c);break;default:C+=`/`}break;case 123*h:s[l++]=ye(C)*_;case 125*h:case 59:case 0:switch(v){case 0:case 125:g=0;case 59+u:_==-1&&(C=he(C,/\f/g,``)),p>0&&ye(C)-d&&xe(p>32?Ye(C+`;`,r,n,d-1):Ye(he(C,` `,``)+`;`,r,n,d-2),c);break;case 59:C+=`;`;default:if(xe(S=qe(C,t,n,l,u,i,s,y,b=[],x=[],d),a),v===123){if(u===0)Ke(C,t,S,S,b,a,d,s,x);else switch(f===99&&_e(C,3)===110?100:f){case 100:case 108:case 109:case 115:Ke(e,S,S,r&&xe(qe(e,S,S,0,0,i,s,y,i,b=[],d),x),i,x,d,s,r?b:x);break;default:Ke(C,S,S,S,[``],x,0,s,x)}}}l=u=p=0,h=_=1,y=C=``,d=o;break;case 58:d=1+ye(C),p=m;default:if(h<1){if(v==123)--h;else if(v==125&&h++==0&&je()==125)continue}switch(C+=ue(v),v*h){case 38:_=u>0?1:(C+=`\f`,-1);break;case 44:s[l++]=(ye(C)-1)*_,_=1;break;case 64:Ne()===45&&(C+=ze(Me())),f=Ne(),u=d=ye(y=C+=We(Pe())),v++;break;case 45:m===45&&ye(C)==2&&(h=0)}}return a}function qe(e,t,n,r,i,a,o,s,c,l,u){for(var d=i-1,f=i===0?a:[``],p=be(f),m=0,h=0,g=0;m<r;++m)for(var _=0,v=ve(e,d+1,d=le(h=o[m])),y=e;_<p;++_)(y=pe(h>0?f[_]+` `+v:he(v,/&\f/g,f[_])))&&(c[g++]=y);return Oe(e,t,n,i===0?ie:s,c,l,u)}function Je(e,t,n){return Oe(e,t,n,re,ue(Ae()),ve(e,2,-2),0)}function Ye(e,t,n,r){return Oe(e,t,n,ae,ve(e,0,r),ve(e,r+1,-1),r)}function Xe(e,t){for(var n=``,r=be(e),i=0;i<r;i++)n+=t(e[i],i,e,t)||``;return n}function Ze(e,t,n,r){switch(e.type){case ce:if(e.children.length)break;case oe:case ae:return e.return=e.return||e.value;case re:return``;case se:return e.return=e.value+`{`+Xe(e.children,r)+`}`;case ie:e.value=e.props.join(`,`)}return ye(n=Xe(e.children,r))?e.return=e.value+`{`+n+`}`:``}function Qe(e){var t=be(e);return function(n,r,i,a){for(var o=``,s=0;s<t;s++)o+=e[s](n,r,i,a)||``;return o}}function $e(e){return function(t){t.root||(t=t.return)&&e(t)}}function et(e){var t=Object.create(null);return function(n){return t[n]===void 0&&(t[n]=e(n)),t[n]}}var tt=function(e,t,n){for(var r=0,i=0;r=i,i=Ne(),r===38&&i===12&&(t[n]=1),!Ie(i);)Me();return Fe(e,Te)},nt=function(e,t){var n=-1,r=44;do switch(Ie(r)){case 0:r===38&&Ne()===12&&(t[n]=1),e[n]+=tt(Te-1,t,n);break;case 2:e[n]+=ze(r);break;case 4:if(r===44){e[++n]=Ne()===58?`&\f`:``,t[n]=e[n].length;break}default:e[n]+=ue(r)}while(r=Me());return e},rt=function(e,t){return Re(nt(Le(e),t))},it=new WeakMap,at=function(e){if(!(e.type!==`rule`||!e.parent||e.length<1)){for(var t=e.value,n=e.parent,r=e.column===n.column&&e.line===n.line;n.type!==`rule`;)if(n=n.parent,!n)return;if((e.props.length!==1||t.charCodeAt(0)===58||it.get(n))&&!r){it.set(e,!0);for(var i=[],a=rt(t,i),o=n.props,s=0,c=0;s<a.length;s++)for(var l=0;l<o.length;l++,c++)e.props[c]=i[s]?a[s].replace(/&\f/g,o[l]):o[l]+` `+a[s]}}},ot=function(e){if(e.type===`decl`){var t=e.value;t.charCodeAt(0)===108&&t.charCodeAt(2)===98&&(e.return=``,e.value=``)}};function st(e,t){switch(fe(e,t)){case 5103:return E+`print-`+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 6391:case 5879:case 5623:case 6135:case 4599:case 4855:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:return E+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return E+e+ne+e+T+e+e;case 6828:case 4268:return E+e+T+e+e;case 6165:return E+e+T+`flex-`+e+e;case 5187:return E+e+he(e,/(\w+).+(:[^]+)/,E+`box-$1$2`+T+`flex-$1$2`)+e;case 5443:return E+e+T+`flex-item-`+he(e,/flex-|-self/,``)+e;case 4675:return E+e+T+`flex-line-pack`+he(e,/align-content|flex-|-self/,``)+e;case 5548:return E+e+T+he(e,`shrink`,`negative`)+e;case 5292:return E+e+T+he(e,`basis`,`preferred-size`)+e;case 6060:return E+`box-`+he(e,`-grow`,``)+E+e+T+he(e,`grow`,`positive`)+e;case 4554:return E+he(e,/([^-])(transform)/g,`$1`+E+`$2`)+e;case 6187:return he(he(he(e,/(zoom-|grab)/,E+`$1`),/(image-set)/,E+`$1`),e,``)+e;case 5495:case 3959:return he(e,/(image-set\([^]*)/,E+"$1$`$1");case 4968:return he(he(e,/(.+:)(flex-)?(.*)/,E+`box-pack:$3`+T+`flex-pack:$3`),/s.+-b[^;]+/,`justify`)+E+e+e;case 4095:case 3583:case 4068:case 2532:return he(e,/(.+)-inline(.+)/,E+`$1$2`)+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(ye(e)-1-t>6)switch(_e(e,t+1)){case 109:if(_e(e,t+4)!==45)break;case 102:return he(e,/(.+:)(.+)-([^]+)/,`$1`+E+`$2-$3$1`+ne+(_e(e,t+3)==108?`$3`:`$2-$3`))+e;case 115:return~ge(e,`stretch`)?st(he(e,`stretch`,`fill-available`),t)+e:e}break;case 4949:if(_e(e,t+1)!==115)break;case 6444:switch(_e(e,ye(e)-3-(~ge(e,`!important`)&&10))){case 107:return he(e,`:`,`:`+E)+e;case 101:return he(e,/(.+:)([^;!]+)(;|!.+)?/,`$1`+E+(_e(e,14)===45?`inline-`:``)+`box$3$1`+E+`$2$3$1`+T+`$2box$3`)+e}break;case 5936:switch(_e(e,t+11)){case 114:return E+e+T+he(e,/[svh]\w+-[tblr]{2}/,`tb`)+e;case 108:return E+e+T+he(e,/[svh]\w+-[tblr]{2}/,`tb-rl`)+e;case 45:return E+e+T+he(e,/[svh]\w+-[tblr]{2}/,`lr`)+e}return E+e+T+e+e}return e}var ct=[function(e,t,n,r){if(e.length>-1&&!e.return)switch(e.type){case ae:e.return=st(e.value,e.length);break;case se:return Xe([ke(e,{value:he(e.value,`@`,`@`+E)})],r);case ie:if(e.length)return Se(e.props,function(t){switch(me(t,/(::plac\w+|:read-\w+)/)){case`:read-only`:case`:read-write`:return Xe([ke(e,{props:[he(t,/:(read-\w+)/,`:`+ne+`$1`)]})],r);case`::placeholder`:return Xe([ke(e,{props:[he(t,/:(plac\w+)/,`:`+E+`input-$1`)]}),ke(e,{props:[he(t,/:(plac\w+)/,`:`+ne+`$1`)]}),ke(e,{props:[he(t,/:(plac\w+)/,T+`input-$1`)]})],r)}return``})}}],lt=function(e){var t=e.key;if(t===`css`){var n=document.querySelectorAll(`style[data-emotion]:not([data-s])`);Array.prototype.forEach.call(n,function(e){e.getAttribute(`data-emotion`).indexOf(` `)!==-1&&(document.head.appendChild(e),e.setAttribute(`data-s`,``))})}var r=e.stylisPlugins||ct,i={},a,o=[];a=e.container||document.head,Array.prototype.forEach.call(document.querySelectorAll(`style[data-emotion^="`+t+` "]`),function(e){for(var t=e.getAttribute(`data-emotion`).split(` `),n=1;n<t.length;n++)i[t[n]]=!0;o.push(e)});var s,c=[at,ot],l,u=[Ze,$e(function(e){l.insert(e)})],d=Qe(c.concat(r,u)),f=function(e){return Xe(Ge(e),d)};s=function(e,t,n,r){l=n,f(e?e+`{`+t.styles+`}`:t.styles),r&&(p.inserted[t.name]=!0)};var p={key:t,sheet:new te({key:t,container:a,nonce:e.nonce,speedy:e.speedy,prepend:e.prepend,insertionPoint:e.insertionPoint}),nonce:e.nonce,inserted:i,registered:{},insert:s};return p.sheet.hydrate(o),p};function ut(e,t,n){var r=``;return n.split(` `).forEach(function(n){e[n]===void 0?n&&(r+=n+` `):t.push(e[n]+`;`)}),r}var dt=function(e,t,n){var r=e.key+`-`+t.name;n===!1&&e.registered[r]===void 0&&(e.registered[r]=t.styles)},ft=function(e,t,n){dt(e,t,n);var r=e.key+`-`+t.name;if(e.inserted[t.name]===void 0){var i=t;do e.insert(t===i?`.`+r:``,i,e.sheet,!0),i=i.next;while(i!==void 0)}};function pt(e){for(var t=0,n,r=0,i=e.length;i>=4;++r,i-=4)n=e.charCodeAt(r)&255|(e.charCodeAt(++r)&255)<<8|(e.charCodeAt(++r)&255)<<16|(e.charCodeAt(++r)&255)<<24,n=(n&65535)*1540483477+((n>>>16)*59797<<16),n^=n>>>24,t=(n&65535)*1540483477+((n>>>16)*59797<<16)^(t&65535)*1540483477+((t>>>16)*59797<<16);switch(i){case 3:t^=(e.charCodeAt(r+2)&255)<<16;case 2:t^=(e.charCodeAt(r+1)&255)<<8;case 1:t^=e.charCodeAt(r)&255,t=(t&65535)*1540483477+((t>>>16)*59797<<16)}return t^=t>>>13,t=(t&65535)*1540483477+((t>>>16)*59797<<16),((t^t>>>15)>>>0).toString(36)}var mt={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1},ht=/[A-Z]|^ms/g,gt=/_EMO_([^_]+?)_([^]*?)_EMO_/g,_t=function(e){return e.charCodeAt(1)===45},vt=function(e){return e!=null&&typeof e!=`boolean`},yt=et(function(e){return _t(e)?e:e.replace(ht,`-$&`).toLowerCase()}),bt=function(e,t){switch(e){case`animation`:case`animationName`:if(typeof t==`string`)return t.replace(gt,function(e,t,n){return wt={name:t,styles:n,next:wt},t})}return mt[e]!==1&&!_t(e)&&typeof t==`number`&&t!==0?t+`px`:t};function xt(e,t,n){if(n==null)return``;var r=n;if(r.__emotion_styles!==void 0)return r;switch(typeof n){case`boolean`:return``;case`object`:var i=n;if(i.anim===1)return wt={name:i.name,styles:i.styles,next:wt},i.name;var a=n;if(a.styles!==void 0){var o=a.next;if(o!==void 0)for(;o!==void 0;)wt={name:o.name,styles:o.styles,next:wt},o=o.next;return a.styles+`;`}return St(e,t,n);case`function`:if(e!==void 0){var s=wt,c=n(e);return wt=s,xt(e,t,c)}}var l=n;if(t==null)return l;var u=t[l];return u===void 0?l:u}function St(e,t,n){var r=``;if(Array.isArray(n))for(var i=0;i<n.length;i++)r+=xt(e,t,n[i])+`;`;else for(var a in n){var o=n[a];if(typeof o!=`object`){var s=o;t!=null&&t[s]!==void 0?r+=a+`{`+t[s]+`}`:vt(s)&&(r+=yt(a)+`:`+bt(a,s)+`;`)}else if(Array.isArray(o)&&typeof o[0]==`string`&&(t==null||t[o[0]]===void 0))for(var c=0;c<o.length;c++)vt(o[c])&&(r+=yt(a)+`:`+bt(a,o[c])+`;`);else{var l=xt(e,t,o);switch(a){case`animation`:case`animationName`:r+=yt(a)+`:`+l+`;`;break;default:r+=a+`{`+l+`}`}}}return r}var Ct=/label:\s*([^\s;{]+)\s*(;|$)/g,wt;function Tt(e,t,n){if(e.length===1&&typeof e[0]==`object`&&e[0]!==null&&e[0].styles!==void 0)return e[0];var r=!0,i=``;wt=void 0;var a=e[0];a==null||a.raw===void 0?(r=!1,i+=xt(n,t,a)):i+=a[0];for(var o=1;o<e.length;o++)i+=xt(n,t,e[o]),r&&(i+=a[o]);Ct.lastIndex=0;for(var s=``,c;(c=Ct.exec(i))!==null;)s+=`-`+c[1];return{name:pt(i)+s,styles:i,next:wt}}function Et(e){return{type:`auth`,access_token:e}}function Dt(){return{type:`supported_features`,id:1,features:{coalesce_messages:1}}}function Ot(){return{type:`get_states`}}function kt(){return{type:`get_config`}}function At(){return{type:`get_services`}}function jt(){return{type:`auth/current_user`}}function Mt(e,t,n,r,i){let a={type:`call_service`,domain:e,service:t,target:r,return_response:i};return n&&(a.service_data=n),a}function Nt(e){let t={type:`subscribe_events`};return e&&(t.event_type=e),t}function Pt(e){return{type:`unsubscribe_events`,subscription:e}}function Ft(){return{type:`ping`}}function It(e,t){return{type:`result`,success:!1,error:{code:e,message:t}}}function Lt(e){let t={},n=e.split(`&`);for(let e=0;e<n.length;e++){let r=n[e].split(`=`),i=decodeURIComponent(r[0]);t[i]=r.length>1?decodeURIComponent(r[1]):void 0}return t}var Rt=(e,t,n=!1)=>{let r;return function(...i){let a=this,o=()=>{r=void 0,n||e.apply(a,i)},s=n&&!r;clearTimeout(r),r=setTimeout(o,t),s&&e.apply(a,i)}},zt=(e,t,n,r)=>{let[i,a,o]=e.split(`.`,3);return Number(i)>t||Number(i)===t&&(r===void 0?Number(a)>=n:Number(a)>n)||r!==void 0&&Number(i)===t&&Number(a)===n&&Number(o)>=r},Bt=1e4,Vt=`auth_invalid`,Ht=`auth_ok`;function Ut(e){if(!e.auth)throw 4;let t=e.auth,n=t.expired?t.refreshAccessToken().then(()=>{n=void 0},()=>{n=void 0}):void 0,r=t.wsUrl,i=e.connectTimeout??Bt;function a(e,o,s){let c=new WebSocket(r),l=!1,u=i>0?setTimeout(()=>{c.close()},i):void 0,d=()=>{u!==void 0&&clearTimeout(u)},f=()=>{if(d(),c.removeEventListener(`close`,f),l){s(2);return}if(e===0){s(1);return}let t=e===-1?-1:e-1;setTimeout(()=>a(t,o,s),1e3)},p=async e=>{d();try{t.expired&&await(n||t.refreshAccessToken()),c.send(JSON.stringify(Et(t.accessToken)))}catch(e){l=e===2,c.close()}},m=async e=>{let t=JSON.parse(e.data);switch(t.type){case Vt:l=!0,c.close();break;case Ht:c.removeEventListener(`open`,p),c.removeEventListener(`message`,m),c.removeEventListener(`close`,f),c.removeEventListener(`error`,f),c.haVersion=t.ha_version,zt(c.haVersion,2022,9)&&c.send(JSON.stringify(Dt())),o(c)}};c.addEventListener(`open`,p),c.addEventListener(`message`,m),c.addEventListener(`close`,f),c.addEventListener(`error`,f)}return new Promise((t,n)=>a(e.setupRetry,t,n))}var Wt=class{constructor(e,t){this._handleMessage=e=>{let t=JSON.parse(e.data);Array.isArray(t)||(t=[t]),t.forEach(e=>{let t=this.commands.get(e.id);switch(e.type){case`event`:t?t.callback(e.event):(console.warn(`Received event for unknown subscription ${e.id}. Unsubscribing.`),this.sendMessagePromise(Pt(e.id)).catch(e=>{}));break;case`result`:t&&(e.success?(t.resolve(e.result),`subscribe`in t||this.commands.delete(e.id)):(t.reject(e.error),this.commands.delete(e.id)));break;case`pong`:t?(t.resolve(),this.commands.delete(e.id)):console.warn(`Received unknown pong response ${e.id}`)}})},this._handleClose=async()=>{let e=this.commands;if(this.commandId=1,this.oldSubscriptions=this.commands,this.commands=new Map,this.socket=void 0,e.forEach(e=>{`subscribe`in e||e.reject(It(3,`Connection lost`))}),this.closeRequested)return;this.fireEvent(`disconnected`);let t=Object.assign(Object.assign({},this.options),{setupRetry:0}),n=e=>{setTimeout(async()=>{if(!this.closeRequested)try{let e=await t.createSocket(t);this._setSocket(e)}catch(t){if(this._queuedMessages){let e=this._queuedMessages;this._queuedMessages=void 0;for(let t of e)t.reject&&t.reject(3)}t===2?this.fireEvent(`reconnect-error`,t):n(e+1)}},Math.min(e,5)*1e3)};this.suspendReconnectPromise&&(await this.suspendReconnectPromise,this.suspendReconnectPromise=void 0,this._queuedMessages=[]),n(0)},this.options=t,this.commandId=2,this.commands=new Map,this.eventListeners=new Map,this.closeRequested=!1,this._setSocket(e)}get connected(){return this.socket!==void 0&&this.socket.readyState==this.socket.OPEN}_setSocket(e){this.socket=e,this.haVersion=e.haVersion,e.addEventListener(`message`,this._handleMessage),e.addEventListener(`close`,this._handleClose);let t=this.oldSubscriptions;t&&(this.oldSubscriptions=void 0,t.forEach(e=>{`subscribe`in e&&e.subscribe&&e.subscribe().then(t=>{e.unsubscribe=t,e.resolve()})}));let n=this._queuedMessages;if(n){this._queuedMessages=void 0;for(let e of n)e.resolve()}this.fireEvent(`ready`)}addEventListener(e,t){let n=this.eventListeners.get(e);n||(n=[],this.eventListeners.set(e,n)),n.push(t)}removeEventListener(e,t){let n=this.eventListeners.get(e);if(!n)return;let r=n.indexOf(t);r!==-1&&n.splice(r,1)}fireEvent(e,t){(this.eventListeners.get(e)||[]).forEach(e=>e(this,t))}suspendReconnectUntil(e){this.suspendReconnectPromise=e}suspend(){if(!this.suspendReconnectPromise)throw Error(`Suspend promise not set`);this.socket&&this.socket.close()}reconnect(e=!1){if(this.socket){if(!e){this.socket.close();return}this.socket.removeEventListener(`message`,this._handleMessage),this.socket.removeEventListener(`close`,this._handleClose),this.socket.close(),this._handleClose()}}close(){this.closeRequested=!0,this.socket&&this.socket.close()}async subscribeEvents(e,t){return this.subscribeMessage(e,Nt(t))}ping(){return this.sendMessagePromise(Ft())}sendMessage(e,t){if(!this.connected)throw 3;if(this._queuedMessages){if(t)throw Error(`Cannot queue with commandId`);this._queuedMessages.push({resolve:()=>this.sendMessage(e)});return}t||=this._genCmdId(),e.id=t,this.socket.send(JSON.stringify(e))}sendMessagePromise(e){return new Promise((t,n)=>{if(this._queuedMessages){this._queuedMessages.push({reject:n,resolve:async()=>{try{t(await this.sendMessagePromise(e))}catch(e){n(e)}}});return}let r=this._genCmdId();this.commands.set(r,{resolve:t,reject:n}),this.sendMessage(e,r)})}async subscribeMessage(e,t,n){if(this._queuedMessages&&await new Promise((e,t)=>{this._queuedMessages.push({resolve:e,reject:t})}),n?.preCheck&&!await n.preCheck())throw Error(`Pre-check failed`);let r;return await new Promise((i,a)=>{let o=this._genCmdId();r={resolve:i,reject:a,callback:e,subscribe:n?.resubscribe===!1?void 0:()=>this.subscribeMessage(e,t,n),unsubscribe:async()=>{this.connected&&await this.sendMessagePromise(Pt(o)),this.commands.delete(o)}},this.commands.set(o,r);try{this.sendMessage(t,o)}catch{}}),()=>r.unsubscribe()}_genCmdId(){return++this.commandId}},Gt=()=>`${location.protocol}//${location.host}/`,Kt=e=>e*1e3+Date.now();function qt(){let{protocol:e,host:t,pathname:n,search:r}=location;return`${e}//${t}${n}${r}`}function Jt(e,t,n,r){let i=`${e}/auth/authorize?response_type=code&redirect_uri=${encodeURIComponent(n)}`;return t!==null&&(i+=`&client_id=${encodeURIComponent(t)}`),r&&(i+=`&state=${encodeURIComponent(r)}`),i}function Yt(e,t,n,r){n+=(n.includes(`?`)?`&`:`?`)+`auth_callback=1`,document.location.href=Jt(e,t,n,r)}async function Xt(e,t,n){let r=typeof location<`u`&&location;if(r&&r.protocol===`https:`){let t=document.createElement(`a`);if(t.href=e,t.protocol===`http:`&&t.hostname!==`localhost`)throw 5}let i=new FormData;t!==null&&i.append(`client_id`,t),Object.keys(n).forEach(e=>{i.append(e,n[e])});let a=await fetch(`${e}/auth/token`,{method:`POST`,credentials:`same-origin`,body:i});if(!a.ok)throw a.status===400||a.status===403?2:Error(`Unable to fetch tokens`);let o=await a.json();return o.hassUrl=e,o.clientId=t,o.expires=Kt(o.expires_in),o}function Zt(e,t,n){return Xt(e,t,{code:n,grant_type:`authorization_code`})}function Qt(e){return btoa(JSON.stringify(e))}function $t(e){return JSON.parse(atob(e))}var en=class{constructor(e,t){this.data=e,this._saveTokens=t}get wsUrl(){return`ws${this.data.hassUrl.substr(4)}/api/websocket`}get accessToken(){return this.data.access_token}get expired(){return Date.now()>this.data.expires}async refreshAccessToken(){if(!this.data.refresh_token)throw Error(`No refresh_token`);let e=await Xt(this.data.hassUrl,this.data.clientId,{grant_type:`refresh_token`,refresh_token:this.data.refresh_token});e.refresh_token=this.data.refresh_token,this.data=e,this._saveTokens&&this._saveTokens(e)}async revoke(){if(!this.data.refresh_token)throw Error(`No refresh_token to revoke`);let e=new FormData;e.append(`token`,this.data.refresh_token),await fetch(`${this.data.hassUrl}/auth/revoke`,{method:`POST`,credentials:`same-origin`,body:e}),this._saveTokens&&this._saveTokens(null)}};function tn(e,t){return new en({hassUrl:e,clientId:null,expires:Date.now()+1e11,refresh_token:``,access_token:t,expires_in:1e11})}async function nn(e={}){let t,n=e.hassUrl;n&&n[n.length-1]===`/`&&(n=n.substr(0,n.length-1));let r=e.clientId===void 0?Gt():e.clientId,i=e.limitHassInstance===!0;if(e.authCode&&n&&(t=await Zt(n,r,e.authCode),e.saveTokens&&e.saveTokens(t)),!t){let a=Lt(location.search.substr(1));if(`auth_callback`in a){let o=$t(a.state);if(i&&(o.hassUrl!==n||o.clientId!==r))throw 6;t=await Zt(o.hassUrl,o.clientId,a.code),e.saveTokens&&e.saveTokens(t)}}if(!t&&e.loadTokens&&(t=await e.loadTokens()),t&&(n===void 0||t.hassUrl===n))return new en(t,e.saveTokens);if(n===void 0)throw 4;return Yt(n,r,e.redirectUrl||qt(),Qt({hassUrl:n,clientId:r})),new Promise(()=>{})}var rn=e=>{let t=[];function n(e){let n=[];for(let r=0;r<t.length;r++)t[r]===e?e=null:n.push(t[r]);t=n}function r(n,r){e=r?n:Object.assign(Object.assign({},e),n);let i=t;for(let t=0;t<i.length;t++)i[t](e)}return{get state(){return e},action(t){function n(e){r(e,!1)}return function(){let r=[e];for(let e=0;e<arguments.length;e++)r.push(arguments[e]);let i=t.apply(this,r);if(i!=null)return i instanceof Promise?i.then(n):n(i)}},setState:r,clearState(){e=void 0},subscribe(e){return t.push(e),()=>{n(e)}}}},an=5e3,on=(e,t,n,r,i={unsubGrace:!0})=>{if(e[t])return e[t];let a=0,o,s,c=rn(),l=()=>{if(!n)throw Error(`Collection does not support refresh`);return n(e).then(e=>c.setState(e,!0))},u=()=>l().catch(t=>{if(e.connected)throw t}),d=()=>{if(s!==void 0){clearTimeout(s),s=void 0;return}r&&(o=r(e,c)),n&&(e.addEventListener(`ready`,u),u()),e.addEventListener(`disconnected`,m)},f=()=>{s=void 0,o&&o.then(e=>{e()}),c.clearState(),e.removeEventListener(`ready`,l),e.removeEventListener(`disconnected`,m)},p=()=>{s=setTimeout(f,an)},m=()=>{s&&(clearTimeout(s),f())};return e[t]={get state(){return c.state},refresh:l,subscribe(e){a++,a===1&&d();let t=c.subscribe(e);return c.state!==void 0&&setTimeout(()=>e(c.state),0),()=>{t(),a--,a||(i.unsubGrace?p():f())}}},e[t]},sn=(e,t,n,r,i)=>on(r,e,t,n).subscribe(i),cn=e=>e.sendMessagePromise(Ot()),ln=e=>e.sendMessagePromise(At()),un=e=>e.sendMessagePromise(kt()),dn=e=>e.sendMessagePromise(jt()),fn=(e,t,n,r,i,a)=>e.sendMessagePromise(Mt(t,n,r,i,a));function pn(e,t){return e===void 0?null:{components:e.components.concat(t.data.component)}}var mn=e=>un(e),hn=(e,t)=>Promise.all([e.subscribeEvents(t.action(pn),`component_loaded`),e.subscribeEvents(()=>mn(e).then(e=>t.setState(e,!0)),`core_config_updated`)]).then(e=>()=>e.forEach(e=>e())),gn=e=>on(e,`_cnf`,mn,hn),_n=(e,t)=>gn(e).subscribe(t);function vn(e,t,n){let r=t.state;if(r===void 0)return;let{domain:i,service:a}=n.data;if(!r.domain?.service){let e=Object.assign(Object.assign({},r[i]),{[a]:{description:``,fields:{}}});t.setState({[i]:e})}bn(e,t)}function yn(e,t){if(e===void 0)return null;let{domain:n,service:r}=t.data,i=e[n];if(!i||!(r in i))return null;let a={};return Object.keys(i).forEach(e=>{e!==r&&(a[e]=i[e])}),{[n]:a}}var bn=Rt((e,t)=>xn(e).then(e=>t.setState(e,!0)),5e3),xn=e=>ln(e),Sn=(e,t)=>Promise.all([e.subscribeEvents(n=>vn(e,t,n),`service_registered`),e.subscribeEvents(t.action(yn),`service_removed`)]).then(e=>()=>e.forEach(e=>e())),Cn=e=>on(e,`_srv`,xn,Sn),wn=(e,t)=>Cn(e).subscribe(t);function Tn(e,t){let n=Object.assign({},e.state);if(t.a)for(let e in t.a){let r=t.a[e],i=new Date(r.lc*1e3).toISOString();n[e]={entity_id:e,state:r.s,attributes:r.a,context:typeof r.c==`string`?{id:r.c,parent_id:null,user_id:null}:r.c,last_changed:i,last_updated:r.lu?new Date(r.lu*1e3).toISOString():i}}if(t.r)for(let e of t.r)delete n[e];if(t.c)for(let e in t.c){let r=n[e];if(!r){console.warn(`Received state update for unknown entity`,e);continue}r=Object.assign({},r);let{"+":i,"-":a}=t.c[e],o=i?.a||a?.a,s=o?Object.assign({},r.attributes):r.attributes;if(i&&(i.s!==void 0&&(r.state=i.s),i.c&&(typeof i.c==`string`?r.context=Object.assign(Object.assign({},r.context),{id:i.c}):r.context=Object.assign(Object.assign({},r.context),i.c)),i.lc?r.last_updated=r.last_changed=new Date(i.lc*1e3).toISOString():i.lu&&(r.last_updated=new Date(i.lu*1e3).toISOString()),i.a&&Object.assign(s,i.a)),a?.a)for(let e of a.a)delete s[e];o&&(r.attributes=s),n[e]=r}e.setState(n,!0)}var En=(e,t)=>e.subscribeMessage(e=>Tn(t,e),{type:`subscribe_entities`});function Dn(e,t){let n=e.state;if(n===void 0)return;let{entity_id:r,new_state:i}=t.data;if(i)e.setState({[i.entity_id]:i});else{let t=Object.assign({},n);delete t[r],e.setState(t,!0)}}async function On(e){let t=await cn(e),n={};for(let e=0;e<t.length;e++){let r=t[e];n[r.entity_id]=r}return n}var kn=(e,t)=>e.subscribeEvents(e=>Dn(t,e),`state_changed`),An=e=>zt(e.haVersion,2022,4,0)?on(e,`_ent`,void 0,En):on(e,`_ent`,On,kn),jn=(e,t)=>An(e).subscribe(t);async function Mn(e){let t=Object.assign({setupRetry:0,createSocket:Ut},e);return new Wt(await t.createSocket(t),t)}var Nn=typeof window<`u`?window.localStorage:null,Pn=Nn!==null;function Fn(){Pn?Nn.removeItem(`hassTokens`):console.error(`Local storage not supported on this device.`)}function In(e){if(Pn)try{Nn.setItem(`hassTokens`,JSON.stringify(e))}catch(e){console.error(`Failed to save tokens, probably due to private mode or storage full`,e)}else console.error(`Local storage not supported on this device.`)}function Ln(e,t=!0){if(!Pn)return console.error(`Local storage not supported on this device.`),null;let n=Nn.getItem(`hassTokens`);if(n)try{let r=JSON.parse(n);if(r.hassUrl===e)return r;if(t)return Fn(),null}catch(e){return console.error(`Error parsing stored tokens.`,e?.message||``),Fn(),null}return null}var Rn=e=>{let t,n=new Set,r=(e,r)=>{let i=typeof e==`function`?e(t):e;if(!Object.is(i,t)){let e=t;t=r??(typeof i!=`object`||!i)?i:Object.assign({},t,i),n.forEach(n=>n(t,e))}},i=()=>t,a={setState:r,getState:i,getInitialState:()=>o,subscribe:e=>(n.add(e),()=>n.delete(e))},o=t=e(r,i,a);return a},zn=(e=>e?Rn(e):Rn),Bn=e=>e;function Vn(e,t=Bn){let n=v.useSyncExternalStore(e.subscribe,v.useCallback(()=>t(e.getState()),[e,t]),v.useCallback(()=>t(e.getInitialState()),[e,t]));return v.useDebugValue(n),n}var Hn=e=>{let t=zn(e),n=e=>Vn(t,e);return Object.assign(n,t),n},Un=(e=>e?Hn(e):Hn),Wn=(function(){let e=typeof document<`u`&&document.createElement(`link`).relList;return e&&e.supports&&e.supports(`modulepreload`)?`modulepreload`:`preload`})(),Gn=function(e,t){return new URL(e,t).href},Kn={},O=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href}r=o(t.map(t=>{if(t=Gn(t,n),t=s(t),t in Kn)return;Kn[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:Wn,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},qn=(e,t,n)=>{let r=e[t];return r?typeof r==`function`?r():Promise.resolve(r):new Promise((e,r)=>{(typeof queueMicrotask==`function`?queueMicrotask:setTimeout)(r.bind(null,Error(`Unknown variable dynamic import: `+t+(t.split(`/`).length===n?``:`. Note that variables only represent file names one level deep.`))))})},Jn={},Yn=[{code:`af`,hash:`a0f076339d8da6ddfaff27769928d414`,name:`Afrikaans`},{code:`ar`,hash:`47f82bd73d0d248e7edd924bcea1e341`,name:`العربية`},{code:`bg`,hash:`0b90285b73e35715d9306423264194c8`,name:`Български`},{code:`bn`,hash:`aa188fc15cb8be5cfcdb95c1e7d18025`,name:`বাংলা`},{code:`bs`,hash:`df5713a2a8f86cf7499583b1c8575820`,name:`Bosanski`},{code:`ca`,hash:`9e4979937070edb93be05ff5b6cac8cb`,name:`Català`},{code:`cs`,hash:`f9dc651353b0b2ecb1adbe2b92f5cc01`,name:`Čeština`},{code:`cy`,hash:`f6faf915421db6dd1d39b70be45a8e54`,name:`Cymraeg`},{code:`da`,hash:`263ca3a50b0cd2f43472e0cb57ef5f80`,name:`Dansk`},{code:`de`,hash:`4b920fc7c58aa42d9603117aa71b9a61`,name:`Deutsch`},{code:`el`,hash:`d6de69aa7e1c7e07a3ca2af3cdba9c57`,name:`Ελληνικά`},{code:`en`,hash:`f44c6fb1abaaeacf587fa122f38e0a35`,name:`English`},{code:`en-GB`,hash:`eeb99ff4b9c997a0c0a99306cca6243b`,name:`English (GB)`},{code:`eo`,hash:`0de839e3ad3e3189ec37160fe540c75e`,name:`Esperanto`},{code:`es`,hash:`3fc8453548402180bca5d5d32473762d`,name:`Español`},{code:`es-419`,hash:`5898b9c0e228624152a5ff77b1ffa097`,name:`Español (Latin America)`},{code:`et`,hash:`38bf32a6ed529efe3f2d2f9e3f8b9c41`,name:`Eesti`},{code:`eu`,hash:`209289e6245240e0e1947346f86233f7`,name:`Euskara`},{code:`fa`,hash:`3c5c2ce234df8011e6459ece93c27655`,name:`فارسی`},{code:`fi`,hash:`be1cec524da9d80f4e92a6aa97e82a6e`,name:`Suomi`},{code:`fy`,hash:`353b0354181447d4299a065b8bd40814`,name:`Frysk`},{code:`fr`,hash:`8e52d097a63fb73aa3d0f27d2836bfe0`,name:`Français`},{code:`ga`,hash:`ad525e2c76d18b24e752bf3c697d6665`,name:`Gaeilge`},{code:`gl`,hash:`06ac0757b8866d60e1099a1a70a51a83`,name:`Galego`},{code:`gsw`,hash:`1fc73e115507ad1aceadbd099405b12c`,name:`Schwiizerdütsch`},{code:`he`,hash:`455f5c0d09ccd2a6158c23b136893a00`,name:`עברית`},{code:`hi`,hash:`fa3c3883f143810a970ebbcf8d5a9891`,name:`हिन्दी`},{code:`hr`,hash:`ff3c1ddc18a8ede7ea05188448804325`,name:`Hrvatski`},{code:`hu`,hash:`3ccdebaa83fb5e715fec48651db1d86e`,name:`Magyar`},{code:`hy`,hash:`af0ef4c42c4d13b56bf49f85a27bc9ed`,name:`Հայերեն`},{code:`id`,hash:`b0ab2243854055b9ea73f66be53d4660`,name:`Indonesia`},{code:`it`,hash:`8c1e736d6cbaa7307d0df720e05f2ea8`,name:`Italiano`},{code:`is`,hash:`4bd6a2f1407956e74a74ece79a55d6b0`,name:`Íslenska`},{code:`ja`,hash:`2b5b92cec0f0a5b0a75012340d7c0faa`,name:`日本語`},{code:`ka`,hash:`5af785961d76db569358229418d52cb6`,name:`Kartuli`},{code:`ko`,hash:`811c7aaa07c09aefe2a55341a21e844f`,name:`한국어`},{code:`lb`,hash:`b389bf3d7d89bd8f3595cfb080052d03`,name:`Lëtzebuergesch`},{code:`lt`,hash:`ec3675bc693854933c932edebf28ad3a`,name:`Lietuvių`},{code:`lv`,hash:`e272436516b72ade32c63be53fbe0f8e`,name:`Latviešu`},{code:`mk`,hash:`683584ddd277e24d703eff7b88500a40`,name:`Македонски`},{code:`ml`,hash:`47e7c52f17d5462f2f34e20c4d1fb8ed`,name:`മലയാളം`},{code:`nl`,hash:`b44e4be9fcc4f8aac2054096e4745800`,name:`Nederlands`},{code:`nb`,hash:`83817abf88651f558ddd4dd5a13b0568`,name:`Norsk Bokmål`},{code:`nn`,hash:`d059505d060777558d54f164067bbc3e`,name:`Norsk Nynorsk`},{code:`pl`,hash:`666b38542cc58bcc38638a3b8f54b7b0`,name:`Polski`},{code:`pt`,hash:`6a6dcc2e92ca21f95d0c96a6f8c9ffd9`,name:`Português`},{code:`pt-BR`,hash:`3936613df32bef26e4d43c8e10e57964`,name:`Português (BR)`},{code:`ro`,hash:`0979ced3b8898618b53d23788a2f4618`,name:`Română`},{code:`ru`,hash:`cf3a476024af4bf2084cfbd7a2735249`,name:`Русский`},{code:`sk`,hash:`ab41f13ae8a7e12a1c34420edb8cdfa5`,name:`Slovenčina`},{code:`sl`,hash:`6b3ccd0f11df82cf75c680d9d4714277`,name:`Slovenščina`},{code:`sr`,hash:`af8703dcadf10b434886b1a1ba3794fa`,name:`Српски`},{code:`sr-Latn`,hash:`a3fa96f829aad8e8d50044215923ef1d`,name:`Srpski`},{code:`sv`,hash:`129f3efbf453899a8113bbb263b9d031`,name:`Svenska`},{code:`sq`,hash:`d9c6b057141c562baf87d0c47702f96c`,name:`Shqip`},{code:`ta`,hash:`01e739303bcd977722c665a7fb63ff58`,name:`தமிழ்`},{code:`te`,hash:`c87b12777023388965f6e88c3d8e5970`,name:`తెలుగు`},{code:`th`,hash:`3fdcf2b75b36bb3ece1947414afcf492`,name:`ภาษาไทย`},{code:`tr`,hash:`2d1166ed61fa775047a1fb9530a9368d`,name:`Türkçe`},{code:`uk`,hash:`12365a6043e52d725d7904cb03f8154b`,name:`Українська`},{code:`ur`,hash:`138a60bb34967385726bcef3b9622c88`,name:`اُردُو`},{code:`vi`,hash:`e55a8b252ebafaa38af428aaca3f5cdd`,name:`Tiếng Việt`},{code:`zh-Hans`,hash:`ca6c86cd23631a2b4f03f81631af576f`,name:`简体中文`},{code:`zh-Hant`,hash:`37e304c63a253cb8dc099de9ba8a8336`,name:`繁體中文`}],Xn=Yn,Zn=Yn.map(e=>({...e,async fetch(){let t=Jn[e.code];if(typeof t<`u`)return t;let n=await qn(Object.assign({"./af/af.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./ar/ar.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./bg/bg.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./bn/bn.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./bs/bs.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./ca/ca.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./cs/cs.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./cy/cy.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./da/da.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./de/de.json":()=>O(()=>import(`./de-0RbhrSu6.js`),[],import.meta.url),"./el/el.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./en-GB/en-GB.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./en/en.json":()=>O(()=>import(`./en-kZedN8ts.js`),[],import.meta.url),"./eo/eo.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./es-419/es-419.json":()=>O(()=>import(`./es-419-CqsxY9P4.js`),[],import.meta.url),"./es/es.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./et/et.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./eu/eu.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./fa/fa.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./fi/fi.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./fr/fr.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./fy/fy.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./ga/ga.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./gl/gl.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./gsw/gsw.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./he/he.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./hi/hi.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./hr/hr.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./hu/hu.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./hy/hy.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./id/id.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./is/is.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./it/it.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./ja/ja.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./ka/ka.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./ko/ko.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./lb/lb.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./lt/lt.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./lv/lv.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./mk/mk.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./ml/ml.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./nb/nb.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./nl/nl.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./nn/nn.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./pl/pl.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./pt-BR/pt-BR.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./pt/pt.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./ro/ro.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./ru/ru.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./sk/sk.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./sl/sl.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./sq/sq.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./sr-Latn/sr-Latn.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./sr/sr.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./sv/sv.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./ta/ta.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./te/te.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./th/th.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./tr/tr.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./uk/uk.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./ur/ur.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./vi/vi.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./zh-Hans/zh-Hans.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./zh-Hant/zh-Hant.json":()=>O(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url)}),`./${e.code}/${e.code}.json`,3);return Jn[e.code]=n.default,n.default}})),Qn=(e=>(e.language=`language`,e.system=`system`,e.DMY=`DMY`,e.MDY=`MDY`,e.YMD=`YMD`,e))(Qn||{}),$n=(e,t,n)=>e.subscribeMessage(n,{type:`frontend/subscribe_user_data`,key:t}),er={"zh-cn":`zh-Hans`,"zh-sg":`zh-Hans`,"zh-my":`zh-Hans`,"zh-tw":`zh-Hant`,"zh-hk":`zh-Hant`,"zh-mo":`zh-Hant`,zh:`zh-Hant`};function tr(e){if(Xn.find(t=>t.code===e))return e;let t=e.toLowerCase();if(t in er)return er[t];let n=Xn.find(e=>e.code.toLowerCase()===t);if(n)return n.code;if(e.includes(`-`))return tr(e.split(`-`)[0])}function nr(e){let t=e.language;if(t){let e=tr(t);if(e)return e}return t}var rr=Intl.DateTimeFormat?.().resolvedOptions?.().timeZone,ir=rr??`UTC`,ar=(e,t)=>e===`local`&&rr?ir:t,or=e=>{if(e.time_format===`language`||e.time_format===`system`){let t=e.time_format===`language`?e.language:void 0;return new Date(`January 1, 2023 22:00:00`).toLocaleString(t).includes(`10`)}return e.time_format===`12`},sr={ms:1,s:1e3,min:6e4,h:36e5,d:864e5},cr=(e,t)=>ur(parseFloat(e)*sr[t])||`0`,lr=(e,t=2)=>{let n=``+e;for(let e=1;e<t;e++)n=parseInt(n)<10**e?`0${n}`:n;return n};function ur(e){let t=Math.floor(e/1e3/3600),n=Math.floor(e/1e3%3600/60),r=Math.floor(e/1e3%3600%60),i=Math.floor(e%1e3);return t>0?`${t}:${lr(n)}:${lr(r)}`:n>0?`${n}:${lr(r)}`:r>0||i>0?`${r}${i>0?`.${lr(i,3)}`:``}`:null}var dr=/^\d{4}-(0[1-9]|1[0-2])-([12]\d|0[1-9]|3[01])[T| ](((([01]\d|2[0-3])((:?)[0-5]\d)?|24:?00)([.,]\d+(?!:))?)(\8[0-5]\d([.,]\d+)?)?([zZ]|([+-])([01]\d|2[0-3]):?([0-5]\d)?)?)$/,fr=e=>dr.test(e),pr=`^\\d{4}-(0[1-9]|1[0-2])-([12]\\d|0[1-9]|3[01])`,mr=RegExp(pr+`$`),hr=new RegExp(pr),gr=(e,t=!1)=>t?hr.test(e):mr.test(e);function _r(e){return e?e instanceof Date&&!isNaN(e.valueOf()):!1}function vr(e){let t=null,n=null;return(...r)=>(t&&t.length===r.length&&t.every((e,t)=>e===r[t])||(t=r,n=e(...r)),n)}var yr=vr((e,t)=>new Intl.DateTimeFormat(e.language,{year:`numeric`,month:`long`,day:`numeric`,timeZone:ar(e.time_zone,t)})),br=vr((e,t)=>new Intl.DateTimeFormat(e.language,{hour:or(e)?`numeric`:`2-digit`,minute:`2-digit`,hourCycle:or(e)?`h12`:`h23`,timeZone:ar(e.time_zone,t)})),xr=vr((e,t)=>new Intl.DateTimeFormat(e.language,{hour:`2-digit`,minute:`2-digit`,hourCycle:`h23`,timeZone:ar(e.time_zone,t)})),Sr=vr((e,t)=>new Intl.DateTimeFormat(e.language,{hour:or(e)?`numeric`:`2-digit`,hourCycle:or(e)?`h12`:`h23`,timeZone:ar(e.time_zone,t)})),Cr=vr((e,t)=>new Intl.DateTimeFormat(e.language,{minute:`2-digit`,timeZone:ar(e.time_zone,t)})),wr=vr((e,t)=>new Intl.DateTimeFormat(e.language,{second:`2-digit`,timeZone:ar(e.time_zone,t)})),Tr=vr((e,t)=>new Intl.DateTimeFormat(e.language,{year:`numeric`,month:`long`,day:`numeric`,hour:or(e)?`numeric`:`2-digit`,minute:`2-digit`,hourCycle:or(e)?`h12`:`h23`,timeZone:ar(e.time_zone,t)})),Er=vr((e,t)=>new Intl.DateTimeFormat(e.language,{year:`numeric`,month:`long`,day:`numeric`,hour:or(e)?`numeric`:`2-digit`,minute:`2-digit`,second:`2-digit`,hourCycle:or(e)?`h12`:`h23`,timeZone:ar(e.time_zone,t)})),Dr=vr((e,t)=>new Intl.DateTimeFormat(e.language,{year:`numeric`,month:`short`,day:`numeric`,hour:or(e)?`numeric`:`2-digit`,minute:`2-digit`,hourCycle:or(e)?`h12`:`h23`,timeZone:ar(e.time_zone,t)})),Or=vr((e,t)=>new Intl.DateTimeFormat(e.language,{month:`short`,day:`numeric`,hour:or(e)?`numeric`:`2-digit`,minute:`2-digit`,hourCycle:or(e)?`h12`:`h23`,timeZone:ar(e.time_zone,t)})),kr=vr(()=>new Intl.DateTimeFormat(void 0,{year:`numeric`,month:`long`,day:`numeric`,hour:`2-digit`,minute:`2-digit`})),k=vr((e,t)=>new Intl.DateTimeFormat(e.language,{weekday:`long`,month:`long`,day:`numeric`,timeZone:ar(e.time_zone,t)})),Ar=vr((e,t)=>new Intl.DateTimeFormat(e.language,{year:`numeric`,month:`short`,day:`numeric`,timeZone:ar(e.time_zone,t)})),jr=vr((e,t)=>new Intl.DateTimeFormat(e.language,{day:`numeric`,month:`short`,timeZone:ar(e.time_zone,t)})),Mr=vr((e,t)=>new Intl.DateTimeFormat(e.language,{month:`long`,year:`numeric`,timeZone:ar(e.time_zone,t)})),A=vr((e,t)=>new Intl.DateTimeFormat(e.language,{month:`long`,timeZone:ar(e.time_zone,t)})),Nr=vr((e,t)=>new Intl.DateTimeFormat(e.language,{year:`numeric`,timeZone:ar(e.time_zone,t)})),Pr=vr((e,t)=>new Intl.DateTimeFormat(e.language,{weekday:`long`,timeZone:ar(e.time_zone,t)})),Fr=vr((e,t)=>new Intl.DateTimeFormat(e.language,{weekday:`short`,timeZone:ar(e.time_zone,t)})),Ir=vr((e,t)=>{let n=e.date_format===Qn.system?void 0:e.language;return new Intl.DateTimeFormat(n,{year:`numeric`,month:`numeric`,day:`numeric`,timeZone:ar(e.time_zone,t)})}),Lr=(e,t,n)=>yr(n,t.time_zone).format(e),Rr=(e,t,n)=>br(n,t.time_zone).format(e),zr=(e,t,n)=>xr(n,t.time_zone).format(e),Br=(e,t,n)=>Sr(n,t.time_zone).formatToParts(e).find(e=>e.type===`hour`)?.value||``,Vr=(e,t,n)=>Cr(n,t.time_zone).formatToParts(e).find(e=>e.type===`minute`)?.value||``,Hr=(e,t,n)=>wr(n,t.time_zone).formatToParts(e).find(e=>e.type===`second`)?.value||``,Ur=(e,t,n)=>Tr(n,t.time_zone).format(e),Wr=(e,t,n)=>Er(t,n.time_zone).format(e),Gr=(e,t,n)=>Or(t,n.time_zone).format(e),Kr=(e,t,n)=>Dr(t,n.time_zone).format(e),qr=(e,t,n)=>new Date().getFullYear()===e.getFullYear()?Gr(e,t,n):Kr(e,t,n),Jr=e=>kr().format(e),Yr=(e,t,n)=>`${new Intl.DateTimeFormat(t.language,{year:`numeric`,month:`numeric`,day:`numeric`,timeZone:ar(t.time_zone,n.time_zone)}).format(e)}, ${Rr(e,n,t)}`,Xr=(e,t,n)=>k(t,n.time_zone).format(e),Zr=(e,t,n)=>Ar(t,n.time_zone).format(e),Qr=(e,t,n)=>jr(t,n.time_zone).format(e),$r=(e,t,n)=>Mr(t,n.time_zone).format(e),ei=(e,t,n)=>A(t,n.time_zone).format(e),ti=(e,t,n)=>Nr(t,n.time_zone).format(e),ni=(e,t,n)=>Pr(t,n.time_zone).format(e),ri=(e,t,n)=>Fr(t,n.time_zone).format(e),ii=(e,t,n)=>{let r=Ir(t,n.time_zone);if(t.date_format===Qn.language||t.date_format===Qn.system)return r.format(e);let i=r.formatToParts(e),a=i.find(e=>e.type===`literal`)?.value||`/`,o=i.find(e=>e.type===`day`)?.value||``,s=i.find(e=>e.type===`month`)?.value||``,c=i.find(e=>e.type===`year`)?.value||``,l=i[i.length-1],u=l?.type===`literal`?l.value:``;return t.language===`bg`&&t.date_format===Qn.YMD&&(u=``),{[Qn.DMY]:`${o}${a}${s}${a}${c}${u}`,[Qn.MDY]:`${s}${a}${o}${a}${c}${u}`,[Qn.YMD]:`${c}${a}${s}${a}${o}${u}`,[Qn.language]:r.format(e),[Qn.system]:r.format(e)}[t.date_format]},ai=(e,t,n)=>{try{return new Intl.DateTimeFormat(t.language,{hour:`numeric`,hour12:!0,timeZone:ar(t.time_zone,n.time_zone)}).formatToParts(e).find(e=>e.type===`dayPeriod`)?.value||(e.getHours()>=12?`PM`:`AM`)}catch{return e.getHours()>=12?`PM`:`AM`}};function oi(){return oi=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},oi.apply(null,arguments)}var si=o((e=>{var t=typeof Symbol==`function`&&Symbol.for,n=t?Symbol.for(`react.element`):60103,r=t?Symbol.for(`react.portal`):60106,i=t?Symbol.for(`react.fragment`):60107,a=t?Symbol.for(`react.strict_mode`):60108,o=t?Symbol.for(`react.profiler`):60114,s=t?Symbol.for(`react.provider`):60109,c=t?Symbol.for(`react.context`):60110,l=t?Symbol.for(`react.async_mode`):60111,u=t?Symbol.for(`react.concurrent_mode`):60111,d=t?Symbol.for(`react.forward_ref`):60112,f=t?Symbol.for(`react.suspense`):60113,p=t?Symbol.for(`react.suspense_list`):60120,m=t?Symbol.for(`react.memo`):60115,h=t?Symbol.for(`react.lazy`):60116,g=t?Symbol.for(`react.block`):60121,_=t?Symbol.for(`react.fundamental`):60117,v=t?Symbol.for(`react.responder`):60118,y=t?Symbol.for(`react.scope`):60119;function b(e){if(typeof e==`object`&&e){var t=e.$$typeof;switch(t){case n:switch(e=e.type,e){case l:case u:case i:case o:case a:case f:return e;default:switch(e&&=e.$$typeof,e){case c:case d:case h:case m:case s:return e;default:return t}}case r:return t}}}function x(e){return b(e)===u}e.AsyncMode=l,e.ConcurrentMode=u,e.ContextConsumer=c,e.ContextProvider=s,e.Element=n,e.ForwardRef=d,e.Fragment=i,e.Lazy=h,e.Memo=m,e.Portal=r,e.Profiler=o,e.StrictMode=a,e.Suspense=f,e.isAsyncMode=function(e){return x(e)||b(e)===l},e.isConcurrentMode=x,e.isContextConsumer=function(e){return b(e)===c},e.isContextProvider=function(e){return b(e)===s},e.isElement=function(e){return typeof e==`object`&&!!e&&e.$$typeof===n},e.isForwardRef=function(e){return b(e)===d},e.isFragment=function(e){return b(e)===i},e.isLazy=function(e){return b(e)===h},e.isMemo=function(e){return b(e)===m},e.isPortal=function(e){return b(e)===r},e.isProfiler=function(e){return b(e)===o},e.isStrictMode=function(e){return b(e)===a},e.isSuspense=function(e){return b(e)===f},e.isValidElementType=function(e){return typeof e==`string`||typeof e==`function`||e===i||e===u||e===o||e===a||e===f||e===p||typeof e==`object`&&!!e&&(e.$$typeof===h||e.$$typeof===m||e.$$typeof===s||e.$$typeof===c||e.$$typeof===d||e.$$typeof===_||e.$$typeof===v||e.$$typeof===y||e.$$typeof===g)},e.typeOf=b})),ci=o(((e,t)=>{t.exports=si()})),li=o(((e,t)=>{var n=ci(),r={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},i={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},a={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},o={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},s={};s[n.ForwardRef]=a,s[n.Memo]=o;function c(e){return n.isMemo(e)?o:s[e.$$typeof]||r}var l=Object.defineProperty,u=Object.getOwnPropertyNames,d=Object.getOwnPropertySymbols,f=Object.getOwnPropertyDescriptor,p=Object.getPrototypeOf,m=Object.prototype;function h(e,t,n){if(typeof t!=`string`){if(m){var r=p(t);r&&r!==m&&h(e,r,n)}var a=u(t);d&&(a=a.concat(d(t)));for(var o=c(e),s=c(t),g=0;g<a.length;++g){var _=a[g];if(!i[_]&&!(n&&n[_])&&!(s&&s[_])&&!(o&&o[_])){var v=f(t,_);try{l(e,_,v)}catch{}}}}return e}t.exports=h})),ui=function(e){return e()},di=v.useInsertionEffect?v.useInsertionEffect:!1,fi=di||ui;di||v.useLayoutEffect;var pi=v.createContext(typeof HTMLElement<`u`?lt({key:`css`}):null),mi=pi.Provider,hi=function(e){return(0,v.forwardRef)(function(t,n){return e(t,(0,v.useContext)(pi),n)})},gi=v.createContext({}),_i={}.hasOwnProperty,vi=`__EMOTION_TYPE_PLEASE_DO_NOT_USE__`,yi=function(e,t){var n={};for(var r in t)_i.call(t,r)&&(n[r]=t[r]);return n[vi]=e,n},bi=function(e){var t=e.cache,n=e.serialized,r=e.isStringTag;return dt(t,n,r),fi(function(){return ft(t,n,r)}),null},xi=hi(function(e,t,n){var r=e.css;typeof r==`string`&&t.registered[r]!==void 0&&(r=t.registered[r]);var i=e[vi],a=[r],o=``;typeof e.className==`string`?o=ut(t.registered,a,e.className):e.className!=null&&(o=e.className+` `);var s=Tt(a,void 0,v.useContext(gi));o+=t.key+`-`+s.name;var c={};for(var l in e)_i.call(e,l)&&l!==`css`&&l!==vi&&(c[l]=e[l]);return c.className=o,n&&(c.ref=n),v.createElement(v.Fragment,null,v.createElement(bi,{cache:t,serialized:s,isStringTag:typeof i==`string`}),v.createElement(i,c))});li();var Si=function(e,t){var n=arguments;if(t==null||!_i.call(t,`css`))return v.createElement.apply(void 0,n);var r=n.length,i=Array(r);i[0]=xi,i[1]=yi(e,t);for(var a=2;a<r;a++)i[a]=n[a];return v.createElement.apply(null,i)};(function(e){var t;t||=e.JSX||={}})(Si||={});function Ci(){return Tt([...arguments])}function wi(){var e=Ci.apply(void 0,arguments),t=`animation-`+e.name;return{name:t,styles:`@keyframes `+t+`{`+e.styles+`}`,anim:1,toString:function(){return`_EMO_`+this.name+`_`+this.styles+`_EMO_`}}}var Ti=/^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/,Ei=et(function(e){return Ti.test(e)||e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)<91}),Di=function(e){return e!==`theme`},Oi=function(e){return typeof e==`string`&&e.charCodeAt(0)>96?Ei:Di},ki=function(e,t,n){var r;if(t){var i=t.shouldForwardProp;r=e.__emotion_forwardProp&&i?function(t){return e.__emotion_forwardProp(t)&&i(t)}:i}return typeof r!=`function`&&n&&(r=e.__emotion_forwardProp),r},Ai=function(e){var t=e.cache,n=e.serialized,r=e.isStringTag;return dt(t,n,r),fi(function(){return ft(t,n,r)}),null},ji=function e(t,n){var r=t.__emotion_real===t,i=r&&t.__emotion_base||t,a,o;n!==void 0&&(a=n.label,o=n.target);var s=ki(t,n,r),c=s||Oi(i),l=!c(`as`);return function(){var u=arguments,d=r&&t.__emotion_styles!==void 0?t.__emotion_styles.slice(0):[];if(a!==void 0&&d.push(`label:`+a+`;`),u[0]==null||u[0].raw===void 0)d.push.apply(d,u);else{var f=u[0];d.push(f[0]);for(var p=u.length,m=1;m<p;m++)d.push(u[m],f[m])}var h=hi(function(e,t,n){var r=l&&e.as||i,a=``,u=[],f=e;if(e.theme==null){for(var p in f={},e)f[p]=e[p];f.theme=v.useContext(gi)}typeof e.className==`string`?a=ut(t.registered,u,e.className):e.className!=null&&(a=e.className+` `);var m=Tt(d.concat(u),t.registered,f);a+=t.key+`-`+m.name,o!==void 0&&(a+=` `+o);var h=l&&s===void 0?Oi(r):c,g={};for(var _ in e)l&&_===`as`||h(_)&&(g[_]=e[_]);return g.className=a,n&&(g.ref=n),v.createElement(v.Fragment,null,v.createElement(Ai,{cache:t,serialized:m,isStringTag:typeof r==`string`}),v.createElement(r,g))});return h.displayName=a===void 0?`Styled(`+(typeof i==`string`?i:i.displayName||i.name||`Component`)+`)`:a,h.defaultProps=t.defaultProps,h.__emotion_real=h,h.__emotion_base=i,h.__emotion_styles=d,h.__emotion_forwardProp=s,Object.defineProperty(h,"toString",{value:function(){return`.`+o}}),h.withComponent=function(t,r){return e(t,oi({},n,r,{shouldForwardProp:ki(h,r,!0)})).apply(void 0,d)},h}},Mi=`a.abbr.address.area.article.aside.audio.b.base.bdi.bdo.big.blockquote.body.br.button.canvas.caption.cite.code.col.colgroup.data.datalist.dd.del.details.dfn.dialog.div.dl.dt.em.embed.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.iframe.img.input.ins.kbd.keygen.label.legend.li.link.main.map.mark.marquee.menu.menuitem.meta.meter.nav.noscript.object.ol.optgroup.option.output.p.param.picture.pre.progress.q.rp.rt.ruby.s.samp.script.section.select.small.source.span.strong.style.sub.summary.sup.table.tbody.td.textarea.tfoot.th.thead.time.title.tr.track.u.ul.var.video.wbr.circle.clipPath.defs.ellipse.foreignObject.g.image.line.linearGradient.mask.path.pattern.polygon.polyline.radialGradient.rect.stop.svg.text.tspan`.split(`.`),Ni=ji.bind(null);Mi.forEach(function(e){Ni[e]=Ni(e)});function Pi(e,t){let n=e.icons,r=e.aliases||Object.create(null),i=Object.create(null);function a(e){if(n[e])return i[e]=[];if(!(e in i)){i[e]=null;let t=r[e]&&r[e].parent,n=t&&a(t);n&&(i[e]=[t].concat(n))}return i[e]}return Object.keys(n).concat(Object.keys(r)).forEach(a),i}var Fi=Object.freeze({left:0,top:0,width:16,height:16}),Ii=Object.freeze({rotate:0,vFlip:!1,hFlip:!1}),Li=Object.freeze({...Fi,...Ii}),Ri=Object.freeze({...Li,body:``,hidden:!1});function zi(e,t){let n={};!e.hFlip!=!t.hFlip&&(n.hFlip=!0),!e.vFlip!=!t.vFlip&&(n.vFlip=!0);let r=((e.rotate||0)+(t.rotate||0))%4;return r&&(n.rotate=r),n}function Bi(e,t){let n=zi(e,t);for(let r in Ri)r in Ii?r in e&&!(r in n)&&(n[r]=Ii[r]):r in t?n[r]=t[r]:r in e&&(n[r]=e[r]);return n}function Vi(e,t,n){let r=e.icons,i=e.aliases||Object.create(null),a={};function o(e){a=Bi(r[e]||i[e],a)}return o(t),n.forEach(o),Bi(e,a)}function Hi(e,t){let n=[];if(typeof e!=`object`||typeof e.icons!=`object`)return n;e.not_found instanceof Array&&e.not_found.forEach(e=>{t(e,null),n.push(e)});let r=Pi(e);for(let i in r){let a=r[i];a&&(t(i,Vi(e,i,a)),n.push(i))}return n}var Ui={provider:``,aliases:{},not_found:{},...Fi};function Wi(e,t){for(let n in t)if(n in e&&typeof e[n]!=typeof t[n])return!1;return!0}function Gi(e){if(typeof e!=`object`||!e)return null;let t=e;if(typeof t.prefix!=`string`||!e.icons||typeof e.icons!=`object`||!Wi(e,Ui))return null;let n=t.icons;for(let e in n){let t=n[e];if(!e||typeof t.body!=`string`||!Wi(t,Ri))return null}let r=t.aliases||Object.create(null);for(let e in r){let t=r[e],i=t.parent;if(!e||typeof i!=`string`||!n[i]&&!r[i]||!Wi(t,Ri))return null}return t}var Ki=Object.create(null);function qi(e,t){return{provider:e,prefix:t,icons:Object.create(null),missing:new Set}}function Ji(e,t){let n=Ki[e]||(Ki[e]=Object.create(null));return n[t]||(n[t]=qi(e,t))}function Yi(e,t){return Gi(t)?Hi(t,(t,n)=>{n?e.icons[t]=n:e.missing.add(t)}):[]}function Xi(e,t,n){try{if(typeof n.body==`string`)return e.icons[t]={...n},!0}catch{}return!1}var Zi=/^[a-z0-9]+(-[a-z0-9]+)*$/,Qi=(e,t,n,r=``)=>{let i=e.split(`:`);if(e.slice(0,1)===`@`){if(i.length<2||i.length>3)return null;r=i.shift().slice(1)}if(i.length>3||!i.length)return null;if(i.length>1){let e=i.pop(),n=i.pop(),a={provider:i.length>0?i[0]:r,prefix:n,name:e};return t&&!$i(a)?null:a}let a=i[0],o=a.split(`-`);if(o.length>1){let e={provider:r,prefix:o.shift(),name:o.join(`-`)};return t&&!$i(e)?null:e}if(n&&r===``){let e={provider:r,prefix:``,name:a};return t&&!$i(e,n)?null:e}return null},$i=(e,t)=>e?!!((t&&e.prefix===``||e.prefix)&&e.name):!1,ea=!1;function ta(e){return typeof e==`boolean`&&(ea=e),ea}function na(e){let t=typeof e==`string`?Qi(e,!0,ea):e;if(t){let e=Ji(t.provider,t.prefix),n=t.name;return e.icons[n]||(e.missing.has(n)?null:void 0)}}function ra(e,t){let n=Qi(e,!0,ea);if(!n)return!1;let r=Ji(n.provider,n.prefix);return t?Xi(r,n.name,t):(r.missing.add(n.name),!0)}function ia(e,t){if(typeof e!=`object`)return!1;if(typeof t!=`string`&&(t=e.provider||``),ea&&!t&&!e.prefix){let t=!1;return Gi(e)&&(e.prefix=``,Hi(e,(e,n)=>{ra(e,n)&&(t=!0)})),t}let n=e.prefix;return $i({prefix:n,name:`a`})?!!Yi(Ji(t,n),e):!1}var aa=Object.freeze({width:null,height:null}),oa=Object.freeze({...aa,...Ii}),sa=/(-?[0-9.]*[0-9]+[0-9.]*)/g,ca=/^-?[0-9.]*[0-9]+[0-9.]*$/g;function la(e,t,n){if(t===1)return e;if(n||=100,typeof e==`number`)return Math.ceil(e*t*n)/n;if(typeof e!=`string`)return e;let r=e.split(sa);if(r===null||!r.length)return e;let i=[],a=r.shift(),o=ca.test(a);for(;;){if(o){let e=parseFloat(a);isNaN(e)?i.push(a):i.push(Math.ceil(e*t*n)/n)}else i.push(a);if(a=r.shift(),a===void 0)return i.join(``);o=!o}}function ua(e,t=`defs`){let n=``,r=e.indexOf(`<`+t);for(;r>=0;){let i=e.indexOf(`>`,r),a=e.indexOf(`</`+t);if(i===-1||a===-1)break;let o=e.indexOf(`>`,a);if(o===-1)break;n+=e.slice(i+1,a).trim(),e=e.slice(0,r).trim()+e.slice(o+1)}return{defs:n,content:e}}function da(e,t){return e?`<defs>`+e+`</defs>`+t:t}function fa(e,t,n){let r=ua(e);return da(r.defs,t+r.content+n)}var pa=e=>e===`unset`||e===`undefined`||e===`none`;function j(e,t){let n={...Li,...e},r={...oa,...t},i={left:n.left,top:n.top,width:n.width,height:n.height},a=n.body;[n,r].forEach(e=>{let t=[],n=e.hFlip,r=e.vFlip,o=e.rotate;n?r?o+=2:(t.push(`translate(`+(i.width+i.left).toString()+` `+(0-i.top).toString()+`)`),t.push(`scale(-1 1)`),i.top=i.left=0):r&&(t.push(`translate(`+(0-i.left).toString()+` `+(i.height+i.top).toString()+`)`),t.push(`scale(1 -1)`),i.top=i.left=0);let s;switch(o<0&&(o-=Math.floor(o/4)*4),o%=4,o){case 1:s=i.height/2+i.top,t.unshift(`rotate(90 `+s.toString()+` `+s.toString()+`)`);break;case 2:t.unshift(`rotate(180 `+(i.width/2+i.left).toString()+` `+(i.height/2+i.top).toString()+`)`);break;case 3:s=i.width/2+i.left,t.unshift(`rotate(-90 `+s.toString()+` `+s.toString()+`)`)}o%2==1&&(i.left!==i.top&&(s=i.left,i.left=i.top,i.top=s),i.width!==i.height&&(s=i.width,i.width=i.height,i.height=s)),t.length&&(a=fa(a,`<g transform="`+t.join(` `)+`">`,`</g>`))});let o=r.width,s=r.height,c=i.width,l=i.height,u,d;o===null?(d=s===null?`1em`:s===`auto`?l:s,u=la(d,c/l)):(u=o===`auto`?c:o,d=s===null?la(u,l/c):s===`auto`?l:s);let f={},p=(e,t)=>{pa(t)||(f[e]=t.toString())};p(`width`,u),p(`height`,d);let m=[i.left,i.top,c,l];return f.viewBox=m.join(` `),{attributes:f,viewBox:m,body:a}}var ma=/\sid="(\S+)"/g,ha=`IconifyId`+Date.now().toString(16)+(Math.random()*16777216|0).toString(16),ga=0;function _a(e,t=ha){let n=[],r;for(;r=ma.exec(e);)n.push(r[1]);if(!n.length)return e;let i=`suffix`+(Math.random()*16777216|Date.now()).toString(16);return n.forEach(n=>{let r=typeof t==`function`?t(n):t+(ga++).toString(),a=n.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`);e=e.replace(RegExp(`([#;"])(`+a+`)([")]|\\.[a-z])`,`g`),`$1`+r+i+`$3`)}),e=e.replace(new RegExp(i,`g`),``),e}var va=Object.create(null);function ya(e,t){va[e]=t}function ba(e){return va[e]||va[``]}function xa(e){let t;if(typeof e.resources==`string`)t=[e.resources];else if(t=e.resources,!(t instanceof Array)||!t.length)return null;return{resources:t,path:e.path||`/`,maxURL:e.maxURL||500,rotate:e.rotate||750,timeout:e.timeout||5e3,random:e.random===!0,index:e.index||0,dataAfterTimeout:e.dataAfterTimeout!==!1}}for(var Sa=Object.create(null),Ca=[`https://api.simplesvg.com`,`https://api.unisvg.com`],M=[];Ca.length>0;)Ca.length===1||Math.random()>.5?M.push(Ca.shift()):M.push(Ca.pop());Sa[``]=xa({resources:[`https://api.iconify.design`].concat(M)});function wa(e,t){let n=xa(t);return n!==null&&(Sa[e]=n,!0)}function Ta(e){return Sa[e]}var Ea=(()=>{let e;try{if(e=fetch,typeof e==`function`)return e}catch{}})();function Da(e,t){let n=Ta(e);if(!n)return 0;let r;if(!n.maxURL)r=0;else{let e=0;n.resources.forEach(t=>{e=Math.max(e,t.length)});let i=t+`.json?icons=`;r=n.maxURL-e-n.path.length-i.length}return r}function Oa(e){return e===404}var ka=(e,t,n)=>{let r=[],i=Da(e,t),a=`icons`,o={type:a,provider:e,prefix:t,icons:[]},s=0;return n.forEach((n,c)=>{s+=n.length+1,s>=i&&c>0&&(r.push(o),o={type:a,provider:e,prefix:t,icons:[]},s=n.length),o.icons.push(n)}),r.push(o),r};function Aa(e){if(typeof e==`string`){let t=Ta(e);if(t)return t.path}return`/`}var ja={prepare:ka,send:(e,t,n)=>{if(!Ea){n(`abort`,424);return}let r=Aa(t.provider);switch(t.type){case`icons`:{let e=t.prefix,n=t.icons.join(`,`),i=new URLSearchParams({icons:n});r+=e+`.json?`+i.toString();break}case`custom`:{let e=t.uri;r+=e.slice(0,1)===`/`?e.slice(1):e;break}default:n(`abort`,400);return}let i=503;Ea(e+r).then(e=>{let t=e.status;if(t!==200){setTimeout(()=>{n(Oa(t)?`abort`:`next`,t)});return}return i=501,e.json()}).then(e=>{if(typeof e!=`object`||!e){setTimeout(()=>{e===404?n(`abort`,e):n(`next`,i)});return}setTimeout(()=>{n(`success`,e)})}).catch(()=>{n(`next`,i)})}};function Ma(e,t){e.forEach(e=>{let n=e.loaderCallbacks;n&&(e.loaderCallbacks=n.filter(e=>e.id!==t))})}function Na(e){e.pendingCallbacksFlag||(e.pendingCallbacksFlag=!0,setTimeout(()=>{e.pendingCallbacksFlag=!1;let t=e.loaderCallbacks?e.loaderCallbacks.slice(0):[];if(!t.length)return;let n=!1,r=e.provider,i=e.prefix;t.forEach(t=>{let a=t.icons,o=a.pending.length;a.pending=a.pending.filter(t=>{if(t.prefix!==i)return!0;let o=t.name;if(e.icons[o])a.loaded.push({provider:r,prefix:i,name:o});else if(e.missing.has(o))a.missing.push({provider:r,prefix:i,name:o});else return n=!0,!0;return!1}),a.pending.length!==o&&(n||Ma([e],t.id),t.callback(a.loaded.slice(0),a.missing.slice(0),a.pending.slice(0),t.abort))})}))}var Pa=0;function Fa(e,t,n){let r=Pa++,i=Ma.bind(null,n,r);if(!t.pending.length)return i;let a={id:r,icons:t,callback:e,abort:i};return n.forEach(e=>{(e.loaderCallbacks||=[]).push(a)}),i}function Ia(e){let t={loaded:[],missing:[],pending:[]},n=Object.create(null);e.sort((e,t)=>e.provider===t.provider?e.prefix===t.prefix?e.name.localeCompare(t.name):e.prefix.localeCompare(t.prefix):e.provider.localeCompare(t.provider));let r={provider:``,prefix:``,name:``};return e.forEach(e=>{if(r.name===e.name&&r.prefix===e.prefix&&r.provider===e.provider)return;r=e;let i=e.provider,a=e.prefix,o=e.name,s=n[i]||(n[i]=Object.create(null)),c=s[a]||(s[a]=Ji(i,a)),l;l=o in c.icons?t.loaded:a===``||c.missing.has(o)?t.missing:t.pending;let u={provider:i,prefix:a,name:o};l.push(u)}),t}function La(e,t=!0,n=!1){let r=[];return e.forEach(e=>{let i=typeof e==`string`?Qi(e,t,n):e;i&&r.push(i)}),r}var Ra={resources:[],index:0,timeout:2e3,rotate:750,random:!1,dataAfterTimeout:!1};function za(e,t,n,r){let i=e.resources.length,a=e.random?Math.floor(Math.random()*i):e.index,o;if(e.random){let t=e.resources.slice(0);for(o=[];t.length>1;){let e=Math.floor(Math.random()*t.length);o.push(t[e]),t=t.slice(0,e).concat(t.slice(e+1))}o=o.concat(t)}else o=e.resources.slice(a).concat(e.resources.slice(0,a));let s=Date.now(),c=`pending`,l=0,u,d=null,f=[],p=[];typeof r==`function`&&p.push(r);function m(){d&&=(clearTimeout(d),null)}function h(){c===`pending`&&(c=`aborted`),m(),f.forEach(e=>{e.status===`pending`&&(e.status=`aborted`)}),f=[]}function g(e,t){t&&(p=[]),typeof e==`function`&&p.push(e)}function _(){return{startTime:s,payload:t,status:c,queriesSent:l,queriesPending:f.length,subscribe:g,abort:h}}function v(){c=`failed`,p.forEach(e=>{e(void 0,u)})}function y(){f.forEach(e=>{e.status===`pending`&&(e.status=`aborted`)}),f=[]}function b(t,n,r){let i=n!==`success`;switch(f=f.filter(e=>e!==t),c){case`pending`:break;case`failed`:if(i||!e.dataAfterTimeout)return;break;default:return}if(n===`abort`){u=r,v();return}if(i){u=r,f.length||(o.length?x():v());return}if(m(),y(),!e.random){let n=e.resources.indexOf(t.resource);n!==-1&&n!==e.index&&(e.index=n)}c=`completed`,p.forEach(e=>{e(r)})}function x(){if(c!==`pending`)return;m();let r=o.shift();if(r===void 0){if(f.length){d=setTimeout(()=>{m(),c===`pending`&&(y(),v())},e.timeout);return}v();return}let i={status:`pending`,resource:r,callback:(e,t)=>{b(i,e,t)}};f.push(i),l++,d=setTimeout(x,e.rotate),n(r,t,i.callback)}return setTimeout(x),_}function Ba(e){let t={...Ra,...e},n=[];function r(){n=n.filter(e=>e().status===`pending`)}function i(e,i,a){let o=za(t,e,i,(e,t)=>{r(),a&&a(e,t)});return n.push(o),o}function a(e){return n.find(t=>e(t))||null}return{query:i,find:a,setIndex:e=>{t.index=e},getIndex:()=>t.index,cleanup:r}}function Va(){}var Ha=Object.create(null);function Ua(e){if(!Ha[e]){let t=Ta(e);if(!t)return;Ha[e]={config:t,redundancy:Ba(t)}}return Ha[e]}function Wa(e,t,n){let r,i;if(typeof e==`string`){let t=ba(e);if(!t)return n(void 0,424),Va;i=t.send;let a=Ua(e);a&&(r=a.redundancy)}else{let t=xa(e);if(t){r=Ba(t);let n=ba(e.resources?e.resources[0]:``);n&&(i=n.send)}}return!r||!i?(n(void 0,424),Va):r.query(t,i,n)().abort}function Ga(){}function Ka(e){e.iconsLoaderFlag||(e.iconsLoaderFlag=!0,setTimeout(()=>{e.iconsLoaderFlag=!1,Na(e)}))}function qa(e){let t=[],n=[];return e.forEach(e=>{(e.match(Zi)?t:n).push(e)}),{valid:t,invalid:n}}function Ja(e,t,n){function r(){let n=e.pendingIcons;t.forEach(t=>{n&&n.delete(t),e.icons[t]||e.missing.add(t)})}if(n&&typeof n==`object`)try{if(!Yi(e,n).length){r();return}}catch(e){console.error(e)}r(),Ka(e)}function Ya(e,t){e instanceof Promise?e.then(e=>{t(e)}).catch(()=>{t(null)}):t(e)}function Xa(e,t){e.iconsToLoad=e.iconsToLoad?e.iconsToLoad.concat(t).sort():t,e.iconsQueueFlag||(e.iconsQueueFlag=!0,setTimeout(()=>{e.iconsQueueFlag=!1;let{provider:t,prefix:n}=e,r=e.iconsToLoad;if(delete e.iconsToLoad,!r||!r.length)return;let i=e.loadIcon;if(e.loadIcons&&(r.length>1||!i)){Ya(e.loadIcons(r,n,t),t=>{Ja(e,r,t)});return}if(i){r.forEach(r=>{Ya(i(r,n,t),t=>{Ja(e,[r],t?{prefix:n,icons:{[r]:t}}:null)})});return}let{valid:a,invalid:o}=qa(r);if(o.length&&Ja(e,o,null),!a.length)return;let s=n.match(Zi)?ba(t):null;if(!s){Ja(e,a,null);return}s.prepare(t,n,a).forEach(n=>{Wa(t,n,t=>{Ja(e,n.icons,t)})})}))}var Za=(e,t)=>{let n=Ia(La(e,!0,ta()));if(!n.pending.length){let e=!0;return t&&setTimeout(()=>{e&&t(n.loaded,n.missing,n.pending,Ga)}),()=>{e=!1}}let r=Object.create(null),i=[],a,o;return n.pending.forEach(e=>{let{provider:t,prefix:n}=e;if(n===o&&t===a)return;a=t,o=n,i.push(Ji(t,n));let s=r[t]||(r[t]=Object.create(null));s[n]||(s[n]=[])}),n.pending.forEach(e=>{let{provider:t,prefix:n,name:i}=e,a=Ji(t,n),o=a.pendingIcons||=new Set;o.has(i)||(o.add(i),r[t][n].push(i))}),i.forEach(e=>{let t=r[e.provider][e.prefix];t.length&&Xa(e,t)}),t?Fa(t,n,i):Ga};function Qa(e,t){let n={...e};for(let e in t){let r=t[e],i=typeof r;e in aa?(r===null||r&&(i===`string`||i===`number`))&&(n[e]=r):i===typeof n[e]&&(n[e]=e===`rotate`?r%4:r)}return n}var $a=/[\s,]+/;function eo(e,t){t.split($a).forEach(t=>{switch(t.trim()){case`horizontal`:e.hFlip=!0;break;case`vertical`:e.vFlip=!0}})}function to(e,t=0){let n=e.replace(/^-?[0-9.]*/,``);function r(e){for(;e<0;)e+=4;return e%4}if(n===``){let t=parseInt(e);return isNaN(t)?0:r(t)}if(n!==e){let t=0;switch(n){case`%`:t=25;break;case`deg`:t=90}if(t){let i=parseFloat(e.slice(0,e.length-n.length));return isNaN(i)?0:(i/=t,i%1==0?r(i):0)}}return t}function no(e,t){let n=e.indexOf(`xlink:`)===-1?``:` xmlns:xlink="http://www.w3.org/1999/xlink"`;for(let e in t)n+=` `+e+`="`+t[e]+`"`;return`<svg xmlns="http://www.w3.org/2000/svg"`+n+`>`+e+`</svg>`}function ro(e){return e.replace(/"/g,`'`).replace(/%/g,`%25`).replace(/#/g,`%23`).replace(/</g,`%3C`).replace(/>/g,`%3E`).replace(/\s+/g,` `)}function io(e){return`data:image/svg+xml,`+ro(e)}function ao(e){return`url("`+io(e)+`")`}var oo;function so(){try{oo=window.trustedTypes.createPolicy(`iconify`,{createHTML:e=>e})}catch{oo=null}}function co(e){return oo===void 0&&so(),oo?oo.createHTML(e):e}var lo={...oa,inline:!1},uo={xmlns:`http://www.w3.org/2000/svg`,xmlnsXlink:`http://www.w3.org/1999/xlink`,"aria-hidden":!0,role:`img`},fo={display:`inline-block`},po={backgroundColor:`currentColor`},mo={backgroundColor:`transparent`},ho={Image:`var(--svg)`,Repeat:`no-repeat`,Size:`100% 100%`},go={WebkitMask:po,mask:po,background:mo};for(let e in go){let t=go[e];for(let n in ho)t[e+n]=ho[n]}var _o={...lo,inline:!0};function vo(e){return e+(e.match(/^[-0-9.]+$/)?`px`:``)}var yo=(e,t,n)=>{let r=t.inline?_o:lo,i=Qa(r,t),a=t.mode||`svg`,o={},s=t.style||{},c={...a===`svg`?uo:{}};if(n){let e=Qi(n,!1,!0);if(e){let t=[`iconify`];for(let n of[`provider`,`prefix`])e[n]&&t.push(`iconify--`+e[n]);c.className=t.join(` `)}}for(let e in t){let n=t[e];if(n!==void 0)switch(e){case`icon`:case`style`:case`children`:case`onLoad`:case`mode`:case`ssr`:case`fallback`:break;case`_ref`:c.ref=n;break;case`className`:c[e]=(c[e]?c[e]+` `:``)+n;break;case`inline`:case`hFlip`:case`vFlip`:i[e]=n===!0||n===`true`||n===1;break;case`flip`:typeof n==`string`&&eo(i,n);break;case`color`:o.color=n;break;case`rotate`:typeof n==`string`?i[e]=to(n):typeof n==`number`&&(i[e]=n);break;case`ariaHidden`:case`aria-hidden`:n!==!0&&n!==`true`&&delete c[`aria-hidden`];break;default:r[e]===void 0&&(c[e]=n)}}let l=j(e,i),u=l.attributes;if(i.inline&&(o.verticalAlign=`-0.125em`),a===`svg`){c.style={...o,...s},Object.assign(c,u);let e=0,n=t.id;return typeof n==`string`&&(n=n.replace(/-/g,`_`)),c.dangerouslySetInnerHTML={__html:co(_a(l.body,n?()=>n+`ID`+e++:`iconifyReact`))},(0,v.createElement)(`svg`,c)}let{body:d,width:f,height:p}=e,m=a===`mask`||a!==`bg`&&d.indexOf(`currentColor`)!==-1,h=no(d,{...u,width:f+``,height:p+``});return c.style={...o,"--svg":ao(h),width:vo(u.width),height:vo(u.height),...fo,...m?po:mo,...s},(0,v.createElement)(`span`,c)};if(ta(!0),ya(``,ja),typeof document<`u`&&typeof window<`u`){let e=window;if(e.IconifyPreload!==void 0){let t=e.IconifyPreload,n=`Invalid IconifyPreload syntax.`;typeof t==`object`&&t&&(t instanceof Array?t:[t]).forEach(e=>{try{(typeof e!=`object`||!e||e instanceof Array||typeof e.icons!=`object`||typeof e.prefix!=`string`||!ia(e))&&console.error(n)}catch{console.error(n)}})}if(e.IconifyProviders!==void 0){let t=e.IconifyProviders;if(typeof t==`object`&&t)for(let e in t){let n=`IconifyProviders[`+e+`] is invalid.`;try{let r=t[e];if(typeof r!=`object`||!r||r.resources===void 0)continue;wa(e,r)||console.error(n)}catch{console.error(n)}}}}function bo(e){let[t,n]=(0,v.useState)(!!e.ssr),[r,i]=(0,v.useState)({});function a(t){if(t){let t=e.icon;if(typeof t==`object`)return{name:``,data:t};let n=na(t);if(n)return{name:t,data:n}}return{name:``}}let[o,s]=(0,v.useState)(a(!!e.ssr));function c(){let e=r.callback;e&&(e(),i({}))}function l(e){if(JSON.stringify(o)!==JSON.stringify(e))return c(),s(e),!0}function u(){var t;let n=e.icon;if(typeof n==`object`){l({name:``,data:n});return}let r=na(n);if(l({name:n,data:r})){if(r===void 0){let e=Za([n],u);i({callback:e})}else r&&((t=e.onLoad)==null||t.call(e,n))}}(0,v.useEffect)(()=>(n(!0),c),[]),(0,v.useEffect)(()=>{t&&u()},[e.icon,t]);let{name:d,data:f}=o;return f?yo({...Li,...f},e,d):e.children?e.children:e.fallback?e.fallback:(0,v.createElement)(`span`,{})}var xo=(0,v.forwardRef)((e,t)=>bo({...e,_ref:t}));(0,v.forwardRef)((e,t)=>bo({inline:!0,...e,_ref:t}));var So={UNKNOWN:`unknown`,ONOFF:`onoff`,BRIGHTNESS:`brightness`,COLOR_TEMP:`color_temp`,HS:`hs`,XY:`xy`,RGB:`rgb`,RGBW:`rgbw`,RGBWW:`rgbww`,WHITE:`white`},Co=e=>(0,b.snakeCase)(e.substring(0,e.indexOf(`.`))),wo=(e,t)=>{let n=t?.display_precision;if(n!=null)return{maximumFractionDigits:n,minimumFractionDigits:n};if(Number.isInteger(Number(e?.attributes?.step))&&Number.isInteger(Number(e?.state)))return{maximumFractionDigits:0}},To=(e,t)=>!!e.unit_of_measurement||!!e.state_class||(t||[]).includes(e.device_class||``),Eo=(e,t)=>{let n={maximumFractionDigits:2,...t};if(typeof e!=`string`)return n;if(!t||t.minimumFractionDigits===void 0&&t.maximumFractionDigits===void 0){let t=e.indexOf(`.`)>-1?e.split(`.`)[1].length:0;n.minimumFractionDigits=t,n.maximumFractionDigits=t}return n},Do=(e,t=2)=>Math.round(e*10**t)/10**t,Oo=(e,t)=>(Number.isNaN=Number.isNaN||function e(t){return typeof t==`number`&&e(t)},!Number.isNaN(Number(e))&&e!==``?new Intl.NumberFormat(`en-US`,Eo(e,{...t,useGrouping:!1})).format(Number(e)):typeof e==`string`?e:`${Do(e,t?.maximumFractionDigits).toString()}${t?.style===`currency`?` ${t.currency}`:``}`),ko=e=>{switch(e.language){case`cs`:case`de`:case`fi`:case`fr`:case`sk`:case`sv`:return` `;default:return``}},Ao=(e,t)=>e===`°`?``:t&&e===`%`?ko(t):` `;function jo(e,t={}){let{suspendWhenHidden:n=!0,hiddenDelayMs:r=3e5,debug:i=!1,onStatusChange:a}=t,o=r,s=null,c=null,l=!1,u=null;e.connected?(i&&console.log(`[SR] Connection is already active → handleSuspendResume will manage suspension`),a?.(`connected`)):(i&&console.log(`[SR] Connection is not active`),a?.(`disconnected`));function d(){if(i&&console.log(`[SR] onHidden() triggered`),!n){i&&console.log(`[SR] suspendWhenHidden is false → skipping suspension`);return}if(l){i&&console.log(`[SR] Already suspended → skipping duplicate suspension`);return}l=!0;let t=new Promise(e=>{s=()=>{i&&console.log(`[SR] pendingResolve() called → lifting suspension`),l=!1,s=null,_(),e(),a?.(`connected`)}});i&&console.log(`[SR] Calling connection.suspendReconnectUntil(...)`),a?.(`pending-suspension`),e.suspendReconnectUntil(t),i&&console.log(`[SR] Starting hidden delay of ${o}ms before actual suspend()`),c=typeof window<`u`?window.setTimeout(()=>{c=null,document.hidden?(i&&console.log(`[SR] Hidden timeout elapsed → calling suspend()`),v(),g()):s&&(i&&console.log(`[SR] Hidden timeout elapsed but page is visible → resolving pendingResolve()`),s())},o):null,typeof window<`u`&&window.addEventListener(`focus`,f)}function f(){i&&console.log(`[SR] onVisibleOrResume() fired (page became visible)`),c!==null&&(clearTimeout(c),c=null,i&&console.log(`[SR] Cleared hiddenTimeoutId (user returned before allotted time)`)),s&&(i&&console.log(`[SR] Resolving pendingResolve() on actual resume`),s()),_()}function p(){document.hidden?(i&&console.log(`[SR] visibilitychange → HIDDEN`),d()):(i&&console.log(`[SR] visibilitychange → VISIBLE`),f())}function m(){i&&console.log(`[SR] resume event fired`),f()}function h(){i&&console.log(`[SR] pageshow event fired`),f()}function g(){u===null&&(typeof window>`u`||(u=window.setInterval(()=>{document.hidden||(i&&console.log(`[SR] visibility polling detected VISIBLE`),f())},2e3)))}function _(){u!==null&&typeof window<`u`&&(clearInterval(u),u=null)}function v(){if(!e.connected){i&&console.log(`[SR] Connection already suspended → skipping suspend()`);return}a?.(`suspended`),i&&console.log(`[SR] suspend() called → suspending connection`),typeof window<`u`&&window.stop(),e.suspend()}return document.addEventListener(`visibilitychange`,p,!1),document.addEventListener(`freeze`,v),document.addEventListener(`resume`,m),document.addEventListener(`pageshow`,h),i&&console.log(`[SR] handleSuspendResume() initialized; debugging is ON`),()=>{i&&console.log(`[SR] cleanup() called → removing listeners & clearing timeouts`),document.removeEventListener(`visibilitychange`,p,!1),document.removeEventListener(`freeze`,v),document.removeEventListener(`resume`,m),document.removeEventListener(`pageshow`,h),typeof window<`u`&&window.removeEventListener(`focus`,f),c!==null&&(i&&console.log(`[SR] cleanup: Clearing hiddenTimeoutId`),clearTimeout(c),c=null),_(),s&&(i&&console.log(`[SR] cleanup: Resolving pendingResolve() to let reconnection proceed`),s(),s=null,l=!1)}}function Mo(e,t){let n=(()=>{switch(e){case 2:return`ERR_INVALID_AUTH: Invalid authentication. ${t?`Check your "Long-Lived Access Token".`:``}`;case 1:return`ERR_CANNOT_CONNECT: Unable to connect`;case 3:return`ERR_CONNECTION_LOST: Lost connection to home assistant.`;case 4:return`ERR_HASS_HOST_REQUIRED: Please enter a Home Assistant URL.`;case 5:return`ERR_INVALID_HTTPS_TO_HTTP: Cannot connect to Home Assistant instances over "http://".`;default:return null}})();return n===null?e?.error||e?.message||`Unknown Error (${e})`:n}function No(){try{return typeof window<`u`?window.top?.hassConnection:void 0}catch(e){console.error(`Error getting inherited connection`,e);return}}function Po(e,t){let n=location&&location.search.includes(`auth_callback=1`),r=!!No(),i=!!t,a=!!Ln(e,!1);switch(!0){case n:return`auth-callback`;case r:return`inherited-auth`;case i:return`provided-token`;case a:return`saved-tokens`;default:return`user-request`}}var Fo=async(e,t)=>{let n=Po(e,t);if(n===`inherited-auth`)try{let{auth:e,conn:t}=await No();return{type:`success`,connection:t,auth:e}}catch(e){return{type:`error`,error:Mo(e,t)}}if(n===`provided-token`&&t)try{let n=await tn(e,t);return{type:`success`,connection:await Mn({auth:n}),auth:n}}catch(e){return{type:`error`,error:Mo(e,t)}}let r={saveTokens:In,loadTokens:()=>Promise.resolve(Ln(e))};if(e&&n===`user-request`){if(r.hassUrl=e,r.hassUrl===``)return{type:`error`,error:`Please enter a Home Assistant URL.`};if(r.hassUrl.indexOf(`://`)===-1)return{type:`error`,error:`Please enter your full URL, including the protocol part (https://).`};try{new URL(r.hassUrl)}catch(e){return console.error(`Error:`,e),{type:`error`,error:`Invalid URL`}}}let i;try{i=await nn(r)}catch(r){return r?.error===`invalid_grant`?(Fn(),Fo(e,t)):n===`saved-tokens`&&r===1?{type:`failed`,cannotConnect:!0}:{type:`error`,error:Mo(r,t)}}finally{typeof window<`u`&&location&&location.search.includes(`auth_callback=1`)&&history.replaceState(null,``,location.pathname)}let a;try{a=await Mn({auth:i})}catch(e){if(n===`saved-tokens`){if(e===1)return{type:`failed`,cannotConnect:!0};e===2&&In(null)}return{type:`error`,error:Mo(e,t)}}return{type:`success`,connection:a,auth:i}},Io=e=>e.sendMessagePromise({type:`config/area_registry/list`}),Lo=(e,t)=>e.subscribeEvents((0,b.debounce)(()=>Io(e).then(e=>t.setState(e,!0)),500,{leading:!0,trailing:!0}),`area_registry_updated`),Ro=(e,t)=>sn(`_areaRegistry`,Io,Lo,e,t),zo=e=>e.sendMessagePromise({type:`config/floor_registry/list`}),Bo=(e,t)=>e.subscribeEvents((0,b.debounce)(()=>zo(e).then(e=>t.setState(e,!0)),500,{leading:!0,trailing:!0}),`floor_registry_updated`),Vo=(e,t)=>sn(`_floorRegistry`,zo,Bo,e,t),Ho=async(e,{includeSystemGenerated:t=!1,includeInactiveUsers:n=!1}={})=>(await e.sendMessagePromise({type:`config/auth/list`})).filter(e=>!(!t&&e.system_generated||!n&&!e.is_active)),Uo=(e,t,n)=>(Ho(e,n).then(t).catch(e=>{console.warn(`subscribeUsers: failed to fetch users`,e),t([])}),()=>{}),Wo=e=>on(e,`_usr`,()=>dn(e),void 0),Go=(e,t)=>Wo(e).subscribe(t);So.HS,So.XY,So.RGB,So.RGBW,So.RGBWW,So.COLOR_TEMP,So.BRIGHTNESS,So.WHITE;function N(e){return typeof e==`string`?new Date(e):e}function P(){let e=e=>Jr(e),t=()=>Jo.getState();return{formatDate:n=>{let r=N(n),{locale:i,config:a}=t();return!i||!a?e(r):Lr(r,a,i)},formatTime:n=>{let r=N(n),{locale:i,config:a}=t();return!i||!a?e(r):Rr(r,a,i)},formatTimeWithoutAmPm:e=>{let n=N(e),{locale:r,config:i}=t();return!r||!i?`${n.getHours().toString().padStart(2,`0`)}:${n.getMinutes().toString().padStart(2,`0`)}`:zr(n,i,r)},formatHour:e=>{let n=N(e),{locale:r,config:i}=t();return!r||!i?n.getHours().toString().padStart(2,`0`):Br(n,i,r)},formatAmPmSuffix:e=>{let n=N(e),{locale:r,config:i}=t();return!r||!i?n.getHours()>=12?`PM`:`AM`:ai(n,r,i)},formatMinute:e=>{let n=N(e),{locale:r,config:i}=t();return!r||!i?n.getMinutes().toString().padStart(2,`0`):Vr(n,i,r)},formatSeconds:e=>{let n=N(e),{locale:r,config:i}=t();return!r||!i?n.getSeconds().toString().padStart(2,`0`):Hr(n,i,r)},formatDateTime:n=>{let r=N(n),{locale:i,config:a}=t();return!i||!a?e(r):Ur(r,a,i)},formatDateTimeWithSeconds:n=>{let r=N(n),{locale:i,config:a}=t();return!i||!a?e(r):Wr(r,i,a)},formatShortDateTime:n=>{let r=N(n),{locale:i,config:a}=t();return!i||!a?e(r):Gr(r,i,a)},formatShortDateTimeWithYear:n=>{let r=N(n),{locale:i,config:a}=t();return!i||!a?e(r):Kr(r,i,a)},formatShortDateTimeWithConditionalYear:n=>{let r=N(n),{locale:i,config:a}=t();return!i||!a?e(r):qr(r,i,a)},formatDateTimeWithBrowserDefaults:e=>Jr(N(e)),formatDateTimeNumeric:n=>{let r=N(n),{locale:i,config:a}=t();return!i||!a?e(r):Yr(r,i,a)},formatDateWeekdayDay:n=>{let r=N(n),{locale:i,config:a}=t();return!i||!a?e(r):Xr(r,i,a)},formatDateShort:n=>{let r=N(n),{locale:i,config:a}=t();return!i||!a?e(r):Zr(r,i,a)},formatDateVeryShort:n=>{let r=N(n),{locale:i,config:a}=t();return!i||!a?e(r):Qr(r,i,a)},formatDateMonthYear:n=>{let r=N(n),{locale:i,config:a}=t();return!i||!a?e(r):$r(r,i,a)},formatDateMonth:n=>{let r=N(n),{locale:i,config:a}=t();return!i||!a?e(r):ei(r,i,a)},formatDateYear:n=>{let r=N(n),{locale:i,config:a}=t();return!i||!a?e(r):ti(r,i,a)},formatDateWeekday:n=>{let r=N(n),{locale:i,config:a}=t();return!i||!a?e(r):ni(r,i,a)},formatDateWeekdayShort:n=>{let r=N(n),{locale:i,config:a}=t();return!i||!a?e(r):ri(r,i,a)},formatDateNumeric:n=>{let r=N(n),{locale:i,config:a}=t();return!i||!a?e(r):ii(r,i,a)}}}async function Ko(e,t){try{let{connection:n,hassUrl:r}=Jo.getState(),i=await fetch(`${r}/api${e}`,{method:`GET`,...t??{},headers:{Authorization:`Bearer `+n?.options.auth?.accessToken,"Content-type":`application/json;charset=UTF-8`,...t?.headers??{}}});return i.status===200?{status:`success`,data:await i.json()}:{status:`error`,data:i.statusText}}catch(t){return console.error(`API Error:`,t),{status:`error`,data:`API Request failed for endpoint "${e}", follow instructions here: https://shannonhochkins.github.io/ha-component-kit/?path=/docs/core-hooks-usehass-hass-callapi--docs.`}}}var qo=(e,t)=>{let{last_changed:n,last_updated:r,context:i,...a}=e,{last_changed:o,last_updated:s,context:c,...l}=t;return JSON.stringify(a)===JSON.stringify(l)},Jo=Un((e,t)=>({sensorNumericDeviceClasses:[],setSensorNumericDeviceClasses:t=>e({sensorNumericDeviceClasses:t}),locale:null,setLocale:t=>e({locale:t}),routes:[],setRoutes:t=>e(()=>({routes:t})),entities:{},devices:{},setDevices:t=>e(()=>({devices:t})),entitiesRegistryDisplay:{},setEntitiesRegistryDisplay:t=>e(()=>({entitiesRegistryDisplay:t})),areas:{},setAreas:t=>e(()=>({areas:t})),floors:{},services:{},setServices:t=>e(()=>({services:t})),setFloors:t=>e(()=>({floors:t})),setHassUrl:t=>e({hassUrl:t}),hassUrl:null,hash:``,locales:null,setLocales:t=>e({locales:t}),setHash:t=>e({hash:t}),setPortalRoot:t=>e({portalRoot:t}),windowContext:window,setWindowContext:t=>e({windowContext:t}),setEntities:t=>e(e=>{let n=!1,r={...e.entities};for(let[i,a]of Object.entries(t)){let t=e.entities[i];if(!t){r[i]=a,n=!0;continue}qo(t,a)||(r[i]=a,n=!0)}return n?{entities:r,lastUpdated:Date.now(),ready:!0}:e}),connectionStatus:`pending`,setConnectionStatus:t=>e({connectionStatus:t}),connection:null,setConnection:t=>e({connection:t}),cannotConnect:!1,setCannotConnect:t=>e({cannotConnect:t}),ready:!1,setReady:t=>e({ready:t}),auth:null,setAuth:t=>e({auth:t}),config:null,setConfig:t=>e({config:t}),user:null,setUser:t=>e({user:t}),users:[],setUsers:t=>e({users:t}),error:null,setError:t=>e({error:t}),globalComponentStyles:{},setGlobalComponentStyles:t=>e(()=>({globalComponentStyles:t})),disconnectCallbacks:[],onDisconnect:t=>e(e=>({disconnectCallbacks:[...e.disconnectCallbacks,t]})),triggerOnDisconnect:()=>e(e=>(e.disconnectCallbacks.forEach(e=>e()),{disconnectCallbacks:[]})),helpers:{logout(){let{reset:e}=F.getState(),{setError:n}=t();try{e(),Fn(),location&&location.reload()}catch(e){console.error(`Error:`,e),n(`Unable to log out!`)}},callService:(e=>{let{domain:n,service:r,serviceData:i,target:a,returnResponse:o}=e,{connection:s,ready:c}=t(),l=typeof a==`string`||(0,b.isArray)(a)?{entity_id:a}:a;if(!s||!c)return o?Promise.reject(Error(`callService: connection not established or not ready`)):void 0;try{let e=fn(s,(0,b.snakeCase)(n),(0,b.snakeCase)(r),i??{},l,o);return o?e:void 0}catch(e){return console.error(`Error calling service:`,e),o?Promise.reject(e):void 0}}),addRoute(e){let{routes:n,setRoutes:r}=t();if(!n.find(t=>t.hash===e.hash)){let t=typeof window<`u`?window.location.hash.replace(`#`,``):``,i=t!==``&&t===e.hash;r([...n,{...e,active:i}])}},getRoute(e){let{routes:n}=t();return n.find(t=>t.hash===e)||null},getAllEntities(){return t().entities},joinHassUrl(e){let{connection:n}=t();return n?new URL(e,n.options.auth?.data.hassUrl).toString():``},callApi:Ko,dateTime:{shouldUseAmPm:()=>{let{locale:e}=t();return!e||or(e)},getTimeZone(){let{locale:e,config:n}=t();return!n||!e?`UTC`:ar(e.time_zone,n.time_zone)}}},formatter:{stateValue:e=>{let{config:n,entitiesRegistryDisplay:r,locale:i,sensorNumericDeviceClasses:a}=t();return!n||!i?``:os(e,n,r,i,a,e.state)},attributeValue:(e,n)=>{let{config:r,entitiesRegistryDisplay:i,locale:a}=t();return!r||!a?``:as(e,a,r,i,n)},...P()}})),F=Un((e,t)=>({authenticated:!1,setAuthenticated:t=>e({authenticated:t}),subscriptions:{},addSubscription:(n,r)=>{if(!r)return;let i=t().subscriptions;if(i[n])try{i[n]()}catch{}e({subscriptions:{...i,[n]:r}})},removeSubscription:n=>{let r=t().subscriptions;if(!r[n])return;try{r[n]()}catch{}let i={...r};delete i[n],e({subscriptions:i})},unsubscribeAll:()=>{let n=t().subscriptions;for(let e of Object.keys(n))try{n[e]()}catch{}e({subscriptions:{}})},reset(){let{unsubscribeAll:e,setAuthenticated:n}=t(),{setAuth:r,setUser:i,setCannotConnect:a,setConfig:o,setConnection:s,setEntities:c,setError:l,setReady:u,setRoutes:d,setConnectionStatus:f}=Jo.getState();r(null),d([]),u(!1),s(null),c({}),o(null),l(null),a(!1),i(null),f(`pending`),n(!1),e()}})),I=Jo,Yo={};function Xo(e){Object.assign(Yo,e)}function Zo(e,t){let{search:n,replace:r,fallback:i}=t??{};return Yo[e]?typeof n==`string`&&typeof r==`string`?Yo[e].replace(`${n}`,r).trim():Yo[e]:i||e}var Qo=e=>e.sendMessagePromise({type:`config/entity_registry/list_for_display`}),$o=(e,t)=>e.subscribeEvents((0,b.debounce)(()=>Qo(e).then(e=>t.setState(e,!0)),500,{leading:!0,trailing:!0}),`entity_registry_updated`),es=(e,t)=>sn(`_entityRegistryDisplay`,Qo,$o,e,t),ts=new Set([`temperature`,`current_temperature`,`target_temperature`,`target_temp_temp`,`target_temp_high`,`target_temp_low`,`target_temp_step`,`min_temp`,`max_temp`]),ns={light:{brightness:e=>Math.round(e/255*100).toString()},media_player:{volume_level:e=>Math.round(e*100).toString(),media_duration:e=>cr(e.toString(),`s`)}},rs={climate:{humidity:`%`,current_humidity:`%`,target_humidity_low:`%`,target_humidity_high:`%`,target_humidity_step:`%`,min_humidity:`%`,max_humidity:`%`},cover:{current_position:`%`,current_tilt_position:`%`},fan:{percentage:`%`},humidifier:{humidity:`%`,current_humidity:`%`,min_humidity:`%`,max_humidity:`%`},light:{color_temp:`mired`,max_mireds:`mired`,min_mireds:`mired`,color_temp_kelvin:`K`,min_color_temp_kelvin:`K`,max_color_temp_kelvin:`K`,brightness:`%`},sun:{azimuth:`°`,elevation:`°`},vacuum:{battery_level:`%`},valve:{current_position:`%`},sensor:{battery_level:`%`},media_player:{volume_level:`%`}},is=(e,t,n)=>{let r=e.unit_system.length||``;switch(n){case`visibility`:return t.attributes.visibility_unit||r;case`precipitation`:return t.attributes.precipitation_unit||(r===`km`?`mm`:`in`);case`pressure`:return t.attributes.pressure_unit||(r===`km`?`hPa`:`inHg`);case`temperature`:case`templow`:return t.attributes.temperature_unit||e.unit_system.temperature;case`wind_speed`:return t.attributes.wind_speed_unit||`${r}/h`;case`humidity`:case`precipitation_probability`:return`%`;default:{let t=e.unit_system;return n in t?t[n]:``}}},as=(e,t,n,r,i,a)=>{let o=a===void 0?e.attributes[i]:a;if(o==null)return Zo(`unknown`);if(typeof o==`number`){let r=Co(e.entity_id),a=ns[r]?.[i],s=a?a(o):Oo(o),c=rs[r]?.[i];return r===`weather`?c=is(n,e,i):ts.has(i)&&(c=n.unit_system.temperature),c?`${s}${Ao(c,t)}${c}`:s}if(typeof o==`string`&&gr(o,!0)){if(fr(o)){let e=new Date(o);if(_r(e))return Wr(e,t,n)}let e=new Date(o);if(_r(e))return Lr(e,n,t)}return Array.isArray(o)&&o.some(e=>e instanceof Object)||!Array.isArray(o)&&o instanceof Object?JSON.stringify(o):Array.isArray(o)?o.map(a=>as(e,t,n,r,i,a)).join(`, `):Zo(o)},os=(e,t,n,r,i,a)=>{let o=n?.[e.entity_id];return ss(r,i,t,o,e.entity_id,e.attributes,a===void 0?e.state:a)},ss=(e,t,n,r,i,a,o)=>{if(o===`unknown`||o===`unavailable`)return Zo(o);let s=Co(i),c=s===`counter`||s===`number`||s===`input_number`;if(To(a,s===`sensor`?t:[])||c){let e=a.unit_of_measurement;if(a.device_class===`duration`&&a.unit_of_measurement&&sr[e]&&r?.display_precision===void 0)try{return cr(o,e)}catch{}if(a.device_class===`monetary`)try{return Oo(o,{style:`currency`,currency:a.unit_of_measurement,minimumFractionDigits:2,...wo({state:o,attributes:a},r)})}catch{}let t=Oo(o,wo({state:o,attributes:a},r)),n=a.unit_of_measurement;return n?`${t}${n}`:t}if([`date`,`input_datetime`,`time`].includes(s))try{let t=o.split(` `);if(t.length===2)return e?Ur(new Date(t.join(`T`)),n,e):new Date(t.join(`T`)).toLocaleString();if(t.length===1){if(o.includes(`-`))return e?Lr(new Date(`${o}T00:00`),n,e):new Date(`${o}T00:00`).toLocaleDateString();if(o.includes(`:`)){let t=new Date;return e?Rr(new Date(`${t.toISOString().split(`T`)[0]}T${o}`),n,e):new Date(`${t.toISOString().split(`T`)[0]}T${o}`).toLocaleTimeString()}}return o}catch{return o}if([`ai_task`,`button`,`conversation`,`event`,`image`,`input_button`,`notify`,`scene`,`stt`,`tag`,`tts`,`wake_word`,`datetime`].includes(s)||s===`sensor`&&a.device_class===`timestamp`)try{return e?Ur(new Date(o),n,e):new Date(o).toLocaleString()}catch{return o}if([`button`,`conversation`,`event`,`image`,`input_button`,`notify`,`scene`,`stt`,`tag`,`tts`,`wake_word`].includes(s)||s===`sensor`&&a.device_class===`timestamp`)try{return e?Ur(new Date(o),n,e):new Date(o).toLocaleString()}catch{return o}return Zo(o)},cs={exports:{}},ls={},us;function ds(){if(us)return ls;us=1;var e=typeof Symbol==`function`&&Symbol.for,t=e?Symbol.for(`react.element`):60103,n=e?Symbol.for(`react.portal`):60106,r=e?Symbol.for(`react.fragment`):60107,i=e?Symbol.for(`react.strict_mode`):60108,a=e?Symbol.for(`react.profiler`):60114,o=e?Symbol.for(`react.provider`):60109,s=e?Symbol.for(`react.context`):60110,c=e?Symbol.for(`react.async_mode`):60111,l=e?Symbol.for(`react.concurrent_mode`):60111,u=e?Symbol.for(`react.forward_ref`):60112,d=e?Symbol.for(`react.suspense`):60113,f=e?Symbol.for(`react.suspense_list`):60120,p=e?Symbol.for(`react.memo`):60115,m=e?Symbol.for(`react.lazy`):60116,h=e?Symbol.for(`react.block`):60121,g=e?Symbol.for(`react.fundamental`):60117,_=e?Symbol.for(`react.responder`):60118,v=e?Symbol.for(`react.scope`):60119;function y(e){if(typeof e==`object`&&e){var f=e.$$typeof;switch(f){case t:switch(e=e.type,e){case c:case l:case r:case a:case i:case d:return e;default:switch(e&&=e.$$typeof,e){case s:case u:case m:case p:case o:return e;default:return f}}case n:return f}}}function b(e){return y(e)===l}return ls.AsyncMode=c,ls.ConcurrentMode=l,ls.ContextConsumer=s,ls.ContextProvider=o,ls.Element=t,ls.ForwardRef=u,ls.Fragment=r,ls.Lazy=m,ls.Memo=p,ls.Portal=n,ls.Profiler=a,ls.StrictMode=i,ls.Suspense=d,ls.isAsyncMode=function(e){return b(e)||y(e)===c},ls.isConcurrentMode=b,ls.isContextConsumer=function(e){return y(e)===s},ls.isContextProvider=function(e){return y(e)===o},ls.isElement=function(e){return typeof e==`object`&&!!e&&e.$$typeof===t},ls.isForwardRef=function(e){return y(e)===u},ls.isFragment=function(e){return y(e)===r},ls.isLazy=function(e){return y(e)===m},ls.isMemo=function(e){return y(e)===p},ls.isPortal=function(e){return y(e)===n},ls.isProfiler=function(e){return y(e)===a},ls.isStrictMode=function(e){return y(e)===i},ls.isSuspense=function(e){return y(e)===d},ls.isValidElementType=function(e){return typeof e==`string`||typeof e==`function`||e===r||e===l||e===a||e===i||e===d||e===f||typeof e==`object`&&!!e&&(e.$$typeof===m||e.$$typeof===p||e.$$typeof===o||e.$$typeof===s||e.$$typeof===u||e.$$typeof===g||e.$$typeof===_||e.$$typeof===v||e.$$typeof===h)},ls.typeOf=y,ls}var fs;function ps(){return fs||(fs=1,cs.exports=ds()),cs.exports}var ms,hs;function gs(){if(hs)return ms;hs=1;var e=ps(),t={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},n={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},r={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},i={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},a={};a[e.ForwardRef]=r,a[e.Memo]=i;function o(n){return e.isMemo(n)?i:a[n.$$typeof]||t}var s=Object.defineProperty,c=Object.getOwnPropertyNames,l=Object.getOwnPropertySymbols,u=Object.getOwnPropertyDescriptor,d=Object.getPrototypeOf,f=Object.prototype;function p(e,t,r){if(typeof t!=`string`){if(f){var i=d(t);i&&i!==f&&p(e,i,r)}var a=c(t);l&&(a=a.concat(l(t)));for(var m=o(e),h=o(t),g=0;g<a.length;++g){var _=a[g];if(!n[_]&&!(r&&r[_])&&!(h&&h[_])&&!(m&&m[_])){var v=u(t,_);try{s(e,_,v)}catch{}}}}return e}return ms=p,ms}gs();var _s=(v.useInsertionEffect?v.useInsertionEffect:!1)||function(e){return e()},vs=v.createContext(typeof HTMLElement<`u`?lt({key:`css`}):null);vs.Provider;var ys=function(e){return(0,v.forwardRef)(function(t,n){return e(t,(0,v.useContext)(vs),n)})},bs=v.createContext({}),xs={}.hasOwnProperty,Ss=`__EMOTION_TYPE_PLEASE_DO_NOT_USE__`,Cs=function(e,t){var n={};for(var r in t)xs.call(t,r)&&(n[r]=t[r]);return n[Ss]=e,n},ws=function(e){var t=e.cache,n=e.serialized,r=e.isStringTag;return dt(t,n,r),_s(function(){return ft(t,n,r)}),null},Ts=ys(function(e,t,n){var r=e.css;typeof r==`string`&&t.registered[r]!==void 0&&(r=t.registered[r]);var i=e[Ss],a=[r],o=``;typeof e.className==`string`?o=ut(t.registered,a,e.className):e.className!=null&&(o=e.className+` `);var s=Tt(a,void 0,v.useContext(bs));o+=t.key+`-`+s.name;var c={};for(var l in e)xs.call(e,l)&&l!==`css`&&l!==Ss&&(c[l]=e[l]);return c.className=o,n&&(c.ref=n),v.createElement(v.Fragment,null,v.createElement(ws,{cache:t,serialized:s,isStringTag:typeof i==`string`}),v.createElement(i,c))}),Es=C.Fragment,Ds=function(e,t,n){return xs.call(t,`css`)?C.jsx(Ts,Cs(e,t),n):C.jsx(e,t,n)},Os=function(e,t,n){return xs.call(t,`css`)?C.jsxs(Ts,Cs(e,t),n):C.jsxs(e,t,n)},ks=e=>Symbol.iterator in e,As=e=>`entries`in e,js=(e,t)=>{let n=e instanceof Map?e:new Map(e.entries()),r=t instanceof Map?t:new Map(t.entries());if(n.size!==r.size)return!1;for(let[e,t]of n)if(!r.has(e)||!Object.is(t,r.get(e)))return!1;return!0},Ms=(e,t)=>{let n=e[Symbol.iterator](),r=t[Symbol.iterator](),i=n.next(),a=r.next();for(;!i.done&&!a.done;){if(!Object.is(i.value,a.value))return!1;i=n.next(),a=r.next()}return!!i.done&&!!a.done};function Ns(e,t){return Object.is(e,t)?!0:typeof e!=`object`||!e||typeof t!=`object`||!t||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)?!1:ks(e)&&ks(t)?As(e)&&As(t)?js(e,t):Ms(e,t):js({entries:()=>Object.entries(e)},{entries:()=>Object.entries(t)})}function Ps(e){let t=v.useRef(void 0);return n=>{let r=e(n);return Ns(t.current,r)?t.current:t.current=r}}var Fs=new Set;function Is({children:e,hassUrl:t,hassToken:n,portalRoot:r,windowContext:i,renderError:a=e=>e,handleResumeOptions:o}){let s=F(e=>e.addSubscription),c=F(e=>e.setAuthenticated),{hash:l,ready:u,error:d,cannotConnect:f,setError:p}=Jo(Ps(e=>({hash:e.hash,routes:e.routes,ready:e.ready,error:e.error,cannotConnect:e.cannotConnect,auth:e.auth,setError:e.setError})));(0,v.useEffect)(()=>{let{setPortalRoot:e}=Jo.getState();r&&e(r)},[r]),(0,v.useEffect)(()=>{let{setWindowContext:e}=Jo.getState();i&&e(i)},[i]);let m=(0,v.useCallback)(async()=>{let{setError:e,setUser:r,setCannotConnect:i,setAuth:a,setConnection:l,setEntities:u,setConfig:d,setConnectionStatus:f,setAreas:p,setDevices:m,setFloors:h,setEntitiesRegistryDisplay:g,setServices:_,setUsers:v,setLocale:y,setSensorNumericDeviceClasses:b}=Jo.getState(),x=await Fo(t,n);if(x.type===`error`)c(!1),e(x.error);else if(x.type===`failed`)c(!1),i(!0);else if(x.type===`success`){let{connection:e,auth:t}=x;a(t),l(e),s(`entities`,jn(e,e=>{u(e)})),s(`entity_registry_display`,es(e,e=>{let t={};for(let n of e.entities)t[n.ei]={entity_id:n.ei,device_id:n.di,area_id:n.ai,labels:n.lb,translation_key:n.tk,platform:n.pl,entity_category:n.ec===void 0?void 0:e.entity_categories[n.ec],has_entity_name:n.hn,name:n.en,icon:n.ic,hidden:n.hb,display_precision:n.dp};g(t)})),s(`areas`,Ro(e,e=>{let t={};for(let n of e)t[n.area_id]=n;p(t)})),s(`devices`,Vs(e,e=>{let t={};for(let n of e)t[n.id]=n;m(t)})),s(`floors`,Vo(e,e=>{let t={};for(let n of e)t[n.floor_id]=n;h(t)})),s(`config`,_n(e,e=>{d(e)})),s(`current_user`,Go(e,e=>{r(e)})),s(`services`,wn(e,e=>{_(e)})),s(`users`,Uo(e,e=>{v(e)})),s(`language`,await $n(e,`language`,e=>{if(e.value){let t=nr(e.value);y({...e.value,language:t})}else y(e.value)})),e.sendMessagePromise({type:`sensor/numeric_device_classes`}).then(e=>{b(e.numeric_device_classes)});let{onStatusChange:n,...i}=o||{},c=jo(e,{suspendWhenHidden:!0,hiddenDelayMs:3e5,debug:!1,onStatusChange:e=>{f(e),n?.(e)},...i});s(`resume`,c)}},[t,n,o,s,c]);(0,v.useEffect)(()=>{let{setHassUrl:e}=Jo.getState();e(t)},[t]),(0,v.useEffect)(()=>{let{setHash:e}=Jo.getState();location.hash!==``&&location.hash.replace(`#`,``)!==l&&e(location.hash)},[l]),(0,v.useEffect)(()=>(typeof window<`u`&&window.addEventListener(`hashchange`,Ls),()=>{typeof window<`u`&&window.removeEventListener(`hashchange`,Ls)}),[]),(0,v.useEffect)(()=>()=>F.getState().reset(),[]);let h=(0,v.useCallback)(async()=>{if(!Fs.has(t)){Fs.add(t);try{F.getState().authenticated&&Jo.getState().hassUrl!==t&&F.getState().reset(),c(!0),o?.onStatusChange?.(`pending`),await m()}catch(e){let t=Mo(e);p(`Unable to connect to Home Assistant, please check the URL: "${t}"`)}}},[m,p,o,t,c]);return(0,v.useEffect)(()=>{h()},[h]),f?a(Os(`p`,{children:[`Unable to connect to `,Ln(t)?.hassUrl,`, refresh the page and try again, or`,` `,Ds(`a`,{onClick:I.getState().helpers.logout,children:`Logout`}),`.`]})):d===null?e(u):a(d)}function Ls(){let{routes:e,setRoutes:t,setHash:n}=Jo.getState();t(e.map(e=>e.hash===location.hash.replace(`#`,``)?{...e,active:!0}:{...e,active:!1})),n(location.hash)}function Rs(){let e=I(e=>e.config);return(0,v.useMemo)(()=>e,[e])}var zs=e=>e.sendMessagePromise({type:`config/device_registry/list`}),Bs=(e,t)=>e.subscribeEvents((0,b.debounce)(()=>zs(e).then(e=>t.setState(e,!0)),500,{leading:!0,trailing:!0}),`device_registry_updated`),Vs=(e,t)=>sn(`_dr`,zs,Bs,e,t);function Hs({locale:e,children:t}){let n=Rs(),[r,i]=(0,v.useState)(!1),a=(0,v.useRef)(!1),o=(0,v.useRef)(null),s=Jo(e=>e.setError),c=Jo(e=>e.setLocales);return(0,v.useEffect)(()=>{if(!(e??n?.language))return;let t=Zn.find(({code:t})=>t===(e??n?.language));if(o.current!==t?.code&&(i(!1),a.current=!1,s(null)),!t)a.current=!1,s(`Locale "${e??n?.language}" not found, available options are "${Zn.map(({code:e})=>`${e}`).join(`, `)}"`);else{if(a.current)return;a.current=!0,o.current=t.code,t.fetch().then(e=>{a.current=!1,i(!0),Xo(e),c(e)}).catch(e=>{a.current=!1,i(!0),s(`Error retrieving translations from Home Assistant: ${e?.message??e}`)})}},[n,r,c,s,e]),r?t:null}var Us=wi`
  0% {stroke-width:0; opacity:0;}
  50% {stroke-width:5; opacity:1;}
  100% {stroke-width:0; opacity:0;}
`;function Ws({className:e}){return Ds(`div`,{className:e,children:Os(`svg`,{children:[Ds(`path`,{d:`m 12.5,20 15,0 0,0 -15,0 z`}),Ds(`path`,{d:`m 32.5,20 15,0 0,0 -15,0 z`}),Ds(`path`,{d:`m 52.5,20 15,0 0,0 -15,0 z`}),Ds(`path`,{d:`m 72.5,20 15,0 0,0 -15,0 z`})]})})}var Gs=Ni(Ws)`
  position: fixed;
  inset: 0;
  background-color: #1a1a1a;
  svg {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 6.25em;
    height: 3.125em;
    margin: -1.562em 0 0 -3.125em;
    path {
      fill: none;
      stroke: #f0c039;
      opacity: 0;
    }
    path:nth-of-type(1) {
      animation: ${Us} 1s ease-in-out 0s infinite alternate;
    }
    path:nth-of-type(2) {
      animation: ${Us} 1s ease-in-out 0.1s infinite alternate;
    }
    path:nth-of-type(3) {
      animation: ${Us} 1s ease-in-out 0.2s infinite alternate;
    }
    path:nth-of-type(4) {
      animation: ${Us} 1s ease-in-out 0.3s infinite alternate;
    }
  }
`,Ks=Ni.div`
  width: 100%;
  height: 100%;
`,qs=(0,v.memo)(function({children:e,hassUrl:t,hassToken:n,loading:r=Ds(Gs,{}),onReady:i,options:a={},wrapperProps:o}){let s=(0,v.useRef)(!1),c=(0,v.useMemo)(()=>{try{return new URL(t).origin}catch(e){return console.log(`Error:`,e),null}},[t]);return!c||c===`null`||c===null?Ds(Es,{children:`Provide the hassUrl prop with a valid url to your home assistant instance.`}):Ds(Is,{hassUrl:c,hassToken:n,...a,children:t=>Ds(Es,{children:t?Ds(Ks,{...o,children:Os(Hs,{locale:a.locale,children:[i&&!s.current&&(i(),s.current=!0,null),e]})}):Ds(Ks,{...o,children:r})})})}),Js=`-ms-`,Ys=`-moz-`,Xs=`-webkit-`,Zs=`comm`,Qs=`rule`,$s=`decl`,ec=`@import`,tc=`@namespace`,nc=`@keyframes`,rc=`@layer`,ic=Math.abs,ac=String.fromCharCode,oc=Object.assign;function sc(e,t){return dc(e,0)^45?(((t<<2^dc(e,0))<<2^dc(e,1))<<2^dc(e,2))<<2^dc(e,3):0}function cc(e){return e.trim()}function lc(e,t){return(e=t.exec(e))?e[0]:e}function L(e,t,n){return e.replace(t,n)}function uc(e,t,n){return e.indexOf(t,n)}function dc(e,t){return e.charCodeAt(t)|0}function fc(e,t,n){return e.slice(t,n)}function pc(e){return e.length}function mc(e){return e.length}function hc(e,t){return t.push(e),e}function gc(e,t){return e.map(t).join(``)}function _c(e,t){return e.filter(function(e){return!lc(e,t)})}var vc=1,yc=1,bc=0,xc=0,Sc=0,Cc=``;function wc(e,t,n,r,i,a,o,s){return{value:e,root:t,parent:n,type:r,props:i,children:a,line:vc,column:yc,length:o,return:``,siblings:s}}function Tc(e,t){return oc(wc(``,null,null,``,null,null,0,e.siblings),e,{length:-e.length},t)}function Ec(e){for(;e.root;)e=Tc(e.root,{children:[e]});hc(e,e.siblings)}function Dc(){return Sc}function Oc(){return Sc=xc>0?dc(Cc,--xc):0,yc--,Sc===10&&(yc=1,vc--),Sc}function kc(){return Sc=xc<bc?dc(Cc,xc++):0,yc++,Sc===10&&(yc=1,vc++),Sc}function Ac(){return dc(Cc,xc)}function jc(){return xc}function Mc(e,t){return fc(Cc,e,t)}function Nc(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function Pc(e){return vc=yc=1,bc=pc(Cc=e),xc=0,[]}function Fc(e){return Cc=``,e}function Ic(e){return cc(Mc(xc-1,zc(e===91?e+2:e===40?e+1:e)))}function Lc(e){for(;(Sc=Ac())&&Sc<33;)kc();return Nc(e)>2||Nc(Sc)>3?``:` `}function Rc(e,t){for(;--t&&kc()&&!(Sc<48||Sc>102||Sc>57&&Sc<65||Sc>70&&Sc<97););return Mc(e,jc()+(t<6&&Ac()==32&&kc()==32))}function zc(e){for(;kc();)switch(Sc){case e:return xc;case 34:case 39:e!==34&&e!==39&&zc(Sc);break;case 40:e===41&&zc(e);break;case 92:kc()}return xc}function Bc(e,t){for(;kc()&&e+Sc!==57&&(e+Sc!==84||Ac()!==47););return`/*`+Mc(t,xc-1)+`*`+ac(e===47?e:kc())}function Vc(e){for(;!Nc(Ac());)kc();return Mc(e,xc)}function Hc(e){return Fc(Uc(``,null,null,null,[``],e=Pc(e),0,[0],e))}function Uc(e,t,n,r,i,a,o,s,c){for(var l=0,u=0,d=o,f=0,p=0,m=0,h=1,g=1,_=1,v=0,y=``,b=i,x=a,S=r,C=y;g;)switch(m=v,v=kc()){case 40:if(m!=108&&dc(C,d-1)==58){uc(C+=L(Ic(v),`&`,`&\f`),`&\f`,ic(l?s[l-1]:0))!=-1&&(_=-1);break}case 34:case 39:case 91:C+=Ic(v);break;case 9:case 10:case 13:case 32:C+=Lc(m);break;case 92:C+=Rc(jc()-1,7);continue;case 47:switch(Ac()){case 42:case 47:hc(Gc(Bc(kc(),jc()),t,n,c),c),(Nc(m||1)==5||Nc(Ac()||1)==5)&&pc(C)&&fc(C,-1,void 0)!==` `&&(C+=` `);break;default:C+=`/`}break;case 123*h:s[l++]=pc(C)*_;case 125*h:case 59:case 0:switch(v){case 0:case 125:g=0;case 59+u:_==-1&&(C=L(C,/\f/g,``)),p>0&&(pc(C)-d||h===0&&m===47)&&hc(p>32?Kc(C+`;`,r,n,d-1,c):Kc(L(C,` `,``)+`;`,r,n,d-2,c),c);break;case 59:C+=`;`;default:if(hc(S=Wc(C,t,n,l,u,i,s,y,b=[],x=[],d,a),a),v===123){if(u===0)Uc(C,t,S,S,b,a,d,s,x);else{switch(f){case 99:if(dc(C,3)===110)break;case 108:if(dc(C,2)===97)break;default:u=0;case 100:case 109:case 115:}u?Uc(e,S,S,r&&hc(Wc(e,S,S,0,0,i,s,y,i,b=[],d,x),x),i,x,d,s,r?b:x):Uc(C,S,S,S,[``],x,0,s,x)}}}l=u=p=0,h=_=1,y=C=``,d=o;break;case 58:d=1+pc(C),p=m;default:if(h<1){if(v==123)--h;else if(v==125&&h++==0&&Oc()==125)continue}switch(C+=ac(v),v*h){case 38:_=u>0?1:(C+=`\f`,-1);break;case 44:s[l++]=(pc(C)-1)*_,_=1;break;case 64:Ac()===45&&(C+=Ic(kc())),f=Ac(),u=d=pc(y=C+=Vc(jc())),v++;break;case 45:m===45&&pc(C)==2&&(h=0)}}return a}function Wc(e,t,n,r,i,a,o,s,c,l,u,d){for(var f=i-1,p=i===0?a:[``],m=mc(p),h=0,g=0,_=0;h<r;++h)for(var v=0,y=fc(e,f+1,f=ic(g=o[h])),b=e;v<m;++v)(b=cc(g>0?p[v]+` `+y:L(y,/&\f/g,p[v])))&&(c[_++]=b);return wc(e,t,n,i===0?Qs:s,c,l,u,d)}function Gc(e,t,n,r){return wc(e,t,n,Zs,ac(Dc()),fc(e,2,-2),0,r)}function Kc(e,t,n,r,i){return wc(e,t,n,$s,fc(e,0,r),fc(e,r+1,-1),r,i)}function qc(e,t,n){switch(sc(e,t)){case 5103:return Xs+`print-`+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return Xs+e+e;case 4855:return Xs+e.replace(`add`,`source-over`).replace(`substract`,`source-out`).replace(`intersect`,`source-in`).replace(`exclude`,`xor`)+e;case 4789:return Ys+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return Xs+e+Ys+e+Js+e+e;case 5936:switch(dc(e,t+11)){case 114:return Xs+e+Js+L(e,/[svh]\w+-[tblr]{2}/,`tb`)+e;case 108:return Xs+e+Js+L(e,/[svh]\w+-[tblr]{2}/,`tb-rl`)+e;case 45:return Xs+e+Js+L(e,/[svh]\w+-[tblr]{2}/,`lr`)+e}case 6828:case 4268:case 2903:return Xs+e+Js+e+e;case 6165:return Xs+e+Js+`flex-`+e+e;case 5187:return Xs+e+L(e,/(\w+).+(:[^]+)/,Xs+`box-$1$2`+Js+`flex-$1$2`)+e;case 5443:return Xs+e+Js+`flex-item-`+L(e,/flex-|-self/g,``)+(lc(e,/flex-|baseline/)?``:Js+`grid-row-`+L(e,/flex-|-self/g,``))+e;case 4675:return Xs+e+Js+`flex-line-pack`+L(e,/align-content|flex-|-self/g,``)+e;case 5548:return Xs+e+Js+L(e,`shrink`,`negative`)+e;case 5292:return Xs+e+Js+L(e,`basis`,`preferred-size`)+e;case 6060:return Xs+`box-`+L(e,`-grow`,``)+Xs+e+Js+L(e,`grow`,`positive`)+e;case 4554:return Xs+L(e,/([^-])(transform)/g,`$1`+Xs+`$2`)+e;case 6187:return L(L(L(e,/(zoom-|grab)/,Xs+`$1`),/(image-set)/,Xs+`$1`),e,``)+e;case 5495:case 3959:return L(e,/(image-set\([^]*)/,Xs+"$1$`$1");case 4968:return L(L(e,/(.+:)(flex-)?(.*)/,Xs+`box-pack:$3`+Js+`flex-pack:$3`),/space-between/,`justify`)+Xs+e+e;case 4200:if(!lc(e,/flex-|baseline/))return Js+`grid-column-align`+fc(e,t)+e;break;case 2592:case 3360:return Js+L(e,`template-`,``)+e;case 4384:case 3616:return n&&n.some(function(e,n){return t=n,lc(e.props,/grid-\w+-end/)})?~uc(e+(n=n[t].value),`span`,0)?e:Js+L(e,`-start`,``)+e+Js+`grid-row-span:`+(~uc(n,`span`,0)?lc(n,/\d+/):+lc(n,/\d+/)-lc(e,/\d+/))+`;`:Js+L(e,`-start`,``)+e;case 4896:case 4128:return n&&n.some(function(e){return lc(e.props,/grid-\w+-start/)})?e:Js+L(L(e,`-end`,`-span`),`span `,``)+e;case 4095:case 3583:case 4068:case 2532:return L(e,/(.+)-inline(.+)/,Xs+`$1$2`)+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(pc(e)-1-t>6)switch(dc(e,t+1)){case 109:if(dc(e,t+4)!==45)break;case 102:return L(e,/(.+:)(.+)-([^]+)/,`$1`+Xs+`$2-$3$1`+Ys+(dc(e,t+3)==108?`$3`:`$2-$3`))+e;case 115:return~uc(e,`stretch`,0)?qc(L(e,`stretch`,`fill-available`),t,n)+e:e}break;case 5152:case 5920:return L(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(t,n,r,i,a,o,s){return Js+n+`:`+r+s+(i?Js+n+`-span:`+(a?o:+o-r)+s:``)+e});case 4949:if(dc(e,t+6)===121)return L(e,`:`,`:`+Xs)+e;break;case 6444:switch(dc(e,dc(e,14)===45?18:11)){case 120:return L(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,`$1`+Xs+(dc(e,14)===45?`inline-`:``)+`box$3$1`+Xs+`$2$3$1`+Js+`$2box$3`)+e;case 100:return L(e,`:`,`:`+Js)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return L(e,`scroll-`,`scroll-snap-`)+e}return e}function Jc(e,t){for(var n=``,r=0;r<e.length;r++)n+=t(e[r],r,e,t)||``;return n}function Yc(e,t,n,r){switch(e.type){case rc:if(e.children.length)break;case ec:case tc:case $s:return e.return=e.return||e.value;case Zs:return``;case nc:return e.return=e.value+`{`+Jc(e.children,r)+`}`;case Qs:if(!pc(e.value=e.props.join(`,`)))return``}return pc(n=Jc(e.children,r))?e.return=e.value+`{`+n+`}`:``}function Xc(e){var t=mc(e);return function(n,r,i,a){for(var o=``,s=0;s<t;s++)o+=e[s](n,r,i,a)||``;return o}}function Zc(e){return function(t){t.root||(t=t.return)&&e(t)}}function Qc(e,t,n,r){if(e.length>-1&&!e.return)switch(e.type){case $s:e.return=qc(e.value,e.length,n);return;case nc:return Jc([Tc(e,{value:L(e.value,`@`,`@`+Xs)})],r);case Qs:if(e.length)return gc(n=e.props,function(t){switch(lc(t,r=/(::plac\w+|:read-\w+)/)){case`:read-only`:case`:read-write`:Ec(Tc(e,{props:[L(t,/:(read-\w+)/,`:`+Ys+`$1`)]})),Ec(Tc(e,{props:[t]})),oc(e,{props:_c(n,r)});break;case`::placeholder`:Ec(Tc(e,{props:[L(t,/:(plac\w+)/,`:`+Xs+`input-$1`)]})),Ec(Tc(e,{props:[L(t,/:(plac\w+)/,`:`+Ys+`$1`)]})),Ec(Tc(e,{props:[L(t,/:(plac\w+)/,Js+`input-$1`)]})),Ec(Tc(e,{props:[t]})),oc(e,{props:_c(n,r)})}return``})}}var $c=typeof process<`u`&&({}.REACT_APP_SC_ATTR||{}.SC_ATTR)||`data-styled`,el=`active`,tl=`data-styled-version`,nl=`6.5.3`,rl=`/*!sc*/
`,il=typeof window<`u`&&typeof document<`u`;function al(e){if(typeof process<`u`){let t={}[e];if(t!==void 0&&t!==``)return t!==`false`}}var ol=!!(typeof SC_DISABLE_SPEEDY==`boolean`?SC_DISABLE_SPEEDY:al(`REACT_APP_SC_DISABLE_SPEEDY`)??al(`SC_DISABLE_SPEEDY`)??(typeof process<`u`&&!1)),sl=`sc-keyframes-`,cl={};function ll(e,...t){return Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length>0?` Args: ${t.join(`, `)}`:``}`)}var ul=new Map,dl=new Map,fl=1,pl=e=>{if(ul.has(e))return ul.get(e);for(;dl.has(fl);)fl++;let t=fl++;return ul.set(e,t),dl.set(t,e),t},ml=e=>dl.get(e),hl=(e,t)=>{fl=t+1,ul.set(e,t),dl.set(t,e)},gl=Object.freeze([]),_l=Object.freeze({});function vl(e,t,n=_l){return e.theme!==n.theme&&e.theme||t||n.theme}var yl=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,bl=/(^-|-$)/g;function xl(e){return e.replace(yl,`-`).replace(bl,``)}var Sl=/(a)(d)/gi,Cl=e=>String.fromCharCode(e+(e>25?39:97));function wl(e){let t,n=``;for(t=Math.abs(e);t>52;t=t/52|0)n=Cl(t%52)+n;return(Cl(t%52)+n).replace(Sl,`$1-$2`)}var Tl=5381,El=(e,t)=>{let n=t.length;for(;n;)e=33*e^t.charCodeAt(--n);return e},Dl=e=>El(Tl,e);function Ol(e){return wl(Dl(e)>>>0)}function kl(e){return e.displayName||e.name||`Component`}function Al(e){return typeof e==`string`&&!0}function jl(e){return Al(e)?`styled.${e}`:`Styled(${kl(e)})`}var Ml=Symbol.for(`react.memo`),Nl=Symbol.for(`react.forward_ref`),Pl={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},Fl={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},Il={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},Ll={[Nl]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[Ml]:Il};function Rl(e){return(`type`in(t=e)&&t.type.$$typeof)===Ml?Il:`$$typeof`in e?Ll[e.$$typeof]:Pl;var t}var zl=Object.defineProperty,Bl=Object.getOwnPropertyNames,Vl=Object.getOwnPropertySymbols,Hl=Object.getOwnPropertyDescriptor,Ul=Object.getPrototypeOf,Wl=Object.prototype;function Gl(e,t,n){if(typeof t!=`string`){let r=Ul(t);r&&r!==Wl&&Gl(e,r,n);let i=Bl(t).concat(Vl(t)),a=Rl(e),o=Rl(t);for(let r=0;r<i.length;++r){let s=i[r];if(!(s in Fl||n&&n[s]||o&&s in o||a&&s in a)){let n=Hl(t,s);try{zl(e,s,n)}catch{}}}}return e}function Kl(e){return typeof e==`function`}var ql=Symbol.for(`react.forward_ref`);function Jl(e){return e!=null&&(typeof e==`object`||typeof e==`function`)&&e.$$typeof===ql&&`styledComponentId`in e}function Yl(e,t){return e&&t?e+` `+t:e||t||``}function Xl(e,t){return e.join(t||``)}function Zl(e){return typeof e==`object`&&!!e&&e.constructor.name===Object.name&&!(`props`in e&&e.$$typeof)}function Ql(e,t,n=!1){if(!n&&!Zl(e)&&!Array.isArray(e))return t;if(Array.isArray(t))for(let n=0;n<t.length;n++)e[n]=Ql(e[n],t[n]);else if(Zl(t))for(let n in t)e[n]=Ql(e[n],t[n]);return e}function $l(e,t){Object.defineProperty(e,"toString",{value:t})}var eu=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let t=this._cIndex;if(e>this._cGroup)for(let n=this._cGroup;n<e;n++)t+=this.groupSizes[n];else for(let n=this._cGroup-1;n>=e;n--)t-=this.groupSizes[n];return this._cGroup=e,this._cIndex=t,t}insertRules(e,t){if(e>=this.groupSizes.length){let t=this.groupSizes,n=t.length,r=n;for(;e>=r;)if(r<<=1,r<0)throw ll(16,`${e}`);this.groupSizes=new Uint32Array(r),this.groupSizes.set(t),this.length=r;for(let e=n;e<r;e++)this.groupSizes[e]=0}let n=this.indexOfGroup(e+1),r=0;for(let i=0,a=t.length;i<a;i++)this.tag.insertRule(n,t[i])&&(this.groupSizes[e]++,n++,r++);r>0&&this._cGroup>e&&(this._cIndex+=r)}clearGroup(e){if(e<this.length){let t=this.groupSizes[e],n=this.indexOfGroup(e),r=n+t;this.groupSizes[e]=0;for(let e=n;e<r;e++)this.tag.deleteRule(n);t>0&&this._cGroup>e&&(this._cIndex-=t)}}getGroup(e){let t=``;if(e>=this.length||this.groupSizes[e]===0)return t;let n=this.groupSizes[e],r=this.indexOfGroup(e),i=r+n;for(let e=r;e<i;e++)t+=this.tag.getRule(e)+rl;return t}},tu=`style[${$c}][${tl}="${nl}"]`,nu=RegExp(`^${$c}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),ru=e=>typeof ShadowRoot<`u`&&e instanceof ShadowRoot||`host`in e&&e.nodeType===11,iu=e=>{if(!e)return document;if(ru(e))return e;if(`getRootNode`in e){let t=e.getRootNode();if(ru(t))return t}return document},au=(e,t,n)=>{let r=n.split(`,`),i;for(let n=0,a=r.length;n<a;n++)(i=r[n])&&e.registerName(t,i)},R=(e,t)=>{let n=(t.textContent??``).split(rl),r=[];for(let t=0,i=n.length;t<i;t++){let i=n[t].trim();if(!i)continue;let a=i.match(nu);if(a){let t=0|parseInt(a[1],10),n=a[2];t!==0&&(hl(n,t),au(e,n,a[3]),e.getTag().insertRules(t,r)),r.length=0}else r.push(i)}},ou=e=>{let t=iu(e.options.target).querySelectorAll(tu);for(let n=0,r=t.length;n<r;n++){let r=t[n];r&&r.getAttribute($c)!==el&&(R(e,r),r.parentNode&&r.parentNode.removeChild(r))}},su=!1;function cu(){if(!1!==su)return su;if(typeof document<`u`){let e=document.head.querySelector(`meta[property="csp-nonce"]`);if(e)return su=e.nonce||e.getAttribute(`content`)||void 0;let t=document.head.querySelector(`meta[name="sc-nonce"]`);if(t)return su=t.getAttribute(`content`)||void 0}return su=typeof __webpack_nonce__<`u`?__webpack_nonce__:void 0}var lu=(e,t)=>{let n=document.head,r=e||n,i=document.createElement(`style`),a=(e=>{let t=Array.from(e.querySelectorAll(`style[${$c}]`));return t[t.length-1]})(r),o=a===void 0?null:a.nextSibling;i.setAttribute($c,el),i.setAttribute(tl,nl);let s=t||cu();return s&&i.setAttribute(`nonce`,s),r.insertBefore(i,o),i},uu=class{constructor(e,t){this.element=lu(e,t),this.element.appendChild(document.createTextNode(``)),this.sheet=(e=>{if(e.sheet)return e.sheet;let t=e.getRootNode().styleSheets??document.styleSheets;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(r.ownerNode===e)return r}throw ll(17)})(this.element),this.length=0}insertRule(e,t){try{return this.sheet.insertRule(t,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){let t=this.sheet.cssRules[e];return t&&t.cssText?t.cssText:``}},du=class{constructor(e,t){this.element=lu(e,t),this.nodes=this.element.childNodes,this.length=0}insertRule(e,t){if(e<=this.length&&e>=0){let n=document.createTextNode(t);return this.element.insertBefore(n,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:``}},fu=il,pu={isServer:!il,useCSSOMInjection:!ol},mu=class e{static registerId(e){return pl(e)}constructor(e=_l,t={},n){this.options=Object.assign(Object.assign({},pu),e),this.gs=t,this.keyframeIds=new Set,this.names=new Map(n),this.server=!!e.isServer,!this.server&&il&&fu&&(fu=!1,ou(this)),$l(this,()=>(e=>{let t=e.getTag(),{length:n}=t,r=``;for(let i=0;i<n;i++){let n=ml(i);if(n===void 0)continue;let a=e.names.get(n);if(a===void 0||!a.size)continue;let o=t.getGroup(i);if(o.length===0)continue;let s=$c+`.g`+i+`[id="`+n+`"]`,c=``;for(let e of a)e.length>0&&(c+=e+`,`);r+=o+s+`{content:"`+c+`"}/*!sc*/
`}return r})(this))}rehydrate(){!this.server&&il&&ou(this)}reconstructWithOptions(t,n=!0){let r=new e(Object.assign(Object.assign({},this.options),t),this.gs,n&&this.names||void 0);return r.keyframeIds=new Set(this.keyframeIds),!this.server&&il&&t.target!==this.options.target&&iu(this.options.target)!==iu(t.target)&&ou(r),r}allocateGSInstance(e){return this.gs[e]=(this.gs[e]||0)+1}getTag(){return this.tag||=(e=(({useCSSOMInjection:e,target:t,nonce:n})=>e?new uu(t,n):new du(t,n))(this.options),new eu(e));var e}hasNameForId(e,t){var n;return(n=this.names.get(e)?.has(t))!=null&&n}registerName(e,t){pl(e),e.startsWith(sl)&&this.keyframeIds.add(e);let n=this.names.get(e);n?n.add(t):this.names.set(e,new Set([t]))}insertRules(e,t,n){this.registerName(e,t),this.getTag().insertRules(pl(e),n)}clearNames(e){this.names.has(e)&&this.names.get(e).clear()}clearRules(e){this.getTag().clearGroup(pl(e)),this.clearNames(e)}clearTag(){this.tag=void 0}},hu=new WeakSet,gu={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function _u(e,t){return t==null||typeof t==`boolean`||t===``?``:typeof t!=`number`||t===0||e in gu||e.startsWith(`--`)?String(t).trim():t+`px`}var vu=47;function yu(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let t=``;for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);t+=r>=65&&r<=90?`-`+String.fromCharCode(r+32):e[n]}return t.startsWith(`ms-`)?`-`+t:t}var bu=Symbol.for(`sc-keyframes`);function xu(e){return typeof e==`object`&&!!e&&bu in e}function Su(e){return Kl(e)&&!(e.prototype&&e.prototype.isReactComponent)}var Cu=e=>e==null||!1===e||e===``,wu=Symbol.for(`react.client.reference`);function Tu(e){return e.$$typeof===wu}function Eu(e,t){for(let n in e){let r=e[n];e.hasOwnProperty(n)&&!Cu(r)&&(Array.isArray(r)&&hu.has(r)||Kl(r)?t.push(yu(n)+`:`,r,`;`):Zl(r)?(t.push(n+` {`),Eu(r,t),t.push(`}`)):t.push(yu(n)+`: `+_u(n,r)+`;`))}}function Du(e,t,n,r,i=[]){if(Cu(e))return i;let a=typeof e;if(a===`string`)return i.push(e),i;if(a===`function`)return Tu(e)?i:Su(e)&&t?Du(e(t),t,n,r,i):(i.push(e),i);if(Array.isArray(e)){for(let a=0;a<e.length;a++)Du(e[a],t,n,r,i);return i}return Jl(e)?(i.push(`.${e.styledComponentId}`),i):xu(e)?(n?(e.inject(n,r),i.push(e.getName(r))):i.push(e),i):Tu(e)?i:Zl(e)&&e.toString===Object.prototype.toString?(Eu(e,i),i):(i.push(e.toString()),i)}var Ou=Dl(nl),ku=class{constructor(e,t,n){this.rules=e,this.componentId=t,this.baseHash=El(Ou,t),this.baseStyle=n,mu.registerId(t)}generateAndInjectStyles(e,t,n){let r=this.baseStyle?this.baseStyle.generateAndInjectStyles(e,t,n):``;{let i=``;for(let r=0;r<this.rules.length;r++){let a=this.rules[r];if(typeof a==`string`)i+=a;else if(a){if(Su(a)){let r=a(e);typeof r==`string`?i+=r:r!=null&&!1!==r&&(i+=Xl(Du(r,e,t,n)))}else i+=Xl(Du(a,e,t,n))}}if(i){this.dynamicNameCache||=new Map;let e=n.hash?n.hash+i:i,a=this.dynamicNameCache.get(e);if(!a){if(a=wl(El(El(this.baseHash,n.hash),i)>>>0),this.dynamicNameCache.size>=200){let e=this.dynamicNameCache.keys().next().value;e!==void 0&&this.dynamicNameCache.delete(e)}this.dynamicNameCache.set(e,a)}if(!t.hasNameForId(this.componentId,a)){let e=n(i,`.`+a,void 0,this.componentId);t.insertRules(this.componentId,a,e)}r=Yl(r,a)}}return r}},Au=/&/g;function ju(e,t){let n=0;for(;--t>=0&&e.charCodeAt(t)===92;)n++;return!(1&~n)}function Mu(e){let t=e.length,n=``,r=0,i=0,a=0,o=!1,s=!1;for(let c=0;c<t;c++){let l=e.charCodeAt(c);if(a!==0||o||l!==vu||e.charCodeAt(c+1)!==42){if(o)l===42&&e.charCodeAt(c+1)===vu&&(o=!1,c++);else if(l!==34&&l!==39||ju(e,c)){if(a===0){if(l===123)i++;else if(l===125){if(i--,i<0){s=!0;let n=c+1;for(;n<t;){let t=e.charCodeAt(n);if(t===59||t===10)break;n++}n<t&&e.charCodeAt(n)===59&&n++,i=0,c=n-1,r=n;continue}i===0&&(n+=e.substring(r,c+1),r=c+1)}else l===59&&i===0&&(n+=e.substring(r,c+1),r=c+1)}}else a===0?a=l:a===l&&(a=0)}else o=!0,c++}return s||i!==0||a!==0?(r<t&&i===0&&a===0&&(n+=e.substring(r)),n):e}function Nu(e,t){let n=t+` `,r=`,`+n;for(let i=0;i<e.length;i++){let a=e[i];if(a.type===`rule`){a.value=(n+a.value).replaceAll(`,`,r);let e=a.props,t=[];for(let r=0;r<e.length;r++)t[r]=n+e[r];a.props=t}Array.isArray(a.children)&&a.type!==`@keyframes`&&Nu(a.children,t)}return e}function Pu({options:e=_l,plugins:t=gl}=_l){let n,r,i,a=(e,t,i)=>i.startsWith(r)&&i.endsWith(r)&&i.replaceAll(r,``).length>0?`.${n}`:e,o=t.slice();o.push(e=>{e.type===`rule`&&e.value.includes(`&`)&&(i||=RegExp(`\\${r}\\b`,`g`),e.props[0]=e.props[0].replace(Au,r).replace(i,a))}),e.prefix&&o.push(Qc),o.push(Yc);let s=[],c=Xc(o.concat(Zc(e=>s.push(e)))),l=(t,a=``,o=``,l=`&`)=>{n=l,r=a,i=void 0;let u=function(e){let t=e.indexOf(`//`)!==-1,n=e.indexOf(`}`)!==-1;if(!t&&!n)return e;if(!t)return Mu(e);let r=e.length,i=``,a=0,o=0,s=0,c=0,l=0,u=!1;for(;o<r;){let t=e.charCodeAt(o);if(t!==34&&t!==39||ju(e,o)){if(s===0){if(t===vu&&o+1<r&&e.charCodeAt(o+1)===42){for(o+=2;o+1<r&&(e.charCodeAt(o)!==42||e.charCodeAt(o+1)!==vu);)o++;o+=2}else if(t!==40){if(t!==41){if(c>0)o++;else if(t===42&&o+1<r&&e.charCodeAt(o+1)===vu)i+=e.substring(a,o),o+=2,a=o,u=!0;else if(t===vu&&o+1<r&&e.charCodeAt(o+1)===vu){for(i+=e.substring(a,o);o<r&&e.charCodeAt(o)!==10;)o++;a=o,u=!0}else t===123?l++:t===125&&l--,o++}else c>0&&c--,o++}else c++,o++}else o++}else s===0?s=t:s===t&&(s=0),o++}return u?(a<r&&(i+=e.substring(a)),l===0?i:Mu(i)):l===0?e:Mu(e)}(t),d=Hc(o||a?o+` `+a+` { `+u+` }`:u);return e.namespace&&(d=Nu(d,e.namespace)),s=[],Jc(d,c),s},u=e,d=Tl;for(let e=0;e<t.length;e++)t[e].name||ll(15),d=El(d,t[e].name);return u!=null&&u.namespace&&(d=El(d,u.namespace)),u!=null&&u.prefix&&(d=El(d,`p`)),l.hash=d===Tl?``:d.toString(),l}var Fu=new mu,Iu=Pu(),Lu=v.createContext({shouldForwardProp:void 0,styleSheet:Fu,stylis:Iu,stylisPlugins:void 0});Lu.Consumer;function Ru(){return v.useContext(Lu)}function zu(e){let t=Ru(),{styleSheet:n}=t,r=v.useMemo(()=>{let t=n;return e.sheet?t=e.sheet:e.target?t=t.reconstructWithOptions(e.nonce===void 0?{target:e.target}:{target:e.target,nonce:e.nonce},!1):e.nonce!==void 0&&(t=t.reconstructWithOptions({nonce:e.nonce})),e.disableCSSOMInjection&&(t=t.reconstructWithOptions({useCSSOMInjection:!1})),t},[e.disableCSSOMInjection,e.nonce,e.sheet,e.target,n]),i=v.useMemo(()=>e.stylisPlugins===void 0&&e.namespace===void 0&&e.enableVendorPrefixes===void 0?t.stylis:Pu({options:{namespace:e.namespace,prefix:e.enableVendorPrefixes},plugins:e.stylisPlugins??t.stylisPlugins}),[e.enableVendorPrefixes,e.namespace,e.stylisPlugins,t.stylis,t.stylisPlugins]),a=`shouldForwardProp`in e?e.shouldForwardProp:t.shouldForwardProp,o=e.stylisPlugins??t.stylisPlugins,s=v.useMemo(()=>({shouldForwardProp:a,styleSheet:r,stylis:i,stylisPlugins:o}),[a,r,i,o]);return v.createElement(Lu.Provider,{value:s},e.children)}var Bu=v.createContext(void 0);Bu.Consumer;function z(){let e=v.useContext(Bu);if(!e)throw ll(18);return e}function Vu(e){let t=v.useContext(Bu),n=v.useMemo(()=>function(e,t){if(!e)throw ll(14);if(Kl(e))return e(t);if(Array.isArray(e)||typeof e!=`object`)throw ll(8);return t?Object.assign(Object.assign({},t),e):e}(e.theme,t),[e.theme,t]);return e.children?v.createElement(Bu.Provider,{value:n},e.children):null}var Hu=Object.prototype.hasOwnProperty,Uu={};function B(e,t){let n=typeof e==`string`?xl(e):`sc`;Uu[n]=(Uu[n]||0)+1;let r=n+`-`+Ol(nl+n+Uu[n]);return t?t+`-`+r:r}function Wu(e,t,n){let r=Jl(e),i=e,a=!Al(e),{attrs:o=gl,componentId:s=B(t.displayName,t.parentComponentId),displayName:c=jl(e)}=t,l=t.displayName&&t.componentId?xl(t.displayName)+`-`+t.componentId:t.componentId||s,u=r&&i.attrs?i.attrs.concat(o).filter(Boolean):o,{shouldForwardProp:d}=t;if(r&&i.shouldForwardProp){let e=i.shouldForwardProp;if(t.shouldForwardProp){let n=t.shouldForwardProp;d=(t,r)=>e(t,r)&&n(t,r)}else d=e}let f=new ku(n,l,r?i.componentStyle:void 0);function p(e,t){return function(e,t,n){let{attrs:r,componentStyle:i,defaultProps:a,foldedComponentIds:o,styledComponentId:s,target:c}=e,l=v.useContext(Bu),u=Ru(),d=e.shouldForwardProp||u.shouldForwardProp,f=vl(t,l,a)||_l,p,m;{let e=v.useRef(null),n=e.current;if(n!==null&&n[1]===f&&n[2]===u.styleSheet&&n[3]===u.stylis&&n[7]===i&&function(e,t,n){let r=e,i=t,a=0;for(let e in i)if(Hu.call(i,e)&&(a++,r[e]!==i[e]))return!1;return a===n}(n[0],t,n[4]))p=n[5],m=n[6];else{p=function(e,t,n){let r=Object.assign(Object.assign({},t),{className:void 0,theme:n}),i=e.length>1;for(let n=0;n<e.length;n++){let a=e[n],o=Kl(a)?a(i?Object.assign({},r):r):a;for(let e in o)e===`className`?r.className=Yl(r.className,o[e]):e===`style`?r.style=Object.assign(Object.assign({},r.style),o[e]):e in t&&t[e]===void 0||(r[e]=o[e])}return`className`in t&&typeof t.className==`string`&&(r.className=Yl(r.className,t.className)),r}(r,t,f),m=i.generateAndInjectStyles(p,u.styleSheet,u.stylis);let n=0;for(let e in t)Hu.call(t,e)&&n++;e.current=[t,f,u.styleSheet,u.stylis,n,p,m,i]}}let h=p.as||c,g=function(e,t,n,r){let i={};for(let a in e)e[a]===void 0||a[0]===`$`||a===`as`||a===`theme`&&e.theme===n||(a===`forwardedAs`?i.as=e.forwardedAs:r&&!r(a,t)||(i[a]=e[a]));return i}(p,h,f,d),_=Yl(o,s);return m&&(_+=` `+m),p.className&&(_+=` `+p.className),g[Al(h)&&h.includes(`-`)?`class`:`className`]=_,n&&(g.ref=n),(0,v.createElement)(h,g)}(m,e,t)}p.displayName=c;let m=v.forwardRef(p);return m.attrs=u,m.componentStyle=f,m.displayName=c,m.shouldForwardProp=d,m.foldedComponentIds=r?Yl(i.foldedComponentIds,i.styledComponentId):``,m.styledComponentId=l,m.target=r?i.target:e,Object.defineProperty(m,"defaultProps",{get(){return this._foldedDefaultProps},set(e){this._foldedDefaultProps=r?function(e,...t){for(let n of t)Ql(e,n,!0);return e}({},i.defaultProps,e):e}}),$l(m,()=>`.${m.styledComponentId}`),a&&Gl(m,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),m}var Gu=new Set(`a.abbr.address.area.article.aside.audio.b.bdi.bdo.blockquote.body.button.br.canvas.caption.cite.code.col.colgroup.data.datalist.dd.del.details.dfn.dialog.div.dl.dt.em.embed.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.header.hgroup.hr.html.i.iframe.img.input.ins.kbd.label.legend.li.main.map.mark.menu.meter.nav.object.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.slot.small.span.strong.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.u.ul.var.video.wbr.circle.clipPath.defs.ellipse.feBlend.feColorMatrix.feComponentTransfer.feComposite.feConvolveMatrix.feDiffuseLighting.feDisplacementMap.feDistantLight.feDropShadow.feFlood.feFuncA.feFuncB.feFuncG.feFuncR.feGaussianBlur.feImage.feMerge.feMergeNode.feMorphology.feOffset.fePointLight.feSpecularLighting.feSpotLight.feTile.feTurbulence.filter.foreignObject.g.image.line.linearGradient.marker.mask.path.pattern.polygon.polyline.radialGradient.rect.stop.svg.switch.symbol.text.textPath.tspan.use`.split(`.`));function Ku(e,t){let n=[e[0]];for(let r=0,i=t.length;r<i;r+=1)n.push(t[r],e[r+1]);return n}var qu=e=>(hu.add(e),e);function V(e,...t){if(Kl(e)||Zl(e))return qu(Du(Ku(gl,[e,...t])));let n=e;return t.length===0&&n.length===1&&typeof n[0]==`string`?Du(n):qu(Du(Ku(n,t)))}function Ju(e,t,n=_l){if(!t)throw ll(1,t);let r=(r,...i)=>e(t,n,V(r,...i));return r.attrs=r=>Ju(e,t,Object.assign(Object.assign({},n),{attrs:Array.prototype.concat(n.attrs,r).filter(Boolean)})),r.withConfig=r=>Ju(e,t,Object.assign(Object.assign({},n),r)),r}var Yu=e=>Ju(Wu,e),H=Yu;Gu.forEach(e=>{H[e]=Yu(e)});var Xu=class{constructor(e,t){this.instanceRules=new Map,this.rules=e,this.componentId=t,this.isStatic=function(e){for(let t=0;t<e.length;t+=1){let n=e[t];if(Kl(n)&&!Jl(n))return!1}return!0}(e),mu.registerId(this.componentId)}removeStyles(e,t){this.instanceRules.delete(e),this.rebuildGroup(t)}renderStyles(e,t,n,r){let i=this.componentId;if(this.isStatic){if(n.hasNameForId(i,i+e))this.instanceRules.has(e)||this.computeRules(e,t,n,r);else{let a=this.computeRules(e,t,n,r);n.insertRules(i,a.name,a.rules)}return}let a=this.instanceRules.get(e);if(this.computeRules(e,t,n,r),!n.server&&a){let t=a.rules,n=this.instanceRules.get(e).rules;if(t.length===n.length){let e=!0;for(let r=0;r<t.length;r++)if(t[r]!==n[r]){e=!1;break}if(e)return}}this.rebuildGroup(n)}computeRules(e,t,n,r){let i=Xl(Du(this.rules,t,n,r)),a={name:this.componentId+e,rules:r(i,``)};return this.instanceRules.set(e,a),a}rebuildGroup(e){let t=this.componentId;e.clearRules(t);for(let n of this.instanceRules.values())e.insertRules(t,n.name,n.rules)}};function Zu(e,...t){let n=V(e,...t),r=`sc-global-${Ol(JSON.stringify(n))}`,i=new Xu(n,r),a=e=>{let t=Ru(),n=v.useContext(Bu),a;{let e=v.useRef(null);e.current===null&&(e.current=t.styleSheet.allocateGSInstance(r)),a=e.current}t.styleSheet.server&&o(a,e,t.styleSheet,n,t.stylis);{let s=i.isStatic?[a,t.styleSheet,i]:[a,e,t.styleSheet,n,t.stylis,i],c=v.useRef(i);v.useLayoutEffect(()=>{t.styleSheet.server||(c.current!==i&&(t.styleSheet.clearRules(r),c.current=i),o(a,e,t.styleSheet,n,t.stylis))},s),v.useLayoutEffect(()=>()=>{t.styleSheet.server||i.removeStyles(a,t.styleSheet)},[a,t.styleSheet,i])}return t.styleSheet.server&&i.instanceRules.delete(a),null};function o(e,t,n,r,o){if(i.isStatic)i.renderStyles(e,cl,n,o);else{let s=Object.assign(Object.assign({},t),{theme:vl(t,r,a.defaultProps)});i.renderStyles(e,s,n,o)}}return v.memo(a)}var Qu,$u=class{constructor(e,t){this[Qu]=!0,this.inject=(e,t=Iu)=>{let n=this.getName(t);if(!e.hasNameForId(this.id,n)){let r=t(this.rules,n,`@keyframes`);e.insertRules(this.id,n,r)}},this.name=e,this.id=sl+e,this.rules=t,pl(this.id),$l(this,()=>{throw ll(12,String(this.name))})}getName(e=Iu){return e.hash?this.name+wl(e.hash>>>0):this.name}};function ed(e,...t){let n=Xl(V(e,...t));return new $u(Ol(n),n)}Qu=bu,`${$c}`,`${$c}`,`${$c}`;var U=e=>`calc(var(--u) * ${e})`,td={font:`var(--ha-font-family-body, Roboto, Noto, sans-serif)`,card:{border:`0.5px solid rgba(255, 255, 255, 0.05)`,on:`rgba(255, 255, 255, 0.018)`},bubble:{background:`rgba(255, 255, 255, 0.05)`,on:`rgba(255, 255, 255, 0.03)`,inset:`rgba(255, 255, 255, 0.035)`,header:`rgba(255, 255, 255, 0.1)`,icon:`rgba(255, 255, 255, 0.08)`,hover:`rgba(255, 255, 255, 0.09)`,pressed:`rgba(255, 255, 255, 0.14)`},text:{primary:`rgba(255, 255, 255, 0.92)`,secondary:`rgba(255, 255, 255, 0.62)`,muted:`rgba(255, 255, 255, 0.4)`},colors:{temperature:`#03a9f4`,humidity:`#00ff70`,alert:`#ff4d4d`,accent:`#4aa8e0`,warm:`#ffb43c`,calendar:`#03a9f4`,cover:`#b388ff`,success:`#5fce7e`},popup:{backdrop:`rgba(0, 0, 0, 0.62)`}},nd=Zu`
  .bwd-connect {
    width: 100%;
    height: 100%;
  }

  .bwd-root {
    font-family: ${({theme:e})=>e.font};
    color: ${({theme:e})=>e.text.primary};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    -webkit-tap-highlight-color: transparent;
    user-select: none;
    -webkit-user-select: none;
  }

  :where(.bwd-root) *,
  :where(.bwd-root) *::before,
  :where(.bwd-root) *::after {
    box-sizing: border-box;
  }

  :where(.bwd-root p) {
    margin: 0;
  }

  :where(.bwd-root img) {
    user-select: none;
    pointer-events: none;
  }

  :where(.bwd-root button) {
    font: inherit;
    color: inherit;
    background: none;
    border: none;
    padding: 0;
    margin: 0;
    cursor: pointer;
    text-align: inherit;
  }

  :where(.bwd-root input, .bwd-root select, .bwd-root textarea) {
    font: inherit;
    color: inherit;
    user-select: text;
    -webkit-user-select: text;
  }

  .bwd-root ::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }

  .bwd-root ::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.15);
    border-radius: 3px;
  }
`,rd={loading:`Connecting to Home Assistant…`,connection_lost:`No connection to Home Assistant`,connection_lost_hint:`Home Assistant may be restarting. The dashboard reconnects by itself as soon as it is back.`,connection_lost_since:`Gone for {time}`,not_loaded:`Better Wall Dashboard is not set up. Add the integration under Settings → Devices & services.`,temperature:`Temperature`,humidity:`Humidity`,open_openings:`Open windows and doors`,openings:`Windows and doors`,none_open:`Everything is closed`,open:`Open`,opening_tilted:`Tilted`,opening_ajar:`Ajar`,closed:`Closed`,travel_time:`Travel time to work`,travel_work_zone:`Work, as a zone`,travel_work_zone_hint:`Where the map’s route ends. Only the map: the minutes are the sensor’s. Empty: the sensor’s own destination.`,travel_work_address:`Or work’s address`,travel_work_address_hint:`Used when no zone is set. Stored in Home Assistant with the dashboard.`,quick_actions:`Quick actions`,on:`On`,off:`Off`,home:`Home`,away:`Away`,unavailable:`Unavailable`,unknown:`Unknown`,no_events:`No upcoming events`,all_day:`All day`,tomorrow:`Tomorrow`,happening_now:`Now`,event_day:`Day {index} of {count}`,calendar:`Calendar`,weather:`Weather`,forecast_daily:`Next days`,no_forecast:`This weather service provides no forecast.`,feels_like:`Feels like`,wind:`Wind`,rain:`Rain`,uv_index:`UV index`,pressure:`Pressure`,moon:`Moon`,moon_lit:`{percent} % lit`,moon_next_full:`Full moon {date}`,moon_new_moon:`New moon`,moon_waxing_crescent:`Waxing crescent`,moon_first_quarter:`First quarter`,moon_waxing_gibbous:`Waxing gibbous`,moon_full_moon:`Full moon`,moon_waning_gibbous:`Waning gibbous`,moon_last_quarter:`Last quarter`,moon_waning_crescent:`Waning crescent`,pressure_low:`Lowest in 3 days`,lightning_nearby:`Lightning nearby`,pin_title:`Enter PIN`,pin:`PIN for Home Assistant's sidebar`,pin_hint:`4 to 8 digits. Asked for before a long press on the clock opens Home Assistant's sidebar on the tablet. Empty: no PIN.`,pin_wrong:`Wrong PIN`,pin_locked:`Too many attempts. Try again in {seconds} s.`,pin_delete:`Delete`,pin_confirm:`Confirm`,lightning_within:`Within {range} {unit}`,thunderstorm:`Thunderstorm nearby`,lightning_none:`None`,lightning_count:`{count} strikes`,lightning_nearest:`Nearest strike`,lightning_direction:`Direction`,lightning_last:`Last strike`,pressure_high:`Highest in 3 days`,sunrise:`Sunrise`,sunset:`Sunset`,high_today:`Highest today`,low_today:`Lowest today`,today:`Today`,notifications:`Notifications`,no_notifications:`No new notifications`,dismiss:`Dismiss`,dismiss_all:`Dismiss all`,settings:`Settings`,system:`System`,guest_wifi:`Guest Wi-Fi`,guest_wifi_hint:`Scan with your phone camera to join.`,guest_wifi_missing:`No guest network is configured for this dashboard.`,network:`Network`,password:`Password`,signal:`Signal`,absence_mode:`Absence mode`,guest_mode:`Guest mode`,night_mode:`Night mode`,history:`History`,last_hours:`Last {hours} hours`,lowest:`Lowest`,highest:`Highest`,average:`Average`,route:`Route`,via:`via`,traffic_delay:`+{minutes} min traffic`,map_blocked:`Google blocked the map for this key. Add the Maps JavaScript API to the key’s API restrictions in the Google Cloud Console.`,map_key_error:`The map could not be loaded with this key. Enable the Maps JavaScript API and the Routes API for it in the Google Cloud Console.`,no_map:`Add a Google Maps API key (or an embed URL) in the editor to see the routes here.`,close:`Close`,reload:`Reload the dashboard`,app_error:`Something went wrong drawing this page.`,app_error_reloading:`Something went wrong drawing the dashboard. It reloads by itself in a moment.`,reload_hint:`Fetches the newest version, past the app’s cache.`,update_available:`A new version of the dashboard is installed.`,update_available_tap:`New version installed – tap to load it`,update:`Update`,kiosk:`Hide the Home Assistant sidebar`,edit_dashboard:`Edit dashboard`,edit_elsewhere:`Opens the editor in its own panel`,preview:`Preview`,portrait:`Portrait`,landscape:`Landscape`,version:`Version`,dashboard:`Dashboard`,empty_section:`Empty section`,empty_popup:`Nothing here yet. Add tiles to this button in the editor.`,not_found:`Entity not found`,editor_title:`Dashboard editor`,save:`Save`,saved:`Saved`,saving:`Saving…`,discard:`Discard changes`,unsaved:`Unsaved changes`,add:`Add`,remove:`Remove`,move_up:`Move up`,move_down:`Move down`,duplicate:`Duplicate`,new_dashboard:`New dashboard`,delete_dashboard:`Delete dashboard`,confirm_delete:`Delete “{name}”? Users assigned to it will see the default dashboard.`,tab_general:`General`,tab_sidebar:`Sidebar`,tab_pages:`Pages`,tab_buttons:`Buttons`,tab_users:`Users`,tab_json:`JSON`,name:`Name`,icon:`Icon`,entity:`Entity`,entities:`Entities`,background_image:`Or a picture’s address`,background_image_hint:`For example /local/wall.jpg. Empty uses the built-in image.`,background_dim:`Darken background`,background_mode:`Background shows`,background_mode_image:`A picture`,background_mode_color:`A plain colour`,background_color:`Colour`,background_blur:`Blur background`,status_icons:`Status icons`,wifi_signal:`Wi-Fi signal sensor of this tablet`,wifi_signal_hint:`The companion app’s “Wi-Fi signal strength” sensor.`,guest_qr_image:`QR code image entity`,guest_qr_image_hint:`The UniFi integration provides one per network. Used instead of the fields below when set.`,security:`Security`,hidden_network:`Hidden network`,room_climate:`Room climate`,hours:`Hours of history`,persons:`People`,travel_sensor:`Travel time sensor`,map_url:`Google Maps embed URL`,map_url_hint:`In Google Maps: plan the route, then Share → Embed a map, and copy the src of the iframe.`,maps_api_key:`Google Maps API key`,maps_api_key_hint:`Needs the Maps JavaScript API and the Routes API. The routes are then drawn on the dashboard’s own map, without Google’s overlays.`,calendars:`Calendars`,days:`Days`,weather_entity:`Weather entity`,outdoor_temperature:`Outdoor temperature sensor`,notifications_enabled:`Show notifications`,notifications_prefix:`ID prefix`,notifications_prefix_hint:`Only notifications whose ID starts with one of these: for example wall_all_ for every tablet and wall_living_ for this one. None shows every persistent notification.`,system_stats:`System statistics`,page:`Page`,add_page:`Add page`,column_split:`Column split (%)`,row_split:`Row split (%)`,section:`Section`,columns:`Columns`,rows:`Rows`,square_cells:`Square cells`,status_entities:`Header readings (up to two)`,status_icon_hint:`Empty: the entity’s own.`,add_status:`Add reading`,tiles:`Tiles`,pick_tile:`Add a tile`,pick_tile_hint:`Choose what it is; you set it up next.`,add_tile:`Add tile`,type:`Type`,width:`Width`,height:`Height`,button:`Button`,add_button:`Add button`,user:`User`,assigned_dashboard:`Dashboard`,start_page:`Opens on start`,admin:`Admin`,inactive:`Inactive`,json_hint:`The whole dashboard as stored. Invalid parts are dropped when saved.`,json_invalid:`This is not valid JSON.`,apply:`Apply`,tile_entity:`Entity button`,tile_entity_hint:`Switches, toggles, runs or presses one thing with a tap. A light opens up close on a double tap.`,tile_sensor:`Sensor with graph`,tile_sensor_hint:`A reading with its last day as a graph; a tap shows the history.`,tile_cover:`Cover`,tile_cover_hint:`A shutter or blind: up, stop, down, favourite positions, and its position on a double tap.`,tile_adaptive_cover:`Adaptive Cover Pro`,tile_adaptive_cover_hint:`A cover Adaptive Cover Pro steers: what steers it, and on a double tap why.`,acp_badge_auto:`Auto`,acp_badge_manual:`Manual`,acp_badge_weather:`Weather safety`,acp_badge_glare_zone:`Glare`,acp_badge_climate:`Climate`,acp_badge_cloud:`Cloudy`,acp_badge_custom_position:`Custom`,acp_badge_solar:`Solar tracking`,acp_badge_motion:`Nobody here`,acp_badge_off:`Off`,acp_badge_off_schedule:`Off schedule`,acp_reset_manual:`Back to automatic`,acp_target:`Target`,acp_actual:`Now`,acp_control:`Control`,acp_sun:`Sun`,acp_sun_on_window:`On the window`,acp_sun_off_window:`Not on the window`,acp_sun_away:`Sun not on the window: nothing to shade yet`,acp_switches:`Control`,acp_enabled:`Integration`,acp_automatic:`Automatic control`,acp_climate_mode:`Climate mode`,acp_motion_control:`Occupancy`,acp_decision:`Decision`,acp_details:`Details`,acp_manual_until:`Manual until`,acp_motion:`Occupancy`,acp_sun_window:`Sun on the window`,acp_last_action:`Last move`,acp_climate:`Climate`,acp_indoor:`Indoor`,acp_outdoor:`Outdoor`,acp_forecast:`Today’s plan`,acp_history:`Last 24 hours`,acp_history_target:`Target`,acp_history_actual:`Actual`,acp_window:`Window`,acp_sun_today:`Sun today`,acp_activity:`Activity`,acp_event_buffer:`Advanced — event buffer`,acp_no_activity:`Nothing happened in the last 24 hours.`,acp_events_count:`{shown} of {all} events`,acp_buffer_size:`Buffer size {size}`,acp_copy_diagnostics:`Copy diagnostics`,acp_copied:`Copied`,acp_filter_events:`Filter events…`,loading_short:`Loading…`,acp_tip_fov:`What the window sees: {from} to {to}`,acp_tip_blind:`Blind spot: {from} to {to}`,acp_tip_path:`The sun’s path today`,acp_tip_window:`The window faces {bearing}`,acp_tip_sun:`The sun now: {azimuth}, {elevation} high`,compass_n:`N`,compass_e:`E`,compass_s:`S`,compass_w:`W`,acp_status_active:`Active`,acp_status_calibrating:`Calibrating`,acp_status_outside_time_window:`Outside the schedule`,acp_status_position_delta_too_small:`Change too small`,acp_status_time_delta_too_small:`Waiting between moves`,acp_status_manual_override:`Held by hand`,acp_status_automatic_control_off:`Automatic control off`,acp_status_sun_not_visible:`Sun not on the window`,acp_status_weather_override_active:`Weather override`,acp_status_motion_timeout:`Nobody here`,acp_motion_not_configured:`Not set up`,acp_motion_motion_detected:`Someone here`,acp_motion_timeout_pending:`Leaving soon`,acp_motion_no_motion:`Nobody here`,acp_motion_holding:`Holding`,acp_motion_waiting_for_data:`Waiting for data`,acp_climate_summer_mode:`Summer`,acp_climate_winter_mode:`Winter`,acp_climate_intermediate:`In between`,acp_handler_weather:`Weather`,acp_handler_manual_override:`Manual`,acp_handler_custom_position:`Custom position`,acp_handler_motion_timeout:`Occupancy`,acp_handler_cloud_suppression:`Clouds`,acp_handler_climate:`Climate`,acp_handler_glare_zone:`Glare`,acp_handler_solar:`Sun`,acp_handler_default:`Default`,acp_decides:`decides`,acp_would:`would be {position}`,cover_open:`Open`,cover_closed:`Closed`,cover_opening:`Opening`,cover_closing:`Closing`,cover_up:`Up`,cover_stop:`Stop`,cover_down:`Down`,cover_position:`Position`,cover_tilt:`Tilt`,cover_active_when:`Shown as active`,cover_active_when_hint:`When the tile is lit: while light comes in, or while the cover is down.`,cover_active_open:`When open`,cover_active_closed:`When closed`,cover_active_never:`Never`,cover_stop_only_moving:`Stop only while moving`,cover_presets:`Positions`,cover_presets_hint:`Up to four, 0 to 100 %: a row of buttons under the controls where the tile has room, and in its details.`,cover_stop_only_moving_hint:`For covers that report when they move. One that does not would never show it.`,brightness:`Brightness`,light_power:`On / off`,light_color:`Colour`,light_temperature:`Colour temperature`,light_members:`Lights`,light_hide_presets:`Hide colour presets`,light_hide_presets_hint:`In the light’s details, opened with a double tap on the tile.`,tile_better_lighting:`Better Lighting room`,tile_better_lighting_hint:`A Better Lighting room: its light, its scenes, and what switched it.`,bl_presence:`Presence detected`,bl_nobody:`Nobody here`,bl_night:`Night mode`,bl_simulating:`Simulating presence`,bl_by_hand:`On by hand`,bl_automatic:`On automatically`,bl_switching_off:`Switching off`,bl_back_to_adaptive:`Back to adaptive`,bl_scenes:`Scenes`,bl_previous_scene:`Previous scene`,bl_next_scene:`Next scene`,bl_shown_scenes:`Scenes in the list`,bl_shown_scenes_hint:`Those switched off are left out of the list and skipped by the arrows.`,bl_button_entity:`Extra button`,bl_button_entity_hint:`Any entity, as one more button beside the room: a scene, a script, a switch.`,bl_button_icon:`Extra button icon`,options_json:`Options (JSON)`,nav_status:`Status & Wi-Fi`,nav_dashboards:`Dashboards`,nav_house:`Home`,menu:`Menu`,editor_menu:`Editor menu`,more:`More`,edit_json:`Edit as JSON`,device:`Device`,background:`Background`,security_heading:`Tablet security`,not_set:`Not set`,name_hint:`Empty uses the entity’s own name.`,empty_list:`Nothing here yet.`,empty_tiles:`No tiles yet. Add the first one below.`,add_quick_action:`Add quick action`,rules:`Show only when`,rules_hint:`All of these at once. Without any, it always shows.`,rules_count:`{count} rules`,rules_one:`1 rule`,add_rule:`Add rule`,rule_type:`Rule`,rule_state:`An entity is in a state`,rule_numeric:`A value is above or below`,rule_time:`A time of day`,rule_sun:`Day or night`,rule_home:`Somebody home`,rule_state_value:`State`,rule_state_value_hint:`As Home Assistant has it: on, off, home, playing …`,rule_not:`Any state but this one`,rule_above:`Above`,rule_below:`Below`,rule_after:`From`,rule_before:`Until`,rule_before_hint:`Earlier than the start runs through midnight.`,rule_day:`By day`,rule_night:`At night`,rule_anyone:`Somebody is home`,rule_nobody:`Nobody is home`,add_statistic:`Add statistic`,status_icons_hint:`Modes shown at the top of the sidebar, left of the Wi-Fi icon, each only while it is on: a helper, a switch or a binary sensor.`,open_network:`Open (no password)`,openings_hint:`Windows, doors, covers and locks. The sidebar counts the open ones.`,openings_hide_when_closed:`Only while something is open`,openings_hide_when_closed_hint:`The row leaves the sidebar while every window and door is shut.`,openings_only_open:`List only what is open`,openings_only_open_hint:`The popup leaves out what is shut.`,travel_name_hint:`Empty shows “Travel time to work”.`,map:`Map`,calendar_days_hint:`How many days with events the sidebar shows. It looks two weeks ahead.`,outdoor_temperature_hint:`Shown instead of the forecast’s temperature when set.`,lead_general:`The dashboard’s name, its background and the PIN guarding the tablet.`,lead_status:`The icons at the top of the sidebar, and the guest Wi-Fi they open.`,lead_climate:`The two graphs under the clock.`,lead_persons:`Who is home, two to a row.`,lead_openings:`Open windows and doors, counted in one row.`,lead_batteries:`Every battery in the house, found by itself, and which are running out.`,lead_travel:`The travel time row, and the map it opens.`,lead_quick:`One tap switches: one to a row up to three, two to a row from four.`,lead_calendar:`The upcoming events in the sidebar.`,lead_weather:`The weather in the sidebar’s footer, and the forecast it opens.`,lead_notifications:`The buttons in the sidebar’s footer: Home Assistant’s notifications behind the bell, and the settings.`,lead_system:`Readings shown in the settings popup.`,lead_pages:`The pages swipe in this order.`,lead_page:`How the page is divided, and the section in each cell.`,lead_section:`A section’s header, its grid, and the tiles in it.`,lead_buttons:`Up to five buttons along the bottom, each opening a popup of tiles.`,lead_button:`How the button looks in the bar, and what it opens: a popup of tiles, or an intercom.`,lead_users:`Which dashboard each user sees, full screen or not, and whose Home Assistant opens on it. Saved straight away.`,page_n:`Page {n}`,section_n:`Section {n}`,button_n:`Button {n}`,cell_n:`Cell {n}`,no_sections:`No sections yet`,layout:`Layout`,sections:`Sections`,sections_hint:`{cells} cells, filled row by row.`,split_hint:`Percentages, up to three, e.g. 75, 25.`,add_section:`Add section`,tiles_count:`{count} tiles`,section_header:`Header`,grid:`Grid`,square_cells_hint:`The same square cells in every section, so tiles line up across the page.`,button_columns_hint:`Columns of the popup’s grid.`,button_opens:`Opens`,button_opens_tiles:`A popup of tiles`,button_opens_intercom:`An intercom`,button_intercom:`Intercom`,button_intercom_hint:`Its camera. The button opens the intercom’s details straight away, as a tap on its tile does.`,kiosk_user_hint:`Without Home Assistant’s sidebar and header.`,start_page_hint:`Home Assistant opens on this dashboard for this user.`,about:`About`,about_blurb:`A full-screen dashboard for wall tablets, served by its own integration and set up here.`,about_version:`Integration`,about_page:`This page`,about_repo:`Documentation`,about_issues:`Report a problem`,clock:`Clock`,clock_style:`Style`,clock_digital:`Digital`,clock_analog:`Analog`,clock_seconds:`Show seconds`,lead_clock:`The time at the top of the sidebar. A long press on it opens Home Assistant’s sidebar.`,settings_enabled:`Show the settings button`,settings_enabled_hint:`The cog in the sidebar’s footer. Hidden, the tablet is reloaded from the editor instead.`,sidebar_only:`Only this dashboard in Home Assistant’s sidebar`,sidebar_only_hint:`Hides every other entry and the notifications from this user’s sidebar; the profile stays. Panels added later are hidden too.`,reload_tablets:`Reload tablets showing it`,tablets_reloaded:`Reloaded on {count} tablet(s) showing this dashboard.`,cancel:`Cancel`,delete:`Delete`,discard_title:`Discard unsaved changes?`,discard_text:`What was changed since the last save is lost.`,delete_title:`Delete “{name}”?`,add_status_icon:`Add status icon`,wifi_heading:`Wi-Fi`,background_media:`Background picture`,background_media_hint:`From Home Assistant’s media library. Empty uses the built-in picture.`,tile_media:`Media player`,tile_media_hint:`What plays, with its art, power, volume and controls; on a double tap the whole system and the room.`,tile_intercom:`Intercom`,tile_intercom_hint:`A Fermax Blue intercom: its camera, its doors, and who rang.`,intercom_ringing:`Ringing`,intercom_live:`Live`,intercom_offline:`Offline`,intercom_online:`Online`,intercom_rang:`Rang {time}`,intercom_never:`Never`,intercom_no_picture:`No picture yet`,intercom_open_door:`Open door`,intercom_tap_again:`Tap again`,intercom_doors:`Doors`,intercom_live_view:`Live picture`,intercom_next_camera:`Next camera`,intercom_f1:`F1`,intercom_call_guard:`Call the concierge`,intercom_dnd:`Do not disturb`,intercom_wifi:`Wi-Fi`,intercom_connection:`Connection`,intercom_open_on_ring:`Open on a ring`,intercom_open_on_ring_hint:`The details open by themselves when someone rings, with the camera.`,intercom_hide_picture:`No picture on the tile`,intercom_hide_picture_hint:`The last visitor’s picture is left off the tile; the details keep it.`,media_power:`Switch on or off`,media_volume:`Volume`,media_volume_up:`Louder`,media_volume_down:`Quieter`,media_mute:`Mute`,media_muted:`Muted`,media_play:`Play`,media_pause:`Pause`,media_previous:`Previous`,media_next:`Next`,media_stop:`Stop`,media_shuffle:`Shuffle`,media_repeat:`Repeat`,media_nothing:`Nothing playing`,media_current_source:`Current source`,media_now_playing:`Now playing`,media_audio_format:`Audio format`,media_sound_mode:`Sound mode`,media_decoder:`Decoder`,media_input_signal:`Input signal`,media_source_channels:`Source channels`,media_sample_rate:`Sample rate`,media_switches:`Outlets`,media_night:`Night mode`,media_speakers:`Speakers`,speaker_active:`Playing`,speaker_silent:`Silent`,speaker_unknown:`Unknown`,speaker_unpowered:`Switched off`,speaker_FL:`Front left`,speaker_FR:`Front right`,speaker_C:`Centre`,speaker_SL:`Surround left`,speaker_SR:`Surround right`,speaker_SBL:`Surround back left`,speaker_SBR:`Surround back right`,speaker_FHL:`Front height left`,speaker_FHR:`Front height right`,speaker_TML:`Top middle left`,speaker_TMR:`Top middle right`,speaker_RHL:`Rear height left`,speaker_RHR:`Rear height right`,speaker_SW1:`Subwoofer 1 (front)`,speaker_SW2:`Subwoofer 2 (front)`,speaker_SW3:`Subwoofer 3 (rear)`,speaker_SW4:`Subwoofer 4 (rear)`,media_players:`Further players`,media_players_hint:`What plays through it, e.g. the streaming box and the TV. The tile shows whichever of them and the main player has the most going on; on a tie, the earlier.`,media_power_entity:`Power button switches`,media_power_entity_hint:`Empty: the main player.`,media_volume_entity:`Volume of`,media_volume_entity_hint:`The player whose volume is shown and changed. Empty: the main player.`,media_volume_unit:`Volume in`,media_volume_auto:`Automatic (dB for a Denon receiver)`,media_volume_db:`Decibels`,media_volume_percent:`Percent`,media_presets:`Source presets`,media_presets_hint:`Shown in the details: one tap switches to the source.`,add_media_preset:`Add preset`,media_preset_kind:`Does`,media_preset_source:`Choose an input`,media_preset_app:`Open an app`,media_preset_run:`Run a script or scene`,media_preset_value:`Input`,media_preset_app_id:`App`,media_preset_app_hint:`Pick one, or type its package (e.g. com.plexapp.android). An LG TV lists its installed apps itself: choose “Choose an input” for it.`,media_switches_title:`Heading of the outlets`,media_switches_hint:`Outlets to switch in the details, e.g. the subwoofers’.`,add_media_switch:`Add outlet`,media_switch_subs:`Powers the subwoofers`,media_switch_subs_hint:`Drawn switched off in the room while this is off.`,media_devices:`Devices`,media_devices_hint:`Their power and what they show, in the details.`,add_media_device:`Add device`,media_device_info:`What it shows`,media_device_info_hint:`A sensor, e.g. “4K HDR”. Empty: its input.`,media_device_sources:`Inputs to choose from`,media_device_sources_hint:`A dropdown beside its power; a tap on the rest still switches it.`,media_sources:`Inputs`,media_night_entity:`Night mode`,media_night_entity_hint:`A switch, input boolean or script that quietens the system.`,media_night_text:`Night mode’s description`,media_sound_heading:`Sound`,media_mode_entity:`Sound mode from`,media_mode_entity_hint:`Empty: the volume player’s own, or Denon’s sensor where the HACS integration provides one.`,media_format_entity:`Source channels from`,media_format_entity_hint:`A sensor like “3/2/.1” or “5.1”. Found by itself for Denon’s HACS integration.`,media_layout:`Speakers in the room`,media_layout_hint:`Drawn in the details, lit by what the receiver plays.`,media_layout_bed:`At ear height`,media_layout_subs:`Subwoofers`,media_layout_heights:`Height speakers`,media_sofa:`Sofa`,media_sofa_none:`None`,media_sofa_straight:`Straight`,media_sofa_l_left:`L-shaped, chaise on the left`,media_sofa_l_right:`L-shaped, chaise on the right`,media_view_reset:`Back to the first view`,media_audio_info:`Audio`,media_listener:`Show a listener`,media_walls:`Show the walls`,media_screen:`On the screen`,media_screen_off:`Nothing`,media_screen_art:`What is playing`,media_screen_image:`A picture`,media_screen_picture:`Picture on the screen`,media_screen_picture_hint:`From Home Assistant’s media library, e.g. your receiver maker’s logo.`,media_listener_hint:`Someone seated in the middle of the sofa, where the speakers are aimed.`,media_room_movable:`Turn and move the room by hand`,media_room_movable_hint:`Drag to turn it; two fingers, a right-button drag or the wheel to pan and zoom.`,batteries:`Batteries`,batteries_critical:`{count} running out`,batteries_ok:`All fine`,batteries_none:`No batteries found`,batteries_none_critical:`No battery is running out`,battery_low:`Low`,battery_fine:`Fine`,batteries_enabled:`Show the batteries`,batteries_enabled_hint:`Every battery Home Assistant knows of, found by itself -- one added later shows too.`,batteries_hide_when_ok:`Only while one is running out`,batteries_hide_when_ok_hint:`The row is hidden while every battery is fine.`,batteries_only_critical:`List only those running out`,batteries_only_critical_hint:`The popup leaves the fine ones out.`,batteries_threshold:`Running out at`,batteries_threshold_hint:`A battery at or under this is shown in red.`,batteries_hidden:`Left out`,batteries_hidden_hint:`Batteries not to show, e.g. a phone’s.`,system_buttons:`Actions`,system_buttons_hint:`Up to twelve buttons in the settings popup: restarting Home Assistant, letting devices join the Zigbee network.`,add_system_button:`Add action`,system_button_confirm:`Tap again to confirm`,system_button_confirm_option:`Ask for a second tap`,system_button_confirm_option_hint:`For what should not happen by accident, like a restart.`,media_heights_front:`Front heights`,media_heights_rear:`Rear heights`,media_mount_wall:`Bookshelves high on the wall`,media_mount_ceiling:`Round, in the ceiling`,media_sub_output:`Subwoofer output`,media_sub_output_hint:`The receiver’s own switch for its subwoofer output; found by itself with Denon’s HACS integration. Off, every subwoofer is drawn switched off.`,media_listener_sleeps:`Asleep while everything is off`,media_listener_sleeps_hint:`The listener lies down on the sofa while the receiver and the TV are off.`,media_tv_entity:`TV switched on`,media_tv_entity_hint:`Its power lights the screen in the room. Empty: the receiver’s.`,media_screen_scale:`Picture size`,media_screen_scale_hint:`How much of the screen it takes, the rest left blue.`,media_screen_fit:`Picture fill`,media_screen_fit_contain:`Whole picture (letterbox)`,media_screen_fit_cover:`Fill, cropping`,media_screen_fit_stretch:`Stretch`,speaker_FWL:`Front wide left`,speaker_FWR:`Front wide right`,system_button_on_name:`Name while on`,system_button_off_name:`Name while off`,system_button_names_hint:`For a switch: what the button says in each state, e.g. “Stop Zigbee pairing” and “Allow Zigbee pairing”. Empty: the name.`,kiosk_preview:`Home Assistant’s sidebar`,kiosk_preview_hint_shown:`Shown in this tab. Tap to hide it here, as kiosk mode does.`,kiosk_preview_hint_hidden:`Hidden in this tab. Tap to show it again.`,fullscreen:`Full screen`,fullscreen_on:`On. Tap to leave.`,fullscreen_off:`Off. Tap to fill the screen.`,popup_close:`Popups close by themselves`,popup_close_hint:`After this long without a touch. The PIN’s closes after half a minute regardless.`,popup_close_after:`After {minutes} min`,popup_close_never:`Never`,hide_toasts:`Hide Home Assistant’s messages`,hide_toasts_hint:`The bar at the bottom saying an integration is starting and the like. Only while the dashboard shows; Home Assistant’s other pages keep them.`,update_available_badge:`A new version is ready: reload the dashboard`,media_extra:`Extra button`,media_extra_hint:`One more button of your own at the top right of the tile, beside the volume, and in the details under the outlets -- the room’s automatic lighting, say.`,media_extra_heading:`More`,media_extra_title:`Heading in the details`,media_extra_title_hint:`Above the extra button, under the outlets. Empty: “More”.`,remote:`Remote`,remote_up:`Up`,remote_down:`Down`,remote_left:`Left`,remote_right:`Right`,remote_back:`Back`,remote_home:`Home`,remote_menu:`Menu`,media_more:`More in the details`,media_more_hint:`Buttons of your own, and dropdowns for a select (the receiver’s display brightness, its sound mode), under the heading of the extra button. Not on the tile.`,add_media_more:`Add`,media_hide_controls_off:`No controls on the tile while off`,media_hide_controls_off_hint:`Previous, play and next are left out while nothing plays; the details keep them.`,media_no_art:`No album art from`,media_no_art_hint:`Players whose picture is ignored -- one that keeps sending its last cover while idle, say. The main player can be one.`,media_more_while:`Only while this is on`,media_more_while_hint:`E.g. the receiver its display brightness belongs to. Empty: always shown.`,tile_dishwasher:`Dishwasher`,tile_dishwasher_hint:`A dishwasher, from Home Connect or behind a smart plug, drawn as one: what runs, the time left, salt and rinse aid.`,tile_washer:`Washing machine`,tile_washer_hint:`A washer, from Home Connect or behind a smart plug, drawn as one: the drum turning, the time left, its program.`,tile_dryer:`Dryer`,tile_dryer_hint:`A dryer, from Home Connect or behind a smart plug, drawn as one: the drum turning, the time left, its program.`,appliance_ready:`Ready`,appliance_delayed:`Waiting to start`,appliance_running:`Running`,appliance_paused:`Paused`,appliance_attention:`Needs attention`,appliance_finished:`Done`,appliance_error:`Error`,appliance_aborting:`Stopping`,appliance_left:`{time} left`,appliance_starts_at:`Starts at {time}`,appliance_done_at:`Done at {time}`,plug_program:`Program {number}`,plug_phase_prewash:`Pre-wash`,plug_phase_wash:`Cleaning`,plug_phase_rinse:`Final rinse`,plug_phase_drying:`Drying`,plug_running_for:`Running for {time}`,plug_done_at:`Done at {time}`,plug_learning_hint:`Learning: once a run of this program has gone to the end, the next one is told with its time left.`,plug_new_hint:`Learning: after its first run to the end, the next one is told with its time left.`,plug_recognised:`Recognised`,plug_learned_from:`Learned from {runs} runs`,plug_power_now:`Power now`,plug_energy_run:`This run so far`,plug_last_run:`Last run`,plug_curve:`Power`,plug_expected:`Expected`,plug_this_run:`This run`,plug_elapsed:`Running for`,appliance_door_open:`Door open`,appliance_needs_care:`Something to refill or see to`,appliance_low_salt:`Refill salt`,appliance_low_rinse_aid:`Refill rinse aid`,appliance_low_idos1:`Refill i-DOS 1`,appliance_low_idos2:`Refill i-DOS 2`,appliance_program:`Program`,appliance_power:`Power`,appliance_start:`Start`,appliance_pause:`Pause`,appliance_resume:`Resume`,appliance_abort:`Stop`,appliance_controls:`Run`,appliance_options:`Options`,appliance_salt:`Salt`,appliance_rinse_aid:`Rinse aid`,appliance_temperature:`Temperature`,appliance_spin:`Spin`,appliance_drying_target:`Drying target`,appliance_load:`Recommended load`,appliance_energy:`Energy (estimate)`,appliance_water:`Water (estimate)`,appliance_starts:`Runs so far`,appliance_level_full:`Full`,appliance_level_low:`Low`,appliance_level_empty:`Empty`,intercom_hide_f1:`No F1 button in the details`,intercom_hide_call_guard:`No concierge call in the details`,intercom_hide_wifi:`No Wi-Fi strength in the details`,intercom_hide_connection:`No connection status in the details`,intercom_opened:`Opened {time}`,intercom_waking:`Waking the camera…`,media_video_info:`Video`,media_video_input:`Video in`,media_video_output:`Video out`,media_hdr:`HDR`,media_color_format:`Colour format`,media_bit_depth:`Colour depth`,tile_music_assistant:`Music Assistant`,tile_music_assistant_hint:`What plays, with its controls; in the details the library, the player to play on, and party mode with a join code.`,music_play_on:`Play on`,music_move_here:`Move the music here`,music_add_to_queue:`Add to the queue`,music_queue:`Queue`,music_queue_empty:`Nothing in the queue`,music_up_next:`Up next · {count}`,music_play_from_here:`Play from here`,music_play_next:`Play next`,music_remove_from_queue:`Remove from the queue`,music_library:`Library`,music_playlists:`Playlists`,music_albums:`Albums`,music_artists:`Artists`,music_tracks:`Tracks`,music_radio:`Radio`,music_search:`Search Music Assistant`,music_loading:`Loading…`,music_failed:`Music Assistant did not answer.`,music_nothing_found:`Nothing here.`,music_party:`Party`,music_party_mode:`Party mode`,music_party_on:`Guests can join`,music_party_switching:`Switching…`,music_party_code:`Join code`,music_party_scan:`Scan to add your songs`,music_party_scan_hint:`Point your phone's camera at the code: no app, no account.`,button_opens_music:`Music Assistant`,button_music:`Music Assistant player`,button_music_hint:`The player to start with. The button opens Music Assistant's details straight away, as a tap on its tile does.`,music_party_needs_token:`Needs a Music Assistant admin token in the integration's options`,music_party_no_plugin:`Music Assistant's Party plugin is not set up`,music_party_failed:`Music Assistant refused the change`,tile_music_party:`Party mode`,tile_music_party_hint:`Music Assistant's party mode as a button: a tap switches it, the join code fills the tile while it is on, a double tap shows it large.`,music_party_start:`Start party mode`,music_party_karaoke:`Karaoke`,music_party_on_display:`On {name}`,music_party_show:`Show the Party dashboard`,music_party_shown:`Showing the Party dashboard`,music_idle:`Idle`,music_no_players:`No Music Assistant player`,music_party_hide_when_idle:`Only while Music Assistant plays`,music_party_hide_when_idle_hint:`The tile is left off the dashboard while nothing plays and no party is on.`,music_party_stop:`End party mode`},W={en:rd,de:{loading:`Verbindung zu Home Assistant wird hergestellt…`,connection_lost:`Keine Verbindung zu Home Assistant`,connection_lost_hint:`Home Assistant startet vielleicht gerade neu. Das Dashboard verbindet sich von selbst wieder, sobald es zurück ist.`,connection_lost_since:`Seit {time} getrennt`,not_loaded:`Better Wall Dashboard ist nicht eingerichtet. Die Integration unter Einstellungen → Geräte & Dienste hinzufügen.`,temperature:`Temperatur`,humidity:`Luftfeuchtigkeit`,open_openings:`Offene Fenster und Türen`,openings:`Fenster und Türen`,none_open:`Alles geschlossen`,open:`Offen`,opening_tilted:`Gekippt`,opening_ajar:`Angelehnt`,closed:`Geschlossen`,travel_time:`Fahrzeit Arbeit`,travel_work_zone:`Arbeitsort als Zone`,travel_work_zone_hint:`Wo die Route auf der Karte endet. Nur die Karte: die Minuten kommen weiter vom Sensor. Leer: das Ziel des Sensors.`,travel_work_address:`Oder die Adresse der Arbeit`,travel_work_address_hint:`Gilt, wenn keine Zone gewählt ist. Gespeichert in Home Assistant, beim Dashboard.`,quick_actions:`Quick Actions`,on:`An`,off:`Aus`,home:`Zuhause`,away:`Abwesend`,unavailable:`Nicht verfügbar`,unknown:`Unbekannt`,no_events:`Keine anstehenden Termine`,all_day:`Ganztägig`,tomorrow:`Morgen`,happening_now:`Jetzt`,event_day:`Tag {index} von {count}`,calendar:`Kalender`,weather:`Wetter`,forecast_daily:`Nächste Tage`,no_forecast:`Dieser Wetterdienst liefert keine Vorhersage.`,feels_like:`Gefühlt`,wind:`Wind`,rain:`Regen`,uv_index:`UV-Index`,pressure:`Luftdruck`,moon:`Mond`,moon_lit:`{percent} % beleuchtet`,moon_next_full:`Vollmond {date}`,moon_new_moon:`Neumond`,moon_waxing_crescent:`Zunehmende Sichel`,moon_first_quarter:`Erstes Viertel`,moon_waxing_gibbous:`Zunehmender Mond`,moon_full_moon:`Vollmond`,moon_waning_gibbous:`Abnehmender Mond`,moon_last_quarter:`Letztes Viertel`,moon_waning_crescent:`Abnehmende Sichel`,pressure_low:`Tiefstwert der letzten 3 Tage`,lightning_nearby:`Blitze in der Nähe`,pin_title:`PIN eingeben`,pin:`PIN für die Home-Assistant-Seitenleiste`,pin_hint:`4 bis 8 Ziffern. Wird abgefragt, bevor ein langer Druck auf die Uhr am Tablet die Seitenleiste von Home Assistant öffnet. Leer: keine PIN.`,pin_wrong:`Falscher PIN`,pin_locked:`Zu viele Versuche. Erneut in {seconds} s.`,pin_delete:`Löschen`,pin_confirm:`Bestätigen`,lightning_within:`Im Umkreis von {range} {unit}`,thunderstorm:`Gewitter in der Nähe`,lightning_none:`Keine`,lightning_count:`{count} Blitze`,lightning_nearest:`Nächster Einschlag`,lightning_direction:`Richtung`,lightning_last:`Letzter Blitz`,pressure_high:`Höchstwert der letzten 3 Tage`,sunrise:`Sonnenaufgang`,sunset:`Sonnenuntergang`,high_today:`Höchstwert heute`,low_today:`Tiefstwert heute`,today:`Heute`,notifications:`Benachrichtigungen`,no_notifications:`Keine neuen Benachrichtigungen`,dismiss:`Verwerfen`,dismiss_all:`Alle verwerfen`,settings:`Einstellungen`,system:`System`,guest_wifi:`Gäste-WLAN`,guest_wifi_hint:`Mit der Handykamera scannen, um beizutreten.`,guest_wifi_missing:`Für dieses Dashboard ist kein Gästenetz eingerichtet.`,network:`Netzwerk`,password:`Passwort`,signal:`Signal`,absence_mode:`Abwesenheitsmodus`,guest_mode:`Gastmodus`,night_mode:`Nachtmodus`,history:`Verlauf`,last_hours:`Letzte {hours} Stunden`,lowest:`Tiefstwert`,highest:`Höchstwert`,average:`Durchschnitt`,route:`Route`,via:`über`,traffic_delay:`+{minutes} Min. Verkehr`,map_blocked:`Google hat die Karte für diesen Schlüssel blockiert. In der Google Cloud Console die Maps JavaScript API zu den API-Einschränkungen des Schlüssels hinzufügen.`,map_key_error:`Die Karte konnte mit diesem Schlüssel nicht geladen werden. In der Google Cloud Console die Maps JavaScript API und die Routes API dafür aktivieren.`,no_map:`Im Editor einen Google-Maps-API-Schlüssel (oder eine Einbettungs-URL) eintragen, um die Routen hier zu sehen.`,close:`Schließen`,reload:`Dashboard neu laden`,app_error:`Beim Zeichnen dieser Seite ist etwas schiefgegangen.`,app_error_reloading:`Beim Zeichnen des Dashboards ist etwas schiefgegangen. Es lädt sich gleich von selbst neu.`,reload_hint:`Holt die neueste Version, am Cache der App vorbei.`,update_available:`Eine neue Version des Dashboards ist installiert.`,update_available_tap:`Neue Version installiert – tippen zum Laden`,update:`Update`,kiosk:`Home-Assistant-Seitenleiste ausblenden`,edit_dashboard:`Dashboard bearbeiten`,edit_elsewhere:`Öffnet den Editor in einem eigenen Bereich`,preview:`Vorschau`,portrait:`Hochformat`,landscape:`Querformat`,version:`Version`,dashboard:`Dashboard`,empty_section:`Leerer Bereich`,empty_popup:`Noch leer. Im Editor Kacheln zu diesem Button hinzufügen.`,not_found:`Entität nicht gefunden`,editor_title:`Dashboard-Editor`,save:`Speichern`,saved:`Gespeichert`,saving:`Wird gespeichert…`,discard:`Änderungen verwerfen`,unsaved:`Ungespeicherte Änderungen`,add:`Hinzufügen`,remove:`Entfernen`,move_up:`Nach oben`,move_down:`Nach unten`,duplicate:`Duplizieren`,new_dashboard:`Neues Dashboard`,delete_dashboard:`Dashboard löschen`,confirm_delete:`„{name}“ löschen? Zugewiesene Benutzer sehen dann das Standard-Dashboard.`,tab_general:`Allgemein`,tab_sidebar:`Seitenleiste`,tab_pages:`Seiten`,tab_buttons:`Buttons`,tab_users:`Benutzer`,tab_json:`JSON`,name:`Name`,icon:`Symbol`,entity:`Entität`,entities:`Entitäten`,background_image:`Oder die Adresse eines Bilds`,background_image_hint:`Zum Beispiel /local/wand.jpg. Leer verwendet das mitgelieferte Bild.`,background_dim:`Hintergrund abdunkeln`,background_mode:`Als Hintergrund`,background_mode_image:`Ein Bild`,background_mode_color:`Eine einfarbige Fläche`,background_color:`Farbe`,background_blur:`Hintergrund weichzeichnen`,status_icons:`Statussymbole`,wifi_signal:`WLAN-Signalsensor dieses Tablets`,wifi_signal_hint:`Der Sensor „WLAN-Signalstärke“ der Companion-App.`,guest_qr_image:`Bild-Entität mit QR-Code`,guest_qr_image_hint:`Die UniFi-Integration stellt eine pro Netzwerk bereit. Hat Vorrang vor den Feldern darunter.`,security:`Verschlüsselung`,hidden_network:`Verstecktes Netzwerk`,room_climate:`Raumklima`,hours:`Stunden Verlauf`,persons:`Personen`,travel_sensor:`Fahrzeit-Sensor`,map_url:`Google-Maps-Einbettungs-URL`,map_url_hint:`In Google Maps die Route planen, dann Teilen → Karte einbetten, und den src des iframes kopieren.`,maps_api_key:`Google-Maps-API-Schlüssel`,maps_api_key_hint:`Benötigt die Maps JavaScript API und die Routes API. Die Routen werden dann auf einer eigenen Karte ohne Google-Einblendungen gezeichnet.`,calendars:`Kalender`,days:`Tage`,weather_entity:`Wetter-Entität`,outdoor_temperature:`Außentemperatur-Sensor`,notifications_enabled:`Benachrichtigungen anzeigen`,notifications_prefix:`ID-Präfix`,notifications_prefix_hint:`Nur Benachrichtigungen, deren ID mit einem davon beginnt: zum Beispiel wall_all_ für alle Tablets und wall_living_ für dieses. Keiner zeigt alle dauerhaften Benachrichtigungen.`,system_stats:`Systemstatistik`,page:`Seite`,add_page:`Seite hinzufügen`,column_split:`Spaltenaufteilung (%)`,row_split:`Zeilenaufteilung (%)`,section:`Bereich`,columns:`Spalten`,rows:`Zeilen`,square_cells:`Quadratische Zellen`,status_entities:`Werte in der Kopfzeile (bis zu zwei)`,status_icon_hint:`Leer: das der Entität.`,add_status:`Wert hinzufügen`,tiles:`Kacheln`,pick_tile:`Kachel hinzufügen`,pick_tile_hint:`Wähle, was sie ist; eingerichtet wird sie danach.`,add_tile:`Kachel hinzufügen`,type:`Typ`,width:`Breite`,height:`Höhe`,button:`Button`,add_button:`Button hinzufügen`,user:`Benutzer`,assigned_dashboard:`Dashboard`,start_page:`Startseite`,admin:`Admin`,inactive:`Inaktiv`,json_hint:`Das ganze Dashboard, wie es gespeichert wird. Ungültige Teile werden beim Speichern verworfen.`,json_invalid:`Das ist kein gültiges JSON.`,apply:`Übernehmen`,tile_entity:`Entitäts-Button`,tile_entity_hint:`Schaltet, startet oder drückt eine Sache mit einem Tippen. Ein Licht öffnet sich mit Doppeltippen.`,tile_sensor:`Sensor mit Verlauf`,tile_sensor_hint:`Ein Messwert mit dem letzten Tag als Verlauf; ein Tippen zeigt die Historie.`,tile_cover:`Rollladen`,tile_cover_hint:`Ein Rollladen: hoch, stopp, runter, Lieblingspositionen und seine Position per Doppeltippen.`,tile_adaptive_cover:`Adaptive Cover Pro`,tile_adaptive_cover_hint:`Ein von Adaptive Cover Pro gesteuerter Rollladen: was ihn steuert, und per Doppeltippen warum.`,acp_badge_auto:`Auto`,acp_badge_manual:`Manuell`,acp_badge_weather:`Wetterschutz`,acp_badge_glare_zone:`Blendung`,acp_badge_climate:`Klima`,acp_badge_cloud:`Bewölkt`,acp_badge_custom_position:`Eigene Position`,acp_badge_solar:`Sonnennachführung`,acp_badge_motion:`Niemand da`,acp_badge_off:`Aus`,acp_badge_off_schedule:`Außerhalb Zeitplan`,acp_reset_manual:`Zurück zur Automatik`,acp_target:`Ziel`,acp_actual:`Aktuell`,acp_control:`Steuerung`,acp_sun:`Sonne`,acp_sun_on_window:`Am Fenster`,acp_sun_off_window:`Nicht am Fenster`,acp_sun_away:`Sonne nicht am Fenster: noch nichts zu beschatten`,acp_switches:`Steuerung`,acp_enabled:`Integration`,acp_automatic:`Automatik`,acp_climate_mode:`Klimamodus`,acp_motion_control:`Anwesenheit`,acp_decision:`Entscheidung`,acp_details:`Details`,acp_manual_until:`Manuell bis`,acp_motion:`Anwesenheit`,acp_sun_window:`Sonne am Fenster`,acp_last_action:`Letzte Bewegung`,acp_climate:`Klima`,acp_indoor:`Innen`,acp_outdoor:`Außen`,acp_forecast:`Plan für heute`,acp_history:`Letzte 24 Stunden`,acp_history_target:`Ziel`,acp_history_actual:`Tatsächlich`,acp_window:`Fenster`,acp_sun_today:`Sonne heute`,acp_activity:`Aktivität`,acp_event_buffer:`Erweitert — Ereignispuffer`,acp_no_activity:`In den letzten 24 Stunden ist nichts passiert.`,acp_events_count:`{shown} von {all} Ereignissen`,acp_buffer_size:`Puffergröße {size}`,acp_copy_diagnostics:`Diagnose kopieren`,acp_copied:`Kopiert`,acp_filter_events:`Ereignisse filtern…`,loading_short:`Lädt…`,acp_tip_fov:`Was das Fenster sieht: {from} bis {to}`,acp_tip_blind:`Toter Winkel: {from} bis {to}`,acp_tip_path:`Die Bahn der Sonne heute`,acp_tip_window:`Das Fenster zeigt nach {bearing}`,acp_tip_sun:`Die Sonne jetzt: {azimuth}, {elevation} hoch`,compass_n:`N`,compass_e:`O`,compass_s:`S`,compass_w:`W`,acp_status_active:`Aktiv`,acp_status_calibrating:`Kalibriert`,acp_status_outside_time_window:`Außerhalb des Zeitplans`,acp_status_position_delta_too_small:`Änderung zu klein`,acp_status_time_delta_too_small:`Wartet zwischen Bewegungen`,acp_status_manual_override:`Von Hand gehalten`,acp_status_automatic_control_off:`Automatik aus`,acp_status_sun_not_visible:`Sonne nicht am Fenster`,acp_status_weather_override_active:`Wetterschutz aktiv`,acp_status_motion_timeout:`Niemand da`,acp_motion_not_configured:`Nicht eingerichtet`,acp_motion_motion_detected:`Jemand da`,acp_motion_timeout_pending:`Läuft ab`,acp_motion_no_motion:`Niemand da`,acp_motion_holding:`Hält`,acp_motion_waiting_for_data:`Wartet auf Daten`,acp_climate_summer_mode:`Sommer`,acp_climate_winter_mode:`Winter`,acp_climate_intermediate:`Übergang`,acp_handler_weather:`Wetter`,acp_handler_manual_override:`Manuell`,acp_handler_custom_position:`Eigene Position`,acp_handler_motion_timeout:`Anwesenheit`,acp_handler_cloud_suppression:`Wolken`,acp_handler_climate:`Klima`,acp_handler_glare_zone:`Blendung`,acp_handler_solar:`Sonne`,acp_handler_default:`Standard`,acp_decides:`entscheidet`,acp_would:`wäre {position}`,cover_open:`Geöffnet`,cover_closed:`Geschlossen`,cover_opening:`Öffnet`,cover_closing:`Schließt`,cover_up:`Hoch`,cover_stop:`Stopp`,cover_down:`Runter`,cover_position:`Position`,cover_tilt:`Neigung`,cover_active_when:`Als aktiv dargestellt`,cover_active_when_hint:`Wann die Kachel leuchtet: solange Licht hereinkommt oder solange der Rollladen unten ist.`,cover_active_open:`Wenn geöffnet`,cover_active_closed:`Wenn geschlossen`,cover_active_never:`Nie`,cover_stop_only_moving:`Stopp nur während der Fahrt`,cover_presets:`Positionen`,cover_presets_hint:`Bis zu vier, 0 bis 100 %: eine Reihe Buttons unter der Steuerung, wo die Kachel Platz hat, und in ihren Details.`,cover_stop_only_moving_hint:`Für Rollläden, die melden, dass sie fahren. Bei einem, der das nicht tut, wäre Stopp nie verfügbar.`,brightness:`Helligkeit`,light_power:`An / Aus`,light_color:`Farbe`,light_temperature:`Farbtemperatur`,light_members:`Lampen`,light_hide_presets:`Farbvorlagen ausblenden`,light_hide_presets_hint:`In den Details des Lichts, die ein Doppeltipp auf die Kachel öffnet.`,tile_better_lighting:`Better-Lighting-Raum`,tile_better_lighting_hint:`Ein Better-Lighting-Raum: sein Licht, seine Szenen und was es geschaltet hat.`,bl_presence:`Anwesenheit erkannt`,bl_nobody:`Niemand da`,bl_night:`Nachtmodus`,bl_simulating:`Anwesenheit wird simuliert`,bl_by_hand:`Von Hand an`,bl_automatic:`Automatisch an`,bl_switching_off:`Schaltet ab`,bl_back_to_adaptive:`Zurück zu adaptiv`,bl_scenes:`Szenen`,bl_previous_scene:`Vorherige Szene`,bl_next_scene:`Nächste Szene`,bl_shown_scenes:`Szenen in der Liste`,bl_shown_scenes_hint:`Ausgeschaltete fehlen in der Liste und werden von den Pfeilen übersprungen.`,bl_button_entity:`Zusätzlicher Button`,bl_button_entity_hint:`Eine beliebige Entität als weiterer Button neben dem Raum: eine Szene, ein Skript, ein Schalter.`,bl_button_icon:`Symbol des zusätzlichen Buttons`,options_json:`Optionen (JSON)`,nav_status:`Status & WLAN`,nav_dashboards:`Dashboards`,nav_house:`Zuhause`,menu:`Menü`,editor_menu:`Editor-Menü`,more:`Mehr`,edit_json:`Als JSON bearbeiten`,device:`Gerät`,background:`Hintergrund`,security_heading:`Tablet-Sicherheit`,not_set:`Nicht gesetzt`,name_hint:`Leer verwendet den Namen der Entität.`,empty_list:`Noch nichts hier.`,empty_tiles:`Noch keine Kacheln. Füge unten die erste hinzu.`,add_quick_action:`Schnellaktion hinzufügen`,rules:`Nur anzeigen, wenn`,rules_hint:`Alle zugleich. Ohne Regel immer sichtbar.`,rules_count:`{count} Regeln`,rules_one:`1 Regel`,add_rule:`Regel hinzufügen`,rule_type:`Regel`,rule_state:`Eine Entität hat einen Zustand`,rule_numeric:`Ein Wert liegt über oder unter`,rule_time:`Eine Tageszeit`,rule_sun:`Tag oder Nacht`,rule_home:`Jemand zu Hause`,rule_state_value:`Zustand`,rule_state_value_hint:`Wie Home Assistant ihn nennt: on, off, home, playing …`,rule_not:`Jeder Zustand außer diesem`,rule_above:`Über`,rule_below:`Unter`,rule_after:`Ab`,rule_before:`Bis`,rule_before_hint:`Früher als der Beginn geht über Mitternacht.`,rule_day:`Tagsüber`,rule_night:`Nachts`,rule_anyone:`Jemand ist zu Hause`,rule_nobody:`Niemand ist zu Hause`,add_statistic:`Statistik hinzufügen`,status_icons_hint:`Modi oben in der Seitenleiste, links vom WLAN-Symbol, jeder nur, solange er an ist: ein Helfer, ein Schalter oder ein Binärsensor.`,open_network:`Offen (ohne Passwort)`,openings_hint:`Fenster, Türen, Rollläden und Schlösser. Die Seitenleiste zählt die offenen.`,openings_hide_when_closed:`Nur, wenn etwas offen ist`,openings_hide_when_closed_hint:`Die Zeile verschwindet aus der Seitenleiste, solange alle Fenster und Türen zu sind.`,openings_only_open:`Nur Offenes auflisten`,openings_only_open_hint:`Das Popup lässt weg, was geschlossen ist.`,travel_name_hint:`Leer zeigt „Fahrzeit zur Arbeit“.`,map:`Karte`,calendar_days_hint:`Wie viele Tage mit Terminen die Seitenleiste zeigt. Sie schaut zwei Wochen voraus.`,outdoor_temperature_hint:`Wird statt der Temperatur der Vorhersage angezeigt, wenn gesetzt.`,lead_general:`Name des Dashboards, sein Hintergrund und die PIN, die das Tablet schützt.`,lead_status:`Die Symbole oben in der Seitenleiste und das Gäste-WLAN, das sie öffnen.`,lead_climate:`Die beiden Verläufe unter der Uhr.`,lead_persons:`Wer zu Hause ist, zwei pro Zeile.`,lead_openings:`Offene Fenster und Türen, gezählt in einer Zeile.`,lead_batteries:`Jede Batterie im Haus, von selbst gefunden, und welche fast leer sind.`,lead_travel:`Die Fahrzeit-Zeile und die Karte, die sie öffnet.`,lead_quick:`Ein Tipp schaltet: bis drei eine pro Zeile, ab vier zwei pro Zeile.`,lead_calendar:`Die anstehenden Termine in der Seitenleiste.`,lead_weather:`Das Wetter unten in der Seitenleiste und die Vorhersage, die es öffnet.`,lead_notifications:`Die Buttons unten in der Seitenleiste: die Benachrichtigungen von Home Assistant hinter der Glocke, und die Einstellungen.`,lead_system:`Werte, die im Einstellungs-Popup angezeigt werden.`,lead_pages:`Die Seiten wischen in dieser Reihenfolge.`,lead_page:`Wie die Seite aufgeteilt ist, und der Bereich in jeder Zelle.`,lead_section:`Kopfzeile eines Bereichs, sein Raster und seine Kacheln.`,lead_buttons:`Bis zu fünf Buttons unten, jeder öffnet ein Popup mit Kacheln.`,lead_button:`Wie der Button in der Leiste aussieht, und was er öffnet: ein Popup mit Kacheln oder eine Sprechanlage.`,lead_users:`Welches Dashboard jeder Benutzer sieht, ob im Vollbild, und bei wem Home Assistant darauf startet. Wird sofort gespeichert.`,page_n:`Seite {n}`,section_n:`Bereich {n}`,button_n:`Button {n}`,cell_n:`Zelle {n}`,no_sections:`Noch keine Bereiche`,layout:`Aufteilung`,sections:`Bereiche`,sections_hint:`{cells} Zellen, zeilenweise gefüllt.`,split_hint:`Prozent, bis zu drei, z. B. 75, 25.`,add_section:`Bereich hinzufügen`,tiles_count:`{count} Kacheln`,section_header:`Kopfzeile`,grid:`Raster`,square_cells_hint:`Gleiche quadratische Zellen in jedem Bereich, damit Kacheln seitenweit fluchten.`,button_columns_hint:`Spalten des Popup-Rasters.`,button_opens:`Öffnet`,button_opens_tiles:`Ein Popup mit Kacheln`,button_opens_intercom:`Eine Sprechanlage`,button_intercom:`Sprechanlage`,button_intercom_hint:`Ihre Kamera. Der Button öffnet die Details der Sprechanlage direkt, wie ein Tipp auf ihre Kachel.`,kiosk_user_hint:`Ohne Seitenleiste und Kopfzeile von Home Assistant.`,start_page_hint:`Home Assistant startet für diesen Benutzer auf diesem Dashboard.`,about:`Über`,about_blurb:`Ein Vollbild-Dashboard für Wandtablets, ausgeliefert von seiner eigenen Integration und hier eingerichtet.`,about_version:`Integration`,about_page:`Diese Seite`,about_repo:`Dokumentation`,about_issues:`Problem melden`,clock:`Uhr`,clock_style:`Darstellung`,clock_digital:`Digital`,clock_analog:`Analog`,clock_seconds:`Sekunden anzeigen`,lead_clock:`Die Uhrzeit oben in der Seitenleiste. Ein langer Druck darauf öffnet die Seitenleiste von Home Assistant.`,settings_enabled:`Einstellungs-Button anzeigen`,settings_enabled_hint:`Das Zahnrad unten in der Seitenleiste. Ausgeblendet wird das Tablet stattdessen aus dem Editor neu geladen.`,sidebar_only:`Nur dieses Dashboard in der Seitenleiste von Home Assistant`,sidebar_only_hint:`Blendet alle anderen Einträge und die Benachrichtigungen in der Seitenleiste dieses Benutzers aus; das Profil bleibt. Später hinzugefügte Panels werden ebenfalls ausgeblendet.`,reload_tablets:`Tablets damit neu laden`,tablets_reloaded:`Auf {count} Tablet(s) mit diesem Dashboard neu geladen.`,cancel:`Abbrechen`,delete:`Löschen`,discard_title:`Ungespeicherte Änderungen verwerfen?`,discard_text:`Was seit dem letzten Speichern geändert wurde, geht verloren.`,delete_title:`„{name}“ löschen?`,add_status_icon:`Statussymbol hinzufügen`,wifi_heading:`WLAN`,background_media:`Hintergrundbild`,background_media_hint:`Aus der Medienbibliothek von Home Assistant. Leer verwendet das mitgelieferte Bild.`,tile_media:`Mediaplayer`,tile_media_hint:`Was spielt, mit Cover, Ein/Aus, Lautstärke und Steuerung; per Doppeltippen die ganze Anlage und der Raum.`,tile_intercom:`Sprechanlage`,tile_intercom_hint:`Eine Fermax-Blue-Sprechanlage: ihre Kamera, ihre Türen und wer geläutet hat.`,intercom_ringing:`Es läutet`,intercom_live:`Live`,intercom_offline:`Offline`,intercom_online:`Online`,intercom_rang:`Geläutet {time}`,intercom_never:`Nie`,intercom_no_picture:`Noch kein Bild`,intercom_open_door:`Tür öffnen`,intercom_tap_again:`Nochmal tippen`,intercom_doors:`Türen`,intercom_live_view:`Live-Bild`,intercom_next_camera:`Nächste Kamera`,intercom_f1:`F1`,intercom_call_guard:`Hausmeister rufen`,intercom_dnd:`Nicht stören`,intercom_wifi:`WLAN`,intercom_connection:`Verbindung`,intercom_open_on_ring:`Beim Läuten öffnen`,intercom_open_on_ring_hint:`Die Details öffnen sich von selbst, wenn es läutet, mit der Kamera.`,intercom_hide_picture:`Kein Bild auf der Kachel`,intercom_hide_picture_hint:`Das Bild des letzten Besuchers fehlt auf der Kachel; die Details behalten es.`,media_power:`Ein- oder ausschalten`,media_volume:`Lautstärke`,media_volume_up:`Lauter`,media_volume_down:`Leiser`,media_mute:`Stumm`,media_muted:`Stumm`,media_play:`Abspielen`,media_pause:`Pause`,media_previous:`Zurück`,media_next:`Weiter`,media_stop:`Stopp`,media_shuffle:`Zufällig`,media_repeat:`Wiederholen`,media_nothing:`Keine Wiedergabe`,media_current_source:`Aktuelle Quelle`,media_now_playing:`Wiedergabe`,media_audio_format:`Audioformat`,media_sound_mode:`Klangmodus`,media_decoder:`Decoder`,media_input_signal:`Eingangssignal`,media_source_channels:`Kanäle der Quelle`,media_sample_rate:`Abtastrate`,media_switches:`Steckdosen`,media_night:`Nachtmodus`,media_speakers:`Lautsprecher`,speaker_active:`Spielt`,speaker_silent:`Still`,speaker_unknown:`Unbekannt`,speaker_unpowered:`Ausgeschaltet`,speaker_FL:`Front links`,speaker_FR:`Front rechts`,speaker_C:`Center`,speaker_SL:`Surround links`,speaker_SR:`Surround rechts`,speaker_SBL:`Surround hinten links`,speaker_SBR:`Surround hinten rechts`,speaker_FHL:`Höhe vorne links`,speaker_FHR:`Höhe vorne rechts`,speaker_TML:`Decke Mitte links`,speaker_TMR:`Decke Mitte rechts`,speaker_RHL:`Höhe hinten links`,speaker_RHR:`Höhe hinten rechts`,speaker_SW1:`Subwoofer 1 (vorne)`,speaker_SW2:`Subwoofer 2 (vorne)`,speaker_SW3:`Subwoofer 3 (hinten)`,speaker_SW4:`Subwoofer 4 (hinten)`,media_players:`Weitere Player`,media_players_hint:`Was darüber spielt, z. B. die Streaming-Box und der Fernseher. Die Kachel zeigt, bei wem davon und beim Haupt-Player am meisten los ist; bei Gleichstand den früheren.`,media_power_entity:`Ein/Aus-Taste schaltet`,media_power_entity_hint:`Leer: den Haupt-Player.`,media_volume_entity:`Lautstärke von`,media_volume_entity_hint:`Der Player, dessen Lautstärke gezeigt und geändert wird. Leer: der Haupt-Player.`,media_volume_unit:`Lautstärke in`,media_volume_auto:`Automatisch (dB bei einem Denon-Receiver)`,media_volume_db:`Dezibel`,media_volume_percent:`Prozent`,media_presets:`Quellen-Voreinstellungen`,media_presets_hint:`In den Details: ein Tippen wechselt zur Quelle.`,add_media_preset:`Voreinstellung hinzufügen`,media_preset_kind:`Macht`,media_preset_source:`Eingang wählen`,media_preset_app:`App öffnen`,media_preset_run:`Skript oder Szene ausführen`,media_preset_value:`Eingang`,media_preset_app_id:`App`,media_preset_app_hint:`Auswählen oder das Paket eintippen (z. B. com.plexapp.android). Ein LG-Fernseher listet seine installierten Apps selbst: dafür „Eingang wählen“ nehmen.`,media_switches_title:`Überschrift der Steckdosen`,media_switches_hint:`Steckdosen, die in den Details geschaltet werden, z. B. die der Subwoofer.`,add_media_switch:`Steckdose hinzufügen`,media_switch_subs:`Versorgt die Subwoofer`,media_switch_subs_hint:`Im Raum als ausgeschaltet gezeichnet, solange sie aus ist.`,media_devices:`Geräte`,media_devices_hint:`Ihr Ein/Aus und was sie zeigen, in den Details.`,add_media_device:`Gerät hinzufügen`,media_device_info:`Was es zeigt`,media_device_info_hint:`Ein Sensor, z. B. „4K HDR“. Leer: sein Eingang.`,media_device_sources:`Eingänge zur Auswahl`,media_device_sources_hint:`Eine Auswahl neben dem Ein/Aus; ein Tipp auf den Rest schaltet es weiter.`,media_sources:`Eingänge`,media_night_entity:`Nachtmodus`,media_night_entity_hint:`Ein Schalter, Input Boolean oder Skript, das die Anlage leiser stellt.`,media_night_text:`Beschreibung des Nachtmodus`,media_sound_heading:`Ton`,media_mode_entity:`Klangmodus aus`,media_mode_entity_hint:`Leer: der des Lautstärke-Players, oder Denons Sensor, wo die HACS-Integration einen hat.`,media_format_entity:`Kanäle der Quelle aus`,media_format_entity_hint:`Ein Sensor wie „3/2/.1“ oder „5.1“. Bei Denons HACS-Integration von selbst gefunden.`,media_layout:`Lautsprecher im Raum`,media_layout_hint:`In den Details gezeichnet, leuchtend nach dem, was der Receiver spielt.`,media_layout_bed:`Auf Ohrhöhe`,media_layout_subs:`Subwoofer`,media_layout_heights:`Höhenlautsprecher`,media_sofa:`Sofa`,media_sofa_none:`Keines`,media_sofa_straight:`Gerade`,media_sofa_l_left:`L-Form, Liege links`,media_sofa_l_right:`L-Form, Liege rechts`,media_view_reset:`Zurück zur ersten Ansicht`,media_audio_info:`Audio`,media_listener:`Zuhörer zeigen`,media_walls:`Wände zeigen`,media_screen:`Auf dem Bildschirm`,media_screen_off:`Nichts`,media_screen_art:`Was gerade läuft`,media_screen_image:`Ein Bild`,media_screen_picture:`Bild auf dem Bildschirm`,media_screen_picture_hint:`Aus der Medienbibliothek von Home Assistant, z. B. das Logo deines Receiver-Herstellers.`,media_listener_hint:`Jemand in der Mitte des Sofas, wohin die Lautsprecher zielen.`,media_room_movable:`Raum von Hand drehen und verschieben`,media_room_movable_hint:`Ziehen dreht ihn; zwei Finger, Ziehen mit rechter Maustaste oder das Mausrad verschieben und zoomen.`,batteries:`Batterien`,batteries_critical:`{count} fast leer`,batteries_ok:`Alle in Ordnung`,batteries_none:`Keine Batterien gefunden`,batteries_none_critical:`Keine Batterie ist fast leer`,battery_low:`Schwach`,battery_fine:`In Ordnung`,batteries_enabled:`Batterien zeigen`,batteries_enabled_hint:`Jede Batterie, die Home Assistant kennt, von selbst gefunden -- auch später hinzugefügte.`,batteries_hide_when_ok:`Nur wenn eine fast leer ist`,batteries_hide_when_ok_hint:`Die Zeile ist ausgeblendet, solange alle Batterien in Ordnung sind.`,batteries_only_critical:`Nur fast leere auflisten`,batteries_only_critical_hint:`Das Popup lässt die vollen weg.`,batteries_threshold:`Fast leer ab`,batteries_threshold_hint:`Eine Batterie auf oder unter diesem Wert wird rot gezeigt.`,batteries_hidden:`Ausgelassen`,batteries_hidden_hint:`Batterien, die nicht gezeigt werden, z. B. die des Handys.`,system_buttons:`Aktionen`,system_buttons_hint:`Bis zu zwölf Buttons im Einstellungs-Popup: Home Assistant neu starten, Geräte ins Zigbee-Netz aufnehmen.`,add_system_button:`Aktion hinzufügen`,system_button_confirm:`Zum Bestätigen nochmal tippen`,system_button_confirm_option:`Zweites Tippen verlangen`,system_button_confirm_option_hint:`Für was nicht versehentlich passieren soll, wie ein Neustart.`,media_heights_front:`Höhenlautsprecher vorne`,media_heights_rear:`Höhenlautsprecher hinten`,media_mount_wall:`Regallautsprecher hoch an der Wand`,media_mount_ceiling:`Rund, in der Decke`,media_sub_output:`Subwoofer-Ausgang`,media_sub_output_hint:`Der Schalter des Receivers für seinen Subwoofer-Ausgang; bei Denons HACS-Integration von selbst gefunden. Aus, werden alle Subwoofer als ausgeschaltet gezeichnet.`,media_listener_sleeps:`Schläft, wenn alles aus ist`,media_listener_sleeps_hint:`Der Zuhörer legt sich aufs Sofa, solange Receiver und Fernseher aus sind.`,media_tv_entity:`Fernseher eingeschaltet`,media_tv_entity_hint:`Sein Ein/Aus lässt den Bildschirm im Raum leuchten. Leer: der des Receivers.`,media_screen_scale:`Bildgröße`,media_screen_scale_hint:`Wie viel des Bildschirms es einnimmt, der Rest bleibt blau.`,media_screen_fit:`Bildfüllung`,media_screen_fit_contain:`Ganzes Bild (Letterbox)`,media_screen_fit_cover:`Füllen, beschnitten`,media_screen_fit_stretch:`Strecken`,speaker_FWL:`Front Wide links`,speaker_FWR:`Front Wide rechts`,system_button_on_name:`Name wenn an`,system_button_off_name:`Name wenn aus`,system_button_names_hint:`Für einen Schalter: was der Button in jedem Zustand sagt, z. B. „Zigbee-Kopplung beenden“ und „Zigbee-Kopplung erlauben“. Leer: der Name.`,kiosk_preview:`Seitenleiste von Home Assistant`,kiosk_preview_hint_shown:`In diesem Tab sichtbar. Tippen blendet sie hier aus, wie der Kiosk-Modus.`,kiosk_preview_hint_hidden:`In diesem Tab ausgeblendet. Tippen zeigt sie wieder.`,fullscreen:`Vollbild`,fullscreen_on:`An. Tippen zum Verlassen.`,fullscreen_off:`Aus. Tippen, um den Bildschirm zu füllen.`,popup_close:`Popups schließen von selbst`,popup_close_hint:`Nach so langer Zeit ohne Berührung. Die PIN-Abfrage schließt sich immer nach einer halben Minute.`,popup_close_after:`Nach {minutes} Min.`,popup_close_never:`Nie`,hide_toasts:`Meldungen von Home Assistant ausblenden`,hide_toasts_hint:`Die Leiste unten, die z. B. sagt, dass eine Integration startet. Nur solange das Dashboard zu sehen ist; die anderen Seiten von Home Assistant zeigen sie weiter.`,update_available_badge:`Eine neue Version ist bereit: Dashboard neu laden`,media_extra:`Zusätzlicher Button`,media_extra_hint:`Ein weiterer Button oben rechts auf der Kachel, neben der Lautstärke, und in den Details unter den Steckdosen -- z. B. die automatische Lichtsteuerung des Raums.`,media_extra_heading:`Weiteres`,media_extra_title:`Überschrift in den Details`,media_extra_title_hint:`Über dem zusätzlichen Button, unter den Steckdosen. Leer: „Weiteres“.`,remote:`Fernbedienung`,remote_up:`Hoch`,remote_down:`Runter`,remote_left:`Links`,remote_right:`Rechts`,remote_back:`Zurück`,remote_home:`Startseite`,remote_menu:`Menü`,media_more:`Mehr in den Details`,media_more_hint:`Eigene Buttons und Auswahllisten für ein Select (Display-Helligkeit des Receivers, sein Klangmodus), unter der Überschrift des zusätzlichen Buttons. Nicht auf der Kachel.`,add_media_more:`Hinzufügen`,media_hide_controls_off:`Keine Steuerung auf der Kachel, wenn aus`,media_hide_controls_off_hint:`Zurück, Abspielen und Weiter fehlen, solange nichts läuft; die Details behalten sie.`,media_no_art:`Kein Albumcover von`,media_no_art_hint:`Player, deren Bild ignoriert wird -- etwa einer, der sein letztes Cover auch im Leerlauf weiterschickt. Auch der Haupt-Player.`,media_more_while:`Nur wenn das eingeschaltet ist`,media_more_while_hint:`Z. B. der Receiver, zu dem die Display-Helligkeit gehört. Leer: immer sichtbar.`,tile_dishwasher:`Geschirrspüler`,tile_dishwasher_hint:`Ein Geschirrspüler, über Home Connect oder einen Zwischenstecker, als solcher gezeichnet: was läuft, die Restzeit, Salz und Klarspüler.`,tile_washer:`Waschmaschine`,tile_washer_hint:`Eine Waschmaschine, über Home Connect oder einen Zwischenstecker, als solche gezeichnet: die Trommel dreht sich, Restzeit und Programm.`,tile_dryer:`Trockner`,tile_dryer_hint:`Ein Trockner, über Home Connect oder einen Zwischenstecker, als solcher gezeichnet: die Trommel dreht sich, Restzeit und Programm.`,appliance_ready:`Bereit`,appliance_delayed:`Startet später`,appliance_running:`Läuft`,appliance_paused:`Pausiert`,appliance_attention:`Braucht Aufmerksamkeit`,appliance_finished:`Fertig`,appliance_error:`Fehler`,appliance_aborting:`Wird abgebrochen`,appliance_left:`Noch {time}`,appliance_starts_at:`Startet um {time}`,appliance_done_at:`Fertig um {time}`,plug_program:`Programm {number}`,plug_phase_prewash:`Vorspülen`,plug_phase_wash:`Reinigen`,plug_phase_rinse:`Klarspülen`,plug_phase_drying:`Trocknen`,plug_running_for:`Läuft seit {time}`,plug_done_at:`Fertig um {time}`,plug_learning_hint:`Lernt: Ist ein Lauf dieses Programms einmal bis zum Ende gelaufen, kennt der nächste seine Restzeit.`,plug_new_hint:`Lernt: Nach dem ersten Lauf bis zum Ende kennt der nächste seine Restzeit.`,plug_recognised:`Erkannt`,plug_learned_from:`Aus {runs} Läufen gelernt`,plug_power_now:`Leistung jetzt`,plug_energy_run:`Dieser Lauf bisher`,plug_last_run:`Letzter Lauf`,plug_curve:`Leistung`,plug_expected:`Erwartet`,plug_this_run:`Dieser Lauf`,plug_elapsed:`Läuft seit`,appliance_door_open:`Tür offen`,appliance_needs_care:`Etwas nachzufüllen oder zu prüfen`,appliance_low_salt:`Salz nachfüllen`,appliance_low_rinse_aid:`Klarspüler nachfüllen`,appliance_low_idos1:`i-DOS 1 nachfüllen`,appliance_low_idos2:`i-DOS 2 nachfüllen`,appliance_program:`Programm`,appliance_power:`Ein/Aus`,appliance_start:`Starten`,appliance_pause:`Pausieren`,appliance_resume:`Fortsetzen`,appliance_abort:`Abbrechen`,appliance_controls:`Programmablauf`,appliance_options:`Optionen`,appliance_salt:`Salz`,appliance_rinse_aid:`Klarspüler`,appliance_temperature:`Temperatur`,appliance_spin:`Schleudern`,appliance_drying_target:`Trockenziel`,appliance_load:`Empfohlene Beladung`,appliance_energy:`Energie (Schätzung)`,appliance_water:`Wasser (Schätzung)`,appliance_starts:`Bisherige Starts`,appliance_level_full:`Voll`,appliance_level_low:`Fast leer`,appliance_level_empty:`Leer`,intercom_hide_f1:`Keine F1-Taste in den Details`,intercom_hide_call_guard:`Kein Concierge-Ruf in den Details`,intercom_hide_wifi:`Keine WLAN-Stärke in den Details`,intercom_hide_connection:`Kein Verbindungsstatus in den Details`,intercom_opened:`Geöffnet {time}`,intercom_waking:`Kamera wird geweckt…`,media_video_info:`Video`,media_video_input:`Video-Eingang`,media_video_output:`Video-Ausgang`,media_hdr:`HDR`,media_color_format:`Farbformat`,media_bit_depth:`Farbtiefe`,tile_music_assistant:`Music Assistant`,tile_music_assistant_hint:`Was läuft, mit Steuerung; in den Details die Mediathek, der Player zum Abspielen und der Partymodus mit Beitritts-Code.`,music_play_on:`Abspielen auf`,music_move_here:`Musik hierher verschieben`,music_add_to_queue:`Zur Warteschlange hinzufügen`,music_queue:`Warteschlange`,music_queue_empty:`Die Warteschlange ist leer`,music_up_next:`Als Nächstes · {count}`,music_play_from_here:`Ab hier abspielen`,music_play_next:`Als Nächstes abspielen`,music_remove_from_queue:`Aus der Warteschlange entfernen`,music_library:`Mediathek`,music_playlists:`Playlists`,music_albums:`Alben`,music_artists:`Interpreten`,music_tracks:`Titel`,music_radio:`Radio`,music_search:`In Music Assistant suchen`,music_loading:`Wird geladen…`,music_failed:`Music Assistant hat nicht geantwortet.`,music_nothing_found:`Nichts gefunden.`,music_party:`Party`,music_party_mode:`Partymodus`,music_party_on:`Gäste können beitreten`,music_party_switching:`Wird umgeschaltet…`,music_party_code:`Beitritts-Code`,music_party_scan:`Scannen und eigene Songs hinzufügen`,music_party_scan_hint:`Die Handykamera auf den Code richten: keine App, kein Konto.`,button_opens_music:`Music Assistant`,button_music:`Music-Assistant-Player`,button_music_hint:`Der Player für den Anfang. Die Taste öffnet die Details von Music Assistant direkt, wie ein Tipp auf seine Kachel.`,music_party_needs_token:`Braucht ein Admin-Token von Music Assistant in den Optionen der Integration`,music_party_no_plugin:`Das Party-Plugin von Music Assistant ist nicht eingerichtet`,music_party_failed:`Music Assistant hat die Änderung abgelehnt`,tile_music_party:`Partymodus`,tile_music_party_hint:`Der Partymodus von Music Assistant als Taste: ein Tipp schaltet ihn, eingeschaltet füllt der Beitritts-Code die Kachel, ein Doppeltipp zeigt ihn groß.`,music_party_start:`Partymodus starten`,music_party_karaoke:`Karaoke`,music_party_on_display:`Auf {name}`,music_party_show:`Party-Dashboard zeigen`,music_party_shown:`Zeigt das Party-Dashboard`,music_idle:`Bereit`,music_no_players:`Kein Music-Assistant-Player`,music_party_hide_when_idle:`Nur während Music Assistant spielt`,music_party_hide_when_idle_hint:`Die Kachel bleibt vom Dashboard weg, solange nichts spielt und keine Party läuft.`,music_party_stop:`Partymodus beenden`}};function G(e,t,n){let r=(W[e.split(`-`)[0]]??rd)[t]??rd[t]??t;if(n)for(let[e,t]of Object.entries(n))r=r.replaceAll(`{${e}}`,String(t));return r}function K(e){return I(t=>e?t.entities[e]:void 0)}function id(){return I(e=>e.connection)}function ad(e){return I(t=>e?t.entitiesRegistryDisplay[e]?.display_precision:void 0)}function q(){let e=I(e=>e.locale?.language),t=I(e=>e.config?.language);return e||t||navigator.language||`en`}function J(){let e=q();return(0,v.useCallback)((t,n)=>G(e,t,n),[e])}function od(){return I(e=>e.entities[`sun.sun`]?.state===`below_horizon`)}function sd(){return I(e=>e.helpers.joinHassUrl)}function Y(){let e=id();return(0,v.useCallback)(async(t,n,r,i,a=!1)=>{if(e)return e.sendMessagePromise({type:`call_service`,domain:t,service:n,service_data:r,target:i,...a?{return_response:!0}:{}})},[e])}function cd(e){return{light:`mdi:lightbulb`,switch:`mdi:toggle-switch-variant`,fan:`mdi:fan`,cover:`mdi:window-shutter`,climate:`mdi:thermostat`,media_player:`mdi:speaker`,lock:`mdi:lock`,vacuum:`mdi:robot-vacuum`,scene:`mdi:palette`,script:`mdi:script-text`,input_boolean:`mdi:toggle-switch-variant`,automation:`mdi:robot`,button:`mdi:gesture-tap-button`,sensor:`mdi:eye`,binary_sensor:`mdi:checkbox-blank-circle-outline`}[e.split(`.`)[0]]??`mdi:gesture-tap`}var ld=[`automation`,`button`,`climate`,`cover`,`fan`,`humidifier`,`input_boolean`,`input_button`,`light`,`media_player`,`remote`,`scene`,`script`,`siren`,`switch`,`vacuum`,`valve`];function ud(e){let t=e.split(`.`)[0];switch(t){case`scene`:case`script`:return[t,`turn_on`];case`button`:case`input_button`:return[t,`press`];case`lock`:return[t,`toggle`];case`cover`:return[t,`toggle`];case`automation`:case`fan`:case`input_boolean`:case`light`:case`switch`:case`media_player`:case`climate`:case`humidifier`:case`siren`:case`vacuum`:return[t,`toggle`];default:return[`homeassistant`,`toggle`]}}function dd(e,t,n,r){let i=id(),a=(0,v.useRef)({build:t,onEvent:n,onError:r});(0,v.useEffect)(()=>{a.current={build:t,onEvent:n,onError:r}}),(0,v.useEffect)(()=>{if(!i||e===null)return;let t,n=!1;return i.subscribeMessage(e=>a.current.onEvent(e),a.current.build(),{resubscribe:!0}).then(e=>{n?e():t=e}).catch(e=>a.current.onError?.(e)),()=>{n=!0,Promise.resolve(t?.()).catch(()=>void 0)}},[i,e])}var fd=!1,pd=!1,md=null,hd=null;function gd(){let e=pd&&(hd??fd);if(e!==md){if(!e&&md!==!0){md=e;return}md=e,window.dispatchEvent(new CustomEvent(`hass-kiosk-mode`,{detail:{enable:e}}))}}function _d(e){fd=e,gd()}function vd(e){pd=e,gd()}function yd(e){e.dispatchEvent(new CustomEvent(`hass-toggle-menu`,{bubbles:!0,composed:!0,detail:{open:!0}}))}function bd(){return md===!0}function xd(){return hd=!bd(),gd(),bd()}var Sd=`bwd-hide-toasts`,Cd=!1,wd=!1;function Td(){let e=document.querySelector(`home-assistant`)?.shadowRoot;if(!e)return;let t=e.getElementById(Sd);if(Cd&&wd&&!t){let t=document.createElement(`style`);t.id=Sd,t.textContent=`notification-manager { display: none !important; }`,e.append(t)}else!(Cd&&wd)&&t&&t.remove()}function Ed(e){Cd=e,Td()}function Dd(e){wd=e,Td()}var Od=`better-wall-dashboard-sidebar`,kd=`#sidebar-notifications { display: none !important; }`;function Ad(){return((document.querySelector(`home-assistant`)?.shadowRoot)?.querySelector(`home-assistant-main`)?.shadowRoot)?.querySelector(`ha-sidebar`)?.shadowRoot??null}function jd(e){let t=Ad();if(!t)return;let n=t.getElementById(Od);if(e&&!n){let e=document.createElement(`style`);e.id=Od,e.textContent=kd,t.append(e)}e||n?.remove()}var Md=null;function Nd(e){Md=e}function Pd(){return Md}function Fd(e=Pd()){if(!e)return null;try{return new URL(e).searchParams.get(`v`)}catch{return null}}function Id(e,t){try{let{pathname:n}=new URL(e);return n.startsWith(t)?!0:!(n.split(`/`).pop()??``).includes(`.`)}catch{return!1}}async function Ld(e,t=`/better_wall_dashboard/`){if(e)try{if(!(await fetch(e,{cache:`reload`})).ok)return`missing`}catch{return`missing`}try{if(`caches`in window)for(let e of await caches.keys()){let n=await caches.open(e);for(let e of await n.keys())Id(e.url,t)&&await n.delete(e)}await(await navigator.serviceWorker?.getRegistration())?.update()}catch{}return window.location.reload(),`reloading`}var Rd=(0,v.createContext)({view:null,error:null,preview:()=>void 0,previewing:null}),zd=`better-wall-dashboard:preview`;function Bd(){try{return new URLSearchParams(window.location.search).get(`dashboard`)||window.localStorage.getItem(zd)}catch{return null}}function Vd(e){try{e?window.localStorage.setItem(zd,e):window.localStorage.removeItem(zd)}catch{}}var Hd=({children:e})=>{let[t,n]=(0,v.useState)(null),[r,i]=(0,v.useState)(null),[a,o]=(0,v.useState)(Bd);dd(a??``,()=>({type:`better_wall_dashboard/subscribe`,dashboard:a}),e=>{if(`reload`in e){Ld(Pd());return}i(null),n(e)},e=>i(e.code??e.message??`error`)),(0,v.useEffect)(()=>{_d(!!t?.kiosk)},[t?.kiosk]),(0,v.useEffect)(()=>{Ed(!!t?.dashboard.hide_toasts)},[t?.dashboard.hide_toasts]),(0,v.useEffect)(()=>{jd(!!t?.sidebar_only)},[t?.sidebar_only]);let s=(0,v.useCallback)(e=>{Vd(e),o(e)},[]),c=(0,v.useMemo)(()=>({view:t,error:r,preview:s,previewing:a}),[t,r,s,a]);return(0,C.jsx)(Rd.Provider,{value:c,children:e})},Ud=({view:e,focusPage:t,children:n})=>{let r=(0,v.useMemo)(()=>({view:e,error:null,preview:()=>void 0,previewing:null,focusPage:t}),[e,t]);return(0,C.jsx)(Rd.Provider,{value:r,children:n})};function Wd(){return(0,v.useContext)(Rd)}function Gd(){let{view:e}=(0,v.useContext)(Rd);if(!e)throw Error(`useDashboard() before the dashboard has loaded`);return e.dashboard}function Kd(e){let t=1/0,n=1/0;for(let r of e)r.width<=0||r.height<=0||r.columns<1||r.rows<1||(t=Math.min(t,(r.width-(r.columns-1)*r.gap)/r.columns),n=Math.min(n,(r.height-(r.rows-1)*r.gap)/r.rows));return!Number.isFinite(t)||!Number.isFinite(n)||t<=0||n<=0?null:(t=Math.min(t,n*1),n=Math.min(n,t*1),{width:Math.floor(t),height:Math.floor(n)})}function qd(e,t,n,r,i=0){let a=(Math.abs(t)>n*.12||Math.abs(i)>.5)&&t!==0?e+(t<0?1:-1):e;return Math.max(0,Math.min(r-1,a))}function Jd(e,t,n=0){return!(Math.abs(e)>t/3||Math.abs(n)>.6&&Math.abs(e)>24)||e===0?0:e<0?-1:1}function Yd(e,t){let n=e.composedPath()[0];if(!(n instanceof Element))return!1;let r=n.closest(`dialog`);return r!==null&&t.contains(r)&&!r.contains(t)}function Xd(e,t){let n=e.target,r=e.currentTarget;if(!n||!r)return!1;let i=n.closest(t);if(i&&r.contains(i))return!0;let a=n.closest(`dialog`);return a!==null&&!a.contains(r)}function Zd(e,t){(0,v.useEffect)(()=>{let n=e.current;if(!n)return;let r=null,i=0,a=e=>{e.stopPropagation(),e.preventDefault()},o=e=>{e.pointerType===`mouse`&&e.button===0&&(Yd(e,n)||(r={id:e.pointerId,x:e.clientX,left:n.scrollLeft,moved:!1,lastX:e.clientX,lastT:e.timeStamp,velocity:0}))},s=e=>{if(!r||e.pointerId!==r.id)return;if(e.buttons===0){c(e);return}let t=e.clientX-r.x;if(!r.moved){if(Math.abs(t)<6)return;r.moved=!0,i+=1,n.setPointerCapture(r.id),n.style.scrollSnapType=`none`,n.style.cursor=`grabbing`}let a=e.timeStamp-r.lastT;a>0&&(r.velocity=(e.clientX-r.lastX)/a),r.lastX=e.clientX,r.lastT=e.timeStamp,n.scrollLeft=r.left-t},c=e=>{if(!r||e.pointerId!==r.id)return;let o=r;if(r=null,!o.moved)return;n.style.cursor=``,n.addEventListener(`click`,a,{capture:!0,once:!0}),window.setTimeout(()=>n.removeEventListener(`click`,a,{capture:!0}),0);let s=n.clientWidth,c=qd(Math.round(o.left/s),e.clientX-o.x,s,t,o.velocity),l=i,u=()=>{l!==i||r?.moved||(n.style.scrollSnapType=``)};n.addEventListener(`scrollend`,u,{once:!0}),window.setTimeout(u,700),n.scrollTo({left:c*s,behavior:`smooth`})},l=e=>e.preventDefault();return n.addEventListener(`pointerdown`,o),n.addEventListener(`pointermove`,s),n.addEventListener(`pointerup`,c),n.addEventListener(`pointercancel`,c),n.addEventListener(`dragstart`,l),()=>{n.removeEventListener(`pointerdown`,o),n.removeEventListener(`pointermove`,s),n.removeEventListener(`pointerup`,c),n.removeEventListener(`pointercancel`,c),n.removeEventListener(`dragstart`,l)}},[e,t])}var Qd=H.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: ${({$size:e})=>e??`1em`};
  height: ${({$size:e})=>e??`1em`};
  color: ${({$color:e})=>e??`inherit`};
  --mdc-icon-size: ${({$size:e})=>e??`1em`};
  /* ha-icon is inline: its line box would sit the glyph on the text
     baseline, low and to the left of the circle it is meant to fill. */
  line-height: 0;
  transition:
    color 0.3s ease-in-out,
    opacity 0.3s ease-in-out;

  ha-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
  }

  svg {
    width: 100%;
    height: 100%;
    display: block;
  }
`,X=(0,v.memo)(({icon:e,size:t,color:n,className:r})=>{let i=typeof customElements<`u`&&customElements.get(`ha-icon`);return(0,C.jsx)(Qd,{$size:t,$color:n,className:r,children:i?(0,C.jsx)(`ha-icon`,{icon:e}):(0,C.jsx)(xo,{icon:e})})});function $d(e,t){let n=e.split(`.`)[0];return n===`input_number`||n===`number`||n===`counter`?!0:n===`sensor`?Number.isFinite(Number(t.state))&&t.state!==``?!0:`state_class`in t.attributes:!1}function ef(e,t){let n=new Set;for(let[r,i]of Object.entries(e)){if(!r.startsWith(`sensor.`)||t(r)!==`adaptive_cover_pro`)continue;let e=i.attributes.actual_positions;e&&typeof e==`object`&&Object.keys(e).forEach(e=>n.add(e))}return[...n].sort()}var tf=new Set([`unavailable`,`unknown`,``]);function nf(e){return e!=null&&!tf.has(e)}function rf(e){if(!nf(e))return null;let t=Number(e);return Number.isFinite(t)?t:null}var af=new Set([`de`,`fr`,`cs`,`da`,`fi`,`nb`,`no`,`pl`,`ru`,`sk`,`sv`,`uk`,`es`,`bg`]);function of(e,t){return!e||e===`°`?``:e===`%`?af.has(t.split(`-`)[0])?` `:``:` `}function sf(e,t,n=1,r=0){return new Intl.NumberFormat(t,{maximumFractionDigits:n,minimumFractionDigits:Math.min(r,n)}).format(e)}function cf(e,t,n,r){let i=rf(e);if(i===null)return nf(e)?e:`–`;let a=sf(i,n,r??1,r??0);return t?`${a}${of(t,n)}${t}`:a}function lf(e,t){let n=Math.max(0,Math.round(e)),r=Math.floor(n/60),i=n%60,a=(e,n)=>new Intl.NumberFormat(t,{style:`unit`,unit:n,unitDisplay:`short`}).format(e);return r?i?`${a(r,`hour`)} ${a(i,`minute`)}`:a(r,`hour`):a(i,`minute`)}function uf(e,t){let n=rf(e);if(n===null)return null;switch(t){case`s`:return n/60;case`h`:return n*60;case`d`:return n*1440;default:return n}}function df(e,t,n){return new Intl.DateTimeFormat(t,{hour:`2-digit`,minute:`2-digit`,hour12:n}).format(e)}function ff(e,t){return new Intl.DateTimeFormat(t,{day:`2-digit`,month:`2-digit`,year:`numeric`}).format(e)}function pf(e,t,n=`short`){return new Intl.DateTimeFormat(t,{weekday:n}).format(e).replace(/\.$/,``)}function Z(e,t,n=Date.now()){let r=Math.round((e.getTime()-n)/1e3),i=new Intl.RelativeTimeFormat(t,{numeric:`auto`}),a=Math.abs(r);return a<60?i.format(r,`second`):a<3600?i.format(Math.round(r/60),`minute`):a<86400?i.format(Math.round(r/3600),`hour`):i.format(Math.round(r/86400),`day`)}function mf(e){let t=new Date(e);return t.setHours(0,0,0,0),t}function hf(e,t){let n=new Date(e);return n.setDate(n.getDate()+t),n}function gf(e){return e===`unavailable`?`unavailable`:e===`unknown`?`unknown`:null}var _f=V`
  background-image:
    radial-gradient(120px circle at var(--glow-x, 50%) var(--glow-y, 50%), rgba(255, 255, 255, 0.06), rgba(255, 255, 255, 0)),
    var(--own-sheen, none);
`,vf=(e,t)=>V`
  /* Marks it as one that glows, for the wave a press sends out (glow.ts). */
  --glow: 1;
  transition: background-color 0.2s ease;

  @media (hover: hover) {
    &:hover:enabled {
      background-color: ${e};
      ${_f}
    }
  }

  &:active:enabled {
    background-color: ${t};
  }
`,yf=e=>V`
  --glow: 1;
  transition: background-color 0.2s ease;

  @media (hover: hover) {
    &:hover {
      background-color: ${e};
      ${_f}
    }
  }
`,bf=(e,t=0)=>V`
  background-color: ${e};
  /* The sheen is a fixed size from the top left corner, not a share of the
     surface: stretched over the tall sidebar, a proportional one made it
     lighter than the tiles beside it. */
  /* Through a variable, so a hovered surface can lay the pointer's glow
     over its sheen (see interaction.ts). Not inherited: see glow.ts. */
  --own-sheen: radial-gradient(circle at 0 0, rgba(255, 255, 255, 0.075), rgba(255, 255, 255, 0) 190px);
  background-image: var(--own-sheen);
  ${t?`backdrop-filter: blur(${t}px) saturate(140%); -webkit-backdrop-filter: blur(${t}px) saturate(140%);`:``}
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.1),
    0 4px 16px rgba(0, 0, 0, 0.28);
  box-sizing: border-box;
`,xf=bf(`rgba(255, 255, 255, 0.035)`),Sf=V`
  border-radius: ${U(1.1)};
  ${xf}

  &[data-on='true'] {
    background-color: ${({theme:e})=>e.card.on};
    --own-sheen: radial-gradient(
      circle at 0 0,
      color-mix(in srgb, var(--on-color, ${({theme:e})=>e.colors.warm}) 24%, transparent),
      transparent 190px
    );
  }
`,Cf=V`
  ${({theme:e})=>vf(e.bubble.background,e.bubble.hover)}
  /* A double tap opens a light: it must not zoom the page instead. */
  touch-action: manipulation;
`,wf=H.div`
  position: relative;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  ${Sf}
  overflow: hidden;
`,Tf=300;function Ef(e,t){let n=(0,v.useRef)(0);return(0,v.useEffect)(()=>()=>window.clearTimeout(n.current),[]),()=>{if(!t){e();return}if(n.current){window.clearTimeout(n.current),n.current=0,t();return}n.current=window.setTimeout(()=>{n.current=0,e()},Tf)}}function Df(e){let t=e/100,n=e=>Math.round(Math.min(255,Math.max(0,e))),r=t<=66?255:329.698727446*(t-60)**-.1332047592,i=t<=66?99.4708025861*Math.log(t)-161.1195681661:288.1221695283*(t-60)**-.0755148492,a=t>=66?255:t<=19?0:138.5177312231*Math.log(t-10)-305.0447927307;return[n(r),n(i),n(a)]}function Of(e){let t=e.rgb_color??(e.color_temp_kelvin?Df(e.color_temp_kelvin):null);return t?`rgb(${t.join(`, `)})`:void 0}function kf(e,t){return e&&t?Math.round(t/255*100):0}var Af=new Set([`hs`,`xy`,`rgb`,`rgbw`,`rgbww`]);function jf(e){let t=e??[];return{brightness:t.some(e=>e!==`onoff`),color:t.some(e=>Af.has(e)),temperature:t.includes(`color_temp`)}}function Mf(e,t,n){let r=(Math.atan2(t,e)*180/Math.PI+360)%360,i=Math.min(1,Math.hypot(e,t)/n)*100;return[Math.round(r),Math.round(i)]}function Nf([e,t],n){let r=e*Math.PI/180,i=Math.min(100,Math.max(0,t))/100*n;return{x:Math.cos(r)*i,y:Math.sin(r)*i}}function Pf(e,t,n){let r=n-Math.min(1,Math.max(0,e))*(n-t);return Math.min(n,Math.max(t,Math.round(r/50)*50))}function Ff(e,t,n){return n<=t?.5:Math.min(1,Math.max(0,(n-e)/(n-t)))}function If([e,t]){let n=t/100,r=t=>{let r=(t+e/60)%6;return Math.round(255*(1-n*Math.max(0,Math.min(r,4-r,1))))};return[r(5),r(3),r(1)]}var Lf=[2e3,2700,4e3,6500],Rf=[[127,172,255],[215,150,255],[255,158,243],[255,110,84]],zf=(0,v.createContext)(12e4),Bf=(0,v.createContext)(!1),Vf=(0,v.createContext)(null),Q=m(),Hf=ed`
  from { opacity: 0; transform: translateY(${U(3)}) scale(0.98); }
  to { opacity: 1; transform: none; }
`,Uf=ed`
  from { opacity: 1; transform: none; }
  to { opacity: 0; transform: translateY(${U(2)}) scale(0.98); }
`,Wf=ed`
  from { opacity: 0; }
  to { opacity: 1; }
`,Gf=ed`
  from { opacity: 1; }
  to { opacity: 0; }
`,Kf=H.dialog`
  /* The dialog is in the top layer, so none of this is relative to the
     dashboard: no transformed ancestor can offset it and no stacking context
     can bury it. */
  width: ${({$width:e,$full:t})=>t?`calc(100vw - 32px)`:`min(calc(100vw - 32px), ${U(e)})`};
  max-width: ${({$full:e})=>e?`1600px`:`none`};
  /* fit-content, not auto: a modal dialog is positioned with inset: 0, and
     height: auto would stretch it from top to bottom whatever it holds. */
  height: ${({$full:e})=>e?`calc(100dvh - 32px)`:`fit-content`};
  max-height: ${({$full:e})=>e?`none`:`min(calc(100dvh - 32px), 92dvh)`};
  padding: 0;
  border-radius: ${U(1.8)};
  ${bf(`rgba(24, 24, 28, 0.62)`,28)}
  /* Lifted further than a tile: it floats over the dashboard. */
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.1),
    0 ${U(1)} ${U(4)} rgba(0, 0, 0, 0.5);
  color: ${({theme:e})=>e.text.primary};
  font-family: ${({theme:e})=>e.font};
  overflow: hidden;
  /* Its own rule: a modal dialog does not take the dashboard's -- its text
     came out selectable by a long press. */
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;

  /* Showing something that is on: the corner shine of a tile that is on,
     in its colour (--on-color), spread for the bigger glass. */
  &[data-on='true'] {
    --own-sheen: radial-gradient(circle at 0 0, color-mix(in srgb, var(--on-color) 22%, transparent), transparent 360px);
  }

  &[open] {
    display: flex;
    flex-direction: column;
    animation: ${Hf} 0.28s cubic-bezier(0.215, 0.61, 0.355, 1);
  }

  &:focus {
    outline: none;
  }

  &::backdrop {
    background: ${({theme:e})=>e.popup.backdrop};
  }

  &[open]::backdrop {
    animation: ${Wf} 0.28s ease-out;
  }

  /* On its way out (Popup sets it, then closes when this ends): nothing in
     it takes a tap any more. */
  &[data-closing] {
    animation: ${Uf} ${200}ms ease-in forwards;
    pointer-events: none;
  }

  &[data-closing]::backdrop {
    animation: ${Gf} ${200}ms ease-in forwards;
  }

  /* Opened over another popup (popupStack): the page is dimmed already, so
     its backdrop only takes the tap that closes it ... */
  &[data-nested]::backdrop {
    background: transparent;
  }

  /* ... and the popup it covers dims instead, as the page beneath it is.
     A filter only while covered: one there always would make the popup the
     box its fixed-position content (a graph's tooltip) is placed in. */
  transition: filter 0.25s ease;

  &[data-covered] {
    filter: brightness(0.45);
  }

  /* In the editor's preview (popupPlacement): within the tablet's frame, at
     its size -- percentages of the frame, not the editor's window. */
  &[data-inline] {
    position: fixed;
    inset: 0;
    margin: auto;
    z-index: 20;
    width: ${({$width:e,$full:t})=>t?`calc(100% - 32px)`:`min(calc(100% - 32px), ${U(e)})`};
    max-width: none;
    height: ${({$full:e})=>e?`calc(100% - 32px)`:`fit-content`};
    max-height: calc(100% - 32px);
  }

  /* A filter would make a covered one the frame its own popup is placed in; its backdrop dims it instead. */
  &[data-inline][data-covered] {
    filter: none;
  }
`,qf=H.div`
  position: fixed;
  inset: 0;
  z-index: 20;
  background: ${({theme:e})=>e.popup.backdrop};
  animation: ${Wf} 0.28s ease-out;

  &[data-closing] {
    animation: ${Gf} ${200}ms ease-in forwards;
  }
`,Jf=H.header`
  display: flex;
  align-items: center;
  gap: ${U(.8)};
  padding: ${U(1.2)} ${U(1.2)} ${U(.8)} ${U(1.4)};
  flex-shrink: 0;
`,Yf=H.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: ${U(3.2)};
  height: ${U(3.2)};
  border-radius: 50%;
  background: ${({theme:e})=>e.bubble.icon};
  font-size: ${U(1.7)};
  color: ${({$color:e})=>e??`inherit`};
  flex-shrink: 0;
`,Xf=H.div`
  flex: 1;
  min-width: 0;

  h2 {
    margin: 0;
    font-size: ${U(1.5)};
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  p {
    font-size: ${U(1)};
    color: ${({theme:e})=>e.text.secondary};
    margin-top: ${U(.15)};
  }
`,Zf=H.button`
  width: ${U(3.4)};
  height: ${U(3.4)};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${U(1.8)};
  flex-shrink: 0;
  ${({theme:e})=>vf(e.bubble.background,e.bubble.pressed)}
`,Qf=H.div`
  flex: 1;
  padding: ${U(.4)} ${U(1.4)} ${U(1.6)};
  font-size: ${U(1.05)};
  overflow-y: ${({$fixed:e})=>e?`hidden`:`auto`};
  /* Vertical only: a notification swiped away slides past the edge, and
     would otherwise give the body a horizontal scrollbar. */
  overflow-x: hidden;
  overscroll-behavior: contain;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: ${U(.7)};

  /* Sections keep their size and the body scrolls. A child with its own
     overflow -- the hourly forecast strip -- would otherwise be allowed to
     shrink below its content, and did, to a sliver. */
  > * {
    flex-shrink: 0;
  }
`,$f=H.div`
  ${Qf} > & {
    flex: 0 1 auto;
  }

  min-height: ${U(6)};
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`,ep=[];function tp(){ep.forEach((e,t)=>{e.toggleAttribute(`data-nested`,t>0),e.toggleAttribute(`data-covered`,t<ep.length-1)})}function np(e){ep.includes(e)||ep.push(e),tp()}function rp(e){let t=ep.indexOf(e);t>=0&&ep.splice(t,1),e.removeAttribute(`data-covered`),tp()}function ip(e){rp(e),e.removeAttribute(`data-nested`)}var ap=({open:e,onClose:t,title:n,subtitle:r,icon:i,iconColor:a,glow:o,width:s=50,idleMs:c,full:l=!1,fixedBody:u=!1,actions:d,children:f})=>{let p=(0,v.useRef)(null),m=J(),h=(0,v.useContext)(zf),g=(0,v.useContext)(Bf),_=(0,v.useContext)(Vf),y=c??h,[b,x]=(0,v.useState)(e);e&&!b&&x(!0),(0,v.useEffect)(()=>{let t=p.current;if(t&&(e&&!t.open&&t.isConnected&&(t.setAttribute(`autofocus`,``),g?t.show():t.showModal(),np(t)),!e&&t.open&&!(`closing`in t.dataset))){t.dataset.closing=``,rp(t);let e=!1,n=()=>{e||(e=!0,t.removeEventListener(`animationend`,r),delete t.dataset.closing,t.close(),ip(t),t.getRootNode().activeElement?.blur(),x(!1))},r=e=>e.target===t&&n();t.addEventListener(`animationend`,r),window.setTimeout(n,300)}}),(0,v.useEffect)(()=>{let e=p.current;return()=>{e&&ip(e)}},[]),(0,v.useEffect)(()=>{let n=p.current;if(!e||!n||!y)return;let r=window.setTimeout(t,y),i=()=>{window.clearTimeout(r),r=window.setTimeout(t,y)};return n.addEventListener(`pointerdown`,i),n.addEventListener(`keydown`,i),n.addEventListener(`scroll`,i,!0),()=>{window.clearTimeout(r),n.removeEventListener(`pointerdown`,i),n.removeEventListener(`keydown`,i),n.removeEventListener(`scroll`,i,!0)}},[e,y,t]);let S=(0,C.jsxs)(C.Fragment,{children:[g&&b&&(0,C.jsx)(qf,{"data-closing":e?void 0:``,onClick:t}),(0,C.jsx)(Kf,{ref:p,"data-inline":g||void 0,tabIndex:-1,$width:s,$full:l,"data-on":!!o,style:o?{"--on-color":o}:void 0,onClose:n=>n.target===n.currentTarget&&e&&t(),onCancel:e=>{e.target===e.currentTarget&&(e.preventDefault(),t())},onClick:e=>{e.target===e.currentTarget&&t()},children:b&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(Jf,{children:[i&&(0,C.jsx)(Yf,{$color:a,children:(0,C.jsx)(X,{icon:i})}),(0,C.jsxs)(Xf,{children:[(0,C.jsx)(`h2`,{children:n}),r&&(0,C.jsx)(`p`,{children:r})]}),d,(0,C.jsx)(Zf,{type:`button`,onClick:t,"aria-label":m(`close`),children:(0,C.jsx)(X,{icon:`mdi:close`})})]}),(0,C.jsx)(Qf,{$fixed:u,children:f})]})})]});return g&&_?(0,Q.createPortal)(S,_):S},op=H.button`
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  min-width: 0;
  height: ${U(3.4)};
  border-radius: ${U(1.7)};
  background-color: ${({theme:e,$background:t})=>t??e.bubble.background};
  overflow: hidden;
  /* A bubble that is part of a bigger button -- a graph card's header -- keeps that button's hand. */
  cursor: ${({$interactive:e})=>e?`pointer`:`inherit`};
  ${({$interactive:e,theme:t})=>e&&vf(t.bubble.hover,t.bubble.pressed)}

  /* What it switches is on: as a tile that is on, a shade clearer, with a
     shine in its icon's colour (--on-color) -- from the left, the pill's
     round end, where the tile's comes from its corner. */
  &[data-on='true'] {
    background-color: ${({theme:e})=>e.bubble.on};
    /* Most of the way along the pill, so on reads at a glance. */
    --own-sheen: radial-gradient(ellipse 85% 180% at 0 50%, color-mix(in srgb, var(--on-color, #fff) 22%, transparent), transparent);
    background-image: var(--own-sheen);
  }
`,sp=H.span`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: ${U(2.5)};
  height: ${U(2.5)};
  margin: ${U(.4)};
  border-radius: 50%;
  background-color: ${({theme:e})=>e.bubble.icon};
  overflow: hidden;
  font-size: ${U(1.35)};
  color: ${({theme:e,$color:t})=>t??e.text.primary};
  opacity: ${({$active:e})=>e?1:.6};
  transition:
    opacity 0.3s ease-in-out,
    color 0.3s ease-in-out;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`,cp=H.span`
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
  flex: 1;
  margin: 0 ${U(1)} 0 ${U(.25)};
  line-height: 1.35;
  pointer-events: none;
`,lp=H.span`
  font-size: ${U(.95)};
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,up=H.span`
  font-size: ${U(.88)};
  opacity: 0.7;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,dp=H.span`
  display: flex;
  align-items: center;
  gap: ${U(.3)};
  margin-right: ${U(.8)};
  font-size: ${U(.8)};
  color: ${({theme:e})=>e.text.secondary};
  flex-shrink: 0;
`,$=(0,v.memo)(({name:e,state:t,icon:n,picture:r,active:i=!0,iconColor:a,lit:o=!1,background:s,trailing:c,onClick:l,className:u})=>(0,C.jsxs)(op,{as:l?`button`:`span`,type:l?`button`:void 0,onClick:l,$interactive:!!l,$background:s,"data-on":o,style:o&&a?{"--on-color":a}:void 0,className:u,children:[(0,C.jsx)(sp,{$active:i||!!r,$color:a,children:r?(0,C.jsx)(`img`,{src:r,alt:``}):n?(0,C.jsx)(X,{icon:n}):null}),(0,C.jsxs)(cp,{children:[(0,C.jsx)(lp,{children:e}),t!=null&&t!==``&&(0,C.jsx)(up,{children:t})]}),c&&(0,C.jsx)(dp,{children:c})]}));function fp(e,t,n){let r=(0,v.useRef)(null),[i,a]=(0,v.useState)(null),[o,s]=(0,v.useState)(!1),c=(0,v.useRef)({pick:e,onRelease:t}),l=(0,v.useRef)(n);return(0,v.useEffect)(()=>{c.current={pick:e,onRelease:t},l.current=n}),(0,v.useEffect)(()=>{let e=r.current;if(!e)return;let t=null,n,i=0,o=t=>{n=c.current.pick(t,e.getBoundingClientRect()),a({value:n,since:l.current})},u=n=>{n.button===0&&(n.stopPropagation(),t=n.pointerId,e.setPointerCapture(t),window.clearTimeout(i),o(n),s(!0))},d=e=>{e.pointerId===t&&o(e)},f=e=>{e.pointerId===t&&n!==void 0&&(t=null,s(!1),a({value:n,since:l.current}),c.current.onRelease(n),i=window.setTimeout(()=>a(null),4e3))},p=e=>{e.pointerId===t&&(t=null,s(!1),a(null))};return e.addEventListener(`pointerdown`,u),e.addEventListener(`pointermove`,d),e.addEventListener(`pointerup`,f),e.addEventListener(`pointercancel`,p),()=>{window.clearTimeout(i),e.removeEventListener(`pointerdown`,u),e.removeEventListener(`pointermove`,d),e.removeEventListener(`pointerup`,f),e.removeEventListener(`pointercancel`,p)}},[]),{ref:r,value:i&&(o||i.since===n)?i.value:null,dragging:o}}function pp(e,t,n){let r=n===`x`?(e.clientX-t.left)/t.width:(t.bottom-e.clientY)/t.height;return Math.min(1,Math.max(0,r))}var mp=H.div`
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  height: ${({$height:e})=>U(e)};
  border-radius: ${({$height:e})=>U(e/2)};
  background: ${({theme:e})=>e.bubble.icon};
  overflow: hidden;
  cursor: pointer;
  /* The bar takes the finger, or the page would swipe instead. */
  touch-action: none;

  &:focus-visible {
    outline: 2px solid ${({theme:e})=>e.colors.accent};
  }

  .fill {
    position: absolute;
    inset: 0 auto 0 0;
    background: color-mix(in srgb, ${({$color:e})=>e} 45%, transparent);
    transition: width 0.3s ease;
  }

  &[data-dragging='true'] .fill {
    transition: none;
  }

  /* A grip at the end of the fill, so the level reads as something to drag. */
  .fill::after {
    content: '';
    position: absolute;
    top: 30%;
    bottom: 30%;
    right: ${U(.6)};
    width: ${U(.25)};
    border-radius: ${U(.2)};
    background: ${({$color:e})=>e};
  }

  .fill[data-empty='true']::after {
    display: none;
  }

  /* The number only while dragging, as Better Lighting's card has it. */
  .value {
    position: absolute;
    right: ${U(1.2)};
    top: 50%;
    transform: translateY(-50%);
    font-size: ${U(.95)};
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    pointer-events: none;
  }
`,hp=(0,v.memo)(({percent:e,color:t,label:n,reported:r,onChange:i,height:a=2.8})=>{let{ref:o,value:s,dragging:c}=fp((e,t)=>Math.max(1,Math.round(pp(e,t,`x`)*100)),i,r),l=s??e;return(0,C.jsxs)(mp,{ref:o,$color:t,$height:a,role:`slider`,tabIndex:0,"aria-label":n,"aria-valuemin":1,"aria-valuemax":100,"aria-valuenow":l,"data-dragging":c,onKeyDown:e=>{(e.key===`ArrowRight`||e.key===`ArrowUp`)&&i(Math.min(100,l+5)),(e.key===`ArrowLeft`||e.key===`ArrowDown`)&&i(Math.max(1,l-5))},children:[(0,C.jsx)(`span`,{className:`fill`,"data-empty":l===0,style:{width:`${l}%`}}),c&&(0,C.jsxs)(`span`,{className:`value`,children:[l,` %`]})]})}),gp=21,_p=H.div`
  position: relative;
  width: ${U(8.6)};
  height: ${U(gp)};
  border-radius: ${U(2.6)};
  background: ${({theme:e})=>e.bubble.icon};
  overflow: hidden;
  cursor: pointer;
  /* The column takes the finger, or the popup would scroll instead. */
  touch-action: none;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.06);

  &:focus-visible {
    outline: 2px solid ${({theme:e})=>e.colors.accent};
  }

  .fill {
    position: absolute;
    inset: auto 0 0 0;
    background: color-mix(in srgb, ${({$color:e})=>e} 55%, transparent);
    transition: height 0.3s ease;
  }

  &[data-dragging='true'] .fill,
  &[data-dragging='true'] .marker {
    transition: none;
  }

  /* A grip at the top of the fill, so the level reads as something to drag. */
  .fill::after {
    content: '';
    position: absolute;
    top: ${U(.9)};
    left: 36%;
    right: 36%;
    height: ${U(.3)};
    border-radius: ${U(.2)};
    background: ${({$color:e})=>e};
  }

  .fill[data-empty='true']::after {
    display: none;
  }

  /* On the white: a bar across it where it is set. */
  .marker {
    position: absolute;
    left: ${U(1.2)};
    right: ${U(1.2)};
    height: ${U(.5)};
    border-radius: ${U(.3)};
    background: #fff;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.45);
    transform: translateY(50%);
    transition: bottom 0.3s ease;
  }
`,vp=H.div`
  position: relative;
  width: ${U(gp)};
  height: ${U(gp)};
  border-radius: 50%;
  /* White in the middle over the hues, red to the right and on clockwise. */
  background:
    radial-gradient(circle closest-side, #fff, rgba(255, 255, 255, 0)), conic-gradient(from 90deg, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
  cursor: pointer;
  touch-action: none;

  .marker {
    position: absolute;
    width: ${U(2.2)};
    height: ${U(2.2)};
    border-radius: 50%;
    border: 3px solid #fff;
    box-shadow: 0 1px 6px rgba(0, 0, 0, 0.5);
    box-sizing: border-box;
    transform: translate(-50%, -50%);
    pointer-events: none;
  }
`,yp=(0,v.memo)(({label:e,reported:t,percent:n,color:r,min:i=1,onChange:a})=>{let{ref:o,value:s,dragging:c}=fp((e,t)=>Math.max(i,Math.round(pp(e,t,`y`)*100)),a,t),l=s??n;return(0,C.jsx)(_p,{ref:o,$color:r,role:`slider`,tabIndex:0,"aria-label":e,"aria-orientation":`vertical`,"aria-valuemin":i,"aria-valuemax":100,"aria-valuenow":l,"data-dragging":c,onKeyDown:e=>{(e.key===`ArrowUp`||e.key===`ArrowRight`)&&a(Math.min(100,l+5)),(e.key===`ArrowDown`||e.key===`ArrowLeft`)&&a(Math.max(i,l-5))},children:(0,C.jsx)(`span`,{className:`fill`,"data-empty":l===0,style:{height:`${l}%`}})})}),bp=(0,v.memo)(({label:e,reported:t,kelvin:n,min:r,max:i,onChange:a})=>{let{ref:o,value:s,dragging:c}=fp((e,t)=>Pf(pp(e,t,`y`),r,i),a,t),l=s??n,u=[0,.25,.5,.75,1].map(e=>`rgb(${Df(r+e*(i-r)).join(`, `)})`);return(0,C.jsx)(_p,{ref:o,$color:`#fff`,style:{background:`linear-gradient(to bottom, ${u.join(`, `)})`},role:`slider`,tabIndex:0,"aria-label":e,"aria-orientation":`vertical`,"aria-valuemin":r,"aria-valuemax":i,"aria-valuenow":l,"data-dragging":c,onKeyDown:e=>{let t=Math.max(50,Math.round((i-r)/20/50)*50),n=l??r;e.key===`ArrowUp`&&a(Math.max(r,n-t)),e.key===`ArrowDown`&&a(Math.min(i,n+t))},children:l!==void 0&&(0,C.jsx)(`span`,{className:`marker`,style:{bottom:`calc(${U(.6)} + ${Ff(l,r,i)} * (100% - ${U(1.2)}))`}})})}),xp=(0,v.memo)(({label:e,reported:t,hs:n,onChange:r})=>{let{ref:i,value:a}=fp((e,t)=>Mf(e.clientX-(t.left+t.width/2),e.clientY-(t.top+t.height/2),t.width/2),r,t),o=a??n,s=o?Nf(o,50):null;return(0,C.jsx)(vp,{ref:i,role:`slider`,tabIndex:0,"aria-label":e,"aria-valuetext":o?`${o[0]}°, ${o[1]} %`:void 0,children:s&&o&&(0,C.jsx)(`span`,{className:`marker`,style:{left:`${50+s.x}%`,top:`${50+s.y}%`,background:`rgb(${If(o).join(`, `)})`}})})}),Sp=H.div`
  display: grid;
  grid-template-columns: ${({$side:e})=>e?`auto minmax(0, 1fr)`:`auto`};
  justify-content: ${({$side:e})=>e?`stretch`:`center`};
  gap: ${U(2.4)};
  align-items: start;

  .control {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${U(1.4)};
    min-width: ${U(21)};
  }

  .modes {
    display: flex;
    align-items: center;
    gap: ${U(.4)};
    padding: ${U(.4)};
    border-radius: ${U(2.2)};
    background: ${({theme:e})=>e.bubble.background};
  }

  .divider {
    width: 1px;
    align-self: stretch;
    margin: ${U(.4)} ${U(.2)};
    background: rgba(255, 255, 255, 0.12);
  }

  .mode {
    width: ${U(3.4)};
    height: ${U(3.4)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${U(1.45)};
    color: ${({theme:e})=>e.text.secondary};
    ${({theme:e})=>vf(e.bubble.hover,e.bubble.pressed)}
  }

  .mode[data-selected='true'] {
    color: ${({theme:e})=>e.text.primary};
    background-color: ${({theme:e})=>e.bubble.pressed};
    box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.8);
  }

  .mode.power[aria-pressed='true'] {
    color: ${({theme:e})=>e.colors.warm};
  }

  /* The colour and white modes drawn as what they set, as Home Assistant's are. */
  .swatch {
    width: ${U(1.7)};
    height: ${U(1.7)};
    border-radius: 50%;
  }

  .swatch.wheel {
    background:
      radial-gradient(circle closest-side, #fff, rgba(255, 255, 255, 0)),
      conic-gradient(from 90deg, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
  }

  .swatch.white {
    background: linear-gradient(to bottom, rgb(${Df(2e3).join(`, `)}), #fff, rgb(${Df(6500).join(`, `)}));
  }

  .side {
    display: flex;
    flex-direction: column;
    gap: ${U(1.6)};
    min-width: 0;
  }

  .side h3 {
    margin: 0 0 ${U(.2)};
    font-size: ${U(1.05)};
    font-weight: 600;
    color: ${({theme:e})=>e.text.secondary};
  }

  .presets {
    display: grid;
    grid-template-columns: repeat(4, ${U(3.4)});
    gap: ${U(1)};
  }

  .preset {
    width: ${U(3.4)};
    height: ${U(3.4)};
    border-radius: 50%;
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.15);
    transition: transform 0.15s ease;
  }

  .preset:active {
    transform: scale(0.9);
  }

  .members {
    display: flex;
    flex-direction: column;
    gap: ${U(.6)};
  }

  .member {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
    gap: ${U(.6)};
    align-items: center;
  }

  /* Off, a lamp has no level to show: its row is only the switch. */
  .member[data-on='false'] {
    grid-template-columns: minmax(0, 1fr);
  }
`,Cp=(0,v.memo)(({entityId:e})=>{let t=J(),n=z(),r=K(e),i=Y();if(!r)return null;let a=r.state===`on`,o=r.attributes,s=Of(o)??n.colors.warm,c=kf(a,o.brightness),l=jf(o.supported_color_modes);return(0,C.jsxs)(`div`,{className:`member`,"data-on":a,children:[(0,C.jsx)($,{name:o.friendly_name??e,state:a?l.brightness?`${c} %`:t(`on`):gf(r.state)?t(gf(r.state)):t(`off`),icon:o.icon??`mdi:lightbulb`,active:a,lit:a,iconColor:a?s:void 0,onClick:()=>void i(`light`,`toggle`,void 0,{entity_id:e})}),a&&l.brightness&&(0,C.jsx)(hp,{percent:c,color:s,height:3.4,label:t(`brightness`),reported:r.last_updated,onChange:t=>void i(`light`,`turn_on`,{brightness_pct:t},{entity_id:e})})]})}),wp=({entityId:e,presets:t})=>{let n=J(),r=z(),i=K(e),a=Y(),o=i?.attributes??{},s=jf(o.supported_color_modes),[c,l]=(0,v.useState)(()=>s.brightness?`brightness`:s.color?`color`:s.temperature?`temperature`:`brightness`);if(!i)return(0,C.jsx)(`p`,{children:n(`not_found`)});let u=i.state===`on`,d=Of(o)??r.colors.warm,f=kf(u,o.brightness),p=t=>void a(`light`,`turn_on`,t,{entity_id:e}),m=(o.entity_id??[]).filter(t=>t.startsWith(`light.`)&&t!==e),h=o.min_color_temp_kelvin??2e3,g=o.max_color_temp_kelvin??6500,_=t?[...(s.temperature?Lf.filter(e=>e>=h&&e<=g):[]).map(e=>({key:`k${e}`,color:`rgb(${Df(e).join(`, `)})`,apply:()=>p({color_temp_kelvin:e})})),...(s.color?Rf:[]).map(e=>({key:e.join(`,`),color:`rgb(${e.join(`, `)})`,apply:()=>p({rgb_color:e})}))]:[],y=m.length>0,b=c===`color`&&!s.color||c===`temperature`&&!s.temperature?`brightness`:c;return(0,C.jsxs)(Sp,{$side:y,children:[(0,C.jsxs)(`div`,{className:`control`,children:[b===`color`?(0,C.jsx)(xp,{label:n(`light_color`),reported:i.last_updated,hs:u?o.hs_color:void 0,onChange:e=>p({hs_color:e})}):b===`temperature`?(0,C.jsx)(bp,{label:n(`light_temperature`),reported:i.last_updated,kelvin:u?o.color_temp_kelvin:void 0,min:h,max:g,onChange:e=>p({color_temp_kelvin:e})}):s.brightness&&(0,C.jsx)(yp,{label:n(`brightness`),reported:i.last_updated,percent:f,color:d,onChange:e=>p({brightness_pct:e})}),(0,C.jsxs)(`div`,{className:`modes`,children:[(0,C.jsx)(`button`,{type:`button`,className:`mode power`,"aria-pressed":u,"aria-label":n(`light_power`),"data-tip":n(`light_power`),onClick:()=>void a(`light`,`toggle`,void 0,{entity_id:e}),children:(0,C.jsx)(X,{icon:`mdi:power`})}),(s.color||s.temperature)&&(0,C.jsx)(`span`,{className:`divider`}),s.brightness&&(s.color||s.temperature)&&(0,C.jsx)(`button`,{type:`button`,className:`mode`,"data-selected":b===`brightness`,"aria-label":n(`brightness`),"data-tip":n(`brightness`),onClick:()=>l(`brightness`),children:(0,C.jsx)(X,{icon:`mdi:brightness-6`})}),s.color&&(0,C.jsx)(`button`,{type:`button`,className:`mode`,"data-selected":b===`color`,"aria-label":n(`light_color`),"data-tip":n(`light_color`),onClick:()=>l(`color`),children:(0,C.jsx)(`span`,{className:`swatch wheel`})}),s.temperature&&(0,C.jsx)(`button`,{type:`button`,className:`mode`,"data-selected":b===`temperature`,"aria-label":n(`light_temperature`),"data-tip":n(`light_temperature`),onClick:()=>l(`temperature`),children:(0,C.jsx)(`span`,{className:`swatch white`})})]}),_.length>0&&(0,C.jsx)(`div`,{className:`presets`,children:_.map(e=>(0,C.jsx)(`button`,{type:`button`,className:`preset`,style:{background:e.color},"aria-label":e.color,onClick:e.apply},e.key))})]}),y&&(0,C.jsx)(`div`,{className:`side`,children:m.length>0&&(0,C.jsxs)(`div`,{children:[(0,C.jsx)(`h3`,{children:n(`light_members`)}),(0,C.jsx)(`div`,{className:`members`,children:m.map(e=>(0,C.jsx)(Cp,{entityId:e},e))})]})})]})},Tp=(0,v.memo)(({open:e,onClose:t,entityId:n,name:r,icon:i,presets:a=!0})=>{let o=J(),s=z(),c=K(n),l=c?.attributes??{},u=c?.state===`on`,d=jf(l.supported_color_modes),f=kf(u,l.brightness),p=u?Of(l)??s.colors.warm:void 0,m=gf(c?.state),h=c?u?d.brightness?`${o(`on`)} · ${f} %`:o(`on`):o(m||`off`):o(`not_found`),g=(l.entity_id??[]).some(e=>e.startsWith(`light.`)&&e!==n);return(0,C.jsx)(ap,{open:e,onClose:t,title:r,subtitle:h,icon:i,iconColor:p,glow:p,width:g?68:34,children:(0,C.jsx)(wp,{entityId:n,presets:a})})}),Ep=new Set([`on`,`open`,`opening`,`unlocked`,`playing`,`heat`,`cool`,`heat_cool`,`auto`,`home`]),Dp=H(wf).attrs({as:`button`,type:`button`})`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: ${U(.8)};
  text-align: left;
  ${Cf}

  .icon {
    width: ${U(2.8)};
    height: ${U(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${U(1.4)};
    /* On: the icon in the light's own colour, on a wash of it. */
    background: ${({$active:e,$glow:t,theme:n})=>e?`color-mix(in srgb, ${t??n.colors.warm} 22%, transparent)`:n.bubble.icon};
    color: ${({$active:e,$glow:t,theme:n})=>e?t??n.colors.warm:n.text.secondary};
    transition:
      background 0.3s ease,
      color 0.3s ease;
  }

  .name {
    font-size: ${U(1.05)};
    font-weight: 600;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .state {
    font-size: ${U(.95)};
    color: ${({theme:e})=>e.text.secondary};
  }
`,Op=(0,v.memo)(({tile:e})=>{let t=K(e.entity||void 0),n=Y(),r=J(),[i,a]=(0,v.useState)(!1),o=e.entity.startsWith(`light.`),s=t?Ep.has(t.state):!1,c=s?Of(t?.attributes):void 0,l=t?t.state===`on`?r(`on`):t.state===`off`?r(`off`):gf(t.state)?r(gf(t.state)):t.state:r(`not_found`),u=e.name||t?.attributes.friendly_name||e.entity,d=e.icon||t?.attributes.icon||cd(e.entity),f=Ef(()=>{let[t,r]=ud(e.entity);n(t,r,void 0,{entity_id:e.entity})},o?()=>a(!0):void 0);return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(Dp,{$active:s,$glow:c,"data-on":s,style:c?{"--on-color":c}:void 0,disabled:!t,onClick:f,children:[(0,C.jsx)(`span`,{className:`icon`,children:(0,C.jsx)(X,{icon:d})}),(0,C.jsxs)(`span`,{children:[(0,C.jsx)(`div`,{className:`name`,children:u}),(0,C.jsx)(`div`,{className:`state`,children:l})]})]}),o&&(0,C.jsx)(Tp,{open:i,onClose:()=>a(!1),entityId:e.entity,name:u,icon:d,presets:e.options.hide_presets!==!0})]})}),kp=36e5;function Ap(e,t,n,r){let i=[];for(let a of e){let e=(r-a.t)/kp*n-t*n;if(e<0){let t=Math.floor(Math.abs(e));(i[t]??=[]).push(a)}else i[0]=[a]}return i.length=Math.ceil(t*n),i}var jp=e=>e.reduce((e,t)=>e+t.v,0)/e.length;function Mp(e,t){let n=t.width??500,r=t.height??100,i=t.fill?0:t.lineWidth,a=t.lineWidth,o=n-i*2,s=r-a*4,c=t.smoothing??!0,l=t.now??Date.now(),u=e.filter(e=>Number.isFinite(e.v));if(!u.length)return null;let d=Ap(u,t.hours,t.pointsPerHour,l),f=o/(t.hours*t.pointsPerHour-1);f=Number.isFinite(f)?f:o;let p=d.find(Boolean),m=l-t.hours*kp,h=kp/t.pointsPerHour,g=[];for(let e=0;e<d.length;e+=1){let t=f*e+i,n=m+(e+.5)*h,r=d[e];r?(p=r,g.push([t,jp(r),n])):g.push([t,p[p.length-1].v,n])}g.length===1&&g.push([o+i,g[0][1],l]);let _=g.map(([,e])=>e),v=Math.min(..._),y=Math.max(..._),b=(y-v)/s||1,x=g.map(([e,t,n])=>({x:e,y:s-(t-v)/b+a*2,v:t,t:n})),S=(e,t)=>({x:(e.x-t.x)/2+t.x,y:(e.y-t.y)/2+t.y}),C=e=>Math.round(e*100)/100,ee=`M${C(x[0].x)},${C(x[0].y)}`,w=x[0];for(let e of x){let t=c?S(w,e):e;ee+=` ${C(t.x)},${C(t.y)} Q ${C(e.x)},${C(e.y)}`,w=e}ee+=` ${C(w.x)},${C(w.y)}`;let te=`${ee} L ${C(o-i*2)}, ${r} L ${C(x[0].x)}, ${r} z`,T=c?x.slice(1).map((e,t)=>({...S(x[t],e),v:(x[t].v+e.v)/2,t:(x[t].t+e.t)/2})):x;return{width:n,height:r,line:ee,fill:te,points:T,min:v,max:y}}function Np(e){let t=e.filter(e=>Number.isFinite(e.v));if(!t.length)return null;let n=t[0],r=t[0];for(let e of t)e.v<n.v&&(n=e),e.v>r.v&&(r=e);return{min:n,max:r}}function Pp(e){let t=e.filter(Number.isFinite);return t.length?{min:Math.min(...t),max:Math.max(...t)}:null}var Fp=H.div`
  position: absolute;
  z-index: 2;
  transform: translate(-50%, calc(-100% - ${U(.9)}));
  padding: ${U(.25)} ${U(.6)};
  border-radius: ${U(.6)};
  background: rgba(18, 18, 22, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: ${({theme:e})=>e.text.primary};
  font-size: ${U(.9)};
  font-weight: 500;
  white-space: nowrap;
  pointer-events: none;
`,Ip=ed`
  0% { opacity: 0; stroke-dashoffset: 1; }
  25% { opacity: 1; }
  100% { opacity: 1; stroke-dashoffset: 0; }
`,Lp=ed`
  0% { opacity: 0; }
  100% { opacity: 0.15; }
`,Rp=ed`
  0% { opacity: 0; }
  100% { opacity: 1; }
`,zp=H.div`
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 0;

  /* A graph that answers a finger keeps vertical swipes for the popup. */
  &[data-inspectable] {
    touch-action: pan-y;
  }

  .inspect {
    pointer-events: none;
  }

  svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    display: block;
    overflow: hidden;
  }

  path {
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .line {
    stroke-dasharray: 1;
    animation: ${Ip} 1s cubic-bezier(0.215, 0.61, 0.355, 1) forwards;
  }

  .fill {
    opacity: 0;
    animation: ${Lp} 0.5s cubic-bezier(0.215, 0.61, 0.355, 1) forwards;
  }

  .points {
    opacity: 0;
    animation: ${Rp} 0.5s cubic-bezier(0.215, 0.61, 0.355, 1) 0.5s forwards;
  }
`,Bp=H.div`
  position: absolute;
  inset: ${U(.3)} auto ${U(.3)} ${U(.8)};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  font-size: ${U(.85)};
  font-weight: 500;
  color: ${({theme:e})=>e.text.primary};
  pointer-events: none;
  z-index: 1;

  /* A dark chip under each, so it reads over the line and the fill alike. */
  span {
    background: rgba(18, 18, 22, 0.72);
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
    border-radius: ${U(.5)};
    padding: ${U(.05)} ${U(.45)};
  }
`,Vp=(0,v.memo)(({samples:e,hours:t,pointsPerHour:n=.5,color:r,lineWidth:i=5,fill:a=!0,showPoints:o=!1,labels:s,tooltip:c,className:l})=>{let u=(0,v.useRef)(null),[d,f]=(0,v.useState)(.25),[p,m]=(0,v.useState)(null),h=(0,v.useId)();(0,v.useLayoutEffect)(()=>{let e=u.current;if(!e)return;let t=()=>{let{width:t,height:n}=e.getBoundingClientRect();t&&n&&f(Math.round(n/t*1e3)/1e3)};t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]);let g=Math.max(20,500*d),_=(0,v.useMemo)(()=>Mp(e,{hours:t,pointsPerHour:n,lineWidth:i,fill:a,height:g}),[e,t,n,i,a,g]),y=e=>{if(!_||!c||!_.points.length)return;let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*500,r=0;_.points.forEach((e,t)=>{Math.abs(e.x-n)<Math.abs(_.points[r].x-n)&&(r=t)}),m(r)},b=_&&p!==null?_.points[p]:void 0;return(0,C.jsxs)(zp,{ref:u,className:l,"data-inspectable":c?``:void 0,onPointerMove:c?y:void 0,onPointerDown:c?y:void 0,onPointerLeave:c?e=>e.pointerType===`mouse`&&m(null):void 0,children:[_&&(0,C.jsxs)(`svg`,{viewBox:`0 0 500 ${_.height}`,preserveAspectRatio:`none`,"aria-hidden":`true`,children:[a&&(0,C.jsx)(`path`,{className:`fill`,d:_.fill,fill:r}),(0,C.jsx)(`path`,{className:`line`,d:_.line,fill:`none`,stroke:r,strokeWidth:i,pathLength:1}),o&&(0,C.jsx)(`g`,{className:`points`,fill:`rgba(30, 30, 34, 1)`,stroke:r,strokeWidth:i/2,children:_.points.map((e,t)=>(0,C.jsx)(`circle`,{cx:e.x,cy:e.y,r:i},`${h}-${t}`))}),b&&(0,C.jsxs)(`g`,{className:`inspect`,children:[(0,C.jsx)(`line`,{x1:b.x,x2:b.x,y1:0,y2:_.height,stroke:`rgba(255, 255, 255, 0.25)`,strokeWidth:1,vectorEffect:`non-scaling-stroke`}),(0,C.jsx)(`circle`,{cx:b.x,cy:b.y,r:i*1.6,fill:r,stroke:`#fff`,strokeWidth:i/2})]})]}),_&&b&&c&&(0,C.jsx)(Fp,{style:{left:`${Math.min(88,Math.max(12,b.x/500*100))}%`,top:`${b.y/_.height*100}%`},children:c(b)}),_&&s&&(0,C.jsxs)(Bp,{children:[(0,C.jsx)(`span`,{children:s(_.max)}),(0,C.jsx)(`span`,{children:s(_.min)})]})]})}),Hp=H.div`
  position: relative;
  display: flex;
  gap: ${U(.3)};

  button {
    position: relative;
    z-index: 1;
    padding: ${U(.3)} ${U(.7)};
    border-radius: ${U(1)};
    font-size: ${U(.96)};
    color: ${({theme:e})=>e.text.secondary};
    transition: color 0.25s ease;
  }

  button[aria-pressed='true'] {
    color: ${({theme:e})=>e.text.primary};
  }

  /* The chosen one's background, one element behind them all: it slides
     from the old choice to the new rather than jumping. */
  .thumb {
    position: absolute;
    top: 0;
    left: 0;
    border-radius: ${U(1)};
    background: ${({theme:e})=>e.bubble.header};
    transition:
      transform 0.3s cubic-bezier(0.3, 0, 0.2, 1),
      width 0.3s cubic-bezier(0.3, 0, 0.2, 1);
    pointer-events: none;
  }
`;function Up({options:e,value:t,onChange:n,label:r}){let i=(0,v.useRef)(null),a=(0,v.useRef)(null),o=(0,v.useRef)(!1);return(0,v.useLayoutEffect)(()=>{let e=i.current,t=a.current;if(!e||!t)return;let n=()=>{let n=e.querySelector(`button[aria-pressed="true"]`);n&&(o.current||(t.style.transition=`none`),t.style.width=`${n.offsetWidth}px`,t.style.height=`${n.offsetHeight}px`,t.style.transform=`translate(${n.offsetLeft}px, ${n.offsetTop}px)`,o.current||=(t.offsetWidth,t.style.transition=``,!0))};n();let r=new ResizeObserver(n);return r.observe(e),()=>r.disconnect()},[t]),(0,C.jsxs)(Hp,{ref:i,role:`group`,"aria-label":r,children:[(0,C.jsx)(`span`,{ref:a,className:`thumb`,"aria-hidden":`true`}),e.map(e=>(0,C.jsx)(`button`,{type:`button`,"aria-pressed":e.value===t,onClick:()=>n(e.value),children:e.label},e.value))]})}function Wp(e){let[t,n]=(0,v.useState)(()=>Date.now());return(0,v.useEffect)(()=>{let t,r=()=>{let i=e-Date.now()%e+20;t=window.setTimeout(()=>{n(Date.now()),r()},i)};r();let i=()=>{document.visibilityState===`visible`&&n(Date.now())};return document.addEventListener(`visibilitychange`,i),()=>{window.clearTimeout(t),document.removeEventListener(`visibilitychange`,i)}},[e]),t}var Gp=[];function Kp(e,t){let[n,r]=(0,v.useState)({key:null,samples:[]}),i=Wp(6e5),a=e?`${e}|${t}`:null;dd(a,()=>({type:`history/stream`,entity_ids:[e],start_time:new Date(Date.now()-t*36e5).toISOString(),minimal_response:!0,no_attributes:!0,significant_changes_only:!1}),t=>{let n=(t.states?.[e]??[]).map(e=>({t:(e.lc??e.lu)*1e3,v:Number(e.s)})).filter(e=>Number.isFinite(e.v));r(e=>({key:a,samples:[...e.key===a?e.samples:[],...n].sort((e,t)=>e.t-t.t)}))});let o=n.key===a?n.samples:Gp;return(0,v.useMemo)(()=>{let e=i-t*36e5,n=o.findIndex(t=>t.t>=e);return n===-1&&(n=o.length),o.slice(Math.max(0,n-1))},[o,i,t])}var qp=[6,24,72,168],Jp=H.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: ${U(1)};

  strong {
    font-size: ${U(3.12)};
    font-weight: 400;
  }
`,Yp=H.div`
  height: ${U(11)};

  svg {
    border-radius: ${U(1.2)};
  }
`,Xp=H.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${U(.6)};

  div {
    background: ${({theme:e})=>e.bubble.background};
    border-radius: ${U(1)};
    padding: ${U(.6)} ${U(.8)};
    display: flex;
    flex-direction: column;
    gap: ${U(.15)};
  }

  span {
    font-size: ${U(.9)};
    color: ${({theme:e})=>e.text.secondary};
  }

  strong {
    font-size: ${U(1.26)};
    font-weight: 600;
  }
`,Zp=({open:e,onClose:t,entityId:n,name:r,icon:i,color:a})=>{let o=K(n),s=q(),c=o?Z(new Date(o.last_changed),s):void 0;return(0,C.jsx)(ap,{open:e,onClose:t,title:r,subtitle:c,icon:i,iconColor:a,width:58,children:(0,C.jsx)(Qp,{entityId:n,color:a})})},Qp=({entityId:e,color:t})=>{let[n,r]=(0,v.useState)(24),i=K(e),a=ad(e),o=q(),s=J(),c=Kp(e,n),l=Wp(6e4),u=i?.attributes.unit_of_measurement,d=e=>cf(String(e),u,o,a),f=(0,v.useMemo)(()=>Np(c),[c]),p=(0,v.useMemo)(()=>{if(c.length<2)return c[0]?.v;let e=l-n*36e5,t=0,r=0;return c.forEach((n,i)=>{let a=Math.max(n.t,e),o=i+1<c.length?c[i+1].t:l;o>a&&(t+=n.v*(o-a),r+=o-a)}),r?t/r:void 0},[c,n,l]),m=e=>{let t=new Date(e);return new Date().toDateString()===t.toDateString()?df(t,o):`${t.toLocaleDateString(o,{weekday:`short`})} ${df(t,o)}`};return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(Jp,{children:[(0,C.jsx)(`strong`,{children:cf(i?.state,u,o,a)}),(0,C.jsx)(Up,{label:s(`history`),value:n,onChange:r,options:qp.map(e=>({value:e,label:e<48?`${e} h`:`${e/24} d`}))})]}),(0,C.jsx)(Yp,{children:(0,C.jsx)(Vp,{samples:c,hours:n,pointsPerHour:n<=24?1:24/n,lineWidth:3,color:t,showPoints:!0,labels:d,tooltip:e=>`${d(e.v)} · ${m(e.t)}`})}),(0,C.jsxs)(Xp,{children:[(0,C.jsxs)(`div`,{children:[(0,C.jsxs)(`span`,{children:[s(`lowest`),f?` · ${m(f.min.t)}`:``]}),(0,C.jsx)(`strong`,{children:f?d(f.min.v):`–`})]}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(`span`,{children:s(`average`)}),(0,C.jsx)(`strong`,{children:f&&p!==void 0?d(p):`–`})]}),(0,C.jsxs)(`div`,{children:[(0,C.jsxs)(`span`,{children:[s(`highest`),f?` · ${m(f.max.t)}`:``]}),(0,C.jsx)(`strong`,{children:f?d(f.max.v):`–`})]})]})]})},$p=H(wf).attrs({as:`button`,type:`button`})`
  display: flex;
  flex-direction: column;
  text-align: left;
  ${Cf}

  /* The head every card has: its icon in a circle, the name over the value. */
  .head {
    display: flex;
    align-items: center;
    gap: ${U(.8)};
    min-width: 0;
    padding: ${U(.8)} ${U(.8)} 0;
  }

  .icon {
    flex: none;
    width: ${U(2.8)};
    height: ${U(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${U(1.4)};
    /* A reading is neither on nor off: its icon in the plain, unlit style. */
    background: ${({theme:e})=>e.bubble.icon};
    color: ${({theme:e})=>e.text.secondary};
  }

  .text {
    display: flex;
    flex-direction: column;
    gap: ${U(.3)};
    min-width: 0;
  }

  .name {
    font-size: ${U(1.05)};
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .value {
    font-size: ${U(.95)};
    color: ${({theme:e})=>e.text.secondary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .graph {
    flex: 1;
    min-height: ${U(1.5)};
    pointer-events: none;
  }
`,em=(0,v.memo)(({tile:e})=>{let t=K(e.entity||void 0),n=ad(e.entity||void 0),r=q(),i=z(),[a,o]=(0,v.useState)(!1),s=typeof e.options.hours==`number`?e.options.hours:24,c=typeof e.options.color==`string`?e.options.color:i.colors.temperature,l=Kp(e.entity||void 0,s),u=e.name||t?.attributes.friendly_name||e.entity,d=t?.attributes.device_class,f=e.icon||t?.attributes.icon||(d===`temperature`?`mdi:thermometer`:d===`humidity`?`mdi:water-percent`:`mdi:chart-line`);return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)($p,{onClick:()=>o(!0),disabled:!e.entity,children:[(0,C.jsxs)(`span`,{className:`head`,children:[(0,C.jsx)(`span`,{className:`icon`,children:(0,C.jsx)(X,{icon:f})}),(0,C.jsxs)(`span`,{className:`text`,children:[(0,C.jsx)(`span`,{className:`name`,children:u}),(0,C.jsx)(`span`,{className:`value`,children:cf(t?.state,t?.attributes.unit_of_measurement,r,n)})]})]}),(0,C.jsx)(`span`,{className:`graph`,children:(0,C.jsx)(Vp,{samples:l,hours:s,color:c})})]}),e.entity&&(0,C.jsx)(Zp,{open:a,onClose:()=>o(!1),entityId:e.entity,name:u,icon:f,color:c})]})});function tm(e){return I(t=>{let n=e?t.entitiesRegistryDisplay[e]?.device_id:void 0;if(n)return Object.values(t.entitiesRegistryDisplay).find(e=>e.device_id===n&&e.entity_id.startsWith(`select.`))?.entity_id})}function nm(e,t){if(!e)return null;let n=Math.round((Date.parse(e)-t)/1e3);return Number.isFinite(n)&&n>0?n:null}function rm(e){let t=e=>String(e).padStart(2,`0`),n=Math.floor(e/60);return n<60?`${n}:${t(e%60)}`:`${Math.floor(n/60)}h ${t(n%60)}m`}function im(e,t,n){if(!e.length)return;let r=t===void 0?-1:e.indexOf(t);return r<0?n>0?e[0]:e[e.length-1]:e[(r+n+e.length)%e.length]}function am(e,t,n){let r=[];return e.bl_presence===!0&&r.push(`presence`),e.bl_presence===!1&&r.push(`nobody`),e.bl_night===!0&&r.push(`night`),e.bl_simulating===!0&&r.push(`simulating`),t&&!n&&e.bl_held_by_hand!==void 0&&r.push(e.bl_held_by_hand?`by_hand`:`automatic`),r}var om={presence:{icon:`mdi:motion-sensor`,label:`bl_presence`},nobody:{icon:`mdi:motion-sensor-off`,label:`bl_nobody`},night:{icon:`mdi:weather-night`,label:`bl_night`},simulating:{icon:`mdi:home-clock`,label:`bl_simulating`},by_hand:{icon:`mdi:hand-back-right`,label:`bl_by_hand`},automatic:{icon:`mdi:auto-mode`,label:`bl_automatic`}},sm=new Set([`off`,`closed`,`idle`,`unavailable`,`unknown`,``]),cm=H(wf)`
  display: flex;
  flex-direction: column;
  gap: ${U(.6)};
  padding: ${U(.8)};
  /* Sized by its cells, and asked how tall it came out: one unit to the em,
     so the query below reads in the same units as the rows it adds up. */
  container-type: size;
  font-size: ${U(1)};
  /* The card is the button that switches the room: glass that glows under
     the pointer, and gives when pressed (bounce.ts, by data-press). */
  cursor: pointer;
  ${({theme:e})=>yf(e.bubble.hover)}
  /* A double tap opens the details: the browser must not take it for a
     zoom, which ends as one click -- and moves the cover or switches the room. */
  touch-action: manipulation;

  &:focus-visible {
    outline: 2px solid ${({theme:e})=>e.colors.accent};
  }

  .head {
    display: flex;
    align-items: center;
    gap: ${U(.4)};
    min-width: 0;
  }

  .power {
    flex: 1 1 auto;
    display: flex;
    align-items: center;
    gap: ${U(.8)};
    min-width: 0;
  }

  .icon {
    flex: none;
    width: ${U(2.8)};
    height: ${U(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${U(1.4)};
    background: ${({theme:e})=>e.bubble.icon};
    color: ${({theme:e})=>e.text.secondary};
    transition:
      background 0.3s ease,
      color 0.3s ease;
  }

  /* On: the icon in the room's own colour, on a wash of it -- as a light's tile. */
  &[data-on='true'] .power .icon {
    background: color-mix(in srgb, ${({$glow:e})=>e} 22%, transparent);
    color: ${({$glow:e})=>e};
  }

  .text {
    min-width: 0;
  }

  .name {
    font-size: ${U(1.05)};
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .state {
    display: flex;
    align-items: center;
    gap: ${U(.4)};
    font-size: ${U(.95)};
    color: ${({theme:e})=>e.text.secondary};
    white-space: nowrap;
  }

  .badge {
    display: inline-flex;
    font-size: ${U(1.05)};
  }

  .countdown {
    display: inline-flex;
    align-items: center;
    gap: ${U(.15)};
    font-variant-numeric: tabular-nums;
  }

  .round {
    flex: none;
    width: ${U(2.8)};
    height: ${U(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${U(1.35)};
    background-color: ${({theme:e})=>e.bubble.icon};
    ${({theme:e})=>vf(e.bubble.hover,e.bubble.pressed)}
  }

  .round[aria-pressed='true'] {
    color: ${({theme:e})=>e.colors.accent};
  }

  .round.adaptive {
    background-color: color-mix(in srgb, ${({theme:e})=>e.colors.warm} 16%, transparent);
    color: ${({theme:e})=>e.colors.warm};
  }

  .controls {
    margin-top: auto;
    display: flex;
    flex-direction: column;
    gap: ${U(.5)};
  }

  .scenes {
    display: grid;
    grid-template-columns: ${U(2.8)} minmax(0, 1fr) ${U(2.8)};
    gap: ${U(.5)};
  }

  .scenes .round {
    border-radius: ${U(1.4)};
  }

  .scene {
    display: flex;
    align-items: center;
    gap: ${U(.6)};
    min-width: 0;
    height: ${U(2.8)};
    padding: 0 ${U(.9)};
    border-radius: ${U(1.4)};
    font-size: ${U(.95)};
    background-color: ${({theme:e})=>e.bubble.icon};
    ${({theme:e})=>vf(e.bubble.hover,e.bubble.pressed)}
  }

  .scene .label {
    flex: 1;
    min-width: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .scene .lead {
    font-size: ${U(1.2)};
  }

  button:disabled {
    opacity: 0.4;
  }

  /* Too short for both the bar and the scenes under it (three rows of 2.8
     and their gaps, measured inside the padding): the scenes stay and the
     bar goes -- the room is dimmed in its details, a double tap away. A room
     without scenes keeps its bar. Last, so these win over the layout above. */
  @container (height < 9.6em) {
    .controls:has(.scenes) > [role='slider'] {
      display: none;
    }
  }

  /* Too narrow for the arrows beside it, as a 1x1 is: the scene button alone. */
  @container (width < 12em) {
    .scenes {
      grid-template-columns: minmax(0, 1fr);
    }

    .scenes > .round {
      display: none;
    }
  }
`,lm=H.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(${U(14)}, 1fr));
  gap: ${U(.6)};
`,um=({offAt:e})=>{let t=J(),n=nm(e,Wp(1e3));return n===null?null:(0,C.jsxs)(`span`,{className:`countdown`,"data-tip":t(`bl_switching_off`),children:[(0,C.jsx)(X,{className:`badge`,icon:`mdi:timer-outline`}),rm(n)]})},dm=({entityId:e,icon:t})=>{let n=K(e),r=Y();if(!n)return null;let i=n.attributes.friendly_name??e;return(0,C.jsx)(`button`,{type:`button`,className:`round`,"data-tip":i,"aria-label":i,"aria-pressed":!sm.has(n.state.toLowerCase()),onClick:()=>{let[t,n]=ud(e);r(t,n,void 0,{entity_id:e})},children:(0,C.jsx)(X,{icon:t||n.attributes.icon||cd(e)})})},fm=({selectId:e,hidden:t,on:n,title:r})=>{let i=J(),a=z(),o=K(e),s=Y(),[c,l]=(0,v.useState)(!1),u=(0,v.useCallback)(()=>l(!1),[]);if(!o)return null;let d=(o.attributes.options??[]).filter(e=>!t.includes(e)),f=o.attributes.bl_option_icons??{},p=o.state,m=t=>{t&&t!==p&&s(`select`,`select_option`,{option:t},{entity_id:e})},h=n&&d.length>1;return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(ap,{open:c,onClose:u,title:r,subtitle:i(`bl_scenes`),icon:`mdi:palette-outline`,width:46,children:(0,C.jsx)(lm,{children:d.map(e=>(0,C.jsx)($,{name:e,icon:f[e]??`mdi:palette`,iconColor:e===p?a.colors.accent:void 0,trailing:e===p?(0,C.jsx)(X,{icon:`mdi:check`,color:a.colors.accent}):void 0,onClick:()=>{m(e),u()}},e))})}),(0,C.jsxs)(`div`,{className:`scenes`,children:[(0,C.jsx)(`button`,{type:`button`,className:`round`,"aria-label":i(`bl_previous_scene`),disabled:!h,onClick:()=>m(im(d,p,-1)),children:(0,C.jsx)(X,{icon:`mdi:chevron-left`})}),(0,C.jsxs)(`button`,{type:`button`,className:`scene`,onClick:()=>l(!0),children:[(0,C.jsx)(X,{className:`lead`,icon:f[p]??`mdi:palette`}),(0,C.jsx)(`span`,{className:`label`,children:p}),(0,C.jsx)(X,{icon:`mdi:chevron-down`})]}),(0,C.jsx)(`button`,{type:`button`,className:`round`,"aria-label":i(`bl_next_scene`),disabled:!h,onClick:()=>m(im(d,p,1)),children:(0,C.jsx)(X,{icon:`mdi:chevron-right`})})]})]})},pm=(0,v.memo)(({tile:e})=>{let t=J(),n=z(),r=K(e.entity||void 0),i=tm(e.entity||void 0),a=Y(),o=r?.attributes??{},s=r?.state===`on`,[c,l]=(0,v.useState)(!1),u=Ef(()=>void a(`light`,`toggle`,void 0,{entity_id:e.entity}),()=>l(!0)),d=Array.isArray(e.options.hidden_scenes)?e.options.hidden_scenes:[],f=typeof e.options.button_entity==`string`?e.options.button_entity:``,p=typeof e.options.button_icon==`string`?e.options.button_icon:``,m=e.name||o.friendly_name||e.entity,h=e.icon||o.icon||`mdi:lightbulb-group`,g=Of(o)??n.colors.warm,_=kf(s,o.brightness),y=am(o,s,!!o.bl_off_at);return r?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Tp,{open:c,onClose:()=>l(!1),entityId:e.entity,name:m,icon:h,presets:e.options.hide_presets!==!0}),(0,C.jsxs)(cm,{$glow:g,"data-on":s,"data-press":!0,style:{"--on-color":g},role:`button`,tabIndex:0,"aria-pressed":s,"aria-label":m,onClick:e=>{Xd(e,`button, [role="slider"]`)||u()},onKeyDown:e=>{e.target!==e.currentTarget||e.key!==`Enter`&&e.key!==` `||(e.preventDefault(),u())},children:[(0,C.jsxs)(`div`,{className:`head`,children:[(0,C.jsxs)(`span`,{className:`power`,children:[(0,C.jsx)(`span`,{className:`icon`,children:(0,C.jsx)(X,{icon:h})}),(0,C.jsxs)(`span`,{className:`text`,children:[(0,C.jsx)(`div`,{className:`name`,children:m}),(0,C.jsxs)(`div`,{className:`state`,children:[(0,C.jsx)(`span`,{children:s?`${_} %`:gf(r?.state)?t(gf(r?.state)):t(`off`)}),y.map(e=>(0,C.jsx)(`span`,{className:`badge`,"data-tip":t(om[e].label),"aria-label":t(om[e].label),children:(0,C.jsx)(X,{icon:om[e].icon})},e)),o.bl_off_at&&(0,C.jsx)(um,{offAt:o.bl_off_at})]})]})]}),s&&o.bl_adaptive===!1&&(0,C.jsx)(`button`,{type:`button`,className:`round adaptive`,"data-tip":t(`bl_back_to_adaptive`),"aria-label":t(`bl_back_to_adaptive`),onClick:()=>void a(`better_lighting`,`set_adaptive`,{entity_id:e.entity}),children:(0,C.jsx)(X,{icon:`mdi:white-balance-sunny`})}),f&&(0,C.jsx)(dm,{entityId:f,icon:p})]}),(0,C.jsxs)(`div`,{className:`controls`,children:[(0,C.jsx)(hp,{percent:_,color:g,label:t(`brightness`),reported:r.last_updated,onChange:t=>void a(`light`,`turn_on`,{brightness_pct:t},{entity_id:e.entity})}),i&&(0,C.jsx)(fm,{selectId:i,hidden:d,on:s,title:m})]})]})]}):(0,C.jsxs)(cm,{$glow:g,children:[(0,C.jsx)(`div`,{className:`name`,children:m||t(`tile_better_lighting`)}),(0,C.jsx)(`div`,{className:`state`,children:t(`not_found`)})]})}),mm={open:`cover_open`,closed:`cover_closed`,opening:`cover_opening`,closing:`cover_closing`},hm=1,gm=2,_m=4,vm=8,ym=128;function bm(e){let t=e??0;return{open:(t&hm)!==0,close:(t&gm)!==0,position:(t&_m)!==0,stop:(t&vm)!==0,tilt:(t&ym)!==0}}function xm(e,t){let n=e===`opening`||e===`closing`,r=typeof t==`number`?Math.min(100,Math.max(0,Math.round(t))):void 0;return{position:r,moving:n,canOpen:n||!(r===void 0?e===`open`:r>=100),canClose:n||!(r===void 0?e===`closed`:r<=0),open:r===void 0?e===`open`||n:r>0}}var Sm=[`open`,`closed`,`never`];function Cm(e,t,n){return!n||t===`never`?!1:t===`closed`?!e.open&&!e.moving:e.open}function wm(e){if(!Array.isArray(e))return[];let t=[];for(let n of e){let e=Math.round(Number(n));if(!(n===``||n===null||!Number.isFinite(e)||e<0||e>100||t.includes(e))&&(t.push(e),t.length===4))break}return t}var Tm=H.div`
  display: grid;
  grid-template-columns: repeat(${({$count:e})=>e}, minmax(0, 1fr));
  gap: ${({$large:e})=>U(e?.6:.5)};

  /* The tile's own button pill (see CoverTileView), or the details' larger one. */
  button {
    display: flex;
    align-items: center;
    justify-content: center;
    height: ${({$large:e})=>U(e?3.4:2.8)};
    border-radius: ${({$large:e})=>U(e?1.7:1.4)};
    font-size: ${({$large:e})=>U(e?1:.95)};
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    color: ${({theme:e})=>e.text.primary};
    background-color: ${({theme:e,$large:t})=>t?e.bubble.background:e.bubble.icon};
    ${({theme:e})=>vf(e.bubble.hover,e.bubble.pressed)}
  }

  /* Where it stands already: that one lit, as a chosen range is. */
  button[aria-pressed='true'] {
    font-weight: 700;
    background-color: ${({theme:e})=>e.bubble.header};
  }

  button:disabled {
    opacity: 0.35;
  }
`,Em=(0,v.memo)(({entityId:e,presets:t,large:n=!1,className:r})=>{let i=J(),a=K(e),o=Y();if(!t.length)return null;let s=bm(a?.attributes.supported_features),c=Number(a?.attributes.current_position);return(0,C.jsx)(Tm,{$count:t.length,$large:n,className:r,role:`group`,"aria-label":i(`cover_presets`),children:t.map(t=>(0,C.jsxs)(`button`,{type:`button`,"aria-pressed":c===t,disabled:!a||!s.position,onClick:()=>void o(`cover`,`set_cover_position`,{position:t},{entity_id:e}),children:[t,` %`]},t))})}),Dm=(e,t)=>ed`
  0% { transform: translateY(${e}px); }
  85%, 100% { transform: translateY(${t}px); }
`,Om=Dm(0,-12),km=Dm(-12,0),Am=H.svg`
  width: 1em;
  height: 1em;

  .slats {
    animation: ${({$direction:e})=>e===`up`?Om:km} 1.4s ease-in-out infinite;
  }
`,jm=({direction:e})=>(0,C.jsxs)(Am,{$direction:e,viewBox:`0 0 24 24`,fill:`currentColor`,"aria-hidden":`true`,children:[(0,C.jsx)(`rect`,{x:3,y:3,width:18,height:3,rx:.6}),(0,C.jsx)(`clipPath`,{id:`shade-${e}`,children:(0,C.jsx)(`rect`,{x:4,y:6,width:16,height:15})}),(0,C.jsx)(`g`,{clipPath:`url(#shade-${e})`,children:(0,C.jsx)(`g`,{className:`slats`,children:[0,1,2,3,4].map(e=>(0,C.jsx)(`rect`,{x:5,y:7+e*3,width:14,height:2,rx:.4},e))})})]}),Mm=H(wf)`
  padding: ${U(.8)};
  /* Asked how tall it came out, in units (one to the em): see the end. */
  container-type: size;
  font-size: ${U(1)};
  /* The tile is the button, as a light's is: glass that glows under the
     pointer and gives when pressed (bounce.ts, by data-press). */
  cursor: pointer;
  ${({theme:e})=>yf(e.bubble.hover)}
  /* A double tap opens the details: the browser must not take it for a
     zoom, which ends as one click -- and moves the cover or switches the room. */
  touch-action: manipulation;

  &:focus-visible {
    outline: 2px solid ${({theme:e})=>e.colors.accent};
  }

  /* The rows in a box of their own: a size query styles what is inside the
     container, never the container itself, so the gap has to live here. */
  .body {
    display: flex;
    flex-direction: column;
    gap: ${U(.6)};
    height: 100%;
  }

  .head {
    display: flex;
    align-items: center;
    gap: ${U(.8)};
    min-width: 0;
    text-align: left;
  }

  .icon {
    flex: none;
    width: ${U(2.8)};
    height: ${U(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${U(1.4)};
    background: ${({theme:e})=>e.bubble.icon};
    color: ${({theme:e})=>e.text.secondary};
    transition:
      background 0.3s ease,
      color 0.3s ease;
  }

  &[data-on='true'] .icon {
    background: color-mix(in srgb, ${({$color:e})=>e} 22%, transparent);
    color: ${({$color:e})=>e};
  }

  /* At the head's right end, as the Better Lighting card's "back to
     adaptive": a round button in the warm tint. */
  .round {
    flex: none;
    margin-left: auto;
    width: ${U(2.8)};
    height: ${U(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${U(1.35)};
    background-color: color-mix(in srgb, ${({theme:e})=>e.colors.warm} 16%, transparent);
    color: ${({theme:e})=>e.colors.warm};
    ${({theme:e})=>vf(e.bubble.hover,e.bubble.pressed)}
  }

  .text {
    display: flex;
    flex-direction: column;
    gap: ${U(.3)};
    min-width: 0;
  }

  .name {
    font-size: ${U(1.05)};
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* Where it stands, then small grey signs of what is steering it -- as the
     Better Lighting card has them. */
  .state {
    display: flex;
    align-items: center;
    gap: ${U(.4)};
    font-size: ${U(.95)};
    color: ${({theme:e})=>e.text.secondary};
    white-space: nowrap;
    min-width: 0;
  }

  .state .full,
  .state .short {
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .state .short {
    display: none;
  }

  .state .sign {
    display: inline-flex;
    flex: none;
    font-size: ${U(1.05)};
  }

  .controls {
    margin-top: auto;
    display: flex;
    flex-direction: column;
    gap: ${U(.5)};
  }

  .buttons {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: ${U(.5)};
  }

  .buttons button {
    height: ${U(2.8)};
    border-radius: ${U(1.4)};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${U(1.35)};
    background-color: ${({theme:e})=>e.bubble.icon};
    ${({theme:e})=>vf(e.bubble.hover,e.bubble.pressed)}
  }

  .buttons button:disabled {
    opacity: 0.35;
  }

  /* The presets where there is room for a row of them above the buttons
     (head 2.8, presets 2.8, buttons 2.8 and their gaps, inside the
     padding) and across it: left out otherwise, the buttons still there. */
  @container (height < 9.6em) or (width < 12em) {
    .presets {
      display: none;
    }
  }

  /* Narrow, as a 1x1 is: where the cover stands by its number alone, and a
     smaller icon to leave it and its signs room. Last, as the query below,
     so they win over the layout above. */
  @container (width < 13em) {
    .head {
      gap: ${U(.5)};
    }

    .icon {
      width: ${U(2.2)};
      height: ${U(2.2)};
      font-size: ${U(1.15)};
    }

    .state {
      gap: ${U(.25)};
    }

    .round {
      width: ${U(2.2)};
      height: ${U(2.2)};
      font-size: ${U(1.1)};
    }

    .state .sign {
      font-size: ${U(.95)};
    }

    .state .full {
      display: none;
    }

    .state .short {
      display: inline;
    }
  }

  /* Short, as a 1x1 is (head 2.8, buttons 2.8 and their gap, inside the
     padding): the buttons come down a little. */
  @container (height < 6.4em) {
    .body {
      gap: ${U(.3)};
    }

    .buttons button {
      height: ${U(2.1)};
    }
  }
`,Nm=(0,v.memo)(({tile:e,signs:t,action:n,onDetails:r})=>{let i=J(),a=z(),o=K(e.entity||void 0),s=Y(),c=o?.attributes??{},l=bm(c.supported_features),u=xm(o?.state,c.current_position),d=e.name||c.friendly_name||e.entity,f=e.icon||c.icon||cd(e.entity||`cover.x`),p=o?mm[o.state]:void 0,m=o?gf(o.state)?i(gf(o.state)):[p?i(p):o.state,u.position===void 0?``:`${u.position} %`].filter(Boolean).join(` · `):i(`not_found`),h=t=>void s(`cover`,t,void 0,{entity_id:e.entity}),g=Ef(()=>h(`toggle`),r),_=Cm(u,e.options.active_when,!!o),v=e.options.stop_only_moving===!0,y=o?.state===`opening`?`up`:o?.state===`closing`?`down`:null,b={"--on-color":a.colors.cover},x=(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`span`,{className:`icon`,children:y?(0,C.jsx)(jm,{direction:y}):(0,C.jsx)(X,{icon:f})}),(0,C.jsxs)(`span`,{className:`text`,children:[(0,C.jsx)(`span`,{className:`name`,children:d}),(0,C.jsxs)(`span`,{className:`state`,children:[(0,C.jsx)(`span`,{className:`full`,children:m}),(0,C.jsx)(`span`,{className:`short`,children:u.position===void 0?m:`${u.position} %`}),t]})]})]});return(0,C.jsx)(Mm,{$color:a.colors.cover,"data-on":_,"data-press":!0,style:b,role:`button`,tabIndex:0,"aria-label":d,onClick:e=>{o&&!Xd(e,`button`)&&g()},onKeyDown:e=>{!o||e.target!==e.currentTarget||e.key!==`Enter`&&e.key!==` `||(e.preventDefault(),g())},children:(0,C.jsxs)(`div`,{className:`body`,children:[(0,C.jsxs)(`div`,{className:`head`,children:[x,n]}),(0,C.jsxs)(`div`,{className:`controls`,children:[(0,C.jsx)(Em,{className:`presets`,entityId:e.entity,presets:wm(e.options.positions)}),(0,C.jsxs)(`div`,{className:`buttons`,children:[(0,C.jsx)(`button`,{type:`button`,"aria-label":i(`cover_up`),disabled:!o||!l.open||!u.canOpen,onClick:()=>h(`open_cover`),children:(0,C.jsx)(X,{icon:`mdi:arrow-up`})}),(0,C.jsx)(`button`,{type:`button`,"aria-label":i(`cover_stop`),disabled:!o||!l.stop||v&&!u.moving,onClick:()=>h(`stop_cover`),children:(0,C.jsx)(X,{icon:`mdi:stop`})}),(0,C.jsx)(`button`,{type:`button`,"aria-label":i(`cover_down`),disabled:!o||!l.close||!u.canClose,onClick:()=>h(`close_cover`),children:(0,C.jsx)(X,{icon:`mdi:arrow-down`})})]})]})]})})}),Pm=H.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${U(.6)};
  width: 100%;

  button {
    height: ${U(3.4)};
    border-radius: ${U(1.7)};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${U(1.45)};
    background-color: ${({theme:e})=>e.bubble.background};
    ${({theme:e})=>vf(e.bubble.hover,e.bubble.pressed)}
  }

  button:disabled {
    opacity: 0.35;
  }
`,Fm=(0,v.memo)(({entityId:e,stopOnlyMoving:t=!1})=>{let n=J(),r=K(e),i=Y(),a=r?.attributes??{},o=bm(a.supported_features),s=xm(r?.state,a.current_position),c=t=>void i(`cover`,t,void 0,{entity_id:e});return(0,C.jsxs)(Pm,{children:[(0,C.jsx)(`button`,{type:`button`,"aria-label":n(`cover_up`),disabled:!r||!o.open||!s.canOpen,onClick:()=>c(`open_cover`),children:(0,C.jsx)(X,{icon:`mdi:arrow-up`})}),(0,C.jsx)(`button`,{type:`button`,"aria-label":n(`cover_stop`),disabled:!r||!o.stop||t&&!s.moving,onClick:()=>c(`stop_cover`),children:(0,C.jsx)(X,{icon:`mdi:stop`})}),(0,C.jsx)(`button`,{type:`button`,"aria-label":n(`cover_down`),disabled:!r||!o.close||!s.canClose,onClick:()=>c(`close_cover`),children:(0,C.jsx)(X,{icon:`mdi:arrow-down`})})]})}),Im=H.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${U(1.4)};

  .columns {
    display: flex;
    gap: ${U(1.6)};
  }

  .column {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${U(.5)};
    font-size: ${U(.9)};
    color: ${({theme:e})=>e.text.secondary};
  }
`,Lm=({entityId:e,stopOnlyMoving:t})=>{let n=J(),r=z(),i=K(e),a=Y();if(!i)return(0,C.jsx)(`p`,{children:n(`not_found`)});let o=i.attributes,s=bm(o.supported_features),c=xm(i.state,o.current_position),l=Number(o.current_tilt_position),u=(t,n)=>void a(`cover`,t,n,{entity_id:e});return(0,C.jsxs)(Im,{children:[(s.position||s.tilt)&&(0,C.jsxs)(`div`,{className:`columns`,children:[s.position&&(0,C.jsxs)(`div`,{className:`column`,children:[(0,C.jsx)(yp,{label:n(`cover_position`),reported:i.last_updated,percent:c.position??0,color:r.colors.cover,min:0,onChange:e=>u(`set_cover_position`,{position:e})}),n(`cover_position`)]}),s.tilt&&(0,C.jsxs)(`div`,{className:`column`,children:[(0,C.jsx)(yp,{label:n(`cover_tilt`),reported:i.last_updated,percent:Number.isFinite(l)?l:0,color:r.colors.cover,min:0,onChange:e=>u(`set_cover_tilt_position`,{tilt_position:e})}),n(`cover_tilt`)]})]}),(0,C.jsx)(Fm,{entityId:e,stopOnlyMoving:t})]})},Rm=(0,v.memo)(({open:e,onClose:t,entityId:n,name:r,icon:i,stopOnlyMoving:a=!1})=>{let o=J(),s=z(),c=K(n),l=Number(c?.attributes.current_position),u=c?Number.isFinite(l)?`${l} %`:void 0:o(`not_found`);return(0,C.jsx)(ap,{open:e,onClose:t,title:r,subtitle:u,icon:i,iconColor:s.colors.cover,width:34,children:(0,C.jsx)(Lm,{entityId:n,stopOnlyMoving:a})})}),zm=(0,v.memo)(({tile:e})=>{let t=K(e.entity||void 0),[n,r]=(0,v.useState)(!1),i=e.name||t?.attributes.friendly_name||e.entity,a=e.icon||t?.attributes.icon||cd(e.entity||`cover.x`);return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Nm,{tile:e,onDetails:t?()=>r(!0):void 0}),t&&(0,C.jsx)(Rm,{open:n,onClose:()=>r(!1),entityId:e.entity,name:i,icon:a,stopOnlyMoving:e.options.stop_only_moving===!0})]})}),Bm=H.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(${U(10.5)}, 1fr));
  gap: ${U(.6)};

  grid-auto-flow: dense;

  > div {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    grid-template-rows: auto auto;
    column-gap: ${U(.6)};
    align-items: center;
    padding: ${U(.6)} ${U(.8)};
    border-radius: ${U(1)};
    background: ${({theme:e})=>e.bubble.background};
  }

  /* Two rows high: the reading on top as in every fact, a dial under it. */
  > .tall {
    grid-row: span 2;
    grid-template-rows: auto auto minmax(0, 1fr);
    align-items: start;
  }

  .icon {
    grid-row: 1 / 3;
    font-size: ${U(1.6)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .label {
    font-size: ${U(.85)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .value {
    font-size: ${U(1.15)};
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`,Vm=H.span`
  display: inline-flex;
  align-items: center;
  gap: ${U(.3)};
  height: ${U(1.8)};
  padding: 0 ${U(.7)} 0 ${U(.5)};
  border-radius: ${U(.9)};
  font-size: ${U(.8)};
  font-weight: 600;
  white-space: nowrap;
  /* A wash of its colour, the way a lit icon sits on one. */
  background: ${({$color:e,theme:t})=>e?`color-mix(in srgb, ${e} 18%, transparent)`:t.bubble.icon};
  color: ${({$color:e,theme:t})=>e??t.text.secondary};

  .chip-icon {
    font-size: ${U(1)};
  }

  /* One that does something: a press brightens it, as a button's does. */
  &:is(button) {
    transition: filter 0.2s ease;
  }

  &:is(button):active {
    filter: brightness(1.3);
  }
`,Hm=(0,v.memo)(({icon:e,label:t,color:n,title:r,onClick:i,action:a})=>(0,C.jsxs)(Vm,{as:i?`button`:`span`,type:i?`button`:void 0,onClick:i,$color:n,"data-tip":r??t,children:[(0,C.jsx)(X,{className:`chip-icon`,icon:e}),(0,C.jsx)(`span`,{className:`chip-label`,children:t}),a&&(0,C.jsx)(X,{className:`chip-icon`,icon:a})]})),Um=`adaptive_cover_pro`,Wm={target:`sensor:Cover_Position`,control:`sensor:control_status`,decision:`sensor:decision_trace`,forecast:`sensor:position_forecast`,manualEnd:`sensor:manual_override_end_time`,motion:`sensor:motion_status`,climate:`sensor:climate_status`,startSun:`sensor:Start Sun`,endSun:`sensor:End Sun`,sun:`sensor:sun_position`,lastAction:`sensor:last_cover_action`,manual:`binary_sensor:manual_override`,sunInFront:`binary_sensor:sun_motion`,enabled:`switch:Integration Enabled`,automatic:`switch:Automatic Control`,climateMode:`switch:Climate Mode`,motionControl:`switch:Motion Control`,resetManual:`button:Reset Manual Override`};function Gm(e,t){let n=new Map;for(let r of e){if(r.platform!==`adaptive_cover_pro`||r.config_entry_id!==t)continue;let e=`${t}_`;r.unique_id.startsWith(e)&&n.set(`${r.entity_id.split(`.`)[0]}:${r.unique_id.slice(e.length)}`,r.entity_id)}let r={};for(let[e,t]of Object.entries(Wm)){let i=n.get(t);i&&(r[e]=i)}return r}function Km(e,t){for(let[n,r]of Object.entries(t)){if(!n.startsWith(`sensor.`))continue;let t=r.attributes.actual_positions;if(t&&typeof t==`object`&&e in t)return n}}var qm={auto:{icon:`mdi:autorenew`,color:`#4caf50`},manual:{icon:`mdi:hand-back-right`,color:`#ff9800`},weather:{icon:`mdi:shield-sun`,color:`#f44336`},glare_zone:{icon:`mdi:weather-sunny-alert`,color:`#f44336`},climate:{icon:`mdi:thermostat`,color:`#009688`},cloud:{icon:`mdi:weather-cloudy`,color:`#2196f3`},custom_position:{icon:`mdi:bookmark`,color:`#9c27b0`},solar:{icon:`mdi:white-balance-sunny`,color:`#4caf50`},motion:{icon:`mdi:motion-sensor`,color:`#ffeb3b`},off:{icon:`mdi:power`,color:`#9e9e9e`},off_schedule:{icon:`mdi:clock-alert-outline`,color:`#607d8b`}};function Jm(e){if(e)return e.startsWith(`custom_position`)?`custom_position`:{manual_override:`manual`,manual:`manual`,weather_override:`weather`,weather:`weather`,motion_timeout:`motion`,motion:`motion`,cloud_suppression:`cloud`,cloud:`cloud`,glare_zone:`glare_zone`,climate:`climate`,solar:`solar`}[e]}function Ym(e){if(e.enabled===!1)return`off`;if(e.automatic===!1)return null;let t=Jm(e.winner),n=e.manual&&t!==`custom_position`?`manual`:t??`auto`;if(n===`auto`){let t=e.trace.map(e=>e.matched?Jm(e.handler):void 0).find(e=>e&&e!==`motion`);t&&(n=t)}return e.inTimeWindow===!1&&n!==`manual`?`off_schedule`:n}function Xm(e,t){return e.enabled!==!1&&e.automatic===!0&&!e.manual&&t!==`auto`&&t!==`off_schedule`}var Zm={manual_override:`manual`,motion_timeout:`motion`,cloud_suppression:`cloud`};function Qm(e,t){return t?e.filter(e=>{let n=e.handler.startsWith(`custom_position`)?`custom_position`:Zm[e.handler]??e.handler;return t.includes(n)}):e}var $m={auto:`acp_badge_auto`,manual:`acp_badge_manual`,weather:`acp_badge_weather`,glare_zone:`acp_badge_glare_zone`,climate:`acp_badge_climate`,cloud:`acp_badge_cloud`,custom_position:`acp_badge_custom_position`,solar:`acp_badge_solar`,motion:`acp_badge_motion`,off:`acp_badge_off`,off_schedule:`acp_badge_off_schedule`},eh={active:`acp_status_active`,calibrating:`acp_status_calibrating`,outside_time_window:`acp_status_outside_time_window`,position_delta_too_small:`acp_status_position_delta_too_small`,time_delta_too_small:`acp_status_time_delta_too_small`,manual_override:`acp_status_manual_override`,automatic_control_off:`acp_status_automatic_control_off`,sun_not_visible:`acp_status_sun_not_visible`,weather_override_active:`acp_status_weather_override_active`,motion_timeout:`acp_status_motion_timeout`},th={not_configured:`acp_motion_not_configured`,motion_detected:`acp_motion_motion_detected`,timeout_pending:`acp_motion_timeout_pending`,no_motion:`acp_motion_no_motion`,holding:`acp_motion_holding`,waiting_for_data:`acp_motion_waiting_for_data`},nh={summer_mode:`acp_climate_summer_mode`,winter_mode:`acp_climate_winter_mode`,intermediate:`acp_climate_intermediate`},rh={weather:`acp_handler_weather`,manual_override:`acp_handler_manual_override`,custom_position:`acp_handler_custom_position`,motion_timeout:`acp_handler_motion_timeout`,cloud_suppression:`acp_handler_cloud_suppression`,climate:`acp_handler_climate`,glare_zone:`acp_handler_glare_zone`,solar:`acp_handler_solar`,default:`acp_handler_default`},ih=e=>rh[e.startsWith(`custom_position`)?`custom_position`:e];function ah(e){let t=K(e.enabled),n=K(e.automatic),r=K(e.manual),i=K(e.decision),a=K(e.manualEnd),o=K(e.sunInFront),s=e=>e===`on`||e!==`off`&&void 0,c=Array.isArray(i?.attributes.trace)?i.attributes.trace:[],l={enabled:s(t?.state),automatic:s(n?.state),manual:r?.state===`on`,winner:i?.state,trace:c,inTimeWindow:i?.attributes.in_time_window},u=Ym(l),d=a?Date.parse(a.state):NaN;return{badge:u,auto:Xm(l,u),manual:l.manual,manualUntil:l.manual&&Number.isFinite(d)?new Date(d):null,trace:c,winner:i?.state,sunAway:l.enabled!==!1&&l.automatic===!0&&!l.manual&&o?.state===`off`}}var oh=(0,v.memo)(({entities:e})=>{let t=J(),n=q(),r=Y(),i=ah(e),{badge:a}=i,o=i.manualUntil?.toLocaleTimeString(n,{hour:`2-digit`,minute:`2-digit`});return(0,C.jsxs)(C.Fragment,{children:[i.auto&&(0,C.jsx)(Hm,{icon:qm.auto.icon,color:qm.auto.color,label:t(`acp_badge_auto`)}),a&&(0,C.jsx)(Hm,{icon:qm[a].icon,color:qm[a].color,label:a===`manual`&&o?o:t($m[a]),title:a===`manual`&&e.resetManual?t(`acp_reset_manual`):t($m[a]),action:a===`manual`&&e.resetManual?`mdi:restore`:void 0,onClick:a===`manual`&&e.resetManual?()=>void r(`button`,`press`,void 0,{entity_id:e.resetManual}):void 0})]})}),sh=(e,t)=>(Math.min(t.end,Math.max(t.start,e))-t.start)/(t.end-t.start)*t.width,ch=(e,t)=>t.height-Math.min(100,Math.max(0,e))/100*t.height;function lh(e,t){let n=[...e].sort((e,t)=>e.t-t.t),r=n.filter(e=>e.t<=t.start).pop(),i=n.filter(e=>e.t>t.start&&e.t<=t.end),a=r??i[0];if(!a)return``;let o=`M${sh(r?t.start:a.t,t).toFixed(1)},${ch(a.v,t).toFixed(1)}`;for(let e of r?i:i.slice(1))o+=` H${sh(e.t,t).toFixed(1)} V${ch(e.v,t).toFixed(1)}`;return`${o} H${sh(t.end,t).toFixed(1)}`}function uh(e,t,n){let r=[...e].sort((e,t)=>e.t-t.t),i=[];return r.forEach((e,a)=>{let o=Math.max(t,e.t),s=Math.min(n,r[a+1]?.t??n);if(s<=o)return;let c=i[i.length-1];c&&c.key===e.key&&c.to===o?c.to=s:i.push({from:o,to:s,key:e.key})}),i}function dh(e,t,n){return Math.min(1,Math.max(0,(e-t)/(n-t)))}function fh(e,t){let n;for(let r of e){if(r.t>t)break;n=r.v}return n}function ph(e,t){let[n,r]=(0,v.useState)(null),i=n=>{let i=n.currentTarget.getBoundingClientRect(),a=Math.min(1,Math.max(0,(n.clientX-i.left)/i.width));r(e+a*(t-e))};return{t:n,handlers:{onPointerMove:i,onPointerDown:i,onPointerLeave:e=>e.pointerType===`mouse`&&r(null)}}}var mh=500,hh=100,gh=H.div`
  display: flex;
  flex-direction: column;
  gap: ${U(.35)};
  padding: ${U(.8)};
  border-radius: ${U(1)};
  background: ${({theme:e})=>e.bubble.background};

  /* Hovered or touched, it shows what held at that moment. */
  .plot {
    position: relative;
    cursor: default;
    /* A finger drags along it; the popup still scrolls up and down. */
    touch-action: pan-y;
  }

  svg {
    display: block;
    width: 100%;
    height: ${U(7)};
    overflow: visible;
  }

  .grid {
    stroke: rgba(255, 255, 255, 0.07);
    stroke-width: 1;
  }

  .band {
    position: relative;
    height: ${U(.5)};
    border-radius: ${U(.3)};
    overflow: hidden;
    background: ${({theme:e})=>e.bubble.icon};
  }

  .band span {
    position: absolute;
    top: 0;
    bottom: 0;
  }

  .axis {
    display: flex;
    justify-content: space-between;
    font-size: ${U(.8)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .legend {
    display: flex;
    flex-wrap: wrap;
    gap: ${U(1)};
    font-size: ${U(.8)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .legend span {
    display: inline-flex;
    align-items: center;
    gap: ${U(.35)};
  }

  .legend i {
    width: ${U(.9)};
    height: ${U(.25)};
    border-radius: ${U(.15)};
  }
`,_h=(0,v.memo)(({start:e,end:t,lines:n,bands:r,marker:i})=>{let a=q(),o={start:e,end:t,width:mh,height:hh},s=e=>new Date(e).toLocaleTimeString(a,{hour:`2-digit`,minute:`2-digit`}),c=ph(e,t),l=c.t===null?null:dh(c.t,e,t),u=c.t===null?[]:n.flatMap(e=>{let t=fh(e.points,c.t);return t===void 0?[]:[`${e.label} ${Math.round(t)} %`]});return(0,C.jsxs)(gh,{children:[(0,C.jsxs)(`div`,{className:`plot`,...c.handlers,children:[(0,C.jsxs)(`svg`,{viewBox:`0 -4 ${mh} 108`,preserveAspectRatio:`none`,"aria-hidden":`true`,children:[[0,50,100].map(e=>(0,C.jsx)(`line`,{className:`grid`,x1:0,x2:mh,y1:hh-e,y2:hh-e,vectorEffect:`non-scaling-stroke`},e)),n.map(e=>(0,C.jsx)(`path`,{d:lh(e.points,o),fill:`none`,stroke:e.color,strokeWidth:2,strokeDasharray:e.dashed?`5 4`:void 0,strokeLinejoin:`round`,vectorEffect:`non-scaling-stroke`},e.label)),l!==null&&(0,C.jsx)(`line`,{x1:l*mh,x2:l*mh,y1:0,y2:hh,stroke:`rgba(255, 255, 255, 0.7)`,strokeWidth:1,vectorEffect:`non-scaling-stroke`}),i!==void 0&&(0,C.jsx)(`line`,{x1:dh(i,e,t)*mh,x2:dh(i,e,t)*mh,y1:0,y2:hh,stroke:`rgba(255, 255, 255, 0.5)`,strokeWidth:1,vectorEffect:`non-scaling-stroke`})]}),l!==null&&c.t!==null&&u.length>0&&(0,C.jsx)(Fp,{style:{left:`${Math.min(88,Math.max(12,l*100))}%`,top:0},children:[s(c.t),...u].join(` · `)})]}),r&&r.length>0&&(0,C.jsx)(`div`,{className:`band`,children:r.map(n=>(0,C.jsx)(`span`,{"data-tip":n.key,style:{left:`${dh(n.from,e,t)*100}%`,width:`${(dh(n.to,e,t)-dh(n.from,e,t))*100}%`,background:n.color}},`${n.from}-${n.key}`))}),(0,C.jsxs)(`div`,{className:`axis`,children:[(0,C.jsx)(`span`,{children:s(e)}),(0,C.jsx)(`span`,{children:s((e+t)/2)}),(0,C.jsx)(`span`,{children:s(t)})]}),(0,C.jsx)(`div`,{className:`legend`,children:n.map(e=>(0,C.jsxs)(`span`,{children:[(0,C.jsx)(`i`,{style:{background:e.color}}),e.label]},e.label))})]})}),vh=Math.PI/180;function yh(e,t,n){let r=e/864e5-10957.5,i=(357.529+.98560028*r)*vh,a=(280.459+.98564736*r+1.915*Math.sin(i)+.02*Math.sin(2*i))*vh,o=(23.439-36e-8*r)*vh,s=Math.atan2(Math.cos(o)*Math.sin(a),Math.cos(a)),c=Math.asin(Math.sin(o)*Math.sin(a)),l=((18.697374558+24.06570982441908*r)*15+n)*vh-s,u=t*vh,d=Math.asin(Math.sin(u)*Math.sin(c)+Math.cos(u)*Math.cos(c)*Math.cos(l));return{azimuth:(Math.atan2(Math.sin(l),Math.cos(l)*Math.sin(u)-Math.tan(c)*Math.cos(u))/vh+180+360)%360,elevation:d/vh}}function bh(e,t,n,r=10){let i=Math.round(1440/r);return Array.from({length:i+1},(i,a)=>{let o=e+a*r*6e4;return{t:o,...yh(o,t,n)}})}function xh(e,t,n){let r=n*(90-Math.min(90,Math.max(0,t)))/90;return{x:r*Math.sin(e*vh),y:-r*Math.cos(e*vh)}}function Sh(e,t,n){let r=xh(e,0,n),i=xh(t,0,n),a=+(((t-e)%360+360)%360>180);return`M0,0 L${r.x.toFixed(2)},${r.y.toFixed(2)} A${n},${n} 0 ${a} 1 ${i.x.toFixed(2)},${i.y.toFixed(2)} Z`}var Ch=100,wh=-20,Th=90,Eh=H.div`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: ${U(.6)};

  > div {
    display: flex;
    flex-direction: column;
    gap: ${U(.5)};
    padding: ${U(.8)};
    border-radius: ${U(1)};
    background: ${({theme:e})=>e.bubble.background};
    min-width: 0;
  }

  .compass svg {
    width: ${U(13)};
    height: ${U(13)};
    overflow: visible;
  }

  /* Hovered or touched, it shows the sun's height at that moment. */
  .plot {
    position: relative;
    cursor: default;
    touch-action: pan-y;
  }

  .plot svg {
    display: block;
    width: 100%;
    height: ${U(10.5)};
    overflow: visible;
  }

  /* Now, as HTML over the chart: it stays round however the chart is stretched. */
  .dot {
    position: absolute;
    width: ${U(.9)};
    height: ${U(.9)};
    border-radius: 50%;
    transform: translate(-50%, -50%);
    box-shadow: 0 0 0 ${U(.3)} rgba(0, 0, 0, 0.35);
  }

  .ring {
    fill: none;
    stroke: rgba(255, 255, 255, 0.1);
    stroke-width: 1;
  }

  .cardinal {
    font-size: 13px;
    fill: ${({theme:e})=>e.text.secondary};
    text-anchor: middle;
    dominant-baseline: central;
  }

  .caption {
    display: flex;
    justify-content: space-between;
    gap: ${U(.6)};
    font-size: ${U(.82)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .caption strong {
    color: ${({theme:e})=>e.text.primary};
    font-weight: 600;
  }

  .axis {
    display: flex;
    justify-content: space-between;
    font-size: ${U(.8)};
    color: ${({theme:e})=>e.text.secondary};
  }
`,Dh=e=>Number.isFinite(Number(e))&&e!==null?Number(e):void 0,Oh=(0,v.memo)(({entities:e})=>{let t=J(),n=z(),r=q(),i=K(e.sun),a=K(e.startSun),o=K(e.endSun),s=K(e.sunInFront),c=I(e=>e.config?.latitude),l=I(e=>e.config?.longitude),u=Wp(6e4),d=new Date(u).setHours(0,0,0,0),f=d+864e5,p=ph(d,f),m=(0,v.useMemo)(()=>c!==void 0&&l!==void 0?bh(d,c,l):[],[d,c,l]),h=i?.attributes??{},g=Dh(i?.state),_=Dh(h.elevation),y=Dh(h.window_azimuth),b=Dh(h.fov_left)??0,x=Dh(h.fov_right)??0,S=Array.isArray(h.blind_spot_ranges)?h.blind_spot_ranges:[],ee=s?.state===`on`,w=e=>{let t=e?Date.parse(e):NaN;return Number.isFinite(t)?new Date(t).toLocaleTimeString(r,{hour:`2-digit`,minute:`2-digit`}):`–`},te=e=>(e%360+360)%360,T=e=>e===void 0?`–`:`${sf(e,r,0)}°`,ne=n.colors.warm,E=m.filter(e=>e.elevation>0).map(e=>xh(e.azimuth,e.elevation,Ch)).map(e=>`${e.x.toFixed(1)},${e.y.toFixed(1)}`),re=g!==void 0&&_!==void 0?xh(g,_,Ch):null,ie=y===void 0?null:xh(y,0,Ch*.78),ae=e=>100-(Math.min(Th,Math.max(wh,e))-wh)/110*100,oe=m.map((e,t)=>`${t?`L`:`M`}${(dh(e.t,d,f)*500).toFixed(1)},${ae(e.elevation).toFixed(1)}`).join(` `),se=a?Date.parse(a.state):NaN,ce=o?Date.parse(o.state):NaN,le=dh(u,d,f)*500,ue=e=>m.length?m[Math.min(m.length-1,Math.max(0,Math.round((e-d)/864e5*(m.length-1))))].elevation:void 0,de=ue(u),fe=p.t===null?void 0:ue(p.t),pe=p.t===null?null:dh(p.t,d,f);return i?(0,C.jsxs)(Eh,{children:[(0,C.jsxs)(`div`,{className:`compass`,children:[(0,C.jsxs)(`svg`,{viewBox:`-114 -114 228 228`,role:`img`,"aria-label":t(`acp_window`),children:[[Ch,200/3,Ch/3].map(e=>(0,C.jsx)(`circle`,{className:`ring`,r:e},e)),y!==void 0&&(0,C.jsx)(`path`,{d:Sh(y-b,y+x,Ch),fill:`color-mix(in srgb, ${n.colors.accent} 16%, transparent)`,stroke:`color-mix(in srgb, ${n.colors.accent} 45%, transparent)`,strokeDasharray:`4 3`,"data-tip":t(`acp_tip_fov`,{from:T(te(y-b)),to:T(te(y+x))})}),S.map(([e,r])=>(0,C.jsx)(`path`,{d:Sh(e,r,Ch),fill:`color-mix(in srgb, ${n.colors.alert} 16%, transparent)`,"data-tip":t(`acp_tip_blind`,{from:T(e),to:T(r)})},`${e}-${r}`)),E.length>1&&(0,C.jsx)(`polyline`,{points:E.join(` `),fill:`none`,stroke:ne,strokeOpacity:.55,strokeWidth:1.5,strokeDasharray:`2 4`}),E.length>1&&(0,C.jsx)(`polyline`,{points:E.join(` `),fill:`none`,stroke:`transparent`,strokeWidth:10,"data-tip":t(`acp_tip_path`)}),ie&&(0,C.jsxs)(`g`,{"data-tip":t(`acp_tip_window`,{bearing:T(y)}),children:[(0,C.jsx)(`line`,{x1:0,y1:0,x2:ie.x,y2:ie.y,stroke:n.colors.cover,strokeWidth:3,strokeLinecap:`round`}),(0,C.jsx)(`line`,{x1:0,y1:0,x2:ie.x,y2:ie.y,stroke:`transparent`,strokeWidth:12})]}),(0,C.jsx)(`circle`,{r:3,fill:n.colors.cover}),[`N`,`E`,`S`,`W`].map((e,n)=>{let r=xh(n*90,0,109);return(0,C.jsx)(`text`,{className:`cardinal`,x:r.x,y:r.y,children:t(`compass_${e.toLowerCase()}`)},e)}),re&&_!==void 0&&_>0&&(0,C.jsxs)(`g`,{"data-tip":`${t(`acp_tip_sun`,{azimuth:T(g),elevation:T(_)})}\n${t(ee?`acp_sun_on_window`:`acp_sun_off_window`)}`,children:[ee&&(0,C.jsx)(`circle`,{cx:re.x,cy:re.y,r:13,fill:ne,opacity:.25}),(0,C.jsx)(`circle`,{cx:re.x,cy:re.y,r:7,fill:ne})]})]}),(0,C.jsxs)(`div`,{className:`caption`,children:[(0,C.jsxs)(`span`,{children:[t(`acp_window`),` `,(0,C.jsx)(`strong`,{children:T(y)})]}),(0,C.jsxs)(`span`,{children:[t(`acp_sun`),` `,(0,C.jsx)(`strong`,{children:T(g)}),` / `,(0,C.jsx)(`strong`,{children:T(_)})]})]})]}),(0,C.jsxs)(`div`,{className:`day`,children:[(0,C.jsxs)(`div`,{className:`caption`,children:[(0,C.jsx)(`span`,{children:t(`acp_sun_today`)}),(0,C.jsxs)(`span`,{children:[t(`acp_sun_window`),` `,(0,C.jsx)(`strong`,{children:w(a?.state)}),` – `,(0,C.jsx)(`strong`,{children:w(o?.state)})]})]}),(0,C.jsxs)(`div`,{className:`plot`,...p.handlers,children:[(0,C.jsxs)(`svg`,{viewBox:`0 0 500 100`,preserveAspectRatio:`none`,"aria-hidden":`true`,children:[Number.isFinite(se)&&Number.isFinite(ce)&&(0,C.jsx)(`rect`,{x:dh(se,d,f)*500,width:(dh(ce,d,f)-dh(se,d,f))*500,y:0,height:100,fill:`color-mix(in srgb, ${n.colors.accent} 16%, transparent)`}),(0,C.jsx)(`line`,{x1:0,x2:500,y1:ae(0),y2:ae(0),stroke:`rgba(255, 255, 255, 0.18)`,strokeWidth:1,vectorEffect:`non-scaling-stroke`}),(0,C.jsx)(`path`,{d:oe,fill:`none`,stroke:ne,strokeWidth:2,vectorEffect:`non-scaling-stroke`}),(0,C.jsx)(`line`,{x1:le,x2:le,y1:0,y2:100,stroke:`rgba(255, 255, 255, 0.45)`,strokeWidth:1,vectorEffect:`non-scaling-stroke`}),pe!==null&&(0,C.jsx)(`line`,{x1:pe*500,x2:pe*500,y1:0,y2:100,stroke:`rgba(255, 255, 255, 0.7)`,strokeWidth:1,vectorEffect:`non-scaling-stroke`})]}),de!==void 0&&(0,C.jsx)(`span`,{className:`dot`,style:{left:`${le/500*100}%`,top:`${ae(de)/100*100}%`,background:ne}}),pe!==null&&p.t!==null&&fe!==void 0&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`span`,{className:`dot`,style:{left:`${pe*100}%`,top:`${ae(fe)/100*100}%`,background:`#fff`}}),(0,C.jsxs)(Fp,{style:{left:`${Math.min(88,Math.max(12,pe*100))}%`,top:0},children:[w(new Date(p.t).toISOString()),` · `,T(fe)]})]})]}),(0,C.jsxs)(`div`,{className:`axis`,children:[(0,C.jsx)(`span`,{children:`00:00`}),(0,C.jsx)(`span`,{children:`06:00`}),(0,C.jsx)(`span`,{children:`12:00`}),(0,C.jsx)(`span`,{children:`18:00`}),(0,C.jsx)(`span`,{children:`24:00`})]})]})]}):null}),kh=H.section`
  display: flex;
  flex-direction: column;

  > button {
    display: flex;
    align-items: center;
    gap: ${U(.6)};
    width: 100%;
    padding: ${U(.6)} ${U(.8)};
    border-radius: ${U(1)};
    text-align: left;
    font-size: ${U(1.05)};
    font-weight: 600;
    color: ${({theme:e})=>e.text.secondary};
    ${({theme:e})=>vf(e.bubble.hover,e.bubble.pressed)}
  }

  > button .chevron {
    font-size: ${U(1.3)};
    transition: transform 0.25s ease;
  }

  &[data-open='true'] > button .chevron {
    transform: rotate(90deg);
  }

  > button .extra {
    margin-left: auto;
    font-size: ${U(.85)};
    font-weight: 400;
  }

  /* Opened and closed by its height, animated: a grid row from nothing to its content. */
  .fold {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 0.3s ease;
  }

  &[data-open='true'] .fold {
    grid-template-rows: 1fr;
  }

  .fold > div {
    min-height: 0;
    overflow: hidden;
  }

  .inner {
    padding-top: ${U(.6)};
  }
`,Ah=({title:e,extra:t,children:n})=>{let[r,i]=(0,v.useState)(!1),[a,o]=(0,v.useState)(!1);return(0,C.jsxs)(kh,{"data-open":r,children:[(0,C.jsxs)(`button`,{type:`button`,"aria-expanded":r,onClick:()=>{i(!r),o(!0)},children:[(0,C.jsx)(X,{className:`chevron`,icon:`mdi:chevron-right`}),e,t&&(0,C.jsx)(`span`,{className:`extra`,children:t})]}),(0,C.jsx)(`div`,{className:`fold`,children:(0,C.jsx)(`div`,{children:(0,C.jsx)(`div`,{className:`inner`,children:a&&n()})})})]})},jh=H.div`
  display: flex;
  flex-direction: column;
  max-height: ${U(24)};
  overflow-y: auto;
  padding-right: ${U(.3)};

  .day {
    position: sticky;
    top: 0;
    z-index: 1;
    padding: ${U(.4)} 0 ${U(.3)};
    font-size: ${U(.85)};
    font-weight: 600;
    color: ${({theme:e})=>e.text.secondary};
    background: rgba(24, 24, 28, 0.96);
  }

  .row {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    gap: ${U(.7)};
    align-items: baseline;
    padding: ${U(.45)} ${U(.2)};
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  }

  .dot {
    width: ${U(.6)};
    height: ${U(.6)};
    border-radius: 50%;
    transform: translateY(-1px);
  }

  .what {
    font-size: ${U(.92)};
    font-weight: 600;
    overflow-wrap: anywhere;
  }

  .who {
    font-size: ${U(.82)};
    font-weight: 400;
    color: ${({theme:e})=>e.text.secondary};
  }

  .when {
    font-size: ${U(.82)};
    color: ${({theme:e})=>e.text.secondary};
    font-variant-numeric: tabular-nums;
  }

  .empty {
    padding: ${U(.6)} 0;
    font-size: ${U(.9)};
    color: ${({theme:e})=>e.text.secondary};
  }
`,Mh=H.div`
  display: flex;
  flex-direction: column;
  gap: ${U(.6)};

  .meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: ${U(1)};
    font-size: ${U(.82)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .copy {
    margin-left: auto;
    font-size: ${U(.85)};
    font-weight: 600;
    color: ${({theme:e})=>e.colors.accent};
  }

  input {
    padding: ${U(.55)} ${U(.8)};
    border-radius: ${U(1)};
    border: 1px solid rgba(255, 255, 255, 0.08);
    background: ${({theme:e})=>e.bubble.background};
    color: inherit;
    font: inherit;
    font-size: ${U(.9)};
  }

  .event {
    display: grid;
    grid-template-columns: ${U(3.6)} minmax(0, 0.9fr) minmax(0, 1.4fr);
    gap: ${U(.8)};
    padding: ${U(.5)} ${U(.6)};
    border-left: 3px solid var(--event-color);
    border-radius: ${U(.3)};
    background: ${({theme:e})=>e.bubble.background};
    font-size: ${U(.82)};
  }

  .event .name {
    font-weight: 600;
    overflow-wrap: anywhere;
  }

  .event .details {
    font-family: ui-monospace, 'SFMono-Regular', Menlo, monospace;
    font-size: ${U(.75)};
    color: ${({theme:e})=>e.text.secondary};
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }
`,Nh=({entityIds:e,decisionId:t,controlId:n,coverId:r})=>{let i=J(),a=z(),o=q(),s=id(),[c,l]=(0,v.useState)(null),u=e.join(` `),d=I(t=>e.map(e=>t.entities[e]?.attributes.friendly_name??e).join(`
`));if((0,v.useEffect)(()=>{if(!s)return;let e=!0,t=Date.now();return s.sendMessagePromise({type:`logbook/get_events`,start_time:new Date(t-864e5).toISOString(),end_time:new Date(t).toISOString(),entity_ids:u.split(` `)}).then(t=>e&&l([...t].sort((e,t)=>t.when-e.when))).catch(()=>e&&l([])),()=>{e=!1}},[s,u]),!c)return(0,C.jsx)(jh,{children:(0,C.jsx)(`div`,{className:`empty`,children:i(`loading_short`)})});if(!c.length)return(0,C.jsx)(jh,{children:(0,C.jsx)(`div`,{className:`empty`,children:i(`acp_no_activity`)})});let f=e=>e.entity_id===r?a.colors.cover:e.entity_id===t?qm[Jm(e.state)??`auto`].color:a.text.muted,p=t=>{let n=t?e.indexOf(t):-1;return n>=0?d.split(`
`)[n]:t??``},m=e=>{if(e.message)return e.message;let a=e.state??``;if(e.entity_id===r&&mm[a])return i(mm[a]);let o=e.entity_id===t?ih(a):void 0;return o?i(o):e.entity_id===n&&eh[a]?i(eh[a]):a===`on`?i(`on`):a===`off`?i(`off`):a},h=e=>new Date(e*1e3).toLocaleDateString(o,{weekday:`long`,day:`numeric`,month:`long`});return(0,C.jsx)(jh,{children:c.map((e,t)=>{let n=h(e.when),r=t===0||h(c[t-1].when)!==n;return(0,C.jsxs)(`div`,{children:[r&&(0,C.jsx)(`div`,{className:`day`,children:n}),(0,C.jsxs)(`div`,{className:`row`,children:[(0,C.jsx)(`span`,{className:`dot`,style:{background:f(e)}}),(0,C.jsxs)(`span`,{className:`what`,children:[m(e),` `,(0,C.jsx)(`span`,{className:`who`,children:e.name??p(e.entity_id)})]}),(0,C.jsx)(`span`,{className:`when`,children:new Date(e.when*1e3).toLocaleTimeString(o,{hour:`2-digit`,minute:`2-digit`})})]})]},`${e.when}-${e.entity_id}-${t}`)})})},Ph=e=>/fail|error|gave_up/.test(e)?`#f44336`:/skip/.test(e)?`#ff9800`:/sent|command/.test(e)?`#4caf50`:`rgba(255,255,255,0.25)`,Fh=({targetId:e})=>{let t=J(),n=q(),r=Y(),[i,a]=(0,v.useState)(null),[o,s]=(0,v.useState)(``),[c,l]=(0,v.useState)(!1);(0,v.useEffect)(()=>{let t=!0;return r(`adaptive_cover_pro`,`get_diagnostics`,{},{entity_id:e},!0).then(e=>{if(!t)return;let n=e?.response?.entries??{},r=Object.values(n)[0];a({raw:e?.response,value:r?.diagnostics??{}})}).catch(()=>t&&a({raw:null,value:{}})),()=>{t=!1}},[r,e]);let u=(0,v.useMemo)(()=>[...i?.value.event_timeline??[]].reverse(),[i]);if(!i)return(0,C.jsx)(Mh,{children:(0,C.jsx)(`div`,{className:`meta`,children:t(`loading_short`)})});let d=o.trim().toLowerCase(),f=d?u.filter(e=>JSON.stringify(e).toLowerCase().includes(d)):u,p=e=>{let t=typeof e==`number`?e*(e<0xe8d4a51000?1e3:1):Date.parse(String(e));return Number.isFinite(t)?new Date(t).toLocaleTimeString(n,{hour:`2-digit`,minute:`2-digit`}):``},m=async()=>{let e=JSON.stringify(i.raw,null,2);try{await navigator.clipboard.writeText(e)}catch{let t=document.createElement(`textarea`);t.value=e,document.body.append(t),t.select(),document.execCommand(`copy`),t.remove()}l(!0),window.setTimeout(()=>l(!1),2e3)},h=i.value.data_window;return(0,C.jsxs)(Mh,{children:[(0,C.jsxs)(`div`,{className:`meta`,children:[(0,C.jsx)(`span`,{children:t(`acp_events_count`,{shown:f.length,all:u.length})}),i.value.debug_config?.debug_event_buffer_size!==void 0&&(0,C.jsx)(`span`,{children:t(`acp_buffer_size`,{size:i.value.debug_config.debug_event_buffer_size})}),h?.start&&(0,C.jsxs)(`span`,{children:[p(h.start),` – `,p(h.end)]}),(0,C.jsx)(`button`,{type:`button`,className:`copy`,onClick:()=>void m(),children:t(c?`acp_copied`:`acp_copy_diagnostics`)})]}),(0,C.jsx)(`input`,{type:`search`,value:o,placeholder:t(`acp_filter_events`),onChange:e=>s(e.target.value)}),(0,C.jsx)(jh,{children:f.map((e,t)=>{let{ts:n,event:r=``,...i}=e;return(0,C.jsxs)(`div`,{className:`event`,style:{"--event-color":Ph(r)},children:[(0,C.jsx)(`span`,{children:p(n)}),(0,C.jsx)(`span`,{className:`name`,children:r}),(0,C.jsx)(`span`,{className:`details`,children:Object.entries(i).map(([e,t])=>`${e}=${typeof t==`object`?JSON.stringify(t):String(t)}`).join(`
`)})]},`${String(n)}-${t}`)})})]})},Ih=(0,v.memo)(({coverId:e,entities:t})=>{let n=J(),r=[e,t.decision,t.lastAction,t.manual,t.sunInFront,t.control].filter(e=>!!e);return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Ah,{title:n(`acp_activity`),children:()=>(0,C.jsx)(Nh,{entityIds:r,decisionId:t.decision,controlId:t.control,coverId:e})}),t.target&&(0,C.jsx)(Ah,{title:n(`acp_event_buffer`),children:()=>(0,C.jsx)(Fh,{targetId:t.target})})]})}),Lh=3e5;function Rh(e,t,n,r){let i=id(),[a,o]=(0,v.useState)(null),s=`${e}|${t}|${n}|${r}`;return(0,v.useEffect)(()=>{if(!i)return;let a=!0,c=()=>{let c=Date.now(),l=c-r*36e5,u=[e,t,n].filter(e=>!!e);i.sendMessagePromise({type:`history/history_during_period`,entity_ids:u,start_time:new Date(l).toISOString(),end_time:new Date(c).toISOString(),minimal_response:!1,no_attributes:!1,significant_changes_only:!1}).then(r=>{if(!a)return;let i=e=>(e.lc??e.lu)*1e3,u={},d=(r[e]??[]).flatMap(e=>{u=e.a??u;let t=Number(u.current_position);return Number.isFinite(t)?[{t:i(e),v:t}]:[]}),f=(t?r[t]??[]:[]).flatMap(e=>{let t=Number(e.s);return e.s!==``&&Number.isFinite(t)?[{t:i(e),v:t}]:[]}),p=(n?r[n]??[]:[]).filter(e=>e.s!==`unknown`&&e.s!==`unavailable`).map(e=>({t:i(e),key:e.s}));o({key:s,value:{actual:d,target:f,winners:p},start:l,end:c})}).catch(()=>void 0)};c();let l=window.setInterval(c,Lh);return()=>{a=!1,window.clearInterval(l)}},[i,e,t,n,r,s]),a?.key===s?a:null}var zh=H(Bm)`
  grid-template-columns: repeat(auto-fit, minmax(${U(14)}, 1fr));
`,Bh=H.div`
  display: flex;
  flex-direction: column;
  gap: ${U(1.4)};

  h3 {
    margin: 0 0 ${U(.5)};
    font-size: ${U(1.05)};
    font-weight: 600;
    color: ${({theme:e})=>e.text.secondary};
  }

  .badges {
    display: flex;
    flex-wrap: wrap;
    gap: ${U(.4)};
  }

  /* Two columns where there is room: what to do on the left, why and when on the right. */
  .columns {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(${U(26)}, 1fr));
    gap: ${U(1.4)};
    align-items: start;
  }

  .column {
    display: flex;
    flex-direction: column;
    gap: ${U(1.4)};
    min-width: 0;
  }

  .cover-buttons {
    display: flex;
    flex-direction: column;
    gap: ${U(.6)};
    margin-bottom: ${U(.6)};
  }

  .switches {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: ${U(.6)};
  }

  .steps {
    display: flex;
    flex-direction: column;
    gap: ${U(.4)};
  }

  /* Each handler with its own sign, not a choice to tick: the one that
     decides lit in its colour and saying so, one that matched but lost
     still clear, the rest faded back without a box of their own. */
  .step {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    gap: ${U(.7)};
    align-items: center;
    padding: ${U(.45)} ${U(.8)} ${U(.45)} ${U(.45)};
    border-radius: ${U(1.4)};
    background: ${({theme:e})=>e.bubble.background};
  }

  .step[data-matched='false'] {
    background: none;
    opacity: 0.45;
  }

  .step[data-winner='true'] {
    background: color-mix(in srgb, var(--step-color) 14%, transparent);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--step-color) 40%, transparent);
  }

  .step .sign {
    display: flex;
    align-items: center;
    justify-content: center;
    width: ${U(2.3)};
    height: ${U(2.3)};
    border-radius: 50%;
    font-size: ${U(1.15)};
    background: ${({theme:e})=>e.bubble.icon};
    color: ${({theme:e})=>e.text.secondary};
  }

  .step[data-winner='true'] .sign {
    background: color-mix(in srgb, var(--step-color) 24%, transparent);
    color: var(--step-color);
  }

  .step .outcome {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: ${U(.05)};
  }

  .step .verdict {
    font-size: ${U(.75)};
    font-weight: 600;
    color: var(--step-color);
  }

  .step .name {
    font-size: ${U(.95)};
    font-weight: 600;
  }

  .step .reason {
    font-size: ${U(.82)};
    color: ${({theme:e})=>e.text.secondary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .step .position {
    font-size: ${U(.95)};
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }

  .step[data-winner='false'] .position {
    font-weight: 400;
    color: ${({theme:e})=>e.text.secondary};
  }
`,Vh={default:`mdi:window-shutter`,group_lock:`mdi:lock-outline`,group_scene:`mdi:palette-outline`},Hh=[{role:`enabled`,label:`acp_enabled`,icon:`mdi:power`},{role:`automatic`,label:`acp_automatic`,icon:`mdi:autorenew`},{role:`climateMode`,label:`acp_climate_mode`,icon:`mdi:thermostat`},{role:`motionControl`,label:`acp_motion_control`,icon:`mdi:motion-sensor`}],Uh=({entityId:e,label:t,icon:n})=>{let r=J(),i=K(e),a=Y();if(!i)return null;let o=i.state===`on`,s=gf(i.state);return(0,C.jsx)($,{name:t,state:r(s||(o?`on`:`off`)),icon:n,active:o,lit:o,onClick:()=>void a(`switch`,`toggle`,void 0,{entity_id:e})})},Wh=e=>typeof e==`number`?e<0xe8d4a51000?e*1e3:e:typeof e==`string`?Date.parse(e):NaN,Gh=({coverId:e,entities:t,stopOnlyMoving:n,presets:r})=>{let i=J(),a=z(),o=q(),s=Y(),c=ah(t),l=K(e),u=K(t.target),d=K(t.control),f=K(t.sun),p=K(t.sunInFront),m=K(t.motion),h=K(t.climate),g=K(t.lastAction),_=K(t.forecast),v=Rh(e,t.target,t.decision,24),y=K(t.decision)?.attributes.enabled_handlers,b=Qm(c.trace,Array.isArray(y)?y:void 0),x=e=>{let t=e?Date.parse(e):NaN;return Number.isFinite(t)?new Date(t).toLocaleTimeString(o,{hour:`2-digit`,minute:`2-digit`}):`–`},S=e=>Number.isFinite(Number(e))&&e!==null?`${Math.round(Number(e))} %`:`–`,ee=(e,t)=>t&&e[t]?i(e[t]):t??`–`,w=e=>Number.isFinite(Number(e))?`${sf(Number(e),o,0)}°`:`–`,te=Wp(6e4),T=new Date(te).setHours(0,0,0,0),ne=T+864e5,E=(Array.isArray(_?.attributes.forecast)?_.attributes.forecast:[]).map(e=>({t:Wh(e.t),v:Number(e.position)})).filter(e=>Number.isFinite(e.t)&&Number.isFinite(e.v)),re=e=>qm[Jm(e)??`auto`].color,ie=h?.attributes??{},ae=ie.temperature_unit??`°C`;return(0,C.jsxs)(Bh,{children:[(0,C.jsxs)(Bm,{children:[(0,C.jsxs)(`div`,{children:[(0,C.jsx)(X,{className:`icon`,icon:`mdi:target`}),(0,C.jsx)(`span`,{className:`label`,children:i(`acp_target`)}),(0,C.jsx)(`span`,{className:`value`,children:S(u?.attributes.linear_position??u?.state)})]}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(X,{className:`icon`,icon:`mdi:window-shutter`}),(0,C.jsx)(`span`,{className:`label`,children:i(`acp_actual`)}),(0,C.jsxs)(`span`,{className:`value`,children:[l&&mm[l.state]?`${i(mm[l.state])} · `:``,S(l?.attributes.current_position)]})]}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(X,{className:`icon`,icon:`mdi:state-machine`}),(0,C.jsx)(`span`,{className:`label`,children:i(`acp_control`)}),(0,C.jsx)(`span`,{className:`value`,children:ee(eh,d?.state)})]}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(X,{className:`icon`,icon:p?.state===`on`?`mdi:white-balance-sunny`:`mdi:weather-sunny-off`}),(0,C.jsx)(`span`,{className:`label`,children:i(`acp_sun`)}),(0,C.jsxs)(`span`,{className:`value`,children:[p?p.state===`on`?i(`acp_sun_on_window`):i(`acp_sun_off_window`):``,f?` · ${w(f.state)} / ${w(f.attributes.elevation)}`:``]})]})]}),(0,C.jsx)(`div`,{className:`badges`,children:(0,C.jsx)(oh,{entities:t})}),(0,C.jsx)(Oh,{entities:t}),(0,C.jsxs)(`div`,{className:`columns`,children:[(0,C.jsxs)(`div`,{className:`column`,children:[(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h3`,{children:i(`acp_switches`)}),(0,C.jsxs)(`div`,{className:`cover-buttons`,children:[(0,C.jsx)(Fm,{entityId:e,stopOnlyMoving:n}),(0,C.jsx)(Em,{entityId:e,presets:r,large:!0})]}),(0,C.jsxs)(`div`,{className:`switches`,children:[Hh.map(e=>{let n=t[e.role];return n?(0,C.jsx)(Uh,{entityId:n,label:i(e.label),icon:e.icon},e.role):null}),c.manual&&t.resetManual&&(0,C.jsx)($,{name:i(`acp_reset_manual`),icon:`mdi:restore`,iconColor:qm.manual.color,onClick:()=>void s(`button`,`press`,void 0,{entity_id:t.resetManual})})]})]}),b.length>0&&(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h3`,{children:i(`acp_decision`)}),(0,C.jsx)(`div`,{className:`steps`,children:b.map(e=>{let t=ih(e.handler),n=e===c.trace.find(e=>e.matched),r=e.held_position??e.position,o=Jm(e.handler),s=r==null?``:`${Math.round(r)} %`;return(0,C.jsxs)(`div`,{className:`step`,"data-matched":e.matched,"data-winner":n,style:{"--step-color":o?qm[o].color:a.colors.accent},children:[(0,C.jsx)(`span`,{className:`sign`,children:(0,C.jsx)(X,{icon:o?qm[o].icon:Vh[e.handler]??`mdi:window-shutter`})}),(0,C.jsxs)(`span`,{children:[(0,C.jsx)(`div`,{className:`name`,children:t?i(t):e.handler}),e.reason&&(0,C.jsx)(`div`,{className:`reason`,children:e.reason})]}),e.matched&&s&&(0,C.jsxs)(`span`,{className:`outcome`,children:[(0,C.jsx)(`span`,{className:`position`,children:n?s:i(`acp_would`,{position:s})}),n&&(0,C.jsx)(`span`,{className:`verdict`,children:i(`acp_decides`)})]})]},e.handler)})})]})]}),(0,C.jsxs)(`div`,{className:`column`,children:[(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h3`,{children:i(`acp_details`)}),(0,C.jsxs)(zh,{children:[c.manualUntil&&(0,C.jsxs)(`div`,{children:[(0,C.jsx)(X,{className:`icon`,icon:`mdi:hand-back-right`}),(0,C.jsx)(`span`,{className:`label`,children:i(`acp_manual_until`)}),(0,C.jsx)(`span`,{className:`value`,children:x(c.manualUntil.toISOString())})]}),m&&m.state!==`not_configured`&&(0,C.jsxs)(`div`,{children:[(0,C.jsx)(X,{className:`icon`,icon:`mdi:motion-sensor`}),(0,C.jsx)(`span`,{className:`label`,children:i(`acp_motion`)}),(0,C.jsx)(`span`,{className:`value`,children:ee(th,m.state)})]}),typeof g?.attributes.timestamp==`string`&&(0,C.jsxs)(`div`,{children:[(0,C.jsx)(X,{className:`icon`,icon:`mdi:history`}),(0,C.jsx)(`span`,{className:`label`,children:i(`acp_last_action`)}),(0,C.jsxs)(`span`,{className:`value`,children:[x(g.attributes.timestamp),Number.isFinite(Number(g.attributes.position))?` · ${S(g.attributes.position)}`:``]})]}),h&&(0,C.jsxs)(`div`,{children:[(0,C.jsx)(X,{className:`icon`,icon:`mdi:thermostat`}),(0,C.jsxs)(`span`,{className:`label`,children:[i(`acp_climate`),` · `,ee(nh,h.state)]}),(0,C.jsxs)(`span`,{className:`value`,"data-tip":`${i(`acp_indoor`)} / ${i(`acp_outdoor`)}`,children:[[ie.indoor_temperature,ie.outdoor_temperature].map(e=>e==null?`–`:sf(Number(e),o,1)).join(` / `),` `,ae]})]})]})]}),E.length>0&&(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h3`,{children:i(`acp_forecast`)}),(0,C.jsx)(_h,{start:T,end:ne,marker:te,lines:[{points:E,color:a.colors.warm,label:i(`acp_history_target`)}]})]}),v&&(v.value.actual.length>0||v.value.target.length>0)&&(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h3`,{children:i(`acp_history`)}),(0,C.jsx)(_h,{start:v.start,end:v.end,lines:[{points:v.value.target,color:a.colors.warm,label:i(`acp_history_target`),dashed:!0},{points:v.value.actual,color:a.colors.cover,label:i(`acp_history_actual`)}],bands:uh(v.value.winners,v.start,v.end).map(e=>({...e,color:re(e.key)}))})]})]})]}),(0,C.jsx)(Ih,{coverId:e,entities:t})]})},Kh=[],qh=(0,v.memo)(({open:e,onClose:t,coverId:n,entities:r,name:i,stopOnlyMoving:a=!1,presets:o=Kh})=>{let s=z(),c=K(n),l=K(r.target),u=i||c?.attributes.friendly_name||n;return(0,C.jsx)(ap,{open:e,onClose:t,title:u,subtitle:l?.attributes.reason??void 0,icon:`mdi:window-shutter-auto`,iconColor:s.colors.cover,width:72,children:(0,C.jsx)(Gh,{coverId:n,entities:r,stopOnlyMoving:a,presets:o})})}),Jh=new WeakMap;function Yh(e){let t=Jh.get(e);return t||(t=e.sendMessagePromise({type:`config/entity_registry/list`}).then(e=>e.filter(e=>e.platform===Um)),t.catch(()=>Jh.delete(e)),Jh.set(e,t)),t}function Xh(e){let t=id(),[n,r]=(0,v.useState)(null),i=I(t=>e?Km(e,t.entities):void 0);return(0,v.useEffect)(()=>{if(!t)return;let e=!0;return Yh(t).then(t=>e&&r(t)).catch(()=>void 0),()=>{e=!1}},[t]),(0,v.useMemo)(()=>{if(!i||!n)return null;let e=n.find(e=>e.entity_id===i)?.config_entry_id;return e?Gm(n,e):null},[i,n])}var Zh=(0,v.memo)(({entities:e})=>{let t=J(),n=q(),r=ah(e),i=r.manualUntil?.toLocaleTimeString(n,{hour:`2-digit`,minute:`2-digit`}),a=[...r.auto?[`auto`]:[],...r.badge?[r.badge]:[]];return(0,C.jsxs)(C.Fragment,{children:[a.map(e=>{let n=e===`manual`&&i?`${t($m.manual)} · ${i}`:t($m[e]);return(0,C.jsx)(`span`,{className:`sign`,"data-tip":n,"aria-label":n,children:(0,C.jsx)(X,{icon:qm[e].icon})},e)}),r.sunAway&&(0,C.jsx)(`span`,{className:`sign`,"data-tip":t(`acp_sun_away`),"aria-label":t(`acp_sun_away`),children:(0,C.jsx)(X,{icon:`mdi:weather-sunny-off`})})]})}),Qh=(0,v.memo)(({entities:e})=>{let t=J(),n=Y(),{manual:r}=ah(e);return!r||!e.resetManual?null:(0,C.jsx)(`button`,{type:`button`,className:`round`,"data-tip":t(`acp_reset_manual`),"aria-label":t(`acp_reset_manual`),onClick:()=>void n(`button`,`press`,void 0,{entity_id:e.resetManual}),children:(0,C.jsx)(X,{icon:`mdi:window-shutter-auto`})})}),$h=(0,v.memo)(({tile:e})=>{let t=Xh(e.entity||void 0),[n,r]=(0,v.useState)(!1);return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Nm,{tile:e,signs:t&&(0,C.jsx)(Zh,{entities:t}),action:t&&(0,C.jsx)(Qh,{entities:t}),onDetails:t?()=>r(!0):void 0}),t&&(0,C.jsx)(qh,{open:n,onClose:()=>r(!1),coverId:e.entity,entities:t,name:e.name,stopOnlyMoving:e.options.stop_only_moving===!0,presets:wm(e.options.positions)})]})}),eg=[2,3,5,7,9],tg=[0,1,2,3,4],ng=[0,2,4,6],rg=(e,t)=>[...t].reverse().find(t=>t<=e)??t[0];function ig(e){let t=typeof e==`string`?/^\s*(\d+)\.(\d+)(?:\.(\d+))?\s*$/.exec(e):null;return t?{bed:rg(Number(t[1]),eg),subs:Math.min(4,Number(t[2])),heights:rg(Number(t[3]??0),ng)}:null}var ag=e=>`${e.bed}.${e.subs}.${e.heights}`,og={2:[`FL`,`FR`],3:[`FL`,`FR`,`C`],5:[`FL`,`FR`,`C`,`SL`,`SR`],7:[`FL`,`FR`,`C`,`SL`,`SR`,`SBL`,`SBR`],9:[`FL`,`FR`,`C`,`FWL`,`FWR`,`SL`,`SR`,`SBL`,`SBR`]},sg={0:[],2:[`FHL`,`FHR`],4:[`FHL`,`FHR`,`RHL`,`RHR`],6:[`FHL`,`FHR`,`TML`,`TMR`,`RHL`,`RHR`]},cg=[`SW1`,`SW2`,`SW3`,`SW4`];function lg(e){return[...og[e.bed]??og[2],...sg[e.heights]??[],...cg.slice(0,e.subs)]}var ug=e=>e.startsWith(`SW`),dg=[/atmos/,/dts\s*[:-]?\s*x/,/neural/,/auro/,/imax/,/dolby\s*surround/,/\bdsur\b/,/\+\s*ds\b/,/(multi|m)\s*-?\s*ch(annel)?\s*stereo/,/all\s*(zone|ch)\s*stereo/,/virtual/,/rock arena|jazz club|matrix|mono movie|video game/],fg=[/dolby/,/dts/,/pcm/,/multi\s*ch/,/\bm\s*ch\s*in\b/,/true\s*hd/,/direct/,/\d\.\d/];function pg(e){let t=(e??``).trim().toLowerCase();return t?dg.some(e=>e.test(t))?`all`:/stereo/.test(t)?`stereo`:fg.some(e=>e.test(t))?`source`:null:null}function mg(...e){for(let t of e){if(!t)continue;let e=/(\d)\s*\/\s*(\d)\s*\/\s*\.?(\d)(?:\s*\/\s*(\d))?/.exec(t);if(e)return{front:+e[1],surround:+e[2],lfe:+e[3],heights:+(e[4]??0)};let n=/(\d{1,2})\.(\d)(?:\.(\d))?/.exec(t);if(n){let e=+n[1],t=e===4?2:Math.min(3,e);return{front:t,surround:Math.max(0,e-t),lfe:+n[2],heights:+(n[3]??0)}}}return null}function hg(e){let t=mg(e);return t?`${t.front+t.surround}.${t.lfe}${t.heights?`.${t.heights}`:``}`:e&&/[a-z]/i.test(e)?e.trim():void 0}var gg=e=>!!mg(e)&&!/[a-z]/i.test(e??``);function _g(e){let t=Object.keys(e).filter(t=>e[t]===`active`);if(t.length===0)return;let n=t.filter(e=>sg[6].includes(e)).length,r=t.filter(ug).length;return`${t.length-n-r}.${r}${n?`.${n}`:``}`}function vg(e){let t=e.front===1?[`C`]:e.front===2?[`FL`,`FR`]:e.front>=3?[`FL`,`FR`,`C`]:[],n=e.surround>=3?[`SL`,`SR`,`SBL`,`SBR`]:e.surround>=1?[`SL`,`SR`]:[];return[...t,...n,...e.heights>0?sg[6]:[],...e.lfe>0?cg:[]]}function yg(e,t,n=[]){let r=lg(e),i=t.on?pg(t.mode):null,a=t.on&&!i&&(mg(t.format)||gg(t.mode))?`source`:i,o=a===`source`?mg(t.format,t.mode):null,s=t.on?a===`all`?r:a===`stereo`?[`FL`,`FR`]:o?vg(o):null:[],c={};if(!t.on)return Object.fromEntries(r.map(e=>[e,`unpowered`]));for(let e of r)c[e]=ug(e)&&n.includes(e)?`unpowered`:s===null?`unknown`:s.includes(e)?`active`:`silent`;if(s?.includes(`C`)&&!r.includes(`C`))for(let e of[`FL`,`FR`])c[e]===`silent`&&(c[e]=`active`);return c}function bg(e){let t=e.split(`.`)[0];switch(t){case`button`:case`input_button`:return[t,`press`];case`script`:case`scene`:return[t,`turn_on`];case`automation`:return[t,`trigger`];case`switch`:case`input_boolean`:case`light`:case`fan`:return[t,`toggle`];default:return[`homeassistant`,`turn_on`]}}var xg={width:4.2,depth:5.4,height:2.6},Sg=(e,t,n,r,i,a)=>({x:e,y:t,z:n,w:r,d:i,h:a}),Cg=[`wall`,`ceiling`],wg={front:`wall`,rear:`wall`};function Tg(e,t){return e===`TML`||e===`TMR`?!0:e===`FHL`||e===`FHR`?t.front===`ceiling`:e===`RHL`||e===`RHR`?t.rear===`ceiling`:!1}var Eg=.26,Dg=.06,Og=(e,t)=>Sg(e,t,xg.height-Dg,Eg,Eg,Dg);function kg(e,t=wg){let n=xg.depth,r={FL:Sg(-1.35,.4,0,.3,.32,1.1),FR:Sg(1.35,.4,0,.3,.32,1.1),C:Sg(0,.32,.6,.62,.26,.2),FWL:Sg(-1.85,2.2,.95,.22,.26,.36),FWR:Sg(1.85,2.2,.95,.22,.26,.36),SL:Sg(-1.8,4.05,.95,.22,.26,.36),SR:Sg(1.8,4.05,.95,.22,.26,.36),SBL:Sg(-1.2,n-.3,.9,.28,.28,.52),SBR:Sg(1.2,n-.3,.9,.28,.28,.52),FHL:t.front===`ceiling`?Og(-1.1,1.6):Sg(-1.3,.13,2.05,.24,.22,.32),FHR:t.front===`ceiling`?Og(1.1,1.6):Sg(1.3,.13,2.05,.24,.22,.32),TML:Og(-.8,2.9),TMR:Og(.8,2.9),RHL:t.rear===`ceiling`?Og(-1.1,n-.55):Sg(-1.3,n-.13,2.05,.24,.22,.32),RHR:t.rear===`ceiling`?Og(1.1,n-.55):Sg(1.3,n-.13,2.05,.24,.22,.32),SW1:Sg(e.subs===1?0:-.4,.34,0,.4,.4,.42),SW2:Sg(.4,.34,0,.4,.4,.42),SW3:{...Sg(e.subs===3?0:-xg.width/2+.3,n-.3,0,.4,.4,.42),yaw:Math.PI},SW4:{...Sg(xg.width/2-.3,n-.3,0,.4,.4,.42),yaw:Math.PI}};return Object.fromEntries(lg(e).map(e=>[e,jg.includes(e)&&!Tg(e,t)?Ng(r[e],Ag,Mg.includes(e)):r[e]]))}var Ag=[0,4.05,1],jg=[`FL`,`FR`,`FWL`,`FWR`,`SL`,`SR`,`SBL`,`SBR`,`FHL`,`FHR`,`RHL`,`RHR`],Mg=[`FHL`,`FHR`,`RHL`,`RHR`];function Ng(e,t,n=!0){let[r,i,a]=[t[0]-e.x,t[1]-e.y,t[2]-(e.z+e.h/2)];return{...e,yaw:Math.atan2(-r,i),pitch:n?Math.atan2(a,Math.hypot(r,i)):0}}function Pg(e,[t,n,r]){let i=e.pitch??0,a=e.yaw??0,[o,s]=[n*Math.cos(i)-r*Math.sin(i),n*Math.sin(i)+r*Math.cos(i)],[c,l]=[t*Math.cos(a)-o*Math.sin(a),t*Math.sin(a)+o*Math.cos(a)];return[e.x+c,e.y+l,e.z+e.h/2+s]}var Fg=[`none`,`straight`,`l_left`,`l_right`];function Ig(e){if(e===`none`)return[];let[t,n,r,i,a]=[-1.4,1.4,3.72,4.37,4.57],o=.28,s=.14,c=(e,t,n,r,i,a)=>Sg((e+t)/2,(n+r)/2,i,t-e,r-n,a-i),l=e=>({...e,x:-e.x}),u=(e,t,n)=>Array.from({length:n},(a,s)=>{let l=(t-e)/n;return c(e+s*l+.01,e+(s+1)*l-.01,r+.02,i,o,.44000000000000006)}),d=[c(t,n,i,a,0,.83),c(n-s,n,r,i,0,.62)];if(e===`straight`)return[...d,c(t,t+s,r,i,0,.62),c(t+s,n-s,r,i,0,o),...u(t+s,n-s,3)];let f=t+.86,p=t+.2,m=3.1,h=[...d,c(f,n-s,r,i,0,o),...u(f,n-s,2),c(t,p,m,i,0,.83),c(p,f,m,i,0,o),c(t,f,2.45,m,0,o),c(p+.02,f-.02,m,i,o,.44000000000000006),c(t+.02,f-.02,2.47,3.0900000000000003,o,.44000000000000006)];return e===`l_right`?h.map(l):h}var Lg=Sg(0,.05,.95,1.5,.06,.86);function Rg(e,t=wg){return Tg(e,t)?`ceiling`:e===`FL`||e===`FR`?`tower`:e===`C`?`center`:e.startsWith(`SW`)?`sub`:e===`SBL`||e===`SBR`?`threeWay`:`bookshelf`}var zg=[`SL`,`SR`,`FWL`,`FWR`];function Bg(e,t=28){let n=e.w/2,r=r=>Array.from({length:t},(i,a)=>{let o=a/t*Math.PI*2;return[e.x+n*Math.cos(o),e.y+n*Math.sin(o),r]}),[i,a]=[r(e.z),r(e.z+e.h)],o=i.map((e,n)=>{let r=(n+1)%t,o=(n+.5)/t*Math.PI*2;return{name:`side`,points:[e,i[r],a[r],a[n]],normal:[Math.cos(o),Math.sin(o),0]}});return[{name:`bottom`,points:i,normal:[0,0,-1]},...o,{name:`top`,points:a,normal:[0,0,1]}]}function Vg(e,t,n){return e[0]*(n[0]-t[0])+e[1]*(n[1]-t[1])+e[2]*(n[2]-t[2])>0}var Hg={tower:[[.5,.9,.13],[.5,.76,.22],[.5,.54,.32],[.5,.3,.32]],bookshelf:[[.5,.8,.14],[.5,.4,.32]],threeWay:[[.5,.87,.12],[.5,.67,.2],[.5,.33,.32]],center:[[.22,.5,.13],[.78,.5,.13],[.5,.5,.06]],sub:[[.5,.5,.36]],ceiling:[[.5,.5,.36]]};function Ug(e,t,n,r,i,a=24){let o=i*e.w,s=-e.w/2+n*e.w;return Array.from({length:a},(n,i)=>{let c=i/a*Math.PI*2;return Pg(e,t===`back`?[s+o*Math.cos(c),e.d/2,-e.h/2+r*e.h+o*Math.sin(c)]:[s+o*Math.cos(c),-e.d/2+r*e.d+o*Math.sin(c),e.h/2])})}function Wg(e){let[t,n,r]=[e.w/2,e.d/2,e.h/2];return[[-t,-n,-r],[t,-n,-r],[t,n,-r],[-t,n,-r],[-t,-n,r],[t,-n,r],[t,n,r],[-t,n,r]].map(t=>Pg(e,t))}var Gg=[{name:`back`,corners:[3,2,6,7]},{name:`front`,corners:[1,0,4,5]},{name:`left`,corners:[0,3,7,4]},{name:`right`,corners:[2,1,5,6]},{name:`top`,corners:[4,7,6,5]},{name:`bottom`,corners:[0,1,2,3]}],Kg=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],qg=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Jg=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Yg=e=>{let t=Math.hypot(...e);return[e[0]/t,e[1]/t,e[2]/t]},Xg={turn:0,tilt:0,zoom:1,panX:0,panY:0},Zg=[0,xg.depth+2.2,xg.height+3.6],Qg=[0,xg.depth*.46,0],$g=(e,t,n)=>Math.min(n,Math.max(t,e));function e_(e){let t=Kg(Zg,Qg),n=Math.asin(t[2]/Math.hypot(...t));return{turn:e.turn,tilt:$g(e.tilt,.12-n,1.5-n),zoom:$g(e.zoom,.75,1.8),panX:$g(e.panX,-1.5,1.5),panY:$g(e.panY,-1.5,1.5)}}function t_(e=Xg){let t=Kg(Zg,Qg),n=Math.hypot(...t)*e.zoom,r=Math.asin(t[2]/Math.hypot(...t))+e.tilt,i=Math.atan2(t[0],t[1])+e.turn,a=[Qg[0]+e.panX*Math.cos(i)-e.panY*Math.sin(i),Qg[1]-e.panX*Math.sin(i)-e.panY*Math.cos(i),Qg[2]],o=[a[0]+n*Math.cos(r)*Math.sin(i),a[1]+n*Math.cos(r)*Math.cos(i),a[2]+n*Math.sin(r)],s=Yg(Kg(a,o)),c=Yg(Jg([0,0,1],s));return{eye:o,forward:s,right:c,up:Jg(s,c)}}function n_(){let[e,t]=[Ag[0],Ag[1]-.04],n=(e,t,n)=>({from:e,to:t,radius:n}),r=e=>[e(-1),e(1)];return{limbs:[...r(r=>n([e+r*.1,t+.1,.53],[e+r*.12,t-.34,.54],.08)),...r(r=>n([e+r*.12,t-.4,.5],[e+r*.13,t-.44,.1],.06)),...r(r=>n([e+r*.13,t-.44,.045],[e+r*.14,t-.6,.045],.045)),n([e,t+.12,.6],[e,t+.18,.88],.16),n([e-.19,t+.18,.93],[e+.19,t+.18,.93],.075),n([e,t+.17,.96],[e,t+.15,1.06],.05),...r(r=>n([e+r*.22,t+.18,.9],[e+r*.25,t+.08,.66],.055)),...r(r=>n([e+r*.25,t+.06,.64],[e+r*.16,t-.2,.63],.048))],head:[e,t+.13,1.17],headRadius:.1}}function r_(e){let t=e===`l_right`?-1:1,n=e=>.445+e,r=n=>(e===`straight`?n:.02-n)*t,i=(e,t,n)=>[r(e),4.04+t,n],a=(e,t,n)=>({from:e,to:t,radius:n}),o=e=>[e(-1),e(1)];return{limbs:[...o(e=>a(i(.32,e*.1,n(.08)),i(-.06,e*.1,n(.08)),.08)),...o(e=>a(i(-.1,e*.1,n(.06)),i(-.44,e*.1,n(.06)),.06)),...o(e=>a(i(-.48,e*.1,n(.045)),i(-.5,e*.1,n(.045)+.1),.045)),a(i(.38,0,n(.14)),i(.78,0,n(.14)),.14),a(i(.84,-.19,n(.075)),i(.84,.19,n(.075)),.075),...o(e=>a(i(.82,e*.24,n(.055)),i(.56,e*.25,n(.055)),.055)),...o(e=>a(i(.54,e*.25,n(.048)),i(.3,e*.22,n(.048)),.048))],head:i(1.04,0,n(.1)),headRadius:.1}}function i_(e,t){let n=Kg(e,t.eye),r=qg(n,t.forward);return{x:qg(n,t.right)/r,y:-qg(n,t.up)/r,depth:r}}function a_(e){let t=0;for(let n=0;n<e.length;n++){let[r,i]=e[n],[a,o]=e[(n+1)%e.length];t+=r*o-a*i}return-t}function o_(e,t=0){return{min:[0,1,2].map(n=>Math.min(...e.map(e=>e[n]))-t),max:[0,1,2].map(n=>Math.max(...e.map(e=>e[n]))+t)}}var s_=e=>o_(Wg(e)),c_=e=>o_([e.from,e.to],e.radius),l_=(e,t)=>o_([e],t);function u_(e,t,n){for(let r of[0,1,2]){if(e.max[r]<=t.min[r]+1e-6)return n[r]>=e.max[r];if(t.max[r]<=e.min[r]+1e-6)return n[r]<=t.max[r]}return null}function d_(e,t){let n=e.length,r=e.map(()=>[]),i=Array(n).fill(0),a=(e,t)=>e[0]<t[2]&&t[0]<e[2]&&e[1]<t[3]&&t[1]<e[3];for(let o=0;o<n;o++)for(let s=o+1;s<n;s++){if(!a(e[o].rect,e[s].rect))continue;let n=u_(e[o].bounds,e[s].bounds,t);if(n===null)continue;let[c,l]=n?[o,s]:[s,o];r[c].push(l),i[l]+=1}let o=[],s=Array(n).fill(!1);for(;o.length<n;){let t=-1;for(let r=0;r<n;r++)s[r]||i[r]>0||(t<0||e[r].depth>e[t].depth)&&(t=r);if(t<0)for(let r=0;r<n;r++)!s[r]&&(t<0||e[r].depth>e[t].depth)&&(t=r);s[t]=!0,o.push(t);for(let e of r[t])--i[e]}return o}var f_={pause:1,seek:2,volumeSet:4,volumeMute:8,previous:16,next:32,turnOn:128,turnOff:256,volumeStep:1024,selectSource:2048,stop:4096,play:16384,shuffle:32768,repeat:262144};function p_(e){let t=typeof e==`number`?e:0;return Object.fromEntries(Object.entries(f_).map(([e,n])=>[e,(t&n)!==0]))}var m_=[`off`,`standby`,`unavailable`,`unknown`];function h_(e){return!!e&&!m_.includes(e.state)}function g_(e){let t=e?.entity_picture_local,n=e?.entity_picture;return typeof t==`string`&&t?t:typeof n==`string`&&n?n:void 0}function __(e){return h_(e)?e.state===`playing`?4:e.state===`paused`||e.state===`buffering`?3:e.attributes.media_title?2:1:0}function v_(e,t){let n,r=-1;for(let i of e){let e=__(t[i]);e>r&&(n=i,r=e)}return n}function y_(e,t){let n=Number(e?.attributes.media_duration);if(!e||!Number.isFinite(n)||n<=0)return null;let r=Number(e.attributes.media_position);Number.isFinite(r)||(r=0);let i=Date.parse(String(e.attributes.media_position_updated_at??``));return e.state===`playing`&&Number.isFinite(i)&&(r+=Math.max(0,t-i)/1e3),{position:Math.min(n,Math.max(0,r)),duration:n}}function b_(e){let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=String(t%60).padStart(2,`0`);return n?`${n}:${String(r).padStart(2,`0`)}:${i}`:`${String(r).padStart(2,`0`)}:${i}`}var x_=[`auto`,`db`,`percent`];function S_(e,t){return e===`db`||e!==`percent`&&t===`denonavr`}function C_(e){return Math.round((e*100-80)*2)/2}var w_=[`source`,`app`,`run`],T_=e=>typeof e==`string`?e:``;function E_(e,t,n){return Array.isArray(e)?e.filter(e=>!!e&&typeof e==`object`).slice(0,t).map(n):[]}var D_=(e,t)=>({id:T_(e.id)||`item-${t}`,entity:T_(e.entity),name:T_(e.name),icon:T_(e.icon)}),O_=e=>E_(e,8,(e,t)=>({...D_(e,t),kind:w_.includes(e.kind)?e.kind:`source`,value:T_(e.value)})),k_=e=>E_(e,4,(e,t)=>({...D_(e,t),subs:Array.isArray(e.subs)?e.subs.filter(e=>typeof e==`string`):[]})),A_=e=>E_(e,4,(e,t)=>({...D_(e,t),info:T_(e.info),sources:e.sources===!0}));function j_(e,t){if(!h_(t)||!e.value)return!1;let n=e.value.toLowerCase();return e.kind===`source`?String(t.attributes.source??``).toLowerCase()===n:e.kind===`app`&&String(t.attributes.app_id??``).toLowerCase()===n}function M_(e,t){if(e.kind===`run`){let[t,n]=bg(e.entity);return[{domain:t,service:n}]}let n=h_(t)?[]:[{domain:`media_player`,service:`turn_on`}];return e.kind===`app`?[...n,{domain:`media_player`,service:`play_media`,data:{media_content_type:`app`,media_content_id:e.value}}]:[...n,{domain:`media_player`,service:`select_source`,data:{source:e.value}}]}var N_={volume:`volume`,format:`audio_format`,decoder:`decoder`,signal:`input_signal`,sampleRate:`sample_rate`,modeInfo:`mode_info`,soundMode:`sound_mode`,inputChannels:`input_channels`,videoIn:`video_input`,videoOut:`video_output`,hdrIn:`hdr_input`,hdrOut:`hdr_output`,colorIn:`color_space_input`,colorOut:`color_space_output`,depthIn:`pixel_depth_input`,depthOut:`pixel_depth_output`,subOutput:`subwoofer_switch`};function P_(e,t,n={}){let r=t[e]?.device_id;if(!r)return{};let i=e=>!!e&&(e===r||n[e]?.via_device_id===r),a={};for(let e of Object.values(t)){if(!i(e.device_id)||e.platform!==`denon_avr`)continue;let t=Object.keys(N_).find(t=>N_[t]===e.translation_key);(!t||e.entity_id.startsWith(t===`subOutput`?`switch.`:`sensor.`))&&t&&(!a[t]||e.device_id===r)&&(a[t]=e.entity_id)}return a}var F_=e=>!e||/^[-–\s/.]*$/.test(e)||/^(no_or_unknown_signal|unknown|unavailable|none|non)$/i.test(e.trim());function I_(e){if(F_(e))return;let t=/^ycbcr_(4)(\d)(\d)(_bt2020)?$/i.exec(e.trim());return t?`YCbCr ${t[1]}:${t[2]}:${t[3]}${t[4]?` · BT.2020`:``}`:e.trim().toLowerCase()===`rgb`?`RGB`:e.trim()}function L_(e){if(F_(e))return;let t=/(\d+)/.exec(e);return t?`${t[1]} bit`:e.trim()}function R_(e){if(F_(e))return;let t=e.trim(),n=/^(.+?)[\s:]*(\d+(?:\.\d+)?)\s*hz$/i.exec(t);return n?`${n[1]} · ${n[2]} Hz`:t}function z_(e){if(F_(e))return;let t=e.toLowerCase().replace(/[\s_-]/g,``);if(!/^(sdr|off|no|none)$/.test(t))return t.includes(`dolbyvision`)||t===`dv`||t.includes(`dovi`)?`dolby_vision`:t.includes(`hdr10+`)||t.includes(`hdr10plus`)?`hdr10plus`:t.includes(`hdr10`)?`hdr10`:t.includes(`hlg`)?`hlg`:`hdr`}function B_(e){let t=z_(e);if(t)return{dolby_vision:`Dolby Vision`,hdr10plus:`HDR10+`,hdr10:`HDR10`,hlg:`HLG`,hdr:e.trim()}[t]}var V_=[`contain`,`cover`,`stretch`],H_=[`off`,`art`,`image`];function U_(e,t){let n=Array.isArray(t.players)?t.players.filter(e=>typeof e==`string`&&e!==``):[];return{main:e,players:[...new Set([e,...n].filter(Boolean))],noArt:Array.isArray(t.no_art)?t.no_art.filter(e=>typeof e==`string`&&e!==``):[],power:T_(t.power)||e,volume:T_(t.volume)||e,volumeUnit:x_.includes(t.volume_unit)?t.volume_unit:`auto`,presets:O_(t.presets),switches:k_(t.switches),switchesTitle:T_(t.switches_title),devices:A_(t.devices),night:T_(t.night),nightText:T_(t.night_text),modeEntity:T_(t.mode_entity),formatEntity:T_(t.format_entity),layout:ig(t.speakers),sofa:Fg.includes(t.sofa)?t.sofa:`none`,listener:t.listener===!0,roomMovable:t.room_movable===!0,walls:t.hide_walls!==!0,screen:H_.includes(t.screen)?t.screen:`off`,screenImage:T_(t.screen_image),screenScale:typeof t.screen_scale==`number`?Math.min(100,Math.max(30,Math.round(t.screen_scale))):90,screenFit:V_.includes(t.screen_fit)?t.screen_fit:`contain`,tvEntity:T_(t.tv_entity),sleeps:t.listener_sleeps===!0,mounts:{front:Cg.includes(t.heights_front)?t.heights_front:`wall`,rear:Cg.includes(t.heights_rear)?t.heights_rear:`wall`},subOutput:T_(t.sub_output),extra:{entity:T_(t.extra_entity),icon:T_(t.extra_icon),name:T_(t.extra_name),title:T_(t.extra_title)},hideControlsOff:t.hide_controls_off===!0,more:E_(t.more,8,(e,t)=>({...D_(e,t),shownWhile:T_(e.shownWhile)}))}}var W_={"com.google.android.backdrop":{name:`Screensaver`,icon:`mdi:image-multiple`},"com.google.android.tvlauncher":{name:`Home`,icon:`mdi:home`},"com.google.android.leanbacklauncher":{name:`Home`,icon:`mdi:home`},"com.google.android.apps.tv.launcherx":{name:`Home`,icon:`mdi:home`},"com.google.android.youtube.tv":{name:`YouTube`,icon:`mdi:youtube`},"com.google.android.youtube.tvmusic":{name:`YouTube Music`,icon:`mdi:youtube`},"com.google.android.youtube.tvkids":{name:`YouTube Kids`,icon:`mdi:youtube`},"com.google.android.videos":{name:`Google TV`,icon:`mdi:google`},"com.google.android.apps.mediashell":{name:`Chromecast`,icon:`mdi:cast`},"com.netflix.ninja":{name:`Netflix`,icon:`mdi:netflix`},"com.plexapp.android":{name:`Plex`,icon:`mdi:plex`},"com.disney.disneyplus":{name:`Disney+`,icon:`mdi:movie-open`},"com.nousguide.android.orftvthek":{name:`ORF ON`,icon:`mdi:television-classic`},"com.amazon.amazonvideo.livingroom":{name:`Prime Video`,icon:`mdi:movie-open`},"com.apple.atve.androidtv.appletv":{name:`Apple TV`,icon:`mdi:apple`},"com.wbd.stream":{name:`Max`,icon:`mdi:movie-open`},"com.spotify.tv.android":{name:`Spotify`,icon:`mdi:spotify`},"com.aspiro.tidal":{name:`Tidal`,icon:`mdi:music-circle`},"com.aspiro.tidal.tv":{name:`Tidal`,icon:`mdi:music-circle`},"deezer.android.tv":{name:`Deezer`,icon:`mdi:music-circle`},"org.xbmc.kodi":{name:`Kodi`,icon:`mdi:kodi`},"com.nvidia.tegrazone3":{name:`NVIDIA Games`,icon:`mdi:controller`},"com.nvidia.geforcenow":{name:`GeForce NOW`,icon:`mdi:controller`},"com.valvesoftware.steamlink":{name:`Steam Link`,icon:`mdi:steam`},"com.android.tv.settings":{name:`Settings`,icon:`mdi:cog`},"com.android.vending":{name:`Play Store`,icon:`mdi:google-play`},"com.google.android.tv":{name:`Live TV`,icon:`mdi:television-guide`},"com.zattoo.player":{name:`Zattoo`,icon:`mdi:television-guide`},"tv.twitch.android.app":{name:`Twitch`,icon:`mdi:twitch`},"com.jellyfin.androidtv":{name:`Jellyfin`,icon:`mdi:movie-open`},"org.jellyfin.androidtv":{name:`Jellyfin`,icon:`mdi:movie-open`},"com.emby.embyatv":{name:`Emby`,icon:`mdi:emby`},"com.amazon.music.tv":{name:`Amazon Music`,icon:`mdi:music-circle`},"com.dazn":{name:`DAZN`,icon:`mdi:soccer`},"de.zdf.android.zdfmediathek":{name:`ZDF`,icon:`mdi:television-classic`},"de.swr.avp.ard.tv":{name:`ARD Mediathek`,icon:`mdi:television-classic`},"com.sky.skyticket":{name:`WOW`,icon:`mdi:movie-open`},"de.sky.online":{name:`WOW`,icon:`mdi:movie-open`},"com.waipu.app.waipu":{name:`waipu.tv`,icon:`mdi:television-guide`},"com.rtl.rtlnow":{name:`RTL+`,icon:`mdi:television-classic`},"de.prosiebensat1digital.seventv":{name:`Joyn`,icon:`mdi:television-classic`},"com.joyn.app":{name:`Joyn`,icon:`mdi:television-classic`},"de.magentatv.android.tv":{name:`MagentaTV`,icon:`mdi:television-guide`},"com.google.android.apps.youtube.unplugged":{name:`YouTube TV`,icon:`mdi:youtube-tv`}},G_=new Set([`com`,`org`,`net`,`de`,`tv`,`android`,`app`,`apps`,`google`,`mobile`,`androidtv`,`atv`,`player`,`leanback`]);function K_(e){let t=W_[e.toLowerCase()];if(t)return t.name;if(!/^[a-z][\w]*(\.[\w]+)+$/i.test(e))return e;let n=e.split(`.`).reverse().find(e=>!G_.has(e.toLowerCase())&&e.length>1);return n?n.charAt(0).toUpperCase()+n.slice(1):e}var q_={orf:`mdi:television-classic`,"orf on":`mdi:television-classic`,"orf tvthek":`mdi:television-classic`,ard:`mdi:television-classic`,"ard mediathek":`mdi:television-classic`,"zdf mediathek":`mdi:television-classic`,"disney+":`mdi:movie-open`,"amazon prime video":`mdi:movie-open`},J_=new Map([...Object.values(W_).map(e=>[e.name.toLowerCase(),e.icon]),...Object.entries(q_)]),Y_={tidal:{phu:`phu:tidal-logo`,si:`si:tidal`},"prime video":{phu:`phu:prime-video`,si:`si:primevideo`},"amazon prime video":{phu:`phu:prime-video`,si:`si:primevideo`},"disney+":{phu:`phu:disney-plus`},netflix:{phu:`phu:netflix`,si:`si:netflix`},youtube:{phu:`phu:youtube`,si:`si:youtube`},"youtube music":{phu:`phu:youtube-music`,si:`si:youtubemusic`},"youtube kids":{phu:`phu:youtube-kids`},"youtube tv":{phu:`phu:youtube-tv`},plex:{phu:`phu:plex`,si:`si:plex`},spotify:{phu:`phu:spotify`,si:`si:spotify`},twitch:{phu:`phu:twitch`,si:`si:twitch`},kodi:{phu:`phu:kodi`,si:`si:kodi`},jellyfin:{phu:`phu:jellyfin`,si:`si:jellyfin`},emby:{phu:`phu:emby`},deezer:{phu:`phu:deezer-logo`,si:`si:deezer`},"apple tv":{phu:`phu:apple-tv`,si:`si:appletv`},"amazon music":{phu:`phu:amazon-music`},"steam link":{phu:`phu:steam`},"geforce now":{phu:`phu:nvidia-geforce`},chromecast:{phu:`phu:chromecast`},ard:{phu:`phu:ARD`},"ard mediathek":{phu:`phu:ARD`},zdf:{phu:`phu:zdf`},"zdf mediathek":{phu:`phu:zdf`},dazn:{phu:`phu:dazn`},"waipu.tv":{phu:`phu:waiputv`},magentatv:{phu:`phu:magentatv`},"rtl+":{phu:`phu:rtl`},wow:{phu:`phu:wow`},zattoo:{phu:`phu:zattoo`},max:{phu:`phu:max`}};function X_(e,t=[]){if(!e)return;let n=K_(e),r=Y_[n.toLowerCase()];return(r&&[`phu`,`si`].filter(e=>t.includes(e)).map(e=>r[e]).find(Boolean))??W_[e.toLowerCase()]?.icon??J_.get(n.toLowerCase())}function Z_(){let e=new Set;return Object.entries(W_).filter(([,t])=>!e.has(t.name)&&e.add(t.name)).map(([e,t])=>({id:e,...t})).sort((e,t)=>e.name.localeCompare(t.name))}function Q_(e,t=[]){let n=e?.attributes??{},r=n.app_id??n.app_name??n.source;return typeof r==`string`?X_(r,t):void 0}function $_(e){let t=e?.attributes??{},n=t.app_name??t.source;return typeof n==`string`&&n?K_(n):void 0}function ev(e,t){if(!e)return e;let n=/^\s*(\d+(?:[.,]\d+)?)\s*k(?:hz)?\s*$/i.exec(e),r=/^\s*(\d{4,6})\s*(?:hz)?\s*$/i.exec(e),i=n?Number(n[1].replace(`,`,`.`)):r?Number(r[1])/1e3:NaN;return Number.isFinite(i)?`${sf(i,t,1)} kHz`:e}function tv(e,t){return t?`mdi:volume-off`:e===null||e<.34?`mdi:volume-low`:e<.67?`mdi:volume-medium`:`mdi:volume-high`}var nv=H.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({$large:e})=>U(e?.8:.5)};

  button {
    flex: 1 1 0;
    min-width: 0;
    height: ${({$large:e})=>U(e?3.4:2.8)};
    border-radius: ${({$large:e})=>U(e?1.7:1.4)};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${({$large:e})=>U(e?1.45:1.35)};
    background-color: ${({theme:e,$large:t})=>t?e.bubble.background:e.bubble.icon};
    ${({theme:e})=>vf(e.bubble.hover,e.bubble.pressed)}
  }

  button:disabled {
    opacity: 0.35;
  }

  /* Either side of play, the buttons of that side: play itself stays in
     the middle -- of the details, where the bar is laid out so -- whichever
     buttons the player offers. */
  .side {
    display: flex;
    align-items: center;
    gap: inherit;
    flex: 1 1 0;
    min-width: 0;
  }

  .side.start {
    justify-content: flex-end;
  }

  &[data-full='true'] {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  }

  /* In full, the wide pills either side of play, as wide as there is room for up to a measure. */
  &[data-full='true'] .skip {
    flex: 0 1 ${U(12)};
  }

  .round {
    flex: none;
    width: ${({$large:e})=>U(e?3.4:2.8)};
  }

  button[aria-pressed='true'] {
    color: ${({theme:e})=>e.colors.accent};
  }

  .main {
    flex: none;
    width: ${({$large:e})=>U(e?4.4:3.6)};
    height: ${({$large:e})=>U(e?4.4:3.6)};
    border-radius: 50%;
    font-size: ${({$large:e})=>U(e?1.9:1.6)};
    box-shadow: inset 0 0 0 2px ${({theme:e})=>e.bubble.header};
    transition: box-shadow 0.3s ease;
  }

  .main[data-playing='true'] {
    color: ${({theme:e})=>e.colors.accent};
    box-shadow:
      inset 0 0 0 2px ${({theme:e})=>e.colors.accent},
      0 0 ${U(1.2)} color-mix(in srgb, ${({theme:e})=>e.colors.accent} 35%, transparent);
  }
`,rv={off:`all`,all:`one`,one:`off`},iv={off:`mdi:repeat-off`,all:`mdi:repeat`,one:`mdi:repeat-once`},av=(0,v.memo)(({entityId:e,full:t=!1,large:n=!1,className:r})=>{let i=J(),a=K(e),o=Y(),s=a?.attributes??{},c=p_(s.supported_features),l=h_(a),u=a?.state===`playing`,d=(t,n)=>e&&void o(`media_player`,t,n,{entity_id:e}),f=typeof s.repeat==`string`?s.repeat:`off`;return(0,C.jsxs)(nv,{$large:n,$full:t,"data-full":t,className:r,children:[(0,C.jsxs)(`span`,{className:`side start`,children:[t&&c.shuffle&&(0,C.jsx)(`button`,{className:`round`,type:`button`,"aria-label":i(`media_shuffle`),"data-tip":i(`media_shuffle`),"aria-pressed":s.shuffle===!0,disabled:!l,onClick:()=>d(`shuffle_set`,{shuffle:s.shuffle!==!0}),children:(0,C.jsx)(X,{icon:s.shuffle===!0?`mdi:shuffle-variant`:`mdi:shuffle-disabled`})}),t&&c.repeat&&(0,C.jsx)(`button`,{className:`round`,type:`button`,"aria-label":i(`media_repeat`),"data-tip":i(`media_repeat`),"aria-pressed":f!==`off`,disabled:!l,onClick:()=>d(`repeat_set`,{repeat:rv[f]??`off`}),children:(0,C.jsx)(X,{icon:iv[f]??`mdi:repeat`})}),(0,C.jsx)(`button`,{type:`button`,className:`skip`,"aria-label":i(`media_previous`),disabled:!l||!c.previous,onClick:()=>d(`media_previous_track`),children:(0,C.jsx)(X,{icon:`mdi:skip-previous`})})]}),(0,C.jsx)(`button`,{type:`button`,className:`main`,"data-playing":u,"aria-label":i(u?`media_pause`:`media_play`),disabled:!l||!(c.pause||c.play),onClick:()=>d(`media_play_pause`),children:(0,C.jsx)(X,{icon:u?`mdi:pause`:`mdi:play`})}),(0,C.jsxs)(`span`,{className:`side end`,children:[(0,C.jsx)(`button`,{type:`button`,className:`skip`,"aria-label":i(`media_next`),disabled:!l||!c.next,onClick:()=>d(`media_next_track`),children:(0,C.jsx)(X,{icon:`mdi:skip-next`})}),t&&c.stop&&(0,C.jsx)(`button`,{type:`button`,className:`round`,"aria-label":i(`media_stop`),"data-tip":i(`media_stop`),disabled:!l,onClick:()=>d(`media_stop`),children:(0,C.jsx)(X,{icon:`mdi:stop`})})]})]})}),ov=H.div`
  display: flex;
  flex-direction: column;
  gap: ${U(.35)};

  /* Inline, the times sit either side of the track, as a player's own "now playing" has them. */
  &[data-inline='true'] {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: center;
    gap: ${U(.9)};
  }

  &[data-inline='true'] .times {
    display: contents;
  }

  &[data-inline='true'] .times span:first-child {
    grid-column: 1;
    grid-row: 1;
  }

  &[data-inline='true'] .times span:last-child {
    grid-column: 3;
    grid-row: 1;
  }

  &[data-inline='true'] .track {
    grid-column: 2;
    grid-row: 1;
  }

  .track {
    position: relative;
    height: ${U(.35)};
    border-radius: ${U(.2)};
    background: ${({theme:e})=>e.bubble.header};
    cursor: ${({$seekable:e})=>e?`pointer`:`default`};
    /* The track takes the finger, or the page would swipe instead. */
    touch-action: ${({$seekable:e})=>e?`none`:`auto`};
  }

  /* A taller target than it looks, for a finger. */
  .track::before {
    content: '';
    position: absolute;
    inset: ${U(-.8)} 0;
  }

  .fill {
    position: absolute;
    inset: 0 auto 0 0;
    border-radius: inherit;
    background: ${({theme:e})=>e.colors.accent};
  }

  .dot {
    position: absolute;
    top: 50%;
    width: ${U(.9)};
    height: ${U(.9)};
    border-radius: 50%;
    background: #fff;
    transform: translate(-50%, -50%);
    box-shadow: 0 0 ${U(.4)} rgba(0, 0, 0, 0.4);
  }

  .times {
    display: flex;
    justify-content: space-between;
    font-size: ${U(.8)};
    font-variant-numeric: tabular-nums;
    color: ${({theme:e})=>e.text.secondary};
  }
`,sv=(0,v.memo)(({entityId:e,seekable:t=!1,inline:n=!1,className:r})=>{let i=K(e),a=Y(),o=y_(i,Wp(1e3)),s=t&&p_(i?.attributes.supported_features).seek,c=fp((e,t)=>pp(e,t,`x`),t=>o&&e&&void a(`media_player`,`media_seek`,{seek_position:Math.round(t*o.duration)},{entity_id:e}),i?.attributes.media_position_updated_at);if(!o)return null;let l=s&&c.value!==null?c.value:o.position/o.duration,u=l*o.duration;return(0,C.jsxs)(ov,{$seekable:s,"data-inline":n,className:r,children:[(0,C.jsxs)(`div`,{className:`track`,ref:s?c.ref:void 0,children:[(0,C.jsx)(`span`,{className:`fill`,style:{width:`${l*100}%`}}),(0,C.jsx)(`span`,{className:`dot`,style:{left:`${l*100}%`}})]}),(0,C.jsxs)(`div`,{className:`times`,children:[(0,C.jsx)(`span`,{children:b_(u)}),(0,C.jsxs)(`span`,{children:[`-`,b_(o.duration-u)]})]})]})}),cv=H.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(${U(14)}, 1fr));
  gap: ${U(.6)};
`,lv=(0,v.memo)(({open:e,onClose:t,title:n,icon:r,options:i,current:a,onChoose:o,label:s})=>{let c=z();return(0,C.jsx)(ap,{open:e,onClose:t,title:n,icon:r,width:40,children:(0,C.jsx)(cv,{children:i.map(e=>(0,C.jsx)($,{name:s?s(e):e,icon:r,active:e===a,iconColor:e===a?c.colors.accent:void 0,trailing:e===a?(0,C.jsx)(X,{icon:`mdi:check`,color:c.colors.accent}):void 0,onClick:()=>{e!==a&&o(e),t()}},e))})})});function uv(e){let t=window.customIconsets;return!!(t&&e in t)}function dv(){return[`phu`,`si`].filter(uv)}var fv=H.div`
  display: flex;
  gap: ${U(.6)};
  overflow-x: auto;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }

  > * {
    flex: 1 0 ${U(12)};
    max-width: ${U(20)};
  }
`,pv=({preset:e})=>{let t=z(),n=K(e.entity||void 0),r=Y(),i=j_(e,n),a=e.name||e.value||n?.attributes.friendly_name||e.entity;return(0,C.jsx)($,{name:a,state:n?.attributes.friendly_name??void 0,icon:e.icon||(e.kind===`run`?void 0:X_(e.value,dv()))||n?.attributes.icon||cd(e.entity||`media_player.x`),iconColor:i?t.colors.accent:void 0,active:i,lit:i,onClick:async()=>{if(e.entity)for(let t of M_(e,n))await r(t.domain,t.service,t.data,{entity_id:e.entity})}})},mv=(0,v.memo)(({activeId:e,presets:t,inputsOf:n})=>{let r=J(),i=z(),a=K(e),o=h_(a),s=t.find(t=>t.entity===e&&j_(t,a)),c=$_(a)??a?.attributes.friendly_name??e??``,l=K(n||void 0),u=Y(),[d,f]=(0,v.useState)(!1),p=(0,v.useCallback)(()=>f(!1),[]),m=Array.isArray(l?.attributes.source_list)?l.attributes.source_list:[],h=l?.attributes.friendly_name??n;return(0,C.jsxs)(fv,{children:[(0,C.jsx)($,{name:r(`media_current_source`),state:s?.name||c,icon:s?.icon||Q_(a,dv())||a?.attributes.icon||`mdi:play-network`,iconColor:o?i.colors.accent:void 0,lit:o,trailing:m.length>0?(0,C.jsx)(X,{icon:`mdi:chevron-down`}):void 0,onClick:m.length>0?()=>f(!0):void 0}),m.length>0&&(0,C.jsx)(lv,{open:d,onClose:p,title:h,icon:`mdi:import`,options:m,current:l?.attributes.source,onChoose:e=>void u(`media_player`,`select_source`,{source:e},{entity_id:n})}),t.filter(e=>e!==s).map(e=>(0,C.jsx)(pv,{preset:e},e.id))]})}),hv=16,gv=H.div`
  display: flex;
  flex-direction: column;
  gap: ${U(.7)};
  padding: ${U(.8)} ${U(.9)};
  border-radius: ${U(1)};
  background: ${({theme:e})=>e.bubble.background};

  .head {
    display: flex;
    align-items: center;
    gap: ${U(.5)};
    font-size: ${U(.85)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .head .icon {
    font-size: ${U(1.3)};
  }

  .value {
    font-size: ${U(2.2)};
    font-weight: 700;
    line-height: 1;
    font-variant-numeric: tabular-nums;
  }

  .steps {
    display: grid;
    grid-template-columns: repeat(${hv}, minmax(0, 1fr));
    gap: ${U(.25)};
    height: ${U(.9)};
    cursor: pointer;
    /* The steps take the finger, or the page would swipe instead. */
    touch-action: none;
  }

  .steps[data-disabled='true'] {
    cursor: default;
  }

  .steps span {
    border-radius: ${U(.2)};
    background: ${({theme:e})=>e.bubble.header};
    transition: background 0.2s ease;
  }

  .steps span[data-lit='true'] {
    background: ${({theme:e})=>e.colors.accent};
  }

  .buttons {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: ${U(.6)};
  }

  .buttons button {
    height: ${U(3)};
    border-radius: ${U(1.5)};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${U(1.35)};
    background-color: ${({theme:e})=>e.bubble.icon};
    ${({theme:e})=>vf(e.bubble.hover,e.bubble.pressed)}
  }

  .buttons button[aria-pressed='true'] {
    color: ${({theme:e})=>e.colors.accent};
  }

  .buttons button:disabled {
    opacity: 0.35;
  }
`,_v=(0,v.memo)(({entityId:e,volume:t})=>{let n=J(),r=K(e),i=Y(),a=p_(r?.attributes.supported_features),o=h_(r),s=(t,n)=>void i(`media_player`,t,n,{entity_id:e}),c=o&&a.volumeSet,l=fp((e,t)=>pp(e,t,`x`),e=>c&&s(`volume_set`,{volume_level:Math.round(e*100)/100}),r?.attributes.volume_level),u=l.value??t.level??0,d=o?Math.round(u*hv):0;return(0,C.jsxs)(gv,{children:[(0,C.jsxs)(`div`,{className:`head`,children:[(0,C.jsx)(X,{className:`icon`,icon:tv(t.level,t.muted)}),(0,C.jsx)(`span`,{children:n(`media_volume`)})]}),(0,C.jsx)(`div`,{className:`value`,children:o?t.muted?n(`media_muted`):t.text:n(`off`)}),(0,C.jsx)(`div`,{className:`steps`,ref:c?l.ref:void 0,"data-disabled":!c,"aria-hidden":`true`,children:Array.from({length:hv},(e,t)=>(0,C.jsx)(`span`,{"data-lit":t<d},t))}),(0,C.jsxs)(`div`,{className:`buttons`,children:[(0,C.jsx)(`button`,{type:`button`,"aria-label":n(`media_volume_down`),disabled:!o||!(a.volumeStep||a.volumeSet),onClick:()=>s(`volume_down`),children:(0,C.jsx)(X,{icon:`mdi:volume-minus`})}),(0,C.jsx)(`button`,{type:`button`,"aria-label":n(`media_mute`),"aria-pressed":t.muted,disabled:!o||!a.volumeMute,onClick:()=>s(`volume_mute`,{is_volume_muted:!t.muted}),children:(0,C.jsx)(X,{icon:t.muted?`mdi:volume-off`:`mdi:volume-mute`})}),(0,C.jsx)(`button`,{type:`button`,"aria-label":n(`media_volume_up`),disabled:!o||!(a.volumeStep||a.volumeSet),onClick:()=>s(`volume_up`),children:(0,C.jsx)(X,{icon:`mdi:volume-plus`})})]})]})}),vv=.008,yv=.008;function bv(e){let t=(0,v.useRef)(null),[n,r]=(0,v.useState)(Xg);return(0,v.useEffect)(()=>{let n=t.current;if(!n||!e)return;let i=new Map,a=!1,o=e=>r(t=>e_(e(t))),s=e=>{let t=e;t.stopPropagation(),n.setPointerCapture(t.pointerId),i.set(t.pointerId,{x:t.clientX,y:t.clientY}),a=t.button===2||t.shiftKey},c=e=>{i.delete(e.pointerId)},l=e=>{let t=e,n=i.get(t.pointerId);if(!n)return;if(t.pointerType===`mouse`&&t.buttons===0)return c(e);let[r,s]=[t.clientX-n.x,t.clientY-n.y],l=[...i.entries()].find(([e])=>e!==t.pointerId)?.[1];if(l){let e=Math.hypot(n.x-l.x,n.y-l.y),i=Math.hypot(t.clientX-l.x,t.clientY-l.y);o(t=>({...t,zoom:i>0?t.zoom*(e/i):t.zoom,panX:t.panX-r/2*yv*t.zoom,panY:t.panY+s/2*yv*t.zoom}))}else o(a?e=>({...e,panX:e.panX-r*yv*e.zoom,panY:e.panY+s*yv*e.zoom}):e=>({...e,turn:e.turn-r*vv,tilt:e.tilt+s*vv}));i.set(t.pointerId,{x:t.clientX,y:t.clientY})},u=e=>{let t=e;t.preventDefault(),o(e=>({...e,zoom:e.zoom*Math.exp(t.deltaY*.0015)}))},d=e=>e.preventDefault();return n.addEventListener(`pointerdown`,s),n.addEventListener(`pointermove`,l),n.addEventListener(`pointerup`,c),n.addEventListener(`pointercancel`,c),n.addEventListener(`wheel`,u,{passive:!1}),n.addEventListener(`contextmenu`,d),()=>{n.removeEventListener(`pointerdown`,s),n.removeEventListener(`pointermove`,l),n.removeEventListener(`pointerup`,c),n.removeEventListener(`pointercancel`,c),n.removeEventListener(`wheel`,u),n.removeEventListener(`contextmenu`,d)}},[e]),{ref:t,view:n,moved:Object.keys(Xg).some(e=>n[e]!==Xg[e]),reset:()=>r(Xg)}}var xv=H.figure`
  --lit: ${({theme:e})=>e.colors.accent};
  position: relative;
  margin: 0;
  display: flex;
  min-height: 0;
  padding: ${U(.6)};
  border-radius: ${U(1)};
  background: radial-gradient(ellipse at 50% 40%, #0e1a28, #05090e 75%);
  border: 1px solid rgba(120, 190, 255, 0.08);

  /* As big as the space it is given allows, whichever way that runs out first. */
  svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  /* Lines as thick on a small room as on a big one. */
  svg * {
    vector-effect: non-scaling-stroke;
  }

  &[data-movable='true'] svg {
    cursor: grab;
    touch-action: none;
  }

  /* Back to where it started, once moved: the popup's round buttons. */
  .reset {
    position: absolute;
    top: ${U(.7)};
    right: ${U(.7)};
    width: ${U(2.6)};
    height: ${U(2.6)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${U(1.3)};
    background-color: ${({theme:e})=>e.bubble.icon};
    ${({theme:e})=>vf(e.bubble.hover,e.bubble.pressed)}
  }

  .wall {
    stroke: rgba(120, 190, 255, 0.2);
    stroke-width: 1.2;
    stroke-linejoin: round;
  }

  .grid {
    stroke: rgba(120, 190, 255, 0.06);
    stroke-width: 1;
  }

  .edge {
    fill: none;
    stroke: rgba(120, 190, 255, 0.2);
    stroke-width: 1.2;
  }

  .solid polygon {
    stroke-linejoin: round;
    stroke-width: 1;
  }

  .sofa polygon {
    fill: #343c49;
    stroke: rgba(255, 255, 255, 0.06);
  }

  .sofa polygon[data-face='top'] {
    fill: #465063;
  }

  .sofa polygon[data-face='left'],
  .sofa polygon[data-face='right'] {
    fill: #2c333e;
  }

  /* Not the lines' own width here: a limb's stroke is its thickness, and scales with the room. */
  .person .limb {
    vector-effect: none;
    stroke-linecap: round;
    /* Well lighter than the sofa, so one sitting on it stands out. */
    stroke: #8596ad;
  }

  .screen polygon {
    fill: #020406;
    stroke: #26303c;
  }

  .screen[data-on='true'] polygon[data-face='back'] {
    fill: var(--screen);
  }

  .stand {
    stroke: #3a4656;
    stroke-width: 2.5;
    stroke-linecap: round;
  }

  /* A speaker's body is dark; what it plays through lights its edges and drivers. */
  .speaker polygon {
    fill: #0b1520;
    stroke: rgba(150, 185, 220, 0.3);
    stroke-width: 1.2;
    stroke-linejoin: round;
    transition:
      fill 0.4s ease,
      stroke 0.4s ease;
  }

  .speaker polygon[data-face='top'] {
    fill: #122130;
  }

  .speaker .can {
    fill: rgba(0, 0, 0, 0.35);
    stroke: rgba(150, 185, 220, 0.25);
  }

  .zz {
    fill: ${({theme:e})=>e.text.secondary};
    font-family: ${({theme:e})=>e.font};
    font-weight: 600;
  }

  .speaker .driver {
    fill: #060c12;
    stroke: rgba(150, 185, 220, 0.3);
    stroke-width: 1.1;
  }

  .speaker[data-state='active'] polygon {
    fill: color-mix(in srgb, var(--lit) 18%, #07111b);
    stroke: var(--lit);
    stroke-width: 1.6;
  }

  .speaker[data-state='active'] polygon[data-face='top'] {
    fill: color-mix(in srgb, var(--lit) 30%, #07111b);
  }

  .speaker[data-state='active'] .driver {
    stroke: color-mix(in srgb, var(--lit) 70%, #fff);
    stroke-width: 1.4;
  }

  .speaker[data-state='unknown'] polygon {
    stroke: rgba(150, 185, 220, 0.5);
  }

  .speaker[data-state='unpowered'] {
    opacity: 0.35;
  }

  .speaker[data-state='unpowered'] polygon {
    stroke-dasharray: 3 3;
  }
`,Sv=1e3,Cv=(e,t)=>{let n=i_(e,t);return[n.x*Sv,n.y*Sv]},wv=e=>e.map(e=>`${e[0].toFixed(1)},${e[1].toFixed(1)}`).join(` `);function Tv(e,t){let n=Wg(e).map(e=>Cv(e,t)),r=new Set;return{faces:Gg.map(e=>{let t=e.corners.map(e=>n[e]);return a_(t)<=0?null:(r.add(e.name),(0,C.jsx)(`polygon`,{"data-face":e.name,points:wv(t)},e.name))}),shown:r}}var Ev=(e,t)=>i_([e.x,e.y,e.z+e.h/2],t).depth;function Dv(e,t){let n=[0,1,2,3,4,5,6,7].map(n=>Cv([(n&1?e.max:e.min)[0],(n&2?e.max:e.min)[1],(n&4?e.max:e.min)[2]],t)),r=n.map(e=>e[0]),i=n.map(e=>e[1]);return[Math.min(...r),Math.min(...i),Math.max(...r),Math.max(...i)]}var Ov=[6,4],kv={contain:`xMidYMid meet`,cover:`xMidYMid slice`,stretch:`none`};function Av(e,t,n,r,i){let{x:a,y:o,z:s,w:c,d:l,h:u}=Lg,[d,f]=[c*r/100,u*r/100],p=(e,n)=>Cv([a-c/2+e,o+l/2,s+u-n],t),[m,h]=Ov,g=[];for(let t=0;t<m;t++)for(let r=0;r<h;r++){let[a,o,s,l]=[t*c/m,(t+1)*c/m,r*u/h,(r+1)*u/h],[_,v,y]=[p(a,s),p(o,s),p(a,l)],b=[(v[0]-_[0])/(o-a),(v[1]-_[1])/(o-a)],x=[(y[0]-_[0])/(l-s),(y[1]-_[1])/(l-s)],S=[b[0],b[1],x[0],x[1],_[0]-b[0]*a-x[0]*s,_[1]-b[1]*a-x[1]*s],ee=.004;g.push((0,C.jsxs)(`g`,{transform:`matrix(${S.join(` `)})`,children:[(0,C.jsx)(`clipPath`,{id:`${n}-cell-${t}-${r}`,children:(0,C.jsx)(`rect`,{x:a-ee,y:s-ee,width:o-a+ee*2,height:l-s+ee*2})}),(0,C.jsx)(`image`,{href:e,x:(c-d)/2,y:(u-f)/2,width:d,height:f,preserveAspectRatio:kv[i],clipPath:`url(#${n}-cell-${t}-${r})`})]},`${t}-${r}`))}return g}function jv(e,t){let n=new Set,r=[];return Bg(e).forEach((i,a)=>{if(!Vg(i.normal,i.points[0],t.eye))return;n.add(i.name);let o=i.points.map(e=>Cv(e,t));if(r.push((0,C.jsx)(`polygon`,{"data-face":i.name===`bottom`?`back`:i.name,points:wv(o)},a)),i.name===`bottom`||i.name===`top`){let n=[e.x,e.y,i.points[0][2]],o=i.points.map(e=>Cv([n[0]+(e[0]-n[0])*.72,n[1]+(e[1]-n[1])*.72,n[2]],t));r.push((0,C.jsx)(`polygon`,{className:i.name===`bottom`?`driver`:`can`,points:wv(o)},`${a}-inner`))}}),{faces:r,shown:n}}function Mv(e,t,n){let[r,i]=Cv(e,n),[a,o]=Cv([e[0]+n.right[0]*t,e[1]+n.right[1]*t,e[2]+n.right[2]*t],n);return Math.hypot(a-r,o-i)}function Nv(e,t,n,r){let{limbs:i,head:a,headRadius:o}=n,s=i.map((t,n)=>{let r=[0,1,2].map(e=>(t.from[e]+t.to[e])/2),i=Mv(r,t.radius*2,e),[a,o]=[Cv(t.from,e),Cv(t.to,e)];return{key:`limb-${n}`,depth:i_(r,e).depth,bounds:c_(t),element:(0,C.jsx)(`g`,{className:`person`,children:(0,C.jsx)(`line`,{className:`limb`,x1:a[0],y1:a[1],x2:o[0],y2:o[1],strokeWidth:i})})}}),[c,l]=Cv(a,e),u=Mv(a,o,e),d=Mv(a,o*1.6,e),f=c>=i.reduce((t,n)=>t+Cv(n.from,e)[0]+Cv(n.to,e)[0],0)/(i.length*2)?1:-1;return s.push({key:`head`,depth:i_(a,e).depth,bounds:l_(a,o),element:(0,C.jsxs)(`g`,{className:`person`,children:[(0,C.jsx)(`circle`,{cx:c,cy:l,r:u,fill:`url(#${t}-head)`}),r&&(0,C.jsxs)(`g`,{className:`zz`,fontSize:d,children:[(0,C.jsx)(`text`,{x:c+f*u*1.3,y:l-u*1.1,textAnchor:`middle`,children:`z`}),(0,C.jsx)(`text`,{x:c+f*u*2.2,y:l-u*2,textAnchor:`middle`,fontSize:`1.3em`,children:`Z`})]})]})}),s}var[Pv,Fv,Iv]=[xg.width/2,xg.depth,xg.height],Lv=[{key:`floor`,corners:[[-Pv,0,0],[Pv,0,0],[Pv,Fv,0],[-Pv,Fv,0]],inside:e=>e[2]>0},{key:`front`,corners:[[-Pv,0,0],[-Pv,0,Iv],[Pv,0,Iv],[Pv,0,0]],inside:e=>e[1]>0},{key:`back`,corners:[[Pv,Fv,0],[Pv,Fv,Iv],[-Pv,Fv,Iv],[-Pv,Fv,0]],inside:e=>e[1]<Fv},{key:`left`,corners:[[-Pv,0,0],[-Pv,Fv,0],[-Pv,Fv,Iv],[-Pv,0,Iv]],inside:e=>e[0]>-Pv},{key:`right`,corners:[[Pv,0,0],[Pv,0,Iv],[Pv,Fv,Iv],[Pv,Fv,0]],inside:e=>e[0]<Pv}],Rv=(0,v.memo)(({layout:e,mounts:t,sofa:n,states:r,on:i,listener:a,movable:o,walls:s,screen:c,screenScale:l,screenFit:u})=>{let d=J(),f=(0,v.useId)().replace(/:/g,``),{ref:p,view:m,moved:h,reset:g}=bv(o),_=(0,v.useMemo)(()=>t_(m),[m]),y=(0,v.useMemo)(()=>kg(e,t),[e,t]),b=(0,v.useMemo)(()=>{let e=t_(),t=Lv.flatMap(t=>t.corners.map(t=>Cv(t,e))),n=t.map(e=>e[0]),r=t.map(e=>e[1]);return[Math.min(...n)-10,Math.min(...r)-10,Math.max(...n)-Math.min(...n)+20,Math.max(...r)-Math.min(...r)+20].map(e=>Math.round(e)).join(` `)},[]),x=e=>Cv(e,_),S=Lv.filter(e=>s||e.key===`floor`).map(e=>e.inside(_.eye)?(0,C.jsx)(`polygon`,{className:`wall`,points:wv(e.corners.map(x)),fill:`url(#${f}-${e.key===`floor`?`floor`:`wall`})`},e.key):e.key===`floor`?null:(0,C.jsx)(`polyline`,{className:`edge`,points:wv([e.corners[1],e.corners[2]].map(x))},e.key)),ee=[];for(let e=-Pv+.6;e<Pv-.01;e+=.6)ee.push([x([e,0,0]),x([e,Fv,0])]);for(let e=.6;e<Fv-.01;e+=.6)ee.push([x([-Pv,e,0]),x([Pv,e,0])]);let w=[],te=(e,t,n,r,i)=>{let{faces:a,shown:o}=Tv(n,_);w.push({key:e,depth:Ev(n,_),bounds:s_(n),element:(0,C.jsxs)(`g`,{className:`solid ${t}`,...r,children:[a,o.has(`back`)&&i]})})};te(`screen`,`screen`,Lg,{"data-on":i},c?Av(c,_,f,l,u):null),Ig(n).forEach((e,t)=>te(`sofa-${t}`,`sofa`,e));let T=a===`asleep`&&n!==`none`;a&&w.push(...Nv(_,f,T?r_(n):n_(),T));let ne=[];for(let[e,n]of Object.entries(y)){let i=r[e]??`unknown`,a=Rg(e,t),o=a===`ceiling`,{faces:s,shown:c}=o?jv(n,_):Tv(n,_),l=!o&&c.has(`back`)?Hg[a].map(([e,t,r],i)=>(0,C.jsx)(`polygon`,{className:`driver`,points:wv(Ug(n,`back`,e,t,r).map(x))},`driver-${i}`)):null,u=zg.includes(e);if(i===`active`&&(n.z<1.2||o)){let t=Ug({...n,z:0,h:0,d:0,yaw:0,pitch:0},`top`,.5,0,.6/n.w,28).map(x);ne.push((0,C.jsx)(`polygon`,{points:wv(t),fill:`url(#${f}-pool)`},e))}let[p,m]=[x([n.x,n.y,0]),x([n.x,n.y,n.z])];w.push({key:e,depth:Ev(n,_),bounds:u?{...s_(n),min:[s_(n).min[0],s_(n).min[1],0]}:s_(n),element:(0,C.jsxs)(`g`,{className:`speaker`,"data-state":i,"data-tip":`${d(`speaker_${e}`)} · ${d(`speaker_${i}`)}`,filter:i===`active`?`url(#${f}-glow)`:void 0,children:[u&&(0,C.jsx)(`line`,{className:`stand`,x1:p[0],y1:p[1],x2:m[0],y2:m[1]}),s,l]})})}let E=d_(w.map(e=>({bounds:e.bounds,depth:e.depth,rect:Dv(e.bounds,_)})),_.eye).map(e=>w[e]);return(0,C.jsxs)(xv,{"data-movable":o,children:[(0,C.jsxs)(`svg`,{ref:p,viewBox:b,role:`img`,"aria-label":d(`media_speakers`),style:{"--screen":`url(#${f}-screen)`},children:[(0,C.jsxs)(`defs`,{children:[(0,C.jsxs)(`linearGradient`,{id:`${f}-wall`,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[(0,C.jsx)(`stop`,{offset:`0`,stopColor:`#16283a`,stopOpacity:`0.9`}),(0,C.jsx)(`stop`,{offset:`1`,stopColor:`#0b1520`,stopOpacity:`0.9`})]}),(0,C.jsxs)(`radialGradient`,{id:`${f}-floor`,cx:`0.5`,cy:`0.45`,r:`0.7`,children:[(0,C.jsx)(`stop`,{offset:`0`,stopColor:`#14222f`}),(0,C.jsx)(`stop`,{offset:`1`,stopColor:`#070c12`})]}),(0,C.jsxs)(`radialGradient`,{id:`${f}-pool`,children:[(0,C.jsx)(`stop`,{offset:`0`,stopColor:`var(--lit)`,stopOpacity:`0.35`}),(0,C.jsx)(`stop`,{offset:`1`,stopColor:`var(--lit)`,stopOpacity:`0`})]}),(0,C.jsxs)(`radialGradient`,{id:`${f}-head`,cx:`0.38`,cy:`0.32`,r:`0.75`,children:[(0,C.jsx)(`stop`,{offset:`0`,stopColor:`#b4c2d4`}),(0,C.jsx)(`stop`,{offset:`1`,stopColor:`#7788a0`})]}),(0,C.jsxs)(`linearGradient`,{id:`${f}-screen`,x1:`0`,y1:`0`,x2:`1`,y2:`1`,children:[(0,C.jsx)(`stop`,{offset:`0`,stopColor:`#12314a`}),(0,C.jsx)(`stop`,{offset:`1`,stopColor:`#05101a`})]}),(0,C.jsxs)(`filter`,{id:`${f}-glow`,x:`-60%`,y:`-60%`,width:`220%`,height:`220%`,children:[(0,C.jsx)(`feGaussianBlur`,{in:`SourceGraphic`,stdDeviation:`7`,result:`blur`}),(0,C.jsxs)(`feMerge`,{children:[(0,C.jsx)(`feMergeNode`,{in:`blur`}),(0,C.jsx)(`feMergeNode`,{in:`blur`}),(0,C.jsx)(`feMergeNode`,{in:`blur`}),(0,C.jsx)(`feMergeNode`,{in:`SourceGraphic`})]})]})]}),S,_.eye[2]>0&&ee.map(([e,t],n)=>(0,C.jsx)(`line`,{className:`grid`,x1:e[0],y1:e[1],x2:t[0],y2:t[1]},n)),ne,E.map(e=>(0,C.jsx)(`g`,{children:e.element},e.key))]}),h&&(0,C.jsx)(`button`,{type:`button`,className:`reset`,"aria-label":d(`media_view_reset`),"data-tip":d(`media_view_reset`),onClick:g,children:(0,C.jsx)(X,{icon:`mdi:camera-retake-outline`})})]})}),zv=e=>Symbol.iterator in e,Bv=e=>`entries`in e,Vv=(e,t)=>{let n=e instanceof Map?e:new Map(e.entries()),r=t instanceof Map?t:new Map(t.entries());if(n.size!==r.size)return!1;for(let[e,t]of n)if(!r.has(e)||!Object.is(t,r.get(e)))return!1;return!0},Hv=(e,t)=>{let n=e[Symbol.iterator](),r=t[Symbol.iterator](),i=n.next(),a=r.next();for(;!i.done&&!a.done;){if(!Object.is(i.value,a.value))return!1;i=n.next(),a=r.next()}return!!i.done&&!!a.done};function Uv(e,t){return Object.is(e,t)?!0:typeof e!=`object`||!e||typeof t!=`object`||!t||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)?!1:zv(e)&&zv(t)?Bv(e)&&Bv(t)?Vv(e,t):Hv(e,t):Vv({entries:()=>Object.entries(e)},{entries:()=>Object.entries(t)})}function Wv(e){let t=v.useRef(void 0);return n=>{let r=e(n);return Uv(t.current,r)?t.current:t.current=r}}function Gv(e,t){let n=[],r=new Set;for(let i of e){let e=t[i];if(!e)continue;let a=null;if(e.platform===`webostv`&&i.startsWith(`media_player.`)&&(a={player:i,kind:`webos`,entity:i}),e.platform===`androidtv_remote`){let n=i.startsWith(`remote.`)?i:Object.values(t).find(t=>t?.device_id===e.device_id&&t?.platform===`androidtv_remote`&&t.entity_id.startsWith(`remote.`))?.entity_id;n&&(a={player:i,kind:`android`,entity:n})}a&&!r.has(a.entity)&&(r.add(a.entity),n.push(a))}return n}var Kv={up:`DPAD_UP`,down:`DPAD_DOWN`,left:`DPAD_LEFT`,right:`DPAD_RIGHT`,ok:`DPAD_CENTER`,back:`BACK`,home:`HOME`,menu:`MENU`,playPause:`MEDIA_PLAY_PAUSE`},qv={up:`UP`,down:`DOWN`,left:`LEFT`,right:`RIGHT`,ok:`ENTER`,back:`BACK`,home:`HOME`,menu:`MENU`};function Jv(e,t){return e.kind===`android`?{domain:`remote`,service:`send_command`,data:{command:Kv[t]},entity:e.entity}:t===`playPause`?{domain:`media_player`,service:`media_play_pause`,data:{},entity:e.entity}:{domain:`webostv`,service:`button`,data:{button:qv[t]},entity:e.entity}}var Yv=[`off`,`standby`,`unavailable`,`unknown`];function Xv(e){let t=String(e.attributes.app_id??``),n=String(e.attributes.source??``);return/^com\.webos\.app\.(hdmi|externalinput|composite|component)/i.test(t)||/^(hdmi|av|component|composite)\b/i.test(n)}function Zv(e,t,n){let r=e=>{let t=n[e.player];return!!t&&!Yv.includes(t.state)},i=e.find(e=>e.player===t&&r(e));return i&&!(i.kind===`webos`&&Xv(n[i.player]))?i:e.find(e=>e.kind===`webos`&&r(e)&&!Xv(n[e.player]))??e.find(e=>e.kind===`android`&&r(e))}function Qv(e){let t=(0,v.useMemo)(()=>[...new Set([...e.players,...e.devices.map(e=>e.entity),e.power].filter(Boolean))],[e]),n=I(e=>JSON.stringify(Gv(t,e.entitiesRegistryDisplay)));return(0,v.useMemo)(()=>JSON.parse(n),[n])}var $v=H.div`
  /* The pad, and its keys in two pairs beside it: low enough to fit under the volume. */
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${U(1.2)};
  padding: ${U(.8)};
  border-radius: ${U(1)};
  background: ${({theme:e})=>e.bubble.background};

  button {
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    font-size: ${U(1.5)};
    ${({theme:e})=>vf(e.bubble.hover,e.bubble.pressed)}
  }

  button:disabled {
    opacity: 0.35;
  }

  /* The pad: a ring of four arrows round OK, as a remote has it. */
  .pad {
    position: relative;
    flex: none;
    width: ${U(10.4)};
    height: ${U(10.4)};
    border-radius: 50%;
    background: ${({theme:e})=>e.bubble.icon};
  }

  .pad button {
    position: absolute;
    width: ${U(3.2)};
    height: ${U(3.2)};
    background-color: transparent;
    font-size: ${U(1.6)};
  }

  .pad .up {
    top: ${U(.2)};
    left: 50%;
    transform: translateX(-50%);
  }

  .pad .down {
    bottom: ${U(.2)};
    left: 50%;
    transform: translateX(-50%);
  }

  .pad .left {
    left: ${U(.2)};
    top: 50%;
    transform: translateY(-50%);
  }

  .pad .right {
    right: ${U(.2)};
    top: 50%;
    transform: translateY(-50%);
  }

  .pad .ok {
    left: 50%;
    top: 50%;
    width: ${U(3.9)};
    height: ${U(3.9)};
    transform: translate(-50%, -50%);
    font-size: ${U(1.1)};
    font-weight: 700;
    background-color: ${({theme:e})=>e.bubble.icon};
    box-shadow: inset 0 0 0 2px ${({theme:e})=>e.bubble.header};
  }

  .row {
    display: grid;
    grid-template-columns: repeat(2, auto);
    gap: ${U(.6)};
  }

  .row button {
    width: ${U(3.6)};
    height: ${U(3.6)};
    font-size: ${U(1.35)};
    background-color: ${({theme:e})=>e.bubble.icon};
  }
`,ey=(0,v.memo)(({config:e,activeId:t})=>{let n=J(),r=Qv(e),i=I(Wv(e=>r.map(t=>e.entities[t.player]))),a=Object.fromEntries(r.map((e,t)=>[e.player,i[t]])),o=Zv(r,t,a),s=Y();if(!o)return null;let c=e.devices.find(e=>e.entity===o.player)?.name||a[o.player]?.attributes.friendly_name||o.player,l=e=>{let t=Jv(o,e);s(t.domain,t.service,t.data,{entity_id:t.entity})},u=(e,t,n,r)=>(0,C.jsx)(`button`,{type:`button`,className:r,"aria-label":n,"data-tip":n,onClick:()=>l(e),children:e===`ok`?`OK`:(0,C.jsx)(X,{icon:t})});return(0,C.jsxs)(`section`,{children:[(0,C.jsxs)(`h3`,{children:[n(`remote`),` · `,c]}),(0,C.jsxs)($v,{children:[(0,C.jsxs)(`div`,{className:`pad`,children:[u(`up`,`mdi:chevron-up`,n(`remote_up`),`up`),u(`left`,`mdi:chevron-left`,n(`remote_left`),`left`),u(`ok`,``,`OK`,`ok`),u(`right`,`mdi:chevron-right`,n(`remote_right`),`right`),u(`down`,`mdi:chevron-down`,n(`remote_down`),`down`)]}),(0,C.jsxs)(`div`,{className:`row`,children:[u(`back`,`mdi:arrow-u-left-top`,n(`remote_back`)),u(`home`,`mdi:home`,n(`remote_home`)),u(`menu`,`mdi:menu`,n(`remote_menu`)),u(`playPause`,`mdi:play-pause`,n(`media_play`))]})]})]})});function ty(e){return I(t=>v_(e,t.entities))}function ny(e,t=[]){let n=K(e&&!t.includes(e)?e:void 0),r=sd(),i=g_(n?.attributes);if(i)return i.startsWith(`/`)&&r?r(i):i}function ry(e){let t=I(t=>JSON.stringify(P_(e,t.entitiesRegistryDisplay,t.devices)));return(0,v.useMemo)(()=>JSON.parse(t),[t])}var iy=e=>{let t=e?.trim();return t&&![`unknown`,`unavailable`,`none`].includes(t.toLowerCase())?t:void 0};function ay(e,t,n,r,i=``){let a=q(),o=K(e||void 0),s=I(t=>t.entitiesRegistryDisplay[e]?.platform),c=ry(e),l=K(c.volume),u=K(c.modeInfo),d=K(c.soundMode),f=K(n||void 0),p=K(r||c.format),m=K(c.decoder),h=K(c.signal),g=K(c.sampleRate),_=K(i||c.subOutput),v=K(c.inputChannels),y=o?.attributes??{},b=Number(y.volume_level),x=y.volume_level===void 0||!Number.isFinite(b)?null:b,S=Number(iy(l?.state)),C=`–`;t!==`percent`&&Number.isFinite(S)?C=`${sf(S,a,1)} dB`:x!==null&&S_(t,s)?C=`${sf(C_(x),a,1)} dB`:x!==null&&(C=`${Math.round(x*100)} %`);let ee=iy(f?.state)??iy(u?.state)??y.sound_mode_raw??y.sound_mode??iy(d?.state);return{on:h_(o),volume:{level:x,text:C,muted:y.is_volume_muted===!0},mode:ee,format:iy(p?.state),decoder:iy(m?.state),signal:/[a-z]/i.test(h?.state??``)?iy(h?.state):void 0,sampleRate:iy(g?.state),subOutput:_?.state===`on`||_?.state!==`off`&&void 0,inputLayout:oy(v?.state)}}var oy=e=>/^\d+\.\d+(\.\d+)?/.test(e?.trim()??``)?e.trim():void 0;function sy(e){let t=ry(e),n=K(t.videoIn),r=K(t.videoOut),i=K(t.hdrIn),a=K(t.hdrOut),o=K(t.colorIn),s=K(t.colorOut),c=K(t.depthIn),l=K(t.depthOut),u=(e,t,n,r)=>({signal:R_(e),hdr:B_(t),hdrKind:z_(t),color:I_(n),depth:L_(r)});return{input:u(n?.state,i?.state,o?.state,c?.state),output:u(r?.state,a?.state,s?.state,l?.state)}}var cy=new URL(`background-D0ndr4z6.jpg`,import.meta.url).href,ly=`media-source://`,uy=604800,dy=216e5;function fy(e){return py(e,cy)}function py(e,t){let n=id(),r=sd(),[i,a]=(0,v.useState)(null),o=e.startsWith(ly);return(0,v.useEffect)(()=>{if(!o||!n)return;let t=!0,r=()=>n.sendMessagePromise({type:`media_source/resolve_media`,media_content_id:e,expires:uy}).then(n=>t&&a({id:e,url:n.url})).catch(n=>{console.warn(`Better Wall Dashboard: picture not found`,e,n),t&&a({id:e,url:``})});r();let i=window.setInterval(r,dy);return()=>{t=!1,window.clearInterval(i)}},[e,o,n]),e?o?i?.id===e?i.url?r(i.url):t:``:e.startsWith(`/`)?r(e):e:t}var my=H.div`
  flex: 1 1 auto;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  gap: ${U(1)};
  min-height: 0;

  h3 {
    margin: 0 0 ${U(.5)};
    font-size: ${U(1.05)};
    font-weight: 600;
    color: ${({theme:e})=>e.text.secondary};
  }

  .middle {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: ${U(1.2)};
    min-height: 0;
  }

  &[data-room='true'] .middle {
    grid-template-columns: minmax(${U(20)}, 1fr) minmax(0, 2fr) minmax(${U(20)}, 1fr);
  }

  /* A column that still runs long on a short screen gives way by itself, unseen. */
  .column {
    display: flex;
    flex-direction: column;
    gap: ${U(.9)};
    min-width: 0;
    min-height: 0;
    overflow-y: auto;
    scrollbar-width: none;
  }

  .column::-webkit-scrollbar {
    display: none;
  }

  .column > * {
    flex-shrink: 0;
  }

  /* The heading sits on its picture as the others' do on their first item:
     the column's gap is between sections, not under a heading. */
  .room {
    gap: 0;
    overflow: hidden;
  }

  .room > figure {
    flex: 1 1 auto;
  }

  .bubbles {
    display: grid;
    gap: ${U(.6)};
  }

  /* Asked how wide it came out, in units (see the query below). */
  .playing {
    container-type: inline-size;
    font-size: ${U(1)};
    padding: ${U(.9)} ${U(1.1)};
    border-radius: ${U(1)};
    background: ${({theme:e})=>e.bubble.background};
  }

  /* The track's art and words at the left, its time to their right, and
     the controls under that. */
  .bar {
    display: grid;
    grid-template-columns: minmax(${U(18)}, 1fr) minmax(0, 3fr);
    grid-template-rows: auto auto;
    column-gap: ${U(1.4)};
    row-gap: ${U(.7)};
    align-items: center;
  }

  .transport {
    display: contents;
  }

  .now {
    grid-column: 1;
    grid-row: 1 / 3;
  }

  .transport > :first-child:not(:last-child) {
    grid-column: 2;
    grid-row: 1;
  }

  .transport > :last-child {
    grid-column: 2;
    grid-row: 2;
  }

  /* With a time to show, the controls centre under it. Without one, and
     wide enough that the buttons left of play clear the track's words: the
     controls across the whole bar, play in the very middle of the details.
     Over the art's column there, so only its buttons take a touch. */
  @container (width >= 86em) {
    /* The words' column ending clear of the buttons left of play (about
       25 units of them, from the middle), which then centre on the details. */
    .bar:has(.transport > :only-child) {
      grid-template-columns: minmax(18em, calc(50% - 26em)) minmax(0, 1fr);
    }

    .transport > :only-child {
      grid-column: 1 / -1;
      pointer-events: none;
    }
  }

  .transport > :last-child button {
    pointer-events: auto;
  }

  /* With no time to show, the controls sit in the middle of the bar's height. */
  .transport > :only-child {
    grid-row: 1 / 3;
  }

  .now {
    display: flex;
    align-items: center;
    gap: ${U(.9)};
    min-width: 0;
  }

  .now img,
  .now .placeholder {
    flex: none;
    width: ${U(5.6)};
    height: ${U(5.6)};
    border-radius: ${U(.8)};
    object-fit: cover;
    background: ${({theme:e})=>e.bubble.icon};
  }

  .now .placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${U(2)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .now .text {
    display: flex;
    flex-direction: column;
    gap: ${U(.15)};
    min-width: 0;
  }

  .now .text > span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .now .app {
    font-size: ${U(.85)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .now .title {
    font-size: ${U(1.2)};
    font-weight: 700;
  }

  .times {
    font-size: ${U(.9)};
  }

  .now .artist {
    font-size: ${U(.95)};
    color: ${({theme:e})=>e.text.secondary};
  }
`,hy=(e,t)=>{let[n,r]=ud(t);e(n,r,void 0,{entity_id:t})},gy=({item:e,info:t})=>{let n=J(),r=z(),i=K(e.entity||void 0),a=Y();if(!i)return null;let o=h_(i),s=gf(i.state);return(0,C.jsx)($,{name:e.name||i.attributes.friendly_name||e.entity,state:s?n(s):[n(o?`on`:`off`),o?t:void 0].filter(Boolean).join(` · `),icon:e.icon||i.attributes.icon||cd(e.entity),iconColor:o?r.colors.success:void 0,active:o,lit:o,onClick:()=>hy(a,e.entity)})},_y=({item:e})=>{let t=J(),n=K(e.entity||void 0),r=Y(),[i,a]=(0,v.useState)(!1),o=(0,v.useCallback)(()=>a(!1),[]);if(!n)return null;let s=Array.isArray(n.attributes.options)?n.attributes.options:[],c=gf(n.state),l=e.name||n.attributes.friendly_name||e.entity,u=e.icon||n.attributes.icon||`mdi:format-list-bulleted`;return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)($,{name:l,state:c?t(c):n.state,icon:u,trailing:(0,C.jsx)(X,{icon:`mdi:chevron-down`}),onClick:c?void 0:()=>a(!0)}),(0,C.jsx)(lv,{open:i,onClose:o,title:l,icon:u,options:s,current:n.state,onChoose:t=>void r(e.entity.split(`.`)[0],`select_option`,{option:t},{entity_id:e.entity})})]})},vy=H.div`
  position: relative;
  min-width: 0;

  > button:first-child {
    padding-right: ${U(3.6)};
  }

  > .split {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    width: ${U(3.6)};
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    border: 0;
    border-left: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 0 ${U(1.7)} ${U(1.7)} 0;
    background: none;
    color: ${({theme:e})=>e.text.secondary};
    font-size: ${U(1.2)};
    cursor: pointer;
    ${({theme:e})=>vf(e.bubble.hover,e.bubble.pressed)}
  }
`,yy=({device:e})=>{let t=J(),n=K(e.entity||void 0),r=K(e.info||void 0),i=Y(),[a,o]=(0,v.useState)(!1),s=(0,v.useCallback)(()=>o(!1),[]),c=r&&![`unknown`,`unavailable`].includes(r.state)?r.state:$_(n),l=Array.isArray(n?.attributes.source_list)?n.attributes.source_list:[];if(!e.sources||!n||l.length===0||gf(n.state))return(0,C.jsx)(gy,{item:e,info:c});let u=e.name||n.attributes.friendly_name||e.entity;return(0,C.jsxs)(vy,{children:[(0,C.jsx)(gy,{item:e,info:c}),(0,C.jsx)(`button`,{type:`button`,className:`split`,"aria-label":t(`media_sources`),"data-tip":t(`media_sources`),onClick:()=>o(!0),children:(0,C.jsx)(X,{icon:`mdi:chevron-down`})}),(0,C.jsx)(lv,{open:a,onClose:s,title:u,icon:`mdi:import`,options:l,current:n.attributes.source,onChoose:t=>void i(`media_player`,`select_source`,{source:t},{entity_id:e.entity})})]})},by=({entityId:e,text:t})=>{let n=J(),r=z(),i=K(e),a=Y();if(!i)return null;let o=i.state===`on`,s=gf(i.state);return(0,C.jsx)($,{name:n(`media_night`),state:s?n(s):t||n(o?`on`:`off`),icon:i.attributes.icon||`mdi:weather-night`,iconColor:o?r.colors.accent:void 0,active:o,lit:o,onClick:()=>hy(a,e)})},xy=e=>/dolby/i.test(e??``)?`mdi:dolby`:/stereo|direct/i.test(e??``)?`mdi:surround-sound-2-0`:`mdi:surround-sound`,Sy=(e,t)=>gg(e)?_g(t)??hg(e):e,Cy=({audio:e,states:t})=>{let n=J(),r=q(),i=[{icon:xy(e.mode),label:n(`media_sound_mode`),value:Sy(e.mode,t)},{icon:`mdi:speaker-multiple`,label:n(`media_source_channels`),value:e.inputLayout??hg(e.format)},{icon:`mdi:chip`,label:n(`media_decoder`),value:e.decoder},{icon:`mdi:video-input-hdmi`,label:n(`media_input_signal`),value:e.signal},{icon:`mdi:waveform`,label:n(`media_sample_rate`),value:ev(e.sampleRate,r)}];return(0,C.jsx)(Bm,{children:i.filter(e=>e.value).map(e=>(0,C.jsxs)(`div`,{style:{gridColumn:`1 / -1`},children:[(0,C.jsx)(X,{className:`icon`,icon:e.icon}),(0,C.jsx)(`span`,{className:`label`,children:e.label}),(0,C.jsx)(`span`,{className:`value`,children:e.value})]},e.label))})},wy=(e,t)=>e&&t&&e!==t?`${e} → ${t}`:e??t,Ty=e=>e.input.hdrKind===`dolby_vision`||e.output.hdrKind===`dolby_vision`?`mdi:dolby`:`mdi:hdr`,Ey=({video:e})=>{let t=J(),n=[{icon:`mdi:video-input-hdmi`,label:t(`media_video_input`),value:e.input.signal},{icon:`mdi:television`,label:t(`media_video_output`),value:e.output.signal},{icon:Ty(e),label:t(`media_hdr`),value:wy(e.input.hdr,e.output.hdr)},{icon:`mdi:palette`,label:t(`media_color_format`),value:wy(e.input.color,e.output.color)},{icon:`mdi:gradient-horizontal`,label:t(`media_bit_depth`),value:wy(e.input.depth,e.output.depth)}].filter(e=>e.value);return n.length===0?null:(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h3`,{children:t(`media_video_info`)}),(0,C.jsx)(Bm,{children:n.map(e=>(0,C.jsxs)(`div`,{style:{gridColumn:`1 / -1`},children:[(0,C.jsx)(X,{className:`icon`,icon:e.icon}),(0,C.jsx)(`span`,{className:`label`,children:e.label}),(0,C.jsx)(`span`,{className:`value`,children:e.value})]},e.label))})]})},Dy=({activeId:e,noArt:t})=>{let n=J(),r=K(e),i=h_(r),a=ny(i?e:void 0,t),[o,s]=(0,v.useState)(null),c=r?.attributes??{},l=gf(r?.state),u=i?c.media_title??$_(r)??n(`media_nothing`):n(l||`off`),d=[c.media_artist??c.media_series_title,c.media_album_name].filter(Boolean).join(` · `);return(0,C.jsx)(`section`,{className:`playing`,"aria-label":n(`media_now_playing`),children:(0,C.jsxs)(`div`,{className:`bar`,children:[(0,C.jsxs)(`div`,{className:`now`,children:[a&&a!==o?(0,C.jsx)(`img`,{src:a,alt:``,onError:()=>s(a)}):(0,C.jsx)(`span`,{className:`placeholder`,children:(0,C.jsx)(X,{icon:`mdi:music`})}),(0,C.jsxs)(`div`,{className:`text`,children:[(0,C.jsx)(`span`,{className:`app`,children:$_(r)??c.friendly_name}),(0,C.jsx)(`span`,{className:`title`,children:u}),i&&d&&(0,C.jsx)(`span`,{className:`artist`,children:d})]})]}),(0,C.jsxs)(`div`,{className:`transport`,children:[(0,C.jsx)(sv,{entityId:i?e:void 0,seekable:!0,inline:!0}),(0,C.jsx)(av,{entityId:e,full:!0,large:!0})]})]})})},Oy=({config:e,activeId:t})=>{let n=J(),r=ay(e.volume,e.volumeUnit,e.modeEntity,e.formatEntity,e.subOutput),i=sy(e.volume),a=[...I(t=>e.switches.filter(e=>t.entities[e.entity]?.state===`off`).flatMap(e=>e.subs).join(` `)).split(` `).filter(Boolean),...r.subOutput===!1?cg:[]],o=e.layout?yg(e.layout,r,a):{},s=I(t=>e.more.filter(e=>e.shownWhile&&!h_(t.entities[e.shownWhile])).map(e=>e.id).join(` `)),c=e.more.filter(e=>!s.split(` `).includes(e.id)),l=K(e.tvEntity||void 0),u=e.tvEntity?h_(l):r.on,d=ny(e.screen===`art`&&u?t:void 0,e.noArt),f=py(e.screen===`image`?e.screenImage:``,``),p=u?e.screen===`art`?d:e.screen===`image`?f:void 0:void 0;return(0,C.jsxs)(my,{"data-room":e.layout!==null,children:[(0,C.jsx)(mv,{activeId:t,presets:e.presets,inputsOf:e.main}),(0,C.jsxs)(`div`,{className:`middle`,children:[(0,C.jsxs)(`div`,{className:`column`,children:[r.on&&(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h3`,{children:n(`media_audio_info`)}),(0,C.jsx)(Cy,{audio:r,states:o})]}),e.volume&&(0,C.jsx)(_v,{entityId:e.volume,volume:r.volume}),e.night&&(0,C.jsx)(by,{entityId:e.night,text:e.nightText}),(0,C.jsx)(ey,{config:e,activeId:t})]}),e.layout&&(0,C.jsxs)(`div`,{className:`column room`,children:[(0,C.jsx)(`h3`,{children:n(`media_speakers`)}),(0,C.jsx)(Rv,{layout:e.layout,mounts:e.mounts,sofa:e.sofa,states:o,on:u,listener:e.listener?e.sleeps&&!r.on&&!u?`asleep`:`awake`:null,screenScale:e.screenScale,screenFit:e.screenFit,movable:e.roomMovable,walls:e.walls,screen:p||void 0})]}),(0,C.jsxs)(`div`,{className:`column`,children:[r.on&&(0,C.jsx)(Ey,{video:i}),e.devices.length>0&&(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h3`,{children:n(`media_devices`)}),(0,C.jsx)(`div`,{className:`bubbles`,children:e.devices.map(e=>(0,C.jsx)(yy,{device:e},e.id))})]}),e.switches.length>0&&(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h3`,{children:e.switchesTitle||n(`media_switches`)}),(0,C.jsx)(`div`,{className:`bubbles`,children:e.switches.map(e=>(0,C.jsx)(gy,{item:e},e.id))})]}),(e.extra.entity||c.length>0)&&(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h3`,{children:e.extra.title||n(`media_extra_heading`)}),(0,C.jsxs)(`div`,{className:`bubbles`,children:[e.extra.entity&&(0,C.jsx)(gy,{item:{id:`extra`,entity:e.extra.entity,name:e.extra.name,icon:e.extra.icon,subs:[]}}),c.map(e=>/^(input_)?select\./.test(e.entity)?(0,C.jsx)(_y,{item:e},e.id):(0,C.jsx)(gy,{item:{...e,subs:[]}},e.id))]})]})]})]}),(0,C.jsx)(Dy,{activeId:t,noArt:e.noArt})]})},ky=H.button`
  width: ${U(3.4)};
  height: ${U(3.4)};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${U(1.6)};
  ${({theme:e})=>vf(e.bubble.background,e.bubble.pressed)}

  &[aria-pressed='true'] {
    color: ${({theme:e})=>e.colors.accent};
  }
`,Ay=({entityId:e})=>{let t=J(),n=K(e||void 0),r=Y();return n?(0,C.jsx)(ky,{type:`button`,"aria-label":t(`media_power`),"data-tip":t(`media_power`),"aria-pressed":h_(n),onClick:()=>hy(r,e),children:(0,C.jsx)(X,{icon:`mdi:power`})}):null},jy=(0,v.memo)(({open:e,onClose:t,config:n,activeId:r,name:i})=>{let a=z(),o=K(r),s=h_(o)?[$_(o),o?.attributes.media_title].filter(Boolean).join(` · `):void 0;return(0,C.jsx)(ap,{open:e,onClose:t,title:i,subtitle:s,icon:`mdi:multimedia`,iconColor:a.colors.accent,full:!0,fixedBody:!0,actions:(0,C.jsx)(Ay,{entityId:n.power}),children:(0,C.jsx)(Oy,{config:n,activeId:r})})}),My=H(wf)`
  /* Asked how big it came out, in units (one to the em): see the end. */
  container-type: size;
  font-size: ${U(1)};
  cursor: pointer;
  ${({theme:e})=>yf(e.bubble.hover)}
  /* A double tap opens the details: not a zoom. */
  touch-action: manipulation;

  &:focus-visible {
    outline: 2px solid ${({theme:e})=>e.colors.accent};
  }

  /* The album art behind it all, darkened toward the text at the foot. */
  .art {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.9;
    pointer-events: none;
  }

  .shade {
    position: absolute;
    inset: 0;
    background: linear-gradient(to bottom, rgba(0, 0, 0, 0.35) 0%, rgba(0, 0, 0, 0) 28%, rgba(0, 0, 0, 0.55) 55%, rgba(0, 0, 0, 0.85) 100%);
    pointer-events: none;
  }

  .body {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: ${U(.6)};
    height: 100%;
    padding: ${U(.8)};
    box-sizing: border-box;
  }

  .top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${U(.5)};
  }

  /* The cover tile's round head button, in the accent while on. */
  .power {
    flex: none;
    width: ${U(2.8)};
    height: ${U(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${U(1.35)};
    background-color: rgba(0, 0, 0, 0.3);
    box-shadow: inset 0 0 0 1px ${({theme:e})=>e.bubble.header};
    ${({theme:e})=>vf(e.bubble.hover,e.bubble.pressed)}
  }

  .power[aria-pressed='true'] {
    color: ${({theme:e})=>e.colors.accent};
  }

  .right {
    display: flex;
    align-items: center;
    gap: ${U(.5)};
    min-width: 0;
  }

  .volume {
    display: flex;
    align-items: center;
    gap: ${U(.45)};
    height: ${U(2.8)};
    padding: 0 ${U(1)} 0 ${U(.8)};
    border-radius: ${U(1.4)};
    font-size: ${U(.95)};
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    background-color: rgba(0, 0, 0, 0.3);
    box-shadow: inset 0 0 0 1px ${({theme:e})=>e.bubble.header};
  }

  /* What the picture is, while it is more than plain: "Dolby Vision", "HDR10". */
  .hdr {
    display: flex;
    align-items: center;
    height: ${U(2.8)};
    padding: 0 ${U(.8)};
    border-radius: ${U(1.4)};
    font-size: ${U(.85)};
    font-weight: 700;
    letter-spacing: 0.02em;
    white-space: nowrap;
    background-color: rgba(0, 0, 0, 0.3);
    box-shadow: inset 0 0 0 1px ${({theme:e})=>e.bubble.header};
  }

  .volume .speaker {
    font-size: ${U(1.2)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .info {
    margin-top: auto;
    display: flex;
    flex-direction: column;
    gap: ${U(.3)};
    min-width: 0;
    text-shadow: 0 1px ${U(.4)} rgba(0, 0, 0, 0.5);
  }

  .info > span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* Name over state, as every other tile has them. */
  .title {
    font-size: ${U(1.05)};
    font-weight: 600;
  }

  .status {
    font-size: ${U(.95)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .album {
    font-size: ${U(.85)};
    color: ${({theme:e})=>e.text.secondary};
  }

  /* Smaller, the lines that matter least go first: the album, then the
     times. Last, so they win over the rules above. */
  @container (height < 19em) {
    .album {
      display: none;
    }
  }

  /* One row high: the head, the title and the controls, and nothing else. */
  @container (height < 14em) {
    .timeline {
      display: none;
    }

    .body {
      gap: ${U(.45)};
    }

    .info {
      gap: ${U(.15)};
    }

    .controls .main {
      width: ${U(2.8)};
      height: ${U(2.8)};
      font-size: ${U(1.35)};
    }
  }

  /* Smaller still, a row of a small cell: everything a size down. */
  @container (height < 9.5em) {
    .body {
      padding: ${U(.6)};
      gap: ${U(.3)};
    }

    .power,
    .volume,
    .hdr {
      height: ${U(2.2)};
    }

    .power {
      width: ${U(2.2)};
      font-size: ${U(1.1)};
    }

    .controls button,
    .controls .main {
      height: ${U(2.2)};
      font-size: ${U(1.1)};
    }

    .controls .main {
      width: ${U(2.2)};
    }
  }

  /* Too narrow for the volume beside the power button: the power button alone. */
  @container (width < 10em) {
    .volume {
      display: none;
    }
  }

  /* The picture's badge only where it fits beside the volume. */
  @container (width < 17em) {
    .hdr {
      display: none;
    }
  }

  @container (width < 15em) {
    .volume {
      padding: 0 ${U(.7)};
    }

    /* What the picture is, while it is more than plain: "Dolby Vision", "HDR10". */
    .hdr {
      display: flex;
      align-items: center;
      height: ${U(2.8)};
      padding: 0 ${U(.8)};
      border-radius: ${U(1.4)};
      font-size: ${U(.85)};
      font-weight: 700;
      letter-spacing: 0.02em;
      white-space: nowrap;
      background-color: rgba(0, 0, 0, 0.3);
      box-shadow: inset 0 0 0 1px ${({theme:e})=>e.bubble.header};
    }

    .volume .speaker {
      display: none;
    }
  }
`,Ny=({extra:e})=>{let t=K(e.entity),n=Y(),r=e.name||t?.attributes.friendly_name||e.entity;return(0,C.jsx)(`button`,{type:`button`,className:`power`,"aria-label":r,"data-tip":r,"aria-pressed":t?.state===`on`,disabled:!t||t.state===`unavailable`,onClick:()=>{let[t,r]=bg(e.entity);n(t,r,void 0,{entity_id:e.entity})},children:(0,C.jsx)(X,{icon:e.icon||t?.attributes.icon||cd(e.entity)})})},Py=(0,v.memo)(({tile:e})=>{let t=J(),n=z(),r=Y(),i=(0,v.useMemo)(()=>U_(e.entity,e.options),[e.entity,e.options]),a=ty(i.players),o=K(a),s=K(e.entity||void 0),c=K(i.power||void 0),l=ny(h_(o)?a:void 0,i.noArt),u=ay(i.volume,i.volumeUnit,i.modeEntity,i.formatEntity),d=sy(i.volume),f=u.on?d.output.hdr??d.input.hdr:void 0,[p,m]=(0,v.useState)(!1),[h,g]=(0,v.useState)(null),_=()=>{if(!i.power)return;let[e,t]=ud(i.power);r(e,t,void 0,{entity_id:i.power})},y=Ef(_,()=>m(!0)),b=o?.attributes??{},x=e.name||s?.attributes.friendly_name||e.entity,S=h_(o),ee=$_(o),w=b.friendly_name??x,te=b.media_title,T=b.media_artist??b.media_series_title,ne=gf(o?.state),E=S?te??ee??t(`media_nothing`):x,re=S?[T,te?ee??w:w].filter(Boolean).join(` · `):t(s?ne||`off`:`not_found`),ie=h_(c)||c?.state===`on`;return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(My,{"data-on":S,"data-press":!0,style:{"--on-color":n.colors.accent},role:`button`,tabIndex:0,"aria-label":x,onClick:e=>{s&&!Xd(e,`button`)&&y()},onKeyDown:e=>{!s||e.target!==e.currentTarget||e.key!==`Enter`&&e.key!==` `||(e.preventDefault(),m(!0))},children:[l&&l!==h&&(0,C.jsx)(`img`,{className:`art`,src:l,alt:``,onError:()=>g(l)}),l&&l!==h&&(0,C.jsx)(`div`,{className:`shade`}),(0,C.jsxs)(`div`,{className:`body`,children:[(0,C.jsxs)(`div`,{className:`top`,children:[(0,C.jsx)(`button`,{type:`button`,className:`power`,"aria-label":t(`media_power`),"data-tip":t(`media_power`),"aria-pressed":ie,disabled:!c,onClick:_,children:(0,C.jsx)(X,{icon:`mdi:power`})}),(0,C.jsxs)(`span`,{className:`right`,children:[i.extra.entity&&(0,C.jsx)(Ny,{extra:i.extra}),f&&(0,C.jsx)(`span`,{className:`hdr`,"data-tip":t(`media_hdr`),children:f}),u.volume.level!==null&&(0,C.jsxs)(`span`,{className:`volume`,"data-tip":t(`media_volume`),children:[(0,C.jsx)(X,{className:`speaker`,icon:tv(u.volume.level,u.volume.muted)}),u.on?u.volume.muted?t(`media_muted`):u.volume.text:t(`off`)]})]})]}),(0,C.jsxs)(`div`,{className:`info`,children:[(0,C.jsx)(`span`,{className:`title`,children:E}),(0,C.jsx)(`span`,{className:`status`,children:re}),S&&typeof b.media_album_name==`string`&&(0,C.jsx)(`span`,{className:`album`,children:b.media_album_name})]}),(0,C.jsx)(sv,{className:`timeline`,entityId:S?a:void 0}),(S||!i.hideControlsOff)&&(0,C.jsx)(av,{className:`controls`,entityId:a})]})]}),s&&(0,C.jsx)(jy,{open:p,onClose:()=>m(!1),config:i,activeId:a,name:x})]})}),Fy=4e3;function Iy(e,t=!0){let[n,r]=(0,v.useState)(!1);return(0,v.useEffect)(()=>{if(!n)return;let e=window.setTimeout(()=>r(!1),Fy);return()=>window.clearTimeout(e)},[n]),{armed:n,press:()=>{if(t&&!n){r(!0);return}r(!1),e()}}}var Ly=`fermax_blue`,Ry=12e4,zy={connection:`binary_sensor:connection`,wifi:`sensor:wifi_signal`,lastCall:`sensor:last_call`,lastOpening:`sensor:last_opening`,doorbell:`event:doorbell`,preview:`button:camera_preview`,videoSource:`button:video_source`,f1:`button:f1`,callGuard:`button:call_guard`,dnd:`switch:dnd`,notifications:`switch:notifications`,photoCaller:`switch:photo_caller`,ringPreview:`switch:ring_preview`};function By(e,t){let n=t[e];if(!n?.device_id||n.platform!==`fermax_blue`)return null;let r={camera:e,doors:[]};for(let e of Object.values(t)){if(e.device_id!==n.device_id||e.platform!==`fermax_blue`)continue;let t=`${e.entity_id.split(`.`)[0]}:${e.translation_key}`;if(t===`button:open_door`){r.doors.push(e.entity_id);continue}let i=Object.keys(zy).find(e=>zy[e]===t);i&&(r[i]=e.entity_id)}return r.doors.sort(),r}function Vy(e){if(!e)return null;let t=Date.parse(e);return Number.isNaN(t)?null:new Date(t)}function Hy(e,t,n){let r=Vy(e);return r!==null&&t-r.getTime()>=-5e3&&t-r.getTime()<n}function Uy(e,t){return Hy(e,t,Ry)}function Wy(e,t,n){if(!Hy(e,t,6e4))return!1;let r=Vy(e).getTime(),i=n?Date.parse(n):NaN;return!(Number.isFinite(i)&&i>r+1e3)}var Gy=[`f1`,`call_guard`,`wifi`,`connection`];function Ky(e){return Array.isArray(e)?Gy.filter(t=>e.includes(t)):[]}function qy(e){if(e?.includes(`/api/camera_proxy/`))return e.replace(`/api/camera_proxy/`,`/api/camera_proxy_stream/`)}function Jy(e){if(e===null)return`mdi:wifi-strength-off-outline`;let t=Math.max(0,Math.min(4,Math.round(e)));return t===0?`mdi:wifi-strength-outline`:`mdi:wifi-strength-${t}`}function Yy(e,t){let n=e.split(` `),r=t.split(` `),i=0;for(;i<n.length-1&&i<r.length-1&&n[i]===r[i];)i++;return n.slice(i).join(` `)}function Xy(e){let t=I(t=>JSON.stringify(e?By(e,t.entitiesRegistryDisplay):null));return(0,v.useMemo)(()=>JSON.parse(t),[t])}function Zy(e,t){let n=J(),r=K(e)?.attributes.friendly_name,i=K(t)?.attributes.friendly_name;return r?i?Yy(r,i):r:n(`intercom_open_door`)}function Qy(e){let t=J(),n=q(),r=Xy(e),i=K(e),a=K(r?.doorbell),o=K(r?.lastCall),s=K(r?.connection),c=K(r?.preview),l=Wp(5e3),u=a?.state,d=Uy(u,l),f=i?.state===`streaming`,p=Vy(o?.state??u),m=gf(i?.state),h=i?s?.state===`off`?t(`intercom_offline`):d?t(`intercom_ringing`):f?t(`intercom_live`):m?t(m):p?t(`intercom_rang`,{time:Z(p,n,l)}):t(`intercom_never`):t(`not_found`);return{entities:r,name:i?.attributes.friendly_name,state:h,ringing:d,streaming:f,live:f||Wy(c?.state,l,i?.last_changed),ring:u}}function $y(e,t){let[n,r]=(0,v.useState)(!1),[i,a]=(0,v.useState)(e.ring);return{shown:n||t&&e.ringing&&e.ring!==i,show:()=>r(!0),close:()=>{r(!1),a(e.ring)}}}var eb=H.div`
  display: flex;
  flex-direction: column;
  gap: ${U(1)};

  /* The camera as large as the popup is wide: who is at the door is the point. */
  .view {
    position: relative;
    aspect-ratio: 16 / 9;
    border-radius: ${U(1)};
    overflow: hidden;
    background: ${({theme:e})=>e.bubble.background};
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${({theme:e})=>e.text.muted};
    font-size: ${U(.95)};
  }

  .view img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .view .live {
    position: absolute;
    top: ${U(.8)};
    left: ${U(.8)};
    padding: ${U(.15)} ${U(.6)};
    border-radius: ${U(.6)};
    background: ${({theme:e})=>e.colors.alert};
    color: #fff;
    font-size: ${U(.8)};
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }

  /* The one button over the picture, in its top right corner: the next camera
     while it streams, waking it again once it has gone back to sleep. */
  .view .corner {
    position: absolute;
    top: ${U(.8)};
    right: ${U(.8)};
    width: ${U(3.6)};
    height: ${U(3.6)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${U(1.7)};
    color: #fff;
    background-color: rgba(0, 0, 0, 0.45);
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.18);
    ${({theme:e})=>vf(`rgba(0, 0, 0, 0.6)`,e.bubble.pressed)}
  }

  .view .waking {
    position: absolute;
    top: ${U(.8)};
    right: ${U(.8)};
    width: ${U(3.6)};
    height: ${U(3.6)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${U(1.7)};
    color: #fff;
    background-color: rgba(0, 0, 0, 0.45);
  }

  .view .waking svg {
    animation: intercom-spin 1.2s linear infinite;
  }

  @keyframes intercom-spin {
    to {
      transform: rotate(360deg);
    }
  }

  section {
    display: flex;
    flex-direction: column;
    gap: ${U(.6)};
  }

  .doors {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(${U(15)}, 1fr));
    gap: ${U(.6)};
  }

  .buttons {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${U(15)}, 1fr));
    gap: ${U(.6)};
  }
`;function tb(e){let t=Y();return()=>{e&&t(`button`,`press`,void 0,{entity_id:e})}}var nb=({entityId:e,camera:t})=>{let n=J(),r=z(),i=K(e),a=Zy(e,t),{armed:o,press:s}=Iy(tb(e)),c=i?.state===`unavailable`;return(0,C.jsx)($,{name:a,state:o?n(`system_button_confirm`):c?n(`unavailable`):void 0,icon:o?`mdi:door-open`:`mdi:door-closed-lock`,iconColor:o?r.colors.warm:void 0,lit:o,onClick:i&&!c?s:void 0})},rb=({entityId:e,label:t,icon:n,confirm:r=!1,state:i})=>{let a=J(),o=z(),s=K(e),{armed:c,press:l}=Iy(tb(e),r),u=s?.state===`unavailable`;return(0,C.jsx)($,{name:a(t),state:c?a(`system_button_confirm`):u?a(`unavailable`):i,icon:n,iconColor:c?o.colors.warm:void 0,lit:c,onClick:s&&!u?l:void 0})},ib=({entityId:e})=>{let t=J(),n=z(),r=K(e),i=Y(),a=r?.state===`on`,o=gf(r?.state);return(0,C.jsx)($,{name:t(`intercom_dnd`),state:t(o||(a?`on`:`off`)),icon:a?`mdi:bell-off`:`mdi:bell`,iconColor:a?n.colors.accent:void 0,active:a,lit:a,onClick:r&&!o?()=>void i(`switch`,`toggle`,void 0,{entity_id:e}):void 0})},ab=({entities:e})=>{let t=J(),n=K(e.camera),r=K(e.preview),i=sd(),a=Wp(2e3),o=tb(e.preview),s=tb(e.videoSource),c=qy(n?.attributes.entity_picture),l=c&&i?i(c):c,u=n?.state===`streaming`,d=!u&&Wy(r?.state,a,n?.last_changed),f=!!e.preview&&r?.state!==`unavailable`,p=(0,v.useRef)(!1);return(0,v.useEffect)(()=>{p.current||!f||u||d||(p.current=!0,o())},[f,u,d,o]),(0,C.jsxs)(`div`,{className:`view`,children:[l?(0,C.jsx)(`img`,{src:l,alt:``}):t(`intercom_no_picture`),u&&(0,C.jsx)(`span`,{className:`live`,children:t(`intercom_live`)}),u&&e.videoSource&&(0,C.jsx)(`button`,{type:`button`,className:`corner`,"aria-label":t(`intercom_next_camera`),"data-tip":t(`intercom_next_camera`),onClick:s,children:(0,C.jsx)(X,{icon:`mdi:camera-switch`})}),d&&(0,C.jsx)(`span`,{className:`waking`,role:`status`,"aria-label":t(`intercom_waking`),"data-tip":t(`intercom_waking`),children:(0,C.jsx)(X,{icon:`mdi:loading`})}),!u&&!d&&f&&(0,C.jsx)(`button`,{type:`button`,className:`corner`,"aria-label":t(`intercom_live_view`),"data-tip":t(`intercom_live_view`),onClick:o,children:(0,C.jsx)(X,{icon:`mdi:cctv`})})]})},ob=e=>{let t=K(e),n=q(),r=Wp(3e4),i=Vy(t?.state);return i?Z(i,n,r):null},sb=({entities:e,hide:t})=>{let n=J(),r=K(e.wifi),i=K(e.connection),a=rf(r?.state),o=[e.wifi&&!t.includes(`wifi`)&&{icon:Jy(a),label:n(`intercom_wifi`),value:a===null?`–`:`${a} / 4`},e.connection&&!t.includes(`connection`)&&{icon:i?.state===`off`?`mdi:lan-disconnect`:`mdi:lan-connect`,label:n(`intercom_connection`),value:i?.state===`off`?n(`intercom_offline`):n(`intercom_online`)}].filter(Boolean);return o.length===0?null:(0,C.jsx)(Bm,{children:o.map(e=>(0,C.jsxs)(`div`,{children:[(0,C.jsx)(X,{className:`icon`,icon:e.icon}),(0,C.jsx)(`span`,{className:`label`,children:e.label}),(0,C.jsx)(`span`,{className:`value`,children:e.value})]},e.label))})},cb=({state:e,lastOpening:t})=>{let n=J(),r=ob(t);return(0,C.jsx)(C.Fragment,{children:[e,r&&n(`intercom_opened`,{time:r})].filter(Boolean).join(` · `)})},lb=({open:e,onClose:t,entities:n,name:r,subtitle:i,ringing:a,hide:o=[]})=>{let s=J(),c=z(),l=n.f1&&!o.includes(`f1`),u=n.callGuard&&!o.includes(`call_guard`),d=!!(n.dnd||l||u);return(0,C.jsx)(ap,{open:e,onClose:t,title:r,subtitle:(0,C.jsx)(cb,{state:i,lastOpening:n.lastOpening}),icon:`mdi:doorbell-video`,iconColor:a?c.colors.warm:void 0,glow:a?c.colors.warm:void 0,width:72,children:(0,C.jsxs)(eb,{children:[(0,C.jsx)(ab,{entities:n}),n.doors.length>0&&(0,C.jsx)(`div`,{className:`doors`,"aria-label":s(`intercom_doors`),children:n.doors.map(e=>(0,C.jsx)(nb,{entityId:e,camera:n.camera},e))}),d&&(0,C.jsxs)(`div`,{className:`buttons`,children:[n.dnd&&(0,C.jsx)(ib,{entityId:n.dnd}),l&&(0,C.jsx)(rb,{entityId:n.f1,label:`intercom_f1`,icon:`mdi:gesture-tap-button`}),u&&(0,C.jsx)(rb,{entityId:n.callGuard,label:`intercom_call_guard`,icon:`mdi:shield-account`,confirm:!0})]}),(0,C.jsx)(sb,{entities:n,hide:o})]})})},ub=H(wf)`
  /* Asked how big it came out, in units (one to the em): see the end. */
  container-type: size;
  font-size: ${U(1)};
  cursor: pointer;
  ${({theme:e})=>yf(e.bubble.hover)}

  &:focus-visible {
    outline: 2px solid ${({theme:e})=>e.colors.accent};
  }

  /* The last visitor, or the camera live, behind it all, darkened toward the text, as a media tile's art. */
  .picture {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.9;
    pointer-events: none;
  }

  .shade {
    position: absolute;
    inset: 0;
    background: linear-gradient(to bottom, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0.1) 40%, rgba(0, 0, 0, 0.1) 60%, rgba(0, 0, 0, 0.7) 100%);
    pointer-events: none;
  }

  .body {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: ${U(.6)};
    height: 100%;
    padding: ${U(.8)};
    box-sizing: border-box;
  }

  .head {
    display: flex;
    align-items: center;
    gap: ${U(.8)};
    min-width: 0;
    text-shadow: 0 1px ${U(.4)} rgba(0, 0, 0, 0.5);
  }

  .icon {
    flex: none;
    width: ${U(2.8)};
    height: ${U(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${U(1.4)};
    background: ${({theme:e})=>e.bubble.icon};
    color: ${({theme:e})=>e.text.secondary};
    transition:
      background 0.3s ease,
      color 0.3s ease;
  }

  &[data-on='true'] .icon {
    background: color-mix(in srgb, var(--on-color) 22%, transparent);
    color: var(--on-color);
  }

  .text {
    display: flex;
    flex-direction: column;
    gap: ${U(.3)};
    min-width: 0;
  }

  .name {
    font-size: ${U(1.05)};
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .state {
    font-size: ${U(.95)};
    color: ${({theme:e})=>e.text.secondary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* The doors at the foot, as a cover tile's buttons. */
  .doors {
    margin-top: auto;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(0, 1fr));
    gap: ${U(.5)};
  }

  .doors button {
    height: ${U(2.8)};
    min-width: 0;
    padding: 0 ${U(.8)};
    border-radius: ${U(1.4)};
    display: flex;
    align-items: center;
    justify-content: center;
    gap: ${U(.4)};
    font-size: ${U(.95)};
    font-weight: 600;
    background-color: rgba(0, 0, 0, 0.3);
    box-shadow: inset 0 0 0 1px ${({theme:e})=>e.bubble.header};
    ${({theme:e})=>vf(e.bubble.hover,e.bubble.pressed)}
  }

  .doors button .door-icon {
    flex: none;
    font-size: ${U(1.35)};
  }

  .doors button span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .doors button[data-armed='true'] {
    color: ${({theme:e})=>e.colors.warm};
    background-color: color-mix(in srgb, ${({theme:e})=>e.colors.warm} 16%, transparent);
  }

  /* Small: the doors by their icon alone, a size down. Last, so they win. */
  @container (width < 12em) {
    .doors button span {
      display: none;
    }
  }

  @container (height < 9.5em) {
    .body {
      padding: ${U(.6)};
      gap: ${U(.3)};
    }

    .doors button {
      height: ${U(2.2)};
    }
  }
`,db=({entityId:e,camera:t})=>{let n=J(),r=Y(),i=K(e),a=Zy(e,t),{armed:o,press:s}=Iy(()=>void r(`button`,`press`,void 0,{entity_id:e}));return(0,C.jsxs)(`button`,{type:`button`,"data-armed":o,"aria-label":a,"data-tip":o?n(`system_button_confirm`):a,disabled:!i||i.state===`unavailable`,onClick:s,children:[(0,C.jsx)(X,{className:`door-icon`,icon:o?`mdi:door-open`:`mdi:door-closed-lock`}),(0,C.jsx)(`span`,{children:o?n(`intercom_tap_again`):a})]})};function fb(e,t){let n=K(e),r=sd(),i=n?.attributes.entity_picture;if(!i||!n)return;let a=t&&qy(i)||`${i}${i.includes(`?`)?`&`:`?`}t=${encodeURIComponent(n.last_updated)}`;return a.startsWith(`/`)&&r?r(a):a}var pb=(0,v.memo)(({tile:e})=>{let t=z(),n=Qy(e.entity||void 0),{entities:r,ringing:i,state:a}=n,o=fb(e.options.hide_picture===!0?void 0:e.entity||void 0,n.live),[s,c]=(0,v.useState)(null),l=$y(n,e.options.open_on_ring!==!1),u=e.name||n.name||e.entity,d=i||n.streaming;return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(ub,{"data-on":d,"data-press":!0,style:{"--on-color":i?t.colors.warm:t.colors.alert},role:`button`,tabIndex:0,"aria-label":u,onClick:e=>{r&&!Xd(e,`button`)&&l.show()},onKeyDown:e=>{!r||e.target!==e.currentTarget||e.key!==`Enter`&&e.key!==` `||(e.preventDefault(),l.show())},children:[o&&o!==s&&(0,C.jsx)(`img`,{className:`picture`,src:o,alt:``,onError:()=>c(o)}),o&&o!==s&&(0,C.jsx)(`div`,{className:`shade`}),(0,C.jsxs)(`div`,{className:`body`,children:[(0,C.jsxs)(`div`,{className:`head`,children:[(0,C.jsx)(`span`,{className:`icon`,children:(0,C.jsx)(X,{icon:e.icon||(i?`mdi:bell-ring`:`mdi:doorbell-video`)})}),(0,C.jsxs)(`span`,{className:`text`,children:[(0,C.jsx)(`span`,{className:`name`,children:u}),(0,C.jsx)(`span`,{className:`state`,children:a})]})]}),r&&r.doors.length>0&&(0,C.jsx)(`div`,{className:`doors`,children:r.doors.map(e=>(0,C.jsx)(db,{entityId:e,camera:r.camera},e))})]})]}),r&&(0,C.jsx)(lb,{open:l.shown,onClose:l.close,entities:r,name:u,subtitle:a,ringing:i,hide:Ky(e.options.hide)})]})}),mb=H.svg`
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;

  .aa-body {
    fill: rgba(255, 255, 255, 0.1);
    stroke: rgba(255, 255, 255, 0.28);
    stroke-width: 1;
  }

  .aa-panel {
    fill: rgba(255, 255, 255, 0.07);
  }

  .aa-line {
    fill: none;
    stroke: rgba(255, 255, 255, 0.22);
    stroke-width: 0.8;
  }

  .aa-handle {
    fill: rgba(255, 255, 255, 0.32);
  }

  .aa-screen {
    fill: rgba(0, 0, 0, 0.55);
  }

  .aa-readout {
    font: 700 6px/1 var(--ha-font-family-body, Roboto, sans-serif);
    font-variant-numeric: tabular-nums;
    fill: var(--appliance-color);
  }

  .aa-dark {
    fill: rgba(0, 0, 0, 0.45);
  }

  .aa-glass {
    fill: rgba(10, 16, 24, 0.7);
    stroke: rgba(255, 255, 255, 0.18);
    stroke-width: 0.8;
  }

  .aa-track {
    fill: none;
    stroke: rgba(255, 255, 255, 0.12);
  }

  .aa-progress {
    fill: none;
    stroke: var(--appliance-color);
    stroke-linecap: round;
    transition: stroke-dashoffset 1s ease;
  }

  .aa-led {
    fill: var(--appliance-color);
  }

  .aa-light {
    fill: var(--appliance-color);
    opacity: 0.45;
    animation: appliance-pulse 3s ease-in-out infinite;
  }

  .aa-water {
    fill: rgba(74, 168, 224, 0.55);
  }

  .aa-warmth {
    fill: url(#appliance-warmth);
  }

  .aa-cloth {
    opacity: 0.85;
  }

  .aa-spin {
    transform-box: view-box;
    animation: appliance-spin 2.4s linear infinite;
  }

  .aa-slosh {
    animation: appliance-slosh 2.4s ease-in-out infinite alternate;
  }

  .aa-drop {
    fill: rgba(74, 168, 224, 0.8);
    animation: appliance-drop 1.6s linear infinite;
  }

  @keyframes appliance-spin {
    to {
      transform: rotate(360deg);
    }
  }

  @keyframes appliance-slosh {
    from {
      transform: translateX(-4px);
    }
    to {
      transform: translateX(4px);
    }
  }

  @keyframes appliance-pulse {
    50% {
      opacity: 0.2;
    }
  }

  @keyframes appliance-drop {
    from {
      transform: translateY(0);
      opacity: 0;
    }
    20% {
      opacity: 1;
    }
    to {
      transform: translateY(10px);
      opacity: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .aa-spin,
    .aa-slosh,
    .aa-light,
    .aa-drop {
      animation: none;
    }
  }
`,hb=()=>(0,C.jsxs)(`g`,{children:[(0,C.jsx)(`rect`,{className:`aa-dark`,x:`17`,y:`24`,width:`66`,height:`68`,rx:`2`}),(0,C.jsx)(`path`,{className:`aa-line`,d:`M20 46 H80 M20 80 H80`}),[24,34,44,54,64].map(e=>(0,C.jsx)(`path`,{className:`aa-handle`,d:`M${e} 46 v-7 h6 v7 z`,opacity:`0.55`},e)),[22,30,38,46,54,62,70].map(e=>(0,C.jsx)(`ellipse`,{className:`aa-handle`,cx:e+3,cy:`72`,rx:`2.6`,ry:`8`,opacity:`0.6`},e))]}),gb=({status:e,doorOpen:t,progress:n,readout:r})=>{let i=e===`running`;return(0,C.jsxs)(C.Fragment,{children:[i&&!t&&(0,C.jsx)(`ellipse`,{className:`aa-light`,cx:`50`,cy:`103`,rx:`9`,ry:`1.8`}),(0,C.jsx)(`rect`,{className:`aa-body`,x:`14`,y:`8`,width:`72`,height:`86`,rx:`4`}),t?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(hb,{}),(0,C.jsx)(`path`,{className:`aa-body`,d:`M10 94 H90 L96 106 H4 Z`}),(0,C.jsx)(`rect`,{className:`aa-panel`,x:`14`,y:`8`,width:`72`,height:`14`,rx:`4`})]}):(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`rect`,{className:`aa-panel`,x:`14`,y:`8`,width:`72`,height:`15`,rx:`4`}),(0,C.jsx)(`rect`,{className:`aa-screen`,x:`38`,y:`11`,width:`24`,height:`9`,rx:`1.6`}),(0,C.jsx)(`text`,{className:`aa-readout`,x:`50`,y:`17.6`,textAnchor:`middle`,children:r}),(0,C.jsx)(`circle`,{className:`aa-led`,cx:`75`,cy:`15.5`,r:`1.7`,opacity:e===`off`?.25:1}),(0,C.jsx)(`rect`,{className:`aa-handle`,x:`28`,y:`27`,width:`44`,height:`3.2`,rx:`1.6`}),(0,C.jsx)(`path`,{className:`aa-line`,d:`M20 88 H80`}),n!==null&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`path`,{className:`aa-track`,d:`M18 23.5 H82`,strokeWidth:`1.4`}),(0,C.jsx)(`path`,{className:`aa-progress`,d:`M18 23.5 H82`,strokeWidth:`1.4`,pathLength:100,strokeDasharray:`100 100`,strokeDashoffset:100-n})]}),i&&(0,C.jsx)(`g`,{children:[38,50,62].map((e,t)=>(0,C.jsx)(`circle`,{className:`aa-drop`,cx:e,cy:`52`,r:`1.3`,style:{animationDelay:`${t*.5}s`}},e))})]}),(0,C.jsx)(`rect`,{className:`aa-handle`,x:`18`,y:`94`,width:`6`,height:`3`,rx:`1`,opacity:`0.4`}),(0,C.jsx)(`rect`,{className:`aa-handle`,x:`76`,y:`94`,width:`6`,height:`3`,rx:`1`,opacity:`0.4`})]})},_b=({spinning:e,color:t})=>(0,C.jsxs)(`g`,{className:e?`aa-spin`:void 0,style:{transformOrigin:`50px 60px`},children:[(0,C.jsx)(`path`,{className:`aa-cloth`,fill:t,d:`M38 66 q6 -8 14 -2 q4 4 -2 8 q-8 4 -12 -6 z`,opacity:`0.55`}),(0,C.jsx)(`path`,{className:`aa-cloth`,fill:`rgba(255,255,255,0.55)`,d:`M54 50 q8 -2 9 6 q0 5 -6 4 q-6 -2 -3 -10 z`}),(0,C.jsx)(`path`,{className:`aa-cloth`,fill:`rgba(255,180,120,0.55)`,d:`M42 52 q3 -6 9 -3 q2 4 -4 6 z`})]}),vb=({kind:e,status:t,doorOpen:n,progress:r,readout:i,color:a})=>{let o=t===`running`,s=2*Math.PI*23;return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`rect`,{className:`aa-body`,x:`12`,y:`6`,width:`76`,height:`90`,rx:`6`}),(0,C.jsx)(`rect`,{className:`aa-panel`,x:`12`,y:`6`,width:`76`,height:`16`,rx:`6`}),(0,C.jsx)(`circle`,{className:`aa-line`,cx:`25`,cy:`14`,r:`4.6`}),(0,C.jsx)(`path`,{className:`aa-line`,d:`M25 10.4 V13`}),(0,C.jsx)(`rect`,{className:`aa-screen`,x:`50`,y:`9.5`,width:`26`,height:`9`,rx:`1.6`}),(0,C.jsx)(`text`,{className:`aa-readout`,x:`63`,y:`16.1`,textAnchor:`middle`,children:i}),(0,C.jsx)(`circle`,{className:`aa-led`,cx:`82`,cy:`14`,r:`1.5`,opacity:t===`off`?.25:1}),n?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`circle`,{className:`aa-dark`,cx:`50`,cy:`60`,r:`19`}),(0,C.jsx)(`circle`,{className:`aa-line`,cx:`50`,cy:`60`,r:`12`}),(0,C.jsx)(`ellipse`,{className:`aa-body`,cx:`18`,cy:`60`,rx:`7`,ry:`24`}),(0,C.jsx)(`ellipse`,{className:`aa-glass`,cx:`19`,cy:`60`,rx:`4`,ry:`17`})]}):(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`circle`,{className:`aa-track`,cx:`50`,cy:`60`,r:`23`,strokeWidth:`2.2`}),r!==null&&(0,C.jsx)(`circle`,{className:`aa-progress`,cx:`50`,cy:`60`,r:`23`,strokeWidth:`2.2`,strokeDasharray:`${s} ${s}`,strokeDashoffset:s*(1-r/100),transform:`rotate(-90 50 60)`}),(0,C.jsx)(`circle`,{className:`aa-glass`,cx:`50`,cy:`60`,r:`18`}),(0,C.jsxs)(`g`,{clipPath:`url(#appliance-drum)`,children:[o&&e===`washer`&&(0,C.jsx)(`g`,{className:`aa-slosh`,children:(0,C.jsx)(`path`,{className:`aa-water`,d:`M26 64 q6 -3 12 0 t12 0 t12 0 t12 0 V84 H26 Z`})}),o&&e===`dryer`&&(0,C.jsx)(`circle`,{className:`aa-warmth`,cx:`50`,cy:`60`,r:`18`}),(o||t===`paused`||t===`finished`)&&(0,C.jsx)(_b,{spinning:o,color:a}),!o&&t!==`paused`&&t!==`finished`&&(0,C.jsx)(`g`,{opacity:`0.35`,children:[0,60,120,180,240,300].map(e=>(0,C.jsx)(`circle`,{className:`aa-handle`,cx:50+9*Math.cos(e*Math.PI/180),cy:60+9*Math.sin(e*Math.PI/180),r:`1`},e))})]}),(0,C.jsx)(`path`,{d:`M38 50 q4 -6 11 -7`,stroke:`rgba(255,255,255,0.35)`,strokeWidth:`1.2`,fill:`none`,strokeLinecap:`round`})]}),(0,C.jsx)(`rect`,{className:`aa-handle`,x:`18`,y:`96`,width:`7`,height:`3`,rx:`1`,opacity:`0.4`}),(0,C.jsx)(`rect`,{className:`aa-handle`,x:`75`,y:`96`,width:`7`,height:`3`,rx:`1`,opacity:`0.4`})]})},yb=(0,v.memo)(e=>(0,C.jsxs)(mb,{viewBox:`0 0 100 108`,role:`img`,"aria-label":e.label,style:{"--appliance-color":e.color},preserveAspectRatio:`xMidYMid meet`,children:[(0,C.jsxs)(`defs`,{children:[(0,C.jsx)(`clipPath`,{id:`appliance-drum`,children:(0,C.jsx)(`circle`,{cx:`50`,cy:`60`,r:`18`})}),(0,C.jsxs)(`radialGradient`,{id:`appliance-warmth`,children:[(0,C.jsx)(`stop`,{offset:`0%`,stopColor:`rgba(255,170,80,0.65)`}),(0,C.jsx)(`stop`,{offset:`100%`,stopColor:`rgba(255,120,40,0.1)`})]})]}),e.kind===`dishwasher`?(0,C.jsx)(gb,{...e}):(0,C.jsx)(vb,{...e})]})),bb=`homeconnect_ws`,xb={operation:[`sensor:sensor_operation_state`],power:[`switch:switch_power_state`],powerState:[`sensor:sensor_power_state`],door:[`binary_sensor:binary_sensor_door_state`],doorState:[`sensor:sensor_door_state`],progress:[`sensor:sensor_program_progress`],remaining:[`sensor:sensor_remaining_program_time`],estimated:[`sensor:sensor_estimated_remaining_program_time`],startIn:[`sensor:sensor_start_in`],finishIn:[`sensor:sensor_finish_in`],activeProgram:[`sensor:sensor_active_program`],program:[`select:select_program`],phase:[`sensor:sensor_program_phase`,`sensor:sensor_laundry_process_phase`],salt:[`sensor:sensor_salt`],rinseAid:[`sensor:sensor_rinse_aid`],idos1:[`sensor:sensor_laundry_status_idos1_fill_level`],idos2:[`sensor:sensor_laundry_status_idos2_fill_level`],spin:[`select:select_laundry_spin_speed`,`sensor:sensor_laundry_spin_speed`],temperature:[`select:select_laundry_option_temperature`],dryingTarget:[`select:select_laundry_drying_target`],start:[`button:button_start_program`],pause:[`button:button_pause_program`],resume:[`button:button_resume_program`],abort:[`button:button_abort_program`],remoteStart:[`binary_sensor:binary_remote_start_allowed`],connection:[`binary_sensor:connection`],energy:[`sensor:sensor_energy_forecast`],water:[`sensor:sensor_water_forecast`],starts:[`sensor:sensor_count_started`],reload:[`sensor:sensor_laundry_reload`],load:[`sensor:sensor_laundry_load_recommendation`]},Sb=new Set([`connection`,`binary_remote_start_allowed`,`binary_sensor_program_finished`,`binary_sensor_door_state`]);function Cb(e,t){let n=t[e];if(!n?.device_id||n.platform!==`homeconnect_ws`)return null;let r={options:[],warnings:[]},i=Object.keys(xb);for(let e of Object.values(t)){if(e.device_id!==n.device_id||e.platform!==`homeconnect_ws`||e.hidden)continue;let a=e.entity_id.split(`.`)[0],o=`${a}:${e.translation_key}`,s=i.find(e=>xb[e].includes(o));if(s){let n=e=>e?xb[s].indexOf(`${e.split(`.`)[0]}:${t[e]?.translation_key}`):1/0;(!r[s]||n(e.entity_id)<n(r[s]))&&(r[s]=e.entity_id);continue}a===`switch`&&!e.entity_category?r.options.push(e.entity_id):a===`binary_sensor`&&e.entity_category===`diagnostic`&&!Sb.has(e.translation_key??``)&&r.warnings.push(e.entity_id)}return r.options.sort(),r.warnings.sort(),r}function wb(e,t){let n=Array.isArray(e)?e.join(` `):``;return/dishwasher/.test(n)?`dishwasher`:/laundrycare_dryer|_dryer_/.test(n)?`dryer`:/laundrycare_washer|washerdryer|_washer_/.test(n)?`washer`:t}function Tb(e,t){switch(e){case`run`:return`running`;case`pause`:return`paused`;case`delayedstart`:return`delayed`;case`finished`:return`finished`;case`actionrequired`:return`attention`;case`error`:return`error`;case`aborting`:return`aborting`;case`ready`:return t===!1?`off`:`ready`;case`inactive`:return`off`;default:return t===!1?`off`:`unknown`}}var Eb=e=>e===`running`||e===`paused`||e===`aborting`;function Db(e,t){let n=Number(e);return!e||!Number.isFinite(n)||n<0?null:t===`s`?n/60:t===`min`?n:t===`d`?n*1440:n*60}function Ob(e){let t=Math.max(0,Math.round(e));return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`}function kb(e){let t=Number(e);return e&&Number.isFinite(t)?Math.max(0,Math.min(100,t)):null}var Ab=e=>e===`empty`||e===`nearly_empty`||e===`poor`,jb={eco50:{en:`Eco 50°`,de:`Eco 50°`},auto2:{en:`Auto 45–65°`,de:`Auto 45–65°`},auto1:{en:`Auto 35–45°`,de:`Auto 35–45°`},auto3:{en:`Auto 65–75°`,de:`Auto 65–75°`},intensiv70:{en:`Intensive 70°`,de:`Intensiv 70°`},quick45:{en:`Quick 45°`,de:`Schnell 45°`},quick65:{en:`Quick 65°`,de:`Schnell 65°`},glas40:{en:`Glass 40°`,de:`Glas 40°`},nightwash:{en:`Silent`,de:`Leise`},machinecare:{en:`Machine care`,de:`Maschinenpflege`},prerinse:{en:`Pre-rinse`,de:`Vorspülen`},favorite:{en:`Favourite`,de:`Favorit`},cotton:{en:`Cotton`,de:`Baumwolle`},mix:{en:`Mix`,de:`Mix`},easycare:{en:`Easy care`,de:`Pflegeleicht`},synthetic:{en:`Synthetics`,de:`Pflegeleicht`},delicatessilk:{en:`Delicates / silk`,de:`Fein / Seide`},delicatessilkmp:{en:`Delicates / silk`,de:`Fein / Seide`},delicates:{en:`Delicates`,de:`Fein`},wool:{en:`Wool`,de:`Wolle`},woolfinish:{en:`Wool finish`,de:`Wolle finish`},sensitive:{en:`Sensitive`,de:`Sensitive`},shirtsblouses:{en:`Shirts`,de:`Hemden`},shirtblouses:{en:`Shirts`,de:`Hemden`},sportfitness:{en:`Sportswear`,de:`Sport / Fitness`},sportswear:{en:`Sportswear`,de:`Sportbekleidung`},outdoor:{en:`Outdoor`,de:`Outdoor`},darkwash:{en:`Dark wash`,de:`Dunkle Wäsche`},down:{en:`Duvets`,de:`Daunen`},downfeathers:{en:`Down`,de:`Daunen`},drumclean:{en:`Drum clean`,de:`Trommelreinigung`},drumclean70:{en:`Drum clean`,de:`Trommelreinigung`},rinse:{en:`Rinse`,de:`Spülen`},spindrain:{en:`Spin / drain`,de:`Schleudern / Abpumpen`},steaming:{en:`Steam`,de:`Dampf`},eco4060:{en:`Eco 40–60`,de:`Eco 40–60`},auto30:{en:`Auto 30°`,de:`Auto 30°`},auto40:{en:`Auto 40°`,de:`Auto 40°`},super1530:{en:`Super 15/30`,de:`Super 15/30`},super40:{en:`Super 40`,de:`Super 40`},bedlinens:{en:`Bed linen`,de:`Bettwäsche`},towels:{en:`Towels`,de:`Handtücher`},cottoneco:{en:`Eco cotton`,de:`Eco Baumwolle`},ecocottoneu23:{en:`Eco cotton`,de:`Eco Baumwolle`},hygiene:{en:`Hygiene`,de:`Hygiene`},timecold:{en:`Time cold`,de:`Zeit kalt`},timewarm:{en:`Time warm`,de:`Zeit warm`},quickcare:{en:`Quick care`,de:`Schnellpflege`},depthcare:{en:`Deep care`,de:`Tiefenpflege`},connecteddry:{en:`Connected dry`,de:`Connected Trocknen`}},Mb={prerinse:{en:`Pre-rinse`,de:`Vorspülen`},mainwash:{en:`Washing`,de:`Reinigen`},finalrinse:{en:`Final rinse`,de:`Klarspülen`},drying:{en:`Drying`,de:`Trocknen`},prewash:{en:`Pre-wash`,de:`Vorwäsche`},washing:{en:`Washing`,de:`Waschen`},heating:{en:`Heating`,de:`Aufheizen`},rinsing:{en:`Rinsing`,de:`Spülen`},rinsingaquasensor:{en:`Rinsing`,de:`Spülen`},rinsingsoftener:{en:`Softener rinse`,de:`Weichspülen`},rinsingfoam:{en:`Rinsing foam`,de:`Schaum ausspülen`},rinseonly:{en:`Rinsing`,de:`Spülen`},holdafterrinse:{en:`Rinse hold`,de:`Spülstopp`},pumping:{en:`Draining`,de:`Abpumpen`},spinning:{en:`Spinning`,de:`Schleudern`},spinningfinal:{en:`Final spin`,de:`Endschleudern`},intermediatespin:{en:`Spinning`,de:`Zwischenschleudern`},soaking:{en:`Soaking`,de:`Einweichen`},fillingdetergent:{en:`Dosing`,de:`Dosieren`},detectingload:{en:`Weighing`,de:`Beladung erkennen`},detectingtextile:{en:`Sensing fabric`,de:`Textil erkennen`},detectingsoil:{en:`Sensing soil`,de:`Verschmutzung erkennen`},cooldown:{en:`Cooling down`,de:`Abkühlen`},coolingdown:{en:`Cooling down`,de:`Abkühlen`},additionalcoolingdown:{en:`Cooling down`,de:`Abkühlen`},guardingwrinkle:{en:`Anti-crease`,de:`Knitterschutz`},lessironing:{en:`Less ironing`,de:`Weniger Bügeln`},fluffing:{en:`Fluffing`,de:`Auflockern`},steaming:{en:`Steaming`,de:`Dampf`},steamingactive:{en:`Steaming`,de:`Dampf`},hygiene:{en:`Hygiene`,de:`Hygiene`},irondryreached:{en:`Iron dry`,de:`Bügeltrocken`},cupboarddryreached:{en:`Cupboard dry`,de:`Schranktrocken`},cupboarddryplusreached:{en:`Cupboard dry plus`,de:`Schranktrocken plus`},extradryreached:{en:`Extra dry`,de:`Extratrocken`},gentlydryreached:{en:`Gently dry`,de:`Sanft trocken`},slightlydampreached:{en:`Slightly damp`,de:`Leicht feucht`},reload:{en:`Add laundry`,de:`Nachlegen`}},Nb={irondry:{en:`Iron dry`,de:`Bügeltrocken`},gentledry:{en:`Gently dry`,de:`Sanft trocken`},cupboarddry:{en:`Cupboard dry`,de:`Schranktrocken`},cupboarddryplus:{en:`Cupboard dry plus`,de:`Schranktrocken plus`},extradry:{en:`Extra dry`,de:`Extratrocken`},cold:{en:`Cold`,de:`Kalt`},off:{en:`Off`,de:`Aus`},auto:{en:`Auto`,de:`Auto`},max:{en:`Max`,de:`Max`},rinsehold:{en:`Rinse hold`,de:`Spülstopp`}},Pb=e=>e.toLowerCase().startsWith(`de`)?`de`:`en`,Fb=e=>{let t=e.replace(/_/g,` `).trim();return t.charAt(0).toUpperCase()+t.slice(1)};function Ib(e,t){if(!e||[`unknown`,`unavailable`,`none`,``].includes(e))return;let n=Pb(t);if(/^favorite/.test(e)){let t=Number(/(\d+)$/.exec(e)?.[1]??1);return t>1?`${jb.favorite[n]} ${t}`:jb.favorite[n]}let r=e.replace(/^.*?_program_/,``),i=r.split(`_`);for(let e of[...i].reverse())if(jb[e])return jb[e][n];return Fb(i[i.length-1]??r)}function Lb(e,t){if(e&&![`unknown`,`unavailable`,`none`,`nophase`,`anyphase`,`vacant`].includes(e))return Mb[e]?.[Pb(t)]??Fb(e)}function Rb(e,t){if(!e||[`unknown`,`unavailable`].includes(e))return;let n=/^rpm(\d+)$/.exec(e);if(n)return`${n[1]} ${Pb(t)===`de`?`U/min`:`rpm`}`;let r=/^gc(\d+)$/.exec(e);if(r)return`${r[1]} °C`;let i=/^min(\d+)$/.exec(e);if(i)return`${i[1]} min`;let a=/^ul(.+)$/.exec(e);return a?Fb(a[1]):Nb[e]?.[Pb(t)]??Fb(e)}var zb=`better_mobile_dashboard`,Bb=[`dishwasher`,`washer`,`dryer`],Vb=[`prewash`,`wash`,`rinse`,`drying`],Hb=e=>typeof e==`number`&&Number.isFinite(e)?e:null,Ub=e=>{let t=typeof e==`string`?Date.parse(e):NaN;return Number.isFinite(t)?new Date(t):null};function Wb(e){return typeof e?.appliance_id==`string`&&typeof e?.power_entity==`string`}function Gb(e,t){let n=e===`running`,r=Bb.includes(t.kind)?t.kind:`dishwasher`,i=n?Hb(t.program_number):null,a=t.last_run,o=Ub(a?.end),s=n&&Vb.includes(t.phase)?t.phase:null;return{kind:r,status:n?`running`:e===`finished`?`finished`:e===`unavailable`?`unknown`:`off`,program:n&&typeof t.program==`string`&&t.program?t.program:null,phase:s,progress:n?Hb(t.progress):e===`finished`?100:null,remaining:n?Hb(t.remaining):null,at:n?Ub(t.finish):null,info:{applianceId:String(t.appliance_id),powerEntity:String(t.power_entity),learning:n&&i===null,confidence:Hb(t.confidence)??0,elapsed:n?Hb(t.elapsed):null,energy:n?Hb(t.energy):null,learnedRuns:Hb(t.learned_runs)??0,learnedPrograms:Hb(t.learned_programs)??0,programNumber:i,lastRun:a&&o?{end:o,minutes:Hb(a.minutes)??0,energy:Hb(a.energy)??0,program:typeof a.program==`string`&&a.program?a.program:null,programNumber:Hb(a.program_number)}:null}}}var Kb=(e,t)=>t>0?Math.sqrt(Math.max(0,e)/t):0,qb=H.div`
  display: flex;
  flex-direction: column;
  gap: ${U(1.1)};

  .note {
    display: flex;
    gap: ${U(.7)};
    align-items: flex-start;
    font-size: ${U(.95)};
    line-height: 1.4;
    color: ${({theme:e})=>e.text.secondary};
  }

  .note .icon {
    flex: none;
    font-size: ${U(1.3)};
  }

  .curve {
    display: flex;
    flex-direction: column;
    gap: ${U(.5)};
  }

  .curve svg {
    display: block;
    width: 100%;
    height: ${U(9)};
    overflow: visible;
  }

  .legend {
    display: flex;
    gap: ${U(1.2)};
    font-size: ${U(.85)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .legend span {
    display: inline-flex;
    align-items: center;
    gap: ${U(.4)};
  }

  .legend i {
    width: ${U(1.2)};
    height: ${U(.35)};
    border-radius: ${U(.2)};
    background: var(--appliance-color);
  }

  .legend i.expected {
    background: ${({theme:e})=>e.text.muted};
  }

  .phases {
    position: relative;
    height: ${U(2.2)};
  }

  .phases span {
    position: absolute;
    top: 0;
    bottom: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    border-radius: ${U(.6)};
    font-size: ${U(.8)};
    white-space: nowrap;
    color: ${({theme:e})=>e.text.secondary};
    background: ${({theme:e})=>e.bubble.background};
  }

  .phases span[data-now='true'] {
    color: ${({theme:e})=>e.text.primary};
    background: color-mix(in srgb, var(--appliance-color) 26%, transparent);
  }
`;function Jb(e,t){let n=id(),[r,i]=(0,v.useState)(null);return(0,v.useEffect)(()=>{if(!n)return;let t=!0,r=()=>n.sendMessagePromise({type:`better_mobile_dashboard/plug/run`,appliance:e}).then(e=>t&&i(e)).catch(()=>t&&i(null));r();let a=window.setInterval(r,6e4);return()=>{t=!1,window.clearInterval(a)}},[n,e,t]),r}var Yb=300,Xb=100,Zb=(e,t,n,r)=>{if(!e.length)return``;let i=`M ${`${t(0).toFixed(1)},${n(e[0]).toFixed(1)}`} ${e.map((r,i)=>`H ${t(i+1).toFixed(1)} V ${n(e[i+1]??r).toFixed(1)}`).join(` `)}`;return r?`${i} V ${Xb} H ${t(0).toFixed(1)} Z`:i},Qb=(0,v.memo)(({run:e})=>{let t=J(),n=z(),r=e.position!==null&&e.elapsed!==null?e.position-e.elapsed:0,i=e.program?.profile??[],a=e.running?e.profile:e.last,o=Math.max(a.length,i.length-r,(e.elapsed??0)+5,10),s=Math.max(...a,...i,100),c=e=>Math.max(0,e)/o*Yb,l=e=>Xb-Kb(e,s)*96,u=(e.program?.phases??[]).map(([e,t,n])=>({start:e-r,end:t-r,key:n})),d=e.elapsed,f=e=>t(`plug_phase_${e}`);return(0,C.jsxs)(`div`,{className:`curve`,children:[(0,C.jsxs)(`svg`,{viewBox:`0 0 ${Yb} ${Xb}`,preserveAspectRatio:`none`,"aria-label":t(`plug_curve`),role:`img`,children:[i.length>0&&(0,C.jsx)(`path`,{d:Zb(i,e=>c(e-r),l,!0),style:{fill:n.bubble.background}}),i.length>0&&(0,C.jsx)(`path`,{d:Zb(i,e=>c(e-r),l,!1),fill:`none`,style:{stroke:n.text.muted},strokeWidth:1,strokeDasharray:`3 3`,vectorEffect:`non-scaling-stroke`}),a.length>0&&(0,C.jsx)(`path`,{d:Zb(a,c,l,!0),style:{fill:`color-mix(in srgb, var(--appliance-color) 22%, transparent)`}}),a.length>0&&(0,C.jsx)(`path`,{d:Zb(a,c,l,!1),fill:`none`,style:{stroke:`var(--appliance-color)`},strokeWidth:2,vectorEffect:`non-scaling-stroke`}),e.running&&d!==null&&(0,C.jsx)(`line`,{x1:c(d),x2:c(d),y1:0,y2:Xb,style:{stroke:n.text.secondary},strokeWidth:1,vectorEffect:`non-scaling-stroke`})]}),u.length>0&&(0,C.jsx)(`div`,{className:`phases`,children:u.map(t=>(0,C.jsx)(`span`,{"data-now":e.running&&d!==null&&d>=t.start&&d<t.end,style:{left:`calc(${c(t.start)/Yb*100}% + 1px)`,width:`calc(${(c(t.end)-c(t.start))/Yb*100}% - 2px)`},title:f(t.key),children:c(t.end)-c(t.start)>28?f(t.key):``},t.key))}),(0,C.jsxs)(`div`,{className:`legend`,children:[(0,C.jsxs)(`span`,{children:[(0,C.jsx)(`i`,{}),e.running?t(`plug_this_run`):t(`plug_last_run`)]}),i.length>0&&(0,C.jsxs)(`span`,{children:[(0,C.jsx)(`i`,{className:`expected`}),t(`plug_expected`)]})]})]})}),$b=(e,t)=>`${(e/1e3).toLocaleString(t,{minimumFractionDigits:2,maximumFractionDigits:2})} kWh`,ex=(0,v.memo)(({view:e})=>{let t=J(),n=q(),r=e.plug,i=K(r.powerEntity),a=Jb(r.applianceId,`${e.status}|${r.programNumber??``}`),o=e.status===`running`,s=r.lastRun,c=[];return o&&r.elapsed!==null&&c.push({icon:`mdi:timer-outline`,label:t(`plug_elapsed`),value:Ob(r.elapsed)}),o&&r.energy!==null&&c.push({icon:`mdi:lightning-bolt`,label:t(`plug_energy_run`),value:$b(r.energy,n)}),i&&Number.isFinite(Number(i.state))&&![`unknown`,`unavailable`,``].includes(i.state)&&c.push({icon:`mdi:flash-outline`,label:t(`plug_power_now`),value:`${Math.round(Number(i.state))} W`}),r.learnedRuns>0&&c.push({icon:`mdi:school-outline`,label:t(`plug_recognised`),value:t(`plug_learned_from`,{runs:r.learnedRuns})}),s&&!o&&c.push({icon:`mdi:history`,label:t(`plug_last_run`),value:`${df(s.end,n)} · ${Ob(s.minutes)} · ${$b(s.energy,n)}`}),(0,C.jsxs)(qb,{children:[o&&r.learning&&(0,C.jsxs)(`div`,{className:`note`,children:[(0,C.jsx)(X,{className:`icon`,icon:`mdi:school-outline`}),(0,C.jsx)(`span`,{children:r.learnedRuns>0?t(`plug_learning_hint`):t(`plug_new_hint`)})]}),a&&(a.running?a.profile.length>0:a.last.length>0)&&(0,C.jsx)(Qb,{run:a}),c.length>0&&(0,C.jsx)(Bm,{children:c.map(e=>(0,C.jsxs)(`div`,{children:[(0,C.jsx)(X,{className:`icon`,icon:e.icon}),(0,C.jsx)(`span`,{className:`label`,children:e.label}),(0,C.jsx)(`span`,{className:`value`,children:e.value})]},e.label))})]})}),tx=H.div`
  display: flex;
  flex-direction: column;
  gap: ${U(1.1)};

  /* The appliance drawn at the left, how its run goes beside it. */
  .top {
    display: grid;
    grid-template-columns: ${U(13)} minmax(0, 1fr);
    gap: ${U(1.2)};
    align-items: center;
  }

  .picture {
    height: ${U(14)};
  }

  .run {
    display: flex;
    flex-direction: column;
    gap: ${U(.5)};
    min-width: 0;
  }

  .program {
    font-size: ${U(1.5)};
    font-weight: 700;
  }

  .phase {
    font-size: ${U(1)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .bar {
    height: ${U(.6)};
    border-radius: ${U(.3)};
    background: ${({theme:e})=>e.bubble.icon};
    overflow: hidden;
  }

  .bar > span {
    display: block;
    height: 100%;
    background: var(--appliance-color);
    transition: width 1s ease;
  }

  section {
    display: flex;
    flex-direction: column;
    gap: ${U(.6)};
  }

  h3 {
    margin: 0;
    font-size: ${U(1.05)};
    font-weight: 600;
    color: ${({theme:e})=>e.text.secondary};
  }

  .buttons {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${U(15)}, 1fr));
    gap: ${U(.6)};
  }

  .warning {
    display: flex;
    align-items: center;
    gap: ${U(.6)};
    padding: ${U(.6)} ${U(.8)};
    border-radius: ${U(1)};
    font-size: ${U(.95)};
    color: ${({theme:e})=>e.colors.warm};
    background: color-mix(in srgb, ${({theme:e})=>e.colors.warm} 12%, transparent);
  }
`;function nx(e,t){return e?t?Yy(e,t):e:``}var rx=({entityId:e,label:t,icon:n,confirm:r=!1,color:i})=>{let a=J(),o=z(),s=K(e),c=Y(),{armed:l,press:u}=Iy(()=>void c(`button`,`press`,void 0,{entity_id:e}),r);return!s||s.state===`unavailable`?null:(0,C.jsx)($,{name:a(t),state:l?a(`system_button_confirm`):void 0,icon:n,iconColor:l?o.colors.warm:i,lit:l,onClick:u})},ix=({entityId:e,device:t,label:n,icon:r})=>{let i=J(),a=z(),o=K(e),s=Y();if(!o||o.state===`unavailable`)return null;let c=o.state===`on`,l=gf(o.state);return(0,C.jsx)($,{name:n??nx(o.attributes.friendly_name,t),state:i(l||(c?`on`:`off`)),icon:r??(o.attributes.icon||cd(e)),iconColor:c?a.colors.accent:void 0,active:c,lit:c,onClick:()=>void s(`switch`,`toggle`,void 0,{entity_id:e})})},ax=({entityId:e,disabled:t})=>{let n=J(),r=q(),i=K(e),a=Y(),[o,s]=(0,v.useState)(!1),c=(0,v.useCallback)(()=>s(!1),[]);if(!i||i.state===`unavailable`)return null;let l=Array.isArray(i.attributes.options)?i.attributes.options:[],u=e=>Ib(e,r)??e;return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)($,{name:n(`appliance_program`),state:u(i.state),icon:`mdi:format-list-bulleted`,trailing:t?void 0:(0,C.jsx)(X,{icon:`mdi:chevron-down`}),onClick:t?void 0:()=>s(!0)}),(0,C.jsx)(lv,{open:o,onClose:c,title:n(`appliance_program`),icon:`mdi:format-list-bulleted`,options:l,current:i.state,label:u,onChoose:t=>void a(`select`,`select_option`,{option:t},{entity_id:e})})]})};function ox(e,t){let n=K(e)?.state;if(n&&![`unknown`,`unavailable`].includes(n))return t?t(n):n}var sx={full:`appliance_level_full`,filled:`appliance_level_full`,nearly_empty:`appliance_level_low`,poor:`appliance_level_low`,empty:`appliance_level_empty`},cx=({view:e})=>{let t=J(),n=q(),r=e.entities,i=e=>sx[e]?t(sx[e]):e,a=e=>kb(e)===null?void 0:`${Math.round(kb(e))} %`,o=e=>Rb(e,n),s=ox(r.salt,i),c=ox(r.rinseAid,i),l=ox(r.idos1,i),u=ox(r.idos2,i),d=ox(r.spin,o),f=ox(r.temperature,o),p=ox(r.dryingTarget,o),m=ox(r.energy,a),h=ox(r.water,a),g=ox(r.starts),_=ox(r.load),v=[{icon:`mdi:shaker-outline`,label:t(`appliance_salt`),value:s,warn:e.low.includes(`salt`)},{icon:`mdi:water-outline`,label:t(`appliance_rinse_aid`),value:c,warn:e.low.includes(`rinse_aid`)},{icon:`mdi:cup-water`,label:`i-DOS 1`,value:l,warn:e.low.includes(`idos1`)},{icon:`mdi:cup-water`,label:`i-DOS 2`,value:u,warn:e.low.includes(`idos2`)},{icon:`mdi:thermometer`,label:t(`appliance_temperature`),value:f},{icon:`mdi:rotate-right`,label:t(`appliance_spin`),value:d},{icon:`mdi:tshirt-crew-outline`,label:t(`appliance_drying_target`),value:p},{icon:`mdi:weight-kilogram`,label:t(`appliance_load`),value:_&&`${_} kg`},{icon:`mdi:lightning-bolt`,label:t(`appliance_energy`),value:m},{icon:`mdi:water`,label:t(`appliance_water`),value:h},{icon:`mdi:counter`,label:t(`appliance_starts`),value:g}].filter(e=>e.value);return v.length===0?null:(0,C.jsx)(Bm,{children:v.map(e=>(0,C.jsxs)(`div`,{style:e.warn?{color:`var(--warn-color)`}:void 0,children:[(0,C.jsx)(X,{className:`icon`,icon:e.warn?`mdi:alert-circle-outline`:e.icon}),(0,C.jsx)(`span`,{className:`label`,children:e.label}),(0,C.jsx)(`span`,{className:`value`,children:e.value})]},e.label))})},lx=({entityId:e,device:t})=>{let n=K(e);return(0,C.jsxs)(`div`,{className:`warning`,children:[(0,C.jsx)(X,{icon:`mdi:alert-outline`}),(0,C.jsx)(`span`,{children:nx(n?.attributes.friendly_name,t)||e})]})},ux=({view:e})=>{let t=J(),n=z(),r=e.entities,i=K(r.remoteStart),a=K(r.operation)?.attributes.friendly_name??``,o=I(e=>r.options.filter(t=>e.entities[t]&&e.entities[t].state!==`unavailable`).join(` `)).split(` `).filter(Boolean),s=(e.status===`ready`||e.status===`off`)&&i?.state!==`off`;return(0,C.jsxs)(C.Fragment,{children:[e.warnings.map(e=>(0,C.jsx)(lx,{entityId:e,device:a},e)),(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h3`,{children:t(`appliance_controls`)}),(0,C.jsxs)(`div`,{className:`buttons`,children:[r.power&&(0,C.jsx)(ix,{entityId:r.power,device:a,label:t(`appliance_power`),icon:`mdi:power`}),r.program&&(0,C.jsx)(ax,{entityId:r.program,disabled:e.busy}),r.start&&s&&(0,C.jsx)(rx,{entityId:r.start,label:`appliance_start`,icon:`mdi:play`,color:n.colors.success}),r.pause&&e.status===`running`&&(0,C.jsx)(rx,{entityId:r.pause,label:`appliance_pause`,icon:`mdi:pause`}),r.resume&&e.status===`paused`&&(0,C.jsx)(rx,{entityId:r.resume,label:`appliance_resume`,icon:`mdi:play`}),r.abort&&(e.busy||e.status===`delayed`)&&(0,C.jsx)(rx,{entityId:r.abort,label:`appliance_abort`,icon:`mdi:stop`,confirm:!0})]})]}),o.length>0&&(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h3`,{children:t(`appliance_options`)}),(0,C.jsx)(`div`,{className:`buttons`,children:o.map(e=>(0,C.jsx)(ix,{entityId:e,device:a},e))})]}),(0,C.jsx)(cx,{view:e})]})},dx=(0,v.memo)(({open:e,onClose:t,view:n,name:r,state:i,color:a,icon:o})=>{let s=J(),c=z(),l=q(),u=[i,n.busy&&n.at?s(`appliance_done_at`,{time:df(n.at,l)}):void 0].filter(Boolean).join(` · `);return(0,C.jsx)(ap,{open:e,onClose:t,title:r,subtitle:u,icon:o,iconColor:n.busy?a:void 0,width:64,children:(0,C.jsxs)(tx,{style:{"--appliance-color":a,"--warn-color":c.colors.warm},children:[(0,C.jsxs)(`div`,{className:`top`,children:[(0,C.jsx)(`div`,{className:`picture`,children:(0,C.jsx)(yb,{kind:n.kind,status:n.online?n.status:`off`,doorOpen:n.doorOpen,progress:n.busy?n.progress:null,readout:n.remaining===null?n.status===`finished`?`End`:``:Ob(n.remaining),color:a,label:`${r}: ${i}`})}),(0,C.jsxs)(`div`,{className:`run`,children:[(0,C.jsx)(`span`,{className:`program`,children:n.program??i}),n.phase&&(0,C.jsx)(`span`,{className:`phase`,children:n.phase}),n.busy&&n.remaining!==null&&(0,C.jsx)(`span`,{className:`phase`,children:s(`appliance_left`,{time:Ob(n.remaining)})}),n.status===`delayed`&&n.at&&(0,C.jsx)(`span`,{className:`phase`,children:s(`appliance_starts_at`,{time:df(n.at,l)})}),n.progress!==null&&(0,C.jsx)(`div`,{className:`bar`,role:`progressbar`,"aria-valuenow":n.progress,"aria-valuemin":0,"aria-valuemax":100,children:(0,C.jsx)(`span`,{style:{width:`${n.progress}%`}})})]})]}),n.plug?(0,C.jsx)(ex,{view:n}):n.entities&&(0,C.jsx)(ux,{view:n})]})})});function fx(e){let t=I(t=>JSON.stringify(e?Cb(e,t.entitiesRegistryDisplay):null));return(0,v.useMemo)(()=>JSON.parse(t),[t])}var px=e=>e&&![`unknown`,`unavailable`,`none`].includes(e)?e:void 0;function mx(e,t){let n=q(),r=J(),i=K(e),a=fx(e),o=K(a?.operation),s=K(a?.power),c=K(a?.powerState),l=K(a?.door),u=K(a?.doorState),d=K(a?.progress),f=K(a?.remaining),p=K(a?.estimated),m=K(a?.startIn),h=K(a?.finishIn),g=K(a?.activeProgram),_=K(a?.program),v=K(a?.phase),y=K(a?.connection),b=K(a?.salt),x=K(a?.rinseAid),S=K(a?.idos1),C=K(a?.idos2),ee=I(e=>(a?.warnings??[]).filter(t=>e.entities[t]?.state===`on`).join(` `)),w=Wp(3e4),te=s?s.state===`on`:c?c.state===`on`:void 0,T=Tb(px(o?.state),te),ne=Eb(T),E=wb(_?.attributes.options??g?.attributes.options,t),re=px(g?.state)??(T===`off`?void 0:px(_?.state)),ie=e=>Db(px(e?.state),e?.attributes.unit_of_measurement),ae=ne?ie(f)??ie(p):null,oe=T===`delayed`?ie(m)??ie(h):null,se=ae??oe,ce=Date.parse((ne?f?.last_updated??p?.last_updated:m?.last_updated)??``),le=Number.isFinite(ce)?Math.max(ce,w-6e4):w,ue=se!==null&&se>0?new Date(Math.round((le+se*6e4)/6e4)*6e4):null,de=l?.state===`on`||[`open`,`ajar`].includes(u?.state??``),fe=[[`salt`,b],[`rinse_aid`,x],[`idos1`,S],[`idos2`,C]].filter(([,e])=>Ab(e?.state)).map(([e])=>e);if(i&&Wb(i.attributes)){let e=Gb(i.state,i.attributes),t=e.info.programNumber;return{entities:null,kind:e.kind,status:e.status,busy:e.status===`running`,online:i.state!==`unavailable`,program:e.program??(t===null?void 0:r(`plug_program`,{number:t})),phase:e.phase?r(`plug_phase_${e.phase}`):void 0,progress:e.progress,remaining:e.remaining,at:e.at,doorOpen:!1,low:[],warnings:[],plug:e.info}}return{entities:a,kind:E,status:T,busy:ne,online:y?y.state===`on`:!!o&&o?.state!==`unavailable`,program:Ib(re,n),phase:ne?Lb(px(v?.state),n):void 0,progress:ne?kb(px(d?.state)):T===`finished`?100:null,remaining:se,at:ue,doorOpen:de,low:fe,warnings:ee.split(` `).filter(Boolean)}}var hx={off:`off`,ready:`appliance_ready`,delayed:`appliance_delayed`,running:`appliance_running`,paused:`appliance_paused`,attention:`appliance_attention`,finished:`appliance_finished`,error:`appliance_error`,aborting:`appliance_aborting`,unknown:`unknown`};function gx(e,t){return e===`finished`?t.colors.success:e===`attention`||e===`paused`||e===`delayed`?t.colors.warm:e===`error`||e===`aborting`?t.colors.alert:t.colors.accent}var _x={dishwasher:`mdi:dishwasher`,washer:`mdi:washing-machine`,dryer:`mdi:tumble-dryer`};function vx(e){let t=J(),n=q();return e.plug?e.online?e.status===`running`&&e.remaining!==null?t(`appliance_left`,{time:Ob(e.remaining)}):e.status===`running`?t(`plug_running_for`,{time:Ob(e.plug.elapsed??0)}):e.status===`finished`&&e.plug.lastRun?t(`plug_done_at`,{time:df(e.plug.lastRun.end,n)}):t(hx[e.status]):t(`unavailable`):e.entities?e.online?e.status===`running`&&e.remaining!==null?t(`appliance_left`,{time:Ob(e.remaining)}):e.status===`delayed`&&e.at?t(`appliance_starts_at`,{time:df(e.at,n)}):e.doorOpen&&!e.busy?t(`appliance_door_open`):t(hx[e.status]):t(`unavailable`):t(`not_found`)}var yx=H(wf)`
  /* Asked how big it came out, in units (one to the em): see the end. */
  container-type: size;
  font-size: ${U(1)};
  cursor: pointer;
  ${({theme:e})=>yf(e.bubble.hover)}

  &:focus-visible {
    outline: 2px solid ${({theme:e})=>e.colors.accent};
  }

  .body {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: ${U(.4)};
    height: 100%;
    padding: ${U(.7)};
    box-sizing: border-box;
  }

  /* The picture takes what the words leave, and fits in it whatever its shape. */
  .art {
    position: relative;
    flex: 1 1 auto;
    min-height: 0;
  }

  .art > svg {
    position: absolute;
    inset: 0;
  }

  .text {
    display: flex;
    flex-direction: column;
    gap: ${U(.2)};
    min-width: 0;
  }

  .text > span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .name {
    font-size: ${U(1.05)};
    font-weight: 600;
  }

  .state {
    font-size: ${U(.95)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .state[data-tone='on'] {
    color: var(--on-color);
  }

  /* Beside the picture, on a wider tile: what runs, how far, when it is done. */
  .details {
    display: none;
  }

  .details .row {
    display: flex;
    align-items: center;
    gap: ${U(.5)};
    font-size: ${U(.9)};
    color: ${({theme:e})=>e.text.secondary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .details .row svg {
    flex: none;
    font-size: ${U(1.1)};
  }

  .details .row.warn {
    color: ${({theme:e})=>e.colors.warm};
  }

  .bar {
    height: ${U(.45)};
    border-radius: ${U(.3)};
    background: ${({theme:e})=>e.bubble.icon};
    overflow: hidden;
  }

  .bar > span {
    display: block;
    height: 100%;
    background: var(--on-color);
    transition: width 1s ease;
  }

  /* The badge for supplies that run low, over the picture's corner. */
  .badge {
    position: absolute;
    top: ${U(.6)};
    right: ${U(.6)};
    width: ${U(2)};
    height: ${U(2)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${U(1.15)};
    color: #1b1b1b;
    background: ${({theme:e})=>e.colors.warm};
  }

  /* Wide enough: the picture at the left, the words and the run beside it. */
  @container (width >= 18em) and (height < 22em) {
    .body {
      flex-direction: row;
      align-items: stretch;
      gap: ${U(.9)};
    }

    .art {
      flex: 0 0 auto;
      width: 42%;
    }

    .side {
      flex: 1 1 auto;
      min-width: 0;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: ${U(.5)};
    }

    .details {
      display: flex;
      flex-direction: column;
      gap: ${U(.4)};
    }
  }

  /* Tall and wide: the words under the picture, and the run under them. */
  @container (width >= 18em) and (height >= 22em) {
    .details {
      display: flex;
      flex-direction: column;
      gap: ${U(.4)};
    }
  }

  /* Small: tighter, and the name alone over the state. */
  @container (height < 10em) {
    .body {
      padding: ${U(.5)};
      gap: ${U(.2)};
    }

    .name {
      font-size: ${U(.95)};
    }

    .state {
      font-size: ${U(.85)};
    }
  }
`,bx=e=>e.status===`finished`?`End`:e.status===`off`||!e.online?``:e.remaining===null?e.status===`ready`?`--:--`:``:Ob(e.remaining),xx=({tile:e,kind:t})=>{let n=J(),r=z(),i=q(),a=mx(e.entity||void 0,t),o=I(t=>{let n=t.entitiesRegistryDisplay[e.entity]?.device_id,r=n?t.devices[n]:void 0;return r?.name_by_user||r?.name||void 0}),[s,c]=(0,v.useState)(!1),l=vx(a),u=gx(a.status,r),d=a.busy||a.status===`finished`||a.status===`attention`,f=e.name||o||n(`tile_${a.kind}`),p=a.low.length>0||a.warnings.length>0;return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(yx,{"data-on":d,"data-press":!0,style:{"--on-color":u},role:`button`,tabIndex:0,"aria-label":f,onClick:()=>(a.entities||a.plug)&&c(!0),onKeyDown:e=>{!(a.entities||a.plug)||e.target!==e.currentTarget||e.key!==`Enter`&&e.key!==` `||(e.preventDefault(),c(!0))},children:[(0,C.jsxs)(`div`,{className:`body`,children:[(0,C.jsx)(`div`,{className:`art`,children:(0,C.jsx)(yb,{kind:a.kind,status:a.online?a.status:`off`,doorOpen:a.doorOpen,progress:a.busy?a.progress:null,readout:bx(a),color:u,label:`${f}: ${l}`})}),(0,C.jsxs)(`div`,{className:`side`,children:[(0,C.jsxs)(`div`,{className:`text`,children:[(0,C.jsx)(`span`,{className:`name`,children:f}),(0,C.jsx)(`span`,{className:`state`,"data-tone":d?`on`:void 0,children:l})]}),(0,C.jsxs)(`div`,{className:`details`,children:[a.program&&(0,C.jsxs)(`span`,{className:`row`,children:[(0,C.jsx)(X,{icon:`mdi:format-list-bulleted`}),[a.program,a.phase].filter(Boolean).join(` · `)]}),a.at&&a.busy&&(0,C.jsxs)(`span`,{className:`row`,children:[(0,C.jsx)(X,{icon:`mdi:flag-checkered`}),n(`appliance_done_at`,{time:df(a.at,i)})]}),a.busy&&a.progress!==null&&(0,C.jsx)(`div`,{className:`bar`,role:`progressbar`,"aria-valuenow":a.progress,"aria-valuemin":0,"aria-valuemax":100,children:(0,C.jsx)(`span`,{style:{width:`${a.progress}%`}})}),a.low.map(e=>(0,C.jsxs)(`span`,{className:`row warn`,children:[(0,C.jsx)(X,{icon:`mdi:alert-circle-outline`}),n(`appliance_low_${e}`)]},e))]})]})]}),p&&(0,C.jsx)(`span`,{className:`badge`,"data-tip":n(`appliance_needs_care`),children:(0,C.jsx)(X,{icon:`mdi:exclamation-thick`})})]}),(a.entities||a.plug)&&(0,C.jsx)(dx,{open:s,onClose:()=>c(!1),view:a,name:f,state:l,color:u,icon:e.icon||_x[a.kind]})]})},Sx=(0,v.memo)(e=>(0,C.jsx)(xx,{...e,kind:`dishwasher`})),Cx=(0,v.memo)(e=>(0,C.jsx)(xx,{...e,kind:`washer`})),wx=(0,v.memo)(e=>(0,C.jsx)(xx,{...e,kind:`dryer`})),Tx=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(Tx||{}),Ex=[0,1],Dx=[1,0],Ox=[2,3],kx=[3,2],Ax={L:Ex,M:Dx,Q:Ox,H:kx},jx=/^\d*$/,Mx=/^[A-Z0-9 $%*+./:-]*$/,Nx=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,Px=1,Fx=40,Ix=3,Lx=3,Rx=40,zx=10,Bx=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],Vx=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],Hx=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<Px||e>Fx)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,Tx.Timing),this.setFunctionModule(e,6,e%2==0,Tx.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,Wx(r,e));this.setFunctionModule(8,7,Wx(r,6)),this.setFunctionModule(8,8,Wx(r,7)),this.setFunctionModule(7,8,Wx(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,Wx(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,Wx(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,Wx(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=Wx(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,Tx.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,Tx.Alignment)}setFunctionModule(e,t,n,r=Tx.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==aS(t,n))throw RangeError(`Invalid argument`);let r=Vx[n[0]][t],i=Bx[n[0]][t],a=Math.floor(iS(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=oS(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=sS(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(iS(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=Wx(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=Ix:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Rx),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Rx}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=Ix:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Rx),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Rx}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=Lx)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*zx,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function Ux(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function Wx(e,t){return!!(e>>>t&1)}var Gx=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},Kx=[1,10,12,14],qx=[2,9,11,13],Jx=[4,8,16,16];function Yx(e,t){return e[Math.floor((t+7)/17)+1]}function Xx(e){let t=[];for(let n of e)Ux(n,8,t);return new Gx(Jx,e.length,t)}function Zx(e){if(!eS(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);Ux(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new Gx(Kx,e.length,t)}function Qx(e){if(!tS(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=Nx.indexOf(e.charAt(n))*45;r+=Nx.indexOf(e.charAt(n+1)),Ux(r,11,t)}return n<e.length&&Ux(Nx.indexOf(e.charAt(n)),6,t),new Gx(qx,e.length,t)}function $x(e){return e===``?[]:eS(e)?[Zx(e)]:tS(e)?[Qx(e)]:[Xx(rS(e))]}function eS(e){return jx.test(e)}function tS(e){return Mx.test(e)}function nS(e,t){let n=0;for(let r of e){let e=Yx(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function rS(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function iS(e){if(e<Px||e>Fx)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function aS(e,t){return Math.floor(iS(e)/8)-Bx[t[0]][e]*Vx[t[0]][e]}function oS(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=cS(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=cS(n,2)}return t}function sS(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=cS(t,e))}return n}function cS(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function lS(e,t,n=1,r=40,i=-1,a=!0){if(!(Px<=n&&n<=r&&r<=Fx)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=aS(o,t)*8,i=nS(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[Dx,Ox,kx])a&&s<=aS(o,e)*8&&(t=e);let c=[];for(let t of e){Ux(t.mode[0],4,c),Ux(t.numChars,Yx(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=aS(o,t)*8;Ux(0,Math.min(4,l-c.length),c),Ux(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)Ux(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new Hx(o,t,u,i)}function uS(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?$x(e):Array.isArray(e)?[Xx(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=lS(c,Ax[n],i,a,o,r),u=dS({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function dS(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=Tx.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}var fS=H.div`
  position: relative;
  width: 100%;
  height: 100%;

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  /* Over the middle, where the code leaves room for it. */
  .badge {
    position: absolute;
    left: 50%;
    top: 50%;
    width: 22%;
    aspect-ratio: 1;
    transform: translate(-50%, -50%);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-size: ${U(3)};
  }
`,pS=`#ffffff`,mS=(e,t,n)=>e<7&&t<7||e>=n-7&&t<7||e<7&&t>=n-7,hS=({payload:e,icon:t=`mdi:wifi`})=>{let{data:n,size:r}=(0,v.useMemo)(()=>uS(e,{ecc:`H`,border:0}),[e]),i=Math.ceil(r*.26),a=(r-i)/2,o=(e,t)=>e+1>a&&e<a+i&&t+1>a&&t<a+i,s=[];n.forEach((e,t)=>e.forEach((e,n)=>{e&&!mS(n,t,r)&&!o(n,t)&&s.push((0,C.jsx)(`circle`,{cx:n+.5,cy:t+.5,r:.47},`${n}-${t}`))}));let c=[[0,0],[r-7,0],[0,r-7]];return(0,C.jsxs)(fS,{children:[(0,C.jsxs)(`svg`,{viewBox:`0 0 ${r} ${r}`,role:`img`,"aria-hidden":`true`,children:[(0,C.jsx)(`g`,{fill:pS,children:s}),c.map(([e,t])=>(0,C.jsxs)(`g`,{children:[(0,C.jsx)(`rect`,{x:e+.5,y:t+.5,width:6,height:6,rx:1.9,fill:`none`,stroke:pS,strokeWidth:1}),(0,C.jsx)(`rect`,{x:e+2,y:t+2,width:3,height:3,rx:.9,fill:pS})]},`${e}-${t}`))]}),(0,C.jsx)(`span`,{className:`badge`,children:(0,C.jsx)(X,{icon:t})})]})},gS=16,_S=H.div`
  display: flex;
  align-items: center;
  gap: ${U(.6)};

  button {
    flex: 0 0 auto;
    width: ${U(2.6)};
    height: ${U(2.6)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${U(1.3)};
    color: ${({theme:e})=>e.text.secondary};
    background-color: ${({theme:e})=>e.bubble.icon};
    ${({theme:e})=>vf(e.bubble.hover,e.bubble.pressed)}
  }

  button[aria-pressed='true'] {
    color: ${({theme:e})=>e.colors.accent};
  }

  button:disabled {
    opacity: 0.35;
  }

  .steps {
    flex: 1 1 auto;
    display: grid;
    grid-template-columns: repeat(${gS}, minmax(0, 1fr));
    gap: ${U(.2)};
    height: ${U(.8)};
    /* A finger's height to land on, the steps drawn in its middle. */
    padding: ${U(.9)} 0;
    box-sizing: content-box;
    cursor: pointer;
    touch-action: none;
  }

  .steps[data-disabled='true'] {
    cursor: default;
  }

  .steps span {
    border-radius: ${U(.2)};
    background: ${({theme:e})=>e.bubble.header};
    transition: background 0.2s ease;
  }

  .steps span[data-lit='true'] {
    background: ${({theme:e})=>e.colors.accent};
  }

  .level {
    flex: 0 0 auto;
    min-width: ${U(3.4)};
    text-align: right;
    font-size: ${U(.95)};
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    color: ${({theme:e})=>e.text.secondary};
  }

  .level.stretch {
    flex: 1 1 auto;
    text-align: center;
  }
`,vS=(0,v.memo)(({entityId:e,volume:t})=>{let n=J(),r=K(e),i=Y(),a=p_(r?.attributes.supported_features),o=h_(r),s=(t,n)=>void i(`media_player`,t,n,{entity_id:e}),c=o&&a.volumeSet,l=fp((e,t)=>pp(e,t,`x`),e=>c&&s(`volume_set`,{volume_level:Math.round(e*100)/100}),r?.attributes.volume_level),u=l.value??t.level??0,d=o?Math.round(u*gS):0,f=o?t.muted?n(`media_muted`):t.text:n(`off`);return(0,C.jsxs)(_S,{"aria-label":n(`media_volume`),children:[(0,C.jsx)(`button`,{type:`button`,"aria-label":n(`media_mute`),"data-tip":n(`media_mute`),"aria-pressed":t.muted,disabled:!o||!a.volumeMute,onClick:()=>s(`volume_mute`,{is_volume_muted:!t.muted}),children:(0,C.jsx)(X,{icon:t.muted?`mdi:volume-off`:tv(t.level,t.muted)})}),a.volumeSet?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`div`,{className:`steps`,ref:c?l.ref:void 0,"data-disabled":!c,"aria-hidden":`true`,children:Array.from({length:gS},(e,t)=>(0,C.jsx)(`span`,{"data-lit":t<d},t))}),(0,C.jsx)(`span`,{className:`level`,children:f})]}):(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`button`,{type:`button`,"aria-label":n(`media_volume_down`),disabled:!o||!a.volumeStep,onClick:()=>s(`volume_down`),children:(0,C.jsx)(X,{icon:`mdi:volume-minus`})}),(0,C.jsx)(`span`,{className:`level stretch`,children:f}),(0,C.jsx)(`button`,{type:`button`,"aria-label":n(`media_volume_up`),disabled:!o||!a.volumeStep,onClick:()=>s(`volume_up`),children:(0,C.jsx)(X,{icon:`mdi:volume-plus`})})]})]})}),yS=`music_assistant`,bS=[`playlist`,`album`,`artist`,`track`,`radio`],xS=e=>typeof e==`string`?e:``;function SS(e,t=``){if(!e||typeof e!=`object`)return null;let n=e,r=xS(n.uri),i=xS(n.name);if(!r||!i)return null;let a=(Array.isArray(n.artists)?n.artists:[]).map(e=>xS(e&&typeof e==`object`?e.name:e)).filter(Boolean).join(`, `),o=n.image,s=typeof o==`string`?o:o&&typeof o==`object`?xS(o.path??o.url):``;return{uri:r,name:xS(n.version)?`${i} (${xS(n.version)})`:i,kind:xS(n.media_type)||t,by:a||xS(n.owner),image:s||void 0,favorite:n.favorite===!0}}function CS(e,t){let n=e&&typeof e==`object`?e.items:void 0;return(Array.isArray(n)?n:[]).map(e=>SS(e,t)).filter(e=>e!==null)}var wS={playlist:`playlists`,album:`albums`,artist:`artists`,track:`tracks`,radio:`radio`};function TS(e,t){if(!e||typeof e!=`object`)return[];let n=e;return(t?[t]:bS).flatMap(e=>{let t=n[wS[e]];return(Array.isArray(t)?t:[]).map(t=>SS(t,e)).filter(e=>e!==null)})}var ES={available:!1,enabled:!1,url:null,karaoke:null},DS=(e,t)=>e[t]?.attributes.device_class===`tv`;function OS(e,t){return AS(e,t).filter(t=>DS(e,t))}function kS(e){return e?.state===`playing`?e.attributes.media_content_id===`party`||/party/i.test(String(e.attributes.media_title??``)):!1}function AS(e,t){return Object.keys(e).filter(n=>n.startsWith(`media_player.`)&&t(n)===`music_assistant`&&e[n]?.state!==`unavailable`).sort((t,n)=>String(e[t]?.attributes.friendly_name??t).localeCompare(String(e[n]?.attributes.friendly_name??n)))}function jS(e,t,n){return e.find(e=>e.player_id===t)??e.find(e=>e.entity_id===n)??e.find(e=>e.state===`playing`)??e[0]}var MS={queueId:null,currentIndex:null,total:0,lockedIndex:null,items:[]},NS=e=>typeof e==`number`&&Number.isInteger(e)?e:null;function PS(e){if(!e||typeof e!=`object`)return MS;let t=e,n=(Array.isArray(t.items)?t.items:[]).map(e=>{if(!e||typeof e!=`object`)return null;let t=e,n=xS(t.queue_item_id),r=NS(t.index);if(!n||r===null)return null;let i=typeof t.duration==`number`&&t.duration>0?t.duration:null;return{id:n,index:r,name:xS(t.name)||n,artist:xS(t.artist)||null,album:xS(t.album)||null,duration:i,image:xS(t.image)||null,available:t.available!==!1}}).filter(e=>e!==null);return{queueId:xS(t.queue_id)||null,currentIndex:NS(t.current_index),total:NS(t.total)??n.length,lockedIndex:NS(t.locked_index),items:n}}function FS(e,t){return t.index>Math.max(e.currentIndex??-1,e.lockedIndex??-1)}var IS=H.div`
  display: flex;
  flex-direction: column;
  gap: ${U(.6)};

  /* The join code, as large as the column, on its own card. */
  .code {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${U(.6)};
    padding: ${U(1)};
    border-radius: ${U(1)};
    background: ${({theme:e})=>e.bubble.background};
    box-shadow: inset 0 0 0 1px color-mix(in srgb, ${({theme:e})=>e.colors.warm} 45%, transparent);
  }

  .code .qr {
    width: 100%;
    max-width: ${U(15)};
    aspect-ratio: 1;
  }

  .code .scan {
    font-size: ${U(1)};
    font-weight: 600;
    text-align: center;
  }

  .code .hint {
    font-size: ${U(.8)};
    color: ${({theme:e})=>e.text.secondary};
    text-align: center;
  }
`,LS={needs_token:`music_party_needs_token`,no_party:`music_party_no_plugin`,failed:`music_party_failed`},RS=({id:e})=>{let t=J(),n=z(),r=Y(),i=K(e);if(!i)return null;let a=kS(i),o=i.attributes.friendly_name??e;return(0,C.jsx)($,{name:t(`music_party_on_display`,{name:o}),state:t(a?`music_party_shown`:`music_party_show`),icon:`mdi:television-play`,iconColor:a?n.colors.warm:void 0,active:a,lit:a,onClick:()=>void(a?r(`media_player`,`turn_off`,void 0,{entity_id:e}):r(`media_player`,`play_media`,{media_content_type:`dashboard`,media_content_id:`party`},{entity_id:e}))})},zS=(0,v.memo)(({party:e,busy:t,error:n,setEnabled:r,setKaraoke:i,displays:a,code:o=!0})=>{let s=J(),c=z();return(0,C.jsxs)(IS,{children:[o&&e.enabled&&e.url&&(0,C.jsxs)(`div`,{className:`code`,children:[(0,C.jsx)(`span`,{className:`qr`,children:(0,C.jsx)(hS,{payload:e.url,icon:`mdi:party-popper`})}),(0,C.jsx)(`span`,{className:`scan`,children:s(`music_party_scan`)}),(0,C.jsx)(`span`,{className:`hint`,children:s(`music_party_scan_hint`)})]}),(0,C.jsx)($,{name:s(`music_party_mode`),state:t?s(`music_party_switching`):n?s(LS[n.code]):e.enabled?s(`music_party_on`):s(`off`),icon:`mdi:party-popper`,iconColor:e.enabled?c.colors.warm:void 0,active:e.enabled,lit:e.enabled,onClick:t?void 0:()=>r(!e.enabled)}),e.enabled&&e.karaoke!==null&&(0,C.jsx)($,{name:s(`music_party_karaoke`),state:e.karaoke?s(`on`):s(`off`),icon:`mdi:microphone-variant`,iconColor:e.karaoke?c.colors.warm:void 0,active:e.karaoke,lit:e.karaoke,onClick:t?void 0:()=>i(!e.karaoke)}),e.enabled&&a.map(e=>(0,C.jsx)(RS,{id:e},e))]})}),BS=H.div`
  display: flex;
  gap: ${U(.6)};

  button {
    flex: 1 1 0;
    min-width: 0;
    height: ${U(2.8)};
    border-radius: ${U(1.4)};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${U(1.35)};
    font-variant-numeric: tabular-nums;
    background-color: ${({theme:e})=>e.bubble.icon};
    ${({theme:e})=>vf(e.bubble.hover,e.bubble.pressed)}
  }
`,VS=(0,v.memo)(({music:e,now:t,volume:n=!1,className:r})=>{let i=J(),a=e.target?.player_id;if(!a)return null;let o=t=>void e.command(t,{player_id:a});return(0,C.jsxs)(`div`,{className:r,style:{display:`flex`,flexDirection:`column`,gap:`inherit`},children:[(0,C.jsxs)(BS,{children:[(0,C.jsx)(`button`,{type:`button`,"aria-label":i(`media_previous`),"data-tip":i(`media_previous`),onClick:()=>o(`players/cmd/previous`),children:(0,C.jsx)(X,{icon:`mdi:skip-previous`})}),(0,C.jsx)(`button`,{type:`button`,"aria-label":t.playing?i(`media_pause`):i(`media_play`),"data-tip":t.playing?i(`media_pause`):i(`media_play`),onClick:()=>o(`players/cmd/play_pause`),children:(0,C.jsx)(X,{icon:t.playing?`mdi:pause`:`mdi:play`})}),(0,C.jsx)(`button`,{type:`button`,"aria-label":i(`media_next`),"data-tip":i(`media_next`),onClick:()=>o(`players/cmd/next`),children:(0,C.jsx)(X,{icon:`mdi:skip-next`})})]}),n&&(0,C.jsxs)(BS,{children:[(0,C.jsx)(`button`,{type:`button`,"aria-label":i(`media_volume_down`),onClick:()=>o(`players/cmd/volume_down`),children:(0,C.jsx)(X,{icon:`mdi:volume-minus`})}),(0,C.jsx)(`button`,{type:`button`,"aria-label":i(`media_volume`),disabled:!0,children:t.volume===null?`–`:`${Math.round(t.volume*100)} %`}),(0,C.jsx)(`button`,{type:`button`,"aria-label":i(`media_volume_up`),onClick:()=>o(`players/cmd/volume_up`),children:(0,C.jsx)(X,{icon:`mdi:volume-plus`})})]})]})});function HS(e,t){let n=id(),[r,i]=(0,v.useState)([]);return(0,v.useEffect)(()=>{if(!n||!e)return;let r=!0,a=()=>n.sendMessagePromise({type:`better_wall_dashboard/music_assistant/players`,entity_id:e}).then(e=>r&&i(Array.isArray(e)?e:[])).catch(()=>void 0);a();let o=window.setInterval(()=>void a(),t?4e3:2e4);return()=>{r=!1,window.clearInterval(o)}},[n,e,t]),r}function US(e){let t=I(e=>Object.keys(e.entities).some(t=>t.startsWith(`media_player.`)&&e.entitiesRegistryDisplay[t]?.platform===`music_assistant`&&e.entities[t]?.attributes.device_class!==`tv`&&e.entities[t]?.state===`playing`)),n=HS(e,!1);return t||n.some(e=>e.state===`playing`)}function WS(){let e=I(e=>OS(e.entities,t=>e.entitiesRegistryDisplay[t]?.platform).join(` `));return(0,v.useMemo)(()=>e.split(` `).filter(Boolean),[e])}var GS=e=>{try{return window.localStorage.getItem(e)}catch{return null}},KS=(e,t)=>{try{window.localStorage.setItem(e,t)}catch{}};function qS(e){let t=`better-wall-dashboard:music-target:${e}`,[n,r]=(0,v.useState)(()=>GS(t));return[n,(0,v.useCallback)(e=>{KS(t,e),r(e)},[t])]}var JS=15e3;function YS(e){let t=id(),[n,r]=(0,v.useState)(ES),[i,a]=(0,v.useState)(!1),[o,s]=(0,v.useState)(null),[c,l]=(0,v.useState)(0),u=(0,v.useCallback)(()=>l(e=>e+1),[]);(0,v.useEffect)(()=>{if(!t||!e)return;let n=!0,i=()=>t.sendMessagePromise({type:`better_wall_dashboard/music_assistant/party`,entity_id:e}).then(e=>n&&r(e)).catch(()=>n&&r(ES));i();let a=window.setInterval(()=>void i(),JS);return()=>{n=!1,window.clearInterval(a)}},[t,e,c]);let d=Y(),f=WS(),p=(0,v.useCallback)(e=>Promise.allSettled(f.filter(t=>e||kS(I.getState().entities[t])).map(t=>e?d(`media_player`,`play_media`,{media_content_type:`dashboard`,media_content_id:`party`},{entity_id:t}):d(`media_player`,`turn_off`,void 0,{entity_id:t}))),[d,f]),m=(0,v.useCallback)(n=>{t&&e&&(a(!0),s(null),t.sendMessagePromise({type:`better_wall_dashboard/music_assistant/set_party`,entity_id:e,...n}).then(e=>{r(t=>({...e,entry_id:t.entry_id})),n.enabled!==void 0&&p(n.enabled&&e.enabled)}).catch(e=>s({code:e?.code===`needs_token`||e?.code===`no_party`?e.code:`failed`,message:e?.message??String(e)})).finally(()=>a(!1)))},[t,e,p]),h=(0,v.useCallback)(e=>m({enabled:e}),[m]),g=(0,v.useCallback)(e=>m({karaoke:e}),[m]);return{party:{available:n.available,enabled:n.enabled,url:n.url,karaoke:n.karaoke??null},entryId:n.entry_id??null,busy:i,error:o,setEnabled:h,setKaraoke:g,refresh:u}}function XS(e,t,n=!1){let r=id(),i=HS(t||void 0,n),a=WS(),[o,s]=qS(e),c=jS(i,o,t),l=YS(t||void 0);return{entity:t,players:i,displays:a,target:c,setTarget:s,command:(0,v.useCallback)((e,n)=>r?.sendMessagePromise({type:`better_wall_dashboard/music_assistant/command`,entity_id:t,command:e,args:n}),[r,t]),...l}}var ZS=4e3;function QS(e,t,n){let r=id(),[i,a]=(0,v.useState)({key:``,queue:MS}),[o,s]=(0,v.useState)(0),c=(0,v.useCallback)(()=>s(e=>e+1),[]),l=`${e}|${t}`;return(0,v.useEffect)(()=>{if(!r||!e||!t||!n)return;let i=!0,o=()=>r.sendMessagePromise({type:`better_wall_dashboard/music_assistant/queue`,entity_id:e,player_id:t}).then(e=>i&&a({key:l,queue:PS(e)})).catch(()=>i&&a({key:l,queue:MS}));o();let s=window.setInterval(()=>void o(),ZS);return()=>{i=!1,window.clearInterval(s)}},[r,e,t,n,o,l]),{queue:i.key===l?i.queue:MS,loaded:i.key===l,refresh:c}}var $S=new Map;function eC(e){let t=id(),[,n]=(0,v.useState)(0),r=e.filter(e=>e.startsWith(`http://`)).filter(e=>!$S.has(e)).join(`
`);return(0,v.useEffect)(()=>{if(!t||!r)return;let e=!0;return t.sendMessagePromise({type:`better_wall_dashboard/music_assistant/images`,urls:r.split(`
`)}).then(t=>{for(let[e,n]of Object.entries(t))$S.set(e,n);e&&n(e=>e+1)}).catch(()=>void 0),()=>{e=!1}},[t,r]),Object.fromEntries(e.map(e=>[e,e.startsWith(`http://`)?$S.get(e)??``:e]))}function tC(e,t,n){let r=Y(),[i,a]=(0,v.useState)({key:``,items:[],failed:!1}),o=n.trim(),s=`${e}|${t}|${o}`;return(0,v.useEffect)(()=>{if(!e)return;let n=!0,i=window.setTimeout(()=>{(o?r(`music_assistant`,`search`,{config_entry_id:e,name:o,media_type:[t],limit:40},void 0,!0).then(e=>TS(e?.response,t)):r(`music_assistant`,`get_library`,{config_entry_id:e,media_type:t,limit:120,order_by:t===`track`?`last_played_desc`:`name`},void 0,!0).then(e=>CS(e?.response,t))).then(e=>n&&a({key:s,items:e,failed:!1})).catch(()=>n&&a({key:s,items:[],failed:!0}))},o?400:0);return()=>{n=!1,window.clearTimeout(i)}},[r,e,t,o,s]),{items:i.key===s?i.items:[],loading:!!e&&i.key!==s,failed:i.key===s&&i.failed}}function nC(e){let t=K(e?.entity_id??void 0),n=sd(),r=eC(e?.image?[e.image]:[]);if(e){if(t){let r=t.attributes,i=g_(r),a=Number(r.volume_level);return{entityId:e.entity_id,name:r.friendly_name??e.name,state:t.state,playing:t.state===`playing`,on:h_(t),title:r.media_title,artist:r.media_artist,album:r.media_album_name,image:i&&i.startsWith(`/`)&&n?n(i):i,volume:Number.isFinite(a)&&r.volume_level!==void 0?a:null,muted:r.is_volume_muted===!0}}return{name:e.name,state:e.state,playing:e.state===`playing`,on:e.powered!==!1&&(e.state!==`idle`||!!e.title),title:e.title??void 0,artist:e.artist??void 0,album:e.album??void 0,image:e.image&&r[e.image]||void 0,volume:e.volume,muted:e.muted}}}var rC=H.div`
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: ${U(.3)};
  scrollbar-width: thin;

  .heading {
    padding: ${U(.6)} ${U(.4)} ${U(.2)};
    font-size: ${U(.85)};
    font-weight: 600;
    color: ${({theme:e})=>e.text.secondary};
  }

  .empty {
    padding: ${U(2)};
    text-align: center;
    color: ${({theme:e})=>e.text.muted};
  }
`,iC=H.div`
  display: flex;
  align-items: center;
  gap: ${U(.4)};
  min-width: 0;
  border-radius: ${U(.9)};
  background: ${({theme:e,$current:t})=>t?e.bubble.header:`transparent`};

  .play {
    flex: 1 1 auto;
    display: flex;
    align-items: center;
    gap: ${U(.8)};
    min-width: 0;
    padding: ${U(.45)} ${U(.5)};
    border-radius: ${U(.9)};
    text-align: left;
    ${({theme:e})=>vf(`transparent`,e.bubble.pressed)}
  }

  .play:disabled {
    opacity: 0.45;
  }

  .thumb {
    flex: 0 0 auto;
    width: ${U(3.2)};
    height: ${U(3.2)};
    border-radius: ${U(.5)};
    object-fit: cover;
    background: ${({theme:e})=>e.bubble.icon};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${U(1.4)};
    color: ${({theme:e,$current:t})=>t?e.colors.accent:e.text.muted};
  }

  .text {
    flex: 1 1 auto;
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .name,
  .by {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .name {
    font-size: ${U(1)};
    font-weight: ${({$current:e})=>e?700:600};
    color: ${({theme:e,$current:t})=>t?e.colors.accent:e.text.primary};
  }

  .by {
    font-size: ${U(.82)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .length {
    flex: 0 0 auto;
    font-size: ${U(.82)};
    font-variant-numeric: tabular-nums;
    color: ${({theme:e})=>e.text.muted};
  }

  /* As wide on every row, so the lengths line up whatever a row offers. */
  .actions {
    flex: 0 0 auto;
    display: ${({$actions:e})=>e?`flex`:`none`};
    justify-content: flex-end;
    gap: ${U(.2)};
    width: ${U(5.8)};
  }

  .action {
    flex: 0 0 auto;
    width: ${U(2.8)};
    height: ${U(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${U(1.25)};
    color: ${({theme:e})=>e.text.secondary};
    ${({theme:e})=>vf(`transparent`,e.bubble.pressed)}
  }
`,aC=({item:e,image:t,current:n,free:r,next:i,actions:a,onPlay:o,onNext:s,onRemove:c})=>{let l=J(),u=z(),d=sd(),[f,p]=(0,v.useState)(!1),m=t&&t.startsWith(`/`)&&d?d(t):t;return(0,C.jsxs)(iC,{$current:n,$actions:a,"aria-current":n||void 0,children:[(0,C.jsxs)(`button`,{type:`button`,className:`play`,disabled:!e.available,onClick:o,"aria-label":`${l(`music_play_from_here`)}: ${e.name}`,children:[n?(0,C.jsx)(`span`,{className:`thumb`,children:(0,C.jsx)(X,{icon:`mdi:equalizer`,color:u.colors.accent})}):m&&!f?(0,C.jsx)(`img`,{className:`thumb`,src:m,alt:``,loading:`lazy`,onError:()=>p(!0)}):(0,C.jsx)(`span`,{className:`thumb`,children:(0,C.jsx)(X,{icon:`mdi:music-note`})}),(0,C.jsxs)(`span`,{className:`text`,children:[(0,C.jsx)(`span`,{className:`name`,children:e.name}),(e.artist||e.album)&&(0,C.jsx)(`span`,{className:`by`,children:[e.artist,e.album].filter(Boolean).join(` · `)})]}),e.duration!==null&&(0,C.jsx)(`span`,{className:`length`,children:b_(e.duration)})]}),(0,C.jsxs)(`span`,{className:`actions`,children:[r&&!i&&(0,C.jsx)(`button`,{type:`button`,className:`action`,"aria-label":l(`music_play_next`),"data-tip":l(`music_play_next`),onClick:s,children:(0,C.jsx)(X,{icon:`mdi:playlist-play`})}),r&&(0,C.jsx)(`button`,{type:`button`,className:`action`,"aria-label":l(`music_remove_from_queue`),"data-tip":l(`music_remove_from_queue`),onClick:c,children:(0,C.jsx)(X,{icon:`mdi:close`})})]})]})},oC=({queue:e,loading:t,onPlay:n,onNext:r,onRemove:i})=>{let a=J(),o=eC(e.items.map(e=>e.image).filter(e=>!!e)),s=e.items.find(t=>t.index===e.currentIndex),c=e.items.filter(e=>e!==s),l=c.find(t=>FS(e,t)),u=t=>(0,C.jsx)(aC,{item:t,image:t.image&&o[t.image]||void 0,current:t===s,free:FS(e,t),next:t===l,actions:l!==void 0,onPlay:()=>n(t),onNext:()=>r(t),onRemove:()=>i(t)},t.id);if(e.items.length===0)return(0,C.jsx)(rC,{children:(0,C.jsx)(`span`,{className:`empty`,children:a(t?`music_loading`:`music_queue_empty`)})});let d=e.currentIndex===null?e.total:e.total-e.currentIndex-1;return(0,C.jsxs)(rC,{"aria-label":a(`music_queue`),children:[s&&(0,C.jsx)(`span`,{className:`heading`,children:a(`media_now_playing`)}),s&&u(s),c.length>0&&(0,C.jsx)(`span`,{className:`heading`,children:a(`music_up_next`,{count:Math.max(d,c.length)})}),c.map(u)]})},sC=H.div`
  flex: 1 1 auto;
  display: grid;
  grid-template-columns: minmax(${U(22)}, 1fr) minmax(0, 2.2fr);
  gap: ${U(1.4)};
  min-height: 0;

  h3 {
    margin: 0 0 ${U(.5)};
    font-size: ${U(1.05)};
    font-weight: 600;
    color: ${({theme:e})=>e.text.secondary};
  }

  .column {
    display: flex;
    flex-direction: column;
    gap: ${U(1)};
    min-width: 0;
    min-height: 0;
    overflow-y: auto;
    scrollbar-width: none;
  }

  .column::-webkit-scrollbar {
    display: none;
  }

  .column > * {
    flex-shrink: 0;
  }

  .now {
    display: flex;
    flex-direction: column;
    gap: ${U(.8)};
    padding: ${U(1)};
    border-radius: ${U(1)};
    background: ${({theme:e})=>e.bubble.background};
  }

  .now .cover {
    width: 100%;
    aspect-ratio: 1;
    max-height: ${U(18)};
    object-fit: cover;
    border-radius: ${U(.8)};
    background: ${({theme:e})=>e.bubble.icon};
  }

  .now .placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${U(4)};
    color: ${({theme:e})=>e.text.muted};
  }

  .now .title {
    font-size: ${U(1.3)};
    font-weight: 700;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .now .artist {
    font-size: ${U(.95)};
    color: ${({theme:e})=>e.text.secondary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .bubbles {
    display: grid;
    gap: ${U(.6)};
  }

  .split {
    position: relative;
    min-width: 0;
  }

  .split:has(.move) > button:first-child {
    padding-right: ${U(3.6)};
  }

  .split > .move {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    width: ${U(3.6)};
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    border: 0;
    border-left: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 0 ${U(1.7)} ${U(1.7)} 0;
    background: none;
    color: ${({theme:e})=>e.text.secondary};
    font-size: ${U(1.2)};
    ${({theme:e})=>vf(e.bubble.hover,e.bubble.pressed)}
  }

  .library {
    display: flex;
    flex-direction: column;
    gap: ${U(.9)};
    min-width: 0;
    min-height: 0;
  }

  .bar {
    display: flex;
    align-items: center;
    gap: ${U(1)};
    flex-wrap: wrap;
  }

  .search {
    flex: 1 1 ${U(16)};
    display: flex;
    align-items: center;
    gap: ${U(.5)};
    height: ${U(3)};
    padding: 0 ${U(1)};
    border-radius: ${U(1.5)};
    background: ${({theme:e})=>e.bubble.background};
    color: ${({theme:e})=>e.text.secondary};
  }

  .search input {
    flex: 1;
    min-width: 0;
    border: 0;
    outline: 0;
    background: none;
    color: ${({theme:e})=>e.text.primary};
    font: inherit;
    font-size: ${U(1)};
  }

  .grid {
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${U(10.5)}, 1fr));
    align-content: start;
    gap: ${U(.9)};
    scrollbar-width: thin;
  }

  .empty {
    grid-column: 1 / -1;
    padding: ${U(2)};
    text-align: center;
    color: ${({theme:e})=>e.text.muted};
  }
`,cC=H.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: ${U(.35)};
  min-width: 0;

  .play {
    display: flex;
    flex-direction: column;
    gap: ${U(.35)};
    min-width: 0;
    padding: ${U(.4)};
    border-radius: ${U(.9)};
    text-align: left;
    ${({theme:e})=>vf(`transparent`,e.bubble.pressed)}
  }

  .art {
    width: 100%;
    aspect-ratio: 1;
    border-radius: ${U(.7)};
    object-fit: cover;
    background: ${({theme:e})=>e.bubble.icon};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${U(2.6)};
    color: ${({theme:e})=>e.text.muted};
  }

  .name,
  .by {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .name {
    font-size: ${U(.95)};
    font-weight: 600;
  }

  .by {
    font-size: ${U(.8)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .add {
    position: absolute;
    top: ${U(.8)};
    right: ${U(.8)};
    width: ${U(2.6)};
    height: ${U(2.6)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${U(1.3)};
    color: #fff;
    background-color: rgba(0, 0, 0, 0.5);
    ${({theme:e})=>vf(`rgba(0, 0, 0, 0.65)`,e.bubble.pressed)}
  }
`,lC={playlist:`mdi:playlist-music`,album:`mdi:album`,artist:`mdi:account-music`,track:`mdi:music-note`,radio:`mdi:radio`},uC={playlist:`music_playlists`,album:`music_albums`,artist:`music_artists`,track:`music_tracks`,radio:`music_radio`},dC=({item:e,kind:t,image:n,onPlay:r})=>{let i=J(),a=sd(),[o,s]=(0,v.useState)(!1),c=n&&n.startsWith(`/`)&&a?a(n):n;return(0,C.jsxs)(cC,{children:[(0,C.jsxs)(`button`,{type:`button`,className:`play`,onClick:()=>r(e,`play`),"aria-label":`${i(`media_play`)}: ${e.name}`,children:[c&&!o?(0,C.jsx)(`img`,{className:`art`,src:c,alt:``,loading:`lazy`,onError:()=>s(!0)}):(0,C.jsx)(`span`,{className:`art`,children:(0,C.jsx)(X,{icon:lC[t]})}),(0,C.jsx)(`span`,{className:`name`,children:e.name}),e.by&&(0,C.jsx)(`span`,{className:`by`,children:e.by})]}),t!==`artist`&&t!==`radio`&&(0,C.jsx)(`button`,{type:`button`,className:`add`,"aria-label":i(`music_add_to_queue`),"data-tip":i(`music_add_to_queue`),onClick:()=>r(e,`add`),children:(0,C.jsx)(X,{icon:`mdi:playlist-plus`})})]})},fC=({player:e,chosen:t,moveable:n,onChoose:r,onMove:i})=>{let a=J(),o=z(),s=e.state===`playing`?e.title??a(`media_play`):e.state===`paused`?a(`media_pause`):e.powered===!1?a(`off`):a(`music_idle`);return(0,C.jsxs)(`div`,{className:`split`,children:[(0,C.jsx)($,{name:e.name,state:s,icon:t?`mdi:speaker-wireless`:e.type===`group`?`mdi:speaker-multiple`:`mdi:speaker`,iconColor:t?o.colors.accent:void 0,active:t||e.state===`playing`,lit:t,trailing:t?(0,C.jsx)(X,{icon:`mdi:check`,color:o.colors.accent}):void 0,onClick:r}),n&&(0,C.jsx)(`button`,{type:`button`,className:`move`,"aria-label":a(`music_move_here`),"data-tip":a(`music_move_here`),onClick:i,children:(0,C.jsx)(X,{icon:`mdi:swap-horizontal`})})]})},pC=({open:e,onClose:t,name:n,music:r})=>{let i=z();return(0,C.jsx)(ap,{open:e,onClose:t,title:n,subtitle:r.target?.name,icon:`mdi:music-box-multiple`,iconColor:i.colors.accent,full:!0,fixedBody:!0,children:(0,C.jsx)(mC,{music:r})})},mC=({music:e})=>{let t=J(),{target:n,players:r,setTarget:i,entryId:a,party:o,refresh:s}=e;(0,v.useEffect)(()=>s(),[s]);let c=nC(n),[l,u]=(0,v.useState)(null),[d,f]=(0,v.useState)(()=>n?.state===`playing`||n?.state===`paused`?`queue`:`playlist`),p=d===`queue`,m=p?`playlist`:d,[h,g]=(0,v.useState)(``),{items:_,loading:y,failed:b}=tC(p?null:a,m,h),{queue:x,loaded:S,refresh:ee}=QS(e.entity||void 0,n?.player_id,p),w=eC(_.map(e=>e.image).filter(e=>!!e)),te=ay(c?.entityId??``,`percent`,``,``),T=(t,r)=>{n&&e.command(`player_queues/play_media`,{queue_id:n.player_id,media:[t.uri],option:r})},ne=(t,n)=>{x.queueId&&e.command(t,{queue_id:x.queueId,...n})?.finally(ee)},E=e=>ne(`player_queues/play_index`,{index:e.id}),re=e=>ne(`player_queues/move_item`,{queue_item_id:e.id,pos_shift:0}),ie=e=>ne(`player_queues/delete_item`,{item_id_or_index:e.id}),ae=t=>{n&&e.command(`player_queues/transfer`,{source_queue_id:n.player_id,target_queue_id:t,auto_play:!0}),i(t)};return(0,C.jsxs)(sC,{children:[(0,C.jsxs)(`div`,{className:`column`,children:[(0,C.jsxs)(`section`,{className:`now`,"aria-label":t(`media_now_playing`),children:[c?.image&&c.image!==l?(0,C.jsx)(`img`,{className:`cover`,src:c.image,alt:``,onError:()=>u(c.image)}):(0,C.jsx)(`span`,{className:`cover placeholder`,children:(0,C.jsx)(X,{icon:`mdi:music`})}),(0,C.jsx)(`span`,{className:`title`,children:c?.on&&c.title?c.title:t(`media_nothing`)}),c?.on&&(c.artist||c.album)&&(0,C.jsx)(`span`,{className:`artist`,children:[c.artist,c.album].filter(Boolean).join(` · `)}),c?.entityId?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(sv,{entityId:c.on?c.entityId:void 0,seekable:!0}),(0,C.jsx)(av,{entityId:c.entityId,full:!0}),te.volume.level!==null&&(0,C.jsx)(vS,{entityId:c.entityId,volume:te.volume})]}):c&&(0,C.jsx)(VS,{music:e,now:c,volume:!0})]}),o.available&&(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h3`,{children:t(`music_party`)}),(0,C.jsx)(zS,{party:o,busy:e.busy,error:e.error,setEnabled:e.setEnabled,setKaraoke:e.setKaraoke,displays:e.displays})]}),(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h3`,{children:t(`music_play_on`)}),(0,C.jsx)(`div`,{className:`bubbles`,children:r.map(e=>(0,C.jsx)(fC,{player:e,chosen:e.player_id===n?.player_id,moveable:e.player_id!==n?.player_id&&n?.state===`playing`,onChoose:()=>i(e.player_id),onMove:()=>ae(e.player_id)},e.player_id))})]})]}),(0,C.jsxs)(`div`,{className:`library`,children:[(0,C.jsxs)(`div`,{className:`bar`,children:[(0,C.jsx)(Up,{label:t(`music_library`),value:d,options:[{value:`queue`,label:t(`music_queue`)},...bS.map(e=>({value:e,label:t(uC[e])}))],onChange:f}),!p&&(0,C.jsxs)(`label`,{className:`search`,children:[(0,C.jsx)(X,{icon:`mdi:magnify`}),(0,C.jsx)(`input`,{type:`search`,value:h,placeholder:t(`music_search`),onChange:e=>g(e.target.value)})]})]}),p?(0,C.jsx)(oC,{queue:x,loading:!S,onPlay:E,onNext:re,onRemove:ie}):(0,C.jsxs)(`div`,{className:`grid`,children:[_.map(e=>(0,C.jsx)(dC,{item:e,kind:m,image:e.image&&(w[e.image]||void 0),onPlay:T},e.uri)),!a&&(0,C.jsx)(`span`,{className:`empty`,children:t(`not_found`)}),a&&y&&_.length===0&&(0,C.jsx)(`span`,{className:`empty`,children:t(`music_loading`)}),a&&!y&&b&&(0,C.jsx)(`span`,{className:`empty`,children:t(`music_failed`)}),a&&!y&&!b&&_.length===0&&(0,C.jsx)(`span`,{className:`empty`,children:t(`music_nothing_found`)})]})]})]})},hC=(0,v.memo)(pC),gC=H.div`
  display: grid;
  grid-template-columns: ${U(24)} minmax(0, 1fr);
  gap: ${U(1.6)};
  align-items: start;

  .code {
    width: ${U(24)};
    height: ${U(24)};
    padding: ${U(1)};
    border-radius: ${U(1.2)};
    background: ${({theme:e})=>e.bubble.background};
    box-sizing: border-box;
  }

  .words {
    display: flex;
    flex-direction: column;
    gap: ${U(.8)};
    min-width: 0;
  }

  .lead {
    font-size: ${U(1.5)};
    font-weight: 700;
  }

  .hint {
    font-size: ${U(.95)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .link {
    font-size: ${U(.8)};
    color: ${({theme:e})=>e.text.muted};
    word-break: break-all;
  }
`,_C=(0,v.memo)(({open:e,onClose:t,title:n,party:r,...i})=>{let a=J(),o=z();return(0,C.jsx)(ap,{open:e,onClose:t,title:n,icon:`mdi:party-popper`,iconColor:o.colors.warm,width:60,children:(0,C.jsxs)(gC,{children:[(0,C.jsx)(`div`,{className:`code`,children:r.url&&(0,C.jsx)(hS,{payload:r.url,icon:`mdi:party-popper`})}),(0,C.jsxs)(`div`,{className:`words`,children:[(0,C.jsx)(`span`,{className:`lead`,children:a(`music_party_scan`)}),(0,C.jsx)(`span`,{className:`hint`,children:a(`music_party_scan_hint`)}),r.url&&(0,C.jsx)(`span`,{className:`link`,children:r.url}),(0,C.jsx)(zS,{party:r,...i,code:!1})]})]})})}),vC=H(wf)`
  /* Asked how big it came out, in units (one to the em): see the end. */
  container-type: size;
  font-size: ${U(1)};
  cursor: pointer;
  ${({theme:e})=>yf(e.bubble.hover)}

  &:focus-visible {
    outline: 2px solid ${({theme:e})=>e.colors.accent};
  }

  /* The album art behind it all, darkened toward the text at the foot, as the media tile's. */
  .art {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.9;
    pointer-events: none;
  }

  .shade {
    position: absolute;
    inset: 0;
    background: linear-gradient(to bottom, rgba(0, 0, 0, 0.35) 0%, rgba(0, 0, 0, 0) 28%, rgba(0, 0, 0, 0.55) 55%, rgba(0, 0, 0, 0.85) 100%);
    pointer-events: none;
  }

  .body {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: ${U(.6)};
    height: 100%;
    padding: ${U(.8)};
    box-sizing: border-box;
  }

  .top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: ${U(.5)};
    min-height: 0;
  }

  .chip {
    display: flex;
    align-items: center;
    gap: ${U(.45)};
    height: ${U(2.8)};
    min-width: 0;
    padding: 0 ${U(1)} 0 ${U(.8)};
    border-radius: ${U(1.4)};
    font-size: ${U(.95)};
    font-weight: 600;
    white-space: nowrap;
    background-color: rgba(0, 0, 0, 0.3);
    box-shadow: inset 0 0 0 1px ${({theme:e})=>e.bubble.header};
  }

  .chip span {
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .chip > svg {
    flex: none;
    font-size: ${U(1.2)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .right {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: ${U(.5)};
    min-height: 0;
  }

  /* The party's join code on the tile itself, to be scanned from the tile. */
  .party {
    width: ${U(9)};
    height: ${U(9)};
    padding: ${U(.6)};
    border-radius: ${U(1)};
    box-sizing: border-box;
    background-color: rgba(0, 0, 0, 0.55);
    box-shadow: inset 0 0 0 1px ${({theme:e})=>e.colors.warm};
    ${({theme:e})=>vf(`rgba(0, 0, 0, 0.7)`,e.bubble.pressed)}
  }

  .party .icon {
    display: none;
  }

  .info {
    margin-top: auto;
    display: flex;
    flex-direction: column;
    gap: ${U(.3)};
    min-width: 0;
    text-shadow: 0 1px ${U(.4)} rgba(0, 0, 0, 0.5);
  }

  .info > span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .title {
    font-size: ${U(1.05)};
    font-weight: 600;
  }

  .status {
    font-size: ${U(.95)};
    color: ${({theme:e})=>e.text.secondary};
  }

  /* Smaller, the code goes to a button, then the time line. Last, so they win. */
  @container (height < 19em) {
    .party {
      width: ${U(6)};
      height: ${U(6)};
      padding: ${U(.4)};
    }
  }

  @container (height < 14em) {
    .timeline {
      display: none;
    }
  }

  /* Too low for a code beside the track: a button that shows it large. */
  @container (height < 17em) {
    .party {
      width: ${U(2.8)};
      height: ${U(2.8)};
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: ${U(1.35)};
      color: ${({theme:e})=>e.colors.warm};
    }

    .party .qr {
      display: none;
    }

    .party .icon {
      display: flex;
    }
  }

  @container (width < 15em) {
    .chip .volume {
      display: none;
    }
  }
`,yC=(0,v.memo)(({tile:e})=>{let t=J(),n=z(),[r,i]=(0,v.useState)(!1),[a,o]=(0,v.useState)(!1),s=XS(e.id,e.entity,r),{target:c,party:l}=s,u=nC(c),d=ay(u?.entityId??``,`percent`,``,``),[f,p]=(0,v.useState)(null),m=e.name||t(`tile_music_assistant`),h=!!u?.on,g=h?u?.image:void 0,_=h&&u?.title?u.title:m,y=h&&u?.title?[u.artist,u.album].filter(Boolean).join(` · `):t(c?`media_nothing`:`music_no_players`),b=u?.entityId?d.volume.level===null?null:d.volume.text:u?.volume==null?null:`${Math.round(u.volume*100)} %`,x=l.enabled&&l.url;return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(vC,{"data-on":u?.playing,"data-press":!0,style:{"--on-color":n.colors.accent},role:`button`,tabIndex:0,"aria-label":m,onClick:e=>{Xd(e,`button`)||i(!0)},onKeyDown:e=>{e.target!==e.currentTarget||e.key!==`Enter`&&e.key!==` `||(e.preventDefault(),i(!0))},children:[g&&g!==f&&(0,C.jsx)(`img`,{className:`art`,src:g,alt:``,onError:()=>p(g)}),g&&g!==f&&(0,C.jsx)(`div`,{className:`shade`}),(0,C.jsxs)(`div`,{className:`body`,children:[(0,C.jsxs)(`div`,{className:`top`,children:[(0,C.jsxs)(`span`,{className:`chip`,"data-tip":t(`music_play_on`),children:[(0,C.jsx)(X,{icon:`mdi:speaker-wireless`}),(0,C.jsx)(`span`,{children:c?.name??m}),b&&(0,C.jsxs)(`span`,{className:`volume`,children:[`· `,u?.muted?t(`media_muted`):b]})]}),x&&(0,C.jsx)(`span`,{className:`right`,children:(0,C.jsxs)(`button`,{type:`button`,className:`party`,"aria-label":t(`music_party_code`),"data-tip":t(`music_party_code`),onClick:()=>o(!0),children:[(0,C.jsx)(`span`,{className:`qr`,children:(0,C.jsx)(hS,{payload:l.url,icon:`mdi:party-popper`})}),(0,C.jsx)(X,{className:`icon`,icon:`mdi:qrcode`})]})})]}),(0,C.jsxs)(`div`,{className:`info`,children:[(0,C.jsx)(`span`,{className:`title`,children:_}),(0,C.jsx)(`span`,{className:`status`,children:y})]}),u?.entityId?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(sv,{className:`timeline`,entityId:h?u.entityId:void 0}),(0,C.jsx)(av,{className:`controls`,entityId:u.entityId})]}):u&&(0,C.jsx)(VS,{className:`controls`,music:s,now:u})]})]}),(0,C.jsx)(hC,{open:r,onClose:()=>i(!1),name:m,music:s}),(0,C.jsx)(_C,{open:a&&!!l.url,onClose:()=>o(!1),title:t(`music_party`),party:l,busy:s.busy,error:s.error,setEnabled:s.setEnabled,setKaraoke:s.setKaraoke,displays:s.displays})]})}),bC=H(wf)`
  /* Asked how big it came out, in units (one to the em): see the end. */
  container-type: size;
  font-size: ${U(1)};
  cursor: pointer;
  ${({theme:e})=>yf(e.bubble.hover)}
  /* A double tap opens the code large: not a zoom. */
  touch-action: manipulation;

  &:focus-visible {
    outline: 2px solid ${({theme:e})=>e.colors.accent};
  }

  .body {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: ${U(.5)};
    height: 100%;
    padding: ${U(.8)};
    box-sizing: border-box;
  }

  /* Off: a button, as the entity tile is one. */
  .icon {
    width: ${U(2.8)};
    height: ${U(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${U(1.4)};
    background: ${({theme:e})=>e.bubble.icon};
    color: ${({theme:e})=>e.text.secondary};
  }

  &[data-on='true'] .icon {
    background: color-mix(in srgb, var(--on-color) 22%, transparent);
    color: var(--on-color);
  }

  .text {
    margin-top: auto;
    display: flex;
    flex-direction: column;
    gap: ${U(.2)};
    min-width: 0;
  }

  .text > span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .name {
    font-size: ${U(1.05)};
    font-weight: 600;
  }

  .state {
    font-size: ${U(.95)};
    color: ${({theme:e})=>e.text.secondary};
  }

  /* On: the join code, as large as the tile allows, over a line saying what it is. */
  .code {
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .code > span {
    height: 100%;
    max-width: 100%;
    aspect-ratio: 1;
  }

  .scan {
    font-size: ${U(.9)};
    font-weight: 600;
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  @container (height < 10em) {
    .body {
      padding: ${U(.5)};
    }

    .scan {
      display: none;
    }
  }
`,xC=(0,v.memo)(({tile:e})=>{let t=J(),n=z(),{party:r,busy:i,error:a,setEnabled:o,setKaraoke:s}=YS(e.entity||void 0),c=WS(),l=US(e.entity||void 0),[u,d]=(0,v.useState)(!1),f=e.name||t(`music_party`),p=r.enabled&&!!r.url,m=Ef(()=>{r.available&&!i&&o(!r.enabled)},()=>p&&d(!0));if(!p&&!l&&e.options.hide_when_idle===!0)return null;let h=r.available?i?t(`music_party_switching`):a?.code===`needs_token`?t(`music_party_needs_token`):t(a?`music_party_failed`:`off`):t(`music_party_no_plugin`);return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(bC,{"data-on":p,"data-press":!0,style:{"--on-color":n.colors.warm},role:`button`,tabIndex:0,"aria-label":t(p?`music_party_stop`:`music_party_start`),"data-tip":t(p?`music_party_stop`:`music_party_start`),onClick:m,onKeyDown:e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),p?d(!0):m())},children:(0,C.jsx)(`div`,{className:`body`,children:p?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`div`,{className:`code`,children:(0,C.jsx)(`span`,{children:(0,C.jsx)(hS,{payload:r.url,icon:`mdi:party-popper`})})}),(0,C.jsx)(`span`,{className:`scan`,children:t(i?`music_party_switching`:`music_party_scan`)})]}):(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`span`,{className:`icon`,children:(0,C.jsx)(X,{icon:e.icon||`mdi:party-popper`})}),(0,C.jsxs)(`span`,{className:`text`,children:[(0,C.jsx)(`span`,{className:`name`,children:f}),(0,C.jsx)(`span`,{className:`state`,children:h})]})]})})}),(0,C.jsx)(_C,{open:u&&p,onClose:()=>d(!1),title:f,party:r,busy:i,error:a,setEnabled:o,setKaraoke:s,displays:c})]})}),SC=[{type:`entity`,label:`tile_entity`,description:`tile_entity_hint`,icon:`mdi:gesture-tap-button`,component:Op,needsEntity:!0,domains:ld,size:[1,1]},{type:`sensor`,label:`tile_sensor`,description:`tile_sensor_hint`,icon:`mdi:chart-bell-curve-cumulative`,component:em,needsEntity:!0,domains:[`sensor`,`input_number`,`number`,`counter`],pickerEntities:e=>Object.keys(e).filter(t=>$d(t,e[t])),size:[2,1]},{type:`cover`,label:`tile_cover`,description:`tile_cover_hint`,icon:`mdi:window-shutter`,component:zm,needsEntity:!0,domains:[`cover`],size:[2,1]},{type:`better_lighting`,label:`tile_better_lighting`,description:`tile_better_lighting_hint`,icon:`mdi:lightbulb-group`,component:pm,needsEntity:!0,domains:[`light`],size:[2,2],integration:`better_lighting`,pickerIntegration:`better_lighting`},{type:`adaptive_cover`,label:`tile_adaptive_cover`,description:`tile_adaptive_cover_hint`,icon:`mdi:window-shutter-auto`,component:$h,needsEntity:!0,domains:[`cover`],size:[2,2],integration:`adaptive_cover_pro`,pickerEntities:ef},{type:`media`,label:`tile_media`,description:`tile_media_hint`,icon:`mdi:multimedia`,component:Py,needsEntity:!0,domains:[`media_player`],size:[2,2]},{type:`intercom`,label:`tile_intercom`,description:`tile_intercom_hint`,icon:`mdi:doorbell-video`,component:pb,needsEntity:!0,domains:[`camera`],size:[2,2],integration:`fermax_blue`,pickerIntegration:`fermax_blue`}],CC=(e,t)=>Object.keys(e).filter(n=>{let r=e[n].attributes.options;return n.startsWith(`sensor.`)&&t(n)===`homeconnect_ws`&&Array.isArray(r)&&r.includes(`run`)&&r.includes(`finished`)}),wC=e=>t=>Object.keys(t).filter(n=>n.startsWith(`sensor.`)&&Wb(t[n].attributes)&&(t[n].attributes.kind??`dishwasher`)===e),TC=(e,t,n)=>({type:e,label:`tile_${e}`,description:`tile_${e}_hint`,icon:t,component:n,needsEntity:!0,domains:[`sensor`],size:[1,1],integration:[bb,zb],pickerEntities:(t,n)=>[...CC(t,n),...wC(e)(t)]});SC.push(TC(`dishwasher`,`mdi:dishwasher`,Sx),TC(`washer`,`mdi:washing-machine`,Cx),TC(`dryer`,`mdi:tumble-dryer`,wx),{type:`music_assistant`,label:`tile_music_assistant`,description:`tile_music_assistant_hint`,icon:`mdi:music-box-multiple`,component:yC,needsEntity:!0,domains:[`media_player`],size:[2,2],integration:yS,pickerIntegration:yS},{type:`music_party`,label:`tile_music_party`,description:`tile_music_party_hint`,icon:`mdi:party-popper`,component:xC,needsEntity:!0,domains:[`media_player`],size:[1,1],integration:yS,pickerIntegration:yS});var EC=Object.fromEntries(SC.map(e=>[e.type,e])),DC=(0,v.memo)(({tile:e,place:t})=>{let n=EC[e.type]?.component;return n?(0,C.jsx)(`div`,{"data-tile":!0,style:{gridColumn:`${t.column+1} / span ${t.w}`,gridRow:`${t.row+1} / span ${t.h}`,minWidth:0,minHeight:0},children:(0,C.jsx)(n,{tile:e})}):null});function OC(e,t,n){let r=new Set,i=(e,t,n,i)=>{for(let a=t;a<t+i;a++)for(let t=e;t<e+n;t++)if(r.has(`${t},${a}`))return!1;return!0},a=0;return e.map(e=>{let o=Math.max(1,Math.min(t,e.w)),s=a;for(;!i(s%t,Math.floor(s/t),o,1)||s%t>t-o;)s++;let c=s%t,l=Math.floor(s/t),u=Math.max(1,Math.min(e.h,n-l));for(;u>1&&!i(c,l,o,u);)u--;for(let e=l;e<l+u;e++)for(let t=c;t<c+o;t++)r.add(`${t},${e}`);return a=s,{column:c,row:l,w:o,h:u}})}var kC=H.div`
  container-type: size;
  min-width: 0;
  min-height: 0;
  width: 100%;
  height: 100%;
`,AC=H.div`
  --gap: ${U(.55)};
  display: grid;
  gap: var(--gap);
  width: 100%;
  height: 100%;
  ${({$columns:e,$rows:t,$square:n})=>{if(!n)return`
        grid-template-columns: repeat(${e}, minmax(0, 1fr));
        grid-template-rows: repeat(${t}, minmax(0, 1fr));
      `;let r=`min((100cqw - (${e-1}) * var(--gap)) / ${e}, (100cqh - (${t-1}) * var(--gap)) / ${t})`;return`
      grid-template-columns: repeat(${e}, var(--cell-w, ${r}));
      grid-template-rows: repeat(${t}, var(--cell-h, ${r}));
      justify-content: start;
      align-content: start;
    `}}
`,jC=(0,v.memo)(({tiles:e,columns:t,rows:n,square:r})=>{let i=(0,v.useMemo)(()=>OC(e,t,n),[e,t,n]);return(0,C.jsx)(kC,{"data-cell-grid":r?``:void 0,"data-columns":t,"data-rows":n,children:(0,C.jsx)(AC,{$columns:t,$rows:n,$square:r,children:e.map((e,t)=>(0,C.jsx)(DC,{tile:e,place:i[t]},e.id))})})}),MC=H.section`
  display: grid;
  grid-template-rows: ${({$headed:e})=>e?`${U(2.6)} minmax(0, 1fr)`:`minmax(0, 1fr)`};
  row-gap: ${U(.4)};
  min-width: 0;
  min-height: 0;
`,NC=H.header`
  display: flex;
  align-items: center;
  min-width: 0;
  padding: 0 ${U(.3)};

  /* One gap throughout: icon, name, rule and readings as evenly apart as
     the readings are from their dots. */
  .icon {
    font-size: ${U(1.35)};
    margin-right: ${U(.9)};
  }

  h2 {
    margin: 0 ${U(.9)} 0 0;
    font-size: ${U(1.2)};
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* The tiles' glass, as far as a thin line can carry it: a tint a little
     stronger than theirs, their hairline edge and top highlight. */
  .line,
  .dot {
    height: ${U(.5)};
    border-radius: ${U(.5)};
    box-sizing: border-box;
    background: linear-gradient(to bottom, rgba(255, 255, 255, 0.09), rgba(255, 255, 255, 0.05));
    border: 1px solid rgba(255, 255, 255, 0.06);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.07);
  }

  /* Kept clear of the first reading by that reading's own margin, the same
     gap as either side of a dot; without readings it runs to the end. */
  .line {
    flex: 1;
    min-width: ${U(1)};
  }

  /* Between two readings: the rule again, as a dot. */
  .dot {
    flex: none;
    width: ${U(.5)};
    margin-left: ${U(.9)};
  }
`,PC=H.span`
  display: inline-flex;
  align-items: center;
  gap: ${U(.3)};
  font-size: ${U(.95)};
  white-space: nowrap;
  margin-left: ${U(.9)};
  color: ${({theme:e})=>e.text.primary};

  .reading-icon {
    font-size: ${U(.95)};
  }
`,FC=({iso:e})=>{let t=q(),n=Wp(6e4),r=new Date(e),i=Z(r,t,n);return(0,C.jsx)(`span`,{"data-tip":r.toLocaleString(t,{weekday:`short`,day:`numeric`,month:`short`,hour:`2-digit`,minute:`2-digit`}),children:i.charAt(0).toLocaleUpperCase(t)+i.slice(1)})},IC=({entityId:e,icon:t})=>{let n=K(e),r=ad(e),i=q(),a=n?.attributes.device_class,o=t||n?.attributes.icon||(a===`temperature`?`mdi:thermometer`:a===`humidity`?`mdi:water`:a===`timestamp`?`mdi:clock-outline`:`mdi:information-outline`),s=a===`timestamp`&&n&&Number.isFinite(Date.parse(n.state));return(0,C.jsxs)(PC,{children:[(0,C.jsx)(X,{className:`reading-icon`,icon:o}),s?(0,C.jsx)(FC,{iso:n.state}):cf(n?.state,n?.attributes.unit_of_measurement,i,r)]})},LC=(0,v.memo)(({section:e})=>{let t=!!(e.name||e.icon||e.status.length);return(0,C.jsxs)(MC,{$headed:t,children:[t&&(0,C.jsxs)(NC,{children:[e.icon&&(0,C.jsx)(X,{className:`icon`,icon:e.icon}),e.name&&(0,C.jsx)(`h2`,{children:e.name}),(0,C.jsx)(`span`,{className:`line`}),e.status.map((t,n)=>(0,C.jsxs)(v.Fragment,{children:[n>0&&(0,C.jsx)(`span`,{className:`dot`}),(0,C.jsx)(IC,{entityId:t,icon:e.status_icons?.[t]})]},t))]}),(0,C.jsx)(jC,{tiles:e.tiles,columns:e.columns,rows:e.rows,square:e.square})]})}),RC=H.div`
  display: grid;
  grid-template-columns: ${({$columns:e})=>e};
  grid-template-rows: ${({$rows:e})=>e};
  gap: ${U(.9)};
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  /* Back in from the swiper's faded edge; see PageSwiper. */
  padding: 0 ${U(1.1)};
`,zC=e=>e.map(e=>`minmax(0, ${e}fr)`).join(` `),BC=(0,v.memo)(({page:e})=>(0,C.jsx)(RC,{$columns:zC(e.columns),$rows:zC(e.rows),children:e.sections.map(e=>(0,C.jsx)(LC,{section:e},e.id))})),VC=H.div`
  display: grid;
  grid-template-rows: minmax(0, 1fr) auto;
  min-height: 0;
  min-width: 0;
`,HC=U(1.1),UC=H.div`
  margin: 0 calc(-1 * ${HC});
  mask-image: linear-gradient(to right, transparent, black ${HC}, black calc(100% - ${HC}), transparent);
  -webkit-mask-image: linear-gradient(to right, transparent, black ${HC}, black calc(100% - ${HC}), transparent);

  display: flex;
  overflow-x: auto;
  overflow-y: hidden;
  scroll-snap-type: x mandatory;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
  min-height: 0;

  &::-webkit-scrollbar {
    display: none;
  }

  > * {
    flex: 0 0 100%;
    width: 100%;
    height: 100%;
    scroll-snap-align: start;
    scroll-snap-stop: always;
  }
`,WC=`round(nearest, calc(var(--u) * 0.6), 2px)`,GC=H.div`
  display: flex;
  justify-content: center;
  height: ${U(1.6)};
  align-items: center;

  button {
    width: ${U(1.2)};
    height: ${U(1.6)};
    display: flex;
    align-items: center;
    justify-content: center;
  }

  button::after {
    content: '';
    width: ${WC};
    height: ${WC};
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.45);
    /* An empty ring: the hole reaches to within a sixth of the edge. */
    --dot-hole: 70%;
    mask-image: radial-gradient(circle closest-side, transparent var(--dot-hole), #000 calc(var(--dot-hole) + 0.5px));
    -webkit-mask-image: radial-gradient(circle closest-side, transparent var(--dot-hole), #000 calc(var(--dot-hole) + 0.5px));
    transition:
      --dot-hole 0.4s cubic-bezier(0.4, 0, 0.2, 1),
      background-color 0.4s ease;
  }

  /* No hole at all: completely filled. Past zero, or the mask's own edge
     leaves a pinhole in the middle. */
  button[aria-current='true']::after {
    --dot-hole: -10%;
    background: ${({theme:e})=>e.colors.accent};
  }
`,KC=(0,v.memo)(({pages:e})=>{let t=(0,v.useRef)(null),[n,r]=(0,v.useState)(0);Zd(t,e.length),(0,v.useEffect)(()=>{let e=t.current;if(!e)return;let n=0,i=()=>{cancelAnimationFrame(n),n=requestAnimationFrame(()=>{let t=Math.round(e.scrollLeft/Math.max(1,e.clientWidth));r(e=>e===t?e:t)})};return e.addEventListener(`scroll`,i,{passive:!0}),()=>{e.removeEventListener(`scroll`,i),cancelAnimationFrame(n)}},[]),(0,v.useLayoutEffect)(()=>{let e=t.current;if(!e)return;let n=()=>{let t=Kd([...e.querySelectorAll(`[data-cell-grid]`)].map(e=>{let t=e.clientWidth,n=e.clientHeight,r=e.firstElementChild;return{width:t,height:n,gap:r&&parseFloat(getComputedStyle(r).columnGap)||0,columns:Number(e.dataset.columns),rows:Number(e.dataset.rows)}}));t?(e.style.setProperty(`--cell-w`,`${t.width}px`),e.style.setProperty(`--cell-h`,`${t.height}px`)):(e.style.removeProperty(`--cell-w`),e.style.removeProperty(`--cell-h`))};n();let r=new ResizeObserver(n);return r.observe(e),()=>r.disconnect()},[e]);let i=e=>{let n=t.current;n?.scrollTo({left:e*n.clientWidth,behavior:`smooth`})},{focusPage:a}=Wd();return(0,v.useEffect)(()=>{let e=t.current;a!==void 0&&e&&e.scrollTo({left:a*e.clientWidth,behavior:`smooth`})},[a]),(0,C.jsxs)(VC,{children:[(0,C.jsx)(UC,{ref:t,children:e.map(e=>(0,C.jsx)(BC,{page:e},e.id))}),(0,C.jsx)(GC,{children:e.length>1&&e.map((e,t)=>(0,C.jsx)(`button`,{type:`button`,"aria-label":`${t+1}`,"aria-current":t===n,onClick:()=>i(t)},e.id))})]})}),qC=H.nav`
  display: grid;
  grid-template-columns: repeat(${({$count:e})=>e}, minmax(0, 1fr));
  column-gap: ${U(.7)};
  height: ${U(3.2)};
`,JC=H.button`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  min-width: 0;
  padding: 0 ${U(1)} 0 ${U(3.4)};
  ${Sf}
  ${Cf}
  font-size: ${U(1.15)};

  .icon {
    position: absolute;
    left: ${U(1.4)};
    font-size: ${U(1.8)};
  }

  .name {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`,YC=H.p`
  color: ${({theme:e})=>e.text.secondary};
  text-align: center;
  padding: ${U(2)} 0;
`,XC=H.div`
  height: ${({$rows:e})=>U(e*8)};
  max-height: 60dvh;
`,ZC=({button:e})=>{let t=J();if(!e.tiles.length)return(0,C.jsx)(YC,{children:t(`empty_popup`)});let n=e.tiles.reduce((e,t)=>e+t.w*t.h,0),r=Math.max(1,Math.ceil(n/e.columns));return(0,C.jsx)(XC,{$rows:r,children:(0,C.jsx)(jC,{tiles:e.tiles,columns:e.columns,rows:r,square:!1})})},QC=({button:e,open:t,onClose:n})=>(0,C.jsx)(ap,{open:t,onClose:n,title:e.name,icon:e.icon,width:Math.max(50,e.columns*14),children:(0,C.jsx)(ZC,{button:e})}),$C=({button:e,open:t,onClose:n})=>{let r=J(),i=Qy(e.entity||void 0),a=$y(i,e.open_on_ring!==!1);return i.entities?(0,C.jsx)(lb,{open:t||a.shown,onClose:()=>{a.close(),n()},entities:i.entities,name:e.name||i.name||i.entities.camera,subtitle:i.state,ringing:i.ringing,hide:Ky(e.intercom_hide)}):(0,C.jsx)(ap,{open:t,onClose:n,title:e.name,icon:e.icon,children:(0,C.jsx)(YC,{children:r(`not_found`)})})},ew=({button:e,open:t,onClose:n})=>{let r=J(),i=XS(e.id,e.entity??``);return e.entity?(0,C.jsx)(hC,{open:t,onClose:n,name:e.name||r(`tile_music_assistant`),music:i}):(0,C.jsx)(ap,{open:t,onClose:n,title:e.name,icon:e.icon,children:(0,C.jsx)(YC,{children:r(`not_found`)})})},tw=(0,v.memo)(({buttons:e})=>{let[t,n]=(0,v.useState)(null),r=(0,v.useCallback)(()=>n(null),[]);return e.length?(0,C.jsxs)(qC,{$count:e.length,"data-bounce":!0,children:[e.map(e=>(0,C.jsxs)(JC,{type:`button`,onClick:()=>n(e.id),children:[e.icon&&(0,C.jsx)(X,{className:`icon`,icon:e.icon}),(0,C.jsx)(`span`,{className:`name`,children:e.name})]},e.id)),e.map(e=>{let n=e.opens===`intercom`?$C:e.opens===`music_assistant`?ew:QC;return(0,C.jsx)(n,{button:e,open:t===e.id,onClose:r},e.id)})]}):null}),nw=H.main`
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  display: grid;
  grid-template-rows: minmax(0, 1fr) auto;
  row-gap: ${U(.6)};
`,rw=()=>{let e=Gd();return(0,C.jsxs)(nw,{children:[(0,C.jsx)(KC,{pages:e.pages}),(0,C.jsx)(tw,{buttons:e.buttons})]})},iw=H(H.div`
  position: relative;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  border-radius: ${U(1.2)};
  ${xf}
  padding: ${U(1)};
  display: flex;
  overflow: hidden;
`)`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: auto minmax(0, 1fr) auto;
  grid-template-areas:
    'header'
    'body'
    'footer';
  padding: ${U(.9)} ${U(1.1)} ${U(.6)};

  [data-orientation='portrait'] & {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr) auto;
    grid-template-areas:
      'header right'
      'left right'
      'left footer';
    column-gap: ${U(1.4)};
  }
`,aw=H.div`
  grid-area: body;
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;

  /* In portrait both columns are the band's own grid items. */
  [data-orientation='portrait'] & {
    display: contents;
  }
`,ow=H.div`
  display: contents;

  [data-orientation='portrait'] & {
    grid-area: ${({$side:e})=>e};
    display: flex;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    /* The left column alone sets the band's height. The right one is sized
       to contribute nothing, then stretched to what the left one made, and
       its calendar scrolls within that. */
    ${({$side:e})=>e===`right`?`contain: size;`:``}
  }
`,sw=H.div`
  grid-area: ${({$area:e})=>e};
  min-width: 0;
  /* Every block keeps its content's height; the calendar alone gives way. */
  flex: none;

  /* Spaced from the next only when something in it shows: a block hidden by
     its settings still holds its popup, closed, and was not empty -- its
     spacing doubled the gap where it had been. */
  &:has(> :not(dialog)) {
    padding-bottom: ${U(.6)};
  }

  /* The calendar takes the space that is left and scrolls within it. */
  &[data-area='calendar'] {
    flex: 1 1 0;
    min-height: 0;
    display: flex;
    flex-direction: column;
  }

  /* Its own block, set apart from the quick actions above it. */
  &[data-area='calendar']:has(> :not(dialog)) {
    margin-top: ${U(.6)};
  }

  /* The last block sits on the card's own padding, not on its own too. */
  &[data-area='footer'] {
    padding-bottom: 0;
  }

  [data-orientation='portrait'] &[data-area='footer'] {
    align-self: end;
  }
`,cw=H.h3`
  margin: ${U(.5)} 0 ${U(.2)} ${U(.2)};
  font-size: ${U(1.2)};
  font-weight: 600;
`,lw=H.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
  line-height: 1;
  font-weight: 300;
`,uw=H.p`
  font-size: ${U(6.4)};
  letter-spacing: -0.02em;
  margin-left: -0.04em;
`,dw=H.span`
  font-size: 0.42em;
  margin-left: 0.08em;
  color: ${({theme:e})=>e.text.secondary};
  font-variant-numeric: tabular-nums;
`,fw=H.p`
  font-size: ${U(2.05)};
  margin-top: ${U(.35)};
  padding-left: ${U(.1)};
  white-space: nowrap;
`,pw=({timeProps:e,seconds:t=!1})=>{let n=new Date(Wp(t?1e3:6e4)),r=q();return(0,C.jsxs)(lw,{children:[(0,C.jsx)(`div`,{...e,children:(0,C.jsxs)(uw,{children:[df(n,r),t&&(0,C.jsx)(dw,{children:String(n.getSeconds()).padStart(2,`0`)})]})}),(0,C.jsx)(fw,{children:ff(n,r)})]})},mw=ed`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,hw=H.div`
  width: ${U(8.8)};
  height: ${U(8.8)};
  flex: none;

  svg {
    display: block;
    width: 100%;
    height: 100%;
    overflow: visible;
  }

  /* Each hand turns about the dial's centre, forever, at its own speed. */
  .hand {
    transform-box: view-box;
    transform-origin: 50px 50px;
    animation-name: ${mw};
    animation-timing-function: linear;
    animation-iteration-count: infinite;
  }
`,gw=(e,t)=>{let n=e*2*Math.PI;return{x:50+t*Math.sin(n),y:50-t*Math.cos(n)}},_w=({period:e,into:t,length:n,width:r,tail:i=7,color:a,shadow:o})=>(0,C.jsx)(`g`,{filter:`url(#${o})`,children:(0,C.jsx)(`g`,{className:`hand`,style:{animationDuration:`${e}s`,animationDelay:`-${t}s`},children:(0,C.jsx)(`line`,{x1:50,y1:50+i,x2:50,y2:50-n,stroke:a,strokeWidth:r,strokeLinecap:`round`})})}),vw=({timeProps:e,seconds:t=!1})=>{let n=Wp(6e5),r=`clock-shadow-${(0,v.useId)().replace(/[^\w-]/g,``)}`,i=new Date(n),a=i.getSeconds()+i.getMilliseconds()/1e3,o=i.getMinutes()*60+a,s=i.getHours()%12*3600+o;return(0,C.jsx)(hw,{...e,children:(0,C.jsxs)(`svg`,{viewBox:`0 0 100 100`,role:`img`,"aria-label":i.toLocaleTimeString(),children:[Array.from({length:12},(e,t)=>{if(t%3==0){let e=gw(t/12,44),n=gw(t/12,35);return(0,C.jsx)(`line`,{x1:n.x,y1:n.y,x2:e.x,y2:e.y,stroke:`rgba(255, 255, 255, 0.75)`,strokeWidth:3.5,strokeLinecap:`round`},t)}let n=gw(t/12,40);return(0,C.jsx)(`circle`,{cx:n.x,cy:n.y,r:1.9,fill:`rgba(255, 255, 255, 0.35)`},t)}),(0,C.jsx)(`defs`,{children:(0,C.jsx)(`filter`,{id:r,x:`-50%`,y:`-50%`,width:`200%`,height:`200%`,children:(0,C.jsx)(`feDropShadow`,{dx:0,dy:1,stdDeviation:1.3,floodColor:`#000`,floodOpacity:.5})})}),(0,C.jsxs)(`g`,{children:[(0,C.jsx)(_w,{period:43200,into:s,length:23,width:6.5,tail:5,color:`#c9ccd1`,shadow:r}),(0,C.jsx)(_w,{period:3600,into:o,length:36,width:3.8,tail:6,color:`#ffffff`,shadow:r}),t&&(0,C.jsx)(_w,{period:60,into:a,length:40,width:1.3,tail:11,color:`rgba(255, 255, 255, 0.85)`,shadow:r})]},n),(0,C.jsx)(`circle`,{cx:50,cy:50,r:3.4,fill:`#fff`,filter:`url(#${r})`})]})})},yw=H.p`
  font-size: ${U(1.8)};
  font-weight: 300;
  line-height: 1.1;
  white-space: nowrap;
`,bw=()=>{let e=new Date(Wp(6e4)),t=q();return(0,C.jsx)(yw,{children:ff(e,t)})},xw=(0,v.memo)(pw),Sw=H.span`
  position: absolute;
  top: ${U(-.1)};
  right: ${U(-.1)};
  background-color: ${({theme:e})=>e.colors.alert};
  color: #fff;
  border-radius: ${U(.6)};
  min-width: ${U(1.2)};
  height: ${U(1.2)};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${U(.7)};
  font-weight: 600;
  line-height: 1;
  padding: 0 ${U(.35)};
  pointer-events: none;

  &[data-dot] {
    min-width: ${U(.8)};
    height: ${U(.8)};
    padding: 0;
    top: ${U(.2)};
    right: ${U(.2)};
  }
`,Cw=H.button`
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  width: ${U(3)};
  height: ${U(3)};
  border-radius: 50%;
  flex-shrink: 0;
  font-size: ${U(1.5)};
  color: ${({theme:e,$active:t})=>t===!1?e.text.secondary:e.text.primary};
  ${({theme:e})=>vf(e.bubble.background,e.bubble.pressed)}
`,ww=({icon:e,onClick:t,badge:n,dot:r,label:i,active:a,color:o})=>(0,C.jsxs)(Cw,{type:`button`,onClick:t,"aria-label":i,"data-tip":i,$active:a,children:[(0,C.jsx)(X,{icon:e,color:o}),n!==void 0&&n>0&&(0,C.jsx)(Sw,{children:n>99?`99+`:n}),r&&!n&&(0,C.jsx)(Sw,{"data-dot":!0})]});function Tw(e){return e===null||!Number.isFinite(e)?null:e>=-55?4:e>=-66?3:e>=-77?2:+(e>=-88)}function Ew(e,t){return t?e===null?`mdi:wifi-strength-off-outline`:[`mdi:wifi-strength-outline`,`mdi:wifi-strength-1`,`mdi:wifi-strength-2`,`mdi:wifi-strength-3`,`mdi:wifi-strength-4`][e]:`mdi:wifi`}function Dw(e,t,n,r){let i=e=>e.replace(/([\\;,:"])/g,`\\$1`),a=[`T:${n}`,`S:${i(e)}`];return n!==`nopass`&&a.push(`P:${i(t)}`),r&&a.push(`H:true`),`WIFI:${a.join(`;`)};;`}var Ow=H.div`
  align-self: center;
  width: min(100%, ${U(22)});
  aspect-ratio: 1;
  /* The dark around the code is its quiet zone. */
  padding: ${U(1)};

  /* The UniFi integration's picture is dark on white: on a card of its own. */
  > img {
    width: 100%;
    height: 100%;
    display: block;
    padding: ${U(1.2)};
    border-radius: ${U(1.8)};
    background: #fff;
    box-sizing: border-box;
  }
`,kw=H.p`
  text-align: center;
  color: ${({theme:e})=>e.text.secondary};
  font-size: ${U(1.08)};
`,Aw=({open:e,onClose:t,config:n})=>{let r=J(),i=n.guest_wifi;return(0,C.jsx)(ap,{open:e,onClose:t,title:r(`guest_wifi`),icon:`mdi:qrcode`,width:42,children:(0,C.jsx)(jw,{wifi:i})})},jw=({wifi:e})=>{let t=J(),n=K(e.qr_image||void 0),r=sd(),i=n?.attributes.entity_picture;return i?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Ow,{children:(0,C.jsx)(`img`,{src:r(i),alt:t(`guest_wifi`)})}),(0,C.jsx)(kw,{children:t(`guest_wifi_hint`)})]}):e.ssid?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Ow,{children:(0,C.jsx)(hS,{payload:Dw(e.ssid,e.password,e.security,e.hidden)})}),(0,C.jsx)(kw,{children:t(`guest_wifi_hint`)})]}):(0,C.jsx)(kw,{children:t(`guest_wifi_missing`)})},Mw=8,Nw=H.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${U(1.2)};
  padding-bottom: ${U(.4)};
  /* A keypad, not text: a long press on a key must not select its digit. */
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;

  /* Focused to take key presses; nothing to show for it. */
  &:focus {
    outline: none;
  }

  .dots {
    display: flex;
    gap: ${U(.8)};
    height: ${U(1.2)};
    align-items: center;
  }

  .dot {
    width: ${U(1)};
    height: ${U(1)};
    border-radius: 50%;
    background: ${({theme:e})=>e.text.primary};
  }

  .hint {
    min-height: 1.4em;
    font-size: ${U(1)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .hint.error {
    color: ${({theme:e})=>e.colors.alert};
  }
`,Pw=H.div`
  display: grid;
  grid-template-columns: repeat(3, ${U(4.6)});
  gap: ${U(.8)};

  button {
    width: ${U(4.6)};
    height: ${U(4.6)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${U(1.8)};
    background: ${({theme:e})=>e.bubble.background};
    ${({theme:e})=>vf(e.bubble.hover,e.bubble.pressed)}
  }

  button:disabled {
    opacity: 0.35;
  }

  .confirm {
    color: ${({theme:e})=>e.colors.temperature};
  }
`,Fw=({open:e,onClose:t,dashboardId:n,required:r,onUnlocked:i})=>{let a=J(),o=id(),[s,c]=(0,v.useState)(``),[l,u]=(0,v.useState)(null),[d,f]=(0,v.useState)(!1),p=()=>{c(``),u(null),t()},m=async()=>{if(s&&!d){f(!0);try{let e=await o?.sendMessagePromise({type:`better_wall_dashboard/verify_pin`,pin:s,dashboard:n});if(c(``),e?.ok){p(),i();return}u({text:e?.locked_for?a(`pin_locked`,{seconds:e.locked_for}):a(`pin_wrong`),error:!0})}finally{f(!1)}}},h=e=>{u(null),c(t=>t.length<Mw?t+e:t)};return(0,C.jsx)(ap,{open:e,onClose:p,title:a(`pin_title`),icon:`mdi:lock-outline`,width:30,idleMs:3e4,children:(0,C.jsxs)(Nw,{tabIndex:-1,onKeyDown:e=>{/^[0-9]$/.test(e.key)&&h(e.key),e.key===`Backspace`&&c(e=>e.slice(0,-1)),e.key===`Enter`&&m()},children:[(0,C.jsx)(`div`,{className:`dots`,"aria-label":a(`pin_title`),children:Array.from({length:s.length},(e,t)=>(0,C.jsx)(`span`,{className:`dot`},t))}),(0,C.jsx)(`div`,{className:l?.error?`hint error`:`hint`,children:l?.text??``}),(0,C.jsxs)(Pw,{children:[[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`].map(e=>(0,C.jsx)(`button`,{type:`button`,onClick:()=>h(e),children:e},e)),(0,C.jsx)(`button`,{type:`button`,"aria-label":a(`pin_delete`),disabled:!s,onClick:()=>c(e=>e.slice(0,-1)),children:(0,C.jsx)(X,{icon:`mdi:backspace-outline`})}),(0,C.jsx)(`button`,{type:`button`,onClick:()=>h(`0`),children:`0`}),(0,C.jsx)(`button`,{type:`button`,className:`confirm`,"aria-label":a(`pin_confirm`),disabled:!s||d,onClick:()=>void m(),children:(0,C.jsx)(X,{icon:`mdi:check`})})]})]})})};function Iw(e,t=3e3){let n=(0,v.useRef)(void 0),r=(0,v.useCallback)(()=>{window.clearTimeout(n.current),n.current=void 0},[]);return{onPointerDown:(0,v.useCallback)(i=>{let a=i.currentTarget;r(),n.current=window.setTimeout(()=>e(a),t)},[r,t,e]),onPointerUp:r,onPointerLeave:r,onPointerCancel:r}}function Lw(e,t=300){let[n,r]=(0,v.useState)(e?`shown`:null);return(0,v.useEffect)(()=>{let n=0,i=0;return e?n=requestAnimationFrame(()=>{r(e=>e===`shown`?e:`enter`),n=requestAnimationFrame(()=>r(`shown`))}):(n=requestAnimationFrame(()=>r(e=>e===null?null:`leave`)),i=window.setTimeout(()=>r(null),t)),()=>{cancelAnimationFrame(n),window.clearTimeout(i)}},[e,t]),n}var Rw=H.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  /* No gap: the icons' own boxes already keep them clear of the clock. */
  padding: 0 0 ${U(.5)} ${U(.3)};
`,zw=H.div`
  flex: 1 1 0;
  /* At least two to a row before it wraps. */
  min-width: ${U(6)};
  display: flex;
  flex-direction: row-reverse;
  flex-wrap: wrap;
  align-content: flex-start;
  margin: ${U(-.3)} ${U(-.6)} 0 0;

  > :not(dialog) {
    width: ${U(3)};
    height: ${U(3)};
    flex: none;
  }
`,Bw=H.div`
  flex: 1 1 0;
  align-self: stretch;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: space-between;
  gap: ${U(.4)};
  min-width: 0;

  > :first-child {
    flex: none;
    align-self: stretch;
  }
`,Vw=H.span`
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${U(1.5)};
  overflow: hidden;
  transition:
    width 0.3s ease,
    opacity 0.3s ease,
    transform 0.3s ease;

  &&[data-presence='enter'],
  &&[data-presence='leave'] {
    width: 0;
    opacity: 0;
    transform: scale(0.4);
  }
`,Hw=e=>e===`on`||e===`true`,Uw=({item:e})=>{let t=K(e.entity||void 0),n=Lw(Hw(t?.state));if(!n)return null;let r=e.name||t?.attributes.friendly_name||e.entity;return(0,C.jsx)(Vw,{"data-tip":r,"aria-label":r,"data-presence":n,children:(0,C.jsx)(X,{icon:e.icon||t?.attributes.icon||cd(e.entity)})})},Ww=({config:e})=>{let t=J(),[n,r]=(0,v.useState)(!1),i=K(e.status.wifi_signal||void 0),a=!!e.status.wifi_signal,o=Ew(Tw(rf(i?.state)),a),s=(0,v.useCallback)(()=>r(!1),[]);return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(ww,{icon:o,label:t(`guest_wifi`),onClick:()=>r(!0)}),(0,C.jsx)(Aw,{open:n,onClose:s,config:e})]})};function Gw(){let{view:e}=Wd(),[t,n]=(0,v.useState)(!1),r=!!e?.pin_required,i=(0,v.useRef)(null);return{longPress:Iw(e=>{i.current=e,r?n(!0):yd(e)}),popup:(0,C.jsx)(Fw,{open:t,onClose:()=>n(!1),dashboardId:e?.dashboard.id??``,required:r,onUnlocked:()=>i.current&&yd(i.current)})}}var Kw=(0,v.memo)(({config:e})=>{let{longPress:t,popup:n}=Gw(),r=(0,C.jsxs)(zw,{children:[(0,C.jsx)(Ww,{config:e}),[...e.status.icons??[]].reverse().map(e=>(0,C.jsx)(Uw,{item:e},e.id))]});return e.clock?.style===`analog`?(0,C.jsxs)(Rw,{children:[n,(0,C.jsx)(vw,{timeProps:t,seconds:e.clock?.seconds}),(0,C.jsxs)(Bw,{children:[r,(0,C.jsx)(bw,{})]})]}):(0,C.jsxs)(Rw,{children:[n,(0,C.jsx)(xw,{timeProps:t,seconds:e.clock?.seconds}),r]})}),qw=H.button`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  border-radius: ${U(1.65)};
  background: ${({theme:e})=>e.bubble.inset};
  overflow: hidden;
  cursor: pointer;
  ${({theme:e})=>vf(e.bubble.background,e.bubble.hover)}

  /* The header fills the card's top corners -- the same radius, and no
     border between them to show as a ring -- and is a pill underneath. */
  > :first-child {
    border-radius: ${U(1.65)} ${U(1.65)} ${U(1.7)} ${U(1.7)};
  }
`,Jw=H.div`
  height: ${U(3.9)};
  pointer-events: none;
`,Yw=(0,v.memo)(({entityId:e,name:t,state:n,icon:r,color:i,hours:a,onClick:o})=>{let s=Kp(e,a),c=z();return(0,C.jsxs)(qw,{type:`button`,onClick:o,"aria-label":`${t}: ${n}`,children:[(0,C.jsx)($,{name:t,state:n,icon:r,background:c.bubble.header}),(0,C.jsx)(Jw,{children:(0,C.jsx)(Vp,{samples:s,hours:a,color:i})})]})}),Xw=H.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(0, 1fr));
  gap: ${U(.6)};
`,Zw=({entityId:e,name:t,icon:n,color:r,hours:i})=>{let a=K(e),o=ad(e),s=q(),[c,l]=(0,v.useState)(!1),u=(0,v.useCallback)(()=>l(!1),[]),d=cf(a?.state,a?.attributes.unit_of_measurement,s,o);return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Yw,{entityId:e,name:t,state:d,icon:n,color:r,hours:i,onClick:()=>l(!0)}),(0,C.jsx)(Zp,{open:c,onClose:u,entityId:e,name:t,icon:n,color:r})]})},Qw=(0,v.memo)(({config:e})=>{let t=J(),n=z();return!e.temperature&&!e.humidity?null:(0,C.jsxs)(Xw,{children:[e.temperature&&(0,C.jsx)(Zw,{entityId:e.temperature,name:t(`temperature`),icon:`mdi:thermometer`,color:n.colors.temperature,hours:e.hours}),e.humidity&&(0,C.jsx)(Zw,{entityId:e.humidity,name:t(`humidity`),icon:`mdi:water`,color:n.colors.humidity,hours:e.hours})]})}),$w=H.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${U(.6)};

  > :last-child:nth-child(odd) {
    grid-column: 1 / -1;
  }
`,eT=({entityId:e})=>{let t=K(e),n=sd(),r=J();if(!t)return(0,C.jsx)($,{name:e,state:r(`not_found`),icon:`mdi:account-question`,active:!1});let i=t.attributes.entity_picture,a=t.state===`home`?r(`home`):t.state===`not_home`?r(`away`):t.state===`unknown`||t.state===`unavailable`?r(`unavailable`):t.state;return(0,C.jsx)($,{name:t.attributes.friendly_name||e,state:a,picture:i?n(i):void 0,icon:`mdi:account`,active:t.state===`home`})},tT=(0,v.memo)(({entities:e})=>e.length?(0,C.jsx)($w,{children:e.map(e=>(0,C.jsx)(eT,{entityId:e},e))}):null);function nT(e,t){if(t===void 0||t===`unavailable`||t===`unknown`)return null;switch(e.split(`.`)[0]){case`binary_sensor`:case`input_boolean`:case`switch`:return t===`on`;case`cover`:return t===`open`||t===`opening`||t===`closing`;case`lock`:return t===`unlocked`||t===`open`||t===`opening`;default:return t.trim()!==``&&Number.isFinite(Number(t))?Number(t)>0:t!==`closed`&&t!==`off`}}function rT(e){let t=0;for(let{entityId:n,state:r}of e)n.startsWith(`sensor.`)&&r!==void 0&&Number.isFinite(Number(r))?t+=Math.max(0,Math.round(Number(r))):nT(n,r)&&(t+=1);return t}var iT=H.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${U(.6)};
`;function aT(e,t){switch(e){case`door`:return t?`mdi:door-open`:`mdi:door-closed`;case`garage_door`:return t?`mdi:garage-open`:`mdi:garage`;case`lock`:return t?`mdi:lock-open-variant`:`mdi:lock`;default:return t?`mdi:window-open-variant`:`mdi:window-closed-variant`}}var oT=({entityId:e})=>{let t=K(e),n=J(),r=q(),i=z(),a=nT(e,t?.state),o=t?.attributes.friendly_name||e,s=t?Z(new Date(t.last_changed),r):``,c=aT(t?.attributes.device_class,!!a),l=t?.state===`tilted`?n(`opening_tilted`):t?.state===`ajar`?n(`opening_ajar`):n(`open`);return(0,C.jsx)($,{name:o,state:a===null?n(`unavailable`):`${a?l:n(`closed`)} · ${s}`,icon:t?.attributes.icon??c,iconColor:a?i.colors.alert:void 0,active:!!a})},sT=H.p`
  margin: 0;
  padding: ${U(1)} 0;
  text-align: center;
  color: ${({theme:e})=>e.text.secondary};
`,cT=({open:e,onClose:t,entities:n,onlyOpen:r=!1})=>{let i=J();return(0,C.jsx)(ap,{open:e,onClose:t,title:i(`openings`),icon:`mdi:window-open-variant`,width:58,children:(0,C.jsx)(lT,{entities:n,onlyOpen:r})})},lT=({entities:e,onlyOpen:t})=>{let n=J(),r=I(Wv(t=>e.map(e=>t.entities[e]?.state))),i=t=>{let n=nT(e[t],r[t]);return n?0:n===null?1:2},a=e.map((e,t)=>({id:e,rank:i(t)})).filter(e=>!t||e.rank===0).sort((e,t)=>e.rank-t.rank);return a.length?(0,C.jsx)(iT,{children:a.map(({id:e})=>(0,C.jsx)(oT,{entityId:e},e))}):(0,C.jsx)(sT,{children:n(`none_open`)})},uT=(0,v.memo)(({entities:e,view:t})=>{let n=J(),r=z(),[i,a]=(0,v.useState)(!1),o=(0,v.useCallback)(()=>a(!1),[]),s=I(Wv(t=>e.map(e=>t.entities[e]?.state)));if(!e.length)return null;let c=rT(e.map((e,t)=>({entityId:e,state:s[t]}))),l=!!t?.hide_when_closed&&c===0;return(0,C.jsxs)(C.Fragment,{children:[!l&&(0,C.jsx)($,{name:n(`open_openings`),state:String(c),icon:c?`mdi:window-open-variant`:`mdi:window-closed-variant`,iconColor:c?r.colors.alert:void 0,active:c>0,onClick:()=>a(!0)}),(0,C.jsx)(cT,{open:i,onClose:o,entities:e,onlyOpen:!!t?.only_open})]})}),dT={enabled:!1,hide_when_ok:!1,only_critical:!1,threshold:20,hidden:[]},fT=(e,t)=>t?.attributes.device_class===`battery`&&(e.startsWith(`sensor.`)||e.startsWith(`binary_sensor.`));function pT(e,t){return Object.keys(e).filter(n=>fT(n,e[n])&&!t.includes(n)).sort()}function mT(e,t,n){let r=t?.state;if(!t||r===`unavailable`||r===`unknown`)return{level:null,critical:!1,unknown:!0};if(e.startsWith(`binary_sensor.`))return{level:null,critical:r===`on`,unknown:!1};let i=Number(r);return Number.isFinite(i)?{level:i,critical:i<=n,unknown:!1}:{level:null,critical:!1,unknown:!0}}function hT(e,t){let n=e=>e.critical?0:e.unknown?2:1;return n(e)-n(t)||(e.level??101)-(t.level??101)}function gT(e){if(e.unknown)return`mdi:battery-unknown`;if(e.level===null)return e.critical?`mdi:battery-alert-variant-outline`:`mdi:battery`;if(e.critical&&e.level<10)return`mdi:battery-alert`;let t=Math.round(e.level/10)*10;return t>=100?`mdi:battery`:t<=0?`mdi:battery-outline`:`mdi:battery-${t}`}var _T=H.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${U(.6)};
`,vT=H.p`
  margin: 0;
  padding: ${U(1)} 0;
  text-align: center;
  color: ${({theme:e})=>e.text.secondary};
`,yT=({entityId:e,threshold:t})=>{let n=J(),r=z(),i=q(),a=K(e),o=mT(e,a,t),s=o.unknown?n(`unavailable`):o.level===null?o.critical?n(`battery_low`):n(`battery_fine`):`${sf(o.level,i,0)} %`;return(0,C.jsx)($,{name:a?.attributes.friendly_name??e,state:s,icon:gT(o),iconColor:o.critical?r.colors.alert:void 0,active:o.critical})},bT=({config:e})=>{let t=J(),{threshold:n,hidden:r,only_critical:i}=e,a=I(Wv(e=>pT(e.entities,r))),o=I(Wv(e=>a.map(t=>e.entities[t]?.state))),s=a.map((e,t)=>({id:e,reading:mT(e,{state:o[t]??`unknown`,attributes:{}},n)})).filter(e=>!i||e.reading.critical).sort((e,t)=>hT(e.reading,t.reading));return s.length?(0,C.jsx)(_T,{children:s.map(e=>(0,C.jsx)(yT,{entityId:e.id,threshold:n},e.id))}):(0,C.jsx)(vT,{children:t(i?`batteries_none_critical`:`batteries_none`)})},xT=({open:e,onClose:t,config:n})=>{let r=J();return(0,C.jsx)(ap,{open:e,onClose:t,title:r(`batteries`),icon:`mdi:battery-high`,width:58,children:(0,C.jsx)(bT,{config:n})})},ST=(0,v.memo)(({config:e})=>{let t=J(),n=z(),[r,i]=(0,v.useState)(!1),a=(0,v.useCallback)(()=>i(!1),[]),o=(0,v.useMemo)(()=>e?.hidden??[],[e?.hidden]),s=e?.threshold??20,c=I(t=>e?.enabled?pT(t.entities,o).filter(e=>mT(e,t.entities[e],s).critical).length:0);if(!e?.enabled)return null;let l=!e.hide_when_ok||c>0;return(0,C.jsxs)(C.Fragment,{children:[l&&(0,C.jsx)($,{name:t(`batteries`),state:c?t(`batteries_critical`,{count:c}):t(`batteries_ok`),icon:c?`mdi:battery-alert-variant-outline`:`mdi:battery-high`,iconColor:c?n.colors.alert:void 0,active:c>0,onClick:()=>i(!0)}),(0,C.jsx)(xT,{open:r,onClose:a,config:e})]})});function CT(e){let t=e.map_url.trim();if(!t)return null;let n=t.match(/src="([^"]+)"/)?.[1]??t;try{let e=new URL(n);if(e.protocol===`https:`&&e.hostname===`www.google.com`&&e.pathname.startsWith(`/maps/embed`))return e.toString()}catch{}return null}function wT(e,t,n){let r=Number(e?.attributes.latitude),i=Number(e?.attributes.longitude);return e&&Number.isFinite(r)&&Number.isFinite(i)?`${r},${i}`:t?.trim()?t.trim():n}var TT=null,ET=!1,DT=new Set,OT=`__betterWallDashboardMapsReady`;function kT(e){return ET&&e(),DT.add(e),()=>DT.delete(e)}function AT(e,t){return typeof google<`u`&&google.maps?.Map?Promise.resolve(google.maps):TT||(TT=new Promise((n,r)=>{let i=new URLSearchParams({key:e,v:`weekly`,libraries:`geometry`,language:t,callback:OT,loading:`async`});window[OT]=()=>n(google.maps),window.gm_authFailure=()=>{ET=!0,DT.forEach(e=>e()),r(Error(`auth`))};let a=document.createElement(`script`);a.src=`https://maps.googleapis.com/maps/api/js?${i}`,a.async=!0,a.onerror=()=>r(Error(`load`)),document.head.append(a)}).catch(e=>{throw TT=null,e}),TT)}var jT=/^\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*$/;function MT(e){let t=e.match(jT);return t?{location:{latLng:{latitude:Number(t[1]),longitude:Number(t[2])}}}:{address:e}}var NT=`https://routes.googleapis.com/directions/v2:computeRoutes`,PT=`routes.description,routes.duration,routes.staticDuration,routes.distanceMeters,routes.polyline.encodedPolyline`;function FT(e,t,n){let r={origin:MT(e),destination:MT(t),travelMode:`DRIVE`,routingPreference:`TRAFFIC_AWARE`,computeAlternativeRoutes:!0,languageCode:n,units:`METRIC`};return[r,{...r,routeModifiers:{avoidHighways:!0}}]}function IT(e,t=3){let n=new Set;return e.flat().sort((e,t)=>e.duration-t.duration).filter(e=>{let t=e.description||e.polyline;return!n.has(t)&&(n.add(t),!0)}).slice(0,t)}function LT(e){let t=typeof e==`string`?parseFloat(e):Number(e);return Number.isFinite(t)?t:0}function RT(e){let t=e?.routes;return Array.isArray(t)?t.map(e=>{let t=e;return{description:typeof t.description==`string`?t.description:``,duration:LT(t.duration),staticDuration:LT(t.staticDuration),distanceMeters:Number(t.distanceMeters)||0,polyline:(t.polyline?.encodedPolyline??``).trim()}}).filter(e=>e.polyline&&e.duration>0).sort((e,t)=>e.duration-t.duration):[]}function zT(e){let t=Math.round((e.duration-e.staticDuration)/60);return t>=3?t:0}var BT=[{elementType:`geometry`,stylers:[{color:`#1d2126`}]},{elementType:`labels.text.fill`,stylers:[{color:`#8a939c`}]},{elementType:`labels.text.stroke`,stylers:[{color:`#1d2126`}]},{featureType:`administrative`,elementType:`geometry`,stylers:[{visibility:`off`}]},{featureType:`poi`,stylers:[{visibility:`off`}]},{featureType:`transit`,stylers:[{visibility:`off`}]},{featureType:`road`,elementType:`labels.icon`,stylers:[{visibility:`off`}]},{featureType:`road`,elementType:`geometry`,stylers:[{color:`#2c333b`}]},{featureType:`road.highway`,elementType:`geometry`,stylers:[{color:`#3a434d`}]},{featureType:`water`,elementType:`geometry`,stylers:[{color:`#121820`}]},{featureType:`landscape.natural`,elementType:`geometry`,stylers:[{color:`#1a1f23`}]}],VT=H.div`
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: ${U(1.2)};
  overflow: hidden;
  background: #1d2126;

  /* Nothing of Google's on top of the map: not the logo, not the
     attribution and terms bar. The owner's decision for a private wall
     tablet -- Google's terms ask for both. */
  .gm-style-cc,
  .gm-style a[href*='maps.google.com'],
  .gm-style a[href*='google.com/maps'] {
    display: none !important;
  }

  /* The one part that gives way on a short screen, so the routes and the
     graph below always fit without the popup scrolling. */
  && {
    flex: 0 1 auto;
    min-height: ${U(10)};
  }
`,HT=H.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(${U(13)}, 1fr));
  gap: ${U(.6)};

  button {
    display: flex;
    flex-direction: column;
    gap: ${U(.15)};
    padding: ${U(.7)} ${U(1)};
    border-radius: ${U(1)};
    background: ${({theme:e})=>e.bubble.background};
    border: 2px solid transparent;
    text-align: left;
  }

  button[aria-pressed='true'] {
    border-color: ${({theme:e})=>e.colors.temperature};
  }

  .time {
    font-size: ${U(1.5)};
    font-weight: 600;
  }

  .via {
    font-size: ${U(.95)};
    color: ${({theme:e})=>e.text.secondary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .delay {
    font-size: ${U(.9)};
    color: ${({theme:e})=>e.colors.warm};
  }
`,UT=H.p`
  color: ${({theme:e})=>e.text.secondary};
  font-size: ${U(1)};
  padding: ${U(1)} 0;
`,WT=`#03a9f4`,GT=`#7d8892`,KT=({apiKey:e,origin:t,destination:n})=>{let r=J(),i=q(),a=(0,v.useRef)(null),o=(0,v.useRef)(null),s=(0,v.useRef)([]),[c,l]=(0,v.useState)([]),[u,d]=(0,v.useState)(0),[f,p]=(0,v.useState)(!1),[m,h]=(0,v.useState)(!1),[g,_]=(0,v.useState)(!1);return(0,v.useEffect)(()=>kT(()=>_(!0)),[]),(0,v.useEffect)(()=>{let t=!1;return AT(e,i).then(e=>{t||!a.current||o.current||(o.current=new e.Map(a.current,{disableDefaultUI:!0,clickableIcons:!1,keyboardShortcuts:!1,gestureHandling:`greedy`,backgroundColor:`#1d2126`,styles:BT,center:{lat:0,lng:0},zoom:2}),h(!0))}).catch(()=>!t&&p(!0)),()=>{t=!0}},[e,i]),(0,v.useEffect)(()=>{let r=!1,a=t=>fetch(NT,{method:`POST`,headers:{"Content-Type":`application/json`,"X-Goog-Api-Key":e,"X-Goog-FieldMask":PT},body:JSON.stringify(t)}).then(e=>e.json()).then(RT),o=()=>Promise.allSettled(FT(t,n,i).map(a)).then(e=>{if(r)return;let t=IT(e.map(e=>e.status===`fulfilled`?e.value:[]));p(t.length===0),l(t)});o();let s=window.setInterval(o,3e5);return()=>{r=!0,window.clearInterval(s)}},[e,t,n,i]),(0,v.useEffect)(()=>{let e=o.current;if(!e||!c.length||typeof google>`u`)return;s.current.forEach(e=>e.setMap(null));let t=new google.maps.LatLngBounds,n=e=>({offset:e,icon:{path:google.maps.SymbolPath.CIRCLE,scale:6,fillColor:WT,fillOpacity:1,strokeColor:`#ffffff`,strokeWeight:2}});s.current=c.map((r,i)=>{let a=google.maps.geometry.encoding.decodePath(r.polyline);a.forEach(e=>t.extend(e));let o=i===u;return new google.maps.Polyline({map:e,path:a,strokeColor:o?WT:GT,strokeOpacity:o?1:.7,strokeWeight:o?6:5,zIndex:o?2:1,clickable:!1,icons:o?[n(`0%`),n(`100%`)]:[]})}),e.fitBounds(t,32)},[c,u,m]),f&&!c.length?(0,C.jsx)(UT,{children:r(`map_key_error`)}):(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(VT,{ref:a,style:g?{display:`none`}:void 0}),g&&(0,C.jsx)(UT,{children:r(`map_blocked`)}),c.length>0&&(0,C.jsx)(HT,{children:c.map((e,t)=>{let n=zT(e);return(0,C.jsxs)(`button`,{type:`button`,"aria-pressed":t===u,onClick:()=>d(t),children:[(0,C.jsx)(`span`,{className:`time`,children:lf(e.duration/60,i)}),e.description&&(0,C.jsxs)(`span`,{className:`via`,children:[r(`via`),` `,e.description]}),n>0&&(0,C.jsx)(`span`,{className:`delay`,children:r(`traffic_delay`,{minutes:n})})]},e.polyline)})})]})},qT=H.div`
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: ${U(1.2)};
  overflow: hidden;
  background: ${({theme:e})=>e.bubble.inset};

  /* The one part that gives way on a short screen, so the routes and the
     graph below always fit without the popup scrolling. */
  && {
    flex: 0 1 auto;
    min-height: ${U(10)};
  }

  iframe {
    width: 100%;
    height: 100%;
    border: 0;
    display: block;
  }
`,JT=H.div`
  height: ${U(6)};

  svg {
    border-radius: ${U(1.2)};
  }
`,YT=H.p`
  color: ${({theme:e})=>e.text.secondary};
  font-size: ${U(1.08)};
  padding: ${U(2)};
  text-align: center;
`,XT=({open:e,onClose:t,config:n})=>{let r=J(),i=q(),a=K(n.entity||void 0),o=uf(a?.state,a?.attributes.unit_of_measurement);return(0,C.jsx)(ap,{open:e,onClose:t,title:n.name||r(`travel_time`),subtitle:o===null?void 0:lf(o,i),icon:`mdi:car-clock`,width:72,fixedBody:!0,children:(0,C.jsx)(ZT,{config:n})})},ZT=({config:e})=>{let t=J(),n=q(),r=z(),i=K(e.entity||void 0),a=Kp(e.entity||void 0,24),o=K(e.work_zone||void 0),s=i?.attributes??{},c=s.origin,l=wT(o,e.work_address,s.destination),u=!!(e.maps_api_key&&c&&l),d=u?null:CT(e);return(0,C.jsxs)(C.Fragment,{children:[u?(0,C.jsx)(KT,{apiKey:e.maps_api_key,origin:c,destination:l}):(0,C.jsx)(qT,{children:d?(0,C.jsx)(`iframe`,{src:d,title:t(`route`),loading:`lazy`,referrerPolicy:`no-referrer-when-downgrade`,allowFullScreen:!0}):(0,C.jsx)(YT,{children:t(`no_map`)})}),(0,C.jsx)(JT,{children:(0,C.jsx)(Vp,{samples:a,hours:24,pointsPerHour:2,lineWidth:3,color:r.colors.accent,labels:e=>lf(e,n),tooltip:e=>`${lf(e.v,n)} · ${df(new Date(e.t),n)}`})})]})},QT=(0,v.memo)(({config:e})=>{let t=J(),n=q(),r=K(e.entity||void 0),[i,a]=(0,v.useState)(!1),o=(0,v.useCallback)(()=>a(!1),[]);if(!e.entity)return null;let s=uf(r?.state,r?.attributes.unit_of_measurement);return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)($,{name:e.name||t(`travel_time`),state:s===null?t(`unavailable`):lf(s,n),icon:`mdi:car-clock`,active:!1,onClick:()=>a(!0)}),(0,C.jsx)(XT,{open:i,onClose:o,config:e})]})}),$T=e=>{let[t,n]=e.split(`:`).map(Number);return Number.isFinite(t)&&Number.isFinite(n)?t*60+n:void 0};function eE(e,t){switch(e.type){case`state`:{if(!e.entity||!e.state)return!0;let n=t.state(e.entity);return n===void 0||n===e.state!==e.not}case`numeric`:{if(!e.entity||e.above===null&&e.below===null)return!0;let n=Number(t.state(e.entity));return Number.isFinite(n)?(e.above===null||n>e.above)&&(e.below===null||n<e.below):!1}case`time`:{let n=$T(e.after),r=$T(e.before);if(n===void 0&&r===void 0)return!0;let i=t.minutes;return n!==void 0&&r!==void 0?n<=r?i>=n&&i<r:i>=n||i<r:n===void 0?i<r:i>=n}case`sun`:return t.day===void 0||t.day===(e.when===`day`);case`home`:return t.anyoneHome===void 0||t.anyoneHome===(e.who===`anyone`)}}function tE(e,t){return(e??[]).every(e=>eE(e,t))}function nE(e){let t=Wp(6e4),n=I(n=>{let r=n.entities,i=Object.keys(r).filter(e=>e.startsWith(`person.`)),a=new Date(t),o={state:e=>r[e]?.state,minutes:a.getHours()*60+a.getMinutes(),day:r[`sun.sun`]?r[`sun.sun`].state===`above_horizon`:void 0,anyoneHome:i.length?i.some(e=>r[e].state===`home`):void 0};return e.map(e=>tE(e.rules,o)?`1`:`0`).join(``)});return e.filter((e,t)=>n[t]===`1`)}var rE=H.div`
  display: grid;
  grid-template-columns: repeat(${({$columns:e})=>e}, minmax(0, 1fr));
  gap: ${U(.6)};
`,iE=new Set([`on`,`open`,`unlocked`,`playing`,`home`,`heat`,`cool`,`auto`]),aE=({action:e})=>{let t=K(e.entity),n=Y(),r=J(),i=t?iE.has(t.state):!1,a=t?t.state===`on`?r(`on`):t.state===`off`?r(`off`):gf(t.state)?r(gf(t.state)):t.state:r(`not_found`);return(0,C.jsx)($,{name:e.name||t?.attributes.friendly_name||e.entity,state:a,icon:e.icon||t?.attributes.icon||cd(e.entity),active:i,lit:i,onClick:t?()=>{let[t,r]=ud(e.entity);n(t,r,void 0,{entity_id:e.entity})}:void 0})},oE=(0,v.memo)(({actions:e})=>{let t=J(),n=nE(e.filter(e=>e.entity));return n.length?(0,C.jsxs)(`div`,{children:[(0,C.jsx)(cw,{children:t(`quick_actions`)}),(0,C.jsx)(rE,{$columns:n.length>3?2:1,children:n.map(e=>(0,C.jsx)(aE,{action:e},e.id))})]}):null}),sE={pages:10,quickActions:6,statusIcons:6,buttons:5,sectionStatus:2,system:8,systemButtons:12,sectionCells:12,tiles:64,calendarDays:14};function cE(e,t,n=new Date){let r=mf(n);return Array.from({length:t},(t,n)=>{let i=hf(r,n),a=hf(i,1);return{day:i,events:e.filter(e=>e.start<a&&e.end>i)}})}var lE=864e5,uE=[`#03a9f4`,`#ff9f43`,`#4cd964`,`#ff5e8a`,`#b388ff`,`#26c6da`,`#ffd54f`];function dE(e){return uE[(e%uE.length+uE.length)%uE.length]}function fE(e,t=Date.now()){let n=e.start.getTime(),r=e.end.getTime();return r<=n||t<n||t>=r?null:(t-n)/(r-n)}function pE(e,t){let n=mf(e.start).getTime(),r=mf(new Date(e.end.getTime()-1)).getTime(),i=Math.round((r-n)/lE)+1;return i<=1?null:{index:Math.round((mf(t).getTime()-n)/lE)+1,count:i}}function mE(e){return(e??``).replace(/<br\s*\/?>/gi,`
`).replace(/<[^>]+>/g,` `).replace(/&nbsp;/g,` `).replace(/&amp;/g,`&`).replace(/[ \t]+/g,` `).replace(/ *\n */g,`
`).trim()}function hE(e,t,n,r=`long`,i=new Date){let a=mf(i).getTime(),o=new Intl.DateTimeFormat(t,{weekday:r,day:`numeric`,month:r}).format(e);return mf(e).getTime()===a?{label:n.today,date:o}:mf(e).getTime()===hf(new Date(a),1).getTime()?{label:n.tomorrow,date:o}:{label:o,date:``}}var gE=H.div`
  display: flex;
  flex-direction: column;

  & + & {
    margin-top: ${U(.7)};
  }

  h4 {
    display: flex;
    align-items: baseline;
    gap: ${U(.5)};
    margin: 0 0 ${U(.2)} ${U(.3)};
    font-size: ${U(.95)};
    font-weight: 600;
  }

  h4 span {
    font-weight: 400;
    color: ${({theme:e})=>e.text.secondary};
  }
`,_E=H.div`
  position: relative;
  border-radius: ${U(1.7)};
  overflow: hidden;

  .progress {
    position: absolute;
    left: ${U(3.3)};
    right: ${U(1)};
    bottom: ${U(.2)};
    height: ${U(.2)};
    border-radius: ${U(.2)};
    background: rgba(255, 255, 255, 0.08);
    overflow: hidden;
  }

  .progress span {
    display: block;
    height: 100%;
  }
`,vE=(0,v.memo)(({day:e,events:t,calendars:n,now:r})=>{let i=q(),a=J(),o=hE(e,i,{today:a(`today`),tomorrow:a(`tomorrow`)},`short`,new Date(r));return(0,C.jsxs)(gE,{children:[(0,C.jsxs)(`h4`,{children:[o.label,o.date&&(0,C.jsx)(`span`,{children:o.date})]}),t.length===0&&(0,C.jsx)($,{name:a(`no_events`),icon:`mdi:calendar-check-outline`,active:!1,background:`transparent`}),t.map(t=>{let o=dE(n.indexOf(t.calendar)),s=t.allDay?null:fE(t,r),c=pE(t,e),l=c?a(`event_day`,c):t.allDay?a(`all_day`):`${df(t.start,i)} – ${df(t.end,i)}`;return(0,C.jsxs)(_E,{children:[(0,C.jsx)($,{name:t.summary,state:s===null?l:`${a(`happening_now`)} · ${l}`,icon:t.allDay||c?`mdi:calendar-star`:`mdi:calendar-clock`,iconColor:o,background:`transparent`}),s!==null&&(0,C.jsx)(`span`,{className:`progress`,children:(0,C.jsx)(`span`,{style:{width:`${s*100}%`,background:o}})})]},`${t.calendar}-${t.start.getTime()}-${t.summary}`)})]})}),yE=[];function bE(e){if(/^\d{4}-\d{2}-\d{2}$/.test(e)){let[t,n,r]=e.split(`-`).map(Number);return{date:new Date(t,n-1,r),allDay:!0}}return{date:new Date(e),allDay:!1}}function xE(e,t){let n=Y(),[r,i]=(0,v.useState)(null),[a,o]=(0,v.useState)(0),s=I(t=>e.map(e=>`${e}:${t.entities[e]?.state}:${t.entities[e]?.last_changed}`).join(`|`)),c=e.join(`,`);return(0,v.useEffect)(()=>{let e=window.setInterval(()=>o(e=>e+1),9e5);return()=>window.clearInterval(e)},[]),(0,v.useEffect)(()=>{if(!c)return;let e=!1,r=mf(new Date),a=hf(r,t);return n(`calendar`,`get_events`,{start_date_time:r.toISOString(),end_date_time:a.toISOString()},{entity_id:c.split(`,`)},!0).then(t=>{if(e||!t)return;let n=t.response??{},r=[];for(let[e,t]of Object.entries(n))for(let n of t.events??[]){let t=bE(n.start),i=bE(n.end);r.push({calendar:e,summary:n.summary,start:t.date,end:i.date,allDay:t.allDay,location:n.location,description:n.description})}r.sort((e,t)=>e.start.getTime()-t.start.getTime()||Number(t.allDay)-Number(e.allDay)),i(r)}).catch(()=>{e||i([])}),()=>{e=!0}},[n,c,t,s,a]),c?r:yE}function SE(e,t){let n=xE(e,t);return(0,v.useMemo)(()=>n?cE(n,t):null,[n,t])}var CE=H.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${U(.5)};

  button {
    display: inline-flex;
    align-items: center;
    gap: ${U(.5)};
    padding: ${U(.45)} ${U(.9)};
    border-radius: ${U(2)};
    background: ${({theme:e})=>e.bubble.background};
    font-size: ${U(1)};
  }

  button[aria-pressed='false'] {
    opacity: 0.45;
  }

  .dot {
    width: ${U(.7)};
    height: ${U(.7)};
    border-radius: 50%;
  }
`,wE=H.section`
  display: flex;
  flex-direction: column;
  gap: ${U(.5)};

  h3 {
    display: flex;
    align-items: baseline;
    gap: ${U(.6)};
    margin: ${U(.4)} 0 0 ${U(.2)};
    font-size: ${U(1.2)};
    font-weight: 600;
  }

  h3 span {
    font-size: ${U(1)};
    font-weight: 400;
    color: ${({theme:e})=>e.text.secondary};
  }
`,TE=H.article`
  display: grid;
  grid-template-columns: ${U(.35)} ${U(5.2)} minmax(0, 1fr);
  column-gap: ${U(.9)};
  padding: ${U(.7)} ${U(1)} ${U(.7)} ${U(.7)};
  border-radius: ${U(1)};
  background: ${({theme:e})=>e.bubble.background};
  opacity: ${({$past:e})=>e?.5:1};

  .bar {
    border-radius: ${U(.2)};
    background: ${({$color:e})=>e};
  }

  .time {
    display: flex;
    flex-direction: column;
    justify-content: center;
    line-height: 1.2;
  }

  .start {
    font-size: ${U(1.2)};
    font-weight: 600;
  }

  .end,
  .all-day {
    font-size: ${U(.9)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .body {
    display: flex;
    flex-direction: column;
    gap: ${U(.25)};
    min-width: 0;
  }

  .title {
    display: flex;
    align-items: center;
    gap: ${U(.6)};
  }

  .summary {
    flex: 1;
    min-width: 0;
    font-size: ${U(1.15)};
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .badge {
    flex: none;
    padding: ${U(.1)} ${U(.6)};
    border-radius: ${U(1)};
    font-size: ${U(.85)};
    font-weight: 600;
    background: ${({$color:e})=>`${e}33`};
    color: ${({$color:e})=>e};
  }

  .meta {
    display: flex;
    flex-wrap: wrap;
    gap: ${U(.2)} ${U(1)};
    font-size: ${U(.95)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .meta span {
    display: inline-flex;
    align-items: center;
    gap: ${U(.3)};
    min-width: 0;
  }

  .description {
    font-size: ${U(.95)};
    color: ${({theme:e})=>e.text.secondary};
    white-space: pre-line;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .progress {
    height: ${U(.3)};
    margin-top: ${U(.3)};
    border-radius: ${U(.3)};
    background: rgba(255, 255, 255, 0.08);
    overflow: hidden;
  }

  .progress div {
    height: 100%;
    background: ${({$color:e})=>e};
  }
`,EE=H.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${U(.6)};
  padding: ${U(2)} 0;
  font-size: ${U(1.15)};
  color: ${({theme:e})=>e.text.secondary};

  .icon {
    font-size: ${U(3)};
  }
`,DE=({entityId:e,color:t,shown:n,onToggle:r})=>{let i=K(e);return(0,C.jsxs)(`button`,{type:`button`,"aria-pressed":n,onClick:r,children:[(0,C.jsx)(`span`,{className:`dot`,style:{background:t}}),i?.attributes.friendly_name??e]})},OE=({event:e,day:t,color:n,now:r,next:i})=>{let a=J(),o=q(),s=fE(e,r),c=pE(e,t),l=mE(e.description),u=(e.end.getTime()-e.start.getTime())/6e4;return(0,C.jsxs)(TE,{$color:n,$past:e.end.getTime()<=r,children:[(0,C.jsx)(`span`,{className:`bar`}),(0,C.jsx)(`div`,{className:`time`,children:e.allDay||c?(0,C.jsx)(`span`,{className:`all-day`,children:c?a(`event_day`,c):a(`all_day`)}):(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`span`,{className:`start`,children:df(e.start,o)}),(0,C.jsx)(`span`,{className:`end`,children:df(e.end,o)})]})}),(0,C.jsxs)(`div`,{className:`body`,children:[(0,C.jsxs)(`div`,{className:`title`,children:[(0,C.jsx)(`span`,{className:`summary`,children:e.summary}),s!==null&&!e.allDay&&(0,C.jsx)(`span`,{className:`badge`,children:a(`happening_now`)}),i&&(0,C.jsx)(`span`,{className:`badge`,children:Z(e.start,o,r)})]}),(0,C.jsxs)(`div`,{className:`meta`,children:[e.location&&(0,C.jsxs)(`span`,{children:[(0,C.jsx)(X,{icon:`mdi:map-marker-outline`}),e.location]}),!e.allDay&&!c&&(0,C.jsxs)(`span`,{children:[(0,C.jsx)(X,{icon:`mdi:timer-outline`}),lf(u,o)]})]}),l&&(0,C.jsx)(`div`,{className:`description`,children:l}),s!==null&&!e.allDay&&(0,C.jsx)(`div`,{className:`progress`,children:(0,C.jsx)(`div`,{style:{width:`${s*100}%`}})})]})]})},kE=({entities:e})=>{let t=J(),n=q(),r=Wp(6e4),i=SE(e,14),[a,o]=(0,v.useState)([]),s=t=>dE(e.indexOf(t)),c=e=>o(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e]),l=(i??[]).map(({day:e,events:t})=>({day:e,events:t.filter(e=>!a.includes(e.calendar))})).filter(({events:e})=>e.length),u=mf(new Date(r)).getTime(),d=l.find(({day:e})=>e.getTime()===u)?.events.find(e=>!e.allDay&&e.start.getTime()>r);return(0,C.jsxs)(C.Fragment,{children:[e.length>1&&(0,C.jsx)(CE,{children:e.map(e=>(0,C.jsx)(DE,{entityId:e,color:s(e),shown:!a.includes(e),onToggle:()=>c(e)},e))}),i&&!l.length&&(0,C.jsxs)(EE,{children:[(0,C.jsx)(X,{className:`icon`,icon:`mdi:calendar-check-outline`}),t(`no_events`)]}),l.map(({day:e,events:i})=>{let a=hE(e,n,{today:t(`today`),tomorrow:t(`tomorrow`)},`long`,new Date(r));return(0,C.jsxs)(wE,{children:[(0,C.jsxs)(`h3`,{children:[a.label,a.date&&(0,C.jsx)(`span`,{children:a.date})]}),i.map(t=>(0,C.jsx)(OE,{event:t,day:e,color:s(t.calendar),now:r,next:t===d},`${t.calendar}-${t.start.getTime()}-${t.summary}`))]},e.getTime())})]})},AE=({open:e,onClose:t,entities:n})=>{let r=J();return(0,C.jsx)(ap,{open:e,onClose:t,title:r(`calendar`),icon:`mdi:calendar`,width:58,children:(0,C.jsx)(kE,{entities:n})})},jE=new WeakSet;function ME(e,t=!0,n=`y`){(0,v.useEffect)(()=>{let t=e.current;if(!t)return;let r=e=>n===`x`?e.clientX:e.clientY,i=()=>n===`x`?t.scrollLeft:t.scrollTop,a=()=>n===`x`?t.scrollWidth-t.clientWidth:t.scrollHeight-t.clientHeight,o=null,s=e=>{e.stopPropagation(),e.preventDefault()},c=e=>{e.pointerType!==`mouse`||e.button!==0||jE.has(e)||Yd(e,t)||a()<=0||(jE.add(e),o={id:e.pointerId,from:r(e),start:i(),moved:!1,last:r(e),lastT:e.timeStamp,velocity:0})},l=e=>{if(!o||e.pointerId!==o.id)return;if(e.buttons===0){u(e);return}let i=r(e)-o.from;if(!o.moved){if(Math.abs(i)<6)return;o.moved=!0,t.setPointerCapture(o.id),t.style.cursor=`grabbing`}let a=e.timeStamp-o.lastT;a>0&&(o.velocity=(r(e)-o.last)/a),o.last=r(e),o.lastT=e.timeStamp,n===`x`?t.scrollLeft=o.start-i:t.scrollTop=o.start-i},u=e=>{if(!o||e.pointerId!==o.id)return;let r=o;if(o=null,!r.moved)return;t.style.cursor=``,t.addEventListener(`click`,s,{capture:!0,once:!0}),window.setTimeout(()=>t.removeEventListener(`click`,s,{capture:!0}),0);let i=-r.velocity*250;t.scrollBy(n===`x`?{left:i,behavior:`smooth`}:{top:i,behavior:`smooth`})},d=e=>e.preventDefault();return t.addEventListener(`pointerdown`,c),t.addEventListener(`pointermove`,l),t.addEventListener(`pointerup`,u),t.addEventListener(`pointercancel`,u),t.addEventListener(`dragstart`,d),()=>{t.removeEventListener(`pointerdown`,c),t.removeEventListener(`pointermove`,l),t.removeEventListener(`pointerup`,u),t.removeEventListener(`pointercancel`,u),t.removeEventListener(`dragstart`,d)}},[e,t,n])}var NE=H.div`
  /* Scrolls when the days do not fit: how many do depends on the tablet. The
     bottom edge fades so a cut-off day reads as "more below", and the extra
     padding lets the last one scroll clear of the fade. A tap opens the
     calendar; a scroll gesture does not, because it never becomes a click. */
  flex: 1 1 0;
  min-height: 0;
  box-sizing: border-box;
  width: 100%;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: none;
  padding: ${U(.3)} 0 ${U(1.4)};
  cursor: pointer;
  mask-image: linear-gradient(to bottom, black calc(100% - ${U(1.4)}), transparent);
  -webkit-mask-image: linear-gradient(to bottom, black calc(100% - ${U(1.4)}), transparent);

  &::-webkit-scrollbar {
    display: none;
  }
`,PE=(0,v.memo)(({config:e})=>{let t=J(),[n,r]=(0,v.useState)(!1),i=(0,v.useCallback)(()=>r(!1),[]),a=(0,v.useRef)(null),o=Wp(6e4),s=SE(e.entities,sE.calendarDays),c=e.entities.length>0;ME(a,c);let l=(0,v.useMemo)(()=>{let t=s?.map(({day:e,events:t})=>({day:e,events:t.filter(e=>e.end.getTime()>o)}));if(!t)return t;let[n,...r]=t;return[n,...r.filter(({events:e})=>e.length).slice(0,Math.max(0,e.days-+!!n.events.length))]},[s,o,e.days]);return c?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(NE,{ref:a,role:`button`,tabIndex:0,onClick:()=>r(!0),onKeyDown:e=>(e.key===`Enter`||e.key===` `)&&r(!0),"aria-label":t(`calendar`),children:l?.map(({day:t,events:n})=>(0,C.jsx)(vE,{day:t,events:n,calendars:e.entities,now:o},t.getTime()))}),(0,C.jsx)(AE,{open:n,onClose:i,entities:e.entities})]}):null}),FE=6e5;function IE(){let e=id(),[t,n]=(0,v.useState)(null);(0,v.useEffect)(()=>{if(!e)return;let t=!0,r=0,i=(a=6)=>e.sendMessagePromise({type:`better_wall_dashboard/version`}).then(e=>t&&n(e)).catch(()=>{t&&a>1&&(r=window.setTimeout(()=>void i(a-1),15e3))});i();let a=window.setInterval(()=>void i(),FE),o=()=>{window.clearTimeout(r),r=window.setTimeout(()=>void i(),15e3)};return e.addEventListener(`ready`,o),()=>{t=!1,window.clearInterval(a),window.clearTimeout(r),e.removeEventListener(`ready`,o)}},[e]);let r=Fd();return{version:t,outdated:!!(r&&t&&t.app!==r)}}var LE=Object.assign({"../assets/weather_icons/clear-night.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cg%3e%3cpath%20fill='none'%20stroke='%2372b9d5'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='3'%20d='M46.66%2036.2a16.66%2016.66%200%2001-16.78-16.55%2016.29%2016.29%200%2001.55-4.15A16.56%2016.56%200%201048.5%2036.1c-.61.06-1.22.1-1.84.1z'/%3e%3canimateTransform%20attributeName='transform'%20dur='10s'%20repeatCount='indefinite'%20type='rotate'%20values='-5%2032%2032;15%2032%2032;-5%2032%2032'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/cloudy.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cg%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linejoin='round'%20stroke-width='3'%20d='M46.5%2031.5h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0h28a7%207%200%20000-14z'/%3e%3canimateTransform%20attributeName='transform'%20dur='7s'%20repeatCount='indefinite'%20type='translate'%20values='-3%200;%203%200;%20-3%200'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/exceptional.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cg%3e%3cpath%20fill='none'%20stroke='%23f59e0b'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M42.5%2032A10.5%2010.5%200%201132%2021.5%2010.5%2010.5%200%200142.5%2032zM32%2015.71V9.5m0%2045v-6.21m11.52-27.81l4.39-4.39M16.09%2047.91l4.39-4.39m0-23l-4.39-4.39m31.82%2031.78l-4.39-4.39M15.71%2032H9.5m45%200h-6.21'/%3e%3canimateTransform%20attributeName='transform'%20dur='45s'%20from='0%2032%2032'%20repeatCount='indefinite'%20to='360%2032%2032'%20type='rotate'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/fog.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linejoin='round'%20stroke-width='3'%20d='M46.5%2031.5h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0h28a7%207%200%20000-14z'/%3e%3cg%3e%3cpath%20fill='none'%20stroke='%23d1d5db'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M17%2058h30'/%3e%3canimateTransform%20attributeName='transform'%20begin='0s'%20dur='5s'%20repeatCount='indefinite'%20type='translate'%20values='-4%200;%204%200;%20-4%200'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='none'%20stroke='%23d1d5db'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M17%2052h30'/%3e%3canimateTransform%20attributeName='transform'%20begin='-4s'%20dur='5s'%20repeatCount='indefinite'%20type='translate'%20values='-4%200;%204%200;%20-4%200'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/hail.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='3'%20d='M43.67%2045.5h2.83a7%207%200%20000-14h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0'/%3e%3cg%3e%3ccircle%20cx='24'%20cy='45'%20r='1.5'%20fill='%2372b8d4'/%3e%3canimateTransform%20attributeName='transform'%20dur='0.6s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2018;%20-4%2014'/%3e%3canimate%20attributeName='opacity'%20dur='0.6s'%20repeatCount='indefinite'%20values='1;1;0'/%3e%3c/g%3e%3cg%3e%3ccircle%20cx='31'%20cy='45'%20r='1.5'%20fill='%2372b8d4'/%3e%3canimateTransform%20attributeName='transform'%20begin='-0.4s'%20dur='0.6s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2018;%20-4%2014'/%3e%3canimate%20attributeName='opacity'%20begin='-0.4s'%20dur='0.6s'%20repeatCount='indefinite'%20values='1;1;0'/%3e%3c/g%3e%3cg%3e%3ccircle%20cx='38'%20cy='45'%20r='1.5'%20fill='%2372b8d4'/%3e%3canimateTransform%20attributeName='transform'%20begin='-0.2s'%20dur='0.6s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2018;%20-4%2014'/%3e%3canimate%20attributeName='opacity'%20begin='-0.2s'%20dur='0.6s'%20repeatCount='indefinite'%20values='1;1;0'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/lightning-bolt.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='%23f59e0b'%20d='M29%2015.5l-6%2018h6l-3%2015%2015-21h-9l6-12h-9z'%3e%3canimate%20attributeName='opacity'%20dur='2s'%20repeatCount='indefinite'%20values='1;%201;%201;%201;%201;%201;%200.1;%201;%200.1;%201;%201;%200.1;%201;%200.1;%201'/%3e%3c/path%3e%3c/svg%3e`,"../assets/weather_icons/lightning-rainy.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='3'%20d='M43.67%2045.5h2.83a7%207%200%20000-14h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0'/%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M24.39%2043.03l-.78%204.94'/%3e%3canimateTransform%20attributeName='transform'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M31.39%2043.03l-.78%204.94'/%3e%3canimateTransform%20attributeName='transform'%20begin='-0.4s'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20begin='-0.4s'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M38.39%2043.03l-.78%204.94'/%3e%3canimateTransform%20attributeName='transform'%20begin='-0.2s'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20begin='-0.2s'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='%23f59e0b'%20d='M30%2036l-4%2012h4l-2%2010%2010-14h-6l4-8h-6z'/%3e%3canimate%20attributeName='opacity'%20dur='2s'%20repeatCount='indefinite'%20values='1;1;1;1;1;1;0.1;1;0.1;1;1;0.1;1;0.1;1'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/lightning.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='3'%20d='M43.67%2045.5h2.83a7%207%200%20000-14h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0'/%3e%3cg%3e%3cpath%20fill='%23f59e0b'%20d='M30%2036l-4%2012h4l-2%2010%2010-14h-6l4-8h-6z'/%3e%3canimate%20attributeName='opacity'%20dur='2s'%20repeatCount='indefinite'%20values='1;1;1;1;1;1;0.1;1;0.1;1;1;0.1;1;0.1;1'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/loader.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20100%20100'%3e%3cstyle%3e%20.loader%20{%20fill:%20%230e1315;%20}%20%3c/style%3e%3cg%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-1.160337552742616s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(30%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-1.0548523206751055s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(60%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-0.9493670886075949s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(90%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-0.8438818565400843s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(120%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-0.7383966244725738s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(150%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-0.6329113924050632s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(180%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-0.5274261603375527s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(210%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-0.42194092827004215s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(240%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-0.3164556962025316s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(270%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-0.21097046413502107s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(300%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-0.10548523206751054s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(330%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='0s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/partly-cloudy-night.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cdefs%3e%3cclipPath%20id='a'%3e%3cpath%20fill='none'%20d='M12%2035l-5.28-4.21-2-6%201-7%204-5%205-3h6l5%201%203%203L33%2020l-6%204h-6l-3%203v4l-4%202-2%202z'/%3e%3c/clipPath%3e%3c/defs%3e%3cg%20clip-path='url(%23a)'%3e%3cg%3e%3cpath%20fill='none'%20stroke='%2372b9d5'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='2'%20d='M29.33%2026.68a10.61%2010.61%200%2001-10.68-10.54A10.5%2010.5%200%200119%2013.5a10.54%2010.54%200%201011.5%2013.11%2011.48%2011.48%200%2001-1.17.07z'/%3e%3canimateTransform%20attributeName='transform'%20dur='10s'%20repeatCount='indefinite'%20type='rotate'%20values='-10%2019.22%2024.293;10%2019.22%2024.293;-10%2019.22%2024.293'/%3e%3c/g%3e%3c/g%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linejoin='round'%20stroke-width='3'%20d='M46.5%2031.5h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0h28a7%207%200%20000-14z'/%3e%3c/svg%3e`,"../assets/weather_icons/partlycloudy.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cdefs%3e%3cclipPath%20id='a'%3e%3cpath%20fill='none'%20d='M12%2035l-5.28-4.21-2-6%201-7%204-5%205-3h6l5%201%203%203L33%2020l-6%204h-6l-3%203v4l-4%202-2%202z'/%3e%3c/clipPath%3e%3c/defs%3e%3cg%20clip-path='url(%23a)'%3e%3cg%3e%3cpath%20fill='none'%20stroke='%23f59e0b'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M23.5%2024a4.5%204.5%200%2011-4.5-4.5%204.49%204.49%200%20014.5%204.5zM19%2015.67V12.5m0%2023v-3.17m5.89-14.22l2.24-2.24M10.87%2032.13l2.24-2.24m0-11.78l-2.24-2.24m16.26%2016.26l-2.24-2.24M7.5%2024h3.17m19.83%200h-3.17'/%3e%3canimateTransform%20attributeName='transform'%20dur='45s'%20from='0%2019%2024'%20repeatCount='indefinite'%20to='360%2019%2024'%20type='rotate'/%3e%3c/g%3e%3c/g%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linejoin='round'%20stroke-width='3'%20d='M46.5%2031.5h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0h28a7%207%200%20000-14z'/%3e%3c/svg%3e`,"../assets/weather_icons/pouring.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='3'%20d='M43.67%2045.5h2.83a7%207%200%20000-14h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0'/%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M24.39%2043.03l-.78%204.94'/%3e%3canimateTransform%20attributeName='transform'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M31.39%2043.03l-.78%204.94'/%3e%3canimateTransform%20attributeName='transform'%20begin='-0.4s'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20begin='-0.4s'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M38.39%2043.03l-.78%204.94'/%3e%3canimateTransform%20attributeName='transform'%20begin='-0.2s'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20begin='-0.2s'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/raindrop.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='3'%20d='M32%2017c-6.09%209-10%2014.62-10%2020.09a10%2010%200%200020%200C42%2031.62%2038.09%2026%2032%2017z'%3e%3canimateTransform%20attributeName='transform'%20calcMode='spline'%20dur='5s'%20keySplines='0.5%200%200.5%201;%200.5%200%200.5%201'%20repeatCount='indefinite'%20type='scale'%20values='1%201;%201%20.9;%201%201'/%3e%3c/path%3e%3c/svg%3e`,"../assets/weather_icons/rainy.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='3'%20d='M43.67%2045.5h2.83a7%207%200%20000-14h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0'/%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M24.39%2043.03l-.78%204.94'/%3e%3canimateTransform%20attributeName='transform'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M31.39%2043.03l-.78%204.94'/%3e%3canimateTransform%20attributeName='transform'%20begin='-0.4s'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20begin='-0.4s'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M38.39%2043.03l-.78%204.94'/%3e%3canimateTransform%20attributeName='transform'%20begin='-0.2s'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20begin='-0.2s'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/snowy-rainy.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='3'%20d='M43.67%2045.5h2.83a7%207%200%20000-14h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0'/%3e%3cg%3e%3ccircle%20cx='24'%20cy='45'%20r='1.25'%20fill='none'%20stroke='%2372b8d4'%20stroke-miterlimit='10'/%3e%3cpath%20fill='none'%20stroke='%2372b8d4'%20stroke-linecap='round'%20stroke-miterlimit='10'%20d='M26.17%2046.25l-1.09-.63m-2.16-1.24l-1.09-.63M24%2042.5v1.25m0%203.75v-1.25m-1.08-.63l-1.09.63m4.34-2.5l-1.09.63'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20begin='-2s'%20dur='4s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-6;%20-1%2012'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20dur='9s'%20repeatCount='indefinite'%20type='rotate'%20values='0%2024%2045;%20360%2024%2045'/%3e%3canimate%20attributeName='opacity'%20begin='-2s'%20dur='4s'%20repeatCount='indefinite'%20values='0;1;1;1;0'/%3e%3c/g%3e%3cg%3e%3ccircle%20cx='38'%20cy='45'%20r='1.25'%20fill='none'%20stroke='%2372b8d4'%20stroke-miterlimit='10'/%3e%3cpath%20fill='none'%20stroke='%2372b8d4'%20stroke-linecap='round'%20stroke-miterlimit='10'%20d='M40.17%2046.25l-1.09-.63m-2.16-1.24l-1.09-.63M38%2042.5v1.25m0%203.75v-1.25m-1.08-.63l-1.09.63m4.34-2.5l-1.09.63'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20begin='-1s'%20dur='4s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-6;%20-1%2012'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20dur='9s'%20repeatCount='indefinite'%20type='rotate'%20values='0%2038%2045;%20360%2038%2045'/%3e%3canimate%20attributeName='opacity'%20begin='-1s'%20dur='4s'%20repeatCount='indefinite'%20values='0;1;1;1;0'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M24.08%2045.01l-.16.98'/%3e%3canimateTransform%20attributeName='transform'%20dur='1.5s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20dur='1.5s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M31.08%2045.01l-.16.98'/%3e%3canimateTransform%20attributeName='transform'%20begin='-0.5s'%20dur='1.5s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20begin='-0.5s'%20dur='1.5s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M38.08%2045.01l-.16.98'/%3e%3canimateTransform%20attributeName='transform'%20begin='-1s'%20dur='1.5s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20begin='-1s'%20dur='1.5s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/snowy.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='3'%20d='M43.67%2045.5h2.83a7%207%200%20000-14h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0'/%3e%3cg%3e%3ccircle%20cx='31'%20cy='45'%20r='1.25'%20fill='none'%20stroke='%2372b8d4'%20stroke-miterlimit='10'/%3e%3cpath%20fill='none'%20stroke='%2372b8d4'%20stroke-linecap='round'%20stroke-miterlimit='10'%20d='M33.17%2046.25l-1.09-.63m-2.16-1.24l-1.09-.63M31%2042.5v1.25m0%203.75v-1.25m-1.08-.63l-1.09.63m4.34-2.5l-1.09.63'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20dur='4s'%20repeatCount='indefinite'%20type='translate'%20values='-1%20-6;%201%2012'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20dur='9s'%20repeatCount='indefinite'%20type='rotate'%20values='0%2031%2045;%20360%2031%2045'/%3e%3canimate%20attributeName='opacity'%20dur='4s'%20repeatCount='indefinite'%20values='0;1;1;1;0'/%3e%3c/g%3e%3cg%3e%3ccircle%20cx='24'%20cy='45'%20r='1.25'%20fill='none'%20stroke='%2372b8d4'%20stroke-miterlimit='10'/%3e%3cpath%20fill='none'%20stroke='%2372b8d4'%20stroke-linecap='round'%20stroke-miterlimit='10'%20d='M26.17%2046.25l-1.09-.63m-2.16-1.24l-1.09-.63M24%2042.5v1.25m0%203.75v-1.25m-1.08-.63l-1.09.63m4.34-2.5l-1.09.63'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20begin='-2s'%20dur='4s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-6;%20-1%2012'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20dur='9s'%20repeatCount='indefinite'%20type='rotate'%20values='0%2024%2045;%20360%2024%2045'/%3e%3canimate%20attributeName='opacity'%20begin='-2s'%20dur='4s'%20repeatCount='indefinite'%20values='0;1;1;1;0'/%3e%3c/g%3e%3cg%3e%3ccircle%20cx='38'%20cy='45'%20r='1.25'%20fill='none'%20stroke='%2372b8d4'%20stroke-miterlimit='10'/%3e%3cpath%20fill='none'%20stroke='%2372b8d4'%20stroke-linecap='round'%20stroke-miterlimit='10'%20d='M40.17%2046.25l-1.09-.63m-2.16-1.24l-1.09-.63M38%2042.5v1.25m0%203.75v-1.25m-1.08-.63l-1.09.63m4.34-2.5l-1.09.63'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20begin='-1s'%20dur='4s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-6;%20-1%2012'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20dur='9s'%20repeatCount='indefinite'%20type='rotate'%20values='0%2038%2045;%20360%2038%2045'/%3e%3canimate%20attributeName='opacity'%20begin='-1s'%20dur='4s'%20repeatCount='indefinite'%20values='0;1;1;1;0'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/sunny.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cg%3e%3cpath%20fill='none'%20stroke='%23f59e0b'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M42.5%2032A10.5%2010.5%200%201132%2021.5%2010.5%2010.5%200%200142.5%2032zM32%2015.71V9.5m0%2045v-6.21m11.52-27.81l4.39-4.39M16.09%2047.91l4.39-4.39m0-23l-4.39-4.39m31.82%2031.78l-4.39-4.39M15.71%2032H9.5m45%200h-6.21'/%3e%3canimateTransform%20attributeName='transform'%20dur='45s'%20from='0%2032%2032'%20repeatCount='indefinite'%20to='360%2032%2032'%20type='rotate'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/thermometer-colder.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3ccircle%20cx='32'%20cy='42'%20r='4'%20fill='%23ef4444'/%3e%3cpath%20fill='none'%20stroke='%23ef4444'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M32%2033v8.5'%3e%3canimateTransform%20attributeName='transform'%20dur='1s'%20repeatCount='indefinite'%20type='translate'%20values='0%200;%200%201;%200%200'/%3e%3c/path%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='2'%20d='M44%2026v12l-3-3.45L44%2038l3-3.45'/%3e%3canimateTransform%20attributeName='transform'%20begin='0s'%20dur='1.5s'%20keyTimes='0.0;%200.5;%200.9;%201.0'%20repeatCount='indefinite'%20type='translate'%20values='0%200;%200%200;%200%206;%200%206'/%3e%3canimate%20attributeName='opacity'%20dur='1.5s'%20keyTimes='0.0;%200.3;%200.8;%200.9;%201.0'%20repeatCount='indefinite'%20values='0;%201;%201;%200;%200'/%3e%3c/g%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='2'%20d='M39%2041.9a7%207%200%2011-14%200%207.12%207.12%200%20013-5.83v-17a4%204%200%20118%200v17a7.12%207.12%200%20013%205.83zM32.5%2025h3m-3-4h3m-3%208h3'/%3e%3c/svg%3e`,"../assets/weather_icons/thermometer-warmer.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3ccircle%20cx='32'%20cy='42'%20r='4'%20fill='%23ef4444'/%3e%3cpath%20fill='none'%20stroke='%23ef4444'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M32%2019v22.5'%3e%3canimateTransform%20attributeName='transform'%20dur='1s'%20repeatCount='indefinite'%20type='translate'%20values='0%200;%200%201;%200%200'/%3e%3c/path%3e%3cg%3e%3cpath%20fill='none'%20stroke='%23ef4444'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='2'%20d='M44%2038V26l-3%203.45L44%2026l3%203.45'/%3e%3canimateTransform%20attributeName='transform'%20begin='0s'%20dur='1.5s'%20keyTimes='0.0;%200.5;%200.9;%201.0'%20repeatCount='indefinite'%20type='translate'%20values='0%200;%200%200;%200%20-6;%200%20-6'/%3e%3canimate%20attributeName='opacity'%20dur='1.5s'%20keyTimes='0.0;%200.3;%200.8;%200.9;%201.0'%20repeatCount='indefinite'%20values='0;%201;%201;%200;%200'/%3e%3c/g%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='2'%20d='M39%2041.9a7%207%200%2011-14%200%207.12%207.12%200%20013-5.83v-17a4%204%200%20118%200v17a7.12%207.12%200%20013%205.83zM32.5%2025h3m-3-4h3m-3%208h3'/%3e%3c/svg%3e`,"../assets/weather_icons/umbrella.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23d1d5db'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='3'%20d='M32%2032.69v12.5c0%202.12-1.9%202.12-3%202.12a3%203%200%2001-3-2.12m6-28.69v1'/%3e%3cpath%20fill='none'%20stroke='%23ef4444'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='2'%20d='M45.5%2033.12c0-8.28-6-15-13.5-15s-13.5%206.72-13.5%2015l1.43-.91a6%206%200%20016.58.08l1.24.83.77-.54a6%206%200%20017%200l.77.54%201.24-.83a6%206%200%20016.58-.08z'%3e%3canimateTransform%20attributeName='transform'%20dur='2s'%20repeatCount='indefinite'%20type='translate'%20values='0%200;%200%200.5;%200%200'/%3e%3c/path%3e%3c/svg%3e`,"../assets/weather_icons/uv-index-10.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cg%3e%3cpath%20fill='none'%20stroke='%23f59e0b'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M42.5%2032A10.5%2010.5%200%201132%2021.5%2010.5%2010.5%200%200142.5%2032zM32%2015.71V9.5m0%2045v-6.21m11.52-27.81l4.39-4.39M16.09%2047.91l4.39-4.39m0-23l-4.39-4.39m31.82%2031.78l-4.39-4.39M15.71%2032H9.5m45%200h-6.21'/%3e%3canimateTransform%20attributeName='transform'%20dur='45s'%20from='0%2032%2032'%20repeatCount='indefinite'%20to='360%2032%2032'%20type='rotate'/%3e%3c/g%3e%3crect%20width='21'%20height='21'%20x='33.5'%20y='33.5'%20fill='%23ff3c00'%20stroke='%23fff'%20stroke-miterlimit='10'%20stroke-width='2'%20rx='6'/%3e%3cpath%20fill='%23fff'%20d='M41.9%2040.1a.5.5%200%2001.1.36v7.08a.5.5%200%2001-.1.36.46.46%200%2001-.35.1h-.89a.46.46%200%2001-.35-.1.5.5%200%2001-.1-.36v-5.29l-1.07.62a.42.42%200%2001-.68-.18l-.38-.69a.45.45%200%2001-.07-.35.64.64%200%2001.29-.27l2-1.18a1.24%201.24%200%2001.64-.18h.63a.46.46%200%2001.33.08zM44.8%2040.72a3.74%203.74%200%20014.41%200%202.54%202.54%200%2001.79%202v2.6a2.53%202.53%200%2001-.79%202A3.09%203.09%200%200147%2048a3.14%203.14%200%2001-2.21-.73%202.53%202.53%200%2001-.8-2v-2.6a2.51%202.51%200%2001.81-1.95zm3.1%201.16a1.33%201.33%200%2000-.89-.27%201.35%201.35%200%2000-.91.27%201%201%200%2000-.32.79v2.65a1%201%200%2000.32.79%201.31%201.31%200%2000.91.28%201.28%201.28%200%2000.89-.28%201%201%200%2000.32-.79v-2.65a1%201%200%2000-.32-.79z'/%3e%3c/svg%3e`,"../assets/weather_icons/uv-index-11.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cg%3e%3cpath%20fill='none'%20stroke='%23f59e0b'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M42.5%2032A10.5%2010.5%200%201132%2021.5%2010.5%2010.5%200%200142.5%2032zM32%2015.71V9.5m0%2045v-6.21m11.52-27.81l4.39-4.39M16.09%2047.91l4.39-4.39m0-23l-4.39-4.39m31.82%2031.78l-4.39-4.39M15.71%2032H9.5m45%200h-6.21'/%3e%3canimateTransform%20attributeName='transform'%20dur='45s'%20from='0%2032%2032'%20repeatCount='indefinite'%20to='360%2032%2032'%20type='rotate'/%3e%3c/g%3e%3crect%20width='21'%20height='21'%20x='33.5'%20y='33.5'%20fill='%239936d4'%20stroke='%23fff'%20stroke-miterlimit='10'%20stroke-width='2'%20rx='6'/%3e%3cpath%20fill='%23fff'%20d='M42.9%2040.1a.5.5%200%2001.1.36v7.08a.5.5%200%2001-.1.36.46.46%200%2001-.35.1h-.89a.46.46%200%2001-.35-.1.5.5%200%2001-.1-.36v-5.29l-1.07.62a.42.42%200%2001-.68-.18l-.39-.69a.43.43%200%20010-.35.56.56%200%2001.28-.27l2-1.18a1.18%201.18%200%2001.63-.18h.63a.46.46%200%2001.29.08zM47.9%2040.1a.5.5%200%2001.1.36v7.08a.5.5%200%2001-.1.36.46.46%200%2001-.35.1h-.89a.46.46%200%2001-.35-.1.5.5%200%2001-.1-.36v-5.29l-1.07.62a.42.42%200%2001-.68-.18l-.38-.69a.45.45%200%2001-.07-.35.64.64%200%2001.29-.27l2-1.18a1.24%201.24%200%2001.64-.18h.63a.46.46%200%2001.33.08z'/%3e%3c/svg%3e`,"../assets/weather_icons/uv-index-9.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cg%3e%3cpath%20fill='none'%20stroke='%23f59e0b'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M42.5%2032A10.5%2010.5%200%201132%2021.5%2010.5%2010.5%200%200142.5%2032zM32%2015.71V9.5m0%2045v-6.21m11.52-27.81l4.39-4.39M16.09%2047.91l4.39-4.39m0-23l-4.39-4.39m31.82%2031.78l-4.39-4.39M15.71%2032H9.5m45%200h-6.21'/%3e%3canimateTransform%20attributeName='transform'%20dur='45s'%20from='0%2032%2032'%20repeatCount='indefinite'%20to='360%2032%2032'%20type='rotate'/%3e%3c/g%3e%3crect%20width='21'%20height='21'%20x='33.5'%20y='33.5'%20fill='%23ff3c00'%20stroke='%23fff'%20stroke-miterlimit='10'%20stroke-width='2'%20rx='6'/%3e%3cpath%20fill='%23fff'%20d='M43.89%2045a3.21%203.21%200%2001-2.18-.63%202.38%202.38%200%2001-.71-1.84%202.25%202.25%200%2001.8-1.85A3.29%203.29%200%200144%2040a3%203%200%20012.23.76%202.84%202.84%200%2001.77%202.12v2.24a2.81%202.81%200%2001-.78%202.12A3%203%200%200144%2048a2.75%202.75%200%2001-2.88-1.73.4.4%200%20010-.35.53.53%200%2001.29-.21l.78-.29a.42.42%200%2001.34%200%20.75.75%200%2001.22.31%201.21%201.21%200%20001.26.69%201.11%201.11%200%20001.27-1.25v-.23a6.78%206.78%200%2001-1.39.06zm.11-3.41q-1.26%200-1.26.93a.84.84%200%2000.29.7%201.63%201.63%200%20001%20.23%203.43%203.43%200%20001.26-.18v-.48q-.03-1.2-1.29-1.2z'/%3e%3c/svg%3e`,"../assets/weather_icons/windy-variant.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-dasharray='35%2022'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M43.64%2020a5%205%200%20113.61%208.46h-35.5'%3e%3canimate%20attributeName='stroke-dashoffset'%20dur='2s'%20repeatCount='indefinite'%20values='-57;%2057'/%3e%3c/path%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-dasharray='24%2015'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M29.14%2044a5%205%200%20103.61-8.46h-21'%3e%3canimate%20attributeName='stroke-dashoffset'%20begin='-1.5s'%20dur='2s'%20repeatCount='indefinite'%20values='-39;%2039'/%3e%3c/path%3e%3c/svg%3e`,"../assets/weather_icons/windy.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-dasharray='35%2022'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M43.64%2020a5%205%200%20113.61%208.46h-35.5'%3e%3canimate%20attributeName='stroke-dashoffset'%20dur='2s'%20repeatCount='indefinite'%20values='-57;%2057'/%3e%3c/path%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-dasharray='24%2015'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M29.14%2044a5%205%200%20103.61-8.46h-21'%3e%3canimate%20attributeName='stroke-dashoffset'%20begin='-1.5s'%20dur='2s'%20repeatCount='indefinite'%20values='-39;%2039'/%3e%3c/path%3e%3c/svg%3e`}),RE=e=>LE[`../assets/weather_icons/${e}.svg`],zE=[`clear-night`,`cloudy`,`exceptional`,`fog`,`hail`,`lightning`,`lightning-rainy`,`partlycloudy`,`pouring`,`rainy`,`snowy`,`snowy-rainy`,`sunny`,`windy`,`windy-variant`];function BE(e,t){return e?t&&e===`sunny`?`clear-night`:t&&e===`partlycloudy`?`partly-cloudy-night`:zE.includes(e)?e:`exceptional`:`cloudy`}function VE(e,t){return RE(BE(e,t))??RE(`cloudy`)}var HE={en:{"clear-night":`Clear`,cloudy:`Cloudy`,exceptional:`Exceptional`,fog:`Fog`,hail:`Hail`,lightning:`Lightning`,"lightning-rainy":`Thunderstorm`,partlycloudy:`Partly cloudy`,pouring:`Pouring`,rainy:`Rainy`,snowy:`Snowy`,"snowy-rainy":`Sleet`,sunny:`Sunny`,windy:`Windy`,"windy-variant":`Windy and cloudy`},de:{"clear-night":`Klar`,cloudy:`Bewölkt`,exceptional:`Außergewöhnlich`,fog:`Nebel`,hail:`Hagel`,lightning:`Gewitter`,"lightning-rainy":`Gewitter mit Regen`,partlycloudy:`Teilweise bewölkt`,pouring:`Starkregen`,rainy:`Regnerisch`,snowy:`Schnee`,"snowy-rainy":`Schneeregen`,sunny:`Sonnig`,windy:`Windig`,"windy-variant":`Windig und bewölkt`}};function UE(e,t){return e?(HE[t.split(`-`)[0]]??HE.en)[e]??e:``}var WE={en:[`N`,`NE`,`E`,`SE`,`S`,`SW`,`W`,`NW`],de:[`N`,`NO`,`O`,`SO`,`S`,`SW`,`W`,`NW`]};function GE(e,t){return(WE[t.split(`-`)[0]]??WE.en)[Math.round((e%360+360)%360/45)%8]}var KE={hPa:1,mbar:1,Pa:.01,kPa:10,inHg:33.8639,mmHg:1.33322,psi:68.9476};function qE(e,t){return e*(KE[t??`hPa`]??1)}function JE(e){return Math.min(1,Math.max(0,(e-960)/100))}var YE=864e5;function XE(e,t,n){let r=Date.parse(t??``),i=Date.parse(n??``);if(!Number.isFinite(e)||!Number.isFinite(r)||!Number.isFinite(i))return null;let a=e=>(e%YE+YE)%YE;return a(e-i)<a(r-i)}var ZE=H.img`
  width: ${({$size:e})=>e};
  height: ${({$size:e})=>e};
  flex-shrink: 0;
  display: block;
`;function QE(e,t){let n=`<!-- ${t} -->`;return e.startsWith(`data:image/svg+xml;base64,`)?`data:image/svg+xml;base64,${btoa(atob(e.slice(26))+n)}`:e.startsWith(`data:image/svg+xml,`)?`${e}${encodeURIComponent(n)}`:`${e}${e.includes(`?`)?`&`:`?`}timeline=${encodeURIComponent(t)}`}var $E=(0,v.memo)(({condition:e,night:t=!1,size:n,timeline:r})=>{let i=VE(e,t),a=i&&r?QE(i,r):i;return a?(0,C.jsx)(ZE,{src:a,alt:``,$size:n,draggable:!1}):null}),eD=({children:e})=>{let t=(0,v.useRef)(null);return ME(t),(0,C.jsx)($f,{ref:t,children:e})};function tD(e,t,n){let r=id(),[i,a]=(0,v.useState)(null),o=`${e}|${t}|${n}`;return(0,v.useEffect)(()=>{if(!r)return;let i=!1;return r.sendMessagePromise({type:`history/history_during_period`,entity_ids:[e],start_time:new Date(Date.now()-n*36e5).toISOString(),minimal_response:!1,no_attributes:!1,significant_changes_only:!1}).then(n=>{if(i)return;let r=(n[e]??[]).map(e=>Number(e.a?.[t]));a({key:o,value:Pp(r)})}).catch(()=>!i&&a({key:o,value:null})),()=>{i=!0}},[r,e,t,n,o]),i?.key===o?i.value:null}var nD=120,rD=68,iD=60,aD=62,oD=40,sD=5,cD=H.div`
  grid-column: 1 / -1;
  position: relative;
  justify-self: center;
  width: 100%;
  max-width: ${U(11)};
  aspect-ratio: ${nD} / ${rD};
  margin-top: ${U(.7)};
  color: ${({theme:e})=>e.text.secondary};

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  .glyph {
    position: absolute;
    width: 15%;
    aspect-ratio: 1;
    transform: translate(-50%, -50%);
  }
`,lD=(e,t=oD)=>{let n=Math.PI*(1+e);return{x:+(iD+t*Math.cos(n)).toFixed(2),y:+(aD+t*Math.sin(n)).toFixed(2)}},uD=(e,t)=>{let n=lD(e),r=lD(t);return`M ${n.x} ${n.y} A ${oD} ${oD} 0 0 1 ${r.x} ${r.y}`},dD=e=>[lD(e,oD-sD/2),lD(e-.035,45.5),lD(e+.035,45.5)].map(({x:e,y:t})=>`${e},${t}`).join(` `),fD=[{fraction:.14,icon:`mdi:weather-pouring`},{fraction:.5,icon:`mdi:weather-partly-cloudy`},{fraction:.86,icon:`mdi:weather-sunny`}],pD=({entityId:e,value:t,unit:n})=>{let r=J(),i=q(),a=z(),o=tD(e,`pressure`,72),s=e=>JE(qE(e,n)),c=n===`inHg`||n===`kPa`?2:0,l=lD(s(t)),u=o&&o.max>o.min?o:null;return(0,C.jsxs)(`div`,{className:`tall`,children:[(0,C.jsx)(X,{className:`icon`,icon:`mdi:gauge`}),(0,C.jsx)(`span`,{className:`label`,children:r(`pressure`)}),(0,C.jsxs)(`span`,{className:`value`,children:[sf(t,i,c),` `,n??`hPa`]}),(0,C.jsxs)(cD,{children:[(0,C.jsxs)(`svg`,{viewBox:`0 0 ${nD} ${rD}`,"aria-hidden":`true`,children:[(0,C.jsx)(`path`,{d:uD(0,1),fill:`none`,stroke:`rgba(255, 255, 255, 0.08)`,strokeWidth:sD,strokeLinecap:`round`}),u&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`polygon`,{points:dD(s(u.min)),fill:a.colors.temperature,"data-tip":`${r(`pressure_low`)}: ${sf(u.min,i,c)}`}),(0,C.jsx)(`polygon`,{points:dD(s(u.max)),fill:a.colors.alert,"data-tip":`${r(`pressure_high`)}: ${sf(u.max,i,c)}`})]}),(0,C.jsx)(`circle`,{cx:l.x,cy:l.y,r:4.6,fill:`#fff`,stroke:`#1c1c20`,strokeWidth:2})]}),fD.map(e=>{let t=lD(e.fraction,55);return(0,C.jsx)(`span`,{className:`glyph`,style:{left:`${t.x/nD*100}%`,top:`${t.y/rD*100}%`},children:(0,C.jsx)(X,{icon:e.icon,size:`100%`})},e.icon)})]})]})},mD=29.530588853,hD=Date.UTC(2e3,0,6,18,14),gD=864e5;function _D(e){return((e-hD)/gD%mD+mD)%mD}function vD(e){return(1-Math.cos(2*Math.PI*_D(e)/mD))/2}function yD(e){return _D(e)<mD/2}function bD(e){return e+(mD/2-_D(e)+mD)%mD*gD}function xD(e,t,n,r=!1){let i=Math.min(1,Math.max(0,e)),a=Math.abs(2*i-1)*n,o=t!==r,s=+!!o,c=i<.5===o?0:1;return`M0,${-n} A${n},${n} 0 0 ${s} 0,${n} A${a.toFixed(2)},${n} 0 0 ${c} 0,${-n} Z`}var SD={new_moon:`moon_new_moon`,waxing_crescent:`moon_waxing_crescent`,first_quarter:`moon_first_quarter`,waxing_gibbous:`moon_waxing_gibbous`,full_moon:`moon_full_moon`,waning_gibbous:`moon_waning_gibbous`,last_quarter:`moon_last_quarter`,waning_crescent:`moon_waning_crescent`},CD=H.div`
  .label,
  .value {
    grid-column: 1 / -1;
  }
`,wD=H.div`
  grid-column: 1 / -1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${U(.35)};
  margin-top: ${U(.5)};

  svg {
    width: ${U(4.6)};
    height: ${U(4.6)};
    overflow: visible;
  }

  .details {
    font-size: ${U(.82)};
    color: ${({theme:e})=>e.text.secondary};
    text-align: center;
  }
`,TD=(0,v.memo)(({entityId:e})=>{let t=J(),n=q(),r=K(e),i=I(e=>e.config?.latitude),a=Wp(36e5);if(!r)return null;let o=SD[r.state],s=vD(a),c=new Date(bD(a)).toLocaleDateString(n,{day:`numeric`,month:`short`});return(0,C.jsxs)(CD,{className:`tall`,children:[(0,C.jsx)(`span`,{className:`label`,children:t(`moon`)}),(0,C.jsx)(`span`,{className:`value`,children:o?t(o):r.state}),(0,C.jsxs)(wD,{children:[(0,C.jsxs)(`svg`,{viewBox:`-12 -12 24 24`,"aria-hidden":`true`,children:[(0,C.jsx)(`defs`,{children:(0,C.jsxs)(`radialGradient`,{id:`bwd-moon-lit`,cx:`40%`,cy:`35%`,r:`75%`,children:[(0,C.jsx)(`stop`,{offset:`0`,stopColor:`#f6f3ea`}),(0,C.jsx)(`stop`,{offset:`1`,stopColor:`#c3bfb2`})]})}),(0,C.jsx)(`circle`,{r:11.5,fill:`rgba(255, 246, 220, 1)`,opacity:.04+s*.08}),(0,C.jsx)(`circle`,{r:10,fill:`rgba(255, 255, 255, 0.07)`,stroke:`rgba(255, 255, 255, 0.12)`,strokeWidth:.4}),(0,C.jsx)(`path`,{d:xD(s,yD(a),10,(i??0)<0),fill:`url(#bwd-moon-lit)`})]}),(0,C.jsxs)(`span`,{className:`details`,children:[t(`moon_lit`,{percent:Math.round(s*100)}),` · `,t(`moon_next_full`,{date:c})]})]})]})});function ED(){return I(e=>Object.values(e.entitiesRegistryDisplay).find(e=>e.platform===`moon`&&e.entity_id.startsWith(`sensor.`))?.entity_id)}var DD=[`distance`,`azimuth`,`counter`];function OD(e){let t={};for(let n of e){if(n.pl!==`blitzortung`||!n.ei.startsWith(`sensor.`))continue;let e=DD.find(e=>e===n.tk);e&&!t[e]&&(t[e]=n.ei)}return t.distance?{distance:t.distance,azimuth:t.azimuth??``,counter:t.counter??``}:null}var kD=e=>e*Math.PI/180;function AD(e,t){let n=kD(e.lat),r=kD(t.lat),i=kD(t.lon-e.lon),a=Math.sin(i)*Math.cos(r),o=Math.cos(n)*Math.sin(r)-Math.sin(n)*Math.cos(r)*Math.cos(i);return(Math.atan2(a,o)*180/Math.PI+360)%360}function jD(e){return[10,25,50,100,200,500,1e3,2e3,5e3].find(t=>e<=t)??Math.ceil(e/1e3)*1e3}function MD(e,t){let n=Math.min(1,e.distance/t);return{x:n*Math.sin(kD(e.bearing)),y:-n*Math.cos(kD(e.bearing))}}var ND=H(Bm)`
  grid-template-columns: ${U(7.8)} repeat(2, minmax(0, 1fr));

  > .radar {
    display: block;
    grid-row: span 2;
    padding: ${U(.4)};
  }

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`,PD=50,FD=({lightning:e,range:t})=>{let n=z(),r=e.strikes[0]?.time??0,i=e.strikes[e.strikes.length-1]?.time??r,a=e=>r===i?0:(r-e)/(r-i);return(0,C.jsx)(`div`,{className:`radar`,children:(0,C.jsxs)(`svg`,{viewBox:`-56 -56 112 112`,"aria-hidden":`true`,children:[(0,C.jsxs)(`g`,{fill:`none`,stroke:`rgba(255, 255, 255, 0.08)`,strokeWidth:1.5,children:[(0,C.jsx)(`circle`,{r:PD}),(0,C.jsx)(`circle`,{r:PD/2}),(0,C.jsx)(`path`,{d:`M 0 -50 V ${PD} M -50 0 H ${PD}`,strokeWidth:1})]}),(0,C.jsx)(`path`,{d:`M 0 -55 V -45`,stroke:`rgba(255, 255, 255, 0.35)`,strokeWidth:2,strokeLinecap:`round`}),[...e.strikes].reverse().map((r,i)=>{let o=MD(r,t),s=i===e.strikes.length-1;return(0,C.jsx)(`circle`,{cx:o.x*PD,cy:o.y*PD,r:s?3.6:2.4,fill:n.colors.warm,opacity:1-.75*a(r.time)},`${r.time}-${i}`)}),(0,C.jsx)(`circle`,{r:3.6,fill:`#fff`,stroke:`#1c1c20`,strokeWidth:1.8})]})})},ID=()=>{let e=J();return(0,C.jsxs)(`div`,{children:[(0,C.jsx)(X,{className:`icon`,icon:`mdi:flash-off-outline`}),(0,C.jsx)(`span`,{className:`label`,children:e(`lightning_nearby`)}),(0,C.jsx)(`span`,{className:`value`,children:e(`lightning_none`)})]})},LD=({lightning:e})=>{let t=J(),n=q(),r=Wp(3e4),i=rf(K(e.sensors.counter||void 0)?.state),a=rf(K(e.sensors.azimuth||void 0)?.state),o=e.strikes[0],s=Math.min(...e.strikes.map(e=>e.distance)),c=a??o?.bearing,l=i||e.strikes.length,u=jD(Math.max(...e.strikes.map(e=>e.distance)));return(0,C.jsxs)(ND,{children:[(0,C.jsx)(FD,{lightning:e,range:u}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(X,{className:`icon`,icon:`mdi:flash`}),(0,C.jsx)(`span`,{className:`label`,children:t(`lightning_within`,{range:u,unit:e.unit})}),(0,C.jsx)(`span`,{className:`value`,children:t(`lightning_count`,{count:l})})]}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(X,{className:`icon`,icon:`mdi:map-marker-radius-outline`}),(0,C.jsx)(`span`,{className:`label`,children:t(`lightning_nearest`)}),(0,C.jsx)(`span`,{className:`value`,children:`${sf(s,n,0)} ${e.unit}`})]}),c!=null&&(0,C.jsxs)(`div`,{children:[(0,C.jsx)(X,{className:`icon`,icon:`mdi:compass-outline`}),(0,C.jsx)(`span`,{className:`label`,children:t(`lightning_direction`)}),(0,C.jsx)(`span`,{className:`value`,children:GE(c,n)})]}),o&&Number.isFinite(o.time)&&(0,C.jsxs)(`div`,{children:[(0,C.jsx)(X,{className:`icon`,icon:`mdi:clock-outline`}),(0,C.jsx)(`span`,{className:`label`,children:t(`lightning_last`)}),(0,C.jsx)(`span`,{className:`value`,children:Z(new Date(o.time),n,r)})]})]})};function RD(){let e=id(),[t,n]=(0,v.useState)(null);return(0,v.useEffect)(()=>{if(!e)return;let t=!1;return e.sendMessagePromise({type:`config/entity_registry/list_for_display`}).then(e=>!t&&n(OD(e.entities??[]))).catch(()=>!t&&n(null)),()=>{t=!0}},[e]),t}function zD(){let e=RD(),t=I(e=>{let t=e.entities[`zone.home`]?.attributes,n=[`${t?.latitude},${t?.longitude}`];for(let[t,r]of Object.entries(e.entities)){if(!t.startsWith(`geo_location.`)||r.attributes.source!==`blitzortung`)continue;let e=r.attributes;n.push([r.state,e.latitude,e.longitude,e.publication_date,e.unit_of_measurement].join(`,`))}return n.join(`|`)});return(0,v.useMemo)(()=>{if(!e)return null;let[n,...r]=t.split(`|`),[i,a]=n.split(`,`).map(Number),o=`km`,s=r.map(e=>{let[t,n,r,s,c]=e.split(`,`);return c&&(o=c),{distance:Number(t),bearing:AD({lat:i,lon:a},{lat:Number(n),lon:Number(r)}),time:Date.parse(s)}}).filter(e=>Number.isFinite(e.distance)&&Number.isFinite(e.bearing)).sort((e,t)=>t.time-e.time);return{sensors:e,strikes:s,unit:o}},[e,t])}function BD(e,t){let[n,r]=(0,v.useState)(null),[i,a]=(0,v.useState)(!1);return dd(e?`${e}|${t}`:null,()=>({type:`weather/subscribe_forecast`,entity_id:e,forecast_type:t}),e=>{a(!1),r(e.forecast??[])},()=>a(!0)),{forecast:n,unsupported:i}}var VD=H.div`
  display: grid;
  grid-template-columns: auto auto minmax(0, 1fr);
  align-items: center;
  gap: ${U(1.4)};

  .reading {
    display: flex;
    align-items: center;
    gap: ${U(1)};
  }

  .temperature {
    font-size: ${U(4)};
    font-weight: 300;
    line-height: 1;
    white-space: nowrap;
  }

  .condition {
    font-size: ${U(1.3)};
    margin-top: ${U(.3)};
  }

  .feels {
    font-size: ${U(1)};
    color: ${({theme:e})=>e.text.secondary};
    margin-top: ${U(.2)};
  }

  /* Today's high and low, marked as in the sidebar's weather button. */
  .today {
    display: flex;
    flex-direction: column;
    gap: ${U(.2)};
    font-size: ${U(1.2)};
  }

  .today div {
    display: flex;
    align-items: center;
    gap: ${U(.15)};
  }

  .today .icon {
    font-size: ${U(1.4)};
    color: ${({theme:e})=>e.text.secondary};
  }
`,HD=H.h3`
  margin: ${U(.6)} 0 0;
  font-size: ${U(1.15)};
  font-weight: 600;
`,UD=H.div`
  min-width: 0;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
  /* Fades out at the right, so a strip longer than the room reads as more. */
  mask-image: linear-gradient(to right, black calc(100% - ${U(2)}), transparent);
  -webkit-mask-image: linear-gradient(to right, black calc(100% - ${U(2)}), transparent);

  &::-webkit-scrollbar {
    display: none;
  }

  .strip {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: ${U(4.6)};
    width: max-content;
    padding-right: ${U(2)};
  }

  .hour {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${U(.15)};
    font-size: ${U(.95)};
  }

  .time {
    color: ${({theme:e})=>e.text.secondary};
  }

  .temp {
    font-size: ${U(1.15)};
    font-weight: 600;
  }

  .rain {
    min-height: 1.2em;
    font-size: ${U(.8)};
    color: ${({theme:e})=>e.colors.temperature};
  }
`,WD=H.div`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  padding: ${U(.8)} ${U(.4)};
  border-radius: ${U(1.2)};
  background: ${({theme:e})=>e.bubble.inset};

  > div {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${U(.3)};
    min-width: 0;
  }

  .day {
    font-size: ${U(1)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .high {
    font-size: ${U(1.25)};
    font-weight: 600;
    margin-top: ${U(.2)};
  }

  .low {
    font-size: ${U(1.1)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .rain {
    display: flex;
    align-items: center;
    gap: ${U(.1)};
    min-height: 1.3em;
    font-size: ${U(.85)};
    color: ${({theme:e})=>e.colors.temperature};
  }
`,GD=H.p`
  color: ${({theme:e})=>e.text.secondary};
  font-size: ${U(1)};
`,KD=({open:e,onClose:t,entityId:n,temperature:r})=>{let i=J(),a=K(n);return(0,C.jsx)(ap,{open:e,onClose:t,title:i(`weather`),subtitle:a?.attributes.friendly_name,icon:`mdi:weather-partly-cloudy`,width:66,fixedBody:!0,children:(0,C.jsx)(XD,{entityId:n,temperature:r})})},qD=(e,t)=>e===void 0?`–`:`${sf(e,t,0)}°`,JD=({hours:e})=>{let t=q(),n=K(`sun.sun`),r=e=>e.is_daytime===void 0?XE(Date.parse(e.datetime),n?.attributes.next_rising,n?.attributes.next_setting)===!0:e.is_daytime===!1,i=(0,v.useRef)(null);return ME(i,!0,`x`),(0,C.jsx)(UD,{ref:i,children:(0,C.jsx)(`div`,{className:`strip`,children:e.map(e=>(0,C.jsxs)(`div`,{className:`hour`,children:[(0,C.jsx)(`span`,{className:`time`,children:df(new Date(e.datetime),t)}),(0,C.jsx)($E,{timeline:`popup`,condition:e.condition,night:r(e),size:U(2.6)}),(0,C.jsx)(`span`,{className:`temp`,children:qD(e.temperature,t)}),(0,C.jsx)(`span`,{className:`rain`,children:e.precipitation_probability?`${e.precipitation_probability} %`:``})]},e.datetime))})})},YD=({days:e})=>{let t=q(),n=J();return(0,C.jsx)(WD,{children:e.map((e,r)=>(0,C.jsxs)(`div`,{children:[(0,C.jsx)(`span`,{className:`day`,children:r===0?n(`today`):pf(new Date(e.datetime),t)}),(0,C.jsx)($E,{timeline:`popup`,condition:e.condition,size:U(3)}),(0,C.jsx)(`span`,{className:`high`,children:qD(e.temperature,t)}),(0,C.jsx)(`span`,{className:`low`,children:qD(e.templow,t)}),(0,C.jsx)(`span`,{className:`rain`,children:e.precipitation_probability?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(X,{icon:`mdi:water`}),e.precipitation_probability,` %`]}):null})]},e.datetime))})},XD=({entityId:e,temperature:t})=>{let n=J(),r=q(),i=od(),a=K(e),o=K(`sun.sun`),s=BD(e,`hourly`),c=BD(e,`daily`),l=Wp(6e5),u=a?.attributes??{},d=(s.forecast??[]).filter(e=>new Date(e.datetime).getTime()>l-36e5),f=mf(new Date(l)).getTime()+864e5,p=d.filter(e=>new Date(e.datetime).getTime()<f),m=p.length>=6?p:d.slice(0,8),h=(c.forecast??[]).slice(0,7),g=h[0],_=g?.precipitation_probability??m[0]?.precipitation_probability,v=g?.precipitation,y=e=>typeof e==`string`?df(new Date(e),r):void 0,b=(e,t=0)=>e==null?void 0:sf(Number(e),r,t),x=[{icon:`mdi:water-percent`,label:n(`humidity`),value:b(u.humidity)&&`${b(u.humidity)} %`},{icon:`mdi:weather-windy`,label:n(`wind`),value:b(u.wind_speed)&&`${b(u.wind_speed)} ${u.wind_speed_unit??``}${u.wind_bearing===void 0?``:` ${GE(Number(u.wind_bearing),r)}`}`},{icon:`mdi:weather-rainy`,label:n(`rain`),value:[_===void 0?null:`${_} %`,v?`${b(v,1)} ${u.precipitation_unit??`mm`}`:null].filter(Boolean).join(` · `)||void 0},{icon:`mdi:sun-wireless`,label:n(`uv_index`),value:b(u.uv_index)},{icon:`mdi:weather-sunset-up`,label:n(`sunrise`),value:y(o?.attributes.next_rising)},{icon:`mdi:weather-sunset-down`,label:n(`sunset`),value:y(o?.attributes.next_setting)}].filter(e=>e.value),S=zD(),ee=S&&S.strikes.length>0?S:null,w=typeof u.pressure==`number`?{value:u.pressure,unit:u.pressure_unit}:null,te=ED();return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(VD,{children:[(0,C.jsx)($E,{timeline:`popup`,condition:a?.state,night:i,size:U(7.5)}),(0,C.jsxs)(`div`,{children:[(0,C.jsxs)(`div`,{className:`reading`,children:[(0,C.jsx)(`span`,{className:`temperature`,children:t}),g&&(0,C.jsxs)(`div`,{className:`today`,children:[(0,C.jsxs)(`div`,{"data-tip":n(`high_today`),children:[(0,C.jsx)(X,{className:`icon`,icon:`mdi:arrow-up-thin`}),qD(g.temperature,r)]}),(0,C.jsxs)(`div`,{"data-tip":n(`low_today`),children:[(0,C.jsx)(X,{className:`icon`,icon:`mdi:arrow-down-thin`}),qD(g.templow,r)]})]})]}),(0,C.jsx)(`div`,{className:`condition`,children:UE(a?.state,r)}),typeof u.apparent_temperature==`number`&&(0,C.jsxs)(`div`,{className:`feels`,children:[n(`feels_like`),` `,qD(u.apparent_temperature,r)]})]}),m.length>1?(0,C.jsx)(JD,{hours:m}):(0,C.jsx)(`span`,{})]}),(x.length>0||w||te)&&(0,C.jsxs)(Bm,{children:[w&&(0,C.jsx)(pD,{entityId:e,value:w.value,unit:w.unit}),te&&(0,C.jsx)(TD,{entityId:te}),S&&!ee&&(0,C.jsx)(ID,{}),x.map(e=>(0,C.jsxs)(`div`,{children:[(0,C.jsx)(X,{className:`icon`,icon:e.icon}),(0,C.jsx)(`span`,{className:`label`,children:e.label}),(0,C.jsx)(`span`,{className:`value`,children:e.value})]},e.label))]}),ee&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(HD,{children:n(`thunderstorm`)}),(0,C.jsx)(LD,{lightning:ee})]}),h.length>0&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(HD,{children:n(`forecast_daily`)}),(0,C.jsx)(eD,{children:(0,C.jsx)(YD,{days:h})})]}),s.unsupported&&c.unsupported&&(0,C.jsx)(GD,{children:n(`no_forecast`)})]})};function ZD(e){let[t,n]=(0,v.useState)(0),[r,i]=(0,v.useState)(0),[a,o]=(0,v.useState)(!1),s=(0,v.useRef)(null),c=e=>{r||e.pointerType===`mouse`&&e.button!==0||(s.current={id:e.pointerId,x:e.clientX,y:e.clientY,moved:!1,lastX:e.clientX,lastT:e.timeStamp,velocity:0})},l=e=>{let t=s.current;if(!t||e.pointerId!==t.id)return;let r=e.clientX-t.x;if(!t.moved){if(Math.abs(r)<8||Math.abs(r)<Math.abs(e.clientY-t.y))return;t.moved=!0,o(!0),e.currentTarget.setPointerCapture(t.id)}let i=e.timeStamp-t.lastT;i>0&&(t.velocity=(e.clientX-t.lastX)/i),t.lastX=e.clientX,t.lastT=e.timeStamp,n(r)},u=t=>{let r=s.current;if(s.current=null,!r||!r.moved)return;o(!1);let a=t.currentTarget,c=e=>{e.stopPropagation(),e.preventDefault()};a.addEventListener(`click`,c,{capture:!0,once:!0}),window.setTimeout(()=>a.removeEventListener(`click`,c,{capture:!0}),0);let l=Jd(t.clientX-r.x,a.offsetWidth,r.velocity);if(!l){n(0);return}i(l),n(l*a.offsetWidth*1.1),window.setTimeout(e,220)};return{style:{transform:t?`translateX(${t}px)`:void 0,opacity:r?0:1-Math.min(.6,Math.abs(t)/600),transition:a?`none`:`transform 0.22s ease, opacity 0.22s ease, background-color 0.2s ease`,touchAction:`pan-y`},handlers:{onPointerDown:c,onPointerMove:l,onPointerUp:u,onPointerCancel:u}}}var QD=H.article`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: ${U(.2)} ${U(.8)};
  padding: ${U(.8)} ${U(.8)} ${U(.8)} ${U(1)};
  cursor: grab;
  user-select: none;
  border-radius: ${U(1.2)};
  background: ${({theme:e})=>e.bubble.background};
  ${({theme:e})=>yf(e.bubble.hover)}

  h4 {
    margin: 0;
    font-size: ${U(1.14)};
    font-weight: 600;
  }

  time {
    font-size: ${U(.9)};
    color: ${({theme:e})=>e.text.secondary};
  }

  h4,
  time,
  .message {
    grid-column: 1;
    min-width: 0;
  }

  /* Its own column, so a long line wraps before it rather than under it. */
  .message {
    font-size: ${U(1.08)};
    white-space: pre-line;
    overflow-wrap: anywhere;
    color: ${({theme:e})=>e.text.primary};
  }

  /* Centred on the whole card, however many lines the message takes. */
  button {
    grid-row: 1 / 4;
    grid-column: 2;
    align-self: center;
    width: ${U(3)};
    height: ${U(3)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${U(1.5)};
    color: ${({theme:e})=>e.text.secondary};
    ${({theme:e})=>vf(e.bubble.hover,e.bubble.pressed)}
  }
`,$D=H.div`
  display: flex;
  justify-content: flex-end;

  button {
    padding: ${U(.4)} ${U(1)};
    border-radius: ${U(1)};
    background: ${({theme:e})=>e.bubble.background};
    font-size: ${U(1.02)};
  }
`,eO=H.p`
  color: ${({theme:e})=>e.text.secondary};
  text-align: center;
  padding: ${U(2)} 0;
`,tO=({item:e,onDismiss:t})=>{let n=J(),r=q(),i=ZD(t);return(0,C.jsxs)(QD,{style:i.style,...i.handlers,"data-glow":!0,children:[(0,C.jsx)(`h4`,{children:e.title||n(`notifications`)}),(0,C.jsx)(`button`,{type:`button`,onClick:t,"aria-label":n(`dismiss`),"data-tip":n(`dismiss`),children:(0,C.jsx)(X,{icon:`mdi:close`})}),(0,C.jsx)(`time`,{dateTime:e.created_at,children:Z(new Date(e.created_at),r)}),(0,C.jsx)(`p`,{className:`message`,children:e.message.replace(/\*\*|__|`/g,``)})]})},nO=({open:e,onClose:t,notifications:n,onDismiss:r,onDismissAll:i})=>{let a=J();return(0,C.jsxs)(ap,{open:e,onClose:t,title:a(`notifications`),icon:`mdi:bell`,width:54,children:[n.length===0&&(0,C.jsx)(eO,{children:a(`no_notifications`)}),n.length>1&&(0,C.jsx)($D,{children:(0,C.jsx)(`button`,{type:`button`,onClick:i,children:a(`dismiss_all`)})}),n.map(e=>(0,C.jsx)(tO,{item:e,onDismiss:()=>r(e.notification_id)},e.notification_id))]})},rO={mode:`dashboard`,narrow:!1,embedded:!1},iO=new Set;function aO(e){let t={...rO,...e};(t.mode!==rO.mode||t.narrow!==rO.narrow||t.embedded!==rO.embedded)&&(rO=t,iO.forEach(e=>e()))}function oO(){return(0,v.useSyncExternalStore)(e=>(iO.add(e),()=>iO.delete(e)),()=>rO)}var sO=H.section`
  display: flex;
  flex-direction: column;
  gap: ${U(.6)};

  h3 {
    margin: ${U(.4)} 0 0;
    font-size: ${U(1.14)};
    font-weight: 600;
  }
`,cO=ed`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.4; transform: scale(0.7); }
`,lO=H.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${U(.6)};
`,uO=H.p`
  font-size: ${U(.96)};
  color: ${({theme:e})=>e.text.secondary};
`,dO=H.span`
  display: inline-flex;
  align-items: center;
  gap: ${U(.4)};
  padding: ${U(.2)} ${U(.7)};
  border-radius: ${U(1)};
  background: color-mix(in srgb, ${({theme:e})=>e.colors.accent} 20%, transparent);
  color: ${({theme:e})=>e.colors.accent};
  font-size: ${U(.85)};
  font-weight: 600;

  &::before {
    content: '';
    width: ${U(.5)};
    height: ${U(.5)};
    border-radius: 50%;
    background: currentColor;
    animation: ${cO} 1.6s ease-in-out infinite;
  }
`,fO=H(uO)`
  display: flex;
  justify-content: space-between;
  gap: ${U(1)};
  margin-top: ${U(.8)};
`,pO=H.select`
  width: 100%;
  padding: ${U(.6)};
  border-radius: ${U(1)};
  border: ${({theme:e})=>e.card.border};
  background: ${({theme:e})=>e.bubble.background};
`;function mO(){window.history.pushState(null,``,`/better-wall-dashboard-editor`),window.dispatchEvent(new CustomEvent(`location-changed`,{detail:{replace:!1}}))}var hO=[`temperature`,`humidity`,`warm`,`accent`],gO=({stat:e,color:t})=>{let n=K(e.entity),r=ad(e.entity),i=q(),[a,o]=(0,v.useState)(!1),s=e.name||n?.attributes.friendly_name||e.entity,c=e.icon||n?.attributes.icon||`mdi:chart-line`,l=cf(n?.state,n?.attributes.unit_of_measurement,i,r);return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Yw,{entityId:e.entity,name:s,state:l,icon:c,color:t,hours:24,onClick:()=>o(!0)}),(0,C.jsx)(Zp,{open:a,onClose:()=>o(!1),entityId:e.entity,name:s,icon:c,color:t})]})},_O=H.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(${U(15)}, 1fr));
  gap: ${U(.6)};
`,vO=({button:e})=>{let t=J(),n=z(),r=K(e.entity),i=Y(),{armed:a,press:o}=Iy(()=>{let[t,n]=bg(e.entity);i(t,n,void 0,{entity_id:e.entity})},e.confirm),s=!!r&&[`on`,`off`].includes(r.state),c=r?.state===`on`,l=e.name||r?.attributes.friendly_name||e.entity,u=s&&(c?e.on_name:e.off_name)||l;return(0,C.jsx)($,{name:u,state:a?t(`system_button_confirm`):r?gf(r.state)?t(gf(r.state)):s?t(c?`on`:`off`):void 0:t(`not_found`),icon:e.icon||r?.attributes.icon||cd(e.entity),iconColor:a?n.colors.warm:c?n.colors.accent:void 0,active:!s||c,lit:a||c,onClick:()=>{r&&o()}})},yO=({embedded:e})=>{let t=J(),[n,r]=(0,v.useState)(bd),[i,a]=(0,v.useState)(()=>!!document.fullscreenElement);return(0,v.useEffect)(()=>{let e=()=>a(!!document.fullscreenElement);return document.addEventListener(`fullscreenchange`,e),()=>document.removeEventListener(`fullscreenchange`,e)},[]),(0,C.jsxs)(C.Fragment,{children:[e&&(0,C.jsx)($,{name:t(`kiosk_preview`),state:t(n?`kiosk_preview_hint_hidden`:`kiosk_preview_hint_shown`),icon:n?`mdi:dock-left`:`mdi:page-layout-sidebar-left`,onClick:()=>r(xd())}),document.fullscreenEnabled&&(0,C.jsx)($,{name:t(`fullscreen`),state:t(i?`fullscreen_on`:`fullscreen_off`),icon:i?`mdi:fullscreen-exit`:`mdi:fullscreen`,onClick:()=>void(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())})]})},bO=({config:e})=>{let t=J(),n=z(),{view:r,preview:i,previewing:a}=Wd(),{embedded:o}=oO(),[s,c]=(0,v.useState)(!1),l=Fd(),{version:u,outdated:d}=IE(),f=e.system.filter(e=>e.entity),p=(e.system_buttons??[]).filter(e=>e.entity);return(0,C.jsxs)(C.Fragment,{children:[f.length>0&&(0,C.jsxs)(sO,{children:[(0,C.jsx)(`h3`,{children:t(`system`)}),(0,C.jsx)(lO,{children:f.map((e,t)=>(0,C.jsx)(gO,{stat:e,color:n.colors[hO[t%hO.length]]},e.id))})]}),p.length>0&&(0,C.jsxs)(sO,{children:[(0,C.jsx)(`h3`,{children:t(`system_buttons`)}),(0,C.jsx)(_O,{children:p.map(e=>(0,C.jsx)(vO,{button:e},e.id))})]}),(0,C.jsxs)(sO,{children:[(0,C.jsx)(`h3`,{children:t(`settings`)}),(0,C.jsx)($,{name:t(`reload`),state:t(s?`not_found`:d?`update_available_tap`:`reload_hint`),icon:`mdi:refresh`,trailing:d?(0,C.jsx)(dO,{children:t(`update`)}):void 0,onClick:async()=>{let e=Pd(),t=null;if(e&&l){let n=new URL(e);u&&n.searchParams.set(`v`,u.app),t=n.toString()}let n=await Ld(t);c(n===`missing`)}}),r?.is_admin&&(0,C.jsxs)(C.Fragment,{children:[o&&(0,C.jsx)($,{name:t(`edit_dashboard`),state:t(`edit_elsewhere`),icon:`mdi:view-dashboard-edit`,onClick:mO}),(0,C.jsx)(yO,{embedded:o}),r.dashboards.length>1&&(0,C.jsxs)(`label`,{children:[(0,C.jsx)(uO,{children:t(`dashboard`)}),(0,C.jsxs)(pO,{value:a??``,onChange:e=>i(e.target.value||null),children:[(0,C.jsx)(`option`,{value:``,children:`—`}),r.dashboards.map(e=>(0,C.jsx)(`option`,{value:e.id,children:e.name},e.id))]})]})]}),u&&(0,C.jsxs)(fO,{children:[(0,C.jsx)(`span`,{children:`Better Wall Dashboard`}),(0,C.jsxs)(`span`,{children:[t(`version`),` `,u.version,l?` · ${l}`:``]})]})]})]})},xO=({open:e,onClose:t,config:n})=>{let r=J();return(0,C.jsx)(ap,{open:e,onClose:t,title:r(`settings`),icon:`mdi:cog`,width:56,children:(0,C.jsx)(bO,{config:n})})};function SO(e,t){return!t.length||t.some(t=>e.startsWith(t))}function CO(e){return e.prefixes?e.prefixes:e.prefix?[e.prefix]:[]}function wO(e){return[...new Set(e.flatMap(e=>CO(e.sidebar.notifications)))]}function TO(e,t){let[n,r]=(0,v.useState)({}),i=Y();dd(e?`notifications`:null,()=>({type:`persistent_notification/subscribe`}),e=>{r(t=>{if(e.type===`current`)return{...e.notifications};let n={...t};for(let[t,r]of Object.entries(e.notifications))e.type===`removed`?delete n[t]:n[t]=r;return n})});let a=(0,v.useMemo)(()=>Object.values(n).filter(e=>SO(e.notification_id,t)).sort((e,t)=>t.created_at.localeCompare(e.created_at)),[n,t]),o=(0,v.useCallback)(e=>i(`persistent_notification`,`dismiss`,{notification_id:e}),[i]),s=(0,v.useCallback)(()=>Promise.all(a.map(e=>o(e.notification_id))),[a,o]);return{notifications:e?a:[],dismiss:o,dismissAll:s}}var EO=H.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: ${U(.5)};
  padding-top: ${U(.4)};
  margin: 0 ${U(-.4)} ${U(-.3)};
`,DO=H.button`
  flex: 1 1 auto;
  display: grid;
  /* The text gives way to the high and low, cut short, rather than pushing
     them out over the buttons beside it. */
  grid-template-columns: auto minmax(0, max-content) auto;
  justify-content: start;
  grid-template-rows: auto auto;
  column-gap: ${U(1)};
  align-items: center;
  min-width: 0;
  text-align: left;
  padding: ${U(.4)} ${U(.7)} ${U(.4)} ${U(.4)};
  border-radius: ${U(1)};
  ${({theme:e})=>vf(e.bubble.background,e.bubble.hover)}

  > :first-child {
    grid-row: 1 / 3;
  }

  .temperature {
    font-size: ${U(1.7)};
    font-weight: 700;
    align-self: end;
    white-space: nowrap;
  }

  .condition {
    font-size: ${U(1)};
    align-self: start;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* Right beside now, not pushed to the far end of the button. */
  .range {
    grid-column: 3;
    grid-row: 1 / 3;
    display: flex;
    flex-direction: column;
    gap: ${U(.15)};
    font-size: ${U(1.05)};
    white-space: nowrap;
  }

  .range span {
    display: flex;
    align-items: center;
    gap: ${U(.1)};
  }

  .range .icon {
    font-size: ${U(1.3)};
    color: ${({theme:e})=>e.text.secondary};
  }
`,OO=H.div`
  display: flex;
  gap: ${U(.2)};
  flex-shrink: 0;
`,kO=({config:e})=>{let t=K(e.entity||void 0),n=K(e.temperature||void 0),r=ad(e.temperature||void 0),i=od(),a=q(),o=J(),[s,c]=(0,v.useState)(!1),l=(0,v.useCallback)(()=>c(!1),[]),u=BD(e.entity||void 0,`daily`).forecast?.[0];if(!e.entity&&!e.temperature)return(0,C.jsx)(`span`,{});let d=e=>e===void 0?`–`:`${sf(e,a,0)}°`,f=n?cf(n.state,n.attributes.unit_of_measurement,a,r):t?cf(String(t.attributes.temperature),t.attributes.temperature_unit,a):`–`;return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(DO,{type:`button`,onClick:()=>c(!0),disabled:!e.entity,"aria-label":o(`weather`),children:[(0,C.jsx)($E,{condition:t?.state,night:i,size:U(4.4)}),(0,C.jsx)(`span`,{className:`temperature`,children:f}),(0,C.jsx)(`span`,{className:`condition`,children:UE(t?.state,a)}),u&&(0,C.jsxs)(`span`,{className:`range`,children:[(0,C.jsxs)(`span`,{"data-tip":o(`high_today`),children:[(0,C.jsx)(X,{className:`icon`,icon:`mdi:arrow-up-thin`}),d(u.temperature)]}),(0,C.jsxs)(`span`,{"data-tip":o(`low_today`),children:[(0,C.jsx)(X,{className:`icon`,icon:`mdi:arrow-down-thin`}),d(u.templow)]})]})]}),e.entity&&(0,C.jsx)(KD,{open:s,onClose:l,entityId:e.entity,temperature:f})]})},AO=(0,v.memo)(({config:e})=>{let t=J(),n=(0,v.useMemo)(()=>CO(e.notifications),[e.notifications]),{notifications:r,dismiss:i,dismissAll:a}=TO(e.notifications.enabled,n),[o,s]=(0,v.useState)(null),{outdated:c}=IE(),l=(0,v.useCallback)(()=>s(null),[]);return(0,C.jsxs)(EO,{children:[(0,C.jsx)(kO,{config:e.weather}),(0,C.jsxs)(OO,{children:[e.notifications.enabled&&(0,C.jsx)(ww,{icon:`mdi:bell`,label:t(`notifications`),badge:r.length,onClick:()=>s(`notifications`)}),e.settings?.enabled!==!1&&(0,C.jsx)(ww,{icon:`mdi:cog`,label:t(c?`update_available_badge`:`settings`),dot:c,onClick:()=>s(`settings`)})]}),(0,C.jsx)(nO,{open:o===`notifications`,onClose:l,notifications:r,onDismiss:i,onDismissAll:a}),(0,C.jsx)(xO,{open:o===`settings`,onClose:l,config:e})]})}),jO=()=>{let{sidebar:e}=Gd();return(0,C.jsxs)(iw,{as:`aside`,"data-bounce":!0,children:[(0,C.jsx)(sw,{$area:`header`,"data-area":`header`,children:(0,C.jsx)(Kw,{config:e})}),(0,C.jsxs)(aw,{children:[(0,C.jsxs)(ow,{$side:`left`,children:[(0,C.jsx)(sw,{$area:`climate`,"data-area":`climate`,children:(0,C.jsx)(Qw,{config:e.climate})}),(0,C.jsx)(sw,{$area:`persons`,"data-area":`persons`,children:(0,C.jsx)(tT,{entities:e.persons})}),(0,C.jsx)(sw,{$area:`openings`,"data-area":`openings`,children:(0,C.jsx)(uT,{entities:e.openings,view:e.openings_view})}),(0,C.jsx)(sw,{$area:`batteries`,"data-area":`batteries`,children:(0,C.jsx)(ST,{config:e.batteries})}),(0,C.jsx)(sw,{$area:`travel`,"data-area":`travel`,children:(0,C.jsx)(QT,{config:e.travel})})]}),(0,C.jsxs)(ow,{$side:`right`,children:[(0,C.jsx)(sw,{$area:`quick`,"data-area":`quick`,children:(0,C.jsx)(oE,{actions:e.quick_actions})}),(0,C.jsx)(sw,{$area:`calendar`,"data-area":`calendar`,children:(0,C.jsx)(PE,{config:e.calendar})})]})]}),(0,C.jsx)(sw,{$area:`footer`,"data-area":`footer`,children:(0,C.jsx)(AO,{config:e})})]})},MO=ed`
  0%, 100% { opacity: 0.35; }
  50% { opacity: 1; }
`,NO=H.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 16px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 15px;
  text-align: center;
  padding: 24px;

  .action {
    padding: 10px 20px;
    border-radius: 20px;
    background: rgba(255, 255, 255, 0.1);
    color: rgba(255, 255, 255, 0.92);
    font: inherit;
  }

  .mark {
    width: 64px;
    height: 64px;
    animation: ${MO} 1.6s ease-in-out infinite;
  }
`,PO=({message:e,children:t})=>(0,C.jsxs)(NO,{children:[(0,C.jsx)(`svg`,{className:`mark`,viewBox:`0 0 24 24`,fill:`currentColor`,"aria-hidden":`true`,children:(0,C.jsx)(`path`,{d:`M3.5 4h17A2.5 2.5 0 0 1 23 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-17A2.5 2.5 0 0 1 1 17.5v-11A2.5 2.5 0 0 1 3.5 4z M2.8 5.8v12.4h18.4V5.8z M4.6 7.6h3.8v8.8H4.6z M10 7.6h4.3v3.9H10z M15.3 7.6h4.3v3.9h-4.3z M10 12.5h4.3v3.9H10z M15.3 12.5h4.3v3.9h-4.3z`})}),e&&(0,C.jsx)(`p`,{children:e}),t]}),FO=H.div`
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  /* Until the first measurement; see useUnit. */
  --u: 12px;
  isolation: isolate;
  /* A wall tablet is touched, never read by selecting: a long press on a
     tile or a key must not highlight its text. */
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
`,IO=H.div`
  position: absolute;
  inset: 0;
  z-index: -1;
  background-color: ${({$color:e})=>e??`#131313`};
  overflow: hidden;

  ${({$image:e,$dim:t=0,$blur:n=0})=>e&&V`
      &::before {
        content: '';
        position: absolute;
        /* Blur pulls the edges in; oversize so the corners stay covered. */
        inset: -${n*2}px;
        background-image: url('${e}');
        background-size: cover;
        background-position: center;
        filter: ${n?`blur(${n}px)`:`none`};
      }

      &::after {
        content: '';
        position: absolute;
        inset: 0;
        background: rgba(10, 10, 10, ${t});
      }
    `}
`,LO=H.div`
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: clamp(${U(24)}, 24%, ${U(36)}) minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr);
  gap: ${U(1.1)};
  /* The notch and rounded corners of a tablet held in portrait. */
  padding: max(${U(1.1)}, env(safe-area-inset-top)) max(${U(1.1)}, env(safe-area-inset-right)) max(${U(1.1)}, env(safe-area-inset-bottom))
    max(${U(1.1)}, env(safe-area-inset-left));

  [data-orientation='portrait'] > & {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr);
  }
`;function RO(e,t){let n=t>e,r=8+.007*(n?e:t),i=n?e/58:e/94;return Math.max(11,Math.min(22,r,i))}function zO(e){(0,v.useLayoutEffect)(()=>{let t=e.current;if(!t)return;let n=()=>{let e=t.offsetWidth,n=t.offsetHeight;e&&n&&(t.style.setProperty(`--u`,`${RO(e,n).toFixed(2)}px`),t.dataset.orientation=n>e?`portrait`:`landscape`)};n();let r=new ResizeObserver(n);return r.observe(t),()=>r.disconnect()},[e])}function BO(e){if(e.pointerType!==`mouse`)return;let t=e.target.closest?.(`button, [role="button"], [data-glow]`);if(!t)return;let n=t.getBoundingClientRect();t.style.setProperty(`--glow-x`,`${e.clientX-n.left}px`),t.style.setProperty(`--glow-y`,`${e.clientY-n.top}px`)}function VO(e){for(let t of e.nativeEvent.composedPath()){if(t===e.currentTarget)return null;if(t instanceof HTMLElement&&getComputedStyle(t).getPropertyValue(`--glow`).trim()===`1`)return t.disabled?null:t}return null}function HO(e){if(e.button!==0)return;let t=e.pointerType!==`mouse`,n=VO(e);if(!n)return;let r=n.getBoundingClientRect(),i=e.clientX-r.left,a=e.clientY-r.top,o=Math.hypot(Math.max(i,r.width-i),Math.max(a,r.height-a));getComputedStyle(n).position===`static`&&(n.style.position=`relative`);let s=document.createElement(`span`);s.setAttribute(`aria-hidden`,`true`),s.style.cssText=`position:absolute;inset:0;border-radius:inherit;overflow:hidden;pointer-events:none;`;let c=document.createElement(`span`);c.style.cssText=[`position:absolute`,`left:${i-o}px`,`top:${a-o}px`,`width:${o*2}px`,`height:${o*2}px`,`border-radius:50%`,`background:radial-gradient(circle closest-side, rgba(255,255,255,${t?.24:.14}) 75%, rgba(255,255,255,0) 100%)`].join(`;`),s.append(c),n.append(s),c.animate([{transform:`scale(${t?.15:0})`,opacity:1},{transform:`scale(1)`,opacity:.8,offset:.7},{transform:`scale(1)`,opacity:0}],{duration:800,easing:`cubic-bezier(0.2, 0, 0.2, 1)`}).finished.catch(()=>void 0).finally(()=>s.remove())}function UO(){WO({name:`--own-sheen`,syntax:`*`,inherits:!1}),WO({name:`--glow`,syntax:`*`,inherits:!1}),WO({name:`--dot-hole`,syntax:`<percentage>`,inherits:!1,initialValue:`70%`})}function WO(e){try{CSS.registerProperty(e)}catch{}}var GO=[{transform:`scale(1)`,offset:0,easing:`cubic-bezier(0.33, 0, 0.2, 1)`},{transform:`scale(0.95)`,offset:.3,easing:`cubic-bezier(0.3, 1.35, 0.5, 1)`},{transform:`scale(1)`,offset:1}];function KO(e){let t=e.target,n=t.closest(`button, [data-press]`);if(!n||t.closest(`[role="slider"]`))return;let r=t.closest(`[data-tile]`),i=r??t.closest(`[data-bounce]`);if(!i)return;let a=t.closest(`dialog`);if(a&&i.contains(a))return;let o=!r||n.hasAttribute(`data-press`)||n.parentElement===r,s=r?[...r.children].find(e=>e.contains(n))??n:n;(o?s:n).animate(GO,{duration:560})}var qO=`M4,1C2.89,1 2,1.89 2,3V7C2,8.11 2.89,9 4,9H1V11H13V9H10C11.11,9 12,8.11 12,7V3C12,1.89 11.11,1 10,1H4M4,3H10V7H4V3M14,13C12.89,13 12,13.89 12,15V19C12,20.11 12.89,21 14,21H11V23H23V21H20C21.11,21 22,20.11 22,19V15C22,13.89 21.11,13 20,13H14M3.88,13.46L2.46,14.88L4.59,17L2.46,19.12L3.88,20.54L6,18.41L8.12,20.54L9.54,19.12L7.41,17L9.54,14.88L8.12,13.46L6,15.59L3.88,13.46M14,15H20V19H14V15Z`,JO=ed`
  0%, 100% { opacity: 0.45; transform: scale(0.94); }
  50% { opacity: 1; transform: scale(1); }
`,YO=H.dialog`
  /* A modal dialog, opened last: over the dashboard and any popup open on it,
     and the one thing that takes a touch -- everything under it is inert. */
  &[open] {
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
    max-width: none;
    max-height: none;
    margin: 0;
    padding: ${U(1.6)};
    border: 0;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(8, 8, 10, 0.72);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    color: ${({theme:e})=>e.text.primary};
    font-family: ${({theme:e})=>e.font};
    user-select: none;
    -webkit-user-select: none;
  }

  &::backdrop {
    background: transparent;
  }

  .card {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${U(.8)};
    max-width: ${U(34)};
    padding: ${U(2.4)} ${U(2.6)};
    border-radius: ${U(1.8)};
    text-align: center;
    ${bf(`rgba(24, 24, 28, 0.62)`)}
  }

  .mark {
    display: flex;
    align-items: center;
    justify-content: center;
    width: ${U(4.6)};
    height: ${U(4.6)};
    margin-bottom: ${U(.4)};
    border-radius: 50%;
    font-size: ${U(2.3)};
    background: color-mix(in srgb, ${({theme:e})=>e.colors.warm} 16%, transparent);
    color: ${({theme:e})=>e.colors.warm};
    animation: ${JO} 2s ease-in-out infinite;
  }

  h2 {
    margin: 0;
    font-size: ${U(1.5)};
    font-weight: 600;
  }

  p {
    margin: 0;
    font-size: ${U(1)};
    line-height: 1.45;
    color: ${({theme:e})=>e.text.secondary};
  }

  .since {
    font-size: ${U(.9)};
    font-variant-numeric: tabular-nums;
    color: ${({theme:e})=>e.text.muted};
  }
`;function XO(e){let t=Math.max(0,Math.floor(e/1e3)),n=e=>String(e).padStart(2,`0`),r=Math.floor(t/3600),i=Math.floor(t%3600/60);return r?`${r}:${n(i)}:${n(t%60)}`:`${i}:${n(t%60)}`}var ZO=(0,v.memo)(({since:e})=>{let t=J(),n=(0,v.useRef)(null),r=Wp(1e3);return(0,v.useEffect)(()=>{let e=n.current;if(!e)return;let t=()=>{e.isConnected&&!e.open&&e.showModal()};t();let r=window.setInterval(t,500);return()=>{window.clearInterval(r),e.open&&e.close()}},[]),(0,C.jsx)(YO,{ref:n,role:`alert`,"aria-live":`assertive`,onCancel:e=>e.preventDefault(),children:(0,C.jsxs)(`div`,{className:`card`,children:[(0,C.jsx)(`span`,{className:`mark`,children:(0,C.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`1em`,height:`1em`,fill:`currentColor`,"aria-hidden":`true`,children:(0,C.jsx)(`path`,{d:qO})})}),(0,C.jsx)(`h2`,{children:t(`connection_lost`)}),(0,C.jsx)(`p`,{children:t(`connection_lost_hint`)}),(0,C.jsx)(`span`,{className:`since`,children:t(`connection_lost_since`,{time:XO(r-e)})})]})})}),QO=2e3;function $O(){let e=id(),[t,n]=(0,v.useState)(null);return(0,v.useEffect)(()=>{if(!e)return;let t=0,r=null,i=()=>{if(r!==null)return;r=Date.now();let e=r;t=window.setTimeout(()=>n(e),QO)},a=()=>{r=null,window.clearTimeout(t),n(null)};return e.addEventListener(`disconnected`,i),e.addEventListener(`reconnect-error`,i),e.addEventListener(`ready`,a),e.connected||i(),()=>{window.clearTimeout(t),e.removeEventListener(`disconnected`,i),e.removeEventListener(`reconnect-error`,i),e.removeEventListener(`ready`,a)}},[e]),t}var ek=H.div`
  position: absolute;
  inset: 0;
  z-index: 30;
  pointer-events: none;

  > * {
    pointer-events: auto;
  }
`,tk=()=>{let{view:e,error:t}=Wd(),n=J();return t?(0,C.jsx)(PO,{message:t===`not_loaded`||t===`unknown_command`?n(`not_loaded`):t}):e?(0,C.jsx)(nk,{}):(0,C.jsx)(PO,{message:n(`loading`)})},nk=()=>{let e=(0,v.useRef)(null),{view:t}=Wd();zO(e);let n=t.dashboard.background,r=fy(n.image),i=n.mode===`color`,a=$O(),o=t.dashboard.popup_close_minutes??2,s=(0,v.useContext)(Bf),[c,l]=(0,v.useState)(null);return(0,C.jsx)(zf.Provider,{value:o*6e4,children:(0,C.jsx)(Vf.Provider,{value:c,children:(0,C.jsxs)(FO,{ref:e,onPointerMove:BO,onPointerDown:HO,onClick:KO,children:[i?(0,C.jsx)(IO,{$color:n.color}):(0,C.jsx)(IO,{$image:r,$dim:n.dim,$blur:n.blur}),(0,C.jsxs)(LO,{children:[(0,C.jsx)(jO,{}),(0,C.jsx)(rw,{})]}),a!==null&&(0,C.jsx)(ZO,{since:a}),s&&(0,C.jsx)(ek,{ref:l})]})})})};function rk(e,t=3){return(0,v.lazy)(async()=>{for(let n=1;;n+=1)try{return await e()}catch(e){if(n>=t)throw e;await new Promise(e=>setTimeout(e,1e3*n))}})}var ik=350,ak=8,ok=H.div`
  &:popover-open {
    position: fixed;
    inset: auto;
    margin: 0;
    max-width: min(320px, calc(100vw - 16px));
    padding: 5px 10px;
    border-radius: 8px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    background: rgba(18, 18, 22, 0.92);
    color: rgba(255, 255, 255, 0.92);
    font: 500 13px/1.35 var(--ha-font-family-body, Roboto, Noto, sans-serif);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
    pointer-events: none;
    white-space: pre-line;
    overflow: hidden;
  }
`;function sk(e){for(let t of e.composedPath())if(t instanceof Element&&t.hasAttribute(`data-tip`))return t;return null}var ck=()=>{let e=(0,v.useRef)(null);return(0,v.useEffect)(()=>{let t=e.current;if(!t?.showPopover)return;let n=null,r=0,i=()=>{window.clearTimeout(r),n=null,t.matches(`:popover-open`)&&t.hidePopover()},a=e=>{let n=e.getAttribute(`data-tip`);if(!n||!e.isConnected||!t.isConnected)return;t.textContent=n,t.matches(`:popover-open`)&&t.hidePopover(),t.showPopover();let r=e.getBoundingClientRect(),i=t.offsetWidth,a=t.offsetHeight,o=Math.min(window.innerWidth-i-ak,Math.max(ak,r.left+r.width/2-i/2)),s=r.top-a-ak>=ak?r.top-a-ak:r.bottom+ak;t.style.left=`${o}px`,t.style.top=`${s}px`},o=null,s=e=>{if(e.pointerType!==`mouse`)return;let t=e.composedPath()[0]??null;if(t===o)return;o=t;let s=sk(e);s!==n&&(i(),s&&(n=s,r=window.setTimeout(()=>a(s),ik)))},c=e=>{e.relatedTarget||i()},l=()=>i();return window.addEventListener(`pointermove`,s,!0),window.addEventListener(`pointerout`,c,!0),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`wheel`,l,{capture:!0,passive:!0}),window.addEventListener(`keydown`,i,!0),()=>{i(),window.removeEventListener(`pointermove`,s,!0),window.removeEventListener(`pointerout`,c,!0),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`wheel`,l,{capture:!0}),window.removeEventListener(`keydown`,i,!0)}},[]),(0,C.jsx)(ok,{ref:e,popover:`manual`,role:`tooltip`})},lk=15e3,uk=class extends v.Component{state={failed:!1};timer=0;static getDerivedStateFromError(){return{failed:!0}}componentDidCatch(e,t){console.error(`Better Wall Dashboard failed to draw`,e,t.componentStack),this.props.autoReload&&(this.timer=window.setTimeout(()=>window.location.reload(),lk))}componentWillUnmount(){window.clearTimeout(this.timer)}render(){if(!this.state.failed)return this.props.children;let e=navigator.language;return(0,C.jsx)(PO,{message:G(e,this.props.autoReload?`app_error_reloading`:`app_error`),children:(0,C.jsx)(`button`,{type:`button`,className:`action`,onClick:()=>window.location.reload(),children:G(e,`reload`)})})}},dk=rk(()=>O(()=>import(`./EditorPage-DunSoRKZ.js`),[],import.meta.url)),fk=()=>{let{mode:e}=oO();return e===`editor`?(0,C.jsx)(uk,{autoReload:!1,children:(0,C.jsx)(v.Suspense,{fallback:(0,C.jsx)(PO,{}),children:(0,C.jsx)(dk,{})})},`editor`):(0,C.jsx)(uk,{autoReload:!0,children:(0,C.jsx)(Hd,{children:(0,C.jsx)(tk,{})})},`dashboard`)},pk=({hassUrl:e,hassToken:t,embedded:n,styleTarget:r})=>{let i=(0,v.useMemo)(()=>lt({key:`bwd`,container:r,speedy:!1}),[r]);return(0,C.jsx)(zu,{target:r,disableCSSOMInjection:!0,children:(0,C.jsx)(mi,{value:i,children:(0,C.jsxs)(Vu,{theme:td,children:[(0,C.jsx)(nd,{}),(0,C.jsx)(ck,{}),(0,C.jsx)(qs,{hassUrl:e,hassToken:t,loading:(0,C.jsx)(PO,{}),wrapperProps:{className:`bwd-connect`},options:{handleResumeOptions:{suspendWhenHidden:!n}},children:(0,C.jsx)(fk,{})})]})})})},mk=null,hk=`
  :host {
    display: block;
    position: relative;
    width: 100%;
    height: 100vh;
    height: 100dvh;
    overflow: hidden;
    background: #111;
  }
  .bwd-host, .bwd-root { width: 100%; height: 100%; }
`;function gk(e,t,n=`dashboard`){let r=e.shadowRoot??e.attachShadow({mode:`open`});if(!r.querySelector(`style[data-host]`)){let e=document.createElement(`style`);e.dataset.host=``,e.textContent=hk,r.append(e)}if(!mk){mk=document.createElement(`div`),mk.className=`bwd-host`;let e=document.createElement(`div`),n=document.createElement(`div`);n.className=`bwd-root`,mk.append(e,n),(0,y.createRoot)(n).render((0,C.jsx)(pk,{...t,styleTarget:e}))}r.append(mk),_k(mk),aO({mode:n,embedded:t.embedded}),vd(n===`dashboard`),Dd(n===`dashboard`)}function _k(e){for(let t of e.querySelectorAll(`dialog[open]`))t.matches(`:modal`)||t.hasAttribute(`data-inline`)||(t.removeAttribute(`open`),t.showModal())}function vk(e){mk&&e.shadowRoot?.contains(mk)&&(vd(!1),Dd(!1))}var yk=null,bk=new Set;function xk(e){yk=e,bk.forEach(t=>t(e))}function Sk(){return yk}function Ck(e){return bk.add(e),()=>bk.delete(e)}function wk(e,t){class n extends HTMLElement{route;panel;_narrow=!1;_hass=null;get hass(){return this._hass}set hass(e){this._hass=e,this.isConnected&&xk(e)}get narrow(){return this._narrow}set narrow(e){this._narrow=!!e,this.isConnected&&aO({narrow:this._narrow})}connectedCallback(){for(let e of[`narrow`,`hass`]){if(!Object.prototype.hasOwnProperty.call(this,e))continue;let t=this[e];delete this[e],this[e]=t}gk(this,{hassUrl:window.location.origin,embedded:!0},t),aO({narrow:this._narrow}),xk(this._hass)}disconnectedCallback(){vk(this)}}customElements.get(e)||customElements.define(e,n)}Nd(globalThis.__betterWallDashboardEntry??import.meta.url),UO(),wk(`better-wall-dashboard-panel`,`dashboard`),wk(`better-wall-dashboard-editor`,`editor`);export{Sm as A,ld as B,Cg as C,cg as D,ng as E,Ud as F,V as G,id as H,Fd as I,S as J,H as K,Ld as L,tm as M,Bf as N,tg as O,X as P,Pd as R,U_ as S,eg as T,K as U,cd as V,J as W,c as X,f as Y,w_ as _,wO as a,x_ as b,dT as c,EC as d,yS as f,Wv as g,Ky as h,CO as i,wm as j,ag as k,pT as l,Gy as m,Ck as n,oO as o,Ly as p,I as q,nk as r,sE as s,Sk as t,SC as u,V_ as v,Fg as w,Z_ as x,H_ as y,yd as z};