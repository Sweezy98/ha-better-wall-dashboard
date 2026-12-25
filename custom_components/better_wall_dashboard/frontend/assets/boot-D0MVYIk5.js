var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n)),l=o((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,te());else{var t=n(l);t!==null&&re(x,t.startTime-e)}}}var S=!1,C=-1,w=5,T=-1;function ee(){return g?!0:!(e.unstable_now()-T<w)}function E(){if(g=!1,S){var t=e.unstable_now();T=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&ee());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&re(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?te():S=!1}}}var te;if(typeof y==`function`)te=function(){y(E)};else if(typeof MessageChannel<`u`){var D=new MessageChannel,ne=D.port2;D.port1.onmessage=E,te=function(){ne.postMessage(null)}}else te=function(){_(E,0)};function re(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,re(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,te()))),r},e.unstable_shouldYield=ee,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var S=x.prototype=new b;S.constructor=x,_(S,y.prototype),S.isPureReactComponent=!0;var C=Array.isArray;function w(){}var T={H:null,A:null,T:null,S:null},ee=Object.prototype.hasOwnProperty;function E(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function te(e,t){return E(e.type,t,e.props)}function D(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function ne(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var re=/\/+/g;function ie(e,t){return typeof e==`object`&&e&&e.key!=null?ne(``+e.key):t.toString(36)}function ae(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(w,w):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function oe(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,oe(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+ie(e,0):a,C(o)?(i=``,c!=null&&(i=c.replace(re,`$&/`)+`/`),oe(o,r,i,``,function(e){return e})):o!=null&&(D(o)&&(o=te(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(re,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(C(e))for(var u=0;u<e.length;u++)a=e[u],s=l+ie(a,u),c+=oe(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+ie(a,u++),c+=oe(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return oe(ae(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function se(e,t,n){if(e==null)return e;var r=[],i=0;return oe(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ce(e){if(e._status===-1){var t=e._result,n=t();n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t,n.status===void 0&&(n.status=`fulfilled`,n.value=t))},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t,n.status===void 0&&(n.status=`rejected`,n.reason=t))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var le=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function ue(e){var t=T.T,n={};n.types=t===null?null:t.types,T.T=n;try{var r=e(),i=T.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(w,le)}catch(e){le(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),T.T=t}}function de(e){var t=T.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else ue(de.bind(null,e))}var fe={map:se,forEach:function(e,t,n){se(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return se(e,function(){t++}),t},toArray:function(e){return se(e,function(e){return e})||[]},only:function(e){if(!D(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=fe,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=T,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return T.H.useMemoCache(e)}},e.addTransitionType=de,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!ee.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return E(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)ee.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return E(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=D,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ce}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=ue,e.unstable_useCacheRefresh=function(){return T.H.useCacheRefresh()},e.use=function(e){return T.H.use(e)},e.useActionState=function(e,t,n){return T.H.useActionState(e,t,n)},e.useCallback=function(e,t){return T.H.useCallback(e,t)},e.useContext=function(e){return T.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return T.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return T.H.useEffect(e,t)},e.useEffectEvent=function(e){return T.H.useEffectEvent(e)},e.useId=function(){return T.H.useId()},e.useImperativeHandle=function(e,t,n){return T.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return T.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return T.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return T.H.useMemo(e,t)},e.useOptimistic=function(e,t){return T.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return T.H.useReducer(e,t,n)},e.useRef=function(e){return T.H.useRef(e)},e.useState=function(e){return T.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return T.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return T.H.useTransition()},e.version=`19.3.0`})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=f();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`);function c(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}var l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function u(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return c(e,t,null,r)},e.flushSync=function(e){var t=l.T,n=i.p;try{if(l.T=null,i.p=2,e)return e()}finally{l.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=u(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=u(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.0`})),m=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=u(),n=f(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var x=null,S=null;function C(e,t,n){return e===n||e===t&&(x=e,!0)}function w(e,t,n){return e===n?(S=e,!1):e===t&&(S!==null&&(x=e),!0)}function T(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function ee(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var E=Object.assign,te=Symbol.for(`react.element`),D=Symbol.for(`react.transitional.element`),ne=Symbol.for(`react.portal`),re=Symbol.for(`react.fragment`),ie=Symbol.for(`react.strict_mode`),ae=Symbol.for(`react.profiler`),oe=Symbol.for(`react.consumer`),se=Symbol.for(`react.context`),ce=Symbol.for(`react.forward_ref`),le=Symbol.for(`react.suspense`),ue=Symbol.for(`react.suspense_list`),de=Symbol.for(`react.memo`),fe=Symbol.for(`react.lazy`),pe=Symbol.for(`react.activity`),me=Symbol.for(`react.legacy_hidden`),he=Symbol.for(`react.memo_cache_sentinel`),ge=Symbol.for(`react.view_transition`),_e=Symbol.for(`react.recoverable`),ve=Symbol.iterator;function ye(e){return typeof e!=`object`||!e?null:(e=ve&&e[ve]||e[`@@iterator`],typeof e==`function`?e:null)}var be=Symbol.for(`react.client.reference`);function xe(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===be?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case re:return`Fragment`;case ae:return`Profiler`;case ie:return`StrictMode`;case le:return`Suspense`;case ue:return`SuspenseList`;case pe:return`Activity`;case ge:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case ne:return`Portal`;case se:return e.displayName||`Context`;case oe:return(e._context.displayName||`Context`)+`.Consumer`;case ce:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case de:return t=e.displayName||null,t===null?xe(e.type)||`Memo`:t;case fe:t=e._payload,e=e._init;try{return xe(e(t))}catch{}}return null}var Se=Array.isArray,O=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ce=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,we={pending:!1,data:null,method:null,action:null},Te=[],Ee=-1;function De(e){return{current:e}}function Oe(e){0>Ee||(e.current=Te[Ee],Te[Ee]=null,Ee--)}function ke(e,t){Ee++,Te[Ee]=e.current,e.current=t}var Ae=De(null),je=De(null),Me=De(null),Ne=De(null);function Pe(e,t){switch(ke(Me,t),ke(je,e),ke(Ae,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}Oe(Ae),ke(Ae,e)}function Fe(){Oe(Ae),Oe(je),Oe(Me)}function Ie(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,ke(Ne,e)),t=Ae.current;var n=dp(t,e.type);t!==n&&(ke(je,e),ke(Ae,n))}function Le(e){je.current===e&&(Oe(Ae),Oe(je)),Ne.current===e&&(Oe(Ne),sh._currentValue=we)}var Re,ze;function Be(e){if(Re===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Re=t&&t[1]||``,ze=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Re+e+ze}var Ve=!1;function He(e,t){if(!e||Ve)return``;Ve=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Ve=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Be(n):``}function Ue(e,t){switch(e.tag){case 26:case 27:case 5:return Be(e.type);case 16:return Be(`Lazy`);case 13:return e.child!==t&&t!==null?Be(`Suspense Fallback`):Be(`Suspense`);case 19:return Be(`SuspenseList`);case 0:case 15:return He(e.type,!1);case 11:return He(e.type.render,!1);case 1:return He(e.type,!0);case 31:return Be(`Activity`);case 30:return Be(`ViewTransition`);default:return``}}function We(e){try{var t=``,n=null;do t+=Ue(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Ge=Object.prototype.hasOwnProperty,Ke=t.unstable_scheduleCallback,qe=t.unstable_cancelCallback,Je=t.unstable_shouldYield,Ye=t.unstable_requestPaint,Xe=t.unstable_now,Ze=t.unstable_getCurrentPriorityLevel,Qe=t.unstable_ImmediatePriority,$e=t.unstable_UserBlockingPriority,et=t.unstable_NormalPriority,tt=t.unstable_LowPriority,nt=t.unstable_IdlePriority,rt=t.log,it=t.unstable_setDisableYieldValue,at=null,ot=null;function st(e){if(typeof rt==`function`&&it(e),ot&&typeof ot.setStrictMode==`function`)try{ot.setStrictMode(at,e)}catch{}}var ct=Math.clz32?Math.clz32:dt,lt=Math.log,ut=Math.LN2;function dt(e){return e>>>=0,e===0?32:31-(lt(e)/ut|0)|0}var ft=256,pt=262144,mt=4194304;function ht(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function gt(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=ht(n))):i=ht(o):i=ht(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=ht(n))):i=ht(o)):i=ht(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function _t(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function vt(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-ct(n),i=1<<r;t|=e[r],n&=~i}return t}function yt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function bt(){var e=mt;return mt<<=1,!(mt&62914560)&&(mt=4194304),e}function xt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function St(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Ct(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-ct(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&wt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function wt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-ct(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function Tt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-ct(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function Et(e,t){var n=t&-t;return n=n&42?1:Dt(n),(n&(e.suspendedLanes|t))===0?n:0}function Dt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Ot(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function kt(){var e=Ce.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function At(e,t){var n=Ce.p;try{return Ce.p=e,t()}finally{Ce.p=n}}var jt=Math.random().toString(36).slice(2),Mt=`__reactFiber$`+jt,Nt=`__reactProps$`+jt,Pt=`__reactContainer$`+jt,Ft=`__reactEvents$`+jt,It=`__reactListeners$`+jt,Lt=`__reactHandles$`+jt,Rt=`__reactResources$`+jt,zt=`__reactMarker$`+jt,Bt=`__reactLoad$`+jt;function Vt(e){delete e[Mt],delete e[Nt],delete e[It],delete e[Lt]}function Ht(e){var t;if(t=e[Mt])return t;for(var n=e.parentNode;n;){if(t=n[Pt]||n[Mt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[Mt])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Ut(e){if(e=e[Mt]||e[Pt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Wt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Gt(e){var t=e[Rt];return t||=e[Rt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function Kt(e){e[zt]=!0}function qt(e){e[Bt]=void 0}var Jt=new Set,Yt={};function Xt(e,t){Zt(e,t),Zt(e+`Capture`,t)}function Zt(e,t){for(Yt[e]=t,e=0;e<t.length;e++)Jt.add(t[e])}var Qt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),$t={},en={};function tn(e){return Ge.call(en,e)?!0:Ge.call($t,e)?!1:Qt.test(e)?en[e]=!0:($t[e]=!0,!1)}var nn=!1;function rn(){var e=nn;return nn=!1,e}function an(e,t,n){if(tn(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function on(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function sn(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function cn(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function ln(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function un(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function dn(e){if(!e._valueTracker){var t=ln(e)?`checked`:`value`;e._valueTracker=un(e,t,``+e[t])}}function fn(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=ln(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var pn=/[\n"\\]/g;function mn(e){return e.replace(pn,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function hn(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+cn(t)):e.value!==``+cn(t)&&(e.value=``+cn(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):_n(e,cn(n)):o===`number`&&e.value==t?_n(e,cn(e.value)):_n(e,cn(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+cn(s):e.removeAttribute(`name`)}function gn(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){dn(e);return}n=n==null?``:``+cn(n),t=t==null?n:``+cn(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),dn(e)}function _n(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function vn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+cn(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function yn(e,t,n){if(t!=null&&(t=``+cn(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n==null?``:``+cn(n)}function bn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(Se(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=cn(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),dn(e)}function xn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Sn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function Cn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||Sn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function wn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,nn=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(Cn(e,a,r),nn=!0)}else for(var o in t)t.hasOwnProperty(o)&&Cn(e,o,t[o])}function Tn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var En=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),Dn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function On(e){return Dn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function kn(){}var An=null;function jn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Mn=null,Nn=null;function Pn(e){var t=Ut(e);if(t&&(e=t.stateNode)){var n=e[Nt]||null;a:switch(e=t.stateNode,t.type){case`input`:if(hn(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+mn(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[Nt]||null;if(!a)throw Error(i(90));hn(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&fn(r)}break a;case`textarea`:yn(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&vn(e,!!n.multiple,t,!1)}}}var Fn=!1;function In(e,t,n){if(Fn)return e(t,n);Fn=!0;try{return e(t)}finally{if(Fn=!1,(Mn!==null||Nn!==null)&&(zd(),Mn&&(t=Mn,e=Nn,Nn=Mn=null,Pn(t),e)))for(t=0;t<e.length;t++)Pn(e[t])}}function Ln(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Nt]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var Rn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,zn=!1;if(Rn)try{var Bn={};Object.defineProperty(Bn,"passive",{get:function(){zn=!0}}),window.addEventListener(`test`,Bn,Bn),window.removeEventListener(`test`,Bn,Bn)}catch{zn=!1}var Vn=null,Hn=null,Un=null;function Wn(){if(Un)return Un;var e,t=Hn,n=t.length,r,i=`value`in Vn?Vn.value:Vn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Un=i.slice(e,1<r?1-r:void 0)}function Gn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function k(){return!0}function Kn(){return!1}function qn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?k:Kn,this.isPropagationStopped=Kn,this}return E(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=k)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=k)},persist:function(){},isPersistent:k}),t}var Jn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Yn=qn(Jn),Xn=E({},Jn,{view:0,detail:0}),Zn=qn(Xn),Qn,$n,er,tr=E({},Xn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:fr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==er&&(er&&e.type===`mousemove`?(Qn=e.screenX-er.screenX,$n=e.screenY-er.screenY):$n=Qn=0,er=e),Qn)},movementY:function(e){return`movementY`in e?e.movementY:$n}}),nr=qn(tr),rr=qn(E({},tr,{dataTransfer:0})),ir=qn(E({},Xn,{relatedTarget:0})),ar=qn(E({},Jn,{animationName:0,elapsedTime:0,pseudoElement:0})),or=qn(E({},Jn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),sr=qn(E({},Jn,{data:0})),cr={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},lr={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},ur={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function dr(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=ur[e])?!!t[e]:!1}function fr(){return dr}var pr=qn(E({},Xn,{key:function(e){if(e.key){var t=cr[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Gn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?lr[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:fr,charCode:function(e){return e.type===`keypress`?Gn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Gn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),mr=qn(E({},tr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),hr=qn(E({},Jn,{submitter:0})),gr=qn(E({},Xn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:fr})),_r=qn(E({},Jn,{propertyName:0,elapsedTime:0,pseudoElement:0})),vr=qn(E({},tr,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),yr=qn(E({},Jn,{newState:0,oldState:0,source:0})),br=[9,13,27,32],xr=Rn&&`CompositionEvent`in window,Sr=null;Rn&&`documentMode`in document&&(Sr=document.documentMode);var Cr=Rn&&`TextEvent`in window&&!Sr,wr=Rn&&(!xr||Sr&&8<Sr&&11>=Sr),Tr=` `,Er=!1;function Dr(e,t){switch(e){case`keyup`:return br.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function Or(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var A=!1;function kr(e,t){switch(e){case`compositionend`:return Or(t);case`keypress`:return t.which===32?(Er=!0,Tr):null;case`textInput`:return e=t.data,e===Tr&&Er?null:e;default:return null}}function Ar(e,t){if(A)return e===`compositionend`||!xr&&Dr(e,t)?(e=Wn(),Un=Hn=Vn=null,A=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return wr&&t.locale!==`ko`?null:t.data;default:return null}}var jr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function j(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!jr[e.type]:t===`textarea`}function Mr(e,t,n,r){Mn?Nn?Nn.push(r):Nn=[r]:Mn=r,t=qf(t,`onChange`),0<t.length&&(n=new Yn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Nr=null,Pr=null;function Fr(e){Bf(e,0)}function Ir(e){if(fn(Wt(e)))return e}function Lr(e,t){if(e===`change`)return t}var Rr=!1;if(Rn){var zr;if(Rn){var Br=`oninput`in document;if(!Br){var Vr=document.createElement(`div`);Vr.setAttribute(`oninput`,`return;`),Br=typeof Vr.oninput==`function`}zr=Br}else zr=!1;Rr=zr&&(!document.documentMode||9<document.documentMode)}function Hr(){Nr&&(Nr.detachEvent(`onpropertychange`,Ur),Pr=Nr=null)}function Ur(e){if(e.propertyName===`value`&&Ir(Pr)){var t=[];Mr(t,Pr,e,jn(e)),In(Fr,t)}}function Wr(e,t,n){e===`focusin`?(Hr(),Nr=t,Pr=n,Nr.attachEvent(`onpropertychange`,Ur)):e===`focusout`&&Hr()}function Gr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Ir(Pr)}function Kr(e,t){if(e===`click`)return Ir(t)}function qr(e,t){if(e===`input`||e===`change`)return Ir(t)}function Jr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Yr=typeof Object.is==`function`?Object.is:Jr;function Xr(e,t){if(Yr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Ge.call(t,i)||!Yr(e[i],t[i]))return!1}return!0}function Zr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Qr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function $r(e,t){var n=Qr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=Qr(n)}}function ei(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ei(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ti(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Zr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Zr(e.document)}return t}function ni(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var ri=Rn&&`documentMode`in document&&11>=document.documentMode,ii=null,ai=null,oi=null,si=!1;function ci(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;si||ii==null||ii!==Zr(r)||(r=ii,`selectionStart`in r&&ni(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),oi&&Xr(oi,r)||(oi=r,r=qf(ai,`onSelect`),0<r.length&&(t=new Yn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=ii)))}function li(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var ui={animationend:li(`Animation`,`AnimationEnd`),animationiteration:li(`Animation`,`AnimationIteration`),animationstart:li(`Animation`,`AnimationStart`),transitionrun:li(`Transition`,`TransitionRun`),transitionstart:li(`Transition`,`TransitionStart`),transitioncancel:li(`Transition`,`TransitionCancel`),transitionend:li(`Transition`,`TransitionEnd`)},di={},fi={};Rn&&(fi=document.createElement(`div`).style,`AnimationEvent`in window||(delete ui.animationend.animation,delete ui.animationiteration.animation,delete ui.animationstart.animation),`TransitionEvent`in window||delete ui.transitionend.transition);function pi(e){if(di[e])return di[e];if(!ui[e])return e;var t=ui[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in fi)return di[e]=t[n];return e}var mi=pi(`animationend`),hi=pi(`animationiteration`),gi=pi(`animationstart`),_i=pi(`transitionrun`),vi=pi(`transitionstart`),yi=pi(`transitioncancel`),bi=pi(`transitionend`),xi=new Map,Si=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);Si.push(`scrollEnd`);function Ci(e,t){xi.set(e,t),Xt(t,[e])}var wi=0;function Ti(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=wi++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function Ei(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function Di(e,t){return e=Ei(e),t=Ei(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var Oi=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},ki=[],Ai=0,ji=0;function Mi(){for(var e=Ai,t=ji=Ai=0;t<e;){var n=ki[t];ki[t++]=null;var r=ki[t];ki[t++]=null;var i=ki[t];ki[t++]=null;var a=ki[t];if(ki[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Ii(n,i,a)}}function Ni(e,t,n,r){ki[Ai++]=e,ki[Ai++]=t,ki[Ai++]=n,ki[Ai++]=r,ji|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Pi(e,t,n,r){return Ni(e,t,n,r),Li(e)}function Fi(e,t){return Ni(e,null,null,t),Li(e)}function Ii(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-ct(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Li(e){if(50<kd)throw kd=0,Ad=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Ri={};function zi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Bi(e,t,n,r){return new zi(e,t,n,r)}function Vi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Hi(e,t){var n=e.alternate;return n===null?(n=Bi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Ui(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Wi(e,t,n,r,a,o){var s=0;if(r=e,typeof r==`function`)Vi(r)&&(s=1);else if(typeof r==`string`)s=qm(e,n,Ae.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(r){case pe:return e=Bi(31,n,t,a),e.elementType=pe,e.lanes=o,e;case re:return Gi(n.children,a,o,t);case ie:s=8,a|=24;break;case ae:return e=Bi(12,n,t,a|2),e.elementType=ae,e.lanes=o,e;case le:return e=Bi(13,n,t,a),e.elementType=le,e.lanes=o,e;case ue:return e=Bi(19,n,t,a),e.elementType=ue,e.lanes=o,e;case me:case ge:return e=a|32,e=Bi(30,n,t,e),e.elementType=ge,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case se:s=10;break a;case oe:s=9;break a;case ce:s=11;break a;case de:s=14;break a;case fe:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=Bi(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function Gi(e,t,n,r){return e=Bi(7,e,r,t),e.lanes=n,e}function Ki(e,t,n){return e=Bi(6,e,null,t),e.lanes=n,e}function qi(e){var t=Bi(18,null,null,0);return t.stateNode=e,t}function Ji(e,t,n){return t=Bi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Yi=new WeakMap;function Xi(e,t){if(typeof e==`object`&&e){var n=Yi.get(e);return n===void 0?(t={value:e,source:t,stack:We(t)},Yi.set(e,t),t):n}return{value:e,source:t,stack:We(t)}}var Zi=[],Qi=0,$i=null,ea=0,ta=[],na=0,ra=null,ia=1,aa=``;function oa(e,t){Zi[Qi++]=ea,Zi[Qi++]=$i,$i=e,ea=t}function sa(e,t,n){ta[na++]=ia,ta[na++]=aa,ta[na++]=ra,ra=e;var r=ia;e=aa;var i=32-ct(r)-1;r&=~(1<<i),n+=1;var a=32-ct(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,ia=1<<32-ct(t)+i|n<<i|r,aa=a+e}else ia=1<<a|n<<i|r,aa=e}function ca(e){e.return!==null&&(oa(e,1),sa(e,1,0))}function la(e){for(;e===$i;)$i=Zi[--Qi],Zi[Qi]=null,ea=Zi[--Qi],Zi[Qi]=null;for(;e===ra;)ra=ta[--na],ta[na]=null,aa=ta[--na],ta[na]=null,ia=ta[--na],ta[na]=null}function ua(e,t){ta[na++]=ia,ta[na++]=aa,ta[na++]=ra,ia=t.id,aa=t.overflow,ra=e}var da=null,fa=null,M=!1,pa=null,ma=!1,ha=Error(i(519));function ga(e){throw Sa(Xi(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),ha}function _a(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[Mt]=e,t[Nt]=r,n){case`dialog`:$(`cancel`,t),$(`close`,t);break;case`iframe`:case`object`:case`embed`:$(`load`,t);break;case`video`:case`audio`:for(n=0;n<Rf.length;n++)$(Rf[n],t);break;case`source`:$(`error`,t);break;case`img`:case`image`:case`link`:$(`error`,t),$(`load`,t);break;case`details`:$(`toggle`,t);break;case`input`:$(`invalid`,t),gn(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:$(`invalid`,t);break;case`textarea`:$(`invalid`,t),bn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||$f(t.textContent,n)?(r.popover!=null&&($(`beforetoggle`,t),$(`toggle`,t)),r.onScroll!=null&&$(`scroll`,t),r.onScrollEnd!=null&&$(`scrollend`,t),r.onClick!=null&&(t.onclick=kn),t=!0):t=!1,t||ga(e,!0)}function va(e){for(da=e.return;da;)switch(da.tag){case 5:case 31:case 13:ma=!1;return;case 27:case 3:ma=!0;return;default:da=da.return}}function ya(e){if(e!==da)return!1;if(!M)return va(e),M=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&fa&&ga(e),va(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));fa=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));fa=dm(e)}else t===27?(t=fa,Sp(e.type)?(e=um,um=null,fa=e):fa=t):fa=da?lm(e.stateNode.nextSibling):null;return!0}function ba(){fa=da=null,M=!1}function xa(){var e=pa;return e!==null&&(fd===null?fd=e:fd.push.apply(fd,e),pa=null),e}function Sa(e){pa===null?pa=[e]:pa.push(e)}var N=De(null),Ca=null,wa=null;function Ta(e,t,n){ke(N,t._currentValue),t._currentValue=n}function Ea(e){e._currentValue=N.current,Oe(N)}function Da(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Oa(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),Da(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),Da(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),Da(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function ka(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Yr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===Ne.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}a=a.return}return e!==null&&Oa(t,e,n,r),t.flags|=262144,e!==null}function Aa(e){for(e=e.firstContext;e!==null;){if(!Yr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ja(e){Ca=e,wa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ma(e){return Pa(Ca,e)}function Na(e,t){return Ca===null&&ja(e),Pa(e,t)}function Pa(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},wa===null){if(e===null)throw Error(i(308));wa=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else wa=wa.next=t;return n}var Fa=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Ia=t.unstable_scheduleCallback,La=t.unstable_NormalPriority,Ra={$$typeof:se,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function za(){return{controller:new Fa,data:new Map,refCount:0}}function Ba(e){e.refCount--,e.refCount===0&&Ia(La,function(){e.controller.abort()})}function Va(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Ha=null;function Ua(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Wa=null,Ga=0,Ka=0,qa=null;function Ja(e,t){if(Wa===null){var n=Wa=[];Ga=0,Ka=Nf(),qa={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Ga++,t.then(Ya,Ya),t}function Ya(){if(--Ga===0&&(Ha=null,Wa!==null)){qa!==null&&(qa.status=`fulfilled`);var e=Wa;Wa=null,Ka=0,qa=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Xa(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Za=O.S;O.S=function(e,t){if(hd=Xe(),typeof t==`object`&&t&&typeof t.then==`function`&&Ja(e,t),Ha!==null)for(var n=bf;n!==null;)Va(n,Ha),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Va(r,n),r=r.next;if(Ka!==0){r=Ha,r===null&&(r=Ha=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Za!==null&&Za(e,t)};var Qa=De(null);function $a(){var e=Qa.current;return e===null?nd.pooledCache:e}function eo(e,t){t===null?ke(Qa,Qa.current):ke(Qa,t.pool)}function to(){var e=$a();return e===null?null:{parent:Ra._currentValue,pool:e}}var no=Error(i(460)),ro=Error(i(474)),io=Error(i(542)),ao={then:function(){}};function oo(e){return e=e.status,e===`fulfilled`||e===`rejected`}function so(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(kn,kn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,fo(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(kn,kn);else{if(e=nd,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,fo(e),e}throw lo=t,no}}function co(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(lo=e,no):e}}var lo=null;function uo(){if(lo===null)throw Error(i(459));var e=lo;return lo=null,e}function fo(e){if(e===no||e===io)throw Error(i(483))}var po=null,mo=0;function ho(e){var t=mo;return mo+=1,po===null&&(po=[]),so(po,e,t)}function go(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function _o(e,t){throw t.$$typeof===te?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function vo(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=Hi(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=134217730,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=134217730),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Ki(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===re?(e=d(e,t,n.props.children,r,n.key),go(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===fe&&co(i)===t.type)?(t=a(t,n.props),go(t,n),t.return=e,t):(t=Wi(n.type,n.key,n.props,null,e.mode,r),go(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Ji(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=Gi(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Ki(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case D:return n=Wi(t.type,t.key,t.props,null,e.mode,n),go(n,t),n.return=e,n;case ne:return t=Ji(t,e.mode,n),t.return=e,t;case fe:return t=co(t),f(e,t,n)}if(Se(t)||ye(t))return t=Gi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,ho(t),n);if(t.$$typeof===se)return f(e,Na(e,t),n);_o(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case D:return n.key===i?l(e,t,n,r):null;case ne:return n.key===i?u(e,t,n,r):null;case fe:return n=co(n),p(e,t,n,r)}if(Se(n)||ye(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,ho(n),r);if(n.$$typeof===se)return p(e,t,Na(e,n),r);_o(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case D:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case ne:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case fe:return r=co(r),m(e,t,n,r,i)}if(Se(r)||ye(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,ho(r),i);if(r.$$typeof===se)return m(e,t,n,Na(t,r),i);_o(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),M&&oa(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return M&&oa(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),M&&oa(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),M&&oa(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return M&&oa(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),M&&oa(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===re&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case D:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===re){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),go(c,o),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===fe&&co(l)===r.type){n(e,r.sibling),c=a(r,o.props),go(c,o),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}o.type===re?(c=Gi(o.props.children,e.mode,c,o.key),go(c,o),c.return=e,e=c):(c=Wi(o.type,o.key,o.props,null,e.mode,c),go(c,o),c.return=e,e=c)}return s(e);case ne:a:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}c=Ji(o,e.mode,c),c.return=e,e=c}return s(e);case fe:return o=co(o),_(e,r,o,c)}if(Se(o))return h(e,r,o,c);if(ye(o)){if(l=ye(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,ho(o),c);if(o.$$typeof===se)return _(e,r,Na(e,o),c);_o(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=Ki(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{mo=0;var i=_(e,t,n,r);return po=null,i}catch(t){if(t===no||t===io)throw t;var a=Bi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var yo=vo(!0),bo=vo(!1),xo=!1;function So(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Co(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function wo(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function To(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,td&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Li(e),Ii(e,null,n),t}return Ni(e,r,t,n),Li(e)}function Eo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Tt(e,n)}}function Do(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Oo=!1;function ko(){if(Oo){var e=qa;if(e!==null)throw e}}function Ao(e,t,n,r){Oo=!1;var i=e.updateQueue;xo=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(K&f)===f:(r&f)===f){f!==0&&f===Ka&&(Oo=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break a;d=E({},d,f);break a;case 2:xo=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),X|=o,e.lanes=o,e.memoizedState=d}}function jo(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function Mo(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)jo(n[e],t)}var No=De(null),Po=De(0);function Fo(e,t){e=ad,ke(Po,e),ke(No,t),ad=e|t.baseLanes}function Io(){ke(Po,ad),ke(No,No.current)}function Lo(){ad=Po.current,Oe(No),Oe(Po)}var Ro=De(null),zo=null;function Bo(e){var t=e.alternate;ke(P,P.current&1),ke(Ro,e),zo===null&&(t===null||No.current!==null||t.memoizedState!==null)&&(zo=e)}function Vo(e){ke(P,P.current),ke(Ro,e),zo===null&&(zo=e)}function Ho(e){e.tag===22?(ke(P,P.current),ke(Ro,e),zo===null&&(zo=e)):Uo()}function Uo(){ke(P,P.current),ke(Ro,Ro.current)}function Wo(e){Oe(Ro),zo===e&&(zo=null),Oe(P)}var P=De(0);function F(e,t){ke(Ro,Ro.current),ke(P,t)}function Go(e){Oe(P),Oe(Ro),zo===e&&(zo=null)}function Ko(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var qo=0,I=null,L=null,Jo=null,Yo=!1,Xo=!1,Zo=!1,Qo=0,$o=0,es=null,ts=0;function ns(){throw Error(i(321))}function rs(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Yr(e[n],t[n]))return!1;return!0}function is(e,t,n,r,i,a){return qo=a,I=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,O.H=e===null||e.memoizedState===null?bc:xc,Zo=!1,a=n(r,i),Zo=!1,Xo&&(a=os(t,n,r,i)),as(e),a}function as(e){O.H=yc;var t=L!==null&&L.next!==null;if(qo=0,Jo=L=I=null,Yo=!1,$o=0,es=null,t)throw Error(i(300));e===null||Rc||(e=e.dependencies,e!==null&&Aa(e)&&(Rc=!0))}function os(e,t,n,r){I=e;var a=0;do{if(Xo&&(es=null),$o=0,Xo=!1,25<=a)throw Error(i(301));if(a+=1,Jo=L=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}O.H=Sc,o=t(n,r)}while(Xo);return o}function ss(){var e=O.H,t=e.useState()[0];return t=typeof t.then==`function`?ms(t):t,e=e.useState()[0],(L===null?null:L.memoizedState)!==e&&(I.flags|=1024),t}function cs(){var e=Qo!==0;return Qo=0,e}function ls(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function us(e){if(Yo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Yo=!1}qo=0,Jo=L=I=null,Xo=!1,$o=Qo=0,es=null}function ds(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Jo===null?I.memoizedState=Jo=e:Jo=Jo.next=e,Jo}function fs(){if(L===null){var e=I.alternate;e=e===null?null:e.memoizedState}else e=L.next;var t=Jo===null?I.memoizedState:Jo.next;if(t!==null)Jo=t,L=e;else{if(e===null)throw I.alternate===null?Error(i(467)):Error(i(310));L=e,e={memoizedState:L.memoizedState,baseState:L.baseState,baseQueue:L.baseQueue,queue:L.queue,next:null},Jo===null?I.memoizedState=Jo=e:Jo=Jo.next=e}return Jo}function ps(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ms(e){var t=$o;return $o+=1,es===null&&(es=[]),e=so(es,e,t),t=I,(Jo===null?t.memoizedState:Jo.next)===null&&(t=t.alternate,O.H=t===null||t.memoizedState===null?bc:xc),e}function hs(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return ms(e);if(e.$$typeof===_e)return;if(e.$$typeof===se)return Ma(e)}throw Error(i(438,String(e)))}function gs(e){var t=null,n=I.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=I.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=ps(),I.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=he;return t.index++,n}function _s(e,t){return typeof t==`function`?t(e):t}function vs(e){return ys(fs(),L,e)}function ys(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(qo&f)===f:(K&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Ka&&(d=!0);else if((qo&p)===p){u=u.next,p===Ka&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,I.lanes|=p,X|=p;f=u.action,Zo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,I.lanes|=f,X|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Yr(o,e.memoizedState)&&(Rc=!0,d&&(n=qa,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function bs(e){var t=fs(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Yr(o,t.memoizedState)||(Rc=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function xs(e,t,n){var r=I,a=fs(),o=M;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Yr((L||a).memoizedState,n);if(s&&(a.memoizedState=n,Rc=!0),a=a.queue,Ks(ws.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||Jo!==null&&!!(Jo.memoizedState.tag&1),Vs(e?9:8,{destroy:void 0},Cs.bind(null,r,a,n,t),null),e){if(r.flags|=2048,nd===null)throw Error(i(349));o||qo&127||Ss(r,t,n)}return n}function Ss(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=I.updateQueue,t===null?(t=ps(),I.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Cs(e,t,n,r){t.value=n,t.getSnapshot=r,Ts(t)&&Es(e)}function ws(e,t,n){return n(function(){Ts(t)&&Es(e)})}function Ts(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Yr(e,n)}catch{return!0}}function Es(e){var t=Fi(e,2);t!==null&&Pd(t,e,2)}function Ds(e){var t=ds();if(typeof e==`function`){var n=e;if(e=n(),Zo){st(!0);try{n()}finally{st(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_s,lastRenderedState:e},t}function Os(e,t,n,r){return e.baseState=n,ys(e,L,typeof r==`function`?r:_s)}function ks(e,t,n,r,a){if(gc(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};O.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,As(t,o)):(o.next=n.next,t.pending=n.next=o)}}function As(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=O.T,o={};o.types=a===null?null:a.types,O.T=o;try{var s=n(i,r),c=O.S;c!==null&&c(o,s),js(e,t,s)}catch(n){Ns(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),O.T=a}}else try{a=n(i,r),js(e,t,a)}catch(n){Ns(e,t,n)}}function js(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Ms(e,t,n)},function(n){return Ns(e,t,n)}):Ms(e,t,n)}function Ms(e,t,n){t.status=`fulfilled`,t.value=n,Ps(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,As(e,n)))}function Ns(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Ps(t),t=t.next;while(t!==r)}e.action=null}function Ps(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Fs(e,t){return t}function Is(e,t){if(M){var n=nd.formState;if(n!==null){a:{var r=I;if(M){if(fa){b:{for(var i=fa,a=ma;i.nodeType!==8;){if(!a){i=null;break b}if(i=lm(i.nextSibling),i===null){i=null;break b}}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){fa=lm(i.nextSibling),r=i.data===`F!`;break a}}ga(r)}r=!1}r&&(t=n[0])}}return n=ds(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fs,lastRenderedState:t},n.queue=r,n=pc.bind(null,I,r),r.dispatch=n,r=Ds(!1),a=hc.bind(null,I,!1,r.queue),r=ds(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=ks.bind(null,I,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Ls(e){return Rs(fs(),L,e)}function Rs(e,t,n){if(t=ys(e,t,Fs)[0],e=vs(_s)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=ms(t)}catch(e){throw e===no?io:e}else r=t;t=fs();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(I.flags|=2048,Vs(9,{destroy:void 0},zs.bind(null,i,n),null)),[r,a,e]}function zs(e,t){e.action=t}function Bs(e){var t=fs(),n=L;if(n!==null)return Rs(t,n,e);fs(),t=t.memoizedState,n=fs();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Vs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=I.updateQueue,t===null&&(t=ps(),I.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Hs(){return fs().memoizedState}function Us(e,t,n,r){var i=ds();I.flags|=e,i.memoizedState=Vs(1|t,{destroy:void 0},n,r===void 0?null:r)}function Ws(e,t,n,r){var i=fs();r=r===void 0?null:r;var a=i.memoizedState.inst;L!==null&&r!==null&&rs(r,L.memoizedState.deps)?i.memoizedState=Vs(t,a,n,r):(I.flags|=e,i.memoizedState=Vs(1|t,a,n,r))}function Gs(e,t){Us(8390656,8,e,t)}function Ks(e,t){Ws(2048,8,e,t)}function qs(e){I.flags|=4;var t=I.updateQueue;if(t===null)t=ps(),I.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Js(e){var t=fs().memoizedState;return qs({ref:t,nextImpl:e}),function(){if(td&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function Ys(e,t){return Ws(4,2,e,t)}function Xs(e,t){return Ws(4,4,e,t)}function Zs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Qs(e,t,n){n=n==null?null:n.concat([e]),Ws(4,4,Zs.bind(null,t,e),n)}function $s(){}function ec(e,t){var n=fs();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&rs(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function tc(e,t){var n=fs();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&rs(t,r[1]))return r[0];if(r=e(),Zo){st(!0);try{e()}finally{st(!1)}}return n.memoizedState=[r,t],r}function nc(e,t,n){return n===void 0||qo&1073741824&&!(K&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),I.lanes|=e,X|=e,n)}function rc(e,t,n,r){return Yr(n,t)?n:No.current===null?!(qo&106)||qo&1073741824&&!(K&261930)?(Rc=!0,e.memoizedState=n):(e=Md(),I.lanes|=e,X|=e,t):(e=nc(e,n,r),Yr(e,t)||(Rc=!0),e)}function ic(e,t,n,r,i){var a=Ce.p;Ce.p=a!==0&&8>a?a:8;var o=O.T,s={};s.types=o===null?null:o.types,O.T=s,hc(e,!1,t,n);try{var c=i(),l=O.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?mc(e,t,Xa(c,r),jd(e)):mc(e,t,r,jd(e))}catch(n){mc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{Ce.p=a,o!==null&&s.types!==null&&(o.types=s.types),O.T=o}}function ac(){}function oc(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=sc(e).queue;ic(e,a,t,we,n===null?ac:function(){return cc(e),n(r)})}function sc(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:we,baseState:we,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_s,lastRenderedState:we},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_s,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function cc(e){var t=sc(e);t.next===null&&(t=e.alternate.memoizedState),mc(e,t.next.queue,{},jd())}function R(){return Ma(sh)}function lc(){return fs().memoizedState}function uc(){return fs().memoizedState}function dc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=wo(n);var r=To(t,e,n);r!==null&&(Pd(r,t,n),Eo(r,t,n)),t={cache:za()},e.payload=t;return}t=t.return}}function fc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},gc(e)?_c(t,n):(n=Pi(e,t,n,r),n!==null&&(Pd(n,e,r),vc(n,t,r)))}function pc(e,t,n){mc(e,t,n,jd())}function mc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(gc(e))_c(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Yr(s,o))return Ni(e,t,i,0),nd===null&&Mi(),!1}catch{}if(n=Pi(e,t,i,r),n!==null)return Pd(n,e,r),vc(n,t,r),!0}return!1}function hc(e,t,n,r){if(r={lane:2,revertLane:Nf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},gc(e)){if(t)throw Error(i(479))}else t=Pi(e,n,r,2),t!==null&&Pd(t,e,2)}function gc(e){var t=e.alternate;return e===I||t!==null&&t===I}function _c(e,t){Xo=Yo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function vc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Tt(e,n)}}var yc={readContext:Ma,use:hs,useCallback:ns,useContext:ns,useEffect:ns,useImperativeHandle:ns,useLayoutEffect:ns,useInsertionEffect:ns,useMemo:ns,useReducer:ns,useRef:ns,useState:ns,useDebugValue:ns,useDeferredValue:ns,useTransition:ns,useSyncExternalStore:ns,useId:ns,useHostTransitionStatus:ns,useFormState:ns,useActionState:ns,useOptimistic:ns,useMemoCache:ns,useCacheRefresh:ns,useEffectEvent:ns},bc={readContext:Ma,use:hs,useCallback:function(e,t){return ds().memoizedState=[e,t===void 0?null:t],e},useContext:Ma,useEffect:Gs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Us(4194308,4,Zs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Us(4194308,4,e,t)},useInsertionEffect:function(e,t){Us(4,2,e,t)},useMemo:function(e,t){var n=ds();t=t===void 0?null:t;var r=e();if(Zo){st(!0);try{e()}finally{st(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=ds();if(n!==void 0){var i=n(t);if(Zo){st(!0);try{n(t)}finally{st(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=fc.bind(null,I,e),[r.memoizedState,e]},useRef:function(e){var t=ds();return e={current:e},t.memoizedState=e},useState:function(e){e=Ds(e);var t=e.queue,n=pc.bind(null,I,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:$s,useDeferredValue:function(e,t){return nc(ds(),e,t)},useTransition:function(){var e=Ds(!1);return e=ic.bind(null,I,e.queue,!0,!1),ds().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=I,a=ds();if(M){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),nd===null)throw Error(i(349));K&127||Ss(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Gs(ws.bind(null,r,o,e),[e]),r.flags|=2048,Vs(9,{destroy:void 0},Cs.bind(null,r,o,n,t),null),n},useId:function(){var e=ds(),t=nd.identifierPrefix;if(M){var n=aa,r=ia;n=(r&~(1<<32-ct(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Qo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=ts++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:R,useFormState:Is,useActionState:Is,useOptimistic:function(e){var t=ds();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=hc.bind(null,I,!0,n),n.dispatch=t,[e,t]},useMemoCache:gs,useCacheRefresh:function(){return ds().memoizedState=dc.bind(null,I)},useEffectEvent:function(e){var t=ds(),n={impl:e};return t.memoizedState=n,function(){if(td&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},xc={readContext:Ma,use:hs,useCallback:ec,useContext:Ma,useEffect:Ks,useImperativeHandle:Qs,useInsertionEffect:Ys,useLayoutEffect:Xs,useMemo:tc,useReducer:vs,useRef:Hs,useState:function(){return vs(_s)},useDebugValue:$s,useDeferredValue:function(e,t){return rc(fs(),L.memoizedState,e,t)},useTransition:function(){var e=vs(_s)[0],t=fs().memoizedState;return[typeof e==`boolean`?e:ms(e),t]},useSyncExternalStore:xs,useId:lc,useHostTransitionStatus:R,useFormState:Ls,useActionState:Ls,useOptimistic:function(e,t){return Os(fs(),L,e,t)},useMemoCache:gs,useCacheRefresh:uc,useEffectEvent:Js},Sc={readContext:Ma,use:hs,useCallback:ec,useContext:Ma,useEffect:Ks,useImperativeHandle:Qs,useInsertionEffect:Ys,useLayoutEffect:Xs,useMemo:tc,useReducer:bs,useRef:Hs,useState:function(){return bs(_s)},useDebugValue:$s,useDeferredValue:function(e,t){var n=fs();return L===null?nc(n,e,t):rc(n,L.memoizedState,e,t)},useTransition:function(){var e=bs(_s)[0],t=fs().memoizedState;return[typeof e==`boolean`?e:ms(e),t]},useSyncExternalStore:xs,useId:lc,useHostTransitionStatus:R,useFormState:Bs,useActionState:Bs,useOptimistic:function(e,t){var n=fs();return L===null?(n.baseState=e,[e,n.queue.dispatch]):Os(n,L,e,t)},useMemoCache:gs,useCacheRefresh:uc,useEffectEvent:Js};function Cc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:E({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var wc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=wo(r);i.payload=t,n!=null&&(i.callback=n),t=To(e,i,r),t!==null&&(Pd(t,e,r),Eo(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=wo(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=To(e,i,r),t!==null&&(Pd(t,e,r),Eo(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=wo(n);r.tag=2,t!=null&&(r.callback=t),t=To(e,r,n),t!==null&&(Pd(t,e,n),Eo(t,e,n))}};function Tc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Xr(n,r)||!Xr(i,a):!0}function Ec(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&wc.enqueueReplaceState(t,t.state,null)}function Dc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=E({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Oc(e){Oi(e)}function kc(e){console.error(e)}function Ac(e){Oi(e)}function jc(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Mc(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Nc(e,t,n){return n=wo(n),n.tag=3,n.payload={element:null},n.callback=function(){jc(e,t)},n}function Pc(e){return e=wo(e),e.tag=3,e}function Fc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Mc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Mc(t,n,r),typeof i!=`function`&&(vd===null?vd=new Set([this]):vd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Ic(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&ka(t,n,a,!0),n=Ro.current,n!==null){switch(n.tag){case 31:case 13:case 19:return zo===null?Kd():n.alternate===null&&od===0&&(od=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===ao?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,a)),!1;case 22:return n.flags|=65536,r===ao?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,a)),!1}throw Error(i(435,n.tag))}return mf(e,r,a),Kd(),!1}if(M)return t=Ro.current,t===null?(r!==ha&&(t=Error(i(423),{cause:r}),Sa(Xi(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Xi(r,n),a=Nc(e.stateNode,r,a),Do(e,a),od!==4&&(od=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==ha&&(e=Error(i(422),{cause:r}),Sa(Xi(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Xi(o,n),dd===null?dd=[o]:dd.push(o),od!==4&&(od=2),t===null)return!0;r=Xi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Nc(n.stateNode,r,e),Do(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(vd===null||!vd.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Pc(a),Fc(a,e,n,r),Do(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Lc=Error(i(461)),Rc=!1;function zc(e,t,n,r){t.child=e===null?bo(t,null,n,r):yo(t,e.child,n,r)}function Bc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return ja(t),r=is(e,t,n,o,a,i),s=cs(),e!==null&&!Rc?(ls(e,t,i),ml(e,t,i)):(M&&s&&ca(t),t.flags|=1,zc(e,t,r,i),t.child)}function Vc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Vi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Hc(e,t,a,r,i)):(e=Wi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!hl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Xr:n,n(o,r)&&e.ref===t.ref)return ml(e,t,i)}return t.flags|=1,e=Hi(a,r),e.ref=t.ref,e.return=t,t.child=e}function Hc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Xr(a,r)&&e.ref===t.ref){if(Rc=!1,t.pendingProps=r=a,hl(e,i))e.flags&131072&&(Rc=!0);else return t.lanes=e.lanes,ml(e,t,i)}}return Xc(e,t,n,r,i)}function Uc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Gc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&eo(t,a===null?null:a.cachePool),a===null?Io():Fo(t,a),Ho(t);else return r=t.lanes=536870912,Gc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&eo(t,null),Io(),Uo()):(eo(t,a.cachePool),Fo(t,a),Uo(),t.memoizedState=null);return zc(e,t,i,n),t.child}function Wc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Gc(e,t,n,r,i){var a=$a();return a=a===null?null:{parent:Ra._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&eo(t,null),Io(),Ho(t),e!==null&&ka(e,t,r,!0),t.childLanes=i,null}function Kc(e,t){return t=al({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function qc(e,t,n){return yo(t,e.child,null,n),e=Kc(t,t.pendingProps),e.flags|=2,Wo(t),t.memoizedState=null,e}function Jc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(M){if(r.mode===`hidden`)return e=Kc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Wc(null,e);if(Vo(t),(e=fa)?(e=am(e,ma),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ra===null?null:{id:ia,overflow:aa},retryLane:536870912,hydrationErrors:null},n=qi(e),n.return=t,t.child=n,da=t,fa=null)):e=null,e===null)throw ga(t);return t.lanes=536870912,null}return Kc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(Vo(t),a){if(t.flags&256)t.flags&=-257,t=qc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(Rc||ka(e,t,n,!1),a=(n&e.childLanes)!==0,Rc||a){if(No.current===null){if(r=nd,r!==null&&(s=Et(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,Fi(e,s),Pd(r,e,s),Lc;Kd()}t=qc(e,t,n)}else e=o.treeContext,fa=lm(s.nextSibling),da=t,M=!0,pa=null,ma=!1,e!==null&&ua(t,e),t=Kc(t,r),t.flags|=134221824;return t}return e=Hi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Yc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Xc(e,t,n,r,i){return ja(t),n=is(e,t,n,r,void 0,i),r=cs(),e!==null&&!Rc?(ls(e,t,i),ml(e,t,i)):(M&&r&&ca(t),t.flags|=1,zc(e,t,n,i),t.child)}function Zc(e,t,n,r,i,a){return ja(t),t.updateQueue=null,n=os(t,r,n,i),as(e),r=cs(),e!==null&&!Rc?(ls(e,t,a),ml(e,t,a)):(M&&r&&ca(t),t.flags|=1,zc(e,t,n,a),t.child)}function Qc(e,t,n,r,i){if(ja(t),t.stateNode===null){var a=Ri,o=n.contextType;typeof o==`object`&&o&&(a=Ma(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=wc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},So(t),o=n.contextType,a.context=typeof o==`object`&&o?Ma(o):Ri,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Cc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&wc.enqueueReplaceState(a,a.state,null),Ao(t,r,a,i),ko(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Dc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Ri,typeof u==`object`&&u&&(o=Ma(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Ec(t,a,r,o),xo=!1;var f=t.memoizedState;a.state=f,Ao(t,r,a,i),ko(),l=t.memoizedState,s||f!==l||xo?(typeof d==`function`&&(Cc(t,n,d,r),l=t.memoizedState),(c=xo||Tc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,Co(e,t),o=t.memoizedProps,u=Dc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Ri,typeof l==`object`&&l&&(c=Ma(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Ec(t,a,r,c),xo=!1,f=t.memoizedState,a.state=f,Ao(t,r,a,i),ko();var p=t.memoizedState;o!==d||f!==p||xo||e!==null&&e.dependencies!==null&&Aa(e.dependencies)?(typeof s==`function`&&(Cc(t,n,s,r),p=t.memoizedState),(u=xo||Tc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Aa(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Yc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=yo(t,e.child,null,i),t.child=yo(t,null,n,i)):zc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=ml(e,t,i),e}function $c(e,t,n,r){return ba(),t.flags|=256,zc(e,t,n,r),t.child}var el={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function tl(e){return{baseLanes:e,cachePool:to()}}function nl(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ld),e}function rl(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(P.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(M){if(i?Bo(t):Uo(),(e=fa)?(e=am(e,ma),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ra===null?null:{id:ia,overflow:aa},retryLane:536870912,hydrationErrors:null},n=qi(e),n.return=t,t.child=n,da=t,fa=null)):e=null,e===null)throw ga(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Uo(),i=t.mode,a=al({mode:`hidden`,children:a},i),r=Gi(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=tl(n),r.childLanes=nl(e,o,n),t.memoizedState=el,Wc(null,r)):(Bo(t),il(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return sl(e,t,a,o,r,c,s,n)}return i?(Uo(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Hi(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&1206910976,c===null?(i=Gi(i,a,n,null),i.flags|=2):i=Hi(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Wc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=tl(n):(a=i.cachePool,a===null?a=to():(s=Ra._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=nl(e,o,n),t.memoizedState=el,Wc(e.child,r)):(Bo(t),n=e.child,e=n.sibling,n=Hi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function il(e,t){return t=al({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function al(e,t){return e=Bi(22,e,null,t),e.lanes=0,e}function ol(e,t,n){return yo(t,e.child,null,n),e=il(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function sl(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(Bo(t),t.flags&=-257,ol(e,t,c)):t.memoizedState===null?(Uo(),o=a.fallback,s=t.mode,a=al({mode:`visible`,children:a.children},s),o=Gi(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,yo(t,e.child,null,c),a=t.child,a.memoizedState=tl(c),a.childLanes=nl(e,r,c),t.memoizedState=el,Wc(null,a)):(Uo(),t.child=e.child,t.flags|=128,null);if(Bo(t),sm(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var l=r.dgst;return r=l,r!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,Sa({value:a,source:null,stack:null})),ol(e,t,c)}if(Rc||ka(e,t,c,!1),r=(c&e.childLanes)!==0,Rc||r){if(No.current!==null)return ol(e,t,c);if(r=nd,r!==null&&(a=Et(r,c),a!==0&&a!==s.retryLane))throw s.retryLane=a,Fi(e,a),Pd(r,e,a),Lc;return om(o)||Kd(),ol(e,t,c)}return om(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,fa=lm(o.nextSibling),da=t,M=!0,pa=null,ma=!1,e!==null&&ua(t,e),t=il(t,a.children),t.flags|=134221824,t)}function cl(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Da(e.return,t,n)}function ll(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Ko(n)===null&&(t=e),e=e.sibling}return t}function ul(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function dl(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function fl(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=P.current;if(t.flags&128)return F(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,F(t,o),i===`backwards`&&e!==null?(dl(e),zc(e,t,r,n),dl(e)):zc(e,t,r,n),r=M?ea:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&cl(e,n,t);else if(e.tag===19)cl(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=ll(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,dl(t)),ul(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Ko(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}ul(t,!0,n,null,a,r);break;case`together`:ul(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=ll(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),ul(t,!1,i,n,a,r)}return t.child}function pl(e,t,n){var r=t.pendingProps;return Ta(t,t.type,r.value),zc(e,t,r.children,n),t.child}function ml(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),X|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(ka(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=Hi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Hi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function hl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Aa(e)))}function gl(e,t,n){switch(t.tag){case 3:Pe(t,t.stateNode.containerInfo),Ta(t,Ra,e.memoizedState.cache),ba();break;case 27:case 5:Ie(t);break;case 4:Pe(t,t.stateNode.containerInfo);break;case 10:Ta(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Vo(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Bo(t),t.flags|=128,null;r=ka(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?rl(e,t,n):(Bo(t),e=ml(e,t,n),e===null?null:e.sibling)}Bo(t);break;case 19:if(t.flags&128)return fl(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(ka(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return fl(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),F(t,P.current),r)break;return null;case 22:return t.lanes=0,Uc(e,t,n,t.pendingProps);case 24:Ta(t,Ra,e.memoizedState.cache)}return ml(e,t,n)}function _l(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Rc=!0;else{if(!hl(e,n)&&!(t.flags&128))return Rc=!1,gl(e,t,n);Rc=!!(e.flags&131072)}}else Rc=!1,M&&t.flags&1048576&&sa(t,ea,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=co(t.elementType),t.type=e,typeof e==`function`)Vi(e)?(r=Dc(e,r),t.tag=1,t=Qc(null,t,e,r,n)):(t.tag=0,t=Xc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===ce){t.tag=11,t=Bc(null,t,e,r,n);break a}if(a===de){t.tag=14,t=Vc(null,t,e,r,n);break a}if(a===se){t.tag=10,t.type=e,t=pl(null,t,n);break a}}throw t=xe(e)||e,Error(i(306,t,``))}}return t;case 0:return Xc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Dc(r,t.pendingProps),Qc(e,t,r,a,n);case 3:a:{if(Pe(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,Co(e,t),Ao(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Ta(t,Ra,r),r!==o.cache&&Oa(t,[Ra],n,!0),ko(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=$c(e,t,r,n);break a}if(r!==a){a=Xi(Error(i(424)),t),Sa(a),t=$c(e,t,r,n);break a}switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(fa=lm(e.firstChild),da=t,M=!0,pa=null,ma=!0,n=bo(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(ba(),r===a){t=ml(e,t,n);break a}zc(e,t,r,n)}t=t.child}return t;case 26:return Yc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:M||(t.stateNode=fp(t.type,t.pendingProps,Me.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ie(t),e===null&&M&&(r=t.stateNode=hm(t.type,t.pendingProps,Me.current),da=t,ma=!0,a=fa,Sp(t.type)?(um=a,fa=lm(r.firstChild)):fa=a),zc(e,t,t.pendingProps.children,n),Yc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&M&&((a=r=fa)&&(r=rm(r,t.type,t.pendingProps,ma),r===null?a=!1:(t.stateNode=r,da=t,fa=lm(r.firstChild),ma=!1,a=!0)),a||ga(t)),Ie(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,pp(a,o)?r=null:s!==null&&pp(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=is(e,t,ss,null,null,n),sh._currentValue=a),Yc(e,t),zc(e,t,r,n),t.child;case 6:return e===null&&M&&((e=n=fa)&&(n=im(n,t.pendingProps,ma),n===null?e=!1:(t.stateNode=n,da=t,fa=null,e=!0)),e||ga(t)),null;case 13:return rl(e,t,n);case 4:return Pe(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=yo(t,null,r,n):zc(e,t,r,n),t.child;case 11:return Bc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Yc(e,t),zc(e,t,r,n),t.child;case 8:return zc(e,t,t.pendingProps.children,n),t.child;case 12:return zc(e,t,t.pendingProps.children,n),t.child;case 10:return pl(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,ja(t),a=Ma(a),r=r(a),t.flags|=1,zc(e,t,r,n),t.child;case 14:return Vc(e,t,t.type,t.pendingProps,n);case 15:return Hc(e,t,t.type,t.pendingProps,n);case 19:return fl(e,t,n);case 31:return Jc(e,t,n);case 22:return Uc(e,t,n,t.pendingProps);case 24:return ja(t),r=Ma(Ra),e===null?(a=$a(),a===null&&(a=nd,o=za(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},So(t),Ta(t,Ra,a)):((e.lanes&n)!==0&&(Co(e,t),Ao(t,null,null,n),ko()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,Ta(t,Ra,r),r!==a.cache&&Oa(t,[Ra],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Ta(t,Ra,r))),zc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:M&&ca(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Yc(e,t),zc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function vl(e){e.flags|=4}function yl(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw lo=ao,ro}}else e.flags&=-16777217}function bl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw lo=ao,ro}}function xl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:bt(),e.lanes|=t,ud|=t)}function Sl(e,t){if(!M)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Cl(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&1206910976,r|=i.flags&1206910976,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function wl(e,t,n){var r=t.pendingProps;switch(la(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Cl(t),null;case 1:return Cl(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Ea(Ra),Fe(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ya(t)?vl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,xa())),Cl(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(vl(t),o===null?(Cl(t),yl(t,a,null,r,n)):(Cl(t),bl(t,o))):o?o===e.memoizedState?(Cl(t),t.flags&=-16777217):(vl(t),Cl(t),bl(t,o)):(e=e.memoizedProps,e!==r&&vl(t),Cl(t),yl(t,a,e,r,n)),null;case 27:if(Le(t),n=Me.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&vl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return Cl(t),t.subtreeFlags&=-33554433,null}e=Ae.current,ya(t)?_a(t,e):(e=hm(a,r,n),t.stateNode=e,vl(t))}return Cl(t),t.subtreeFlags&=-33554433,null;case 5:if(Le(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&vl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return Cl(t),t.subtreeFlags&=-33554433,null}if(o=Ae.current,ya(t))_a(t,o);else{var s=lp(Me.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[Mt]=t,o[Nt]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(np(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&vl(t)}}return Cl(t),t.subtreeFlags&=-33554433,yl(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&vl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=Me.current,ya(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=da,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[Mt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||$f(e.nodeValue,n)),e||ga(t,!0)}else e=lp(e).createTextNode(r),e[Mt]=t,t.stateNode=e}return Cl(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=ya(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[Mt]=t}else ba(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Cl(t),e=!1}else n=xa(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Wo(t),t):(Wo(t),null);if(t.flags&128)throw Error(i(558))}return Cl(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=ya(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[Mt]=t}else ba(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Cl(t),a=!1}else a=xa(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Wo(t),t):(Wo(t),null)}return Wo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),xl(t,t.updateQueue),Cl(t),null);case 4:return Fe(),e===null&&Uf(t.stateNode.containerInfo),t.flags|=67108864,Cl(t),null;case 10:return Ea(t.type),Cl(t),null;case 19:if(Go(t),r=t.memoizedState,r===null)return Cl(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)Sl(r,!1);else{if(od!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=Ko(e),o!==null){for(t.flags|=128,Sl(r,!1),e=o.updateQueue,t.updateQueue=e,xl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Ui(n,e),n=n.sibling;return F(t,P.current&1|2),M&&oa(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Xe()>gd&&(t.flags|=128,a=!0,Sl(r,!1),t.lanes=4194304)}}else{if(!a){if(e=Ko(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,xl(t,e),Sl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!M)return Cl(t),null}else 2*Xe()-r.renderingStartTime>gd&&n!==536870912&&(t.flags|=128,a=!0,Sl(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;a:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break a}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Xe(),e.sibling=null,o=P.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||M?F(t,o):(n=o,ke(Ro,t),ke(P,n),zo===null&&(zo=t)),M&&oa(t,r.treeForkCount),e}return Cl(t),null;case 22:case 23:return Wo(t),Lo(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(Cl(t),t.subtreeFlags&6&&(t.flags|=8192)):Cl(t),n=t.updateQueue,n!==null&&xl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&Oe(Qa),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Ea(Ra),Cl(t),null;case 25:return null;case 30:return t.flags|=33554432,Cl(t),null}throw Error(i(156,t.tag))}function Tl(e,t){switch(la(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ea(Ra),Fe(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Le(t),null;case 31:if(t.memoizedState!==null){if(Wo(t),t.alternate===null)throw Error(i(340));ba()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Wo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));ba()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Go(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Fe(),null;case 10:return Ea(t.type),null;case 22:case 23:return Wo(t),Lo(),e!==null&&Oe(Qa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Ea(Ra),null;case 25:return null;default:return null}}function El(e,t){switch(la(t),t.tag){case 3:Ea(Ra),Fe();break;case 26:case 27:case 5:Le(t);break;case 4:Fe();break;case 31:t.memoizedState!==null&&Wo(t);break;case 13:Wo(t);break;case 19:Go(t);break;case 10:Ea(t.type);break;case 22:case 23:Wo(t),Lo(),e!==null&&Oe(Qa);break;case 24:Ea(Ra)}}function Dl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){pf(t,t.return,e)}}function Ol(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){pf(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){pf(t,t.return,e)}}function kl(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Mo(t,n)}catch(t){pf(e,e.return,t)}}}function Al(e,t,n){n.props=Dc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){pf(e,t,n)}}function jl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=Ti(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){pf(e,t,n)}}function Ml(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){pf(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){pf(e,t,n)}else n.current=null}}function Nl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function Pl(e){for(var t=e.return;t!==null&&(Ll(t)&&em(e.stateNode,t.stateNode),!Il(t));)t=t.return}function Fl(e){for(var t=e.return;t!==null&&(Ll(t)&&tm(e.stateNode,t.stateNode),!Il(t));)t=t.return}function Il(e){return e.tag===5||e.tag===3||e.tag===27}function Ll(e){return e&&e.tag===7&&e.stateNode!==null}function Rl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){pf(e,e.return,t)}}function zl(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[Nt]=t}catch(t){pf(e,e.return,t)}}function Bl(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Vl(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Bl(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Hl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=kn)),Nl(e,r),nn=!0;else if(i!==4&&(i===27&&(Nl(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Hl(e,t,n,r),e=e.sibling;e!==null;)Hl(e,t,n,r),e=e.sibling}function Ul(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),Nl(e,r),nn=!0;else if(i!==4&&(i===27&&(Nl(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Ul(e,t,n,r),e=e.sibling;e!==null;)Ul(e,t,n,r),e=e.sibling}function Wl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[Mt]=e,t[Nt]=n}catch(t){pf(e,e.return,t)}}var Gl=!1,Kl=null;function ql(e){(e.tag===30||e.subtreeFlags&33554432)&&(Gl=!0)}var Jl=null;function Yl(){var e=Jl;return Jl=null,e}var Xl=0;function Zl(e,t,n,r,i){return Xl=0,Ql(e.child,t,n,r,i)}function Ql(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Gl=!0,Tp(o,Xl===0?t:t+`_`+Xl,n),Xl++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&i||Ql(e.child,t,n,r,i)&&(a=!0));e=e.sibling}return a}function $l(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||$l(e.child,t)),e=e.sibling}function eu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(eu(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;t=Di(t.default,t.share),t!==`none`&&(Zl(e,n,t,null,!1)||$l(e.child,!1))}e=e.sibling}}function tu(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=Ti(r,n),a=Di(r.default,n.paired?r.share:r.enter);a===`none`?eu(e):Zl(e,i,a,null,!1)?(eu(e),n.paired||t||Nd(e,r.onEnter)):$l(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)tu(e,t),e=e.sibling;else eu(e)}function nu(e){if(Kl!==null&&Kl.size!==0){var t=Kl;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=Di(n.default,n.share);if(a!==`none`&&(Zl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):$l(e.child,!1)),t.delete(r),t.size===0)break}}}nu(e)}e=e.sibling}}}function ru(e){if(e.tag===30){var t=e.memoizedProps,n=Ti(t,e.stateNode),r=Kl===null?void 0:Kl.get(n),i=Di(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Zl(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Kl.delete(n),Nd(e,t.onShare)):$l(e.child,!1)),Kl!==null&&nu(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)ru(e),e=e.sibling;else Kl!==null&&nu(e)}function iu(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Ti(t,e.stateNode);t=Di(t.default,t.update),e.flags&=-5,t!==`none`&&Zl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&iu(e);e=e.sibling}}function z(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,$l(e.child,!1))}z(e)}e=e.sibling}}function au(e){if(e.tag===30)e.stateNode.paired=null,$l(e.child,!1),z(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)au(e),e=e.sibling;else z(e)}function ou(e){for(e=e.child;e!==null;)e.tag===30?$l(e.child,!1):e.subtreeFlags&33554432&&ou(e),e=e.sibling}function su(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Xl<a.length){var l=a[Xl],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,Xl===0?n:n+`_`+Xl,i),s&&e.flags&4||(Jl===null&&(Jl=[]),Jl.push(c,Xl===0?r:r+`_`+Xl,t.memoizedProps)),Xl++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:su(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function cu(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=Ti(n,r),a=Di(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Xl=0,i=su(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&cu(e,t);e=e.sibling}}var lu=!1,uu=!1,du=!1,fu=!1,pu=typeof WeakSet==`function`?WeakSet:Set,mu=null,hu=!1,gu=!1,_u=!1,vu=!1;function yu(e,t,n){if(e=e.containerInfo,sp=gh,e=ti(e),ni(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else a:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,mu=t,t=n?9270:1024;mu!==null;){if(e=mu,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&ru(r[a]);if(e.alternate===null&&e.flags&2)n&&ql(e),bu(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&ru(r),bu(n);continue}if(r!==null&&r.memoizedState!==null){n&&ql(e),bu(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,mu=r):(n&&iu(e),bu(n))}}Kl=null}function bu(e){for(;mu!==null;){var t=mu,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=Dc(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){pf(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=Ti(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=Di(a.default,a.update),a!==`none`&&Zl(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if(r=t.sibling,r!==null){r.return=t.return,mu=r;break}mu=t.return}}function xu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Bu(e,n),r&4&&Dl(5,n);break;case 1:if(Bu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){pf(n,n.return,e)}else{var i=Dc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){pf(n,n.return,e)}}}r&64&&kl(n),r&512&&jl(n,n.return);break;case 3:if(Bu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Mo(e,t)}catch(e){pf(n,n.return,e)}}break;case 27:t===null&&r&4&&Wl(n);case 26:case 5:Bu(e,n),t===null&&r&4&&Rl(n),r&512&&jl(n,n.return);break;case 12:Bu(e,n);break;case 31:Bu(e,n),r&4&&Au(e,n);break;case 13:Bu(e,n),r&4&&ju(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||lu,!r){var a=t!==null&&t.memoizedState!==null||uu;t=lu,i=uu,lu=r,(uu=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Hu(e,n,r)):Bu(e,n),lu=t,uu=i}break;case 30:Bu(e,n),r&512&&jl(n,n.return);break;case 7:r&512&&jl(n,n.return);default:Bu(e,n)}}function Su(e,t){for(e=e.child;e!==null;)Cu(e,t),e=e.sibling}function Cu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){pf(e,e.return,t)}wu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,nn=!0}catch(t){pf(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){pf(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&Su(e,t);break;default:Su(e,t)}}function wu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){a:{var n=e,r=t;switch(n.tag){case 4:Cu(n,r);break a;case 22:n.memoizedState===null&&wu(n,r);break a;default:wu(n,r)}}e=e.sibling}}function Tu(e){var t=e.alternate;t!==null&&(e.alternate=null,Tu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Vt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Eu=null,Du=!1;function Ou(e,t,n){for(n=n.child;n!==null;)ku(e,t,n),n=n.sibling}function ku(e,t,n){if(ot&&typeof ot.onCommitFiberUnmount==`function`)try{ot.onCommitFiberUnmount(at,n)}catch{}switch(n.tag){case 26:uu||Ml(n,t),Ou(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!uu&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:uu||Ml(n,t),Fl(n);var r=Eu,i=Du;Sp(n.type)&&(Eu=n.stateNode,Du=!1),Ou(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),Eu=r,Du=i;break;case 5:uu||Ml(n,t),Fl(n);case 6:if(n.tag===6&&Fl(n),r=Eu,i=Du,Eu=null,Ou(e,t,n),Eu=r,Du=i,Eu!==null){if(Du)try{(Eu.nodeType===9?Eu.body:Eu.nodeName===`HTML`?Eu.ownerDocument.body:Eu).removeChild(n.stateNode),nn=!0}catch(e){pf(n,t,e)}else try{Eu.removeChild(n.stateNode),nn=!0}catch(e){pf(n,t,e)}}break;case 18:Eu!==null&&(Du?(e=Eu,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(Eu,n.stateNode));break;case 4:r=Eu,i=Du,Eu=n.stateNode.containerInfo,Du=!0,Ou(e,t,n),Eu=r,Du=i;break;case 0:case 11:case 14:case 15:Ol(2,n,t),uu||Ol(4,n,t),Ou(e,t,n);break;case 1:uu||(Ml(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Al(n,t,r)),Ou(e,t,n);break;case 21:Ou(e,t,n);break;case 22:uu=(r=uu)||n.memoizedState!==null,Ou(e,t,n),uu=r;break;case 30:Ml(n,t),Ou(e,t,n);break;case 7:uu||Ml(n,t),Ou(e,t,n);break;default:Ou(e,t,n)}}function Au(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){pf(t,t.return,e)}}}function ju(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){pf(t,t.return,e)}}function Mu(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new pu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new pu),t;default:throw Error(i(435,e.tag))}}function Nu(e,t){var n=Mu(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Pu(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;a:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){Eu=l.stateNode,Du=!1;break a}break;case 5:Eu=l.stateNode,Du=!1;break a;case 3:case 4:Eu=l.stateNode.containerInfo,Du=!0;break a}l=l.return}if(Eu===null)throw Error(i(160));ku(s,c,o),Eu=null,Du=!1,s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Iu(t,e,n),t=t.sibling}var Fu=null;function Iu(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}Pu(t,e,n),Lu(e),a&4&&(Ol(3,e,e.return),Dl(3,e),Ol(5,e,e.return));break;case 1:Pu(t,e,n),Lu(e),a&512&&(uu||r===null||Ml(r,r.return)),a&64&&lu&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=Fu,Pu(t,e,n),Lu(e),a&512&&(uu||r===null||Ml(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(lu)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{a:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;b:switch(t){case`title`:r=a.getElementsByTagName(`title`)[0],(!r||r[zt]||r[Mt]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),np(r,t,n),r[Mt]=e,Kt(r),t=r;break a;case`link`:if(o=Gm(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break b}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=Gm(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break b}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[Mt]=e,Kt(r),t=r}e.stateNode=t}}else lu||Km(o,e.type,e.stateNode)}else e.stateNode=Bm(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&zl(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode,t===null||uu||t.parentNode.removeChild(t)):a.count--,n===null?lu||Km(o,e.type,e.stateNode):Bm(o,n,e.memoizedProps))}break;case 27:Pu(t,e,n),Lu(e),a&512&&(uu||r===null||Ml(r,r.return)),r!==null&&a&4&&zl(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=du,du=!1,Pu(t,e,n),du=o,Lu(e),a&512&&(uu||r===null||Ml(r,r.return)),e.flags&32){t=e.stateNode;try{xn(t,``),nn=!0}catch(t){pf(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,zl(e,t,r===null?t:r.memoizedProps)),a&1024&&(fu=!0);break;case 6:if(Pu(t,e,n),Lu(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,nn=!0}catch(t){pf(e,e.return,t)}}break;case 3:if(nn=!1,Wm=null,o=Fu,Fu=bm(t.containerInfo),Pu(t,e,n),Fu=o,Lu(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){pf(e,e.return,t)}fu&&(fu=!1,Ru(e)),nn=!1;break;case 4:a=du,du=lu,r=rn(),o=Fu,Fu=bm(e.stateNode.containerInfo),Pu(t,e,n),Lu(e),Fu=o,nn&&gu&&(_u=!0),nn=r,du=a;break;case 12:Pu(t,e,n),Lu(e);break;case 31:Pu(t,e,n),Lu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Nu(e,t)));break;case 13:Pu(t,e,n),Lu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(md=Xe()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Nu(e,t)));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=lu,l=uu,u=du;lu=c||o,du=u||o,uu=l||s,Pu(t,e,n),uu=l,du=u,lu=c,Lu(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||lu||uu||(t=s||uu,n=lu,r=uu,lu=o||lu,uu=t,Vu(e,2),lu=n,uu=r),!o&&du||Su(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Nu(e,n))));break;case 19:Pu(t,e,n),Lu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Nu(e,t)));break;case 30:a&512&&(uu||r===null||Ml(r,r.return)),a=rn(),o=gu,s=(n&335544064)===n,c=e.memoizedProps,gu=s&&Di(c.default,c.update)!==`none`,Pu(t,e,n),Lu(e),s&&r!==null&&nn&&(e.flags|=4),gu=o,nn=a;break;case 21:break;case 7:a&512&&(uu||r===null||Ml(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Pu(t,e,n),Lu(e)}}function Lu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Bl(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(Ll(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(Il(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;Ul(e,Vl(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(xn(l,``),n.flags&=-33),Ul(e,Vl(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;Hl(e,Vl(e),u,s);break;default:throw Error(i(161))}}catch(t){pf(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Ru(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Ru(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function zu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)B(t,e),t=t.sibling;else cu(t,!1)}function B(e,t){var n=e.alternate;if(n===null)tu(e,!1);else switch(e.tag){case 3:if(vu=hu=!1,Yl(),zu(t,e),!hu&&!_u){if(e=Jl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),vu=!0}Jl=null;break;case 5:zu(t,e);break;case 4:r=hu,hu=!1,zu(t,e),hu&&(_u=!0),hu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?zu(t,e):tu(e,!1));break;case 30:r=hu,i=Yl(),hu=!1,zu(t,e),hu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=Ti(a,o),o=Ti(n.memoizedProps,o);var s=Di(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Xl=0,t=su(e,n,t,o,s,a,!0),Xl!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Jl=i):i!==null&&(i.push.apply(i,Jl),Jl=i),hu=e.flags&32?!0:r;break;default:zu(t,e)}}function Bu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)xu(e,t.alternate,t),t=t.sibling}function Vu(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:Ol(4,n,n.return),Vu(n,r);break;case 1:Ml(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&Al(n,n.return,i),Vu(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:Ml(n,n.return),n.tag!==5&&n.tag!==27||Fl(n),Vu(n,r);break;case 6:Fl(n);break;case 26:Ml(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||uu||i.parentNode.removeChild(i),Vu(n,r);break;case 22:n.memoizedState===null&&Vu(n,r);break;case 30:Ml(n,n.return),Vu(n,r);break;case 7:Ml(n,n.return);default:Vu(n,r)}e=e.sibling}}function Hu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Hu(i,a,n),Dl(4,a);break;case 1:if(Hu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){pf(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)jo(l[i],c)}catch(e){pf(r,r.return,e)}}s&&o&64&&kl(a),jl(a,a.return);break;case 27:n&2&&Wl(a);case 5:a.tag!==5&&a.tag!==27||Pl(a),Hu(i,a,n),s&&r===null&&o&4&&Rl(a),jl(a,a.return);break;case 6:Pl(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||lu||Km(bm(c.ownerDocument),a.type,c),Hu(i,a,n),s&&r===null&&o&4&&Rl(a),jl(a,a.return);break;case 12:Hu(i,a,n);break;case 31:Hu(i,a,n),s&&o&4&&Au(i,a);break;case 13:Hu(i,a,n),s&&o&4&&ju(i,a);break;case 22:a.memoizedState===null&&Hu(i,a,n),jl(a,a.return);break;case 30:Hu(i,a,n),jl(a,a.return);break;case 7:jl(a,a.return);default:Hu(i,a,n)}t=t.sibling}}function V(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Ba(n))}function Uu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ba(e))}function Wu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Gu(e,t,n,r),t=t.sibling;else i&&ou(t)}function Gu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&au(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Wu(e,t,n,r),a&2048&&Dl(9,t);break;case 1:Wu(e,t,n,r);break;case 3:Wu(e,t,n,r),i&&vu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Ba(a)));break;case 12:if(a&2048){Wu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){pf(t,t.return,e)}}else Wu(e,t,n,r);break;case 31:Wu(e,t,n,r);break;case 13:Wu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&au(t),o._visibility&2?Wu(e,t,n,r):(o._visibility|=2,Ku(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&au(s),o._visibility&2?Wu(e,t,n,r):H(e,t)),a&2048&&V(s,t);break;case 24:Wu(e,t,n,r),a&2048&&Uu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&($l(a.child,!0),$l(t.child,!0))),Wu(e,t,n,r);break;default:Wu(e,t,n,r)}}function Ku(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Ku(a,o,s,c,i),Dl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Ku(a,o,s,c,i)):u._visibility&2?Ku(a,o,s,c,i):H(a,o),i&&l&2048&&V(o.alternate,o);break;case 24:Ku(a,o,s,c,i),i&&l&2048&&Uu(o.alternate,o);break;default:Ku(a,o,s,c,i)}t=t.sibling}}function H(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:H(n,r),i&2048&&V(r.alternate,r);break;case 24:H(n,r),i&2048&&Uu(r.alternate,r);break;default:H(n,r)}t=t.sibling}}var qu=8192;function Ju(e,t,n){if(e.subtreeFlags&qu)for(e=e.child;e!==null;)U(e,t,n),e=e.sibling}function U(e,t,n){switch(e.tag){case 26:Ju(e,t,n),e.flags&qu&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,Fu,e.memoizedState,e.memoizedProps));break;case 5:Ju(e,t,n),e.flags&qu&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=Fu;Fu=bm(e.stateNode.containerInfo),Ju(e,t,n),Fu=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=qu,qu=16777216,Ju(e,t,n),qu=r):Ju(e,t,n));break;case 30:if((e.flags&qu)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Kl===null&&(Kl=new Map),Kl.set(r,i)}Ju(e,t,n);break;default:Ju(e,t,n)}}function Yu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Xu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];mu=r,$u(r,e)}Yu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Zu(e),e=e.sibling}function Zu(e){switch(e.tag){case 0:case 11:case 15:Xu(e),e.flags&2048&&Ol(9,e,e.return);break;case 3:Xu(e);break;case 12:Xu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Qu(e)):Xu(e);break;default:Xu(e)}}function Qu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];mu=r,$u(r,e)}Yu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Ol(8,t,t.return),Qu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Qu(t));break;default:Qu(t)}e=e.sibling}}function $u(e,t){for(;mu!==null;){var n=mu;switch(n.tag){case 0:case 11:case 15:Ol(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Ba(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,mu=r;else a:for(n=e;mu!==null;){r=mu;var i=r.sibling,a=r.return;if(Tu(r),r===n){mu=null;break a}if(i!==null){i.return=a,mu=i;break a}mu=a}}}var W={getCacheForType:function(e){var t=Ma(Ra),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Ma(Ra).controller.signal}},ed=typeof WeakMap==`function`?WeakMap:Map,td=0,nd=null,G=null,K=0,q=0,rd=null,id=!1,J=!1,Y=!1,ad=0,od=0,X=0,sd=0,cd=0,ld=0,ud=0,dd=null,fd=null,pd=!1,md=0,hd=0,gd=1/0,_d=null,vd=null,yd=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return td&2&&K!==0?K&-K:O.T===null?kt():Nf()}function Md(){if(ld===0){if(!(K&536870912)||M){var e=pt;pt<<=1,!(pt&3932160)&&(pt=262144),ld=e}else ld=536870912}return e=Ro.current,e!==null&&(e.flags|=32),ld}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(Ti(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===nd&&(q===2||q===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,K,ld,!1)),St(e,n),(!(td&2)||e!==nd)&&(e===nd&&(!(td&2)&&(sd|=n),od===4&&Rd(e,K,ld,!1)),Ef(e))}function Fd(e,t,n){if(td&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||_t(e,t),a=r?Yd(e,t):qd(e,t,!0),o=r;do{if(a===0){J&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,o&&!Ld(n)){a=qd(e,t,!1),o=!1;continue}if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=dd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,s).flags|=256),s=qd(c,s,!1),s!==2&&s!==6){if(Y&&!l){c.errorRecoveryDisabledLanes|=o,sd|=o,a=4;break a}o=fd,fd=a,o!==null&&(fd===null?fd=o:fd.push.apply(fd,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Vd(e,0),Rd(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ld,!id);break a;case 2:fd=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=md+300-Xe(),10<a)){if(Rd(r,t,ld,!id),gt(r,0,!0)!==0)break a;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,fd,_d,pd,t,ld,sd,ud,id,o,`Throttled`,-0,0),a);break a}Id(r,n,fd,_d,pd,t,ld,sd,ud,id,o,null,-0,0)}break}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;if(d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:kn},Kl=null,U(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?md-Xe():(a&4194048)===a?hd-Xe():0,m=eh(d,m),m!==null)){Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l);return}nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Yr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=vt(e,t),t&=~cd,t&=~sd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-ct(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&wt(e,n,t)}function zd(){return td&6?!0:(Q(0,!1),!1)}function Bd(){if(G!==null){if(q===0)var e=G.return;else e=G,wa=Ca=null,us(e),po=null,mo=0,e=G;for(;e!==null;)El(e.alternate,e),e=e.return;G=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),nd=e,G=n=Hi(e.current,null),K=t,q=0,rd=null,id=!1,J=_t(e,t),Y=!1,ud=ld=cd=sd=X=od=0,fd=dd=null,pd=!1,ad=vt(e,t),Mi(),n}function Hd(e,t){I=null,O.H=yc,t===no||t===io?(t=uo(),q=3):t===ro?(t=uo(),q=4):q=t===Lc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,rd=t,G===null&&(od=1,jc(e,Xi(t,e.current)))}function Ud(){var e=Ro.current;return e===null?!0:(K&4194048)===K?zo===null:(K&62914560)===K||K&536870912?e===zo:!1}function Wd(){var e=O.H;return O.H=yc,e===null?yc:e}function Gd(){var e=O.A;return O.A=W,e}function Kd(){od=4,id||(K&4194048)!==K&&Ro.current!==null||(J=!0),!(X&134217727)&&!(sd&134217727)||nd===null||Rd(nd,K,ld,!1)}function qd(e,t,n){var r=td;td|=2;var i=Wd(),a=Gd();(nd!==e||K!==t)&&(_d=null,Vd(e,t)),t=!1;var o=od;a:do try{if(q!==0&&G!==null){var s=G,c=rd;switch(q){case 8:Bd(),o=6;break a;case 3:case 2:case 9:case 6:Ro.current===null&&(t=!0);var l=q;if(q=0,rd=null,$d(e,s,c,l),n&&J){o=0;break a}break;default:l=q,q=0,rd=null,$d(e,s,c,l)}}Jd(),o=od;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,wa=Ca=null,td=r,O.H=i,O.A=a,G===null&&(nd=null,K=0,Mi()),o}function Jd(){for(;G!==null;)Zd(G)}function Yd(e,t){var n=td;td|=2;var r=Wd(),a=Gd();nd!==e||K!==t?(_d=null,gd=Xe()+500,Vd(e,t)):J=_t(e,t);a:do try{if(q!==0&&G!==null){t=G;var o=rd;b:switch(q){case 1:q=0,rd=null,$d(e,t,o,1);break;case 2:case 9:if(oo(o)){q=0,rd=null,Qd(t);break}t=function(){q!==2&&q!==9||nd!==e||(q=7),Ef(e)},o.then(t,t);break a;case 3:q=7;break a;case 4:q=5;break a;case 7:oo(o)?(q=0,rd=null,Qd(t)):(q=0,rd=null,$d(e,t,o,7));break;case 5:var s=null;switch(G.tag){case 26:s=G.memoizedState;case 5:case 27:var c=G;if(s?Ym(s):c.stateNode.complete){q=0,rd=null;var l=c.sibling;if(l!==null)G=l;else{var u=c.return;u===null?G=null:(G=u,ef(u))}break b}}q=0,rd=null,$d(e,t,o,5);break;case 6:q=0,rd=null,$d(e,t,o,6);break;case 8:Bd(),od=6;break a;default:throw Error(i(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return wa=Ca=null,O.H=r,O.A=a,td=n,G===null?(nd=null,K=0,Mi(),od):0}function Xd(){for(;G!==null&&!Je();)Zd(G)}function Zd(e){var t=_l(e.alternate,e,ad);e.memoizedProps=e.pendingProps,t===null?ef(e):G=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Zc(n,t,t.pendingProps,t.type,void 0,K);break;case 11:t=Zc(n,t,t.pendingProps,t.type.render,t.ref,K);break;case 5:us(t);var r=t;r===da&&(M?(va(r),r.tag===5&&r.stateNode!=null&&(fa=r.stateNode)):(va(r),M=!0));default:El(n,t),t=G=Ui(t,ad),t=_l(n,t,ad)}e.memoizedProps=e.pendingProps,t===null?ef(e):G=t}function $d(e,t,n,r){wa=Ca=null,us(t),po=null,mo=0;var i=t.return;try{if(Ic(e,i,t,n,K)){od=1,jc(e,Xi(n,e.current)),G=null;return}}catch(t){if(i!==null)throw G=i,t;od=1,jc(e,Xi(n,e.current)),G=null;return}t.flags&32768?(M||r===1?e=!0:J||K&536870912?e=!1:(id=e=!0,(r===2||r===9||r===3||r===6)&&(r=Ro.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,id);return}e=t.return;var n=wl(t.alternate,t,ad);if(n!==null){G=n;return}if(t=t.sibling,t!==null){G=t;return}G=t=e}while(t!==null);od===0&&(od=5)}function tf(e,t){do{var n=Tl(e.alternate,e);if(n!==null){n.flags&=32767,G=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){G=e;return}G=e=n}while(e!==null);od=6,G=null}function nf(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do uf();while(yd!==0);if(td&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===nd&&(G=nd=null,K=0),xd=t,bd=e,Sd=n,wd=a,Td=r,rf(e,t,n,s,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=ji,Ct(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=Ua(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(et,function(){return df(),null})):(e.callbackNode=null,e.callbackPriority=0),Gl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=O.T,O.T=null,i=Ce.p,Ce.p=2,a=td,td|=4;try{yu(e,t,n)}finally{td=a,Ce.p=i,O.T=r}}yd=1,Gl?Ed=Mp(o,e.containerInfo,Od,sf,Z,of,cf,df,af,null,null):(sf(),Z(),cf())}function af(e){if(yd!==0){var t=bd.onRecoverableError;t(e,{componentStack:null})}}function of(){yd===3&&(yd=0,B(xd,bd),yd=4)}function sf(){if(yd===1){yd=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=O.T,O.T=null;var i=Ce.p;Ce.p=2;var a=td;td|=4;try{gu=_u=!1,Iu(t,e,n),n=cp;var o=ti(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&ei(s.ownerDocument.documentElement,s)){if(c!==null&&ni(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=$r(s,h),v=$r(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{td=a,Ce.p=i,O.T=r}}e.current=t,yd=2}}function Z(){if(yd===2){yd=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=O.T,O.T=null;var r=Ce.p;Ce.p=2;var i=td;td|=4;try{xu(e,t.alternate,t)}finally{td=i,Ce.p=r,O.T=n}}yd=3}}function cf(){if(yd===4||yd===3){yd=0;var e=Ed;Ed=null,Ye();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?yd=5:(yd=0,xd=bd=null,lf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(vd=null),Ot(r),n=n.stateNode,ot&&typeof ot.onCommitFiberRoot==`function`)try{ot.onCommitFiberRoot(at,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=O.T,a=Ce.p,Ce.p=2,O.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{O.T=n,Ce.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&uf(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Q(0,!1)}}function lf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Ba(t)))}function uf(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),Z(),cf(),df()}function df(){if(yd!==5)return!1;var e=bd,t=Cd;Cd=0;var n=Ot(Sd),r=O.T,a=Ce.p;try{Ce.p=32>n?32:n,O.T=null,n=wd,wd=null;var o=bd,s=Sd;if(yd=0,xd=bd=null,Sd=0,td&6)throw Error(i(331));var c=td;if(td|=4,Zu(o.current),Gu(o,o.current,s,n),td=c,Q(0,!1),ot&&typeof ot.onPostCommitFiberRoot==`function`)try{ot.onPostCommitFiberRoot(at,o)}catch{}return!0}finally{Ce.p=a,O.T=r,lf(e,t)}}function ff(e,t,n){t=Xi(n,t),t=Nc(e.stateNode,t,2),e=To(e,t,2),e!==null&&(St(e,2),Ef(e))}function pf(e,t,n){if(e.tag===3)ff(e,e,n);else for(;t!==null;){if(t.tag===3){ff(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(vd===null||!vd.has(r))){e=Xi(n,e),n=Pc(2),r=To(t,n,2),r!==null&&(Fc(n,r,t,e),St(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new ed;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(Y=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,nd===e&&(K&n)===n&&(od===4||od===3&&(K&62914560)===K&&300>Xe()-md?td&2?cd|=n:Vd(e,0):cd|=n,ud===K&&(ud=0)),Ef(e)}function gf(e,t){t===0&&(t=bt()),e=Fi(e,t),e!==null&&(St(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return Ke(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Mf())}function Q(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-ct(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,jf(r,a))}else a=K,a=gt(r,r===nd?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||_t(r,a)||(n=!0,jf(r,a))}r=r.next}while(n);wf=!1}}function Df(){Of()}function Of(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=Xe(),n=null,r=bf;r!==null;){var i=r.next,a=kf(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}yd!==0&&yd!==5||Q(e,!1),Tf!==0&&(Tf=0)}function kf(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-ct(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=yt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=nd,n=K,n=gt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(q===2||q===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&qe(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||_t(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&qe(r),Ot(n)){case 2:case 8:n=$e;break;case 32:n=et;break;case 268435456:n=nt;break;default:n=et}return r=Af.bind(null,e),n=Ke(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&qe(r),e.callbackPriority=2,e.callbackNode=null,2}function Af(e,t){if(yd!==0&&yd!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(uf()&&e.callbackNode!==n)return null;var r=K;return r=gt(e,e===nd?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),kf(e,Xe()),e.callbackNode!=null&&e.callbackNode===n?Af.bind(null,e):null)}function jf(e,t){if(uf())return null;Fd(e,t,!0)}function Mf(){bp(function(){td&6?Ke(Qe,Df):Of()})}function Nf(){if(Tf===0){var e=Ka;e===0&&(e=ft,ft<<=1,!(ft&261888)&&(ft=256)),Tf=e}return Tf}function Pf(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:On(e)}function Ff(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Pf((i[Nt]||null).action),o=r.submitter;o&&(t=(t=o[Nt]||null)?Pf(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Yn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);oc(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),oc(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var If=0;If<Si.length;If++){var Lf=Si[If];Ci(Lf.toLowerCase(),`on`+(Lf[0].toUpperCase()+Lf.slice(1)))}Ci(mi,`onAnimationEnd`),Ci(hi,`onAnimationIteration`),Ci(gi,`onAnimationStart`),Ci(`dblclick`,`onDoubleClick`),Ci(`focusin`,`onFocus`),Ci(`focusout`,`onBlur`),Ci(_i,`onTransitionRun`),Ci(vi,`onTransitionStart`),Ci(yi,`onTransitionCancel`),Ci(bi,`onTransitionEnd`),Zt(`onMouseEnter`,[`mouseout`,`mouseover`]),Zt(`onMouseLeave`,[`mouseout`,`mouseover`]),Zt(`onPointerEnter`,[`pointerout`,`pointerover`]),Zt(`onPointerLeave`,[`pointerout`,`pointerover`]),Xt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Xt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Xt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Xt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Xt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Xt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var Rf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),zf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(Rf));function Bf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){Oi(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){Oi(e)}i.currentTarget=null,a=c}}}}function $(e,t){var n=t[Ft];n===void 0&&(n=t[Ft]=new Set);var r=e+`__bubble`;n.has(r)||(Wf(t,e,2,!1),n.add(r))}function Vf(e,t,n){var r=0;t&&(r|=4),Wf(n,e,r,t)}var Hf=`_reactListening`+Math.random().toString(36).slice(2);function Uf(e){if(!e[Hf]){e[Hf]=!0,Jt.forEach(function(t){t!==`selectionchange`&&(zf.has(t)||Vf(t,!1,e),Vf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Hf]||(t[Hf]=!0,Vf(`selectionchange`,!1,t))}}function Wf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!zn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Gf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Ht(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue a}c=c.parentNode}}r=r.return}In(function(){var r=a,i=jn(n),s=[];a:{var c=xi.get(e);if(c!==void 0){var l=Yn,u=e;switch(e){case`keypress`:if(Gn(n)===0)break a;case`keydown`:case`keyup`:l=pr;break;case`focusin`:u=`focus`,l=ir;break;case`focusout`:u=`blur`,l=ir;break;case`beforeblur`:case`afterblur`:l=ir;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=nr;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=rr;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=gr;break;case mi:case hi:case gi:l=ar;break;case bi:l=_r;break;case`scroll`:case`scrollend`:l=Zn;break;case`wheel`:l=vr;break;case`copy`:case`cut`:case`paste`:l=or;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=mr;break;case`submit`:l=hr;break;case`toggle`:case`beforetoggle`:l=yr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=Ln(m,p),g!=null&&d.push(Kf(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==An&&(u=n.relatedTarget||n.fromElement)&&(Ht(u)||u[Pt]))break a;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?Ht(l):null,l!==null&&(f=o(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=nr,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=mr,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:Wt(c),h=l==null?u:Wt(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,Ht(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?ee(c,l,Jf):null,c!==null&&Yf(s,u,c,d,!1),l!==null&&f!==null&&Yf(s,f,l,d,!0)))}a:{if(c=r?Wt(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var _=Lr;else if(j(c)){if(Rr)_=qr;else{_=Gr;var v=Wr}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&Tn(r.elementType)&&(_=Lr):_=Kr;if(_&&=_(e,r)){Mr(s,_,n,i);break a}v&&v(e,c,r)}switch(v=r?Wt(r):window,e){case`focusin`:(j(v)||v.contentEditable===`true`)&&(ii=v,ai=r,oi=null);break;case`focusout`:oi=ai=ii=null;break;case`mousedown`:si=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:si=!1,ci(s,n,i);break;case`selectionchange`:if(ri)break;case`keydown`:case`keyup`:ci(s,n,i)}var y;if(xr)b:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break b;case`compositionend`:b=`onCompositionEnd`;break b;case`compositionupdate`:b=`onCompositionUpdate`;break b}b=void 0}else A?Dr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(wr&&n.locale!==`ko`&&(A||b!==`onCompositionStart`?b===`onCompositionEnd`&&A&&(y=Wn()):(Vn=i,Hn=`value`in Vn?Vn.value:Vn.textContent,A=!0)),v=qf(r,b),0<v.length&&(b=new sr(b,e,null,n,i),s.push({event:b,listeners:v}),y?b.data=y:(y=Or(n),y!==null&&(b.data=y)))),(y=Cr?kr(e,n):Ar(e,n))&&(b=qf(r,`onBeforeInput`),0<b.length&&(v=new sr(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),Ff(s,e,r,n,i)}Bf(s,t)})}function Kf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function qf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=Ln(e,n),i!=null&&r.unshift(Kf(e,i,a)),i=Ln(e,t),i!=null&&r.push(Kf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Jf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Yf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Ln(n,a),l!=null&&o.unshift(Kf(n,l,c))):i||(l=Ln(n,a),l!=null&&o.push(Kf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Xf=/\r\n?/g,Zf=/\u0000|\uFFFD/g;function Qf(e){return(typeof e==`string`?e:``+e).replace(Xf,`
`).replace(Zf,``)}function $f(e,t){return t=Qf(t),Qf(e)===t}function ep(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||xn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&xn(e,``+r);else return;break;case`className`:on(e,`class`,r);break;case`tabIndex`:on(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:on(e,n,r);break;case`style`:wn(e,r,o);return;case`data`:if(t!==`object`){on(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)){e.removeAttribute(n);break}if(r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=On(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&ep(e,t,`name`,a.name,a,null),ep(e,t,`formEncType`,a.formEncType,a,null),ep(e,t,`formMethod`,a.formMethod,a,null),ep(e,t,`formTarget`,a.formTarget,a,null)):(ep(e,t,`encType`,a.encType,a,null),ep(e,t,`method`,a.method,a,null),ep(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=On(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=kn);return;case`onScroll`:r!=null&&$(`scroll`,e);return;case`onScrollEnd`:r!=null&&$(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=On(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:$(`beforetoggle`,e),$(`toggle`,e),an(e,`popover`,r);break;case`xlinkActuate`:sn(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:sn(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:sn(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:sn(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:sn(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:sn(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:sn(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:sn(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:sn(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:an(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=En.get(n)||n,an(e,n,r);else return}nn=!0}function tp(e,t,n,r,a,o){switch(n){case`style`:wn(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)xn(e,r);else if(typeof r==`number`||typeof r==`bigint`)xn(e,``+r);else return;break;case`onScroll`:r!=null&&$(`scroll`,e);return;case`onScrollEnd`:r!=null&&$(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=kn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:return;case`innerText`:case`textContent`:return;default:if(!Yt.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[Nt]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break a}nn=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):an(e,n,r)}return}nn=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:$(`error`,e),$(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:ep(e,t,o,s,n,null)}}a&&ep(e,t,`srcSet`,n.srcSet,n,null),r&&ep(e,t,`src`,n.src,n,null);return;case`input`:$(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:ep(e,t,r,d,n,null)}}gn(e,o,c,l,u,s,a,!1);return;case`select`:for(a in $(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:ep(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&vn(e,!!r,n,!0):vn(e,!!r,t,!1);return;case`textarea`:for(s in $(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:ep(e,t,s,c,n,null)}bn(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:ep(e,t,l,r,n,null)}return;case`dialog`:$(`beforetoggle`,e),$(`toggle`,e),$(`cancel`,e),$(`close`,e);break;case`iframe`:case`object`:$(`load`,e);break;case`video`:case`audio`:for(r=0;r<Rf.length;r++)$(Rf[r],e);break;case`image`:$(`error`,e),$(`load`,e);break;case`details`:$(`toggle`,e);break;case`embed`:case`source`:case`link`:$(`error`,e),$(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:ep(e,t,u,r,n,null)}return;default:if(Tn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&ep(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||ep(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(nn=!0),o=m;break;case`name`:m!==f&&(nn=!0),a=m;break;case`checked`:m!==f&&(nn=!0),u=m;break;case`defaultChecked`:m!==f&&(nn=!0),d=m;break;case`value`:m!==f&&(nn=!0),s=m;break;case`defaultValue`:m!==f&&(nn=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&ep(e,t,p,m,r,f)}}hn(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||ep(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(nn=!0),p=o;break;case`defaultValue`:o!==l&&(nn=!0),c=o;break;case`multiple`:o!==l&&(nn=!0),s=o;default:o!==l&&ep(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?vn(e,!!n,n?[]:``,!1):vn(e,!!n,t,!0)):vn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:ep(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(nn=!0),p=a;break;case`defaultValue`:a!==o&&(nn=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&ep(e,t,s,a,r,o)}yn(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:ep(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:p!==m&&(nn=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:ep(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&ep(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:ep(e,t,u,p,r,m)}return;default:if(Tn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&ep(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||ep(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[Mt]=r,n[Nt]=t,np(n,e,t),Kt(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[zt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:E({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag!==6&&(e=b(e),t.observe(e),!1)}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag!==6&&(e=b(e),t.unobserve(e),!1)}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){a:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break a}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Ht(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)a:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break a}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;a:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break a}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=ee(n,a,T),t===null?t=!1:(h(t,!0,C,a,n),a=x,x=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=ee(r,a,T),t===null?t=!1:(h(t,!0,w,a,r),a=x,S=x=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=b(a),Zp(a,n)):b(a).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Vt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[zt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&ep(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===kn&&(e.onclick=null),Vt(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Vt(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=Ce.d;Ce.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=Ut(e);t!==null&&t.tag===5&&t.type===`form`?cc(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=mn(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),Kt(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+mn(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+mn(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+mn(n.imageSizes)+`"]`)):i+=`[href="`+mn(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=E({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[Bt]=!0,o.onload=o.onerror=function(){qt(o)}),Kt(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+mn(r)+`"][href="`+mn(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=E({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),Kt(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Gt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=E({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);Kt(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Gt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=E({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Kt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Gt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=E({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Kt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var a=(a=Me.current)?bm(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Gt(a).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var o=Gt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(Fm(e)))?o._p||(s.instance=o,s.state.loading=5):(o=vm.get(e),o||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,o)),Lm(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Gt(a).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Pm(e){return`href="`+mn(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return E({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[Bt]){r.loading=1;return}}else t=e.createElement(`link`),t[Bt]=!0,t.onload=t.onerror=qt.bind(null,t),np(t,`link`,n),Kt(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+mn(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+mn(n.href)+`"]`);if(r)return t.instance=r,Kt(r),r;var a=E({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Kt(r),np(r,`style`,a),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Pm(n.href);var o=e.querySelector(Fm(a));if(o)return t.state.loading|=4,t.instance=o,Kt(o),o;r=Im(n),(a=vm.get(a))&&Hm(r,a),o=(e.ownerDocument||e).createElement(`link`),Kt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),np(o,`link`,r),t.state.loading|=4,Vm(o,n.precedence,e),t.instance=o;case`script`:return o=Rm(n.src),(a=e.querySelector(zm(o)))?(t.instance=a,Kt(a),a):(r=n,(a=vm.get(o))&&(r=E({},n),Um(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),Kt(a),np(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[zt]||a[Mt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Kt(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),Kt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:se,Provider:null,Consumer:null,_currentValue:we,_currentValue2:we,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=xt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xt(0),this.hiddenUpdates=xt(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Bi(3,null,null,t),e.current=a,a.stateNode=e,t=za(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},So(a),e}function uh(e){return e?(e=Ri,e):Ri}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=wo(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=To(e,r,t),n!==null&&(Pd(n,e,t),Eo(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=Fi(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=Dt(t);var n=Fi(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=O.T;O.T=null;var a=Ce.p;try{Ce.p=2,yh(e,t,n,r)}finally{Ce.p=a,O.T=i}}function vh(e,t,n,r){var i=O.T;O.T=null;var a=Ce.p;try{Ce.p=8,yh(e,t,n,r)}finally{Ce.p=a,O.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Gf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Ut(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=ht(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-ct(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(td&6)&&(gd=Xe()+500,Q(0,!1))}}break;case 31:case 13:s=Fi(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Gf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Gf(e,t,r,null,n)}}function bh(e){return e=jn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Ht(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Ze()){case Qe:return 2;case $e:return 8;case et:case tt:return 32;case nt:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Ut(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Ht(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,At(e.priority,function(){hh(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,At(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);An=r,n.target.dispatchEvent(r),An=null}else return t=Ut(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Ut(n);a!==null&&(e.splice(t,3),t-=3,oc(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Nt]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Nt]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;dh(n,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[Pt]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=kt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=n.version;if(Kh!==`19.3.0`)throw Error(i(527,Kh,`19.3.0`));Ce.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode,e};var qh={bundleType:0,version:`19.3.0`,rendererPackageName:`react-dom`,currentDispatcherRef:O,reconcilerVersion:`19.3.0`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{at=Jh.inject(qh),ot=Jh}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Oc,s=kc,c=Ac;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,o,s,c,Uh),e[Pt]=t.current,Uf(e),new Wh(t)}})),g=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=o(((e,t)=>{(function(){var n,r=`Expected a function`,i=`__lodash_hash_undefined__`,a=`__lodash_placeholder__`,o=1,s=2,c=8,l=16,u=32,d=64,f=128,p=256,m=512,h=1/0,g=9007199254740991,_=17976931348623157e292,v=NaN,y=4294967295,b=y-1,x=y>>>1,S=[[`ary`,f],[`bind`,o],[`bindKey`,s],[`curry`,c],[`curryRight`,l],[`flip`,m],[`partial`,u],[`partialRight`,d],[`rearg`,p]],C=`[object Arguments]`,w=`[object Array]`,T=`[object AsyncFunction]`,ee=`[object Boolean]`,E=`[object Date]`,te=`[object DOMException]`,D=`[object Error]`,ne=`[object Function]`,re=`[object GeneratorFunction]`,ie=`[object Map]`,ae=`[object Number]`,oe=`[object Null]`,se=`[object Object]`,ce=`[object Promise]`,le=`[object Proxy]`,ue=`[object RegExp]`,de=`[object Set]`,fe=`[object String]`,pe=`[object Symbol]`,me=`[object Undefined]`,he=`[object WeakMap]`,ge=`[object WeakSet]`,_e=`[object ArrayBuffer]`,ve=`[object DataView]`,ye=`[object Float32Array]`,be=`[object Float64Array]`,xe=`[object Int8Array]`,Se=`[object Int16Array]`,O=`[object Int32Array]`,Ce=`[object Uint8Array]`,we=`[object Uint8ClampedArray]`,Te=`[object Uint16Array]`,Ee=`[object Uint32Array]`,De=/\b__p \+= '';/g,Oe=/\b(__p \+=) '' \+/g,ke=/(__e\(.*?\)|\b__t\)) \+\n'';/g,Ae=/&(?:amp|lt|gt|quot|#39);/g,je=/[&<>"']/g,Me=RegExp(Ae.source),Ne=RegExp(je.source),Pe=/<%-([\s\S]+?)%>/g,Fe=/<%([\s\S]+?)%>/g,Ie=/<%=([\s\S]+?)%>/g,Le=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,Re=/^\w*$/,ze=/[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,Be=/[\\^$.*+?()[\]{}|]/g,Ve=RegExp(Be.source),He=/^\s+/,Ue=/\s/,We=/\{(?:\n\/\* \[wrapped with .+\] \*\/)?\n?/,Ge=/\{\n\/\* \[wrapped with (.+)\] \*/,Ke=/,? & /,qe=/[^\x00-\x2f\x3a-\x40\x5b-\x60\x7b-\x7f]+/g,Je=/[()=,{}\[\]\/\s]/,Ye=/\\(\\)?/g,Xe=/\$\{([^\\}]*(?:\\.[^\\}]*)*)\}/g,Ze=/\w*$/,Qe=/^[-+]0x[0-9a-f]+$/i,$e=/^0b[01]+$/i,et=/^\[object .+?Constructor\]$/,tt=/^0o[0-7]+$/i,nt=/^(?:0|[1-9]\d*)$/,rt=/[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g,it=/($^)/,at=/['\n\r\u2028\u2029\\]/g,ot=`\\ud800-\\udfff`,st=`\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff`,ct=`\\u2700-\\u27bf`,lt=`a-z\\xdf-\\xf6\\xf8-\\xff`,ut=`\\xac\\xb1\\xd7\\xf7`,dt=`\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf`,ft=`\\u2000-\\u206f`,pt=` \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000`,mt=`A-Z\\xc0-\\xd6\\xd8-\\xde`,ht=`\\ufe0e\\ufe0f`,gt=ut+dt+ft+pt,_t=`['’]`,vt=`[`+ot+`]`,yt=`[`+gt+`]`,bt=`[`+st+`]`,xt=`\\d+`,St=`[`+ct+`]`,Ct=`[`+lt+`]`,wt=`[^`+ot+gt+xt+ct+lt+mt+`]`,Tt=`\\ud83c[\\udffb-\\udfff]`,Et=`(?:`+bt+`|`+Tt+`)`,Dt=`[^`+ot+`]`,Ot=`(?:\\ud83c[\\udde6-\\uddff]){2}`,kt=`[\\ud800-\\udbff][\\udc00-\\udfff]`,At=`[`+mt+`]`,jt=`\\u200d`,Mt=`(?:`+Ct+`|`+wt+`)`,Nt=`(?:`+At+`|`+wt+`)`,Pt=`(?:`+_t+`(?:d|ll|m|re|s|t|ve))?`,Ft=`(?:`+_t+`(?:D|LL|M|RE|S|T|VE))?`,It=Et+`?`,Lt=`[`+ht+`]?`,Rt=`(?:`+jt+`(?:`+[Dt,Ot,kt].join(`|`)+`)`+Lt+It+`)*`,zt=`\\d*(?:1st|2nd|3rd|(?![123])\\dth)(?=\\b|[A-Z_])`,Bt=`\\d*(?:1ST|2ND|3RD|(?![123])\\dTH)(?=\\b|[a-z_])`,Vt=Lt+It+Rt,Ht=`(?:`+[St,Ot,kt].join(`|`)+`)`+Vt,Ut=`(?:`+[Dt+bt+`?`,bt,Ot,kt,vt].join(`|`)+`)`,Wt=RegExp(_t,`g`),Gt=RegExp(bt,`g`),Kt=RegExp(Tt+`(?=`+Tt+`)|`+Ut+Vt,`g`),qt=RegExp([At+`?`+Ct+`+`+Pt+`(?=`+[yt,At,`$`].join(`|`)+`)`,Nt+`+`+Ft+`(?=`+[yt,At+Mt,`$`].join(`|`)+`)`,At+`?`+Mt+`+`+Pt,At+`+`+Ft,Bt,zt,xt,Ht].join(`|`),`g`),Jt=RegExp(`[`+jt+ot+st+ht+`]`),Yt=/[a-z][A-Z]|[A-Z]{2}[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/,Xt=`Array.Buffer.DataView.Date.Error.Float32Array.Float64Array.Function.Int8Array.Int16Array.Int32Array.Map.Math.Object.Promise.RegExp.Set.String.Symbol.TypeError.Uint8Array.Uint8ClampedArray.Uint16Array.Uint32Array.WeakMap._.clearTimeout.isFinite.parseInt.setTimeout`.split(`.`),Zt=-1,Qt={};Qt[ye]=Qt[be]=Qt[xe]=Qt[Se]=Qt[O]=Qt[Ce]=Qt[we]=Qt[Te]=Qt[Ee]=!0,Qt[C]=Qt[w]=Qt[_e]=Qt[ee]=Qt[ve]=Qt[E]=Qt[D]=Qt[ne]=Qt[ie]=Qt[ae]=Qt[se]=Qt[ue]=Qt[de]=Qt[fe]=Qt[he]=!1;var $t={};$t[C]=$t[w]=$t[_e]=$t[ve]=$t[ee]=$t[E]=$t[ye]=$t[be]=$t[xe]=$t[Se]=$t[O]=$t[ie]=$t[ae]=$t[se]=$t[ue]=$t[de]=$t[fe]=$t[pe]=$t[Ce]=$t[we]=$t[Te]=$t[Ee]=!0,$t[D]=$t[ne]=$t[he]=!1;var en={À:`A`,Á:`A`,Â:`A`,Ã:`A`,Ä:`A`,Å:`A`,à:`a`,á:`a`,â:`a`,ã:`a`,ä:`a`,å:`a`,Ç:`C`,ç:`c`,Ð:`D`,ð:`d`,È:`E`,É:`E`,Ê:`E`,Ë:`E`,è:`e`,é:`e`,ê:`e`,ë:`e`,Ì:`I`,Í:`I`,Î:`I`,Ï:`I`,ì:`i`,í:`i`,î:`i`,ï:`i`,Ñ:`N`,ñ:`n`,Ò:`O`,Ó:`O`,Ô:`O`,Õ:`O`,Ö:`O`,Ø:`O`,ò:`o`,ó:`o`,ô:`o`,õ:`o`,ö:`o`,ø:`o`,Ù:`U`,Ú:`U`,Û:`U`,Ü:`U`,ù:`u`,ú:`u`,û:`u`,ü:`u`,Ý:`Y`,ý:`y`,ÿ:`y`,Æ:`Ae`,æ:`ae`,Þ:`Th`,þ:`th`,ß:`ss`,Ā:`A`,Ă:`A`,Ą:`A`,ā:`a`,ă:`a`,ą:`a`,Ć:`C`,Ĉ:`C`,Ċ:`C`,Č:`C`,ć:`c`,ĉ:`c`,ċ:`c`,č:`c`,Ď:`D`,Đ:`D`,ď:`d`,đ:`d`,Ē:`E`,Ĕ:`E`,Ė:`E`,Ę:`E`,Ě:`E`,ē:`e`,ĕ:`e`,ė:`e`,ę:`e`,ě:`e`,Ĝ:`G`,Ğ:`G`,Ġ:`G`,Ģ:`G`,ĝ:`g`,ğ:`g`,ġ:`g`,ģ:`g`,Ĥ:`H`,Ħ:`H`,ĥ:`h`,ħ:`h`,Ĩ:`I`,Ī:`I`,Ĭ:`I`,Į:`I`,İ:`I`,ĩ:`i`,ī:`i`,ĭ:`i`,į:`i`,ı:`i`,Ĵ:`J`,ĵ:`j`,Ķ:`K`,ķ:`k`,ĸ:`k`,Ĺ:`L`,Ļ:`L`,Ľ:`L`,Ŀ:`L`,Ł:`L`,ĺ:`l`,ļ:`l`,ľ:`l`,ŀ:`l`,ł:`l`,Ń:`N`,Ņ:`N`,Ň:`N`,Ŋ:`N`,ń:`n`,ņ:`n`,ň:`n`,ŋ:`n`,Ō:`O`,Ŏ:`O`,Ő:`O`,ō:`o`,ŏ:`o`,ő:`o`,Ŕ:`R`,Ŗ:`R`,Ř:`R`,ŕ:`r`,ŗ:`r`,ř:`r`,Ś:`S`,Ŝ:`S`,Ş:`S`,Š:`S`,ś:`s`,ŝ:`s`,ş:`s`,š:`s`,Ţ:`T`,Ť:`T`,Ŧ:`T`,ţ:`t`,ť:`t`,ŧ:`t`,Ũ:`U`,Ū:`U`,Ŭ:`U`,Ů:`U`,Ű:`U`,Ų:`U`,ũ:`u`,ū:`u`,ŭ:`u`,ů:`u`,ű:`u`,ų:`u`,Ŵ:`W`,ŵ:`w`,Ŷ:`Y`,ŷ:`y`,Ÿ:`Y`,Ź:`Z`,Ż:`Z`,Ž:`Z`,ź:`z`,ż:`z`,ž:`z`,Ĳ:`IJ`,ĳ:`ij`,Œ:`Oe`,œ:`oe`,ŉ:`'n`,ſ:`s`},tn={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},nn={"&amp;":`&`,"&lt;":`<`,"&gt;":`>`,"&quot;":`"`,"&#39;":`'`},rn={"\\":`\\`,"'":`'`,"\n":`n`,"\r":`r`,"\u2028":`u2028`,"\u2029":`u2029`},an=parseFloat,on=parseInt,sn=typeof global==`object`&&global&&global.Object===Object&&global,cn=typeof self==`object`&&self&&self.Object===Object&&self,ln=sn||cn||Function(`return this`)(),un=typeof e==`object`&&e&&!e.nodeType&&e,dn=un&&typeof t==`object`&&t&&!t.nodeType&&t,fn=dn&&dn.exports===un,pn=fn&&sn.process,mn=function(){try{return dn&&dn.require&&dn.require(`util`).types||pn&&pn.binding&&pn.binding(`util`)}catch{}}(),hn=mn&&mn.isArrayBuffer,gn=mn&&mn.isDate,_n=mn&&mn.isMap,vn=mn&&mn.isRegExp,yn=mn&&mn.isSet,bn=mn&&mn.isTypedArray;function xn(e,t,n){switch(n.length){case 0:return e.call(t);case 1:return e.call(t,n[0]);case 2:return e.call(t,n[0],n[1]);case 3:return e.call(t,n[0],n[1],n[2])}return e.apply(t,n)}function Sn(e,t,n,r){for(var i=-1,a=e==null?0:e.length;++i<a;){var o=e[i];t(r,o,n(o),e)}return r}function Cn(e,t){for(var n=-1,r=e==null?0:e.length;++n<r&&t(e[n],n,e)!==!1;);return e}function wn(e,t){for(var n=e==null?0:e.length;n--&&t(e[n],n,e)!==!1;);return e}function Tn(e,t){for(var n=-1,r=e==null?0:e.length;++n<r;)if(!t(e[n],n,e))return!1;return!0}function En(e,t){for(var n=-1,r=e==null?0:e.length,i=0,a=[];++n<r;){var o=e[n];t(o,n,e)&&(a[i++]=o)}return a}function Dn(e,t){return!!(e!=null&&e.length)&&zn(e,t,0)>-1}function On(e,t,n){for(var r=-1,i=e==null?0:e.length;++r<i;)if(n(t,e[r]))return!0;return!1}function kn(e,t){for(var n=-1,r=e==null?0:e.length,i=Array(r);++n<r;)i[n]=t(e[n],n,e);return i}function An(e,t){for(var n=-1,r=t.length,i=e.length;++n<r;)e[i+n]=t[n];return e}function jn(e,t,n,r){var i=-1,a=e==null?0:e.length;for(r&&a&&(n=e[++i]);++i<a;)n=t(n,e[i],i,e);return n}function Mn(e,t,n,r){var i=e==null?0:e.length;for(r&&i&&(n=e[--i]);i--;)n=t(n,e[i],i,e);return n}function Nn(e,t){for(var n=-1,r=e==null?0:e.length;++n<r;)if(t(e[n],n,e))return!0;return!1}var Pn=Un(`length`);function Fn(e){return e.split(``)}function In(e){return e.match(qe)||[]}function Ln(e,t,n){var r;return n(e,function(e,n,i){if(t(e,n,i))return r=n,!1}),r}function Rn(e,t,n,r){for(var i=e.length,a=n+(r?1:-1);r?a--:++a<i;)if(t(e[a],a,e))return a;return-1}function zn(e,t,n){return t===t?mr(e,t,n):Rn(e,Vn,n)}function Bn(e,t,n,r){for(var i=n-1,a=e.length;++i<a;)if(r(e[i],t))return i;return-1}function Vn(e){return e!==e}function Hn(e,t){var n=e==null?0:e.length;return n?Kn(e,t)/n:v}function Un(e){return function(t){return t==null?n:t[e]}}function Wn(e){return function(t){return e==null?n:e[t]}}function Gn(e,t,n,r,i){return i(e,function(e,i,a){n=r?(r=!1,e):t(n,e,i,a)}),n}function k(e,t){var n=e.length;for(e.sort(t);n--;)e[n]=e[n].value;return e}function Kn(e,t){for(var r,i=-1,a=e.length;++i<a;){var o=t(e[i]);o!==n&&(r=r===n?o:r+o)}return r}function qn(e,t){for(var n=-1,r=Array(e);++n<e;)r[n]=t(n);return r}function Jn(e,t){return kn(t,function(t){return[t,e[t]]})}function Yn(e){return e&&e.slice(0,vr(e)+1).replace(He,``)}function Xn(e){return function(t){return e(t)}}function Zn(e,t){return kn(t,function(t){return e[t]})}function Qn(e,t){return e.has(t)}function $n(e,t){for(var n=-1,r=e.length;++n<r&&zn(t,e[n],0)>-1;);return n}function er(e,t){for(var n=e.length;n--&&zn(t,e[n],0)>-1;);return n}function tr(e,t){for(var n=e.length,r=0;n--;)e[n]===t&&++r;return r}var nr=Wn(en),rr=Wn(tn);function ir(e){return`\\`+rn[e]}function ar(e,t){return e==null?n:e[t]}function or(e){return Jt.test(e)}function sr(e){return Yt.test(e)}function cr(e){for(var t,n=[];!(t=e.next()).done;)n.push(t.value);return n}function lr(e){var t=-1,n=Array(e.size);return e.forEach(function(e,r){n[++t]=[r,e]}),n}function ur(e,t){return function(n){return e(t(n))}}function dr(e,t){for(var n=-1,r=e.length,i=0,o=[];++n<r;){var s=e[n];(s===t||s===a)&&(e[n]=a,o[i++]=n)}return o}function fr(e){var t=-1,n=Array(e.size);return e.forEach(function(e){n[++t]=e}),n}function pr(e){var t=-1,n=Array(e.size);return e.forEach(function(e){n[++t]=[e,e]}),n}function mr(e,t,n){for(var r=n-1,i=e.length;++r<i;)if(e[r]===t)return r;return-1}function hr(e,t,n){for(var r=n+1;r--;)if(e[r]===t)return r;return r}function gr(e){return or(e)?br(e):Pn(e)}function _r(e){return or(e)?xr(e):Fn(e)}function vr(e){for(var t=e.length;t--&&Ue.test(e.charAt(t)););return t}var yr=Wn(nn);function br(e){for(var t=Kt.lastIndex=0;Kt.test(e);)++t;return t}function xr(e){return e.match(Kt)||[]}function Sr(e){return e.match(qt)||[]}var Cr=(function e(t){t=t==null?ln:Cr.defaults(ln.Object(),t,Cr.pick(ln,Xt));var Ue=t.Array,qe=t.Date,ot=t.Error,st=t.Function,ct=t.Math,lt=t.Object,ut=t.RegExp,dt=t.String,ft=t.TypeError,pt=Ue.prototype,mt=st.prototype,ht=lt.prototype,gt=t[`__core-js_shared__`],_t=mt.toString,vt=ht.hasOwnProperty,yt=0,bt=function(){var e=/[^.]+$/.exec(gt&&gt.keys&&gt.keys.IE_PROTO||``);return e?`Symbol(src)_1.`+e:``}(),xt=ht.toString,St=_t.call(lt),Ct=ln._,wt=ut(`^`+_t.call(vt).replace(Be,`\\$&`).replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,`$1.*?`)+`$`),Tt=fn?t.Buffer:n,Et=t.Symbol,Dt=t.Uint8Array,Ot=Tt?Tt.allocUnsafe:n,kt=ur(lt.getPrototypeOf,lt),At=lt.create,jt=ht.propertyIsEnumerable,Mt=pt.splice,Nt=Et?Et.isConcatSpreadable:n,Pt=Et?Et.iterator:n,Ft=Et?Et.toStringTag:n,It=function(){try{var e=qo(lt,`defineProperty`);return e({},``,{}),e}catch{}}(),Lt=t.clearTimeout!==ln.clearTimeout&&t.clearTimeout,Rt=qe&&qe.now!==ln.Date.now&&qe.now,zt=t.setTimeout!==ln.setTimeout&&t.setTimeout,Bt=ct.ceil,Vt=ct.floor,Ht=lt.getOwnPropertySymbols,Ut=Tt?Tt.isBuffer:n,Kt=t.isFinite,qt=pt.join,Jt=ur(lt.keys,lt),Yt=ct.max,en=ct.min,tn=qe.now,nn=t.parseInt,rn=ct.random,sn=pt.reverse,cn=qo(t,`DataView`),un=qo(t,`Map`),dn=qo(t,`Promise`),pn=qo(t,`Set`),mn=qo(t,`WeakMap`),Pn=qo(lt,`create`),Fn=mn&&new mn,Wn={},mr=As(cn),br=As(un),xr=As(dn),wr=As(pn),Tr=As(mn),Er=Et?Et.prototype:n,Dr=Er?Er.valueOf:n,Or=Er?Er.toString:n;function A(e){if(xu(e)&&!z(e)&&!(e instanceof j)){if(e instanceof jr)return e;if(vt.call(e,`__wrapped__`))return Ms(e)}return new jr(e)}var kr=function(){function e(){}return function(t){if(!bu(t))return{};if(At)return At(t);e.prototype=t;var r=new e;return e.prototype=n,r}}();function Ar(){}function jr(e,t){this.__wrapped__=e,this.__actions__=[],this.__chain__=!!t,this.__index__=0,this.__values__=n}A.templateSettings={escape:Pe,evaluate:Fe,interpolate:Ie,variable:``,imports:{_:A}},A.prototype=Ar.prototype,A.prototype.constructor=A,jr.prototype=kr(Ar.prototype),jr.prototype.constructor=jr;function j(e){this.__wrapped__=e,this.__actions__=[],this.__dir__=1,this.__filtered__=!1,this.__iteratees__=[],this.__takeCount__=y,this.__views__=[]}function Mr(){var e=new j(this.__wrapped__);return e.__actions__=ao(this.__actions__),e.__dir__=this.__dir__,e.__filtered__=this.__filtered__,e.__iteratees__=ao(this.__iteratees__),e.__takeCount__=this.__takeCount__,e.__views__=ao(this.__views__),e}function Nr(){if(this.__filtered__){var e=new j(this);e.__dir__=-1,e.__filtered__=!0}else e=this.clone(),e.__dir__*=-1;return e}function Pr(){var e=this.__wrapped__.value(),t=this.__dir__,n=z(e),r=t<0,i=n?e.length:0,a=Xo(0,i,this.__views__),o=a.start,s=a.end,c=s-o,l=r?s:o-1,u=this.__iteratees__,d=u.length,f=0,p=en(c,this.__takeCount__);if(!n||!r&&i==c&&p==c)return Ba(e,this.__actions__);var m=[];outer:for(;c--&&f<p;){l+=t;for(var h=-1,g=e[l];++h<d;){var _=u[h],v=_.iteratee,y=_.type,b=v(g);if(y==2)g=b;else if(!b){if(y==1)continue outer;break outer}}m[f++]=g}return m}j.prototype=kr(Ar.prototype),j.prototype.constructor=j;function Fr(e){var t=-1,n=e==null?0:e.length;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}function Ir(){this.__data__=Pn?Pn(null):{},this.size=0}function Lr(e){var t=this.has(e)&&delete this.__data__[e];return this.size-=+!!t,t}function Rr(e){var t=this.__data__;if(Pn){var r=t[e];return r===i?n:r}return vt.call(t,e)?t[e]:n}function zr(e){var t=this.__data__;return Pn?t[e]!==n:vt.call(t,e)}function Br(e,t){var r=this.__data__;return this.size+=+!this.has(e),r[e]=Pn&&t===n?i:t,this}Fr.prototype.clear=Ir,Fr.prototype.delete=Lr,Fr.prototype.get=Rr,Fr.prototype.has=zr,Fr.prototype.set=Br;function Vr(e){var t=-1,n=e==null?0:e.length;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}function Hr(){this.__data__=[],this.size=0}function Ur(e){var t=this.__data__,n=mi(t,e);return n<0?!1:(n==t.length-1?t.pop():Mt.call(t,n,1),--this.size,!0)}function Wr(e){var t=this.__data__,r=mi(t,e);return r<0?n:t[r][1]}function Gr(e){return mi(this.__data__,e)>-1}function Kr(e,t){var n=this.__data__,r=mi(n,e);return r<0?(++this.size,n.push([e,t])):n[r][1]=t,this}Vr.prototype.clear=Hr,Vr.prototype.delete=Ur,Vr.prototype.get=Wr,Vr.prototype.has=Gr,Vr.prototype.set=Kr;function qr(e){var t=-1,n=e==null?0:e.length;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}function Jr(){this.size=0,this.__data__={hash:new Fr,map:new(un||Vr),string:new Fr}}function Yr(e){var t=Go(this,e).delete(e);return this.size-=+!!t,t}function Xr(e){return Go(this,e).get(e)}function Zr(e){return Go(this,e).has(e)}function Qr(e,t){var n=Go(this,e),r=n.size;return n.set(e,t),this.size+=n.size==r?0:1,this}qr.prototype.clear=Jr,qr.prototype.delete=Yr,qr.prototype.get=Xr,qr.prototype.has=Zr,qr.prototype.set=Qr;function $r(e){var t=-1,n=e==null?0:e.length;for(this.__data__=new qr;++t<n;)this.add(e[t])}function ei(e){return this.__data__.set(e,i),this}function ti(e){return this.__data__.has(e)}$r.prototype.add=$r.prototype.push=ei,$r.prototype.has=ti;function ni(e){var t=this.__data__=new Vr(e);this.size=t.size}function ri(){this.__data__=new Vr,this.size=0}function ii(e){var t=this.__data__,n=t.delete(e);return this.size=t.size,n}function ai(e){return this.__data__.get(e)}function oi(e){return this.__data__.has(e)}function si(e,t){var n=this.__data__;if(n instanceof Vr){var r=n.__data__;if(!un||r.length<199)return r.push([e,t]),this.size=++n.size,this;n=this.__data__=new qr(r)}return n.set(e,t),this.size=n.size,this}ni.prototype.clear=ri,ni.prototype.delete=ii,ni.prototype.get=ai,ni.prototype.has=oi,ni.prototype.set=si;function ci(e,t){var n=z(e),r=!n&&iu(e),i=!n&&!r&&lu(e),a=!n&&!r&&!i&&Iu(e),o=n||r||i||a,s=o?qn(e.length,dt):[],c=s.length;for(var l in e)(t||vt.call(e,l))&&!(o&&(l==`length`||i&&(l==`offset`||l==`parent`)||a&&(l==`buffer`||l==`byteLength`||l==`byteOffset`)||is(l,c)))&&s.push(l);return s}function li(e){var t=e.length;return t?e[ba(0,t-1)]:n}function ui(e,t){return Ds(ao(e),bi(t,0,e.length))}function di(e){return Ds(ao(e))}function fi(e,t,r){(r!==n&&!tu(e[t],r)||r===n&&!(t in e))&&vi(e,t,r)}function pi(e,t,r){var i=e[t];(!(vt.call(e,t)&&tu(i,r))||r===n&&!(t in e))&&vi(e,t,r)}function mi(e,t){for(var n=e.length;n--;)if(tu(e[n][0],t))return n;return-1}function hi(e,t,n,r){return Ei(e,function(e,i,a){t(r,e,n(e),a)}),r}function gi(e,t){return e&&oo(t,sd(t),e)}function _i(e,t){return e&&oo(t,cd(t),e)}function vi(e,t,n){t==`__proto__`&&It?It(e,t,{configurable:!0,enumerable:!0,value:n,writable:!0}):e[t]=n}function yi(e,t){for(var r=-1,i=t.length,a=Ue(i),o=e==null;++r<i;)a[r]=o?n:id(e,t[r]);return a}function bi(e,t,r){return e===e&&(r!==n&&(e=e<=r?e:r),t!==n&&(e=e>=t?e:t)),e}function xi(e,t,r,i,a,o){var s,c=t&1,l=t&2,u=t&4;if(r&&(s=a?r(e,i,a,o):r(e)),s!==n)return s;if(!bu(e))return e;var d=z(e);if(d){if(s=$o(e),!c)return ao(e,s)}else{var f=Yo(e),p=f==ne||f==re;if(lu(e))return Ya(e,c);if(f==se||f==C||p&&!a){if(s=l||p?{}:es(e),!c)return l?co(e,_i(s,e)):so(e,gi(s,e))}else{if(!$t[f])return a?e:{};s=ts(e,f,c)}}o||=new ni;var m=o.get(e);if(m)return m;o.set(e,s),Nu(e)?e.forEach(function(n){s.add(xi(n,t,r,n,e,o))}):Su(e)&&e.forEach(function(n,i){s.set(i,xi(n,t,r,i,e,o))});var h=d?n:(u?l?Ho:Vo:l?cd:sd)(e);return Cn(h||e,function(n,i){h&&(i=n,n=e[i]),pi(s,i,xi(n,t,r,i,e,o))}),s}function Si(e){var t=sd(e);return function(n){return Ci(n,e,t)}}function Ci(e,t,r){var i=r.length;if(e==null)return!i;for(e=lt(e);i--;){var a=r[i],o=t[a],s=e[a];if(s===n&&!(a in e)||!o(s))return!1}return!0}function wi(e,t,i){if(typeof e!=`function`)throw new ft(r);return Cs(function(){e.apply(n,i)},t)}function Ti(e,t,n,r){var i=-1,a=Dn,o=!0,s=e.length,c=[],l=t.length;if(!s)return c;n&&(t=kn(t,Xn(n))),r?(a=On,o=!1):t.length>=200&&(a=Qn,o=!1,t=new $r(t));outer:for(;++i<s;){var u=e[i],d=n==null?u:n(u);if(u=r||u!==0?u:0,o&&d===d){for(var f=l;f--;)if(t[f]===d)continue outer;c.push(u)}else a(t,d,r)||c.push(u)}return c}var Ei=fo(Fi),Di=fo(Ii,!0);function Oi(e,t){var n=!0;return Ei(e,function(e,r,i){return n=!!t(e,r,i),n}),n}function ki(e,t,r){for(var i=-1,a=e.length;++i<a;){var o=e[i],s=t(o);if(s!=null&&(c===n?s===s&&!Fu(s):r(s,c)))var c=s,l=o}return l}function Ai(e,t,r,i){var a=e.length;for(r=V(r),r<0&&(r=-r>a?0:a+r),i=i===n||i>a?a:V(i),i<0&&(i+=a),i=r>i?0:Uu(i);r<i;)e[r++]=t;return e}function ji(e,t){var n=[];return Ei(e,function(e,r,i){t(e,r,i)&&n.push(e)}),n}function Mi(e,t,n,r,i){var a=-1,o=e.length;for(n||=rs,i||=[];++a<o;){var s=e[a];t>0&&n(s)?t>1?Mi(s,t-1,n,r,i):An(i,s):r||(i[i.length]=s)}return i}var Ni=po(),Pi=po(!0);function Fi(e,t){return e&&Ni(e,t,sd)}function Ii(e,t){return e&&Pi(e,t,sd)}function Li(e,t){return En(t,function(t){return _u(e[t])})}function Ri(e,t){t=Ga(t,e);for(var r=0,i=t.length;e!=null&&r<i;)e=e[ks(t[r++])];return r&&r==i?e:n}function zi(e,t,n){var r=t(e);return z(e)?r:An(r,n(e))}function Bi(e){return e==null?e===n?me:oe:Ft&&Ft in lt(e)?I(e):_s(e)}function Vi(e,t){return e>t}function Hi(e,t){return e!=null&&vt.call(e,t)}function Ui(e,t){return e!=null&&t in lt(e)}function Wi(e,t,n){return e>=en(t,n)&&e<Yt(t,n)}function Gi(e,t,r){for(var i=r?On:Dn,a=e[0].length,o=e.length,s=o,c=Ue(o),l=1/0,u=[];s--;){var d=e[s];s&&t&&(d=kn(d,Xn(t))),l=en(d.length,l),c[s]=!r&&(t||a>=120&&d.length>=120)?new $r(s&&d):n}d=e[0];var f=-1,p=c[0];outer:for(;++f<a&&u.length<l;){var m=d[f],h=t?t(m):m;if(m=r||m!==0?m:0,!(p?Qn(p,h):i(u,h,r))){for(s=o;--s;){var g=c[s];if(!(g?Qn(g,h):i(e[s],h,r)))continue outer}p&&p.push(h),u.push(m)}}return u}function Ki(e,t,n,r){return Fi(e,function(e,i,a){t(r,n(e),i,a)}),r}function qi(e,t,r){t=Ga(t,e),e=ys(e,t);var i=e==null?e:e[ks(rc(t))];return i==null?n:xn(i,e,r)}function Ji(e){return xu(e)&&Bi(e)==C}function Yi(e){return xu(e)&&Bi(e)==_e}function Xi(e){return xu(e)&&Bi(e)==E}function Zi(e,t,n,r,i){return e===t?!0:e==null||t==null||!xu(e)&&!xu(t)?e!==e&&t!==t:Qi(e,t,n,r,Zi,i)}function Qi(e,t,n,r,i,a){var o=z(e),s=z(t),c=o?w:Yo(e),l=s?w:Yo(t);c=c==C?se:c,l=l==C?se:l;var u=c==se,d=l==se,f=c==l;if(f&&lu(e)){if(!lu(t))return!1;o=!0,u=!1}if(f&&!u)return a||=new ni,o||Iu(e)?Lo(e,t,n,r,i,a):Ro(e,t,c,n,r,i,a);if(!(n&1)){var p=u&&vt.call(e,`__wrapped__`),m=d&&vt.call(t,`__wrapped__`);if(p||m){var h=p?e.value():e,g=m?t.value():t;return a||=new ni,i(h,g,n,r,a)}}return f?(a||=new ni,zo(e,t,n,r,i,a)):!1}function $i(e){return xu(e)&&Yo(e)==ie}function ea(e,t,r,i){var a=r.length,o=a,s=!i;if(e==null)return!o;for(e=lt(e);a--;){var c=r[a];if(s&&c[2]?c[1]!==e[c[0]]:!(c[0]in e))return!1}for(;++a<o;){c=r[a];var l=c[0],u=e[l],d=c[1];if(s&&c[2]){if(u===n&&!(l in e))return!1}else{var f=new ni;if(i)var p=i(u,d,l,e,t,f);if(!(p===n?Zi(d,u,3,i,f):p))return!1}}return!0}function ta(e){return!bu(e)||ls(e)?!1:(_u(e)?wt:et).test(As(e))}function na(e){return xu(e)&&Bi(e)==ue}function ra(e){return xu(e)&&Yo(e)==de}function ia(e){return xu(e)&&yu(e.length)&&!!Qt[Bi(e)]}function aa(e){return typeof e==`function`?e:e==null?hf:typeof e==`object`?z(e)?da(e[0],e[1]):ua(e):Df(e)}function oa(e){if(!ds(e))return Jt(e);var t=[];for(var n in lt(e))vt.call(e,n)&&n!=`constructor`&&t.push(n);return t}function sa(e){if(!bu(e))return gs(e);var t=ds(e),n=[];for(var r in e)(r!=`constructor`||!t&&vt.call(e,r))&&n.push(r);return n}function ca(e,t){return e<t}function la(e,t){var n=-1,r=ou(e)?Ue(e.length):[];return Ei(e,function(e,i,a){r[++n]=t(e,i,a)}),r}function ua(e){var t=Ko(e);return t.length==1&&t[0][2]?ps(t[0][0],t[0][1]):function(n){return n===e||ea(n,e,t)}}function da(e,t){return os(e)&&fs(t)?ps(ks(e),t):function(r){var i=id(r,e);return i===n&&i===t?Y(r,e):Zi(t,i,3)}}function fa(e,t,r,i,a){e!==t&&Ni(t,function(o,s){if(a||=new ni,bu(o))M(e,t,s,r,fa,i,a);else{var c=i?i(xs(e,s),o,s+``,e,t,a):n;c===n&&(c=o),fi(e,s,c)}},cd)}function M(e,t,r,i,a,o,s){var c=xs(e,r),l=xs(t,r),u=s.get(l);if(u){fi(e,r,u);return}var d=o?o(c,l,r+``,e,t,s):n,f=d===n;if(f){var p=z(l),m=!p&&lu(l),h=!p&&!m&&Iu(l);d=l,p||m||h?z(c)?d=c:su(c)?d=ao(c):m?(f=!1,d=Ya(l,!0)):h?(f=!1,d=eo(l,!0)):d=[]:Au(l)||iu(l)?(d=c,iu(c)?d=Gu(c):(!bu(c)||_u(c))&&(d=es(l))):f=!1}f&&(s.set(l,d),a(d,l,i,o,s),s.delete(l)),fi(e,r,d)}function pa(e,t){var r=e.length;if(r)return t+=t<0?r:0,is(t,r)?e[t]:n}function ma(e,t,n){t=t.length?kn(t,function(e){return z(e)?function(t){return Ri(t,e.length===1?e[0]:e)}:e}):[hf];var r=-1;return t=kn(t,Xn(F())),k(la(e,function(e,n,i){return{criteria:kn(t,function(t){return t(e)}),index:++r,value:e}}),function(e,t){return no(e,t,n)})}function ha(e,t){return ga(e,t,function(t,n){return Y(e,n)})}function ga(e,t,n){for(var r=-1,i=t.length,a={};++r<i;){var o=t[r],s=Ri(e,o);n(s,o)&&Ta(a,Ga(o,e),s)}return a}function _a(e){return function(t){return Ri(t,e)}}function va(e,t,n,r){var i=r?Bn:zn,a=-1,o=t.length,s=e;for(e===t&&(t=ao(t)),n&&(s=kn(e,Xn(n)));++a<o;)for(var c=0,l=t[a],u=n?n(l):l;(c=i(s,u,c,r))>-1;)s!==e&&Mt.call(s,c,1),Mt.call(e,c,1);return e}function ya(e,t){for(var n=e?t.length:0,r=n-1;n--;){var i=t[n];if(n==r||i!==a){var a=i;is(i)?Mt.call(e,i,1):La(e,i)}}return e}function ba(e,t){return e+Vt(rn()*(t-e+1))}function xa(e,t,n,r){for(var i=-1,a=Yt(Bt((t-e)/(n||1)),0),o=Ue(a);a--;)o[r?a:++i]=e,e+=n;return o}function Sa(e,t){var n=``;if(!e||t<1||t>g)return n;do t%2&&(n+=e),t=Vt(t/2),t&&(e+=e);while(t);return n}function N(e,t){return ws(vs(e,t,hf),e+``)}function Ca(e){return li(Ed(e))}function wa(e,t){var n=Ed(e);return Ds(n,bi(t,0,n.length))}function Ta(e,t,r,i){if(!bu(e))return e;t=Ga(t,e);for(var a=-1,o=t.length,s=o-1,c=e;c!=null&&++a<o;){var l=ks(t[a]),u=r;if(l===`__proto__`||l===`constructor`||l===`prototype`)return e;if(a!=s){var d=c[l];u=i?i(d,l,c):n,u===n&&(u=bu(d)?d:is(t[a+1])?[]:{})}pi(c,l,u),c=c[l]}return e}var Ea=Fn?function(e,t){return Fn.set(e,t),e}:hf,Da=It?function(e,t){return It(e,`toString`,{configurable:!0,enumerable:!1,value:df(t),writable:!0})}:hf;function Oa(e){return Ds(Ed(e))}function ka(e,t,n){var r=-1,i=e.length;t<0&&(t=-t>i?0:i+t),n=n>i?i:n,n<0&&(n+=i),i=t>n?0:n-t>>>0,t>>>=0;for(var a=Ue(i);++r<i;)a[r]=e[r+t];return a}function Aa(e,t){var n;return Ei(e,function(e,r,i){return n=t(e,r,i),!n}),!!n}function ja(e,t,n){var r=0,i=e==null?r:e.length;if(typeof t==`number`&&t===t&&i<=x){for(;r<i;){var a=r+i>>>1,o=e[a];o!==null&&!Fu(o)&&(n?o<=t:o<t)?r=a+1:i=a}return i}return Ma(e,t,hf,n)}function Ma(e,t,r,i){var a=0,o=e==null?0:e.length;if(o===0)return 0;t=r(t);for(var s=t!==t,c=t===null,l=Fu(t),u=t===n;a<o;){var d=Vt((a+o)/2),f=r(e[d]),p=f!==n,m=f===null,h=f===f,g=Fu(f);if(s)var _=i||h;else _=u?h&&(i||p):c?h&&p&&(i||!m):l?h&&p&&!m&&(i||!g):m||g?!1:i?f<=t:f<t;_?a=d+1:o=d}return en(o,b)}function Na(e,t){for(var n=-1,r=e.length,i=0,a=[];++n<r;){var o=e[n],s=t?t(o):o;if(!n||!tu(s,c)){var c=s;a[i++]=o===0?0:o}}return a}function Pa(e){return typeof e==`number`?e:Fu(e)?v:+e}function Fa(e){if(typeof e==`string`)return e;if(z(e))return kn(e,Fa)+``;if(Fu(e))return Or?Or.call(e):``;var t=e+``;return t==`0`&&1/e==-1/0?`-0`:t}function Ia(e,t,n){var r=-1,i=Dn,a=e.length,o=!0,s=[],c=s;if(n)o=!1,i=On;else if(a>=200){var l=t?null:jo(e);if(l)return fr(l);o=!1,i=Qn,c=new $r}else c=t?[]:s;outer:for(;++r<a;){var u=e[r],d=t?t(u):u;if(u=n||u!==0?u:0,o&&d===d){for(var f=c.length;f--;)if(c[f]===d)continue outer;t&&c.push(d),s.push(u)}else i(c,d,n)||(c!==s&&c.push(d),s.push(u))}return s}function La(e,t){t=Ga(t,e);var n=-1,r=t.length;if(!r)return!0;for(;++n<r;){var i=ks(t[n]);if(i===`__proto__`&&!vt.call(e,`__proto__`)||(i===`constructor`||i===`prototype`)&&n<r-1)return!1}var a=ys(e,t);return a==null||delete a[ks(rc(t))]}function Ra(e,t,n,r){return Ta(e,t,n(Ri(e,t)),r)}function za(e,t,n,r){for(var i=e.length,a=r?i:-1;(r?a--:++a<i)&&t(e[a],a,e););return n?ka(e,r?0:a,r?a+1:i):ka(e,r?a+1:0,r?i:a)}function Ba(e,t){var n=e;return n instanceof j&&(n=n.value()),jn(t,function(e,t){return t.func.apply(t.thisArg,An([e],t.args))},n)}function Va(e,t,n){var r=e.length;if(r<2)return r?Ia(e[0]):[];for(var i=-1,a=Ue(r);++i<r;)for(var o=e[i],s=-1;++s<r;)s!=i&&(a[i]=Ti(a[i]||o,e[s],t,n));return Ia(Mi(a,1),t,n)}function Ha(e,t,r){for(var i=-1,a=e.length,o=t.length,s={};++i<a;){var c=i<o?t[i]:n;r(s,e[i],c)}return s}function Ua(e){return su(e)?e:[]}function Wa(e){return typeof e==`function`?e:hf}function Ga(e,t){return z(e)?e:os(e,t)?[e]:Os(H(e))}var Ka=N;function qa(e,t,r){var i=e.length;return r=r===n?i:r,!t&&r>=i?e:ka(e,t,r)}var Ja=Lt||function(e){return ln.clearTimeout(e)};function Ya(e,t){if(t)return e.slice();var n=e.length,r=Ot?Ot(n):new e.constructor(n);return e.copy(r),r}function Xa(e){var t=new e.constructor(e.byteLength);return new Dt(t).set(new Dt(e)),t}function Za(e,t){var n=t?Xa(e.buffer):e.buffer;return new e.constructor(n,e.byteOffset,e.byteLength)}function Qa(e){var t=new e.constructor(e.source,Ze.exec(e));return t.lastIndex=e.lastIndex,t}function $a(e){return Dr?lt(Dr.call(e)):{}}function eo(e,t){var n=t?Xa(e.buffer):e.buffer;return new e.constructor(n,e.byteOffset,e.length)}function to(e,t){if(e!==t){var r=e!==n,i=e===null,a=e===e,o=Fu(e),s=t!==n,c=t===null,l=t===t,u=Fu(t);if(!c&&!u&&!o&&e>t||o&&s&&l&&!c&&!u||i&&s&&l||!r&&l||!a)return 1;if(!i&&!o&&!u&&e<t||u&&r&&a&&!i&&!o||c&&r&&a||!s&&a||!l)return-1}return 0}function no(e,t,n){for(var r=-1,i=e.criteria,a=t.criteria,o=i.length,s=n.length;++r<o;){var c=to(i[r],a[r]);if(c)return r>=s?c:c*(n[r]==`desc`?-1:1)}return e.index-t.index}function ro(e,t,n,r){for(var i=-1,a=e.length,o=n.length,s=-1,c=t.length,l=Yt(a-o,0),u=Ue(c+l),d=!r;++s<c;)u[s]=t[s];for(;++i<o;)(d||i<a)&&(u[n[i]]=e[i]);for(;l--;)u[s++]=e[i++];return u}function io(e,t,n,r){for(var i=-1,a=e.length,o=-1,s=n.length,c=-1,l=t.length,u=Yt(a-s,0),d=Ue(u+l),f=!r;++i<u;)d[i]=e[i];for(var p=i;++c<l;)d[p+c]=t[c];for(;++o<s;)(f||i<a)&&(d[p+n[o]]=e[i++]);return d}function ao(e,t){var n=-1,r=e.length;for(t||=Ue(r);++n<r;)t[n]=e[n];return t}function oo(e,t,r,i){var a=!r;r||={};for(var o=-1,s=t.length;++o<s;){var c=t[o],l=i?i(r[c],e[c],c,r,e):n;l===n&&(l=e[c]),a?vi(r,c,l):pi(r,c,l)}return r}function so(e,t){return oo(e,L(e),t)}function co(e,t){return oo(e,Jo(e),t)}function lo(e,t){return function(n,r){var i=z(n)?Sn:hi,a=t?t():{};return i(n,e,F(r,2),a)}}function uo(e){return N(function(t,r){var i=-1,a=r.length,o=a>1?r[a-1]:n,s=a>2?r[2]:n;for(o=e.length>3&&typeof o==`function`?(a--,o):n,s&&as(r[0],r[1],s)&&(o=a<3?n:o,a=1),t=lt(t);++i<a;){var c=r[i];c&&e(t,c,i,o)}return t})}function fo(e,t){return function(n,r){if(n==null)return n;if(!ou(n))return e(n,r);for(var i=n.length,a=t?i:-1,o=lt(n);(t?a--:++a<i)&&r(o[a],a,o)!==!1;);return n}}function po(e){return function(t,n,r){for(var i=-1,a=lt(t),o=r(t),s=o.length;s--;){var c=o[e?s:++i];if(n(a[c],c,a)===!1)break}return t}}function mo(e,t,n){var r=t&o,i=_o(e);function a(){return(this&&this!==ln&&this instanceof a?i:e).apply(r?n:this,arguments)}return a}function ho(e){return function(t){t=H(t);var r=or(t)?_r(t):n,i=r?r[0]:t.charAt(0),a=r?qa(r,1).join(``):t.slice(1);return i[e]()+a}}function go(e){return function(t){return jn(sf(Nd(t).replace(Wt,``)),e,``)}}function _o(e){return function(){var t=arguments;switch(t.length){case 0:return new e;case 1:return new e(t[0]);case 2:return new e(t[0],t[1]);case 3:return new e(t[0],t[1],t[2]);case 4:return new e(t[0],t[1],t[2],t[3]);case 5:return new e(t[0],t[1],t[2],t[3],t[4]);case 6:return new e(t[0],t[1],t[2],t[3],t[4],t[5]);case 7:return new e(t[0],t[1],t[2],t[3],t[4],t[5],t[6])}var n=kr(e.prototype),r=e.apply(n,t);return bu(r)?r:n}}function vo(e,t,r){var i=_o(e);function a(){for(var o=arguments.length,s=Ue(o),c=o,l=P(a);c--;)s[c]=arguments[c];var u=o<3&&s[0]!==l&&s[o-1]!==l?[]:dr(s,l);return o-=u.length,o<r?ko(e,t,xo,a.placeholder,n,s,u,n,n,r-o):xn(this&&this!==ln&&this instanceof a?i:e,this,s)}return a}function yo(e){return function(t,r,i){var a=lt(t);if(!ou(t)){var o=F(r,3);t=sd(t),r=function(e){return o(a[e],e,a)}}var s=e(t,r,i);return s>-1?a[o?t[s]:s]:n}}function bo(e){return Bo(function(t){var i=t.length,a=i,o=jr.prototype.thru;for(e&&t.reverse();a--;){var s=t[a];if(typeof s!=`function`)throw new ft(r);if(o&&!l&&Wo(s)==`wrapper`)var l=new jr([],!0)}for(a=l?a:i;++a<i;){s=t[a];var d=Wo(s),m=d==`wrapper`?Uo(s):n;l=m&&cs(m[0])&&m[1]==(f|c|u|p)&&!m[4].length&&m[9]==1?l[Wo(m[0])].apply(l,m[3]):s.length==1&&cs(s)?l[d]():l.thru(s)}return function(){var e=arguments,n=e[0];if(l&&e.length==1&&z(n))return l.plant(n).value();for(var r=0,a=i?t[r].apply(this,e):n;++r<i;)a=t[r].call(this,a);return a}})}function xo(e,t,r,i,a,u,d,p,h,g){var _=t&f,v=t&o,y=t&s,b=t&(c|l),x=t&m,S=y?n:_o(e);function C(){for(var n=arguments.length,o=Ue(n),s=n;s--;)o[s]=arguments[s];if(b)var c=P(C),l=tr(o,c);if(i&&(o=ro(o,i,a,b)),u&&(o=io(o,u,d,b)),n-=l,b&&n<g){var f=dr(o,c);return ko(e,t,xo,C.placeholder,r,o,f,p,h,g-n)}var m=v?r:this,w=y?m[e]:e;return n=o.length,p?o=bs(o,p):x&&n>1&&o.reverse(),_&&h<n&&(o.length=h),this&&this!==ln&&this instanceof C&&(w=S||_o(w)),w.apply(m,o)}return C}function So(e,t){return function(n,r){return Ki(n,e,t(r),{})}}function Co(e,t){return function(r,i){var a;if(r===n&&i===n)return t;if(r!==n&&(a=r),i!==n){if(a===n)return i;typeof r==`string`||typeof i==`string`?(r=Fa(r),i=Fa(i)):(r=Pa(r),i=Pa(i)),a=e(r,i)}return a}}function wo(e){return Bo(function(t){return t=kn(t,Xn(F())),N(function(n){var r=this;return e(t,function(e){return xn(e,r,n)})})})}function To(e,t){t=t===n?` `:Fa(t);var r=t.length;if(r<2)return r?Sa(t,e):t;var i=Sa(t,Bt(e/gr(t)));return or(t)?qa(_r(i),0,e).join(``):i.slice(0,e)}function Eo(e,t,n,r){var i=t&o,a=_o(e);function s(){for(var t=-1,o=arguments.length,c=-1,l=r.length,u=Ue(l+o),d=this&&this!==ln&&this instanceof s?a:e;++c<l;)u[c]=r[c];for(;o--;)u[c++]=arguments[++t];return xn(d,i?n:this,u)}return s}function Do(e){return function(t,r,i){return i&&typeof i!=`number`&&as(t,r,i)&&(r=i=n),t=Hu(t),r===n?(r=t,t=0):r=Hu(r),i=i===n?t<r?1:-1:Hu(i),xa(t,r,i,e)}}function Oo(e){return function(t,n){return(typeof t!=`string`||typeof n!=`string`)&&(t=Wu(t),n=Wu(n)),e(t,n)}}function ko(e,t,r,i,a,l,f,p,m,h){var g=t&c,_=g?f:n,v=g?n:f,y=g?l:n,b=g?n:l;t|=g?u:d,t&=~(g?d:u),t&4||(t&=~(o|s));var x=[e,t,a,y,_,b,v,p,m,h],S=r.apply(n,x);return cs(e)&&Ss(S,x),S.placeholder=i,Ts(S,e,t)}function Ao(e){var t=ct[e];return function(e,n){if(e=Wu(e),n=n==null?0:en(V(n),292),n&&Kt(e)){var r=(H(e)+`e`).split(`e`);return r=(H(t(r[0]+`e`+(+r[1]+n)))+`e`).split(`e`),+(r[0]+`e`+(+r[1]-n))}return t(e)}}var jo=pn&&1/fr(new pn([,-0]))[1]==h?function(e){return new pn(e)}:Cf;function Mo(e){return function(t){var n=Yo(t);return n==ie?lr(t):n==de?pr(t):Jn(t,e(t))}}function No(e,t,i,a,f,p,m,h){var g=t&s;if(!g&&typeof e!=`function`)throw new ft(r);var _=a?a.length:0;if(_||(t&=~(u|d),a=f=n),m=m===n?m:Yt(V(m),0),h=h===n?h:V(h),_-=f?f.length:0,t&d){var v=a,y=f;a=f=n}var b=g?n:Uo(e),x=[e,t,i,a,f,v,y,p,m,h];if(b&&hs(x,b),e=x[0],t=x[1],i=x[2],a=x[3],f=x[4],h=x[9]=x[9]===n?g?0:e.length:Yt(x[9]-_,0),!h&&t&(c|l)&&(t&=~(c|l)),!t||t==o)var S=mo(e,t,i);else S=t==c||t==l?vo(e,t,h):(t==u||t==(o|u))&&!f.length?Eo(e,t,i,a):xo.apply(n,x);return Ts((b?Ea:Ss)(S,x),e,t)}function Po(e,t,r,i){return e===n||tu(e,ht[r])&&!vt.call(i,r)?t:e}function Fo(e,t,r,i,a,o){return bu(e)&&bu(t)&&(o.set(t,e),fa(e,t,n,Fo,o),o.delete(t)),e}function Io(e){return Au(e)?n:e}function Lo(e,t,r,i,a,o){var s=r&1,c=e.length,l=t.length;if(c!=l&&!(s&&l>c))return!1;var u=o.get(e),d=o.get(t);if(u&&d)return u==t&&d==e;var f=-1,p=!0,m=r&2?new $r:n;for(o.set(e,t),o.set(t,e);++f<c;){var h=e[f],g=t[f];if(i)var _=s?i(g,h,f,t,e,o):i(h,g,f,e,t,o);if(_!==n){if(_)continue;p=!1;break}if(m){if(!Nn(t,function(e,t){if(!Qn(m,t)&&(h===e||a(h,e,r,i,o)))return m.push(t)})){p=!1;break}}else if(!(h===g||a(h,g,r,i,o))){p=!1;break}}return o.delete(e),o.delete(t),p}function Ro(e,t,n,r,i,a,o){switch(n){case ve:if(e.byteLength!=t.byteLength||e.byteOffset!=t.byteOffset)return!1;e=e.buffer,t=t.buffer;case _e:return!(e.byteLength!=t.byteLength||!a(new Dt(e),new Dt(t)));case ee:case E:case ae:return tu(+e,+t);case D:return e.name==t.name&&e.message==t.message;case ue:case fe:return e==t+``;case ie:var s=lr;case de:var c=r&1;if(s||=fr,e.size!=t.size&&!c)return!1;var l=o.get(e);if(l)return l==t;r|=2,o.set(e,t);var u=Lo(s(e),s(t),r,i,a,o);return o.delete(e),u;case pe:if(Dr)return Dr.call(e)==Dr.call(t)}return!1}function zo(e,t,r,i,a,o){var s=r&1,c=Vo(e),l=c.length;if(l!=Vo(t).length&&!s)return!1;for(var u=l;u--;){var d=c[u];if(!(s?d in t:vt.call(t,d)))return!1}var f=o.get(e),p=o.get(t);if(f&&p)return f==t&&p==e;var m=!0;o.set(e,t),o.set(t,e);for(var h=s;++u<l;){d=c[u];var g=e[d],_=t[d];if(i)var v=s?i(_,g,d,t,e,o):i(g,_,d,e,t,o);if(!(v===n?g===_||a(g,_,r,i,o):v)){m=!1;break}h||=d==`constructor`}if(m&&!h){var y=e.constructor,b=t.constructor;y!=b&&`constructor`in e&&`constructor`in t&&!(typeof y==`function`&&y instanceof y&&typeof b==`function`&&b instanceof b)&&(m=!1)}return o.delete(e),o.delete(t),m}function Bo(e){return ws(vs(e,n,Ks),e+``)}function Vo(e){return zi(e,sd,L)}function Ho(e){return zi(e,cd,Jo)}var Uo=Fn?function(e){return Fn.get(e)}:Cf;function Wo(e){for(var t=e.name+``,n=Wn[t],r=vt.call(Wn,t)?n.length:0;r--;){var i=n[r],a=i.func;if(a==null||a==e)return i.name}return t}function P(e){return(vt.call(A,`placeholder`)?A:e).placeholder}function F(){var e=A.iteratee||gf;return e=e===gf?aa:e,arguments.length?e(arguments[0],arguments[1]):e}function Go(e,t){var n=e.__data__;return ss(t)?n[typeof t==`string`?`string`:`hash`]:n.map}function Ko(e){for(var t=sd(e),n=t.length;n--;){var r=t[n],i=e[r];t[n]=[r,i,fs(i)]}return t}function qo(e,t){var r=ar(e,t);return ta(r)?r:n}function I(e){var t=vt.call(e,Ft),r=e[Ft];try{e[Ft]=n;var i=!0}catch{}var a=xt.call(e);return i&&(t?e[Ft]=r:delete e[Ft]),a}var L=Ht?function(e){return e==null?[]:(e=lt(e),En(Ht(e),function(t){return jt.call(e,t)}))}:jf,Jo=Ht?function(e){for(var t=[];e;)An(t,L(e)),e=kt(e);return t}:jf,Yo=Bi;(cn&&Yo(new cn(new ArrayBuffer(1)))!=ve||un&&Yo(new un)!=ie||dn&&Yo(dn.resolve())!=ce||pn&&Yo(new pn)!=de||mn&&Yo(new mn)!=he)&&(Yo=function(e){var t=Bi(e),r=t==se?e.constructor:n,i=r?As(r):``;if(i)switch(i){case mr:return ve;case br:return ie;case xr:return ce;case wr:return de;case Tr:return he}return t});function Xo(e,t,n){for(var r=-1,i=n.length;++r<i;){var a=n[r],o=a.size;switch(a.type){case`drop`:e+=o;break;case`dropRight`:t-=o;break;case`take`:t=en(t,e+o);break;case`takeRight`:e=Yt(e,t-o)}}return{start:e,end:t}}function Zo(e){var t=e.match(Ge);return t?t[1].split(Ke):[]}function Qo(e,t,n){t=Ga(t,e);for(var r=-1,i=t.length,a=!1;++r<i;){var o=ks(t[r]);if(!(a=e!=null&&n(e,o)))break;e=e[o]}return a||++r!=i?a:(i=e==null?0:e.length,!!i&&yu(i)&&is(o,i)&&(z(e)||iu(e)))}function $o(e){var t=e.length,n=new e.constructor(t);return t&&typeof e[0]==`string`&&vt.call(e,`index`)&&(n.index=e.index,n.input=e.input),n}function es(e){return typeof e.constructor==`function`&&!ds(e)?kr(kt(e)):{}}function ts(e,t,n){var r=e.constructor;switch(t){case _e:return Xa(e);case ee:case E:return new r(+e);case ve:return Za(e,n);case ye:case be:case xe:case Se:case O:case Ce:case we:case Te:case Ee:return eo(e,n);case ie:return new r;case ae:case fe:return new r(e);case ue:return Qa(e);case de:return new r;case pe:return $a(e)}}function ns(e,t){var n=t.length;if(!n)return e;var r=n-1;return t[r]=(n>1?`& `:``)+t[r],t=t.join(n>2?`, `:` `),e.replace(We,`{
/* [wrapped with `+t+`] */
`)}function rs(e){return z(e)||iu(e)||!!(Nt&&e&&e[Nt])}function is(e,t){var n=typeof e;return t??=g,!!t&&(n==`number`||n!=`symbol`&&nt.test(e))&&e>-1&&e%1==0&&e<t}function as(e,t,n){if(!bu(n))return!1;var r=typeof t;return(r==`number`?ou(n)&&is(t,n.length):r==`string`&&t in n)?tu(n[t],e):!1}function os(e,t){if(z(e))return!1;var n=typeof e;return n==`number`||n==`symbol`||n==`boolean`||e==null||Fu(e)?!0:Re.test(e)||!Le.test(e)||t!=null&&e in lt(t)}function ss(e){var t=typeof e;return t==`string`||t==`number`||t==`symbol`||t==`boolean`?e!==`__proto__`:e===null}function cs(e){var t=Wo(e),n=A[t];if(typeof n!=`function`||!(t in j.prototype))return!1;if(e===n)return!0;var r=Uo(n);return!!r&&e===r[0]}function ls(e){return!!bt&&bt in e}var us=gt?_u:Mf;function ds(e){var t=e&&e.constructor;return e===(typeof t==`function`&&t.prototype||ht)}function fs(e){return e===e&&!bu(e)}function ps(e,t){return function(r){return r!=null&&r[e]===t&&(t!==n||e in lt(r))}}function ms(e){var t=Ll(e,function(e){return n.size===500&&n.clear(),e}),n=t.cache;return t}function hs(e,t){var n=e[1],r=t[1],i=n|r,l=i<(o|s|f),u=r==f&&n==c||r==f&&n==p&&e[7].length<=t[8]||r==(f|p)&&t[7].length<=t[8]&&n==c;if(!(l||u))return e;r&o&&(e[2]=t[2],i|=n&o?0:4);var d=t[3];if(d){var m=e[3];e[3]=m?ro(m,d,t[4]):d,e[4]=m?dr(e[3],a):t[4]}return d=t[5],d&&(m=e[5],e[5]=m?io(m,d,t[6]):d,e[6]=m?dr(e[5],a):t[6]),d=t[7],d&&(e[7]=d),r&f&&(e[8]=e[8]==null?t[8]:en(e[8],t[8])),e[9]??=t[9],e[0]=t[0],e[1]=i,e}function gs(e){var t=[];if(e!=null)for(var n in lt(e))t.push(n);return t}function _s(e){return xt.call(e)}function vs(e,t,r){return t=Yt(t===n?e.length-1:t,0),function(){for(var n=arguments,i=-1,a=Yt(n.length-t,0),o=Ue(a);++i<a;)o[i]=n[t+i];i=-1;for(var s=Ue(t+1);++i<t;)s[i]=n[i];return s[t]=r(o),xn(e,this,s)}}function ys(e,t){return t.length<2?e:Ri(e,ka(t,0,-1))}function bs(e,t){for(var r=e.length,i=en(t.length,r),a=ao(e);i--;){var o=t[i];e[i]=is(o,r)?a[o]:n}return e}function xs(e,t){if((t!==`constructor`||typeof e[t]!=`function`)&&t!=`__proto__`)return e[t]}var Ss=Es(Ea),Cs=zt||function(e,t){return ln.setTimeout(e,t)},ws=Es(Da);function Ts(e,t,n){var r=t+``;return ws(e,ns(r,js(Zo(r),n)))}function Es(e){var t=0,r=0;return function(){var i=tn(),a=16-(i-r);if(r=i,a>0){if(++t>=800)return arguments[0]}else t=0;return e.apply(n,arguments)}}function Ds(e,t){var r=-1,i=e.length,a=i-1;for(t=t===n?i:t;++r<t;){var o=ba(r,a),s=e[o];e[o]=e[r],e[r]=s}return e.length=t,e}var Os=ms(function(e){var t=[];return e.charCodeAt(0)===46&&t.push(``),e.replace(ze,function(e,n,r,i){t.push(r?i.replace(Ye,`$1`):n||e)}),t});function ks(e){if(typeof e==`string`||Fu(e))return e;var t=e+``;return t==`0`&&1/e==-1/0?`-0`:t}function As(e){if(e!=null){try{return _t.call(e)}catch{}try{return e+``}catch{}}return``}function js(e,t){return Cn(S,function(n){var r=`_.`+n[0];t&n[1]&&!Dn(e,r)&&e.push(r)}),e.sort()}function Ms(e){if(e instanceof j)return e.clone();var t=new jr(e.__wrapped__,e.__chain__);return t.__actions__=ao(e.__actions__),t.__index__=e.__index__,t.__values__=e.__values__,t}function Ns(e,t,r){t=(r?as(e,t,r):t===n)?1:Yt(V(t),0);var i=e==null?0:e.length;if(!i||t<1)return[];for(var a=0,o=0,s=Ue(Bt(i/t));a<i;)s[o++]=ka(e,a,a+=t);return s}function Ps(e){for(var t=-1,n=e==null?0:e.length,r=0,i=[];++t<n;){var a=e[t];a&&(i[r++]=a)}return i}function Fs(){var e=arguments.length;if(!e)return[];for(var t=Ue(e-1),n=arguments[0],r=e;r--;)t[r-1]=arguments[r];return An(z(n)?ao(n):[n],Mi(t,1))}var Is=N(function(e,t){return su(e)?Ti(e,Mi(t,1,su,!0)):[]}),Ls=N(function(e,t){var r=rc(t);return su(r)&&(r=n),su(e)?Ti(e,Mi(t,1,su,!0),F(r,2)):[]}),Rs=N(function(e,t){var r=rc(t);return su(r)&&(r=n),su(e)?Ti(e,Mi(t,1,su,!0),n,r):[]});function zs(e,t,r){var i=e==null?0:e.length;return i?(t=r||t===n?1:V(t),ka(e,t<0?0:t,i)):[]}function Bs(e,t,r){var i=e==null?0:e.length;return i?(t=r||t===n?1:V(t),t=i-t,ka(e,0,t<0?0:t)):[]}function Vs(e,t){return e&&e.length?za(e,F(t,3),!0,!0):[]}function Hs(e,t){return e&&e.length?za(e,F(t,3),!0):[]}function Us(e,t,n,r){var i=e==null?0:e.length;return i?(n&&typeof n!=`number`&&as(e,t,n)&&(n=0,r=i),Ai(e,t,n,r)):[]}function Ws(e,t,n){var r=e==null?0:e.length;if(!r)return-1;var i=n==null?0:V(n);return i<0&&(i=Yt(r+i,0)),Rn(e,F(t,3),i)}function Gs(e,t,r){var i=e==null?0:e.length;if(!i)return-1;var a=i-1;return r!==n&&(a=V(r),a=r<0?Yt(i+a,0):en(a,i-1)),Rn(e,F(t,3),a,!0)}function Ks(e){return e!=null&&e.length?Mi(e,1):[]}function qs(e){return e!=null&&e.length?Mi(e,h):[]}function Js(e,t){return e!=null&&e.length?(t=t===n?1:V(t),Mi(e,t)):[]}function Ys(e){for(var t=-1,n=e==null?0:e.length,r={};++t<n;){var i=e[t];vi(r,i[0],i[1])}return r}function Xs(e){return e&&e.length?e[0]:n}function Zs(e,t,n){var r=e==null?0:e.length;if(!r)return-1;var i=n==null?0:V(n);return i<0&&(i=Yt(r+i,0)),zn(e,t,i)}function Qs(e){return e!=null&&e.length?ka(e,0,-1):[]}var $s=N(function(e){var t=kn(e,Ua);return t.length&&t[0]===e[0]?Gi(t):[]}),ec=N(function(e){var t=rc(e),r=kn(e,Ua);return t===rc(r)?t=n:r.pop(),r.length&&r[0]===e[0]?Gi(r,F(t,2)):[]}),tc=N(function(e){var t=rc(e),r=kn(e,Ua);return t=typeof t==`function`?t:n,t&&r.pop(),r.length&&r[0]===e[0]?Gi(r,n,t):[]});function nc(e,t){return e==null?``:qt.call(e,t)}function rc(e){var t=e==null?0:e.length;return t?e[t-1]:n}function ic(e,t,r){var i=e==null?0:e.length;if(!i)return-1;var a=i;return r!==n&&(a=V(r),a=a<0?Yt(i+a,0):en(a,i-1)),t===t?hr(e,t,a):Rn(e,Vn,a,!0)}function ac(e,t){return e&&e.length?pa(e,V(t)):n}var oc=N(sc);function sc(e,t){return e&&e.length&&t&&t.length?va(e,t):e}function cc(e,t,n){return e&&e.length&&t&&t.length?va(e,t,F(n,2)):e}function R(e,t,r){return e&&e.length&&t&&t.length?va(e,t,n,r):e}var lc=Bo(function(e,t){var n=e==null?0:e.length,r=yi(e,t);return ya(e,kn(t,function(e){return is(e,n)?+e:e}).sort(to)),r});function uc(e,t){var n=[];if(!(e&&e.length))return n;var r=-1,i=[],a=e.length;for(t=F(t,3);++r<a;){var o=e[r];t(o,r,e)&&(n.push(o),i.push(r))}return ya(e,i),n}function dc(e){return e==null?e:sn.call(e)}function fc(e,t,r){var i=e==null?0:e.length;return i?(r&&typeof r!=`number`&&as(e,t,r)?(t=0,r=i):(t=t==null?0:V(t),r=r===n?i:V(r)),ka(e,t,r)):[]}function pc(e,t){return ja(e,t)}function mc(e,t,n){return Ma(e,t,F(n,2))}function hc(e,t){var n=e==null?0:e.length;if(n){var r=ja(e,t);if(r<n&&tu(e[r],t))return r}return-1}function gc(e,t){return ja(e,t,!0)}function _c(e,t,n){return Ma(e,t,F(n,2),!0)}function vc(e,t){if(e!=null&&e.length){var n=ja(e,t,!0)-1;if(tu(e[n],t))return n}return-1}function yc(e){return e&&e.length?Na(e):[]}function bc(e,t){return e&&e.length?Na(e,F(t,2)):[]}function xc(e){var t=e==null?0:e.length;return t?ka(e,1,t):[]}function Sc(e,t,r){return e&&e.length?(t=r||t===n?1:V(t),ka(e,0,t<0?0:t)):[]}function Cc(e,t,r){var i=e==null?0:e.length;return i?(t=r||t===n?1:V(t),t=i-t,ka(e,t<0?0:t,i)):[]}function wc(e,t){return e&&e.length?za(e,F(t,3),!1,!0):[]}function Tc(e,t){return e&&e.length?za(e,F(t,3)):[]}var Ec=N(function(e){return Ia(Mi(e,1,su,!0))}),Dc=N(function(e){var t=rc(e);return su(t)&&(t=n),Ia(Mi(e,1,su,!0),F(t,2))}),Oc=N(function(e){var t=rc(e);return t=typeof t==`function`?t:n,Ia(Mi(e,1,su,!0),n,t)});function kc(e){return e&&e.length?Ia(e):[]}function Ac(e,t){return e&&e.length?Ia(e,F(t,2)):[]}function jc(e,t){return t=typeof t==`function`?t:n,e&&e.length?Ia(e,n,t):[]}function Mc(e){if(!(e&&e.length))return[];var t=0;return e=En(e,function(e){if(su(e))return t=Yt(e.length,t),!0}),qn(t,function(t){return kn(e,Un(t))})}function Nc(e,t){if(!(e&&e.length))return[];var r=Mc(e);return t==null?r:kn(r,function(e){return xn(t,n,e)})}var Pc=N(function(e,t){return su(e)?Ti(e,t):[]}),Fc=N(function(e){return Va(En(e,su))}),Ic=N(function(e){var t=rc(e);return su(t)&&(t=n),Va(En(e,su),F(t,2))}),Lc=N(function(e){var t=rc(e);return t=typeof t==`function`?t:n,Va(En(e,su),n,t)}),Rc=N(Mc);function zc(e,t){return Ha(e||[],t||[],pi)}function Bc(e,t){return Ha(e||[],t||[],Ta)}var Vc=N(function(e){var t=e.length,r=t>1?e[t-1]:n;return r=typeof r==`function`?(e.pop(),r):n,Nc(e,r)});function Hc(e){var t=A(e);return t.__chain__=!0,t}function Uc(e,t){return t(e),e}function Wc(e,t){return t(e)}var Gc=Bo(function(e){var t=e.length,r=t?e[0]:0,i=this.__wrapped__,a=function(t){return yi(t,e)};return t>1||this.__actions__.length||!(i instanceof j)||!is(r)?this.thru(a):(i=i.slice(r,+r+ +!!t),i.__actions__.push({func:Wc,args:[a],thisArg:n}),new jr(i,this.__chain__).thru(function(e){return t&&!e.length&&e.push(n),e}))});function Kc(){return Hc(this)}function qc(){return new jr(this.value(),this.__chain__)}function Jc(){this.__values__===n&&(this.__values__=Vu(this.value()));var e=this.__index__>=this.__values__.length;return{done:e,value:e?n:this.__values__[this.__index__++]}}function Yc(){return this}function Xc(e){for(var t,r=this;r instanceof Ar;){var i=Ms(r);i.__index__=0,i.__values__=n,t?a.__wrapped__=i:t=i;var a=i;r=r.__wrapped__}return a.__wrapped__=e,t}function Zc(){var e=this.__wrapped__;if(e instanceof j){var t=e;return this.__actions__.length&&(t=new j(this)),t=t.reverse(),t.__actions__.push({func:Wc,args:[dc],thisArg:n}),new jr(t,this.__chain__)}return this.thru(dc)}function Qc(){return Ba(this.__wrapped__,this.__actions__)}var $c=lo(function(e,t,n){vt.call(e,n)?++e[n]:vi(e,n,1)});function el(e,t,r){var i=z(e)?Tn:Oi;return r&&as(e,t,r)&&(t=n),i(e,F(t,3))}function tl(e,t){return(z(e)?En:ji)(e,F(t,3))}var nl=yo(Ws),rl=yo(Gs);function il(e,t){return Mi(pl(e,t),1)}function al(e,t){return Mi(pl(e,t),h)}function ol(e,t,r){return r=r===n?1:V(r),Mi(pl(e,t),r)}function sl(e,t){return(z(e)?Cn:Ei)(e,F(t,3))}function cl(e,t){return(z(e)?wn:Di)(e,F(t,3))}var ll=lo(function(e,t,n){vt.call(e,n)?e[n].push(t):vi(e,n,[t])});function ul(e,t,n,r){e=ou(e)?e:Ed(e),n=n&&!r?V(n):0;var i=e.length;return n<0&&(n=Yt(i+n,0)),Pu(e)?n<=i&&e.indexOf(t,n)>-1:!!i&&zn(e,t,n)>-1}var dl=N(function(e,t,n){var r=-1,i=typeof t==`function`,a=ou(e)?Ue(e.length):[];return Ei(e,function(e){a[++r]=i?xn(t,e,n):qi(e,t,n)}),a}),fl=lo(function(e,t,n){vi(e,n,t)});function pl(e,t){return(z(e)?kn:la)(e,F(t,3))}function ml(e,t,r,i){return e==null?[]:(z(t)||(t=t==null?[]:[t]),r=i?n:r,z(r)||(r=r==null?[]:[r]),ma(e,t,r))}var hl=lo(function(e,t,n){e[+!n].push(t)},function(){return[[],[]]});function gl(e,t,n){var r=z(e)?jn:Gn,i=arguments.length<3;return r(e,F(t,4),n,i,Ei)}function _l(e,t,n){var r=z(e)?Mn:Gn,i=arguments.length<3;return r(e,F(t,4),n,i,Di)}function vl(e,t){return(z(e)?En:ji)(e,Rl(F(t,3)))}function yl(e){return(z(e)?li:Ca)(e)}function bl(e,t,r){return t=(r?as(e,t,r):t===n)?1:V(t),(z(e)?ui:wa)(e,t)}function xl(e){return(z(e)?di:Oa)(e)}function Sl(e){if(e==null)return 0;if(ou(e))return Pu(e)?gr(e):e.length;var t=Yo(e);return t==ie||t==de?e.size:oa(e).length}function Cl(e,t,r){var i=z(e)?Nn:Aa;return r&&as(e,t,r)&&(t=n),i(e,F(t,3))}var wl=N(function(e,t){if(e==null)return[];var n=t.length;return n>1&&as(e,t[0],t[1])?t=[]:n>2&&as(t[0],t[1],t[2])&&(t=[t[0]]),ma(e,Mi(t,1),[])}),Tl=Rt||function(){return ln.Date.now()};function El(e,t){if(typeof t!=`function`)throw new ft(r);return e=V(e),function(){if(--e<1)return t.apply(this,arguments)}}function Dl(e,t,r){return t=r?n:t,t=e&&t==null?e.length:t,No(e,f,n,n,n,n,t)}function Ol(e,t){var i;if(typeof t!=`function`)throw new ft(r);return e=V(e),function(){return--e>0&&(i=t.apply(this,arguments)),e<=1&&(t=n),i}}var kl=N(function(e,t,n){var r=o;if(n.length){var i=dr(n,P(kl));r|=u}return No(e,r,t,n,i)}),Al=N(function(e,t,n){var r=o|s;if(n.length){var i=dr(n,P(Al));r|=u}return No(t,r,e,n,i)});function jl(e,t,r){t=r?n:t;var i=No(e,c,n,n,n,n,n,t);return i.placeholder=jl.placeholder,i}function Ml(e,t,r){t=r?n:t;var i=No(e,l,n,n,n,n,n,t);return i.placeholder=Ml.placeholder,i}function Nl(e,t,i){var a,o,s,c,l,u,d=0,f=!1,p=!1,m=!0;if(typeof e!=`function`)throw new ft(r);t=Wu(t)||0,bu(i)&&(f=!!i.leading,p=`maxWait`in i,s=p?Yt(Wu(i.maxWait)||0,t):s,m=`trailing`in i?!!i.trailing:m);function h(t){var r=a,i=o;return a=o=n,d=t,c=e.apply(i,r),c}function g(e){return d=e,l=Cs(y,t),f?h(e):c}function _(e){var n=e-u,r=e-d,i=t-n;return p?en(i,s-r):i}function v(e){var r=e-u,i=e-d;return u===n||r>=t||r<0||p&&i>=s}function y(){var e=Tl();if(v(e))return b(e);l=Cs(y,_(e))}function b(e){return l=n,m&&a?h(e):(a=o=n,c)}function x(){l!==n&&Ja(l),d=0,a=u=o=l=n}function S(){return l===n?c:b(Tl())}function C(){var e=Tl(),r=v(e);if(a=arguments,o=this,u=e,r){if(l===n)return g(u);if(p)return Ja(l),l=Cs(y,t),h(u)}return l===n&&(l=Cs(y,t)),c}return C.cancel=x,C.flush=S,C}var Pl=N(function(e,t){return wi(e,1,t)}),Fl=N(function(e,t,n){return wi(e,Wu(t)||0,n)});function Il(e){return No(e,m)}function Ll(e,t){if(typeof e!=`function`||t!=null&&typeof t!=`function`)throw new ft(r);var n=function(){var r=arguments,i=t?t.apply(this,r):r[0],a=n.cache;if(a.has(i))return a.get(i);var o=e.apply(this,r);return n.cache=a.set(i,o)||a,o};return n.cache=new(Ll.Cache||qr),n}Ll.Cache=qr;function Rl(e){if(typeof e!=`function`)throw new ft(r);return function(){var t=arguments;switch(t.length){case 0:return!e.call(this);case 1:return!e.call(this,t[0]);case 2:return!e.call(this,t[0],t[1]);case 3:return!e.call(this,t[0],t[1],t[2])}return!e.apply(this,t)}}function zl(e){return Ol(2,e)}var Bl=Ka(function(e,t){t=t.length==1&&z(t[0])?kn(t[0],Xn(F())):kn(Mi(t,1),Xn(F()));var n=t.length;return N(function(r){for(var i=-1,a=en(r.length,n);++i<a;)r[i]=t[i].call(this,r[i]);return xn(e,this,r)})}),Vl=N(function(e,t){return No(e,u,n,t,dr(t,P(Vl)))}),Hl=N(function(e,t){return No(e,d,n,t,dr(t,P(Hl)))}),Ul=Bo(function(e,t){return No(e,p,n,n,n,t)});function Wl(e,t){if(typeof e!=`function`)throw new ft(r);return t=t===n?t:V(t),N(e,t)}function Gl(e,t){if(typeof e!=`function`)throw new ft(r);return t=t==null?0:Yt(V(t),0),N(function(n){var r=n[t],i=qa(n,0,t);return r&&An(i,r),xn(e,this,i)})}function Kl(e,t,n){var i=!0,a=!0;if(typeof e!=`function`)throw new ft(r);return bu(n)&&(i=`leading`in n?!!n.leading:i,a=`trailing`in n?!!n.trailing:a),Nl(e,t,{leading:i,maxWait:t,trailing:a})}function ql(e){return Dl(e,1)}function Jl(e,t){return Vl(Wa(t),e)}function Yl(){if(!arguments.length)return[];var e=arguments[0];return z(e)?e:[e]}function Xl(e){return xi(e,4)}function Zl(e,t){return t=typeof t==`function`?t:n,xi(e,4,t)}function Ql(e){return xi(e,5)}function $l(e,t){return t=typeof t==`function`?t:n,xi(e,5,t)}function eu(e,t){return t==null||Ci(e,t,sd(t))}function tu(e,t){return e===t||e!==e&&t!==t}var nu=Oo(Vi),ru=Oo(function(e,t){return e>=t}),iu=Ji(function(){return arguments}())?Ji:function(e){return xu(e)&&vt.call(e,`callee`)&&!jt.call(e,`callee`)},z=Ue.isArray,au=hn?Xn(hn):Yi;function ou(e){return e!=null&&yu(e.length)&&!_u(e)}function su(e){return xu(e)&&ou(e)}function cu(e){return e===!0||e===!1||xu(e)&&Bi(e)==ee}var lu=Ut||Mf,uu=gn?Xn(gn):Xi;function du(e){return xu(e)&&e.nodeType===1&&!Au(e)}function fu(e){if(e==null)return!0;if(ou(e)&&(z(e)||typeof e==`string`||typeof e.splice==`function`||lu(e)||Iu(e)||iu(e)))return!e.length;var t=Yo(e);if(t==ie||t==de)return!e.size;if(ds(e))return!oa(e).length;for(var n in e)if(vt.call(e,n))return!1;return!0}function pu(e,t){return Zi(e,t)}function mu(e,t,r){r=typeof r==`function`?r:n;var i=r?r(e,t):n;return i===n?Zi(e,t,n,r):!!i}function hu(e){if(!xu(e))return!1;var t=Bi(e);return t==D||t==te||typeof e.message==`string`&&typeof e.name==`string`&&!Au(e)}function gu(e){return typeof e==`number`&&Kt(e)}function _u(e){if(!bu(e))return!1;var t=Bi(e);return t==ne||t==re||t==T||t==le}function vu(e){return typeof e==`number`&&e==V(e)}function yu(e){return typeof e==`number`&&e>-1&&e%1==0&&e<=g}function bu(e){var t=typeof e;return e!=null&&(t==`object`||t==`function`)}function xu(e){return typeof e==`object`&&!!e}var Su=_n?Xn(_n):$i;function Cu(e,t){return e===t||ea(e,t,Ko(t))}function wu(e,t,r){return r=typeof r==`function`?r:n,ea(e,t,Ko(t),r)}function Tu(e){return ku(e)&&e!=+e}function Eu(e){if(us(e))throw new ot(`Unsupported core-js use. Try https://npms.io/search?q=ponyfill.`);return ta(e)}function Du(e){return e===null}function Ou(e){return e==null}function ku(e){return typeof e==`number`||xu(e)&&Bi(e)==ae}function Au(e){if(!xu(e)||Bi(e)!=se)return!1;var t=kt(e);if(t===null)return!0;var n=vt.call(t,`constructor`)&&t.constructor;return typeof n==`function`&&n instanceof n&&_t.call(n)==St}var ju=vn?Xn(vn):na;function Mu(e){return vu(e)&&e>=-g&&e<=g}var Nu=yn?Xn(yn):ra;function Pu(e){return typeof e==`string`||!z(e)&&xu(e)&&Bi(e)==fe}function Fu(e){return typeof e==`symbol`||xu(e)&&Bi(e)==pe}var Iu=bn?Xn(bn):ia;function Lu(e){return e===n}function Ru(e){return xu(e)&&Yo(e)==he}function zu(e){return xu(e)&&Bi(e)==ge}var B=Oo(ca),Bu=Oo(function(e,t){return e<=t});function Vu(e){if(!e)return[];if(ou(e))return Pu(e)?_r(e):ao(e);if(Pt&&e[Pt])return cr(e[Pt]());var t=Yo(e);return(t==ie?lr:t==de?fr:Ed)(e)}function Hu(e){return e?(e=Wu(e),e===h||e===-1/0?(e<0?-1:1)*_:e===e?e:0):e===0?e:0}function V(e){var t=Hu(e),n=t%1;return t===t?n?t-n:t:0}function Uu(e){return e?bi(V(e),0,y):0}function Wu(e){if(typeof e==`number`)return e;if(Fu(e))return v;if(bu(e)){var t=typeof e.valueOf==`function`?e.valueOf():e;e=bu(t)?t+``:t}if(typeof e!=`string`)return e===0?e:+e;e=Yn(e);var n=$e.test(e);return n||tt.test(e)?on(e.slice(2),n?2:8):Qe.test(e)?v:+e}function Gu(e){return oo(e,cd(e))}function Ku(e){return e?bi(V(e),-g,g):e===0?e:0}function H(e){return e==null?``:Fa(e)}var qu=uo(function(e,t){if(ds(t)||ou(t)){oo(t,sd(t),e);return}for(var n in t)vt.call(t,n)&&pi(e,n,t[n])}),Ju=uo(function(e,t){oo(t,cd(t),e)}),U=uo(function(e,t,n,r){oo(t,cd(t),e,r)}),Yu=uo(function(e,t,n,r){oo(t,sd(t),e,r)}),Xu=Bo(yi);function Zu(e,t){var n=kr(e);return t==null?n:gi(n,t)}var Qu=N(function(e,t){e=lt(e);var r=-1,i=t.length,a=i>2?t[2]:n;for(a&&as(t[0],t[1],a)&&(i=1);++r<i;)for(var o=t[r],s=cd(o),c=-1,l=s.length;++c<l;){var u=s[c],d=e[u];(d===n||tu(d,ht[u])&&!vt.call(e,u))&&(e[u]=o[u])}return e}),$u=N(function(e){return e.push(n,Fo),xn(fd,n,e)});function W(e,t){return Ln(e,F(t,3),Fi)}function ed(e,t){return Ln(e,F(t,3),Ii)}function td(e,t){return e==null?e:Ni(e,F(t,3),cd)}function nd(e,t){return e==null?e:Pi(e,F(t,3),cd)}function G(e,t){return e&&Fi(e,F(t,3))}function K(e,t){return e&&Ii(e,F(t,3))}function q(e){return e==null?[]:Li(e,sd(e))}function rd(e){return e==null?[]:Li(e,cd(e))}function id(e,t,r){var i=e==null?n:Ri(e,t);return i===n?r:i}function J(e,t){return e!=null&&Qo(e,t,Hi)}function Y(e,t){return e!=null&&Qo(e,t,Ui)}var ad=So(function(e,t,n){t!=null&&typeof t.toString!=`function`&&(t=xt.call(t)),e[t]=n},df(hf)),od=So(function(e,t,n){t!=null&&typeof t.toString!=`function`&&(t=xt.call(t)),vt.call(e,t)?e[t].push(n):e[t]=[n]},F),X=N(qi);function sd(e){return ou(e)?ci(e):oa(e)}function cd(e){return ou(e)?ci(e,!0):sa(e)}function ld(e,t){var n={};return t=F(t,3),Fi(e,function(e,r,i){vi(n,t(e,r,i),e)}),n}function ud(e,t){var n={};return t=F(t,3),Fi(e,function(e,r,i){vi(n,r,t(e,r,i))}),n}var dd=uo(function(e,t,n){fa(e,t,n)}),fd=uo(function(e,t,n,r){fa(e,t,n,r)}),pd=Bo(function(e,t){var n={};if(e==null)return n;var r=!1;t=kn(t,function(t){return t=Ga(t,e),r||=t.length>1,t}),oo(e,Ho(e),n),r&&(n=xi(n,7,Io));for(var i=t.length;i--;)La(n,t[i]);return n});function md(e,t){return gd(e,Rl(F(t)))}var hd=Bo(function(e,t){return e==null?{}:ha(e,t)});function gd(e,t){if(e==null)return{};var n=kn(Ho(e),function(e){return[e]});return t=F(t),ga(e,n,function(e,n){return t(e,n[0])})}function _d(e,t,r){t=Ga(t,e);var i=-1,a=t.length;for(a||(a=1,e=n);++i<a;){var o=e==null?n:e[ks(t[i])];o===n&&(i=a,o=r),e=_u(o)?o.call(e):o}return e}function vd(e,t,n){return e==null?e:Ta(e,t,n)}function yd(e,t,r,i){return i=typeof i==`function`?i:n,e==null?e:Ta(e,t,r,i)}var bd=Mo(sd),xd=Mo(cd);function Sd(e,t,n){var r=z(e),i=r||lu(e)||Iu(e);if(t=F(t,4),n==null){var a=e&&e.constructor;n=i?r?new a:[]:bu(e)&&_u(a)?kr(kt(e)):{}}return(i?Cn:Fi)(e,function(e,r,i){return t(n,e,r,i)}),n}function Cd(e,t){return e==null||La(e,t)}function wd(e,t,n){return e==null?e:Ra(e,t,Wa(n))}function Td(e,t,r,i){return i=typeof i==`function`?i:n,e==null?e:Ra(e,t,Wa(r),i)}function Ed(e){return e==null?[]:Zn(e,sd(e))}function Dd(e){return e==null?[]:Zn(e,cd(e))}function Od(e,t,r){return r===n&&(r=t,t=n),r!==n&&(r=Wu(r),r=r===r?r:0),t!==n&&(t=Wu(t),t=t===t?t:0),bi(Wu(e),t,r)}function kd(e,t,r){return t=Hu(t),r===n?(r=t,t=0):r=Hu(r),e=Wu(e),Wi(e,t,r)}function Ad(e,t,r){if(r&&typeof r!=`boolean`&&as(e,t,r)&&(t=r=n),r===n&&(typeof t==`boolean`?(r=t,t=n):typeof e==`boolean`&&(r=e,e=n)),e===n&&t===n?(e=0,t=1):(e=Hu(e),t===n?(t=e,e=0):t=Hu(t)),e>t){var i=e;e=t,t=i}if(r||e%1||t%1){var a=rn();return en(e+a*(t-e+an(`1e-`+((a+``).length-1))),t)}return ba(e,t)}var jd=go(function(e,t,n){return t=t.toLowerCase(),e+(n?Md(t):t)});function Md(e){return of(H(e).toLowerCase())}function Nd(e){return e=H(e),e&&e.replace(rt,nr).replace(Gt,``)}function Pd(e,t,r){e=H(e),t=Fa(t);var i=e.length;r=r===n?i:bi(V(r),0,i);var a=r;return r-=t.length,r>=0&&e.slice(r,a)==t}function Fd(e){return e=H(e),e&&Ne.test(e)?e.replace(je,rr):e}function Id(e){return e=H(e),e&&Ve.test(e)?e.replace(Be,`\\$&`):e}var Ld=go(function(e,t,n){return e+(n?`-`:``)+t.toLowerCase()}),Rd=go(function(e,t,n){return e+(n?` `:``)+t.toLowerCase()}),zd=ho(`toLowerCase`);function Bd(e,t,n){e=H(e),t=V(t);var r=t?gr(e):0;if(!t||r>=t)return e;var i=(t-r)/2;return To(Vt(i),n)+e+To(Bt(i),n)}function Vd(e,t,n){e=H(e),t=V(t);var r=t?gr(e):0;return t&&r<t?e+To(t-r,n):e}function Hd(e,t,n){e=H(e),t=V(t);var r=t?gr(e):0;return t&&r<t?To(t-r,n)+e:e}function Ud(e,t,n){return n||t==null?t=0:t&&=+t,nn(H(e).replace(He,``),t||0)}function Wd(e,t,r){return t=(r?as(e,t,r):t===n)?1:V(t),Sa(H(e),t)}function Gd(){var e=arguments,t=H(e[0]);return e.length<3?t:t.replace(e[1],e[2])}var Kd=go(function(e,t,n){return e+(n?`_`:``)+t.toLowerCase()});function qd(e,t,r){return r&&typeof r!=`number`&&as(e,t,r)&&(t=r=n),r=r===n?y:r>>>0,r?(e=H(e),e&&(typeof t==`string`||t!=null&&!ju(t))&&(t=Fa(t),!t&&or(e))?qa(_r(e),0,r):e.split(t,r)):[]}var Jd=go(function(e,t,n){return e+(n?` `:``)+of(t)});function Yd(e,t,n){return e=H(e),n=n==null?0:bi(V(n),0,e.length),t=Fa(t),e.slice(n,n+t.length)==t}function Xd(e,t,r){var i=A.templateSettings;r&&as(e,t,r)&&(t=n),e=H(e),t=Yu({},t,i,Po);var a=Yu({},t.imports,i.imports,Po),o=sd(a),s=Zn(a,o);Cn(o,function(e){if(Je.test(e))throw new ot("Invalid `imports` option passed into `_.template`")});var c,l,u=0,d=t.interpolate||it,f=`__p += '`,p=ut((t.escape||it).source+`|`+d.source+`|`+(d===Ie?Xe:it).source+`|`+(t.evaluate||it).source+`|$`,`g`),m=`//# sourceURL=`+(vt.call(t,`sourceURL`)?(t.sourceURL+``).replace(/\s/g,` `):`lodash.templateSources[`+ ++Zt+`]`)+`
`;e.replace(p,function(t,n,r,i,a,o){return r||=i,f+=e.slice(u,o).replace(at,ir),n&&(c=!0,f+=`' +
__e(`+n+`) +
'`),a&&(l=!0,f+=`';
`+a+`;
__p += '`),r&&(f+=`' +
((__t = (`+r+`)) == null ? '' : __t) +
'`),u=o+t.length,t}),f+=`';
`;var h=vt.call(t,`variable`)&&t.variable;if(!h)f=`with (obj) {
`+f+`
}
`;else if(Je.test(h))throw new ot("Invalid `variable` option passed into `_.template`");f=(l?f.replace(De,``):f).replace(Oe,`$1`).replace(ke,`$1;`),f=`function(`+(h||`obj`)+`) {
`+(h?``:`obj || (obj = {});
`)+`var __t, __p = ''`+(c?`, __e = _.escape`:``)+(l?`, __j = Array.prototype.join;
function print() { __p += __j.call(arguments, '') }
`:`;
`)+f+`return __p
}`;var g=Z(function(){return st(o,m+`return `+f).apply(n,s)});if(g.source=f,hu(g))throw g;return g}function Zd(e){return H(e).toLowerCase()}function Qd(e){return H(e).toUpperCase()}function $d(e,t,r){if(e=H(e),e&&(r||t===n))return Yn(e);if(!e||!(t=Fa(t)))return e;var i=_r(e),a=_r(t);return qa(i,$n(i,a),er(i,a)+1).join(``)}function ef(e,t,r){if(e=H(e),e&&(r||t===n))return e.slice(0,vr(e)+1);if(!e||!(t=Fa(t)))return e;var i=_r(e);return qa(i,0,er(i,_r(t))+1).join(``)}function tf(e,t,r){if(e=H(e),e&&(r||t===n))return e.replace(He,``);if(!e||!(t=Fa(t)))return e;var i=_r(e);return qa(i,$n(i,_r(t))).join(``)}function nf(e,t){var r=30,i=`...`;if(bu(t)){var a=`separator`in t?t.separator:a;r=`length`in t?V(t.length):r,i=`omission`in t?Fa(t.omission):i}e=H(e);var o=e.length;if(or(e)){var s=_r(e);o=s.length}if(r>=o)return e;var c=r-gr(i);if(c<1)return i;var l=s?qa(s,0,c).join(``):e.slice(0,c);if(a===n)return l+i;if(s&&(c+=l.length-c),ju(a)){if(e.slice(c).search(a)){var u,d=l;for(a.global||(a=ut(a.source,H(Ze.exec(a))+`g`)),a.lastIndex=0;u=a.exec(d);)var f=u.index;l=l.slice(0,f===n?c:f)}}else if(e.indexOf(Fa(a),c)!=c){var p=l.lastIndexOf(a);p>-1&&(l=l.slice(0,p))}return l+i}function rf(e){return e=H(e),e&&Me.test(e)?e.replace(Ae,yr):e}var af=go(function(e,t,n){return e+(n?` `:``)+t.toUpperCase()}),of=ho(`toUpperCase`);function sf(e,t,r){return e=H(e),t=r?n:t,t===n?sr(e)?Sr(e):In(e):e.match(t)||[]}var Z=N(function(e,t){try{return xn(e,n,t)}catch(e){return hu(e)?e:new ot(e)}}),cf=Bo(function(e,t){return Cn(t,function(t){t=ks(t),vi(e,t,kl(e[t],e))}),e});function lf(e){var t=e==null?0:e.length,n=F();return e=t?kn(e,function(e){if(typeof e[1]!=`function`)throw new ft(r);return[n(e[0]),e[1]]}):[],N(function(n){for(var r=-1;++r<t;){var i=e[r];if(xn(i[0],this,n))return xn(i[1],this,n)}})}function uf(e){return Si(xi(e,1))}function df(e){return function(){return e}}function ff(e,t){return e==null||e!==e?t:e}var pf=bo(),mf=bo(!0);function hf(e){return e}function gf(e){return aa(typeof e==`function`?e:xi(e,1))}function _f(e){return ua(xi(e,1))}function vf(e,t){return da(e,xi(t,1))}var yf=N(function(e,t){return function(n){return qi(n,e,t)}}),bf=N(function(e,t){return function(n){return qi(e,n,t)}});function xf(e,t,n){var r=sd(t),i=Li(t,r);n==null&&(!bu(t)||!i.length&&r.length)&&(n=t,t=e,e=this,i=Li(t,sd(t)));var a=!(bu(n)&&`chain`in n)||!!n.chain,o=_u(e);return Cn(i,function(n){var r=t[n];e[n]=r,o&&(e.prototype[n]=function(){var t=this.__chain__;if(a||t){var n=e(this.__wrapped__);return(n.__actions__=ao(this.__actions__)).push({func:r,args:arguments,thisArg:e}),n.__chain__=t,n}return r.apply(e,An([this.value()],arguments))})}),e}function Sf(){return ln._===this&&(ln._=Ct),this}function Cf(){}function wf(e){return e=V(e),N(function(t){return pa(t,e)})}var Tf=wo(kn),Ef=wo(Tn),Q=wo(Nn);function Df(e){return os(e)?Un(ks(e)):_a(e)}function Of(e){return function(t){return e==null?n:Ri(e,t)}}var kf=Do(),Af=Do(!0);function jf(){return[]}function Mf(){return!1}function Nf(){return{}}function Pf(){return``}function Ff(){return!0}function If(e,t){if(e=V(e),e<1||e>g)return[];var n=y,r=en(e,y);t=F(t),e-=y;for(var i=qn(r,t);++n<e;)t(n);return i}function Lf(e){return z(e)?kn(e,ks):Fu(e)?[e]:ao(Os(H(e)))}function Rf(e){var t=++yt;return H(e)+t}var zf=Co(function(e,t){return e+t},0),Bf=Ao(`ceil`),$=Co(function(e,t){return e/t},1),Vf=Ao(`floor`);function Hf(e){return e&&e.length?ki(e,hf,Vi):n}function Uf(e,t){return e&&e.length?ki(e,F(t,2),Vi):n}function Wf(e){return Hn(e,hf)}function Gf(e,t){return Hn(e,F(t,2))}function Kf(e){return e&&e.length?ki(e,hf,ca):n}function qf(e,t){return e&&e.length?ki(e,F(t,2),ca):n}var Jf=Co(function(e,t){return e*t},1),Yf=Ao(`round`),Xf=Co(function(e,t){return e-t},0);function Zf(e){return e&&e.length?Kn(e,hf):0}function Qf(e,t){return e&&e.length?Kn(e,F(t,2)):0}return A.after=El,A.ary=Dl,A.assign=qu,A.assignIn=Ju,A.assignInWith=U,A.assignWith=Yu,A.at=Xu,A.before=Ol,A.bind=kl,A.bindAll=cf,A.bindKey=Al,A.castArray=Yl,A.chain=Hc,A.chunk=Ns,A.compact=Ps,A.concat=Fs,A.cond=lf,A.conforms=uf,A.constant=df,A.countBy=$c,A.create=Zu,A.curry=jl,A.curryRight=Ml,A.debounce=Nl,A.defaults=Qu,A.defaultsDeep=$u,A.defer=Pl,A.delay=Fl,A.difference=Is,A.differenceBy=Ls,A.differenceWith=Rs,A.drop=zs,A.dropRight=Bs,A.dropRightWhile=Vs,A.dropWhile=Hs,A.fill=Us,A.filter=tl,A.flatMap=il,A.flatMapDeep=al,A.flatMapDepth=ol,A.flatten=Ks,A.flattenDeep=qs,A.flattenDepth=Js,A.flip=Il,A.flow=pf,A.flowRight=mf,A.fromPairs=Ys,A.functions=q,A.functionsIn=rd,A.groupBy=ll,A.initial=Qs,A.intersection=$s,A.intersectionBy=ec,A.intersectionWith=tc,A.invert=ad,A.invertBy=od,A.invokeMap=dl,A.iteratee=gf,A.keyBy=fl,A.keys=sd,A.keysIn=cd,A.map=pl,A.mapKeys=ld,A.mapValues=ud,A.matches=_f,A.matchesProperty=vf,A.memoize=Ll,A.merge=dd,A.mergeWith=fd,A.method=yf,A.methodOf=bf,A.mixin=xf,A.negate=Rl,A.nthArg=wf,A.omit=pd,A.omitBy=md,A.once=zl,A.orderBy=ml,A.over=Tf,A.overArgs=Bl,A.overEvery=Ef,A.overSome=Q,A.partial=Vl,A.partialRight=Hl,A.partition=hl,A.pick=hd,A.pickBy=gd,A.property=Df,A.propertyOf=Of,A.pull=oc,A.pullAll=sc,A.pullAllBy=cc,A.pullAllWith=R,A.pullAt=lc,A.range=kf,A.rangeRight=Af,A.rearg=Ul,A.reject=vl,A.remove=uc,A.rest=Wl,A.reverse=dc,A.sampleSize=bl,A.set=vd,A.setWith=yd,A.shuffle=xl,A.slice=fc,A.sortBy=wl,A.sortedUniq=yc,A.sortedUniqBy=bc,A.split=qd,A.spread=Gl,A.tail=xc,A.take=Sc,A.takeRight=Cc,A.takeRightWhile=wc,A.takeWhile=Tc,A.tap=Uc,A.throttle=Kl,A.thru=Wc,A.toArray=Vu,A.toPairs=bd,A.toPairsIn=xd,A.toPath=Lf,A.toPlainObject=Gu,A.transform=Sd,A.unary=ql,A.union=Ec,A.unionBy=Dc,A.unionWith=Oc,A.uniq=kc,A.uniqBy=Ac,A.uniqWith=jc,A.unset=Cd,A.unzip=Mc,A.unzipWith=Nc,A.update=wd,A.updateWith=Td,A.values=Ed,A.valuesIn=Dd,A.without=Pc,A.words=sf,A.wrap=Jl,A.xor=Fc,A.xorBy=Ic,A.xorWith=Lc,A.zip=Rc,A.zipObject=zc,A.zipObjectDeep=Bc,A.zipWith=Vc,A.entries=bd,A.entriesIn=xd,A.extend=Ju,A.extendWith=U,xf(A,A),A.add=zf,A.attempt=Z,A.camelCase=jd,A.capitalize=Md,A.ceil=Bf,A.clamp=Od,A.clone=Xl,A.cloneDeep=Ql,A.cloneDeepWith=$l,A.cloneWith=Zl,A.conformsTo=eu,A.deburr=Nd,A.defaultTo=ff,A.divide=$,A.endsWith=Pd,A.eq=tu,A.escape=Fd,A.escapeRegExp=Id,A.every=el,A.find=nl,A.findIndex=Ws,A.findKey=W,A.findLast=rl,A.findLastIndex=Gs,A.findLastKey=ed,A.floor=Vf,A.forEach=sl,A.forEachRight=cl,A.forIn=td,A.forInRight=nd,A.forOwn=G,A.forOwnRight=K,A.get=id,A.gt=nu,A.gte=ru,A.has=J,A.hasIn=Y,A.head=Xs,A.identity=hf,A.includes=ul,A.indexOf=Zs,A.inRange=kd,A.invoke=X,A.isArguments=iu,A.isArray=z,A.isArrayBuffer=au,A.isArrayLike=ou,A.isArrayLikeObject=su,A.isBoolean=cu,A.isBuffer=lu,A.isDate=uu,A.isElement=du,A.isEmpty=fu,A.isEqual=pu,A.isEqualWith=mu,A.isError=hu,A.isFinite=gu,A.isFunction=_u,A.isInteger=vu,A.isLength=yu,A.isMap=Su,A.isMatch=Cu,A.isMatchWith=wu,A.isNaN=Tu,A.isNative=Eu,A.isNil=Ou,A.isNull=Du,A.isNumber=ku,A.isObject=bu,A.isObjectLike=xu,A.isPlainObject=Au,A.isRegExp=ju,A.isSafeInteger=Mu,A.isSet=Nu,A.isString=Pu,A.isSymbol=Fu,A.isTypedArray=Iu,A.isUndefined=Lu,A.isWeakMap=Ru,A.isWeakSet=zu,A.join=nc,A.kebabCase=Ld,A.last=rc,A.lastIndexOf=ic,A.lowerCase=Rd,A.lowerFirst=zd,A.lt=B,A.lte=Bu,A.max=Hf,A.maxBy=Uf,A.mean=Wf,A.meanBy=Gf,A.min=Kf,A.minBy=qf,A.stubArray=jf,A.stubFalse=Mf,A.stubObject=Nf,A.stubString=Pf,A.stubTrue=Ff,A.multiply=Jf,A.nth=ac,A.noConflict=Sf,A.noop=Cf,A.now=Tl,A.pad=Bd,A.padEnd=Vd,A.padStart=Hd,A.parseInt=Ud,A.random=Ad,A.reduce=gl,A.reduceRight=_l,A.repeat=Wd,A.replace=Gd,A.result=_d,A.round=Yf,A.runInContext=e,A.sample=yl,A.size=Sl,A.snakeCase=Kd,A.some=Cl,A.sortedIndex=pc,A.sortedIndexBy=mc,A.sortedIndexOf=hc,A.sortedLastIndex=gc,A.sortedLastIndexBy=_c,A.sortedLastIndexOf=vc,A.startCase=Jd,A.startsWith=Yd,A.subtract=Xf,A.sum=Zf,A.sumBy=Qf,A.template=Xd,A.times=If,A.toFinite=Hu,A.toInteger=V,A.toLength=Uu,A.toLower=Zd,A.toNumber=Wu,A.toSafeInteger=Ku,A.toString=H,A.toUpper=Qd,A.trim=$d,A.trimEnd=ef,A.trimStart=tf,A.truncate=nf,A.unescape=rf,A.uniqueId=Rf,A.upperCase=af,A.upperFirst=of,A.each=sl,A.eachRight=cl,A.first=Xs,xf(A,function(){var e={};return Fi(A,function(t,n){vt.call(A.prototype,n)||(e[n]=t)}),e}(),{chain:!1}),A.VERSION=`4.18.1`,Cn([`bind`,`bindKey`,`curry`,`curryRight`,`partial`,`partialRight`],function(e){A[e].placeholder=A}),Cn([`drop`,`take`],function(e,t){j.prototype[e]=function(r){r=r===n?1:Yt(V(r),0);var i=this.__filtered__&&!t?new j(this):this.clone();return i.__filtered__?i.__takeCount__=en(r,i.__takeCount__):i.__views__.push({size:en(r,y),type:e+(i.__dir__<0?`Right`:``)}),i},j.prototype[e+`Right`]=function(t){return this.reverse()[e](t).reverse()}}),Cn([`filter`,`map`,`takeWhile`],function(e,t){var n=t+1,r=n==1||n==3;j.prototype[e]=function(e){var t=this.clone();return t.__iteratees__.push({iteratee:F(e,3),type:n}),t.__filtered__=t.__filtered__||r,t}}),Cn([`head`,`last`],function(e,t){var n=`take`+(t?`Right`:``);j.prototype[e]=function(){return this[n](1).value()[0]}}),Cn([`initial`,`tail`],function(e,t){var n=`drop`+(t?``:`Right`);j.prototype[e]=function(){return this.__filtered__?new j(this):this[n](1)}}),j.prototype.compact=function(){return this.filter(hf)},j.prototype.find=function(e){return this.filter(e).head()},j.prototype.findLast=function(e){return this.reverse().find(e)},j.prototype.invokeMap=N(function(e,t){return typeof e==`function`?new j(this):this.map(function(n){return qi(n,e,t)})}),j.prototype.reject=function(e){return this.filter(Rl(F(e)))},j.prototype.slice=function(e,t){e=V(e);var r=this;return r.__filtered__&&(e>0||t<0)?new j(r):(e<0?r=r.takeRight(-e):e&&(r=r.drop(e)),t!==n&&(t=V(t),r=t<0?r.dropRight(-t):r.take(t-e)),r)},j.prototype.takeRightWhile=function(e){return this.reverse().takeWhile(e).reverse()},j.prototype.toArray=function(){return this.take(y)},Fi(j.prototype,function(e,t){var r=/^(?:filter|find|map|reject)|While$/.test(t),i=/^(?:head|last)$/.test(t),a=A[i?`take`+(t==`last`?`Right`:``):t],o=i||/^find/.test(t);a&&(A.prototype[t]=function(){var t=this.__wrapped__,s=i?[1]:arguments,c=t instanceof j,l=s[0],u=c||z(t),d=function(e){var t=a.apply(A,An([e],s));return i&&f?t[0]:t};u&&r&&typeof l==`function`&&l.length!=1&&(c=u=!1);var f=this.__chain__,p=!!this.__actions__.length,m=o&&!f,h=c&&!p;if(!o&&u){t=h?t:new j(this);var g=e.apply(t,s);return g.__actions__.push({func:Wc,args:[d],thisArg:n}),new jr(g,f)}return m&&h?e.apply(this,s):(g=this.thru(d),m?i?g.value()[0]:g.value():g)})}),Cn([`pop`,`push`,`shift`,`sort`,`splice`,`unshift`],function(e){var t=pt[e],n=/^(?:push|sort|unshift)$/.test(e)?`tap`:`thru`,r=/^(?:pop|shift)$/.test(e);A.prototype[e]=function(){var e=arguments;if(r&&!this.__chain__){var i=this.value();return t.apply(z(i)?i:[],e)}return this[n](function(n){return t.apply(z(n)?n:[],e)})}}),Fi(j.prototype,function(e,t){var n=A[t];if(n){var r=n.name+``;vt.call(Wn,r)||(Wn[r]=[]),Wn[r].push({name:t,func:n})}}),Wn[xo(n,s).name]=[{name:`wrapper`,func:n}],j.prototype.clone=Mr,j.prototype.reverse=Nr,j.prototype.value=Pr,A.prototype.at=Gc,A.prototype.chain=Kc,A.prototype.commit=qc,A.prototype.next=Jc,A.prototype.plant=Xc,A.prototype.reverse=Zc,A.prototype.toJSON=A.prototype.valueOf=A.prototype.value=Qc,A.prototype.first=A.prototype.head,Pt&&(A.prototype[Pt]=Yc),A})();typeof define==`function`&&typeof define.amd==`object`&&define.amd?(ln._=Cr,define(function(){return Cr})):dn?((dn.exports=Cr)._=Cr,un._=Cr):ln._=Cr}).call(e)})),v=c(f(),1),y=g(),b=_(),x=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),S=o(((e,t)=>{t.exports=x()})),C=c(S(),1);function w(e){if(e.sheet)return e.sheet;for(var t=0;t<document.styleSheets.length;t++)if(document.styleSheets[t].ownerNode===e)return document.styleSheets[t]}function T(e){var t=document.createElement(`style`);return t.setAttribute(`data-emotion`,e.key),e.nonce!==void 0&&t.setAttribute(`nonce`,e.nonce),t.appendChild(document.createTextNode(``)),t.setAttribute(`data-s`,``),t}var ee=function(){function e(e){var t=this;this._insertTag=function(e){var n=t.tags.length===0?t.insertionPoint?t.insertionPoint.nextSibling:t.prepend?t.container.firstChild:t.before:t.tags[t.tags.length-1].nextSibling;t.container.insertBefore(e,n),t.tags.push(e)},this.isSpeedy=e.speedy===void 0||e.speedy,this.tags=[],this.ctr=0,this.nonce=e.nonce,this.key=e.key,this.container=e.container,this.prepend=e.prepend,this.insertionPoint=e.insertionPoint,this.before=null}var t=e.prototype;return t.hydrate=function(e){e.forEach(this._insertTag)},t.insert=function(e){this.ctr%(this.isSpeedy?65e3:1)==0&&this._insertTag(T(this));var t=this.tags[this.tags.length-1];if(this.isSpeedy){var n=w(t);try{n.insertRule(e,n.cssRules.length)}catch{}}else t.appendChild(document.createTextNode(e));this.ctr++},t.flush=function(){this.tags.forEach(function(e){return e.parentNode?.removeChild(e)}),this.tags=[],this.ctr=0},e}(),E=`-ms-`,te=`-moz-`,D=`-webkit-`,ne=`comm`,re=`rule`,ie=`decl`,ae=`@import`,oe=`@keyframes`,se=`@layer`,ce=Math.abs,le=String.fromCharCode,ue=Object.assign;function de(e,t){return ge(e,0)^45?(((t<<2^ge(e,0))<<2^ge(e,1))<<2^ge(e,2))<<2^ge(e,3):0}function fe(e){return e.trim()}function pe(e,t){return(e=t.exec(e))?e[0]:e}function me(e,t,n){return e.replace(t,n)}function he(e,t){return e.indexOf(t)}function ge(e,t){return e.charCodeAt(t)|0}function _e(e,t,n){return e.slice(t,n)}function ve(e){return e.length}function ye(e){return e.length}function be(e,t){return t.push(e),e}function xe(e,t){return e.map(t).join(``)}var Se=1,O=1,Ce=0,we=0,Te=0,Ee=``;function De(e,t,n,r,i,a,o){return{value:e,root:t,parent:n,type:r,props:i,children:a,line:Se,column:O,length:o,return:``}}function Oe(e,t){return ue(De(``,null,null,``,null,null,0),e,{length:-e.length},t)}function ke(){return Te}function Ae(){return Te=we>0?ge(Ee,--we):0,O--,Te===10&&(O=1,Se--),Te}function je(){return Te=we<Ce?ge(Ee,we++):0,O++,Te===10&&(O=1,Se++),Te}function Me(){return ge(Ee,we)}function Ne(){return we}function Pe(e,t){return _e(Ee,e,t)}function Fe(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function Ie(e){return Se=O=1,Ce=ve(Ee=e),we=0,[]}function Le(e){return Ee=``,e}function Re(e){return fe(Pe(we-1,Ve(e===91?e+2:e===40?e+1:e)))}function ze(e){for(;(Te=Me())&&Te<33;)je();return Fe(e)>2||Fe(Te)>3?``:` `}function Be(e,t){for(;--t&&je()&&!(Te<48||Te>102||Te>57&&Te<65||Te>70&&Te<97););return Pe(e,Ne()+(t<6&&Me()==32&&je()==32))}function Ve(e){for(;je();)switch(Te){case e:return we;case 34:case 39:e!==34&&e!==39&&Ve(Te);break;case 40:e===41&&Ve(e);break;case 92:je()}return we}function He(e,t){for(;je()&&e+Te!==57&&(e+Te!==84||Me()!==47););return`/*`+Pe(t,we-1)+`*`+le(e===47?e:je())}function Ue(e){for(;!Fe(Me());)je();return Pe(e,we)}function We(e){return Le(Ge(``,null,null,null,[``],e=Ie(e),0,[0],e))}function Ge(e,t,n,r,i,a,o,s,c){for(var l=0,u=0,d=o,f=0,p=0,m=0,h=1,g=1,_=1,v=0,y=``,b=i,x=a,S=r,C=y;g;)switch(m=v,v=je()){case 40:if(m!=108&&ge(C,d-1)==58){he(C+=me(Re(v),`&`,`&\f`),`&\f`)!=-1&&(_=-1);break}case 34:case 39:case 91:C+=Re(v);break;case 9:case 10:case 13:case 32:C+=ze(m);break;case 92:C+=Be(Ne()-1,7);continue;case 47:switch(Me()){case 42:case 47:be(qe(He(je(),Ne()),t,n),c);break;default:C+=`/`}break;case 123*h:s[l++]=ve(C)*_;case 125*h:case 59:case 0:switch(v){case 0:case 125:g=0;case 59+u:_==-1&&(C=me(C,/\f/g,``)),p>0&&ve(C)-d&&be(p>32?Je(C+`;`,r,n,d-1):Je(me(C,` `,``)+`;`,r,n,d-2),c);break;case 59:C+=`;`;default:if(be(S=Ke(C,t,n,l,u,i,s,y,b=[],x=[],d),a),v===123){if(u===0)Ge(C,t,S,S,b,a,d,s,x);else switch(f===99&&ge(C,3)===110?100:f){case 100:case 108:case 109:case 115:Ge(e,S,S,r&&be(Ke(e,S,S,0,0,i,s,y,i,b=[],d),x),i,x,d,s,r?b:x);break;default:Ge(C,S,S,S,[``],x,0,s,x)}}}l=u=p=0,h=_=1,y=C=``,d=o;break;case 58:d=1+ve(C),p=m;default:if(h<1){if(v==123)--h;else if(v==125&&h++==0&&Ae()==125)continue}switch(C+=le(v),v*h){case 38:_=u>0?1:(C+=`\f`,-1);break;case 44:s[l++]=(ve(C)-1)*_,_=1;break;case 64:Me()===45&&(C+=Re(je())),f=Me(),u=d=ve(y=C+=Ue(Ne())),v++;break;case 45:m===45&&ve(C)==2&&(h=0)}}return a}function Ke(e,t,n,r,i,a,o,s,c,l,u){for(var d=i-1,f=i===0?a:[``],p=ye(f),m=0,h=0,g=0;m<r;++m)for(var _=0,v=_e(e,d+1,d=ce(h=o[m])),y=e;_<p;++_)(y=fe(h>0?f[_]+` `+v:me(v,/&\f/g,f[_])))&&(c[g++]=y);return De(e,t,n,i===0?re:s,c,l,u)}function qe(e,t,n){return De(e,t,n,ne,le(ke()),_e(e,2,-2),0)}function Je(e,t,n,r){return De(e,t,n,ie,_e(e,0,r),_e(e,r+1,-1),r)}function Ye(e,t){for(var n=``,r=ye(e),i=0;i<r;i++)n+=t(e[i],i,e,t)||``;return n}function Xe(e,t,n,r){switch(e.type){case se:if(e.children.length)break;case ae:case ie:return e.return=e.return||e.value;case ne:return``;case oe:return e.return=e.value+`{`+Ye(e.children,r)+`}`;case re:e.value=e.props.join(`,`)}return ve(n=Ye(e.children,r))?e.return=e.value+`{`+n+`}`:``}function Ze(e){var t=ye(e);return function(n,r,i,a){for(var o=``,s=0;s<t;s++)o+=e[s](n,r,i,a)||``;return o}}function Qe(e){return function(t){t.root||(t=t.return)&&e(t)}}function $e(e){var t=Object.create(null);return function(n){return t[n]===void 0&&(t[n]=e(n)),t[n]}}var et=function(e,t,n){for(var r=0,i=0;r=i,i=Me(),r===38&&i===12&&(t[n]=1),!Fe(i);)je();return Pe(e,we)},tt=function(e,t){var n=-1,r=44;do switch(Fe(r)){case 0:r===38&&Me()===12&&(t[n]=1),e[n]+=et(we-1,t,n);break;case 2:e[n]+=Re(r);break;case 4:if(r===44){e[++n]=Me()===58?`&\f`:``,t[n]=e[n].length;break}default:e[n]+=le(r)}while(r=je());return e},nt=function(e,t){return Le(tt(Ie(e),t))},rt=new WeakMap,it=function(e){if(!(e.type!==`rule`||!e.parent||e.length<1)){for(var t=e.value,n=e.parent,r=e.column===n.column&&e.line===n.line;n.type!==`rule`;)if(n=n.parent,!n)return;if((e.props.length!==1||t.charCodeAt(0)===58||rt.get(n))&&!r){rt.set(e,!0);for(var i=[],a=nt(t,i),o=n.props,s=0,c=0;s<a.length;s++)for(var l=0;l<o.length;l++,c++)e.props[c]=i[s]?a[s].replace(/&\f/g,o[l]):o[l]+` `+a[s]}}},at=function(e){if(e.type===`decl`){var t=e.value;t.charCodeAt(0)===108&&t.charCodeAt(2)===98&&(e.return=``,e.value=``)}};function ot(e,t){switch(de(e,t)){case 5103:return D+`print-`+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 6391:case 5879:case 5623:case 6135:case 4599:case 4855:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:return D+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return D+e+te+e+E+e+e;case 6828:case 4268:return D+e+E+e+e;case 6165:return D+e+E+`flex-`+e+e;case 5187:return D+e+me(e,/(\w+).+(:[^]+)/,D+`box-$1$2`+E+`flex-$1$2`)+e;case 5443:return D+e+E+`flex-item-`+me(e,/flex-|-self/,``)+e;case 4675:return D+e+E+`flex-line-pack`+me(e,/align-content|flex-|-self/,``)+e;case 5548:return D+e+E+me(e,`shrink`,`negative`)+e;case 5292:return D+e+E+me(e,`basis`,`preferred-size`)+e;case 6060:return D+`box-`+me(e,`-grow`,``)+D+e+E+me(e,`grow`,`positive`)+e;case 4554:return D+me(e,/([^-])(transform)/g,`$1`+D+`$2`)+e;case 6187:return me(me(me(e,/(zoom-|grab)/,D+`$1`),/(image-set)/,D+`$1`),e,``)+e;case 5495:case 3959:return me(e,/(image-set\([^]*)/,D+"$1$`$1");case 4968:return me(me(e,/(.+:)(flex-)?(.*)/,D+`box-pack:$3`+E+`flex-pack:$3`),/s.+-b[^;]+/,`justify`)+D+e+e;case 4095:case 3583:case 4068:case 2532:return me(e,/(.+)-inline(.+)/,D+`$1$2`)+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(ve(e)-1-t>6)switch(ge(e,t+1)){case 109:if(ge(e,t+4)!==45)break;case 102:return me(e,/(.+:)(.+)-([^]+)/,`$1`+D+`$2-$3$1`+te+(ge(e,t+3)==108?`$3`:`$2-$3`))+e;case 115:return~he(e,`stretch`)?ot(me(e,`stretch`,`fill-available`),t)+e:e}break;case 4949:if(ge(e,t+1)!==115)break;case 6444:switch(ge(e,ve(e)-3-(~he(e,`!important`)&&10))){case 107:return me(e,`:`,`:`+D)+e;case 101:return me(e,/(.+:)([^;!]+)(;|!.+)?/,`$1`+D+(ge(e,14)===45?`inline-`:``)+`box$3$1`+D+`$2$3$1`+E+`$2box$3`)+e}break;case 5936:switch(ge(e,t+11)){case 114:return D+e+E+me(e,/[svh]\w+-[tblr]{2}/,`tb`)+e;case 108:return D+e+E+me(e,/[svh]\w+-[tblr]{2}/,`tb-rl`)+e;case 45:return D+e+E+me(e,/[svh]\w+-[tblr]{2}/,`lr`)+e}return D+e+E+e+e}return e}var st=[function(e,t,n,r){if(e.length>-1&&!e.return)switch(e.type){case ie:e.return=ot(e.value,e.length);break;case oe:return Ye([Oe(e,{value:me(e.value,`@`,`@`+D)})],r);case re:if(e.length)return xe(e.props,function(t){switch(pe(t,/(::plac\w+|:read-\w+)/)){case`:read-only`:case`:read-write`:return Ye([Oe(e,{props:[me(t,/:(read-\w+)/,`:`+te+`$1`)]})],r);case`::placeholder`:return Ye([Oe(e,{props:[me(t,/:(plac\w+)/,`:`+D+`input-$1`)]}),Oe(e,{props:[me(t,/:(plac\w+)/,`:`+te+`$1`)]}),Oe(e,{props:[me(t,/:(plac\w+)/,E+`input-$1`)]})],r)}return``})}}],ct=function(e){var t=e.key;if(t===`css`){var n=document.querySelectorAll(`style[data-emotion]:not([data-s])`);Array.prototype.forEach.call(n,function(e){e.getAttribute(`data-emotion`).indexOf(` `)!==-1&&(document.head.appendChild(e),e.setAttribute(`data-s`,``))})}var r=e.stylisPlugins||st,i={},a,o=[];a=e.container||document.head,Array.prototype.forEach.call(document.querySelectorAll(`style[data-emotion^="`+t+` "]`),function(e){for(var t=e.getAttribute(`data-emotion`).split(` `),n=1;n<t.length;n++)i[t[n]]=!0;o.push(e)});var s,c=[it,at],l,u=[Xe,Qe(function(e){l.insert(e)})],d=Ze(c.concat(r,u)),f=function(e){return Ye(We(e),d)};s=function(e,t,n,r){l=n,f(e?e+`{`+t.styles+`}`:t.styles),r&&(p.inserted[t.name]=!0)};var p={key:t,sheet:new ee({key:t,container:a,nonce:e.nonce,speedy:e.speedy,prepend:e.prepend,insertionPoint:e.insertionPoint}),nonce:e.nonce,inserted:i,registered:{},insert:s};return p.sheet.hydrate(o),p};function lt(e,t,n){var r=``;return n.split(` `).forEach(function(n){e[n]===void 0?n&&(r+=n+` `):t.push(e[n]+`;`)}),r}var ut=function(e,t,n){var r=e.key+`-`+t.name;n===!1&&e.registered[r]===void 0&&(e.registered[r]=t.styles)},dt=function(e,t,n){ut(e,t,n);var r=e.key+`-`+t.name;if(e.inserted[t.name]===void 0){var i=t;do e.insert(t===i?`.`+r:``,i,e.sheet,!0),i=i.next;while(i!==void 0)}};function ft(e){for(var t=0,n,r=0,i=e.length;i>=4;++r,i-=4)n=e.charCodeAt(r)&255|(e.charCodeAt(++r)&255)<<8|(e.charCodeAt(++r)&255)<<16|(e.charCodeAt(++r)&255)<<24,n=(n&65535)*1540483477+((n>>>16)*59797<<16),n^=n>>>24,t=(n&65535)*1540483477+((n>>>16)*59797<<16)^(t&65535)*1540483477+((t>>>16)*59797<<16);switch(i){case 3:t^=(e.charCodeAt(r+2)&255)<<16;case 2:t^=(e.charCodeAt(r+1)&255)<<8;case 1:t^=e.charCodeAt(r)&255,t=(t&65535)*1540483477+((t>>>16)*59797<<16)}return t^=t>>>13,t=(t&65535)*1540483477+((t>>>16)*59797<<16),((t^t>>>15)>>>0).toString(36)}var pt={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1},mt=/[A-Z]|^ms/g,ht=/_EMO_([^_]+?)_([^]*?)_EMO_/g,gt=function(e){return e.charCodeAt(1)===45},_t=function(e){return e!=null&&typeof e!=`boolean`},vt=$e(function(e){return gt(e)?e:e.replace(mt,`-$&`).toLowerCase()}),yt=function(e,t){switch(e){case`animation`:case`animationName`:if(typeof t==`string`)return t.replace(ht,function(e,t,n){return Ct={name:t,styles:n,next:Ct},t})}return pt[e]!==1&&!gt(e)&&typeof t==`number`&&t!==0?t+`px`:t};function bt(e,t,n){if(n==null)return``;var r=n;if(r.__emotion_styles!==void 0)return r;switch(typeof n){case`boolean`:return``;case`object`:var i=n;if(i.anim===1)return Ct={name:i.name,styles:i.styles,next:Ct},i.name;var a=n;if(a.styles!==void 0){var o=a.next;if(o!==void 0)for(;o!==void 0;)Ct={name:o.name,styles:o.styles,next:Ct},o=o.next;return a.styles+`;`}return xt(e,t,n);case`function`:if(e!==void 0){var s=Ct,c=n(e);return Ct=s,bt(e,t,c)}}var l=n;if(t==null)return l;var u=t[l];return u===void 0?l:u}function xt(e,t,n){var r=``;if(Array.isArray(n))for(var i=0;i<n.length;i++)r+=bt(e,t,n[i])+`;`;else for(var a in n){var o=n[a];if(typeof o!=`object`){var s=o;t!=null&&t[s]!==void 0?r+=a+`{`+t[s]+`}`:_t(s)&&(r+=vt(a)+`:`+yt(a,s)+`;`)}else if(Array.isArray(o)&&typeof o[0]==`string`&&(t==null||t[o[0]]===void 0))for(var c=0;c<o.length;c++)_t(o[c])&&(r+=vt(a)+`:`+yt(a,o[c])+`;`);else{var l=bt(e,t,o);switch(a){case`animation`:case`animationName`:r+=vt(a)+`:`+l+`;`;break;default:r+=a+`{`+l+`}`}}}return r}var St=/label:\s*([^\s;{]+)\s*(;|$)/g,Ct;function wt(e,t,n){if(e.length===1&&typeof e[0]==`object`&&e[0]!==null&&e[0].styles!==void 0)return e[0];var r=!0,i=``;Ct=void 0;var a=e[0];a==null||a.raw===void 0?(r=!1,i+=bt(n,t,a)):i+=a[0];for(var o=1;o<e.length;o++)i+=bt(n,t,e[o]),r&&(i+=a[o]);St.lastIndex=0;for(var s=``,c;(c=St.exec(i))!==null;)s+=`-`+c[1];return{name:ft(i)+s,styles:i,next:Ct}}function Tt(e){return{type:`auth`,access_token:e}}function Et(){return{type:`supported_features`,id:1,features:{coalesce_messages:1}}}function Dt(){return{type:`get_states`}}function Ot(){return{type:`get_config`}}function kt(){return{type:`get_services`}}function At(){return{type:`auth/current_user`}}function jt(e,t,n,r,i){let a={type:`call_service`,domain:e,service:t,target:r,return_response:i};return n&&(a.service_data=n),a}function Mt(e){let t={type:`subscribe_events`};return e&&(t.event_type=e),t}function Nt(e){return{type:`unsubscribe_events`,subscription:e}}function Pt(){return{type:`ping`}}function Ft(e,t){return{type:`result`,success:!1,error:{code:e,message:t}}}function It(e){let t={},n=e.split(`&`);for(let e=0;e<n.length;e++){let r=n[e].split(`=`),i=decodeURIComponent(r[0]);t[i]=r.length>1?decodeURIComponent(r[1]):void 0}return t}var Lt=(e,t,n=!1)=>{let r;return function(...i){let a=this,o=()=>{r=void 0,n||e.apply(a,i)},s=n&&!r;clearTimeout(r),r=setTimeout(o,t),s&&e.apply(a,i)}},Rt=(e,t,n,r)=>{let[i,a,o]=e.split(`.`,3);return Number(i)>t||Number(i)===t&&(r===void 0?Number(a)>=n:Number(a)>n)||r!==void 0&&Number(i)===t&&Number(a)===n&&Number(o)>=r},zt=1e4,Bt=`auth_invalid`,Vt=`auth_ok`;function Ht(e){if(!e.auth)throw 4;let t=e.auth,n=t.expired?t.refreshAccessToken().then(()=>{n=void 0},()=>{n=void 0}):void 0,r=t.wsUrl,i=e.connectTimeout??zt;function a(e,o,s){let c=new WebSocket(r),l=!1,u=i>0?setTimeout(()=>{c.close()},i):void 0,d=()=>{u!==void 0&&clearTimeout(u)},f=()=>{if(d(),c.removeEventListener(`close`,f),l){s(2);return}if(e===0){s(1);return}let t=e===-1?-1:e-1;setTimeout(()=>a(t,o,s),1e3)},p=async e=>{d();try{t.expired&&await(n||t.refreshAccessToken()),c.send(JSON.stringify(Tt(t.accessToken)))}catch(e){l=e===2,c.close()}},m=async e=>{let t=JSON.parse(e.data);switch(t.type){case Bt:l=!0,c.close();break;case Vt:c.removeEventListener(`open`,p),c.removeEventListener(`message`,m),c.removeEventListener(`close`,f),c.removeEventListener(`error`,f),c.haVersion=t.ha_version,Rt(c.haVersion,2022,9)&&c.send(JSON.stringify(Et())),o(c)}};c.addEventListener(`open`,p),c.addEventListener(`message`,m),c.addEventListener(`close`,f),c.addEventListener(`error`,f)}return new Promise((t,n)=>a(e.setupRetry,t,n))}var Ut=class{constructor(e,t){this._handleMessage=e=>{let t=JSON.parse(e.data);Array.isArray(t)||(t=[t]),t.forEach(e=>{let t=this.commands.get(e.id);switch(e.type){case`event`:t?t.callback(e.event):(console.warn(`Received event for unknown subscription ${e.id}. Unsubscribing.`),this.sendMessagePromise(Nt(e.id)).catch(e=>{}));break;case`result`:t&&(e.success?(t.resolve(e.result),`subscribe`in t||this.commands.delete(e.id)):(t.reject(e.error),this.commands.delete(e.id)));break;case`pong`:t?(t.resolve(),this.commands.delete(e.id)):console.warn(`Received unknown pong response ${e.id}`)}})},this._handleClose=async()=>{let e=this.commands;if(this.commandId=1,this.oldSubscriptions=this.commands,this.commands=new Map,this.socket=void 0,e.forEach(e=>{`subscribe`in e||e.reject(Ft(3,`Connection lost`))}),this.closeRequested)return;this.fireEvent(`disconnected`);let t=Object.assign(Object.assign({},this.options),{setupRetry:0}),n=e=>{setTimeout(async()=>{if(!this.closeRequested)try{let e=await t.createSocket(t);this._setSocket(e)}catch(t){if(this._queuedMessages){let e=this._queuedMessages;this._queuedMessages=void 0;for(let t of e)t.reject&&t.reject(3)}t===2?this.fireEvent(`reconnect-error`,t):n(e+1)}},Math.min(e,5)*1e3)};this.suspendReconnectPromise&&(await this.suspendReconnectPromise,this.suspendReconnectPromise=void 0,this._queuedMessages=[]),n(0)},this.options=t,this.commandId=2,this.commands=new Map,this.eventListeners=new Map,this.closeRequested=!1,this._setSocket(e)}get connected(){return this.socket!==void 0&&this.socket.readyState==this.socket.OPEN}_setSocket(e){this.socket=e,this.haVersion=e.haVersion,e.addEventListener(`message`,this._handleMessage),e.addEventListener(`close`,this._handleClose);let t=this.oldSubscriptions;t&&(this.oldSubscriptions=void 0,t.forEach(e=>{`subscribe`in e&&e.subscribe&&e.subscribe().then(t=>{e.unsubscribe=t,e.resolve()})}));let n=this._queuedMessages;if(n){this._queuedMessages=void 0;for(let e of n)e.resolve()}this.fireEvent(`ready`)}addEventListener(e,t){let n=this.eventListeners.get(e);n||(n=[],this.eventListeners.set(e,n)),n.push(t)}removeEventListener(e,t){let n=this.eventListeners.get(e);if(!n)return;let r=n.indexOf(t);r!==-1&&n.splice(r,1)}fireEvent(e,t){(this.eventListeners.get(e)||[]).forEach(e=>e(this,t))}suspendReconnectUntil(e){this.suspendReconnectPromise=e}suspend(){if(!this.suspendReconnectPromise)throw Error(`Suspend promise not set`);this.socket&&this.socket.close()}reconnect(e=!1){if(this.socket){if(!e){this.socket.close();return}this.socket.removeEventListener(`message`,this._handleMessage),this.socket.removeEventListener(`close`,this._handleClose),this.socket.close(),this._handleClose()}}close(){this.closeRequested=!0,this.socket&&this.socket.close()}async subscribeEvents(e,t){return this.subscribeMessage(e,Mt(t))}ping(){return this.sendMessagePromise(Pt())}sendMessage(e,t){if(!this.connected)throw 3;if(this._queuedMessages){if(t)throw Error(`Cannot queue with commandId`);this._queuedMessages.push({resolve:()=>this.sendMessage(e)});return}t||=this._genCmdId(),e.id=t,this.socket.send(JSON.stringify(e))}sendMessagePromise(e){return new Promise((t,n)=>{if(this._queuedMessages){this._queuedMessages.push({reject:n,resolve:async()=>{try{t(await this.sendMessagePromise(e))}catch(e){n(e)}}});return}let r=this._genCmdId();this.commands.set(r,{resolve:t,reject:n}),this.sendMessage(e,r)})}async subscribeMessage(e,t,n){if(this._queuedMessages&&await new Promise((e,t)=>{this._queuedMessages.push({resolve:e,reject:t})}),n?.preCheck&&!await n.preCheck())throw Error(`Pre-check failed`);let r;return await new Promise((i,a)=>{let o=this._genCmdId();r={resolve:i,reject:a,callback:e,subscribe:n?.resubscribe===!1?void 0:()=>this.subscribeMessage(e,t,n),unsubscribe:async()=>{this.connected&&await this.sendMessagePromise(Nt(o)),this.commands.delete(o)}},this.commands.set(o,r);try{this.sendMessage(t,o)}catch{}}),()=>r.unsubscribe()}_genCmdId(){return++this.commandId}},Wt=()=>`${location.protocol}//${location.host}/`,Gt=e=>e*1e3+Date.now();function Kt(){let{protocol:e,host:t,pathname:n,search:r}=location;return`${e}//${t}${n}${r}`}function qt(e,t,n,r){let i=`${e}/auth/authorize?response_type=code&redirect_uri=${encodeURIComponent(n)}`;return t!==null&&(i+=`&client_id=${encodeURIComponent(t)}`),r&&(i+=`&state=${encodeURIComponent(r)}`),i}function Jt(e,t,n,r){n+=(n.includes(`?`)?`&`:`?`)+`auth_callback=1`,document.location.href=qt(e,t,n,r)}async function Yt(e,t,n){let r=typeof location<`u`&&location;if(r&&r.protocol===`https:`){let t=document.createElement(`a`);if(t.href=e,t.protocol===`http:`&&t.hostname!==`localhost`)throw 5}let i=new FormData;t!==null&&i.append(`client_id`,t),Object.keys(n).forEach(e=>{i.append(e,n[e])});let a=await fetch(`${e}/auth/token`,{method:`POST`,credentials:`same-origin`,body:i});if(!a.ok)throw a.status===400||a.status===403?2:Error(`Unable to fetch tokens`);let o=await a.json();return o.hassUrl=e,o.clientId=t,o.expires=Gt(o.expires_in),o}function Xt(e,t,n){return Yt(e,t,{code:n,grant_type:`authorization_code`})}function Zt(e){return btoa(JSON.stringify(e))}function Qt(e){return JSON.parse(atob(e))}var $t=class{constructor(e,t){this.data=e,this._saveTokens=t}get wsUrl(){return`ws${this.data.hassUrl.substr(4)}/api/websocket`}get accessToken(){return this.data.access_token}get expired(){return Date.now()>this.data.expires}async refreshAccessToken(){if(!this.data.refresh_token)throw Error(`No refresh_token`);let e=await Yt(this.data.hassUrl,this.data.clientId,{grant_type:`refresh_token`,refresh_token:this.data.refresh_token});e.refresh_token=this.data.refresh_token,this.data=e,this._saveTokens&&this._saveTokens(e)}async revoke(){if(!this.data.refresh_token)throw Error(`No refresh_token to revoke`);let e=new FormData;e.append(`token`,this.data.refresh_token),await fetch(`${this.data.hassUrl}/auth/revoke`,{method:`POST`,credentials:`same-origin`,body:e}),this._saveTokens&&this._saveTokens(null)}};function en(e,t){return new $t({hassUrl:e,clientId:null,expires:Date.now()+1e11,refresh_token:``,access_token:t,expires_in:1e11})}async function tn(e={}){let t,n=e.hassUrl;n&&n[n.length-1]===`/`&&(n=n.substr(0,n.length-1));let r=e.clientId===void 0?Wt():e.clientId,i=e.limitHassInstance===!0;if(e.authCode&&n&&(t=await Xt(n,r,e.authCode),e.saveTokens&&e.saveTokens(t)),!t){let a=It(location.search.substr(1));if(`auth_callback`in a){let o=Qt(a.state);if(i&&(o.hassUrl!==n||o.clientId!==r))throw 6;t=await Xt(o.hassUrl,o.clientId,a.code),e.saveTokens&&e.saveTokens(t)}}if(!t&&e.loadTokens&&(t=await e.loadTokens()),t&&(n===void 0||t.hassUrl===n))return new $t(t,e.saveTokens);if(n===void 0)throw 4;return Jt(n,r,e.redirectUrl||Kt(),Zt({hassUrl:n,clientId:r})),new Promise(()=>{})}var nn=e=>{let t=[];function n(e){let n=[];for(let r=0;r<t.length;r++)t[r]===e?e=null:n.push(t[r]);t=n}function r(n,r){e=r?n:Object.assign(Object.assign({},e),n);let i=t;for(let t=0;t<i.length;t++)i[t](e)}return{get state(){return e},action(t){function n(e){r(e,!1)}return function(){let r=[e];for(let e=0;e<arguments.length;e++)r.push(arguments[e]);let i=t.apply(this,r);if(i!=null)return i instanceof Promise?i.then(n):n(i)}},setState:r,clearState(){e=void 0},subscribe(e){return t.push(e),()=>{n(e)}}}},rn=5e3,an=(e,t,n,r,i={unsubGrace:!0})=>{if(e[t])return e[t];let a=0,o,s,c=nn(),l=()=>{if(!n)throw Error(`Collection does not support refresh`);return n(e).then(e=>c.setState(e,!0))},u=()=>l().catch(t=>{if(e.connected)throw t}),d=()=>{if(s!==void 0){clearTimeout(s),s=void 0;return}r&&(o=r(e,c)),n&&(e.addEventListener(`ready`,u),u()),e.addEventListener(`disconnected`,m)},f=()=>{s=void 0,o&&o.then(e=>{e()}),c.clearState(),e.removeEventListener(`ready`,l),e.removeEventListener(`disconnected`,m)},p=()=>{s=setTimeout(f,rn)},m=()=>{s&&(clearTimeout(s),f())};return e[t]={get state(){return c.state},refresh:l,subscribe(e){a++,a===1&&d();let t=c.subscribe(e);return c.state!==void 0&&setTimeout(()=>e(c.state),0),()=>{t(),a--,a||(i.unsubGrace?p():f())}}},e[t]},on=(e,t,n,r,i)=>an(r,e,t,n).subscribe(i),sn=e=>e.sendMessagePromise(Dt()),cn=e=>e.sendMessagePromise(kt()),ln=e=>e.sendMessagePromise(Ot()),un=e=>e.sendMessagePromise(At()),dn=(e,t,n,r,i,a)=>e.sendMessagePromise(jt(t,n,r,i,a));function fn(e,t){return e===void 0?null:{components:e.components.concat(t.data.component)}}var pn=e=>ln(e),mn=(e,t)=>Promise.all([e.subscribeEvents(t.action(fn),`component_loaded`),e.subscribeEvents(()=>pn(e).then(e=>t.setState(e,!0)),`core_config_updated`)]).then(e=>()=>e.forEach(e=>e())),hn=e=>an(e,`_cnf`,pn,mn),gn=(e,t)=>hn(e).subscribe(t);function _n(e,t,n){let r=t.state;if(r===void 0)return;let{domain:i,service:a}=n.data;if(!r.domain?.service){let e=Object.assign(Object.assign({},r[i]),{[a]:{description:``,fields:{}}});t.setState({[i]:e})}yn(e,t)}function vn(e,t){if(e===void 0)return null;let{domain:n,service:r}=t.data,i=e[n];if(!i||!(r in i))return null;let a={};return Object.keys(i).forEach(e=>{e!==r&&(a[e]=i[e])}),{[n]:a}}var yn=Lt((e,t)=>bn(e).then(e=>t.setState(e,!0)),5e3),bn=e=>cn(e),xn=(e,t)=>Promise.all([e.subscribeEvents(n=>_n(e,t,n),`service_registered`),e.subscribeEvents(t.action(vn),`service_removed`)]).then(e=>()=>e.forEach(e=>e())),Sn=e=>an(e,`_srv`,bn,xn),Cn=(e,t)=>Sn(e).subscribe(t);function wn(e,t){let n=Object.assign({},e.state);if(t.a)for(let e in t.a){let r=t.a[e],i=new Date(r.lc*1e3).toISOString();n[e]={entity_id:e,state:r.s,attributes:r.a,context:typeof r.c==`string`?{id:r.c,parent_id:null,user_id:null}:r.c,last_changed:i,last_updated:r.lu?new Date(r.lu*1e3).toISOString():i}}if(t.r)for(let e of t.r)delete n[e];if(t.c)for(let e in t.c){let r=n[e];if(!r){console.warn(`Received state update for unknown entity`,e);continue}r=Object.assign({},r);let{"+":i,"-":a}=t.c[e],o=i?.a||a?.a,s=o?Object.assign({},r.attributes):r.attributes;if(i&&(i.s!==void 0&&(r.state=i.s),i.c&&(typeof i.c==`string`?r.context=Object.assign(Object.assign({},r.context),{id:i.c}):r.context=Object.assign(Object.assign({},r.context),i.c)),i.lc?r.last_updated=r.last_changed=new Date(i.lc*1e3).toISOString():i.lu&&(r.last_updated=new Date(i.lu*1e3).toISOString()),i.a&&Object.assign(s,i.a)),a?.a)for(let e of a.a)delete s[e];o&&(r.attributes=s),n[e]=r}e.setState(n,!0)}var Tn=(e,t)=>e.subscribeMessage(e=>wn(t,e),{type:`subscribe_entities`});function En(e,t){let n=e.state;if(n===void 0)return;let{entity_id:r,new_state:i}=t.data;if(i)e.setState({[i.entity_id]:i});else{let t=Object.assign({},n);delete t[r],e.setState(t,!0)}}async function Dn(e){let t=await sn(e),n={};for(let e=0;e<t.length;e++){let r=t[e];n[r.entity_id]=r}return n}var On=(e,t)=>e.subscribeEvents(e=>En(t,e),`state_changed`),kn=e=>Rt(e.haVersion,2022,4,0)?an(e,`_ent`,void 0,Tn):an(e,`_ent`,Dn,On),An=(e,t)=>kn(e).subscribe(t);async function jn(e){let t=Object.assign({setupRetry:0,createSocket:Ht},e);return new Ut(await t.createSocket(t),t)}var Mn=typeof window<`u`?window.localStorage:null,Nn=Mn!==null;function Pn(){Nn?Mn.removeItem(`hassTokens`):console.error(`Local storage not supported on this device.`)}function Fn(e){if(Nn)try{Mn.setItem(`hassTokens`,JSON.stringify(e))}catch(e){console.error(`Failed to save tokens, probably due to private mode or storage full`,e)}else console.error(`Local storage not supported on this device.`)}function In(e,t=!0){if(!Nn)return console.error(`Local storage not supported on this device.`),null;let n=Mn.getItem(`hassTokens`);if(n)try{let r=JSON.parse(n);if(r.hassUrl===e)return r;if(t)return Pn(),null}catch(e){return console.error(`Error parsing stored tokens.`,e?.message||``),Pn(),null}return null}var Ln=e=>{let t,n=new Set,r=(e,r)=>{let i=typeof e==`function`?e(t):e;if(!Object.is(i,t)){let e=t;t=r??(typeof i!=`object`||!i)?i:Object.assign({},t,i),n.forEach(n=>n(t,e))}},i=()=>t,a={setState:r,getState:i,getInitialState:()=>o,subscribe:e=>(n.add(e),()=>n.delete(e))},o=t=e(r,i,a);return a},Rn=(e=>e?Ln(e):Ln),zn=e=>e;function Bn(e,t=zn){let n=v.useSyncExternalStore(e.subscribe,v.useCallback(()=>t(e.getState()),[e,t]),v.useCallback(()=>t(e.getInitialState()),[e,t]));return v.useDebugValue(n),n}var Vn=e=>{let t=Rn(e),n=e=>Bn(t,e);return Object.assign(n,t),n},Hn=(e=>e?Vn(e):Vn),Un=(function(){let e=typeof document<`u`&&document.createElement(`link`).relList;return e&&e.supports&&e.supports(`modulepreload`)?`modulepreload`:`preload`})(),Wn=function(e,t){return new URL(e,t).href},Gn={},k=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href}r=o(t.map(t=>{if(t=Wn(t,n),t=s(t),t in Gn)return;Gn[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:Un,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Kn=(e,t,n)=>{let r=e[t];return r?typeof r==`function`?r():Promise.resolve(r):new Promise((e,r)=>{(typeof queueMicrotask==`function`?queueMicrotask:setTimeout)(r.bind(null,Error(`Unknown variable dynamic import: `+t+(t.split(`/`).length===n?``:`. Note that variables only represent file names one level deep.`))))})},qn={},Jn=[{code:`af`,hash:`a0f076339d8da6ddfaff27769928d414`,name:`Afrikaans`},{code:`ar`,hash:`47f82bd73d0d248e7edd924bcea1e341`,name:`العربية`},{code:`bg`,hash:`0b90285b73e35715d9306423264194c8`,name:`Български`},{code:`bn`,hash:`aa188fc15cb8be5cfcdb95c1e7d18025`,name:`বাংলা`},{code:`bs`,hash:`df5713a2a8f86cf7499583b1c8575820`,name:`Bosanski`},{code:`ca`,hash:`9e4979937070edb93be05ff5b6cac8cb`,name:`Català`},{code:`cs`,hash:`f9dc651353b0b2ecb1adbe2b92f5cc01`,name:`Čeština`},{code:`cy`,hash:`f6faf915421db6dd1d39b70be45a8e54`,name:`Cymraeg`},{code:`da`,hash:`263ca3a50b0cd2f43472e0cb57ef5f80`,name:`Dansk`},{code:`de`,hash:`4b920fc7c58aa42d9603117aa71b9a61`,name:`Deutsch`},{code:`el`,hash:`d6de69aa7e1c7e07a3ca2af3cdba9c57`,name:`Ελληνικά`},{code:`en`,hash:`f44c6fb1abaaeacf587fa122f38e0a35`,name:`English`},{code:`en-GB`,hash:`eeb99ff4b9c997a0c0a99306cca6243b`,name:`English (GB)`},{code:`eo`,hash:`0de839e3ad3e3189ec37160fe540c75e`,name:`Esperanto`},{code:`es`,hash:`3fc8453548402180bca5d5d32473762d`,name:`Español`},{code:`es-419`,hash:`5898b9c0e228624152a5ff77b1ffa097`,name:`Español (Latin America)`},{code:`et`,hash:`38bf32a6ed529efe3f2d2f9e3f8b9c41`,name:`Eesti`},{code:`eu`,hash:`209289e6245240e0e1947346f86233f7`,name:`Euskara`},{code:`fa`,hash:`3c5c2ce234df8011e6459ece93c27655`,name:`فارسی`},{code:`fi`,hash:`be1cec524da9d80f4e92a6aa97e82a6e`,name:`Suomi`},{code:`fy`,hash:`353b0354181447d4299a065b8bd40814`,name:`Frysk`},{code:`fr`,hash:`8e52d097a63fb73aa3d0f27d2836bfe0`,name:`Français`},{code:`ga`,hash:`ad525e2c76d18b24e752bf3c697d6665`,name:`Gaeilge`},{code:`gl`,hash:`06ac0757b8866d60e1099a1a70a51a83`,name:`Galego`},{code:`gsw`,hash:`1fc73e115507ad1aceadbd099405b12c`,name:`Schwiizerdütsch`},{code:`he`,hash:`455f5c0d09ccd2a6158c23b136893a00`,name:`עברית`},{code:`hi`,hash:`fa3c3883f143810a970ebbcf8d5a9891`,name:`हिन्दी`},{code:`hr`,hash:`ff3c1ddc18a8ede7ea05188448804325`,name:`Hrvatski`},{code:`hu`,hash:`3ccdebaa83fb5e715fec48651db1d86e`,name:`Magyar`},{code:`hy`,hash:`af0ef4c42c4d13b56bf49f85a27bc9ed`,name:`Հայերեն`},{code:`id`,hash:`b0ab2243854055b9ea73f66be53d4660`,name:`Indonesia`},{code:`it`,hash:`8c1e736d6cbaa7307d0df720e05f2ea8`,name:`Italiano`},{code:`is`,hash:`4bd6a2f1407956e74a74ece79a55d6b0`,name:`Íslenska`},{code:`ja`,hash:`2b5b92cec0f0a5b0a75012340d7c0faa`,name:`日本語`},{code:`ka`,hash:`5af785961d76db569358229418d52cb6`,name:`Kartuli`},{code:`ko`,hash:`811c7aaa07c09aefe2a55341a21e844f`,name:`한국어`},{code:`lb`,hash:`b389bf3d7d89bd8f3595cfb080052d03`,name:`Lëtzebuergesch`},{code:`lt`,hash:`ec3675bc693854933c932edebf28ad3a`,name:`Lietuvių`},{code:`lv`,hash:`e272436516b72ade32c63be53fbe0f8e`,name:`Latviešu`},{code:`mk`,hash:`683584ddd277e24d703eff7b88500a40`,name:`Македонски`},{code:`ml`,hash:`47e7c52f17d5462f2f34e20c4d1fb8ed`,name:`മലയാളം`},{code:`nl`,hash:`b44e4be9fcc4f8aac2054096e4745800`,name:`Nederlands`},{code:`nb`,hash:`83817abf88651f558ddd4dd5a13b0568`,name:`Norsk Bokmål`},{code:`nn`,hash:`d059505d060777558d54f164067bbc3e`,name:`Norsk Nynorsk`},{code:`pl`,hash:`666b38542cc58bcc38638a3b8f54b7b0`,name:`Polski`},{code:`pt`,hash:`6a6dcc2e92ca21f95d0c96a6f8c9ffd9`,name:`Português`},{code:`pt-BR`,hash:`3936613df32bef26e4d43c8e10e57964`,name:`Português (BR)`},{code:`ro`,hash:`0979ced3b8898618b53d23788a2f4618`,name:`Română`},{code:`ru`,hash:`cf3a476024af4bf2084cfbd7a2735249`,name:`Русский`},{code:`sk`,hash:`ab41f13ae8a7e12a1c34420edb8cdfa5`,name:`Slovenčina`},{code:`sl`,hash:`6b3ccd0f11df82cf75c680d9d4714277`,name:`Slovenščina`},{code:`sr`,hash:`af8703dcadf10b434886b1a1ba3794fa`,name:`Српски`},{code:`sr-Latn`,hash:`a3fa96f829aad8e8d50044215923ef1d`,name:`Srpski`},{code:`sv`,hash:`129f3efbf453899a8113bbb263b9d031`,name:`Svenska`},{code:`sq`,hash:`d9c6b057141c562baf87d0c47702f96c`,name:`Shqip`},{code:`ta`,hash:`01e739303bcd977722c665a7fb63ff58`,name:`தமிழ்`},{code:`te`,hash:`c87b12777023388965f6e88c3d8e5970`,name:`తెలుగు`},{code:`th`,hash:`3fdcf2b75b36bb3ece1947414afcf492`,name:`ภาษาไทย`},{code:`tr`,hash:`2d1166ed61fa775047a1fb9530a9368d`,name:`Türkçe`},{code:`uk`,hash:`12365a6043e52d725d7904cb03f8154b`,name:`Українська`},{code:`ur`,hash:`138a60bb34967385726bcef3b9622c88`,name:`اُردُو`},{code:`vi`,hash:`e55a8b252ebafaa38af428aaca3f5cdd`,name:`Tiếng Việt`},{code:`zh-Hans`,hash:`ca6c86cd23631a2b4f03f81631af576f`,name:`简体中文`},{code:`zh-Hant`,hash:`37e304c63a253cb8dc099de9ba8a8336`,name:`繁體中文`}],Yn=Jn,Xn=Jn.map(e=>({...e,async fetch(){let t=qn[e.code];if(typeof t<`u`)return t;let n=await Kn(Object.assign({"./af/af.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./ar/ar.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./bg/bg.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./bn/bn.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./bs/bs.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./ca/ca.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./cs/cs.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./cy/cy.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./da/da.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./de/de.json":()=>k(()=>import(`./de-0RbhrSu6.js`),[],import.meta.url),"./el/el.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./en-GB/en-GB.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./en/en.json":()=>k(()=>import(`./en-kZedN8ts.js`),[],import.meta.url),"./eo/eo.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./es-419/es-419.json":()=>k(()=>import(`./es-419-CqsxY9P4.js`),[],import.meta.url),"./es/es.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./et/et.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./eu/eu.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./fa/fa.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./fi/fi.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./fr/fr.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./fy/fy.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./ga/ga.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./gl/gl.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./gsw/gsw.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./he/he.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./hi/hi.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./hr/hr.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./hu/hu.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./hy/hy.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./id/id.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./is/is.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./it/it.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./ja/ja.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./ka/ka.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./ko/ko.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./lb/lb.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./lt/lt.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./lv/lv.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./mk/mk.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./ml/ml.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./nb/nb.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./nl/nl.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./nn/nn.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./pl/pl.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./pt-BR/pt-BR.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./pt/pt.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./ro/ro.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./ru/ru.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./sk/sk.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./sl/sl.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./sq/sq.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./sr-Latn/sr-Latn.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./sr/sr.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./sv/sv.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./ta/ta.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./te/te.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./th/th.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./tr/tr.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./uk/uk.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./ur/ur.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./vi/vi.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./zh-Hans/zh-Hans.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url),"./zh-Hant/zh-Hant.json":()=>k(()=>import(`./_bwd-empty-locale-DOwCrGXH.js`),[],import.meta.url)}),`./${e.code}/${e.code}.json`,3);return qn[e.code]=n.default,n.default}})),Zn=(e=>(e.language=`language`,e.system=`system`,e.DMY=`DMY`,e.MDY=`MDY`,e.YMD=`YMD`,e))(Zn||{}),Qn=(e,t,n)=>e.subscribeMessage(n,{type:`frontend/subscribe_user_data`,key:t}),$n={"zh-cn":`zh-Hans`,"zh-sg":`zh-Hans`,"zh-my":`zh-Hans`,"zh-tw":`zh-Hant`,"zh-hk":`zh-Hant`,"zh-mo":`zh-Hant`,zh:`zh-Hant`};function er(e){if(Yn.find(t=>t.code===e))return e;let t=e.toLowerCase();if(t in $n)return $n[t];let n=Yn.find(e=>e.code.toLowerCase()===t);if(n)return n.code;if(e.includes(`-`))return er(e.split(`-`)[0])}function tr(e){let t=e.language;if(t){let e=er(t);if(e)return e}return t}var nr=Intl.DateTimeFormat?.().resolvedOptions?.().timeZone,rr=nr??`UTC`,ir=(e,t)=>e===`local`&&nr?rr:t,ar=e=>{if(e.time_format===`language`||e.time_format===`system`){let t=e.time_format===`language`?e.language:void 0;return new Date(`January 1, 2023 22:00:00`).toLocaleString(t).includes(`10`)}return e.time_format===`12`},or={ms:1,s:1e3,min:6e4,h:36e5,d:864e5},sr=(e,t)=>lr(parseFloat(e)*or[t])||`0`,cr=(e,t=2)=>{let n=``+e;for(let e=1;e<t;e++)n=parseInt(n)<10**e?`0${n}`:n;return n};function lr(e){let t=Math.floor(e/1e3/3600),n=Math.floor(e/1e3%3600/60),r=Math.floor(e/1e3%3600%60),i=Math.floor(e%1e3);return t>0?`${t}:${cr(n)}:${cr(r)}`:n>0?`${n}:${cr(r)}`:r>0||i>0?`${r}${i>0?`.${cr(i,3)}`:``}`:null}var ur=/^\d{4}-(0[1-9]|1[0-2])-([12]\d|0[1-9]|3[01])[T| ](((([01]\d|2[0-3])((:?)[0-5]\d)?|24:?00)([.,]\d+(?!:))?)(\8[0-5]\d([.,]\d+)?)?([zZ]|([+-])([01]\d|2[0-3]):?([0-5]\d)?)?)$/,dr=e=>ur.test(e),fr=`^\\d{4}-(0[1-9]|1[0-2])-([12]\\d|0[1-9]|3[01])`,pr=RegExp(fr+`$`),mr=new RegExp(fr),hr=(e,t=!1)=>t?mr.test(e):pr.test(e);function gr(e){return e?e instanceof Date&&!isNaN(e.valueOf()):!1}function _r(e){let t=null,n=null;return(...r)=>(t&&t.length===r.length&&t.every((e,t)=>e===r[t])||(t=r,n=e(...r)),n)}var vr=_r((e,t)=>new Intl.DateTimeFormat(e.language,{year:`numeric`,month:`long`,day:`numeric`,timeZone:ir(e.time_zone,t)})),yr=_r((e,t)=>new Intl.DateTimeFormat(e.language,{hour:ar(e)?`numeric`:`2-digit`,minute:`2-digit`,hourCycle:ar(e)?`h12`:`h23`,timeZone:ir(e.time_zone,t)})),br=_r((e,t)=>new Intl.DateTimeFormat(e.language,{hour:`2-digit`,minute:`2-digit`,hourCycle:`h23`,timeZone:ir(e.time_zone,t)})),xr=_r((e,t)=>new Intl.DateTimeFormat(e.language,{hour:ar(e)?`numeric`:`2-digit`,hourCycle:ar(e)?`h12`:`h23`,timeZone:ir(e.time_zone,t)})),Sr=_r((e,t)=>new Intl.DateTimeFormat(e.language,{minute:`2-digit`,timeZone:ir(e.time_zone,t)})),Cr=_r((e,t)=>new Intl.DateTimeFormat(e.language,{second:`2-digit`,timeZone:ir(e.time_zone,t)})),wr=_r((e,t)=>new Intl.DateTimeFormat(e.language,{year:`numeric`,month:`long`,day:`numeric`,hour:ar(e)?`numeric`:`2-digit`,minute:`2-digit`,hourCycle:ar(e)?`h12`:`h23`,timeZone:ir(e.time_zone,t)})),Tr=_r((e,t)=>new Intl.DateTimeFormat(e.language,{year:`numeric`,month:`long`,day:`numeric`,hour:ar(e)?`numeric`:`2-digit`,minute:`2-digit`,second:`2-digit`,hourCycle:ar(e)?`h12`:`h23`,timeZone:ir(e.time_zone,t)})),Er=_r((e,t)=>new Intl.DateTimeFormat(e.language,{year:`numeric`,month:`short`,day:`numeric`,hour:ar(e)?`numeric`:`2-digit`,minute:`2-digit`,hourCycle:ar(e)?`h12`:`h23`,timeZone:ir(e.time_zone,t)})),Dr=_r((e,t)=>new Intl.DateTimeFormat(e.language,{month:`short`,day:`numeric`,hour:ar(e)?`numeric`:`2-digit`,minute:`2-digit`,hourCycle:ar(e)?`h12`:`h23`,timeZone:ir(e.time_zone,t)})),Or=_r(()=>new Intl.DateTimeFormat(void 0,{year:`numeric`,month:`long`,day:`numeric`,hour:`2-digit`,minute:`2-digit`})),A=_r((e,t)=>new Intl.DateTimeFormat(e.language,{weekday:`long`,month:`long`,day:`numeric`,timeZone:ir(e.time_zone,t)})),kr=_r((e,t)=>new Intl.DateTimeFormat(e.language,{year:`numeric`,month:`short`,day:`numeric`,timeZone:ir(e.time_zone,t)})),Ar=_r((e,t)=>new Intl.DateTimeFormat(e.language,{day:`numeric`,month:`short`,timeZone:ir(e.time_zone,t)})),jr=_r((e,t)=>new Intl.DateTimeFormat(e.language,{month:`long`,year:`numeric`,timeZone:ir(e.time_zone,t)})),j=_r((e,t)=>new Intl.DateTimeFormat(e.language,{month:`long`,timeZone:ir(e.time_zone,t)})),Mr=_r((e,t)=>new Intl.DateTimeFormat(e.language,{year:`numeric`,timeZone:ir(e.time_zone,t)})),Nr=_r((e,t)=>new Intl.DateTimeFormat(e.language,{weekday:`long`,timeZone:ir(e.time_zone,t)})),Pr=_r((e,t)=>new Intl.DateTimeFormat(e.language,{weekday:`short`,timeZone:ir(e.time_zone,t)})),Fr=_r((e,t)=>{let n=e.date_format===Zn.system?void 0:e.language;return new Intl.DateTimeFormat(n,{year:`numeric`,month:`numeric`,day:`numeric`,timeZone:ir(e.time_zone,t)})}),Ir=(e,t,n)=>vr(n,t.time_zone).format(e),Lr=(e,t,n)=>yr(n,t.time_zone).format(e),Rr=(e,t,n)=>br(n,t.time_zone).format(e),zr=(e,t,n)=>xr(n,t.time_zone).formatToParts(e).find(e=>e.type===`hour`)?.value||``,Br=(e,t,n)=>Sr(n,t.time_zone).formatToParts(e).find(e=>e.type===`minute`)?.value||``,Vr=(e,t,n)=>Cr(n,t.time_zone).formatToParts(e).find(e=>e.type===`second`)?.value||``,Hr=(e,t,n)=>wr(n,t.time_zone).format(e),Ur=(e,t,n)=>Tr(t,n.time_zone).format(e),Wr=(e,t,n)=>Dr(t,n.time_zone).format(e),Gr=(e,t,n)=>Er(t,n.time_zone).format(e),Kr=(e,t,n)=>new Date().getFullYear()===e.getFullYear()?Wr(e,t,n):Gr(e,t,n),qr=e=>Or().format(e),Jr=(e,t,n)=>`${new Intl.DateTimeFormat(t.language,{year:`numeric`,month:`numeric`,day:`numeric`,timeZone:ir(t.time_zone,n.time_zone)}).format(e)}, ${Lr(e,n,t)}`,Yr=(e,t,n)=>A(t,n.time_zone).format(e),Xr=(e,t,n)=>kr(t,n.time_zone).format(e),Zr=(e,t,n)=>Ar(t,n.time_zone).format(e),Qr=(e,t,n)=>jr(t,n.time_zone).format(e),$r=(e,t,n)=>j(t,n.time_zone).format(e),ei=(e,t,n)=>Mr(t,n.time_zone).format(e),ti=(e,t,n)=>Nr(t,n.time_zone).format(e),ni=(e,t,n)=>Pr(t,n.time_zone).format(e),ri=(e,t,n)=>{let r=Fr(t,n.time_zone);if(t.date_format===Zn.language||t.date_format===Zn.system)return r.format(e);let i=r.formatToParts(e),a=i.find(e=>e.type===`literal`)?.value||`/`,o=i.find(e=>e.type===`day`)?.value||``,s=i.find(e=>e.type===`month`)?.value||``,c=i.find(e=>e.type===`year`)?.value||``,l=i[i.length-1],u=l?.type===`literal`?l.value:``;return t.language===`bg`&&t.date_format===Zn.YMD&&(u=``),{[Zn.DMY]:`${o}${a}${s}${a}${c}${u}`,[Zn.MDY]:`${s}${a}${o}${a}${c}${u}`,[Zn.YMD]:`${c}${a}${s}${a}${o}${u}`,[Zn.language]:r.format(e),[Zn.system]:r.format(e)}[t.date_format]},ii=(e,t,n)=>{try{return new Intl.DateTimeFormat(t.language,{hour:`numeric`,hour12:!0,timeZone:ir(t.time_zone,n.time_zone)}).formatToParts(e).find(e=>e.type===`dayPeriod`)?.value||(e.getHours()>=12?`PM`:`AM`)}catch{return e.getHours()>=12?`PM`:`AM`}};function ai(){return ai=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},ai.apply(null,arguments)}var oi=o((e=>{var t=typeof Symbol==`function`&&Symbol.for,n=t?Symbol.for(`react.element`):60103,r=t?Symbol.for(`react.portal`):60106,i=t?Symbol.for(`react.fragment`):60107,a=t?Symbol.for(`react.strict_mode`):60108,o=t?Symbol.for(`react.profiler`):60114,s=t?Symbol.for(`react.provider`):60109,c=t?Symbol.for(`react.context`):60110,l=t?Symbol.for(`react.async_mode`):60111,u=t?Symbol.for(`react.concurrent_mode`):60111,d=t?Symbol.for(`react.forward_ref`):60112,f=t?Symbol.for(`react.suspense`):60113,p=t?Symbol.for(`react.suspense_list`):60120,m=t?Symbol.for(`react.memo`):60115,h=t?Symbol.for(`react.lazy`):60116,g=t?Symbol.for(`react.block`):60121,_=t?Symbol.for(`react.fundamental`):60117,v=t?Symbol.for(`react.responder`):60118,y=t?Symbol.for(`react.scope`):60119;function b(e){if(typeof e==`object`&&e){var t=e.$$typeof;switch(t){case n:switch(e=e.type,e){case l:case u:case i:case o:case a:case f:return e;default:switch(e&&=e.$$typeof,e){case c:case d:case h:case m:case s:return e;default:return t}}case r:return t}}}function x(e){return b(e)===u}e.AsyncMode=l,e.ConcurrentMode=u,e.ContextConsumer=c,e.ContextProvider=s,e.Element=n,e.ForwardRef=d,e.Fragment=i,e.Lazy=h,e.Memo=m,e.Portal=r,e.Profiler=o,e.StrictMode=a,e.Suspense=f,e.isAsyncMode=function(e){return x(e)||b(e)===l},e.isConcurrentMode=x,e.isContextConsumer=function(e){return b(e)===c},e.isContextProvider=function(e){return b(e)===s},e.isElement=function(e){return typeof e==`object`&&!!e&&e.$$typeof===n},e.isForwardRef=function(e){return b(e)===d},e.isFragment=function(e){return b(e)===i},e.isLazy=function(e){return b(e)===h},e.isMemo=function(e){return b(e)===m},e.isPortal=function(e){return b(e)===r},e.isProfiler=function(e){return b(e)===o},e.isStrictMode=function(e){return b(e)===a},e.isSuspense=function(e){return b(e)===f},e.isValidElementType=function(e){return typeof e==`string`||typeof e==`function`||e===i||e===u||e===o||e===a||e===f||e===p||typeof e==`object`&&!!e&&(e.$$typeof===h||e.$$typeof===m||e.$$typeof===s||e.$$typeof===c||e.$$typeof===d||e.$$typeof===_||e.$$typeof===v||e.$$typeof===y||e.$$typeof===g)},e.typeOf=b})),si=o(((e,t)=>{t.exports=oi()})),ci=o(((e,t)=>{var n=si(),r={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},i={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},a={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},o={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},s={};s[n.ForwardRef]=a,s[n.Memo]=o;function c(e){return n.isMemo(e)?o:s[e.$$typeof]||r}var l=Object.defineProperty,u=Object.getOwnPropertyNames,d=Object.getOwnPropertySymbols,f=Object.getOwnPropertyDescriptor,p=Object.getPrototypeOf,m=Object.prototype;function h(e,t,n){if(typeof t!=`string`){if(m){var r=p(t);r&&r!==m&&h(e,r,n)}var a=u(t);d&&(a=a.concat(d(t)));for(var o=c(e),s=c(t),g=0;g<a.length;++g){var _=a[g];if(!i[_]&&!(n&&n[_])&&!(s&&s[_])&&!(o&&o[_])){var v=f(t,_);try{l(e,_,v)}catch{}}}}return e}t.exports=h})),li=function(e){return e()},ui=v.useInsertionEffect?v.useInsertionEffect:!1,di=ui||li;ui||v.useLayoutEffect;var fi=v.createContext(typeof HTMLElement<`u`?ct({key:`css`}):null),pi=fi.Provider,mi=function(e){return(0,v.forwardRef)(function(t,n){return e(t,(0,v.useContext)(fi),n)})},hi=v.createContext({}),gi={}.hasOwnProperty,_i=`__EMOTION_TYPE_PLEASE_DO_NOT_USE__`,vi=function(e,t){var n={};for(var r in t)gi.call(t,r)&&(n[r]=t[r]);return n[_i]=e,n},yi=function(e){var t=e.cache,n=e.serialized,r=e.isStringTag;return ut(t,n,r),di(function(){return dt(t,n,r)}),null},bi=mi(function(e,t,n){var r=e.css;typeof r==`string`&&t.registered[r]!==void 0&&(r=t.registered[r]);var i=e[_i],a=[r],o=``;typeof e.className==`string`?o=lt(t.registered,a,e.className):e.className!=null&&(o=e.className+` `);var s=wt(a,void 0,v.useContext(hi));o+=t.key+`-`+s.name;var c={};for(var l in e)gi.call(e,l)&&l!==`css`&&l!==_i&&(c[l]=e[l]);return c.className=o,n&&(c.ref=n),v.createElement(v.Fragment,null,v.createElement(yi,{cache:t,serialized:s,isStringTag:typeof i==`string`}),v.createElement(i,c))});ci();var xi=function(e,t){var n=arguments;if(t==null||!gi.call(t,`css`))return v.createElement.apply(void 0,n);var r=n.length,i=Array(r);i[0]=bi,i[1]=vi(e,t);for(var a=2;a<r;a++)i[a]=n[a];return v.createElement.apply(null,i)};(function(e){var t;t||=e.JSX||={}})(xi||={});function Si(){return wt([...arguments])}function Ci(){var e=Si.apply(void 0,arguments),t=`animation-`+e.name;return{name:t,styles:`@keyframes `+t+`{`+e.styles+`}`,anim:1,toString:function(){return`_EMO_`+this.name+`_`+this.styles+`_EMO_`}}}var wi=/^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/,Ti=$e(function(e){return wi.test(e)||e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)<91}),Ei=function(e){return e!==`theme`},Di=function(e){return typeof e==`string`&&e.charCodeAt(0)>96?Ti:Ei},Oi=function(e,t,n){var r;if(t){var i=t.shouldForwardProp;r=e.__emotion_forwardProp&&i?function(t){return e.__emotion_forwardProp(t)&&i(t)}:i}return typeof r!=`function`&&n&&(r=e.__emotion_forwardProp),r},ki=function(e){var t=e.cache,n=e.serialized,r=e.isStringTag;return ut(t,n,r),di(function(){return dt(t,n,r)}),null},Ai=function e(t,n){var r=t.__emotion_real===t,i=r&&t.__emotion_base||t,a,o;n!==void 0&&(a=n.label,o=n.target);var s=Oi(t,n,r),c=s||Di(i),l=!c(`as`);return function(){var u=arguments,d=r&&t.__emotion_styles!==void 0?t.__emotion_styles.slice(0):[];if(a!==void 0&&d.push(`label:`+a+`;`),u[0]==null||u[0].raw===void 0)d.push.apply(d,u);else{var f=u[0];d.push(f[0]);for(var p=u.length,m=1;m<p;m++)d.push(u[m],f[m])}var h=mi(function(e,t,n){var r=l&&e.as||i,a=``,u=[],f=e;if(e.theme==null){for(var p in f={},e)f[p]=e[p];f.theme=v.useContext(hi)}typeof e.className==`string`?a=lt(t.registered,u,e.className):e.className!=null&&(a=e.className+` `);var m=wt(d.concat(u),t.registered,f);a+=t.key+`-`+m.name,o!==void 0&&(a+=` `+o);var h=l&&s===void 0?Di(r):c,g={};for(var _ in e)l&&_===`as`||h(_)&&(g[_]=e[_]);return g.className=a,n&&(g.ref=n),v.createElement(v.Fragment,null,v.createElement(ki,{cache:t,serialized:m,isStringTag:typeof r==`string`}),v.createElement(r,g))});return h.displayName=a===void 0?`Styled(`+(typeof i==`string`?i:i.displayName||i.name||`Component`)+`)`:a,h.defaultProps=t.defaultProps,h.__emotion_real=h,h.__emotion_base=i,h.__emotion_styles=d,h.__emotion_forwardProp=s,Object.defineProperty(h,"toString",{value:function(){return`.`+o}}),h.withComponent=function(t,r){return e(t,ai({},n,r,{shouldForwardProp:Oi(h,r,!0)})).apply(void 0,d)},h}},ji=`a.abbr.address.area.article.aside.audio.b.base.bdi.bdo.big.blockquote.body.br.button.canvas.caption.cite.code.col.colgroup.data.datalist.dd.del.details.dfn.dialog.div.dl.dt.em.embed.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.iframe.img.input.ins.kbd.keygen.label.legend.li.link.main.map.mark.marquee.menu.menuitem.meta.meter.nav.noscript.object.ol.optgroup.option.output.p.param.picture.pre.progress.q.rp.rt.ruby.s.samp.script.section.select.small.source.span.strong.style.sub.summary.sup.table.tbody.td.textarea.tfoot.th.thead.time.title.tr.track.u.ul.var.video.wbr.circle.clipPath.defs.ellipse.foreignObject.g.image.line.linearGradient.mask.path.pattern.polygon.polyline.radialGradient.rect.stop.svg.text.tspan`.split(`.`),Mi=Ai.bind(null);ji.forEach(function(e){Mi[e]=Mi(e)});function Ni(e,t){let n=e.icons,r=e.aliases||Object.create(null),i=Object.create(null);function a(e){if(n[e])return i[e]=[];if(!(e in i)){i[e]=null;let t=r[e]&&r[e].parent,n=t&&a(t);n&&(i[e]=[t].concat(n))}return i[e]}return Object.keys(n).concat(Object.keys(r)).forEach(a),i}var Pi=Object.freeze({left:0,top:0,width:16,height:16}),Fi=Object.freeze({rotate:0,vFlip:!1,hFlip:!1}),Ii=Object.freeze({...Pi,...Fi}),Li=Object.freeze({...Ii,body:``,hidden:!1});function Ri(e,t){let n={};!e.hFlip!=!t.hFlip&&(n.hFlip=!0),!e.vFlip!=!t.vFlip&&(n.vFlip=!0);let r=((e.rotate||0)+(t.rotate||0))%4;return r&&(n.rotate=r),n}function zi(e,t){let n=Ri(e,t);for(let r in Li)r in Fi?r in e&&!(r in n)&&(n[r]=Fi[r]):r in t?n[r]=t[r]:r in e&&(n[r]=e[r]);return n}function Bi(e,t,n){let r=e.icons,i=e.aliases||Object.create(null),a={};function o(e){a=zi(r[e]||i[e],a)}return o(t),n.forEach(o),zi(e,a)}function Vi(e,t){let n=[];if(typeof e!=`object`||typeof e.icons!=`object`)return n;e.not_found instanceof Array&&e.not_found.forEach(e=>{t(e,null),n.push(e)});let r=Ni(e);for(let i in r){let a=r[i];a&&(t(i,Bi(e,i,a)),n.push(i))}return n}var Hi={provider:``,aliases:{},not_found:{},...Pi};function Ui(e,t){for(let n in t)if(n in e&&typeof e[n]!=typeof t[n])return!1;return!0}function Wi(e){if(typeof e!=`object`||!e)return null;let t=e;if(typeof t.prefix!=`string`||!e.icons||typeof e.icons!=`object`||!Ui(e,Hi))return null;let n=t.icons;for(let e in n){let t=n[e];if(!e||typeof t.body!=`string`||!Ui(t,Li))return null}let r=t.aliases||Object.create(null);for(let e in r){let t=r[e],i=t.parent;if(!e||typeof i!=`string`||!n[i]&&!r[i]||!Ui(t,Li))return null}return t}var Gi=Object.create(null);function Ki(e,t){return{provider:e,prefix:t,icons:Object.create(null),missing:new Set}}function qi(e,t){let n=Gi[e]||(Gi[e]=Object.create(null));return n[t]||(n[t]=Ki(e,t))}function Ji(e,t){return Wi(t)?Vi(t,(t,n)=>{n?e.icons[t]=n:e.missing.add(t)}):[]}function Yi(e,t,n){try{if(typeof n.body==`string`)return e.icons[t]={...n},!0}catch{}return!1}var Xi=/^[a-z0-9]+(-[a-z0-9]+)*$/,Zi=(e,t,n,r=``)=>{let i=e.split(`:`);if(e.slice(0,1)===`@`){if(i.length<2||i.length>3)return null;r=i.shift().slice(1)}if(i.length>3||!i.length)return null;if(i.length>1){let e=i.pop(),n=i.pop(),a={provider:i.length>0?i[0]:r,prefix:n,name:e};return t&&!Qi(a)?null:a}let a=i[0],o=a.split(`-`);if(o.length>1){let e={provider:r,prefix:o.shift(),name:o.join(`-`)};return t&&!Qi(e)?null:e}if(n&&r===``){let e={provider:r,prefix:``,name:a};return t&&!Qi(e,n)?null:e}return null},Qi=(e,t)=>e?!!((t&&e.prefix===``||e.prefix)&&e.name):!1,$i=!1;function ea(e){return typeof e==`boolean`&&($i=e),$i}function ta(e){let t=typeof e==`string`?Zi(e,!0,$i):e;if(t){let e=qi(t.provider,t.prefix),n=t.name;return e.icons[n]||(e.missing.has(n)?null:void 0)}}function na(e,t){let n=Zi(e,!0,$i);if(!n)return!1;let r=qi(n.provider,n.prefix);return t?Yi(r,n.name,t):(r.missing.add(n.name),!0)}function ra(e,t){if(typeof e!=`object`)return!1;if(typeof t!=`string`&&(t=e.provider||``),$i&&!t&&!e.prefix){let t=!1;return Wi(e)&&(e.prefix=``,Vi(e,(e,n)=>{na(e,n)&&(t=!0)})),t}let n=e.prefix;return Qi({prefix:n,name:`a`})?!!Ji(qi(t,n),e):!1}var ia=Object.freeze({width:null,height:null}),aa=Object.freeze({...ia,...Fi}),oa=/(-?[0-9.]*[0-9]+[0-9.]*)/g,sa=/^-?[0-9.]*[0-9]+[0-9.]*$/g;function ca(e,t,n){if(t===1)return e;if(n||=100,typeof e==`number`)return Math.ceil(e*t*n)/n;if(typeof e!=`string`)return e;let r=e.split(oa);if(r===null||!r.length)return e;let i=[],a=r.shift(),o=sa.test(a);for(;;){if(o){let e=parseFloat(a);isNaN(e)?i.push(a):i.push(Math.ceil(e*t*n)/n)}else i.push(a);if(a=r.shift(),a===void 0)return i.join(``);o=!o}}function la(e,t=`defs`){let n=``,r=e.indexOf(`<`+t);for(;r>=0;){let i=e.indexOf(`>`,r),a=e.indexOf(`</`+t);if(i===-1||a===-1)break;let o=e.indexOf(`>`,a);if(o===-1)break;n+=e.slice(i+1,a).trim(),e=e.slice(0,r).trim()+e.slice(o+1)}return{defs:n,content:e}}function ua(e,t){return e?`<defs>`+e+`</defs>`+t:t}function da(e,t,n){let r=la(e);return ua(r.defs,t+r.content+n)}var fa=e=>e===`unset`||e===`undefined`||e===`none`;function M(e,t){let n={...Ii,...e},r={...aa,...t},i={left:n.left,top:n.top,width:n.width,height:n.height},a=n.body;[n,r].forEach(e=>{let t=[],n=e.hFlip,r=e.vFlip,o=e.rotate;n?r?o+=2:(t.push(`translate(`+(i.width+i.left).toString()+` `+(0-i.top).toString()+`)`),t.push(`scale(-1 1)`),i.top=i.left=0):r&&(t.push(`translate(`+(0-i.left).toString()+` `+(i.height+i.top).toString()+`)`),t.push(`scale(1 -1)`),i.top=i.left=0);let s;switch(o<0&&(o-=Math.floor(o/4)*4),o%=4,o){case 1:s=i.height/2+i.top,t.unshift(`rotate(90 `+s.toString()+` `+s.toString()+`)`);break;case 2:t.unshift(`rotate(180 `+(i.width/2+i.left).toString()+` `+(i.height/2+i.top).toString()+`)`);break;case 3:s=i.width/2+i.left,t.unshift(`rotate(-90 `+s.toString()+` `+s.toString()+`)`)}o%2==1&&(i.left!==i.top&&(s=i.left,i.left=i.top,i.top=s),i.width!==i.height&&(s=i.width,i.width=i.height,i.height=s)),t.length&&(a=da(a,`<g transform="`+t.join(` `)+`">`,`</g>`))});let o=r.width,s=r.height,c=i.width,l=i.height,u,d;o===null?(d=s===null?`1em`:s===`auto`?l:s,u=ca(d,c/l)):(u=o===`auto`?c:o,d=s===null?ca(u,l/c):s===`auto`?l:s);let f={},p=(e,t)=>{fa(t)||(f[e]=t.toString())};p(`width`,u),p(`height`,d);let m=[i.left,i.top,c,l];return f.viewBox=m.join(` `),{attributes:f,viewBox:m,body:a}}var pa=/\sid="(\S+)"/g,ma=`IconifyId`+Date.now().toString(16)+(Math.random()*16777216|0).toString(16),ha=0;function ga(e,t=ma){let n=[],r;for(;r=pa.exec(e);)n.push(r[1]);if(!n.length)return e;let i=`suffix`+(Math.random()*16777216|Date.now()).toString(16);return n.forEach(n=>{let r=typeof t==`function`?t(n):t+(ha++).toString(),a=n.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`);e=e.replace(RegExp(`([#;"])(`+a+`)([")]|\\.[a-z])`,`g`),`$1`+r+i+`$3`)}),e=e.replace(new RegExp(i,`g`),``),e}var _a=Object.create(null);function va(e,t){_a[e]=t}function ya(e){return _a[e]||_a[``]}function ba(e){let t;if(typeof e.resources==`string`)t=[e.resources];else if(t=e.resources,!(t instanceof Array)||!t.length)return null;return{resources:t,path:e.path||`/`,maxURL:e.maxURL||500,rotate:e.rotate||750,timeout:e.timeout||5e3,random:e.random===!0,index:e.index||0,dataAfterTimeout:e.dataAfterTimeout!==!1}}for(var xa=Object.create(null),Sa=[`https://api.simplesvg.com`,`https://api.unisvg.com`],N=[];Sa.length>0;)Sa.length===1||Math.random()>.5?N.push(Sa.shift()):N.push(Sa.pop());xa[``]=ba({resources:[`https://api.iconify.design`].concat(N)});function Ca(e,t){let n=ba(t);return n!==null&&(xa[e]=n,!0)}function wa(e){return xa[e]}var Ta=(()=>{let e;try{if(e=fetch,typeof e==`function`)return e}catch{}})();function Ea(e,t){let n=wa(e);if(!n)return 0;let r;if(!n.maxURL)r=0;else{let e=0;n.resources.forEach(t=>{e=Math.max(e,t.length)});let i=t+`.json?icons=`;r=n.maxURL-e-n.path.length-i.length}return r}function Da(e){return e===404}var Oa=(e,t,n)=>{let r=[],i=Ea(e,t),a=`icons`,o={type:a,provider:e,prefix:t,icons:[]},s=0;return n.forEach((n,c)=>{s+=n.length+1,s>=i&&c>0&&(r.push(o),o={type:a,provider:e,prefix:t,icons:[]},s=n.length),o.icons.push(n)}),r.push(o),r};function ka(e){if(typeof e==`string`){let t=wa(e);if(t)return t.path}return`/`}var Aa={prepare:Oa,send:(e,t,n)=>{if(!Ta){n(`abort`,424);return}let r=ka(t.provider);switch(t.type){case`icons`:{let e=t.prefix,n=t.icons.join(`,`),i=new URLSearchParams({icons:n});r+=e+`.json?`+i.toString();break}case`custom`:{let e=t.uri;r+=e.slice(0,1)===`/`?e.slice(1):e;break}default:n(`abort`,400);return}let i=503;Ta(e+r).then(e=>{let t=e.status;if(t!==200){setTimeout(()=>{n(Da(t)?`abort`:`next`,t)});return}return i=501,e.json()}).then(e=>{if(typeof e!=`object`||!e){setTimeout(()=>{e===404?n(`abort`,e):n(`next`,i)});return}setTimeout(()=>{n(`success`,e)})}).catch(()=>{n(`next`,i)})}};function ja(e,t){e.forEach(e=>{let n=e.loaderCallbacks;n&&(e.loaderCallbacks=n.filter(e=>e.id!==t))})}function Ma(e){e.pendingCallbacksFlag||(e.pendingCallbacksFlag=!0,setTimeout(()=>{e.pendingCallbacksFlag=!1;let t=e.loaderCallbacks?e.loaderCallbacks.slice(0):[];if(!t.length)return;let n=!1,r=e.provider,i=e.prefix;t.forEach(t=>{let a=t.icons,o=a.pending.length;a.pending=a.pending.filter(t=>{if(t.prefix!==i)return!0;let o=t.name;if(e.icons[o])a.loaded.push({provider:r,prefix:i,name:o});else if(e.missing.has(o))a.missing.push({provider:r,prefix:i,name:o});else return n=!0,!0;return!1}),a.pending.length!==o&&(n||ja([e],t.id),t.callback(a.loaded.slice(0),a.missing.slice(0),a.pending.slice(0),t.abort))})}))}var Na=0;function Pa(e,t,n){let r=Na++,i=ja.bind(null,n,r);if(!t.pending.length)return i;let a={id:r,icons:t,callback:e,abort:i};return n.forEach(e=>{(e.loaderCallbacks||=[]).push(a)}),i}function Fa(e){let t={loaded:[],missing:[],pending:[]},n=Object.create(null);e.sort((e,t)=>e.provider===t.provider?e.prefix===t.prefix?e.name.localeCompare(t.name):e.prefix.localeCompare(t.prefix):e.provider.localeCompare(t.provider));let r={provider:``,prefix:``,name:``};return e.forEach(e=>{if(r.name===e.name&&r.prefix===e.prefix&&r.provider===e.provider)return;r=e;let i=e.provider,a=e.prefix,o=e.name,s=n[i]||(n[i]=Object.create(null)),c=s[a]||(s[a]=qi(i,a)),l;l=o in c.icons?t.loaded:a===``||c.missing.has(o)?t.missing:t.pending;let u={provider:i,prefix:a,name:o};l.push(u)}),t}function Ia(e,t=!0,n=!1){let r=[];return e.forEach(e=>{let i=typeof e==`string`?Zi(e,t,n):e;i&&r.push(i)}),r}var La={resources:[],index:0,timeout:2e3,rotate:750,random:!1,dataAfterTimeout:!1};function Ra(e,t,n,r){let i=e.resources.length,a=e.random?Math.floor(Math.random()*i):e.index,o;if(e.random){let t=e.resources.slice(0);for(o=[];t.length>1;){let e=Math.floor(Math.random()*t.length);o.push(t[e]),t=t.slice(0,e).concat(t.slice(e+1))}o=o.concat(t)}else o=e.resources.slice(a).concat(e.resources.slice(0,a));let s=Date.now(),c=`pending`,l=0,u,d=null,f=[],p=[];typeof r==`function`&&p.push(r);function m(){d&&=(clearTimeout(d),null)}function h(){c===`pending`&&(c=`aborted`),m(),f.forEach(e=>{e.status===`pending`&&(e.status=`aborted`)}),f=[]}function g(e,t){t&&(p=[]),typeof e==`function`&&p.push(e)}function _(){return{startTime:s,payload:t,status:c,queriesSent:l,queriesPending:f.length,subscribe:g,abort:h}}function v(){c=`failed`,p.forEach(e=>{e(void 0,u)})}function y(){f.forEach(e=>{e.status===`pending`&&(e.status=`aborted`)}),f=[]}function b(t,n,r){let i=n!==`success`;switch(f=f.filter(e=>e!==t),c){case`pending`:break;case`failed`:if(i||!e.dataAfterTimeout)return;break;default:return}if(n===`abort`){u=r,v();return}if(i){u=r,f.length||(o.length?x():v());return}if(m(),y(),!e.random){let n=e.resources.indexOf(t.resource);n!==-1&&n!==e.index&&(e.index=n)}c=`completed`,p.forEach(e=>{e(r)})}function x(){if(c!==`pending`)return;m();let r=o.shift();if(r===void 0){if(f.length){d=setTimeout(()=>{m(),c===`pending`&&(y(),v())},e.timeout);return}v();return}let i={status:`pending`,resource:r,callback:(e,t)=>{b(i,e,t)}};f.push(i),l++,d=setTimeout(x,e.rotate),n(r,t,i.callback)}return setTimeout(x),_}function za(e){let t={...La,...e},n=[];function r(){n=n.filter(e=>e().status===`pending`)}function i(e,i,a){let o=Ra(t,e,i,(e,t)=>{r(),a&&a(e,t)});return n.push(o),o}function a(e){return n.find(t=>e(t))||null}return{query:i,find:a,setIndex:e=>{t.index=e},getIndex:()=>t.index,cleanup:r}}function Ba(){}var Va=Object.create(null);function Ha(e){if(!Va[e]){let t=wa(e);if(!t)return;Va[e]={config:t,redundancy:za(t)}}return Va[e]}function Ua(e,t,n){let r,i;if(typeof e==`string`){let t=ya(e);if(!t)return n(void 0,424),Ba;i=t.send;let a=Ha(e);a&&(r=a.redundancy)}else{let t=ba(e);if(t){r=za(t);let n=ya(e.resources?e.resources[0]:``);n&&(i=n.send)}}return!r||!i?(n(void 0,424),Ba):r.query(t,i,n)().abort}function Wa(){}function Ga(e){e.iconsLoaderFlag||(e.iconsLoaderFlag=!0,setTimeout(()=>{e.iconsLoaderFlag=!1,Ma(e)}))}function Ka(e){let t=[],n=[];return e.forEach(e=>{(e.match(Xi)?t:n).push(e)}),{valid:t,invalid:n}}function qa(e,t,n){function r(){let n=e.pendingIcons;t.forEach(t=>{n&&n.delete(t),e.icons[t]||e.missing.add(t)})}if(n&&typeof n==`object`)try{if(!Ji(e,n).length){r();return}}catch(e){console.error(e)}r(),Ga(e)}function Ja(e,t){e instanceof Promise?e.then(e=>{t(e)}).catch(()=>{t(null)}):t(e)}function Ya(e,t){e.iconsToLoad=e.iconsToLoad?e.iconsToLoad.concat(t).sort():t,e.iconsQueueFlag||(e.iconsQueueFlag=!0,setTimeout(()=>{e.iconsQueueFlag=!1;let{provider:t,prefix:n}=e,r=e.iconsToLoad;if(delete e.iconsToLoad,!r||!r.length)return;let i=e.loadIcon;if(e.loadIcons&&(r.length>1||!i)){Ja(e.loadIcons(r,n,t),t=>{qa(e,r,t)});return}if(i){r.forEach(r=>{Ja(i(r,n,t),t=>{qa(e,[r],t?{prefix:n,icons:{[r]:t}}:null)})});return}let{valid:a,invalid:o}=Ka(r);if(o.length&&qa(e,o,null),!a.length)return;let s=n.match(Xi)?ya(t):null;if(!s){qa(e,a,null);return}s.prepare(t,n,a).forEach(n=>{Ua(t,n,t=>{qa(e,n.icons,t)})})}))}var Xa=(e,t)=>{let n=Fa(Ia(e,!0,ea()));if(!n.pending.length){let e=!0;return t&&setTimeout(()=>{e&&t(n.loaded,n.missing,n.pending,Wa)}),()=>{e=!1}}let r=Object.create(null),i=[],a,o;return n.pending.forEach(e=>{let{provider:t,prefix:n}=e;if(n===o&&t===a)return;a=t,o=n,i.push(qi(t,n));let s=r[t]||(r[t]=Object.create(null));s[n]||(s[n]=[])}),n.pending.forEach(e=>{let{provider:t,prefix:n,name:i}=e,a=qi(t,n),o=a.pendingIcons||=new Set;o.has(i)||(o.add(i),r[t][n].push(i))}),i.forEach(e=>{let t=r[e.provider][e.prefix];t.length&&Ya(e,t)}),t?Pa(t,n,i):Wa};function Za(e,t){let n={...e};for(let e in t){let r=t[e],i=typeof r;e in ia?(r===null||r&&(i===`string`||i===`number`))&&(n[e]=r):i===typeof n[e]&&(n[e]=e===`rotate`?r%4:r)}return n}var Qa=/[\s,]+/;function $a(e,t){t.split(Qa).forEach(t=>{switch(t.trim()){case`horizontal`:e.hFlip=!0;break;case`vertical`:e.vFlip=!0}})}function eo(e,t=0){let n=e.replace(/^-?[0-9.]*/,``);function r(e){for(;e<0;)e+=4;return e%4}if(n===``){let t=parseInt(e);return isNaN(t)?0:r(t)}if(n!==e){let t=0;switch(n){case`%`:t=25;break;case`deg`:t=90}if(t){let i=parseFloat(e.slice(0,e.length-n.length));return isNaN(i)?0:(i/=t,i%1==0?r(i):0)}}return t}function to(e,t){let n=e.indexOf(`xlink:`)===-1?``:` xmlns:xlink="http://www.w3.org/1999/xlink"`;for(let e in t)n+=` `+e+`="`+t[e]+`"`;return`<svg xmlns="http://www.w3.org/2000/svg"`+n+`>`+e+`</svg>`}function no(e){return e.replace(/"/g,`'`).replace(/%/g,`%25`).replace(/#/g,`%23`).replace(/</g,`%3C`).replace(/>/g,`%3E`).replace(/\s+/g,` `)}function ro(e){return`data:image/svg+xml,`+no(e)}function io(e){return`url("`+ro(e)+`")`}var ao;function oo(){try{ao=window.trustedTypes.createPolicy(`iconify`,{createHTML:e=>e})}catch{ao=null}}function so(e){return ao===void 0&&oo(),ao?ao.createHTML(e):e}var co={...aa,inline:!1},lo={xmlns:`http://www.w3.org/2000/svg`,xmlnsXlink:`http://www.w3.org/1999/xlink`,"aria-hidden":!0,role:`img`},uo={display:`inline-block`},fo={backgroundColor:`currentColor`},po={backgroundColor:`transparent`},mo={Image:`var(--svg)`,Repeat:`no-repeat`,Size:`100% 100%`},ho={WebkitMask:fo,mask:fo,background:po};for(let e in ho){let t=ho[e];for(let n in mo)t[e+n]=mo[n]}var go={...co,inline:!0};function _o(e){return e+(e.match(/^[-0-9.]+$/)?`px`:``)}var vo=(e,t,n)=>{let r=t.inline?go:co,i=Za(r,t),a=t.mode||`svg`,o={},s=t.style||{},c={...a===`svg`?lo:{}};if(n){let e=Zi(n,!1,!0);if(e){let t=[`iconify`];for(let n of[`provider`,`prefix`])e[n]&&t.push(`iconify--`+e[n]);c.className=t.join(` `)}}for(let e in t){let n=t[e];if(n!==void 0)switch(e){case`icon`:case`style`:case`children`:case`onLoad`:case`mode`:case`ssr`:case`fallback`:break;case`_ref`:c.ref=n;break;case`className`:c[e]=(c[e]?c[e]+` `:``)+n;break;case`inline`:case`hFlip`:case`vFlip`:i[e]=n===!0||n===`true`||n===1;break;case`flip`:typeof n==`string`&&$a(i,n);break;case`color`:o.color=n;break;case`rotate`:typeof n==`string`?i[e]=eo(n):typeof n==`number`&&(i[e]=n);break;case`ariaHidden`:case`aria-hidden`:n!==!0&&n!==`true`&&delete c[`aria-hidden`];break;default:r[e]===void 0&&(c[e]=n)}}let l=M(e,i),u=l.attributes;if(i.inline&&(o.verticalAlign=`-0.125em`),a===`svg`){c.style={...o,...s},Object.assign(c,u);let e=0,n=t.id;return typeof n==`string`&&(n=n.replace(/-/g,`_`)),c.dangerouslySetInnerHTML={__html:so(ga(l.body,n?()=>n+`ID`+e++:`iconifyReact`))},(0,v.createElement)(`svg`,c)}let{body:d,width:f,height:p}=e,m=a===`mask`||a!==`bg`&&d.indexOf(`currentColor`)!==-1,h=to(d,{...u,width:f+``,height:p+``});return c.style={...o,"--svg":io(h),width:_o(u.width),height:_o(u.height),...uo,...m?fo:po,...s},(0,v.createElement)(`span`,c)};if(ea(!0),va(``,Aa),typeof document<`u`&&typeof window<`u`){let e=window;if(e.IconifyPreload!==void 0){let t=e.IconifyPreload,n=`Invalid IconifyPreload syntax.`;typeof t==`object`&&t&&(t instanceof Array?t:[t]).forEach(e=>{try{(typeof e!=`object`||!e||e instanceof Array||typeof e.icons!=`object`||typeof e.prefix!=`string`||!ra(e))&&console.error(n)}catch{console.error(n)}})}if(e.IconifyProviders!==void 0){let t=e.IconifyProviders;if(typeof t==`object`&&t)for(let e in t){let n=`IconifyProviders[`+e+`] is invalid.`;try{let r=t[e];if(typeof r!=`object`||!r||r.resources===void 0)continue;Ca(e,r)||console.error(n)}catch{console.error(n)}}}}function yo(e){let[t,n]=(0,v.useState)(!!e.ssr),[r,i]=(0,v.useState)({});function a(t){if(t){let t=e.icon;if(typeof t==`object`)return{name:``,data:t};let n=ta(t);if(n)return{name:t,data:n}}return{name:``}}let[o,s]=(0,v.useState)(a(!!e.ssr));function c(){let e=r.callback;e&&(e(),i({}))}function l(e){if(JSON.stringify(o)!==JSON.stringify(e))return c(),s(e),!0}function u(){var t;let n=e.icon;if(typeof n==`object`){l({name:``,data:n});return}let r=ta(n);if(l({name:n,data:r})){if(r===void 0){let e=Xa([n],u);i({callback:e})}else r&&((t=e.onLoad)==null||t.call(e,n))}}(0,v.useEffect)(()=>(n(!0),c),[]),(0,v.useEffect)(()=>{t&&u()},[e.icon,t]);let{name:d,data:f}=o;return f?vo({...Ii,...f},e,d):e.children?e.children:e.fallback?e.fallback:(0,v.createElement)(`span`,{})}var bo=(0,v.forwardRef)((e,t)=>yo({...e,_ref:t}));(0,v.forwardRef)((e,t)=>yo({inline:!0,...e,_ref:t}));var xo={UNKNOWN:`unknown`,ONOFF:`onoff`,BRIGHTNESS:`brightness`,COLOR_TEMP:`color_temp`,HS:`hs`,XY:`xy`,RGB:`rgb`,RGBW:`rgbw`,RGBWW:`rgbww`,WHITE:`white`},So=e=>(0,b.snakeCase)(e.substring(0,e.indexOf(`.`))),Co=(e,t)=>{let n=t?.display_precision;if(n!=null)return{maximumFractionDigits:n,minimumFractionDigits:n};if(Number.isInteger(Number(e?.attributes?.step))&&Number.isInteger(Number(e?.state)))return{maximumFractionDigits:0}},wo=(e,t)=>!!e.unit_of_measurement||!!e.state_class||(t||[]).includes(e.device_class||``),To=(e,t)=>{let n={maximumFractionDigits:2,...t};if(typeof e!=`string`)return n;if(!t||t.minimumFractionDigits===void 0&&t.maximumFractionDigits===void 0){let t=e.indexOf(`.`)>-1?e.split(`.`)[1].length:0;n.minimumFractionDigits=t,n.maximumFractionDigits=t}return n},Eo=(e,t=2)=>Math.round(e*10**t)/10**t,Do=(e,t)=>(Number.isNaN=Number.isNaN||function e(t){return typeof t==`number`&&e(t)},!Number.isNaN(Number(e))&&e!==``?new Intl.NumberFormat(`en-US`,To(e,{...t,useGrouping:!1})).format(Number(e)):typeof e==`string`?e:`${Eo(e,t?.maximumFractionDigits).toString()}${t?.style===`currency`?` ${t.currency}`:``}`),Oo=e=>{switch(e.language){case`cs`:case`de`:case`fi`:case`fr`:case`sk`:case`sv`:return` `;default:return``}},ko=(e,t)=>e===`°`?``:t&&e===`%`?Oo(t):` `;function Ao(e,t={}){let{suspendWhenHidden:n=!0,hiddenDelayMs:r=3e5,debug:i=!1,onStatusChange:a}=t,o=r,s=null,c=null,l=!1,u=null;e.connected?(i&&console.log(`[SR] Connection is already active → handleSuspendResume will manage suspension`),a?.(`connected`)):(i&&console.log(`[SR] Connection is not active`),a?.(`disconnected`));function d(){if(i&&console.log(`[SR] onHidden() triggered`),!n){i&&console.log(`[SR] suspendWhenHidden is false → skipping suspension`);return}if(l){i&&console.log(`[SR] Already suspended → skipping duplicate suspension`);return}l=!0;let t=new Promise(e=>{s=()=>{i&&console.log(`[SR] pendingResolve() called → lifting suspension`),l=!1,s=null,_(),e(),a?.(`connected`)}});i&&console.log(`[SR] Calling connection.suspendReconnectUntil(...)`),a?.(`pending-suspension`),e.suspendReconnectUntil(t),i&&console.log(`[SR] Starting hidden delay of ${o}ms before actual suspend()`),c=typeof window<`u`?window.setTimeout(()=>{c=null,document.hidden?(i&&console.log(`[SR] Hidden timeout elapsed → calling suspend()`),v(),g()):s&&(i&&console.log(`[SR] Hidden timeout elapsed but page is visible → resolving pendingResolve()`),s())},o):null,typeof window<`u`&&window.addEventListener(`focus`,f)}function f(){i&&console.log(`[SR] onVisibleOrResume() fired (page became visible)`),c!==null&&(clearTimeout(c),c=null,i&&console.log(`[SR] Cleared hiddenTimeoutId (user returned before allotted time)`)),s&&(i&&console.log(`[SR] Resolving pendingResolve() on actual resume`),s()),_()}function p(){document.hidden?(i&&console.log(`[SR] visibilitychange → HIDDEN`),d()):(i&&console.log(`[SR] visibilitychange → VISIBLE`),f())}function m(){i&&console.log(`[SR] resume event fired`),f()}function h(){i&&console.log(`[SR] pageshow event fired`),f()}function g(){u===null&&(typeof window>`u`||(u=window.setInterval(()=>{document.hidden||(i&&console.log(`[SR] visibility polling detected VISIBLE`),f())},2e3)))}function _(){u!==null&&typeof window<`u`&&(clearInterval(u),u=null)}function v(){if(!e.connected){i&&console.log(`[SR] Connection already suspended → skipping suspend()`);return}a?.(`suspended`),i&&console.log(`[SR] suspend() called → suspending connection`),typeof window<`u`&&window.stop(),e.suspend()}return document.addEventListener(`visibilitychange`,p,!1),document.addEventListener(`freeze`,v),document.addEventListener(`resume`,m),document.addEventListener(`pageshow`,h),i&&console.log(`[SR] handleSuspendResume() initialized; debugging is ON`),()=>{i&&console.log(`[SR] cleanup() called → removing listeners & clearing timeouts`),document.removeEventListener(`visibilitychange`,p,!1),document.removeEventListener(`freeze`,v),document.removeEventListener(`resume`,m),document.removeEventListener(`pageshow`,h),typeof window<`u`&&window.removeEventListener(`focus`,f),c!==null&&(i&&console.log(`[SR] cleanup: Clearing hiddenTimeoutId`),clearTimeout(c),c=null),_(),s&&(i&&console.log(`[SR] cleanup: Resolving pendingResolve() to let reconnection proceed`),s(),s=null,l=!1)}}function jo(e,t){let n=(()=>{switch(e){case 2:return`ERR_INVALID_AUTH: Invalid authentication. ${t?`Check your "Long-Lived Access Token".`:``}`;case 1:return`ERR_CANNOT_CONNECT: Unable to connect`;case 3:return`ERR_CONNECTION_LOST: Lost connection to home assistant.`;case 4:return`ERR_HASS_HOST_REQUIRED: Please enter a Home Assistant URL.`;case 5:return`ERR_INVALID_HTTPS_TO_HTTP: Cannot connect to Home Assistant instances over "http://".`;default:return null}})();return n===null?e?.error||e?.message||`Unknown Error (${e})`:n}function Mo(){try{return typeof window<`u`?window.top?.hassConnection:void 0}catch(e){console.error(`Error getting inherited connection`,e);return}}function No(e,t){let n=location&&location.search.includes(`auth_callback=1`),r=!!Mo(),i=!!t,a=!!In(e,!1);switch(!0){case n:return`auth-callback`;case r:return`inherited-auth`;case i:return`provided-token`;case a:return`saved-tokens`;default:return`user-request`}}var Po=async(e,t)=>{let n=No(e,t);if(n===`inherited-auth`)try{let{auth:e,conn:t}=await Mo();return{type:`success`,connection:t,auth:e}}catch(e){return{type:`error`,error:jo(e,t)}}if(n===`provided-token`&&t)try{let n=await en(e,t);return{type:`success`,connection:await jn({auth:n}),auth:n}}catch(e){return{type:`error`,error:jo(e,t)}}let r={saveTokens:Fn,loadTokens:()=>Promise.resolve(In(e))};if(e&&n===`user-request`){if(r.hassUrl=e,r.hassUrl===``)return{type:`error`,error:`Please enter a Home Assistant URL.`};if(r.hassUrl.indexOf(`://`)===-1)return{type:`error`,error:`Please enter your full URL, including the protocol part (https://).`};try{new URL(r.hassUrl)}catch(e){return console.error(`Error:`,e),{type:`error`,error:`Invalid URL`}}}let i;try{i=await tn(r)}catch(r){return r?.error===`invalid_grant`?(Pn(),Po(e,t)):n===`saved-tokens`&&r===1?{type:`failed`,cannotConnect:!0}:{type:`error`,error:jo(r,t)}}finally{typeof window<`u`&&location&&location.search.includes(`auth_callback=1`)&&history.replaceState(null,``,location.pathname)}let a;try{a=await jn({auth:i})}catch(e){if(n===`saved-tokens`){if(e===1)return{type:`failed`,cannotConnect:!0};e===2&&Fn(null)}return{type:`error`,error:jo(e,t)}}return{type:`success`,connection:a,auth:i}},Fo=e=>e.sendMessagePromise({type:`config/area_registry/list`}),Io=(e,t)=>e.subscribeEvents((0,b.debounce)(()=>Fo(e).then(e=>t.setState(e,!0)),500,{leading:!0,trailing:!0}),`area_registry_updated`),Lo=(e,t)=>on(`_areaRegistry`,Fo,Io,e,t),Ro=e=>e.sendMessagePromise({type:`config/floor_registry/list`}),zo=(e,t)=>e.subscribeEvents((0,b.debounce)(()=>Ro(e).then(e=>t.setState(e,!0)),500,{leading:!0,trailing:!0}),`floor_registry_updated`),Bo=(e,t)=>on(`_floorRegistry`,Ro,zo,e,t),Vo=async(e,{includeSystemGenerated:t=!1,includeInactiveUsers:n=!1}={})=>(await e.sendMessagePromise({type:`config/auth/list`})).filter(e=>!(!t&&e.system_generated||!n&&!e.is_active)),Ho=(e,t,n)=>(Vo(e,n).then(t).catch(e=>{console.warn(`subscribeUsers: failed to fetch users`,e),t([])}),()=>{}),Uo=e=>an(e,`_usr`,()=>un(e),void 0),Wo=(e,t)=>Uo(e).subscribe(t);xo.HS,xo.XY,xo.RGB,xo.RGBW,xo.RGBWW,xo.COLOR_TEMP,xo.BRIGHTNESS,xo.WHITE;function P(e){return typeof e==`string`?new Date(e):e}function F(){let e=e=>qr(e),t=()=>qo.getState();return{formatDate:n=>{let r=P(n),{locale:i,config:a}=t();return!i||!a?e(r):Ir(r,a,i)},formatTime:n=>{let r=P(n),{locale:i,config:a}=t();return!i||!a?e(r):Lr(r,a,i)},formatTimeWithoutAmPm:e=>{let n=P(e),{locale:r,config:i}=t();return!r||!i?`${n.getHours().toString().padStart(2,`0`)}:${n.getMinutes().toString().padStart(2,`0`)}`:Rr(n,i,r)},formatHour:e=>{let n=P(e),{locale:r,config:i}=t();return!r||!i?n.getHours().toString().padStart(2,`0`):zr(n,i,r)},formatAmPmSuffix:e=>{let n=P(e),{locale:r,config:i}=t();return!r||!i?n.getHours()>=12?`PM`:`AM`:ii(n,r,i)},formatMinute:e=>{let n=P(e),{locale:r,config:i}=t();return!r||!i?n.getMinutes().toString().padStart(2,`0`):Br(n,i,r)},formatSeconds:e=>{let n=P(e),{locale:r,config:i}=t();return!r||!i?n.getSeconds().toString().padStart(2,`0`):Vr(n,i,r)},formatDateTime:n=>{let r=P(n),{locale:i,config:a}=t();return!i||!a?e(r):Hr(r,a,i)},formatDateTimeWithSeconds:n=>{let r=P(n),{locale:i,config:a}=t();return!i||!a?e(r):Ur(r,i,a)},formatShortDateTime:n=>{let r=P(n),{locale:i,config:a}=t();return!i||!a?e(r):Wr(r,i,a)},formatShortDateTimeWithYear:n=>{let r=P(n),{locale:i,config:a}=t();return!i||!a?e(r):Gr(r,i,a)},formatShortDateTimeWithConditionalYear:n=>{let r=P(n),{locale:i,config:a}=t();return!i||!a?e(r):Kr(r,i,a)},formatDateTimeWithBrowserDefaults:e=>qr(P(e)),formatDateTimeNumeric:n=>{let r=P(n),{locale:i,config:a}=t();return!i||!a?e(r):Jr(r,i,a)},formatDateWeekdayDay:n=>{let r=P(n),{locale:i,config:a}=t();return!i||!a?e(r):Yr(r,i,a)},formatDateShort:n=>{let r=P(n),{locale:i,config:a}=t();return!i||!a?e(r):Xr(r,i,a)},formatDateVeryShort:n=>{let r=P(n),{locale:i,config:a}=t();return!i||!a?e(r):Zr(r,i,a)},formatDateMonthYear:n=>{let r=P(n),{locale:i,config:a}=t();return!i||!a?e(r):Qr(r,i,a)},formatDateMonth:n=>{let r=P(n),{locale:i,config:a}=t();return!i||!a?e(r):$r(r,i,a)},formatDateYear:n=>{let r=P(n),{locale:i,config:a}=t();return!i||!a?e(r):ei(r,i,a)},formatDateWeekday:n=>{let r=P(n),{locale:i,config:a}=t();return!i||!a?e(r):ti(r,i,a)},formatDateWeekdayShort:n=>{let r=P(n),{locale:i,config:a}=t();return!i||!a?e(r):ni(r,i,a)},formatDateNumeric:n=>{let r=P(n),{locale:i,config:a}=t();return!i||!a?e(r):ri(r,i,a)}}}async function Go(e,t){try{let{connection:n,hassUrl:r}=qo.getState(),i=await fetch(`${r}/api${e}`,{method:`GET`,...t??{},headers:{Authorization:`Bearer `+n?.options.auth?.accessToken,"Content-type":`application/json;charset=UTF-8`,...t?.headers??{}}});return i.status===200?{status:`success`,data:await i.json()}:{status:`error`,data:i.statusText}}catch(t){return console.error(`API Error:`,t),{status:`error`,data:`API Request failed for endpoint "${e}", follow instructions here: https://shannonhochkins.github.io/ha-component-kit/?path=/docs/core-hooks-usehass-hass-callapi--docs.`}}}var Ko=(e,t)=>{let{last_changed:n,last_updated:r,context:i,...a}=e,{last_changed:o,last_updated:s,context:c,...l}=t;return JSON.stringify(a)===JSON.stringify(l)},qo=Hn((e,t)=>({sensorNumericDeviceClasses:[],setSensorNumericDeviceClasses:t=>e({sensorNumericDeviceClasses:t}),locale:null,setLocale:t=>e({locale:t}),routes:[],setRoutes:t=>e(()=>({routes:t})),entities:{},devices:{},setDevices:t=>e(()=>({devices:t})),entitiesRegistryDisplay:{},setEntitiesRegistryDisplay:t=>e(()=>({entitiesRegistryDisplay:t})),areas:{},setAreas:t=>e(()=>({areas:t})),floors:{},services:{},setServices:t=>e(()=>({services:t})),setFloors:t=>e(()=>({floors:t})),setHassUrl:t=>e({hassUrl:t}),hassUrl:null,hash:``,locales:null,setLocales:t=>e({locales:t}),setHash:t=>e({hash:t}),setPortalRoot:t=>e({portalRoot:t}),windowContext:window,setWindowContext:t=>e({windowContext:t}),setEntities:t=>e(e=>{let n=!1,r={...e.entities};for(let[i,a]of Object.entries(t)){let t=e.entities[i];if(!t){r[i]=a,n=!0;continue}Ko(t,a)||(r[i]=a,n=!0)}return n?{entities:r,lastUpdated:Date.now(),ready:!0}:e}),connectionStatus:`pending`,setConnectionStatus:t=>e({connectionStatus:t}),connection:null,setConnection:t=>e({connection:t}),cannotConnect:!1,setCannotConnect:t=>e({cannotConnect:t}),ready:!1,setReady:t=>e({ready:t}),auth:null,setAuth:t=>e({auth:t}),config:null,setConfig:t=>e({config:t}),user:null,setUser:t=>e({user:t}),users:[],setUsers:t=>e({users:t}),error:null,setError:t=>e({error:t}),globalComponentStyles:{},setGlobalComponentStyles:t=>e(()=>({globalComponentStyles:t})),disconnectCallbacks:[],onDisconnect:t=>e(e=>({disconnectCallbacks:[...e.disconnectCallbacks,t]})),triggerOnDisconnect:()=>e(e=>(e.disconnectCallbacks.forEach(e=>e()),{disconnectCallbacks:[]})),helpers:{logout(){let{reset:e}=I.getState(),{setError:n}=t();try{e(),Pn(),location&&location.reload()}catch(e){console.error(`Error:`,e),n(`Unable to log out!`)}},callService:(e=>{let{domain:n,service:r,serviceData:i,target:a,returnResponse:o}=e,{connection:s,ready:c}=t(),l=typeof a==`string`||(0,b.isArray)(a)?{entity_id:a}:a;if(!s||!c)return o?Promise.reject(Error(`callService: connection not established or not ready`)):void 0;try{let e=dn(s,(0,b.snakeCase)(n),(0,b.snakeCase)(r),i??{},l,o);return o?e:void 0}catch(e){return console.error(`Error calling service:`,e),o?Promise.reject(e):void 0}}),addRoute(e){let{routes:n,setRoutes:r}=t();if(!n.find(t=>t.hash===e.hash)){let t=typeof window<`u`?window.location.hash.replace(`#`,``):``,i=t!==``&&t===e.hash;r([...n,{...e,active:i}])}},getRoute(e){let{routes:n}=t();return n.find(t=>t.hash===e)||null},getAllEntities(){return t().entities},joinHassUrl(e){let{connection:n}=t();return n?new URL(e,n.options.auth?.data.hassUrl).toString():``},callApi:Go,dateTime:{shouldUseAmPm:()=>{let{locale:e}=t();return!e||ar(e)},getTimeZone(){let{locale:e,config:n}=t();return!n||!e?`UTC`:ir(e.time_zone,n.time_zone)}}},formatter:{stateValue:e=>{let{config:n,entitiesRegistryDisplay:r,locale:i,sensorNumericDeviceClasses:a}=t();return!n||!i?``:as(e,n,r,i,a,e.state)},attributeValue:(e,n)=>{let{config:r,entitiesRegistryDisplay:i,locale:a}=t();return!r||!a?``:is(e,a,r,i,n)},...F()}})),I=Hn((e,t)=>({authenticated:!1,setAuthenticated:t=>e({authenticated:t}),subscriptions:{},addSubscription:(n,r)=>{if(!r)return;let i=t().subscriptions;if(i[n])try{i[n]()}catch{}e({subscriptions:{...i,[n]:r}})},removeSubscription:n=>{let r=t().subscriptions;if(!r[n])return;try{r[n]()}catch{}let i={...r};delete i[n],e({subscriptions:i})},unsubscribeAll:()=>{let n=t().subscriptions;for(let e of Object.keys(n))try{n[e]()}catch{}e({subscriptions:{}})},reset(){let{unsubscribeAll:e,setAuthenticated:n}=t(),{setAuth:r,setUser:i,setCannotConnect:a,setConfig:o,setConnection:s,setEntities:c,setError:l,setReady:u,setRoutes:d,setConnectionStatus:f}=qo.getState();r(null),d([]),u(!1),s(null),c({}),o(null),l(null),a(!1),i(null),f(`pending`),n(!1),e()}})),L=qo,Jo={};function Yo(e){Object.assign(Jo,e)}function Xo(e,t){let{search:n,replace:r,fallback:i}=t??{};return Jo[e]?typeof n==`string`&&typeof r==`string`?Jo[e].replace(`${n}`,r).trim():Jo[e]:i||e}var Zo=e=>e.sendMessagePromise({type:`config/entity_registry/list_for_display`}),Qo=(e,t)=>e.subscribeEvents((0,b.debounce)(()=>Zo(e).then(e=>t.setState(e,!0)),500,{leading:!0,trailing:!0}),`entity_registry_updated`),$o=(e,t)=>on(`_entityRegistryDisplay`,Zo,Qo,e,t),es=new Set([`temperature`,`current_temperature`,`target_temperature`,`target_temp_temp`,`target_temp_high`,`target_temp_low`,`target_temp_step`,`min_temp`,`max_temp`]),ts={light:{brightness:e=>Math.round(e/255*100).toString()},media_player:{volume_level:e=>Math.round(e*100).toString(),media_duration:e=>sr(e.toString(),`s`)}},ns={climate:{humidity:`%`,current_humidity:`%`,target_humidity_low:`%`,target_humidity_high:`%`,target_humidity_step:`%`,min_humidity:`%`,max_humidity:`%`},cover:{current_position:`%`,current_tilt_position:`%`},fan:{percentage:`%`},humidifier:{humidity:`%`,current_humidity:`%`,min_humidity:`%`,max_humidity:`%`},light:{color_temp:`mired`,max_mireds:`mired`,min_mireds:`mired`,color_temp_kelvin:`K`,min_color_temp_kelvin:`K`,max_color_temp_kelvin:`K`,brightness:`%`},sun:{azimuth:`°`,elevation:`°`},vacuum:{battery_level:`%`},valve:{current_position:`%`},sensor:{battery_level:`%`},media_player:{volume_level:`%`}},rs=(e,t,n)=>{let r=e.unit_system.length||``;switch(n){case`visibility`:return t.attributes.visibility_unit||r;case`precipitation`:return t.attributes.precipitation_unit||(r===`km`?`mm`:`in`);case`pressure`:return t.attributes.pressure_unit||(r===`km`?`hPa`:`inHg`);case`temperature`:case`templow`:return t.attributes.temperature_unit||e.unit_system.temperature;case`wind_speed`:return t.attributes.wind_speed_unit||`${r}/h`;case`humidity`:case`precipitation_probability`:return`%`;default:{let t=e.unit_system;return n in t?t[n]:``}}},is=(e,t,n,r,i,a)=>{let o=a===void 0?e.attributes[i]:a;if(o==null)return Xo(`unknown`);if(typeof o==`number`){let r=So(e.entity_id),a=ts[r]?.[i],s=a?a(o):Do(o),c=ns[r]?.[i];return r===`weather`?c=rs(n,e,i):es.has(i)&&(c=n.unit_system.temperature),c?`${s}${ko(c,t)}${c}`:s}if(typeof o==`string`&&hr(o,!0)){if(dr(o)){let e=new Date(o);if(gr(e))return Ur(e,t,n)}let e=new Date(o);if(gr(e))return Ir(e,n,t)}return Array.isArray(o)&&o.some(e=>e instanceof Object)||!Array.isArray(o)&&o instanceof Object?JSON.stringify(o):Array.isArray(o)?o.map(a=>is(e,t,n,r,i,a)).join(`, `):Xo(o)},as=(e,t,n,r,i,a)=>{let o=n?.[e.entity_id];return os(r,i,t,o,e.entity_id,e.attributes,a===void 0?e.state:a)},os=(e,t,n,r,i,a,o)=>{if(o===`unknown`||o===`unavailable`)return Xo(o);let s=So(i),c=s===`counter`||s===`number`||s===`input_number`;if(wo(a,s===`sensor`?t:[])||c){let e=a.unit_of_measurement;if(a.device_class===`duration`&&a.unit_of_measurement&&or[e]&&r?.display_precision===void 0)try{return sr(o,e)}catch{}if(a.device_class===`monetary`)try{return Do(o,{style:`currency`,currency:a.unit_of_measurement,minimumFractionDigits:2,...Co({state:o,attributes:a},r)})}catch{}let t=Do(o,Co({state:o,attributes:a},r)),n=a.unit_of_measurement;return n?`${t}${n}`:t}if([`date`,`input_datetime`,`time`].includes(s))try{let t=o.split(` `);if(t.length===2)return e?Hr(new Date(t.join(`T`)),n,e):new Date(t.join(`T`)).toLocaleString();if(t.length===1){if(o.includes(`-`))return e?Ir(new Date(`${o}T00:00`),n,e):new Date(`${o}T00:00`).toLocaleDateString();if(o.includes(`:`)){let t=new Date;return e?Lr(new Date(`${t.toISOString().split(`T`)[0]}T${o}`),n,e):new Date(`${t.toISOString().split(`T`)[0]}T${o}`).toLocaleTimeString()}}return o}catch{return o}if([`ai_task`,`button`,`conversation`,`event`,`image`,`input_button`,`notify`,`scene`,`stt`,`tag`,`tts`,`wake_word`,`datetime`].includes(s)||s===`sensor`&&a.device_class===`timestamp`)try{return e?Hr(new Date(o),n,e):new Date(o).toLocaleString()}catch{return o}if([`button`,`conversation`,`event`,`image`,`input_button`,`notify`,`scene`,`stt`,`tag`,`tts`,`wake_word`].includes(s)||s===`sensor`&&a.device_class===`timestamp`)try{return e?Hr(new Date(o),n,e):new Date(o).toLocaleString()}catch{return o}return Xo(o)},ss={exports:{}},cs={},ls;function us(){if(ls)return cs;ls=1;var e=typeof Symbol==`function`&&Symbol.for,t=e?Symbol.for(`react.element`):60103,n=e?Symbol.for(`react.portal`):60106,r=e?Symbol.for(`react.fragment`):60107,i=e?Symbol.for(`react.strict_mode`):60108,a=e?Symbol.for(`react.profiler`):60114,o=e?Symbol.for(`react.provider`):60109,s=e?Symbol.for(`react.context`):60110,c=e?Symbol.for(`react.async_mode`):60111,l=e?Symbol.for(`react.concurrent_mode`):60111,u=e?Symbol.for(`react.forward_ref`):60112,d=e?Symbol.for(`react.suspense`):60113,f=e?Symbol.for(`react.suspense_list`):60120,p=e?Symbol.for(`react.memo`):60115,m=e?Symbol.for(`react.lazy`):60116,h=e?Symbol.for(`react.block`):60121,g=e?Symbol.for(`react.fundamental`):60117,_=e?Symbol.for(`react.responder`):60118,v=e?Symbol.for(`react.scope`):60119;function y(e){if(typeof e==`object`&&e){var f=e.$$typeof;switch(f){case t:switch(e=e.type,e){case c:case l:case r:case a:case i:case d:return e;default:switch(e&&=e.$$typeof,e){case s:case u:case m:case p:case o:return e;default:return f}}case n:return f}}}function b(e){return y(e)===l}return cs.AsyncMode=c,cs.ConcurrentMode=l,cs.ContextConsumer=s,cs.ContextProvider=o,cs.Element=t,cs.ForwardRef=u,cs.Fragment=r,cs.Lazy=m,cs.Memo=p,cs.Portal=n,cs.Profiler=a,cs.StrictMode=i,cs.Suspense=d,cs.isAsyncMode=function(e){return b(e)||y(e)===c},cs.isConcurrentMode=b,cs.isContextConsumer=function(e){return y(e)===s},cs.isContextProvider=function(e){return y(e)===o},cs.isElement=function(e){return typeof e==`object`&&!!e&&e.$$typeof===t},cs.isForwardRef=function(e){return y(e)===u},cs.isFragment=function(e){return y(e)===r},cs.isLazy=function(e){return y(e)===m},cs.isMemo=function(e){return y(e)===p},cs.isPortal=function(e){return y(e)===n},cs.isProfiler=function(e){return y(e)===a},cs.isStrictMode=function(e){return y(e)===i},cs.isSuspense=function(e){return y(e)===d},cs.isValidElementType=function(e){return typeof e==`string`||typeof e==`function`||e===r||e===l||e===a||e===i||e===d||e===f||typeof e==`object`&&!!e&&(e.$$typeof===m||e.$$typeof===p||e.$$typeof===o||e.$$typeof===s||e.$$typeof===u||e.$$typeof===g||e.$$typeof===_||e.$$typeof===v||e.$$typeof===h)},cs.typeOf=y,cs}var ds;function fs(){return ds||(ds=1,ss.exports=us()),ss.exports}var ps,ms;function hs(){if(ms)return ps;ms=1;var e=fs(),t={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},n={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},r={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},i={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},a={};a[e.ForwardRef]=r,a[e.Memo]=i;function o(n){return e.isMemo(n)?i:a[n.$$typeof]||t}var s=Object.defineProperty,c=Object.getOwnPropertyNames,l=Object.getOwnPropertySymbols,u=Object.getOwnPropertyDescriptor,d=Object.getPrototypeOf,f=Object.prototype;function p(e,t,r){if(typeof t!=`string`){if(f){var i=d(t);i&&i!==f&&p(e,i,r)}var a=c(t);l&&(a=a.concat(l(t)));for(var m=o(e),h=o(t),g=0;g<a.length;++g){var _=a[g];if(!n[_]&&!(r&&r[_])&&!(h&&h[_])&&!(m&&m[_])){var v=u(t,_);try{s(e,_,v)}catch{}}}}return e}return ps=p,ps}hs();var gs=(v.useInsertionEffect?v.useInsertionEffect:!1)||function(e){return e()},_s=v.createContext(typeof HTMLElement<`u`?ct({key:`css`}):null);_s.Provider;var vs=function(e){return(0,v.forwardRef)(function(t,n){return e(t,(0,v.useContext)(_s),n)})},ys=v.createContext({}),bs={}.hasOwnProperty,xs=`__EMOTION_TYPE_PLEASE_DO_NOT_USE__`,Ss=function(e,t){var n={};for(var r in t)bs.call(t,r)&&(n[r]=t[r]);return n[xs]=e,n},Cs=function(e){var t=e.cache,n=e.serialized,r=e.isStringTag;return ut(t,n,r),gs(function(){return dt(t,n,r)}),null},ws=vs(function(e,t,n){var r=e.css;typeof r==`string`&&t.registered[r]!==void 0&&(r=t.registered[r]);var i=e[xs],a=[r],o=``;typeof e.className==`string`?o=lt(t.registered,a,e.className):e.className!=null&&(o=e.className+` `);var s=wt(a,void 0,v.useContext(ys));o+=t.key+`-`+s.name;var c={};for(var l in e)bs.call(e,l)&&l!==`css`&&l!==xs&&(c[l]=e[l]);return c.className=o,n&&(c.ref=n),v.createElement(v.Fragment,null,v.createElement(Cs,{cache:t,serialized:s,isStringTag:typeof i==`string`}),v.createElement(i,c))}),Ts=C.Fragment,Es=function(e,t,n){return bs.call(t,`css`)?C.jsx(ws,Ss(e,t),n):C.jsx(e,t,n)},Ds=function(e,t,n){return bs.call(t,`css`)?C.jsxs(ws,Ss(e,t),n):C.jsxs(e,t,n)},Os=e=>Symbol.iterator in e,ks=e=>`entries`in e,As=(e,t)=>{let n=e instanceof Map?e:new Map(e.entries()),r=t instanceof Map?t:new Map(t.entries());if(n.size!==r.size)return!1;for(let[e,t]of n)if(!r.has(e)||!Object.is(t,r.get(e)))return!1;return!0},js=(e,t)=>{let n=e[Symbol.iterator](),r=t[Symbol.iterator](),i=n.next(),a=r.next();for(;!i.done&&!a.done;){if(!Object.is(i.value,a.value))return!1;i=n.next(),a=r.next()}return!!i.done&&!!a.done};function Ms(e,t){return Object.is(e,t)?!0:typeof e!=`object`||!e||typeof t!=`object`||!t||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)?!1:Os(e)&&Os(t)?ks(e)&&ks(t)?As(e,t):js(e,t):As({entries:()=>Object.entries(e)},{entries:()=>Object.entries(t)})}function Ns(e){let t=v.useRef(void 0);return n=>{let r=e(n);return Ms(t.current,r)?t.current:t.current=r}}var Ps=new Set;function Fs({children:e,hassUrl:t,hassToken:n,portalRoot:r,windowContext:i,renderError:a=e=>e,handleResumeOptions:o}){let s=I(e=>e.addSubscription),c=I(e=>e.setAuthenticated),{hash:l,ready:u,error:d,cannotConnect:f,setError:p}=qo(Ns(e=>({hash:e.hash,routes:e.routes,ready:e.ready,error:e.error,cannotConnect:e.cannotConnect,auth:e.auth,setError:e.setError})));(0,v.useEffect)(()=>{let{setPortalRoot:e}=qo.getState();r&&e(r)},[r]),(0,v.useEffect)(()=>{let{setWindowContext:e}=qo.getState();i&&e(i)},[i]);let m=(0,v.useCallback)(async()=>{let{setError:e,setUser:r,setCannotConnect:i,setAuth:a,setConnection:l,setEntities:u,setConfig:d,setConnectionStatus:f,setAreas:p,setDevices:m,setFloors:h,setEntitiesRegistryDisplay:g,setServices:_,setUsers:v,setLocale:y,setSensorNumericDeviceClasses:b}=qo.getState(),x=await Po(t,n);if(x.type===`error`)c(!1),e(x.error);else if(x.type===`failed`)c(!1),i(!0);else if(x.type===`success`){let{connection:e,auth:t}=x;a(t),l(e),s(`entities`,An(e,e=>{u(e)})),s(`entity_registry_display`,$o(e,e=>{let t={};for(let n of e.entities)t[n.ei]={entity_id:n.ei,device_id:n.di,area_id:n.ai,labels:n.lb,translation_key:n.tk,platform:n.pl,entity_category:n.ec===void 0?void 0:e.entity_categories[n.ec],has_entity_name:n.hn,name:n.en,icon:n.ic,hidden:n.hb,display_precision:n.dp};g(t)})),s(`areas`,Lo(e,e=>{let t={};for(let n of e)t[n.area_id]=n;p(t)})),s(`devices`,Bs(e,e=>{let t={};for(let n of e)t[n.id]=n;m(t)})),s(`floors`,Bo(e,e=>{let t={};for(let n of e)t[n.floor_id]=n;h(t)})),s(`config`,gn(e,e=>{d(e)})),s(`current_user`,Wo(e,e=>{r(e)})),s(`services`,Cn(e,e=>{_(e)})),s(`users`,Ho(e,e=>{v(e)})),s(`language`,await Qn(e,`language`,e=>{if(e.value){let t=tr(e.value);y({...e.value,language:t})}else y(e.value)})),e.sendMessagePromise({type:`sensor/numeric_device_classes`}).then(e=>{b(e.numeric_device_classes)});let{onStatusChange:n,...i}=o||{},c=Ao(e,{suspendWhenHidden:!0,hiddenDelayMs:3e5,debug:!1,onStatusChange:e=>{f(e),n?.(e)},...i});s(`resume`,c)}},[t,n,o,s,c]);(0,v.useEffect)(()=>{let{setHassUrl:e}=qo.getState();e(t)},[t]),(0,v.useEffect)(()=>{let{setHash:e}=qo.getState();location.hash!==``&&location.hash.replace(`#`,``)!==l&&e(location.hash)},[l]),(0,v.useEffect)(()=>(typeof window<`u`&&window.addEventListener(`hashchange`,Is),()=>{typeof window<`u`&&window.removeEventListener(`hashchange`,Is)}),[]),(0,v.useEffect)(()=>()=>I.getState().reset(),[]);let h=(0,v.useCallback)(async()=>{if(!Ps.has(t)){Ps.add(t);try{I.getState().authenticated&&qo.getState().hassUrl!==t&&I.getState().reset(),c(!0),o?.onStatusChange?.(`pending`),await m()}catch(e){let t=jo(e);p(`Unable to connect to Home Assistant, please check the URL: "${t}"`)}}},[m,p,o,t,c]);return(0,v.useEffect)(()=>{h()},[h]),f?a(Ds(`p`,{children:[`Unable to connect to `,In(t)?.hassUrl,`, refresh the page and try again, or`,` `,Es(`a`,{onClick:L.getState().helpers.logout,children:`Logout`}),`.`]})):d===null?e(u):a(d)}function Is(){let{routes:e,setRoutes:t,setHash:n}=qo.getState();t(e.map(e=>e.hash===location.hash.replace(`#`,``)?{...e,active:!0}:{...e,active:!1})),n(location.hash)}function Ls(){let e=L(e=>e.config);return(0,v.useMemo)(()=>e,[e])}var Rs=e=>e.sendMessagePromise({type:`config/device_registry/list`}),zs=(e,t)=>e.subscribeEvents((0,b.debounce)(()=>Rs(e).then(e=>t.setState(e,!0)),500,{leading:!0,trailing:!0}),`device_registry_updated`),Bs=(e,t)=>on(`_dr`,Rs,zs,e,t);function Vs({locale:e,children:t}){let n=Ls(),[r,i]=(0,v.useState)(!1),a=(0,v.useRef)(!1),o=(0,v.useRef)(null),s=qo(e=>e.setError),c=qo(e=>e.setLocales);return(0,v.useEffect)(()=>{if(!(e??n?.language))return;let t=Xn.find(({code:t})=>t===(e??n?.language));if(o.current!==t?.code&&(i(!1),a.current=!1,s(null)),!t)a.current=!1,s(`Locale "${e??n?.language}" not found, available options are "${Xn.map(({code:e})=>`${e}`).join(`, `)}"`);else{if(a.current)return;a.current=!0,o.current=t.code,t.fetch().then(e=>{a.current=!1,i(!0),Yo(e),c(e)}).catch(e=>{a.current=!1,i(!0),s(`Error retrieving translations from Home Assistant: ${e?.message??e}`)})}},[n,r,c,s,e]),r?t:null}var Hs=Ci`
  0% {stroke-width:0; opacity:0;}
  50% {stroke-width:5; opacity:1;}
  100% {stroke-width:0; opacity:0;}
`;function Us({className:e}){return Es(`div`,{className:e,children:Ds(`svg`,{children:[Es(`path`,{d:`m 12.5,20 15,0 0,0 -15,0 z`}),Es(`path`,{d:`m 32.5,20 15,0 0,0 -15,0 z`}),Es(`path`,{d:`m 52.5,20 15,0 0,0 -15,0 z`}),Es(`path`,{d:`m 72.5,20 15,0 0,0 -15,0 z`})]})})}var Ws=Mi(Us)`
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
      animation: ${Hs} 1s ease-in-out 0s infinite alternate;
    }
    path:nth-of-type(2) {
      animation: ${Hs} 1s ease-in-out 0.1s infinite alternate;
    }
    path:nth-of-type(3) {
      animation: ${Hs} 1s ease-in-out 0.2s infinite alternate;
    }
    path:nth-of-type(4) {
      animation: ${Hs} 1s ease-in-out 0.3s infinite alternate;
    }
  }
`,Gs=Mi.div`
  width: 100%;
  height: 100%;
`,Ks=(0,v.memo)(function({children:e,hassUrl:t,hassToken:n,loading:r=Es(Ws,{}),onReady:i,options:a={},wrapperProps:o}){let s=(0,v.useRef)(!1),c=(0,v.useMemo)(()=>{try{return new URL(t).origin}catch(e){return console.log(`Error:`,e),null}},[t]);return!c||c===`null`||c===null?Es(Ts,{children:`Provide the hassUrl prop with a valid url to your home assistant instance.`}):Es(Fs,{hassUrl:c,hassToken:n,...a,children:t=>Es(Ts,{children:t?Es(Gs,{...o,children:Ds(Vs,{locale:a.locale,children:[i&&!s.current&&(i(),s.current=!0,null),e]})}):Es(Gs,{...o,children:r})})})}),qs=`-ms-`,Js=`-moz-`,Ys=`-webkit-`,Xs=`comm`,Zs=`rule`,Qs=`decl`,$s=`@import`,ec=`@namespace`,tc=`@keyframes`,nc=`@layer`,rc=Math.abs,ic=String.fromCharCode,ac=Object.assign;function oc(e,t){return uc(e,0)^45?(((t<<2^uc(e,0))<<2^uc(e,1))<<2^uc(e,2))<<2^uc(e,3):0}function sc(e){return e.trim()}function cc(e,t){return(e=t.exec(e))?e[0]:e}function R(e,t,n){return e.replace(t,n)}function lc(e,t,n){return e.indexOf(t,n)}function uc(e,t){return e.charCodeAt(t)|0}function dc(e,t,n){return e.slice(t,n)}function fc(e){return e.length}function pc(e){return e.length}function mc(e,t){return t.push(e),e}function hc(e,t){return e.map(t).join(``)}function gc(e,t){return e.filter(function(e){return!cc(e,t)})}var _c=1,vc=1,yc=0,bc=0,xc=0,Sc=``;function Cc(e,t,n,r,i,a,o,s){return{value:e,root:t,parent:n,type:r,props:i,children:a,line:_c,column:vc,length:o,return:``,siblings:s}}function wc(e,t){return ac(Cc(``,null,null,``,null,null,0,e.siblings),e,{length:-e.length},t)}function Tc(e){for(;e.root;)e=wc(e.root,{children:[e]});mc(e,e.siblings)}function Ec(){return xc}function Dc(){return xc=bc>0?uc(Sc,--bc):0,vc--,xc===10&&(vc=1,_c--),xc}function Oc(){return xc=bc<yc?uc(Sc,bc++):0,vc++,xc===10&&(vc=1,_c++),xc}function kc(){return uc(Sc,bc)}function Ac(){return bc}function jc(e,t){return dc(Sc,e,t)}function Mc(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function Nc(e){return _c=vc=1,yc=fc(Sc=e),bc=0,[]}function Pc(e){return Sc=``,e}function Fc(e){return sc(jc(bc-1,Rc(e===91?e+2:e===40?e+1:e)))}function Ic(e){for(;(xc=kc())&&xc<33;)Oc();return Mc(e)>2||Mc(xc)>3?``:` `}function Lc(e,t){for(;--t&&Oc()&&!(xc<48||xc>102||xc>57&&xc<65||xc>70&&xc<97););return jc(e,Ac()+(t<6&&kc()==32&&Oc()==32))}function Rc(e){for(;Oc();)switch(xc){case e:return bc;case 34:case 39:e!==34&&e!==39&&Rc(xc);break;case 40:e===41&&Rc(e);break;case 92:Oc()}return bc}function zc(e,t){for(;Oc()&&e+xc!==57&&(e+xc!==84||kc()!==47););return`/*`+jc(t,bc-1)+`*`+ic(e===47?e:Oc())}function Bc(e){for(;!Mc(kc());)Oc();return jc(e,bc)}function Vc(e){return Pc(Hc(``,null,null,null,[``],e=Nc(e),0,[0],e))}function Hc(e,t,n,r,i,a,o,s,c){for(var l=0,u=0,d=o,f=0,p=0,m=0,h=1,g=1,_=1,v=0,y=``,b=i,x=a,S=r,C=y;g;)switch(m=v,v=Oc()){case 40:if(m!=108&&uc(C,d-1)==58){lc(C+=R(Fc(v),`&`,`&\f`),`&\f`,rc(l?s[l-1]:0))!=-1&&(_=-1);break}case 34:case 39:case 91:C+=Fc(v);break;case 9:case 10:case 13:case 32:C+=Ic(m);break;case 92:C+=Lc(Ac()-1,7);continue;case 47:switch(kc()){case 42:case 47:mc(Wc(zc(Oc(),Ac()),t,n,c),c),(Mc(m||1)==5||Mc(kc()||1)==5)&&fc(C)&&dc(C,-1,void 0)!==` `&&(C+=` `);break;default:C+=`/`}break;case 123*h:s[l++]=fc(C)*_;case 125*h:case 59:case 0:switch(v){case 0:case 125:g=0;case 59+u:_==-1&&(C=R(C,/\f/g,``)),p>0&&(fc(C)-d||h===0&&m===47)&&mc(p>32?Gc(C+`;`,r,n,d-1,c):Gc(R(C,` `,``)+`;`,r,n,d-2,c),c);break;case 59:C+=`;`;default:if(mc(S=Uc(C,t,n,l,u,i,s,y,b=[],x=[],d,a),a),v===123){if(u===0)Hc(C,t,S,S,b,a,d,s,x);else{switch(f){case 99:if(uc(C,3)===110)break;case 108:if(uc(C,2)===97)break;default:u=0;case 100:case 109:case 115:}u?Hc(e,S,S,r&&mc(Uc(e,S,S,0,0,i,s,y,i,b=[],d,x),x),i,x,d,s,r?b:x):Hc(C,S,S,S,[``],x,0,s,x)}}}l=u=p=0,h=_=1,y=C=``,d=o;break;case 58:d=1+fc(C),p=m;default:if(h<1){if(v==123)--h;else if(v==125&&h++==0&&Dc()==125)continue}switch(C+=ic(v),v*h){case 38:_=u>0?1:(C+=`\f`,-1);break;case 44:s[l++]=(fc(C)-1)*_,_=1;break;case 64:kc()===45&&(C+=Fc(Oc())),f=kc(),u=d=fc(y=C+=Bc(Ac())),v++;break;case 45:m===45&&fc(C)==2&&(h=0)}}return a}function Uc(e,t,n,r,i,a,o,s,c,l,u,d){for(var f=i-1,p=i===0?a:[``],m=pc(p),h=0,g=0,_=0;h<r;++h)for(var v=0,y=dc(e,f+1,f=rc(g=o[h])),b=e;v<m;++v)(b=sc(g>0?p[v]+` `+y:R(y,/&\f/g,p[v])))&&(c[_++]=b);return Cc(e,t,n,i===0?Zs:s,c,l,u,d)}function Wc(e,t,n,r){return Cc(e,t,n,Xs,ic(Ec()),dc(e,2,-2),0,r)}function Gc(e,t,n,r,i){return Cc(e,t,n,Qs,dc(e,0,r),dc(e,r+1,-1),r,i)}function Kc(e,t,n){switch(oc(e,t)){case 5103:return Ys+`print-`+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return Ys+e+e;case 4855:return Ys+e.replace(`add`,`source-over`).replace(`substract`,`source-out`).replace(`intersect`,`source-in`).replace(`exclude`,`xor`)+e;case 4789:return Js+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return Ys+e+Js+e+qs+e+e;case 5936:switch(uc(e,t+11)){case 114:return Ys+e+qs+R(e,/[svh]\w+-[tblr]{2}/,`tb`)+e;case 108:return Ys+e+qs+R(e,/[svh]\w+-[tblr]{2}/,`tb-rl`)+e;case 45:return Ys+e+qs+R(e,/[svh]\w+-[tblr]{2}/,`lr`)+e}case 6828:case 4268:case 2903:return Ys+e+qs+e+e;case 6165:return Ys+e+qs+`flex-`+e+e;case 5187:return Ys+e+R(e,/(\w+).+(:[^]+)/,Ys+`box-$1$2`+qs+`flex-$1$2`)+e;case 5443:return Ys+e+qs+`flex-item-`+R(e,/flex-|-self/g,``)+(cc(e,/flex-|baseline/)?``:qs+`grid-row-`+R(e,/flex-|-self/g,``))+e;case 4675:return Ys+e+qs+`flex-line-pack`+R(e,/align-content|flex-|-self/g,``)+e;case 5548:return Ys+e+qs+R(e,`shrink`,`negative`)+e;case 5292:return Ys+e+qs+R(e,`basis`,`preferred-size`)+e;case 6060:return Ys+`box-`+R(e,`-grow`,``)+Ys+e+qs+R(e,`grow`,`positive`)+e;case 4554:return Ys+R(e,/([^-])(transform)/g,`$1`+Ys+`$2`)+e;case 6187:return R(R(R(e,/(zoom-|grab)/,Ys+`$1`),/(image-set)/,Ys+`$1`),e,``)+e;case 5495:case 3959:return R(e,/(image-set\([^]*)/,Ys+"$1$`$1");case 4968:return R(R(e,/(.+:)(flex-)?(.*)/,Ys+`box-pack:$3`+qs+`flex-pack:$3`),/space-between/,`justify`)+Ys+e+e;case 4200:if(!cc(e,/flex-|baseline/))return qs+`grid-column-align`+dc(e,t)+e;break;case 2592:case 3360:return qs+R(e,`template-`,``)+e;case 4384:case 3616:return n&&n.some(function(e,n){return t=n,cc(e.props,/grid-\w+-end/)})?~lc(e+(n=n[t].value),`span`,0)?e:qs+R(e,`-start`,``)+e+qs+`grid-row-span:`+(~lc(n,`span`,0)?cc(n,/\d+/):+cc(n,/\d+/)-cc(e,/\d+/))+`;`:qs+R(e,`-start`,``)+e;case 4896:case 4128:return n&&n.some(function(e){return cc(e.props,/grid-\w+-start/)})?e:qs+R(R(e,`-end`,`-span`),`span `,``)+e;case 4095:case 3583:case 4068:case 2532:return R(e,/(.+)-inline(.+)/,Ys+`$1$2`)+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(fc(e)-1-t>6)switch(uc(e,t+1)){case 109:if(uc(e,t+4)!==45)break;case 102:return R(e,/(.+:)(.+)-([^]+)/,`$1`+Ys+`$2-$3$1`+Js+(uc(e,t+3)==108?`$3`:`$2-$3`))+e;case 115:return~lc(e,`stretch`,0)?Kc(R(e,`stretch`,`fill-available`),t,n)+e:e}break;case 5152:case 5920:return R(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(t,n,r,i,a,o,s){return qs+n+`:`+r+s+(i?qs+n+`-span:`+(a?o:+o-r)+s:``)+e});case 4949:if(uc(e,t+6)===121)return R(e,`:`,`:`+Ys)+e;break;case 6444:switch(uc(e,uc(e,14)===45?18:11)){case 120:return R(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,`$1`+Ys+(uc(e,14)===45?`inline-`:``)+`box$3$1`+Ys+`$2$3$1`+qs+`$2box$3`)+e;case 100:return R(e,`:`,`:`+qs)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return R(e,`scroll-`,`scroll-snap-`)+e}return e}function qc(e,t){for(var n=``,r=0;r<e.length;r++)n+=t(e[r],r,e,t)||``;return n}function Jc(e,t,n,r){switch(e.type){case nc:if(e.children.length)break;case $s:case ec:case Qs:return e.return=e.return||e.value;case Xs:return``;case tc:return e.return=e.value+`{`+qc(e.children,r)+`}`;case Zs:if(!fc(e.value=e.props.join(`,`)))return``}return fc(n=qc(e.children,r))?e.return=e.value+`{`+n+`}`:``}function Yc(e){var t=pc(e);return function(n,r,i,a){for(var o=``,s=0;s<t;s++)o+=e[s](n,r,i,a)||``;return o}}function Xc(e){return function(t){t.root||(t=t.return)&&e(t)}}function Zc(e,t,n,r){if(e.length>-1&&!e.return)switch(e.type){case Qs:e.return=Kc(e.value,e.length,n);return;case tc:return qc([wc(e,{value:R(e.value,`@`,`@`+Ys)})],r);case Zs:if(e.length)return hc(n=e.props,function(t){switch(cc(t,r=/(::plac\w+|:read-\w+)/)){case`:read-only`:case`:read-write`:Tc(wc(e,{props:[R(t,/:(read-\w+)/,`:`+Js+`$1`)]})),Tc(wc(e,{props:[t]})),ac(e,{props:gc(n,r)});break;case`::placeholder`:Tc(wc(e,{props:[R(t,/:(plac\w+)/,`:`+Ys+`input-$1`)]})),Tc(wc(e,{props:[R(t,/:(plac\w+)/,`:`+Js+`$1`)]})),Tc(wc(e,{props:[R(t,/:(plac\w+)/,qs+`input-$1`)]})),Tc(wc(e,{props:[t]})),ac(e,{props:gc(n,r)})}return``})}}var Qc=typeof process<`u`&&({}.REACT_APP_SC_ATTR||{}.SC_ATTR)||`data-styled`,$c=`active`,el=`data-styled-version`,tl=`6.5.3`,nl=`/*!sc*/
`,rl=typeof window<`u`&&typeof document<`u`;function il(e){if(typeof process<`u`){let t={}[e];if(t!==void 0&&t!==``)return t!==`false`}}var al=!!(typeof SC_DISABLE_SPEEDY==`boolean`?SC_DISABLE_SPEEDY:il(`REACT_APP_SC_DISABLE_SPEEDY`)??il(`SC_DISABLE_SPEEDY`)??(typeof process<`u`&&!1)),ol=`sc-keyframes-`,sl={};function cl(e,...t){return Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length>0?` Args: ${t.join(`, `)}`:``}`)}var ll=new Map,ul=new Map,dl=1,fl=e=>{if(ll.has(e))return ll.get(e);for(;ul.has(dl);)dl++;let t=dl++;return ll.set(e,t),ul.set(t,e),t},pl=e=>ul.get(e),ml=(e,t)=>{dl=t+1,ll.set(e,t),ul.set(t,e)},hl=Object.freeze([]),gl=Object.freeze({});function _l(e,t,n=gl){return e.theme!==n.theme&&e.theme||t||n.theme}var vl=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,yl=/(^-|-$)/g;function bl(e){return e.replace(vl,`-`).replace(yl,``)}var xl=/(a)(d)/gi,Sl=e=>String.fromCharCode(e+(e>25?39:97));function Cl(e){let t,n=``;for(t=Math.abs(e);t>52;t=t/52|0)n=Sl(t%52)+n;return(Sl(t%52)+n).replace(xl,`$1-$2`)}var wl=5381,Tl=(e,t)=>{let n=t.length;for(;n;)e=33*e^t.charCodeAt(--n);return e},El=e=>Tl(wl,e);function Dl(e){return Cl(El(e)>>>0)}function Ol(e){return e.displayName||e.name||`Component`}function kl(e){return typeof e==`string`&&!0}function Al(e){return kl(e)?`styled.${e}`:`Styled(${Ol(e)})`}var jl=Symbol.for(`react.memo`),Ml=Symbol.for(`react.forward_ref`),Nl={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},Pl={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},Fl={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},Il={[Ml]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[jl]:Fl};function Ll(e){return(`type`in(t=e)&&t.type.$$typeof)===jl?Fl:`$$typeof`in e?Il[e.$$typeof]:Nl;var t}var Rl=Object.defineProperty,zl=Object.getOwnPropertyNames,Bl=Object.getOwnPropertySymbols,Vl=Object.getOwnPropertyDescriptor,Hl=Object.getPrototypeOf,Ul=Object.prototype;function Wl(e,t,n){if(typeof t!=`string`){let r=Hl(t);r&&r!==Ul&&Wl(e,r,n);let i=zl(t).concat(Bl(t)),a=Ll(e),o=Ll(t);for(let r=0;r<i.length;++r){let s=i[r];if(!(s in Pl||n&&n[s]||o&&s in o||a&&s in a)){let n=Vl(t,s);try{Rl(e,s,n)}catch{}}}}return e}function Gl(e){return typeof e==`function`}var Kl=Symbol.for(`react.forward_ref`);function ql(e){return e!=null&&(typeof e==`object`||typeof e==`function`)&&e.$$typeof===Kl&&`styledComponentId`in e}function Jl(e,t){return e&&t?e+` `+t:e||t||``}function Yl(e,t){return e.join(t||``)}function Xl(e){return typeof e==`object`&&!!e&&e.constructor.name===Object.name&&!(`props`in e&&e.$$typeof)}function Zl(e,t,n=!1){if(!n&&!Xl(e)&&!Array.isArray(e))return t;if(Array.isArray(t))for(let n=0;n<t.length;n++)e[n]=Zl(e[n],t[n]);else if(Xl(t))for(let n in t)e[n]=Zl(e[n],t[n]);return e}function Ql(e,t){Object.defineProperty(e,"toString",{value:t})}var $l=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let t=this._cIndex;if(e>this._cGroup)for(let n=this._cGroup;n<e;n++)t+=this.groupSizes[n];else for(let n=this._cGroup-1;n>=e;n--)t-=this.groupSizes[n];return this._cGroup=e,this._cIndex=t,t}insertRules(e,t){if(e>=this.groupSizes.length){let t=this.groupSizes,n=t.length,r=n;for(;e>=r;)if(r<<=1,r<0)throw cl(16,`${e}`);this.groupSizes=new Uint32Array(r),this.groupSizes.set(t),this.length=r;for(let e=n;e<r;e++)this.groupSizes[e]=0}let n=this.indexOfGroup(e+1),r=0;for(let i=0,a=t.length;i<a;i++)this.tag.insertRule(n,t[i])&&(this.groupSizes[e]++,n++,r++);r>0&&this._cGroup>e&&(this._cIndex+=r)}clearGroup(e){if(e<this.length){let t=this.groupSizes[e],n=this.indexOfGroup(e),r=n+t;this.groupSizes[e]=0;for(let e=n;e<r;e++)this.tag.deleteRule(n);t>0&&this._cGroup>e&&(this._cIndex-=t)}}getGroup(e){let t=``;if(e>=this.length||this.groupSizes[e]===0)return t;let n=this.groupSizes[e],r=this.indexOfGroup(e),i=r+n;for(let e=r;e<i;e++)t+=this.tag.getRule(e)+nl;return t}},eu=`style[${Qc}][${el}="${tl}"]`,tu=RegExp(`^${Qc}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),nu=e=>typeof ShadowRoot<`u`&&e instanceof ShadowRoot||`host`in e&&e.nodeType===11,ru=e=>{if(!e)return document;if(nu(e))return e;if(`getRootNode`in e){let t=e.getRootNode();if(nu(t))return t}return document},iu=(e,t,n)=>{let r=n.split(`,`),i;for(let n=0,a=r.length;n<a;n++)(i=r[n])&&e.registerName(t,i)},z=(e,t)=>{let n=(t.textContent??``).split(nl),r=[];for(let t=0,i=n.length;t<i;t++){let i=n[t].trim();if(!i)continue;let a=i.match(tu);if(a){let t=0|parseInt(a[1],10),n=a[2];t!==0&&(ml(n,t),iu(e,n,a[3]),e.getTag().insertRules(t,r)),r.length=0}else r.push(i)}},au=e=>{let t=ru(e.options.target).querySelectorAll(eu);for(let n=0,r=t.length;n<r;n++){let r=t[n];r&&r.getAttribute(Qc)!==$c&&(z(e,r),r.parentNode&&r.parentNode.removeChild(r))}},ou=!1;function su(){if(!1!==ou)return ou;if(typeof document<`u`){let e=document.head.querySelector(`meta[property="csp-nonce"]`);if(e)return ou=e.nonce||e.getAttribute(`content`)||void 0;let t=document.head.querySelector(`meta[name="sc-nonce"]`);if(t)return ou=t.getAttribute(`content`)||void 0}return ou=typeof __webpack_nonce__<`u`?__webpack_nonce__:void 0}var cu=(e,t)=>{let n=document.head,r=e||n,i=document.createElement(`style`),a=(e=>{let t=Array.from(e.querySelectorAll(`style[${Qc}]`));return t[t.length-1]})(r),o=a===void 0?null:a.nextSibling;i.setAttribute(Qc,$c),i.setAttribute(el,tl);let s=t||su();return s&&i.setAttribute(`nonce`,s),r.insertBefore(i,o),i},lu=class{constructor(e,t){this.element=cu(e,t),this.element.appendChild(document.createTextNode(``)),this.sheet=(e=>{if(e.sheet)return e.sheet;let t=e.getRootNode().styleSheets??document.styleSheets;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(r.ownerNode===e)return r}throw cl(17)})(this.element),this.length=0}insertRule(e,t){try{return this.sheet.insertRule(t,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){let t=this.sheet.cssRules[e];return t&&t.cssText?t.cssText:``}},uu=class{constructor(e,t){this.element=cu(e,t),this.nodes=this.element.childNodes,this.length=0}insertRule(e,t){if(e<=this.length&&e>=0){let n=document.createTextNode(t);return this.element.insertBefore(n,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:``}},du=rl,fu={isServer:!rl,useCSSOMInjection:!al},pu=class e{static registerId(e){return fl(e)}constructor(e=gl,t={},n){this.options=Object.assign(Object.assign({},fu),e),this.gs=t,this.keyframeIds=new Set,this.names=new Map(n),this.server=!!e.isServer,!this.server&&rl&&du&&(du=!1,au(this)),Ql(this,()=>(e=>{let t=e.getTag(),{length:n}=t,r=``;for(let i=0;i<n;i++){let n=pl(i);if(n===void 0)continue;let a=e.names.get(n);if(a===void 0||!a.size)continue;let o=t.getGroup(i);if(o.length===0)continue;let s=Qc+`.g`+i+`[id="`+n+`"]`,c=``;for(let e of a)e.length>0&&(c+=e+`,`);r+=o+s+`{content:"`+c+`"}/*!sc*/
`}return r})(this))}rehydrate(){!this.server&&rl&&au(this)}reconstructWithOptions(t,n=!0){let r=new e(Object.assign(Object.assign({},this.options),t),this.gs,n&&this.names||void 0);return r.keyframeIds=new Set(this.keyframeIds),!this.server&&rl&&t.target!==this.options.target&&ru(this.options.target)!==ru(t.target)&&au(r),r}allocateGSInstance(e){return this.gs[e]=(this.gs[e]||0)+1}getTag(){return this.tag||=(e=(({useCSSOMInjection:e,target:t,nonce:n})=>e?new lu(t,n):new uu(t,n))(this.options),new $l(e));var e}hasNameForId(e,t){var n;return(n=this.names.get(e)?.has(t))!=null&&n}registerName(e,t){fl(e),e.startsWith(ol)&&this.keyframeIds.add(e);let n=this.names.get(e);n?n.add(t):this.names.set(e,new Set([t]))}insertRules(e,t,n){this.registerName(e,t),this.getTag().insertRules(fl(e),n)}clearNames(e){this.names.has(e)&&this.names.get(e).clear()}clearRules(e){this.getTag().clearGroup(fl(e)),this.clearNames(e)}clearTag(){this.tag=void 0}},mu=new WeakSet,hu={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function gu(e,t){return t==null||typeof t==`boolean`||t===``?``:typeof t!=`number`||t===0||e in hu||e.startsWith(`--`)?String(t).trim():t+`px`}var _u=47;function vu(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let t=``;for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);t+=r>=65&&r<=90?`-`+String.fromCharCode(r+32):e[n]}return t.startsWith(`ms-`)?`-`+t:t}var yu=Symbol.for(`sc-keyframes`);function bu(e){return typeof e==`object`&&!!e&&yu in e}function xu(e){return Gl(e)&&!(e.prototype&&e.prototype.isReactComponent)}var Su=e=>e==null||!1===e||e===``,Cu=Symbol.for(`react.client.reference`);function wu(e){return e.$$typeof===Cu}function Tu(e,t){for(let n in e){let r=e[n];e.hasOwnProperty(n)&&!Su(r)&&(Array.isArray(r)&&mu.has(r)||Gl(r)?t.push(vu(n)+`:`,r,`;`):Xl(r)?(t.push(n+` {`),Tu(r,t),t.push(`}`)):t.push(vu(n)+`: `+gu(n,r)+`;`))}}function Eu(e,t,n,r,i=[]){if(Su(e))return i;let a=typeof e;if(a===`string`)return i.push(e),i;if(a===`function`)return wu(e)?i:xu(e)&&t?Eu(e(t),t,n,r,i):(i.push(e),i);if(Array.isArray(e)){for(let a=0;a<e.length;a++)Eu(e[a],t,n,r,i);return i}return ql(e)?(i.push(`.${e.styledComponentId}`),i):bu(e)?(n?(e.inject(n,r),i.push(e.getName(r))):i.push(e),i):wu(e)?i:Xl(e)&&e.toString===Object.prototype.toString?(Tu(e,i),i):(i.push(e.toString()),i)}var Du=El(tl),Ou=class{constructor(e,t,n){this.rules=e,this.componentId=t,this.baseHash=Tl(Du,t),this.baseStyle=n,pu.registerId(t)}generateAndInjectStyles(e,t,n){let r=this.baseStyle?this.baseStyle.generateAndInjectStyles(e,t,n):``;{let i=``;for(let r=0;r<this.rules.length;r++){let a=this.rules[r];if(typeof a==`string`)i+=a;else if(a){if(xu(a)){let r=a(e);typeof r==`string`?i+=r:r!=null&&!1!==r&&(i+=Yl(Eu(r,e,t,n)))}else i+=Yl(Eu(a,e,t,n))}}if(i){this.dynamicNameCache||=new Map;let e=n.hash?n.hash+i:i,a=this.dynamicNameCache.get(e);if(!a){if(a=Cl(Tl(Tl(this.baseHash,n.hash),i)>>>0),this.dynamicNameCache.size>=200){let e=this.dynamicNameCache.keys().next().value;e!==void 0&&this.dynamicNameCache.delete(e)}this.dynamicNameCache.set(e,a)}if(!t.hasNameForId(this.componentId,a)){let e=n(i,`.`+a,void 0,this.componentId);t.insertRules(this.componentId,a,e)}r=Jl(r,a)}}return r}},ku=/&/g;function Au(e,t){let n=0;for(;--t>=0&&e.charCodeAt(t)===92;)n++;return!(1&~n)}function ju(e){let t=e.length,n=``,r=0,i=0,a=0,o=!1,s=!1;for(let c=0;c<t;c++){let l=e.charCodeAt(c);if(a!==0||o||l!==_u||e.charCodeAt(c+1)!==42){if(o)l===42&&e.charCodeAt(c+1)===_u&&(o=!1,c++);else if(l!==34&&l!==39||Au(e,c)){if(a===0){if(l===123)i++;else if(l===125){if(i--,i<0){s=!0;let n=c+1;for(;n<t;){let t=e.charCodeAt(n);if(t===59||t===10)break;n++}n<t&&e.charCodeAt(n)===59&&n++,i=0,c=n-1,r=n;continue}i===0&&(n+=e.substring(r,c+1),r=c+1)}else l===59&&i===0&&(n+=e.substring(r,c+1),r=c+1)}}else a===0?a=l:a===l&&(a=0)}else o=!0,c++}return s||i!==0||a!==0?(r<t&&i===0&&a===0&&(n+=e.substring(r)),n):e}function Mu(e,t){let n=t+` `,r=`,`+n;for(let i=0;i<e.length;i++){let a=e[i];if(a.type===`rule`){a.value=(n+a.value).replaceAll(`,`,r);let e=a.props,t=[];for(let r=0;r<e.length;r++)t[r]=n+e[r];a.props=t}Array.isArray(a.children)&&a.type!==`@keyframes`&&Mu(a.children,t)}return e}function Nu({options:e=gl,plugins:t=hl}=gl){let n,r,i,a=(e,t,i)=>i.startsWith(r)&&i.endsWith(r)&&i.replaceAll(r,``).length>0?`.${n}`:e,o=t.slice();o.push(e=>{e.type===`rule`&&e.value.includes(`&`)&&(i||=RegExp(`\\${r}\\b`,`g`),e.props[0]=e.props[0].replace(ku,r).replace(i,a))}),e.prefix&&o.push(Zc),o.push(Jc);let s=[],c=Yc(o.concat(Xc(e=>s.push(e)))),l=(t,a=``,o=``,l=`&`)=>{n=l,r=a,i=void 0;let u=function(e){let t=e.indexOf(`//`)!==-1,n=e.indexOf(`}`)!==-1;if(!t&&!n)return e;if(!t)return ju(e);let r=e.length,i=``,a=0,o=0,s=0,c=0,l=0,u=!1;for(;o<r;){let t=e.charCodeAt(o);if(t!==34&&t!==39||Au(e,o)){if(s===0){if(t===_u&&o+1<r&&e.charCodeAt(o+1)===42){for(o+=2;o+1<r&&(e.charCodeAt(o)!==42||e.charCodeAt(o+1)!==_u);)o++;o+=2}else if(t!==40){if(t!==41){if(c>0)o++;else if(t===42&&o+1<r&&e.charCodeAt(o+1)===_u)i+=e.substring(a,o),o+=2,a=o,u=!0;else if(t===_u&&o+1<r&&e.charCodeAt(o+1)===_u){for(i+=e.substring(a,o);o<r&&e.charCodeAt(o)!==10;)o++;a=o,u=!0}else t===123?l++:t===125&&l--,o++}else c>0&&c--,o++}else c++,o++}else o++}else s===0?s=t:s===t&&(s=0),o++}return u?(a<r&&(i+=e.substring(a)),l===0?i:ju(i)):l===0?e:ju(e)}(t),d=Vc(o||a?o+` `+a+` { `+u+` }`:u);return e.namespace&&(d=Mu(d,e.namespace)),s=[],qc(d,c),s},u=e,d=wl;for(let e=0;e<t.length;e++)t[e].name||cl(15),d=Tl(d,t[e].name);return u!=null&&u.namespace&&(d=Tl(d,u.namespace)),u!=null&&u.prefix&&(d=Tl(d,`p`)),l.hash=d===wl?``:d.toString(),l}var Pu=new pu,Fu=Nu(),Iu=v.createContext({shouldForwardProp:void 0,styleSheet:Pu,stylis:Fu,stylisPlugins:void 0});Iu.Consumer;function Lu(){return v.useContext(Iu)}function Ru(e){let t=Lu(),{styleSheet:n}=t,r=v.useMemo(()=>{let t=n;return e.sheet?t=e.sheet:e.target?t=t.reconstructWithOptions(e.nonce===void 0?{target:e.target}:{target:e.target,nonce:e.nonce},!1):e.nonce!==void 0&&(t=t.reconstructWithOptions({nonce:e.nonce})),e.disableCSSOMInjection&&(t=t.reconstructWithOptions({useCSSOMInjection:!1})),t},[e.disableCSSOMInjection,e.nonce,e.sheet,e.target,n]),i=v.useMemo(()=>e.stylisPlugins===void 0&&e.namespace===void 0&&e.enableVendorPrefixes===void 0?t.stylis:Nu({options:{namespace:e.namespace,prefix:e.enableVendorPrefixes},plugins:e.stylisPlugins??t.stylisPlugins}),[e.enableVendorPrefixes,e.namespace,e.stylisPlugins,t.stylis,t.stylisPlugins]),a=`shouldForwardProp`in e?e.shouldForwardProp:t.shouldForwardProp,o=e.stylisPlugins??t.stylisPlugins,s=v.useMemo(()=>({shouldForwardProp:a,styleSheet:r,stylis:i,stylisPlugins:o}),[a,r,i,o]);return v.createElement(Iu.Provider,{value:s},e.children)}var zu=v.createContext(void 0);zu.Consumer;function B(){let e=v.useContext(zu);if(!e)throw cl(18);return e}function Bu(e){let t=v.useContext(zu),n=v.useMemo(()=>function(e,t){if(!e)throw cl(14);if(Gl(e))return e(t);if(Array.isArray(e)||typeof e!=`object`)throw cl(8);return t?Object.assign(Object.assign({},t),e):e}(e.theme,t),[e.theme,t]);return e.children?v.createElement(zu.Provider,{value:n},e.children):null}var Vu=Object.prototype.hasOwnProperty,Hu={};function V(e,t){let n=typeof e==`string`?bl(e):`sc`;Hu[n]=(Hu[n]||0)+1;let r=n+`-`+Dl(tl+n+Hu[n]);return t?t+`-`+r:r}function Uu(e,t,n){let r=ql(e),i=e,a=!kl(e),{attrs:o=hl,componentId:s=V(t.displayName,t.parentComponentId),displayName:c=Al(e)}=t,l=t.displayName&&t.componentId?bl(t.displayName)+`-`+t.componentId:t.componentId||s,u=r&&i.attrs?i.attrs.concat(o).filter(Boolean):o,{shouldForwardProp:d}=t;if(r&&i.shouldForwardProp){let e=i.shouldForwardProp;if(t.shouldForwardProp){let n=t.shouldForwardProp;d=(t,r)=>e(t,r)&&n(t,r)}else d=e}let f=new Ou(n,l,r?i.componentStyle:void 0);function p(e,t){return function(e,t,n){let{attrs:r,componentStyle:i,defaultProps:a,foldedComponentIds:o,styledComponentId:s,target:c}=e,l=v.useContext(zu),u=Lu(),d=e.shouldForwardProp||u.shouldForwardProp,f=_l(t,l,a)||gl,p,m;{let e=v.useRef(null),n=e.current;if(n!==null&&n[1]===f&&n[2]===u.styleSheet&&n[3]===u.stylis&&n[7]===i&&function(e,t,n){let r=e,i=t,a=0;for(let e in i)if(Vu.call(i,e)&&(a++,r[e]!==i[e]))return!1;return a===n}(n[0],t,n[4]))p=n[5],m=n[6];else{p=function(e,t,n){let r=Object.assign(Object.assign({},t),{className:void 0,theme:n}),i=e.length>1;for(let n=0;n<e.length;n++){let a=e[n],o=Gl(a)?a(i?Object.assign({},r):r):a;for(let e in o)e===`className`?r.className=Jl(r.className,o[e]):e===`style`?r.style=Object.assign(Object.assign({},r.style),o[e]):e in t&&t[e]===void 0||(r[e]=o[e])}return`className`in t&&typeof t.className==`string`&&(r.className=Jl(r.className,t.className)),r}(r,t,f),m=i.generateAndInjectStyles(p,u.styleSheet,u.stylis);let n=0;for(let e in t)Vu.call(t,e)&&n++;e.current=[t,f,u.styleSheet,u.stylis,n,p,m,i]}}let h=p.as||c,g=function(e,t,n,r){let i={};for(let a in e)e[a]===void 0||a[0]===`$`||a===`as`||a===`theme`&&e.theme===n||(a===`forwardedAs`?i.as=e.forwardedAs:r&&!r(a,t)||(i[a]=e[a]));return i}(p,h,f,d),_=Jl(o,s);return m&&(_+=` `+m),p.className&&(_+=` `+p.className),g[kl(h)&&h.includes(`-`)?`class`:`className`]=_,n&&(g.ref=n),(0,v.createElement)(h,g)}(m,e,t)}p.displayName=c;let m=v.forwardRef(p);return m.attrs=u,m.componentStyle=f,m.displayName=c,m.shouldForwardProp=d,m.foldedComponentIds=r?Jl(i.foldedComponentIds,i.styledComponentId):``,m.styledComponentId=l,m.target=r?i.target:e,Object.defineProperty(m,"defaultProps",{get(){return this._foldedDefaultProps},set(e){this._foldedDefaultProps=r?function(e,...t){for(let n of t)Zl(e,n,!0);return e}({},i.defaultProps,e):e}}),Ql(m,()=>`.${m.styledComponentId}`),a&&Wl(m,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),m}var Wu=new Set(`a.abbr.address.area.article.aside.audio.b.bdi.bdo.blockquote.body.button.br.canvas.caption.cite.code.col.colgroup.data.datalist.dd.del.details.dfn.dialog.div.dl.dt.em.embed.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.header.hgroup.hr.html.i.iframe.img.input.ins.kbd.label.legend.li.main.map.mark.menu.meter.nav.object.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.slot.small.span.strong.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.u.ul.var.video.wbr.circle.clipPath.defs.ellipse.feBlend.feColorMatrix.feComponentTransfer.feComposite.feConvolveMatrix.feDiffuseLighting.feDisplacementMap.feDistantLight.feDropShadow.feFlood.feFuncA.feFuncB.feFuncG.feFuncR.feGaussianBlur.feImage.feMerge.feMergeNode.feMorphology.feOffset.fePointLight.feSpecularLighting.feSpotLight.feTile.feTurbulence.filter.foreignObject.g.image.line.linearGradient.marker.mask.path.pattern.polygon.polyline.radialGradient.rect.stop.svg.switch.symbol.text.textPath.tspan.use`.split(`.`));function Gu(e,t){let n=[e[0]];for(let r=0,i=t.length;r<i;r+=1)n.push(t[r],e[r+1]);return n}var Ku=e=>(mu.add(e),e);function H(e,...t){if(Gl(e)||Xl(e))return Ku(Eu(Gu(hl,[e,...t])));let n=e;return t.length===0&&n.length===1&&typeof n[0]==`string`?Eu(n):Ku(Eu(Gu(n,t)))}function qu(e,t,n=gl){if(!t)throw cl(1,t);let r=(r,...i)=>e(t,n,H(r,...i));return r.attrs=r=>qu(e,t,Object.assign(Object.assign({},n),{attrs:Array.prototype.concat(n.attrs,r).filter(Boolean)})),r.withConfig=r=>qu(e,t,Object.assign(Object.assign({},n),r)),r}var Ju=e=>qu(Uu,e),U=Ju;Wu.forEach(e=>{U[e]=Ju(e)});var Yu=class{constructor(e,t){this.instanceRules=new Map,this.rules=e,this.componentId=t,this.isStatic=function(e){for(let t=0;t<e.length;t+=1){let n=e[t];if(Gl(n)&&!ql(n))return!1}return!0}(e),pu.registerId(this.componentId)}removeStyles(e,t){this.instanceRules.delete(e),this.rebuildGroup(t)}renderStyles(e,t,n,r){let i=this.componentId;if(this.isStatic){if(n.hasNameForId(i,i+e))this.instanceRules.has(e)||this.computeRules(e,t,n,r);else{let a=this.computeRules(e,t,n,r);n.insertRules(i,a.name,a.rules)}return}let a=this.instanceRules.get(e);if(this.computeRules(e,t,n,r),!n.server&&a){let t=a.rules,n=this.instanceRules.get(e).rules;if(t.length===n.length){let e=!0;for(let r=0;r<t.length;r++)if(t[r]!==n[r]){e=!1;break}if(e)return}}this.rebuildGroup(n)}computeRules(e,t,n,r){let i=Yl(Eu(this.rules,t,n,r)),a={name:this.componentId+e,rules:r(i,``)};return this.instanceRules.set(e,a),a}rebuildGroup(e){let t=this.componentId;e.clearRules(t);for(let n of this.instanceRules.values())e.insertRules(t,n.name,n.rules)}};function Xu(e,...t){let n=H(e,...t),r=`sc-global-${Dl(JSON.stringify(n))}`,i=new Yu(n,r),a=e=>{let t=Lu(),n=v.useContext(zu),a;{let e=v.useRef(null);e.current===null&&(e.current=t.styleSheet.allocateGSInstance(r)),a=e.current}t.styleSheet.server&&o(a,e,t.styleSheet,n,t.stylis);{let s=i.isStatic?[a,t.styleSheet,i]:[a,e,t.styleSheet,n,t.stylis,i],c=v.useRef(i);v.useLayoutEffect(()=>{t.styleSheet.server||(c.current!==i&&(t.styleSheet.clearRules(r),c.current=i),o(a,e,t.styleSheet,n,t.stylis))},s),v.useLayoutEffect(()=>()=>{t.styleSheet.server||i.removeStyles(a,t.styleSheet)},[a,t.styleSheet,i])}return t.styleSheet.server&&i.instanceRules.delete(a),null};function o(e,t,n,r,o){if(i.isStatic)i.renderStyles(e,sl,n,o);else{let s=Object.assign(Object.assign({},t),{theme:_l(t,r,a.defaultProps)});i.renderStyles(e,s,n,o)}}return v.memo(a)}var Zu,Qu=class{constructor(e,t){this[Zu]=!0,this.inject=(e,t=Fu)=>{let n=this.getName(t);if(!e.hasNameForId(this.id,n)){let r=t(this.rules,n,`@keyframes`);e.insertRules(this.id,n,r)}},this.name=e,this.id=ol+e,this.rules=t,fl(this.id),Ql(this,()=>{throw cl(12,String(this.name))})}getName(e=Fu){return e.hash?this.name+Cl(e.hash>>>0):this.name}};function $u(e,...t){let n=Yl(H(e,...t));return new Qu(Dl(n),n)}Zu=yu,`${Qc}`,`${Qc}`,`${Qc}`;var W=e=>`calc(var(--u) * ${e})`,ed={font:`var(--ha-font-family-body, Roboto, Noto, sans-serif)`,card:{border:`0.5px solid rgba(255, 255, 255, 0.05)`,on:`rgba(255, 255, 255, 0.018)`},bubble:{background:`rgba(255, 255, 255, 0.05)`,on:`rgba(255, 255, 255, 0.03)`,inset:`rgba(255, 255, 255, 0.035)`,header:`rgba(255, 255, 255, 0.1)`,icon:`rgba(255, 255, 255, 0.08)`,hover:`rgba(255, 255, 255, 0.09)`,pressed:`rgba(255, 255, 255, 0.14)`},text:{primary:`rgba(255, 255, 255, 0.92)`,secondary:`rgba(255, 255, 255, 0.62)`,muted:`rgba(255, 255, 255, 0.4)`},colors:{temperature:`#03a9f4`,humidity:`#00ff70`,alert:`#ff4d4d`,accent:`#4aa8e0`,warm:`#ffb43c`,calendar:`#03a9f4`,cover:`#b388ff`,success:`#5fce7e`},popup:{backdrop:`rgba(0, 0, 0, 0.62)`}},td=Xu`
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
`,nd={loading:`Connecting to Home Assistant…`,connection_lost:`No connection to Home Assistant`,connection_lost_hint:`Home Assistant may be restarting. The dashboard reconnects by itself as soon as it is back.`,connection_lost_since:`Gone for {time}`,not_loaded:`Better Wall Dashboard is not set up. Add the integration under Settings → Devices & services.`,temperature:`Temperature`,humidity:`Humidity`,open_openings:`Open windows and doors`,openings:`Windows and doors`,none_open:`Everything is closed`,open:`Open`,opening_tilted:`Tilted`,opening_ajar:`Ajar`,closed:`Closed`,travel_time:`Travel time to work`,travel_work_zone:`Work, as a zone`,travel_work_zone_hint:`Where the map’s route ends. Only the map: the minutes are the sensor’s. Empty: the sensor’s own destination.`,travel_work_address:`Or work’s address`,travel_work_address_hint:`Used when no zone is set. Stored in Home Assistant with the dashboard.`,quick_actions:`Quick actions`,on:`On`,off:`Off`,home:`Home`,away:`Away`,unavailable:`Unavailable`,unknown:`Unknown`,no_events:`No upcoming events`,all_day:`All day`,tomorrow:`Tomorrow`,happening_now:`Now`,event_day:`Day {index} of {count}`,calendar:`Calendar`,weather:`Weather`,forecast_daily:`Next days`,no_forecast:`This weather service provides no forecast.`,feels_like:`Feels like`,wind:`Wind`,rain:`Rain`,uv_index:`UV index`,pressure:`Pressure`,moon:`Moon`,moon_lit:`{percent} % lit`,moon_next_full:`Full moon {date}`,moon_new_moon:`New moon`,moon_waxing_crescent:`Waxing crescent`,moon_first_quarter:`First quarter`,moon_waxing_gibbous:`Waxing gibbous`,moon_full_moon:`Full moon`,moon_waning_gibbous:`Waning gibbous`,moon_last_quarter:`Last quarter`,moon_waning_crescent:`Waning crescent`,pressure_low:`Lowest in 3 days`,lightning_nearby:`Lightning nearby`,pin_title:`Enter PIN`,pin:`PIN for Home Assistant's sidebar`,pin_hint:`4 to 8 digits. Asked for before a long press on the clock opens Home Assistant's sidebar on the tablet. Empty: no PIN.`,pin_wrong:`Wrong PIN`,pin_locked:`Too many attempts. Try again in {seconds} s.`,pin_delete:`Delete`,pin_confirm:`Confirm`,lightning_within:`Within {range} {unit}`,thunderstorm:`Thunderstorm nearby`,lightning_none:`None`,lightning_count:`{count} strikes`,lightning_nearest:`Nearest strike`,lightning_direction:`Direction`,lightning_last:`Last strike`,pressure_high:`Highest in 3 days`,sunrise:`Sunrise`,sunset:`Sunset`,high_today:`Highest today`,low_today:`Lowest today`,today:`Today`,notifications:`Notifications`,no_notifications:`No new notifications`,dismiss:`Dismiss`,dismiss_all:`Dismiss all`,settings:`Settings`,system:`System`,guest_wifi:`Guest Wi-Fi`,guest_wifi_hint:`Scan with your phone camera to join.`,guest_wifi_missing:`No guest network is configured for this dashboard.`,network:`Network`,password:`Password`,signal:`Signal`,absence_mode:`Absence mode`,guest_mode:`Guest mode`,night_mode:`Night mode`,history:`History`,last_hours:`Last {hours} hours`,lowest:`Lowest`,highest:`Highest`,average:`Average`,route:`Route`,via:`via`,traffic_delay:`+{minutes} min traffic`,map_blocked:`Google blocked the map for this key. Add the Maps JavaScript API to the key’s API restrictions in the Google Cloud Console.`,map_key_error:`The map could not be loaded with this key. Enable the Maps JavaScript API and the Routes API for it in the Google Cloud Console.`,no_map:`Add a Google Maps API key (or an embed URL) in the editor to see the routes here.`,close:`Close`,reload:`Reload the dashboard`,app_error:`Something went wrong drawing this page.`,app_error_reloading:`Something went wrong drawing the dashboard. It reloads by itself in a moment.`,reload_hint:`Fetches the newest version, past the app’s cache.`,update_available:`A new version of the dashboard is installed.`,update_available_tap:`New version installed – tap to load it`,update:`Update`,kiosk:`Hide the Home Assistant sidebar`,edit_dashboard:`Edit dashboard`,edit_elsewhere:`Opens the editor in its own panel`,preview:`Preview`,portrait:`Portrait`,landscape:`Landscape`,version:`Version`,dashboard:`Dashboard`,empty_section:`Empty section`,empty_popup:`Nothing here yet. Add tiles to this button in the editor.`,not_found:`Entity not found`,editor_title:`Dashboard editor`,save:`Save`,saved:`Saved`,saving:`Saving…`,discard:`Discard changes`,unsaved:`Unsaved changes`,add:`Add`,remove:`Remove`,move_up:`Move up`,move_down:`Move down`,duplicate:`Duplicate`,new_dashboard:`New dashboard`,delete_dashboard:`Delete dashboard`,confirm_delete:`Delete “{name}”? Users assigned to it will see the default dashboard.`,tab_general:`General`,tab_sidebar:`Sidebar`,tab_pages:`Pages`,tab_buttons:`Buttons`,tab_users:`Users`,tab_json:`JSON`,name:`Name`,icon:`Icon`,entity:`Entity`,entities:`Entities`,background_image:`Or a picture’s address`,background_image_hint:`For example /local/wall.jpg. Empty uses the built-in image.`,background_dim:`Darken background`,background_mode:`Background shows`,background_mode_image:`A picture`,background_mode_color:`A plain colour`,background_color:`Colour`,background_blur:`Blur background`,status_icons:`Status icons`,wifi_signal:`Wi-Fi signal sensor of this tablet`,wifi_signal_hint:`The companion app’s “Wi-Fi signal strength” sensor.`,guest_qr_image:`QR code image entity`,guest_qr_image_hint:`The UniFi integration provides one per network. Used instead of the fields below when set.`,security:`Security`,hidden_network:`Hidden network`,room_climate:`Room climate`,hours:`Hours of history`,persons:`People`,travel_sensor:`Travel time sensor`,map_url:`Google Maps embed URL`,map_url_hint:`In Google Maps: plan the route, then Share → Embed a map, and copy the src of the iframe.`,maps_api_key:`Google Maps API key`,maps_api_key_hint:`Needs the Maps JavaScript API and the Routes API. The routes are then drawn on the dashboard’s own map, without Google’s overlays.`,calendars:`Calendars`,days:`Days`,weather_entity:`Weather entity`,outdoor_temperature:`Outdoor temperature sensor`,notifications_enabled:`Show notifications`,notifications_prefix:`ID prefix`,notifications_prefix_hint:`Only notifications whose ID starts with one of these: for example wall_all_ for every tablet and wall_living_ for this one. None shows every persistent notification.`,system_stats:`System statistics`,page:`Page`,add_page:`Add page`,column_split:`Column split (%)`,row_split:`Row split (%)`,section:`Section`,columns:`Columns`,rows:`Rows`,square_cells:`Square cells`,status_entities:`Header readings (up to two)`,status_icon_hint:`Empty: the entity’s own.`,add_status:`Add reading`,tiles:`Tiles`,pick_tile:`Add a tile`,pick_tile_hint:`Choose what it is; you set it up next.`,add_tile:`Add tile`,type:`Type`,width:`Width`,height:`Height`,button:`Button`,add_button:`Add button`,user:`User`,assigned_dashboard:`Dashboard`,start_page:`Opens on start`,admin:`Admin`,inactive:`Inactive`,json_hint:`The whole dashboard as stored. Invalid parts are dropped when saved.`,json_invalid:`This is not valid JSON.`,apply:`Apply`,tile_entity:`Entity button`,tile_entity_hint:`Switches, toggles, runs or presses one thing with a tap. A light opens up close on a double tap.`,tile_sensor:`Sensor with graph`,tile_sensor_hint:`A reading with its last day as a graph; a tap shows the history.`,tile_cover:`Cover`,tile_cover_hint:`A shutter or blind: up, stop, down, favourite positions, and its position on a double tap.`,tile_adaptive_cover:`Adaptive Cover Pro`,tile_adaptive_cover_hint:`A cover Adaptive Cover Pro steers: what steers it, and on a double tap why.`,acp_badge_auto:`Auto`,acp_badge_manual:`Manual`,acp_badge_weather:`Weather safety`,acp_badge_glare_zone:`Glare`,acp_badge_climate:`Climate`,acp_badge_cloud:`Cloudy`,acp_badge_custom_position:`Custom`,acp_badge_solar:`Solar tracking`,acp_badge_motion:`Nobody here`,acp_badge_off:`Off`,acp_badge_off_schedule:`Off schedule`,acp_reset_manual:`Back to automatic`,acp_target:`Target`,acp_actual:`Now`,acp_control:`Control`,acp_sun:`Sun`,acp_sun_on_window:`On the window`,acp_sun_off_window:`Not on the window`,acp_sun_away:`Sun not on the window: nothing to shade yet`,acp_switches:`Control`,acp_enabled:`Integration`,acp_automatic:`Automatic control`,acp_climate_mode:`Climate mode`,acp_motion_control:`Occupancy`,acp_decision:`Decision`,acp_details:`Details`,acp_manual_until:`Manual until`,acp_motion:`Occupancy`,acp_sun_window:`Sun on the window`,acp_last_action:`Last move`,acp_climate:`Climate`,acp_indoor:`Indoor`,acp_outdoor:`Outdoor`,acp_forecast:`Today’s plan`,acp_history:`Last 24 hours`,acp_history_target:`Target`,acp_history_actual:`Actual`,acp_window:`Window`,acp_sun_today:`Sun today`,acp_activity:`Activity`,acp_event_buffer:`Advanced — event buffer`,acp_no_activity:`Nothing happened in the last 24 hours.`,acp_events_count:`{shown} of {all} events`,acp_buffer_size:`Buffer size {size}`,acp_copy_diagnostics:`Copy diagnostics`,acp_copied:`Copied`,acp_filter_events:`Filter events…`,loading_short:`Loading…`,acp_tip_fov:`What the window sees: {from} to {to}`,acp_tip_blind:`Blind spot: {from} to {to}`,acp_tip_path:`The sun’s path today`,acp_tip_window:`The window faces {bearing}`,acp_tip_sun:`The sun now: {azimuth}, {elevation} high`,compass_n:`N`,compass_e:`E`,compass_s:`S`,compass_w:`W`,acp_status_active:`Active`,acp_status_calibrating:`Calibrating`,acp_status_outside_time_window:`Outside the schedule`,acp_status_position_delta_too_small:`Change too small`,acp_status_time_delta_too_small:`Waiting between moves`,acp_status_manual_override:`Held by hand`,acp_status_automatic_control_off:`Automatic control off`,acp_status_sun_not_visible:`Sun not on the window`,acp_status_weather_override_active:`Weather override`,acp_status_motion_timeout:`Nobody here`,acp_motion_not_configured:`Not set up`,acp_motion_motion_detected:`Someone here`,acp_motion_timeout_pending:`Leaving soon`,acp_motion_no_motion:`Nobody here`,acp_motion_holding:`Holding`,acp_motion_waiting_for_data:`Waiting for data`,acp_climate_summer_mode:`Summer`,acp_climate_winter_mode:`Winter`,acp_climate_intermediate:`In between`,acp_handler_weather:`Weather`,acp_handler_manual_override:`Manual`,acp_handler_custom_position:`Custom position`,acp_handler_motion_timeout:`Occupancy`,acp_handler_cloud_suppression:`Clouds`,acp_handler_climate:`Climate`,acp_handler_glare_zone:`Glare`,acp_handler_solar:`Sun`,acp_handler_default:`Default`,acp_decides:`decides`,acp_would:`would be {position}`,cover_open:`Open`,cover_closed:`Closed`,cover_opening:`Opening`,cover_closing:`Closing`,cover_up:`Up`,cover_stop:`Stop`,cover_down:`Down`,cover_position:`Position`,cover_tilt:`Tilt`,cover_active_when:`Shown as active`,cover_active_when_hint:`When the tile is lit: while light comes in, or while the cover is down.`,cover_active_open:`When open`,cover_active_closed:`When closed`,cover_active_never:`Never`,cover_stop_only_moving:`Stop only while moving`,cover_presets:`Positions`,cover_presets_hint:`Up to four, 0 to 100 %: a row of buttons under the controls where the tile has room, and in its details.`,cover_stop_only_moving_hint:`For covers that report when they move. One that does not would never show it.`,brightness:`Brightness`,light_power:`On / off`,light_color:`Colour`,light_temperature:`Colour temperature`,light_members:`Lights`,light_hide_presets:`Hide colour presets`,light_hide_presets_hint:`In the light’s details, opened with a double tap on the tile.`,tile_better_lighting:`Better Lighting room`,tile_better_lighting_hint:`A Better Lighting room: its light, its scenes, and what switched it.`,bl_presence:`Presence detected`,bl_nobody:`Nobody here`,bl_night:`Night mode`,bl_simulating:`Simulating presence`,bl_by_hand:`On by hand`,bl_automatic:`On automatically`,bl_switching_off:`Switching off`,bl_back_to_adaptive:`Back to adaptive`,bl_scenes:`Scenes`,bl_previous_scene:`Previous scene`,bl_next_scene:`Next scene`,bl_shown_scenes:`Scenes in the list`,bl_shown_scenes_hint:`Those switched off are left out of the list and skipped by the arrows.`,bl_button_entity:`Extra button`,bl_button_entity_hint:`Any entity, as one more button beside the room: a scene, a script, a switch.`,bl_button_icon:`Extra button icon`,options_json:`Options (JSON)`,nav_status:`Status & Wi-Fi`,nav_dashboards:`Dashboards`,nav_house:`Home`,menu:`Menu`,editor_menu:`Editor menu`,more:`More`,edit_json:`Edit as JSON`,device:`Device`,background:`Background`,security_heading:`Tablet security`,not_set:`Not set`,name_hint:`Empty uses the entity’s own name.`,empty_list:`Nothing here yet.`,empty_tiles:`No tiles yet. Add the first one below.`,add_quick_action:`Add quick action`,rules:`Show only when`,rules_hint:`All of these at once. Without any, it always shows.`,rules_count:`{count} rules`,rules_one:`1 rule`,add_rule:`Add rule`,rule_type:`Rule`,rule_state:`An entity is in a state`,rule_numeric:`A value is above or below`,rule_time:`A time of day`,rule_sun:`Day or night`,rule_home:`Somebody home`,rule_state_value:`State`,rule_state_value_hint:`As Home Assistant has it: on, off, home, playing …`,rule_not:`Any state but this one`,rule_above:`Above`,rule_below:`Below`,rule_after:`From`,rule_before:`Until`,rule_before_hint:`Earlier than the start runs through midnight.`,rule_day:`By day`,rule_night:`At night`,rule_anyone:`Somebody is home`,rule_nobody:`Nobody is home`,add_statistic:`Add statistic`,status_icons_hint:`Modes shown at the top of the sidebar, left of the Wi-Fi icon, each only while it is on: a helper, a switch or a binary sensor.`,open_network:`Open (no password)`,openings_hint:`Windows, doors, covers and locks. The sidebar counts the open ones.`,openings_hide_when_closed:`Only while something is open`,openings_hide_when_closed_hint:`The row leaves the sidebar while every window and door is shut.`,openings_only_open:`List only what is open`,openings_only_open_hint:`The popup leaves out what is shut.`,travel_name_hint:`Empty shows “Travel time to work”.`,map:`Map`,calendar_days_hint:`How many days with events the sidebar shows. It looks two weeks ahead.`,outdoor_temperature_hint:`Shown instead of the forecast’s temperature when set.`,lead_general:`The dashboard’s name, its background and the PIN guarding the tablet.`,lead_status:`The icons at the top of the sidebar, and the guest Wi-Fi they open.`,lead_climate:`The two graphs under the clock.`,lead_persons:`Who is home, two to a row.`,lead_openings:`Open windows and doors, counted in one row.`,lead_batteries:`Every battery in the house, found by itself, and which are running out.`,lead_travel:`The travel time row, and the map it opens.`,lead_quick:`One tap switches: one to a row up to three, two to a row from four.`,lead_calendar:`The upcoming events in the sidebar.`,lead_weather:`The weather in the sidebar’s footer, and the forecast it opens.`,lead_notifications:`The buttons in the sidebar’s footer: Home Assistant’s notifications behind the bell, and the settings.`,lead_system:`Readings shown in the settings popup.`,lead_pages:`The pages swipe in this order.`,lead_page:`How the page is divided, and the section in each cell.`,lead_section:`A section’s header, its grid, and the tiles in it.`,lead_buttons:`Up to five buttons along the bottom, each opening a popup of tiles.`,lead_button:`How the button looks in the bar, and what it opens: a popup of tiles, or an intercom.`,lead_users:`Which dashboard each user sees, full screen or not, and whose Home Assistant opens on it. Saved straight away.`,page_n:`Page {n}`,section_n:`Section {n}`,button_n:`Button {n}`,cell_n:`Cell {n}`,no_sections:`No sections yet`,layout:`Layout`,sections:`Sections`,sections_hint:`{cells} cells, filled row by row.`,split_hint:`Percentages, up to three, e.g. 75, 25.`,add_section:`Add section`,tiles_count:`{count} tiles`,section_header:`Header`,grid:`Grid`,square_cells_hint:`The same square cells in every section, so tiles line up across the page.`,button_columns_hint:`Columns of the popup’s grid.`,button_opens:`Opens`,button_opens_tiles:`A popup of tiles`,button_opens_intercom:`An intercom`,button_intercom:`Intercom`,button_intercom_hint:`Its camera. The button opens the intercom’s details straight away, as a tap on its tile does.`,kiosk_user_hint:`Without Home Assistant’s sidebar and header.`,start_page_hint:`Home Assistant opens on this dashboard for this user.`,about:`About`,about_blurb:`A full-screen dashboard for wall tablets, served by its own integration and set up here.`,about_version:`Integration`,about_page:`This page`,about_repo:`Documentation`,about_issues:`Report a problem`,clock:`Clock`,clock_style:`Style`,clock_digital:`Digital`,clock_analog:`Analog`,clock_seconds:`Show seconds`,lead_clock:`The time at the top of the sidebar. A long press on it opens Home Assistant’s sidebar.`,settings_enabled:`Show the settings button`,settings_enabled_hint:`The cog in the sidebar’s footer. Hidden, the tablet is reloaded from the editor instead.`,sidebar_only:`Only this dashboard in Home Assistant’s sidebar`,sidebar_only_hint:`Hides every other entry and the notifications from this user’s sidebar; the profile stays. Panels added later are hidden too.`,reload_tablets:`Reload tablets showing it`,tablets_reloaded:`Reloaded on {count} tablet(s) showing this dashboard.`,cancel:`Cancel`,delete:`Delete`,discard_title:`Discard unsaved changes?`,discard_text:`What was changed since the last save is lost.`,delete_title:`Delete “{name}”?`,add_status_icon:`Add status icon`,wifi_heading:`Wi-Fi`,background_media:`Background picture`,background_media_hint:`From Home Assistant’s media library. Empty uses the built-in picture.`,tile_media:`Media player`,tile_media_hint:`What plays, with its art, power, volume and controls; on a double tap the whole system and the room.`,tile_intercom:`Intercom`,tile_intercom_hint:`A Fermax Blue intercom: its camera, its doors, and who rang.`,intercom_ringing:`Ringing`,intercom_live:`Live`,intercom_offline:`Offline`,intercom_online:`Online`,intercom_rang:`Rang {time}`,intercom_never:`Never`,intercom_no_picture:`No picture yet`,intercom_open_door:`Open door`,intercom_tap_again:`Tap again`,intercom_doors:`Doors`,intercom_live_view:`Live picture`,intercom_next_camera:`Next camera`,intercom_f1:`F1`,intercom_call_guard:`Call the concierge`,intercom_dnd:`Do not disturb`,intercom_wifi:`Wi-Fi`,intercom_connection:`Connection`,intercom_open_on_ring:`Open on a ring`,intercom_open_on_ring_hint:`The details open by themselves when someone rings, with the camera.`,intercom_hide_picture:`No picture on the tile`,intercom_hide_picture_hint:`The last visitor’s picture is left off the tile; the details keep it.`,media_power:`Switch on or off`,media_volume:`Volume`,media_volume_up:`Louder`,media_volume_down:`Quieter`,media_mute:`Mute`,media_muted:`Muted`,media_play:`Play`,media_pause:`Pause`,media_previous:`Previous`,media_next:`Next`,media_stop:`Stop`,media_shuffle:`Shuffle`,media_repeat:`Repeat`,media_nothing:`Nothing playing`,media_current_source:`Current source`,media_now_playing:`Now playing`,media_audio_format:`Audio format`,media_sound_mode:`Sound mode`,media_decoder:`Decoder`,media_input_signal:`Input signal`,media_source_channels:`Source channels`,media_sample_rate:`Sample rate`,media_switches:`Outlets`,media_night:`Night mode`,media_speakers:`Speakers`,speaker_active:`Playing`,speaker_silent:`Silent`,speaker_unknown:`Unknown`,speaker_unpowered:`Switched off`,speaker_FL:`Front left`,speaker_FR:`Front right`,speaker_C:`Centre`,speaker_SL:`Surround left`,speaker_SR:`Surround right`,speaker_SBL:`Surround back left`,speaker_SBR:`Surround back right`,speaker_FHL:`Front height left`,speaker_FHR:`Front height right`,speaker_TML:`Top middle left`,speaker_TMR:`Top middle right`,speaker_RHL:`Rear height left`,speaker_RHR:`Rear height right`,speaker_SW1:`Subwoofer 1 (front)`,speaker_SW2:`Subwoofer 2 (front)`,speaker_SW3:`Subwoofer 3 (rear)`,speaker_SW4:`Subwoofer 4 (rear)`,media_players:`Further players`,media_players_hint:`What plays through it, e.g. the streaming box and the TV. The tile shows whichever of them and the main player has the most going on; on a tie, the earlier.`,media_power_entity:`Power button switches`,media_power_entity_hint:`Empty: the main player.`,media_volume_entity:`Volume of`,media_volume_entity_hint:`The player whose volume is shown and changed. Empty: the main player.`,media_volume_unit:`Volume in`,media_volume_auto:`Automatic (dB for a Denon receiver)`,media_volume_db:`Decibels`,media_volume_percent:`Percent`,media_presets:`Source presets`,media_presets_hint:`Shown in the details: one tap switches to the source.`,add_media_preset:`Add preset`,media_preset_kind:`Does`,media_preset_source:`Choose an input`,media_preset_app:`Open an app`,media_preset_run:`Run a script or scene`,media_preset_value:`Input`,media_preset_app_id:`App`,media_preset_app_hint:`Pick one, or type its package (e.g. com.plexapp.android). An LG TV lists its installed apps itself: choose “Choose an input” for it.`,media_switches_title:`Heading of the outlets`,media_switches_hint:`Outlets to switch in the details, e.g. the subwoofers’.`,add_media_switch:`Add outlet`,media_switch_subs:`Powers the subwoofers`,media_switch_subs_hint:`Drawn switched off in the room while this is off.`,media_devices:`Devices`,media_devices_hint:`Their power and what they show, in the details.`,add_media_device:`Add device`,media_device_info:`What it shows`,media_device_info_hint:`A sensor, e.g. “4K HDR”. Empty: its input.`,media_device_sources:`Inputs to choose from`,media_device_sources_hint:`A dropdown beside its power; a tap on the rest still switches it.`,media_sources:`Inputs`,media_night_entity:`Night mode`,media_night_entity_hint:`A switch, input boolean or script that quietens the system.`,media_night_text:`Night mode’s description`,media_sound_heading:`Sound`,media_mode_entity:`Sound mode from`,media_mode_entity_hint:`Empty: the volume player’s own, or Denon’s sensor where the HACS integration provides one.`,media_format_entity:`Source channels from`,media_format_entity_hint:`A sensor like “3/2/.1” or “5.1”. Found by itself for Denon’s HACS integration.`,media_layout:`Speakers in the room`,media_layout_hint:`Drawn in the details, lit by what the receiver plays.`,media_layout_bed:`At ear height`,media_layout_subs:`Subwoofers`,media_layout_heights:`Height speakers`,media_sofa:`Sofa`,media_sofa_none:`None`,media_sofa_straight:`Straight`,media_sofa_l_left:`L-shaped, chaise on the left`,media_sofa_l_right:`L-shaped, chaise on the right`,media_view_reset:`Back to the first view`,media_audio_info:`Audio`,media_listener:`Show a listener`,media_walls:`Show the walls`,media_screen:`On the screen`,media_screen_off:`Nothing`,media_screen_art:`What is playing`,media_screen_image:`A picture`,media_screen_picture:`Picture on the screen`,media_screen_picture_hint:`From Home Assistant’s media library, e.g. your receiver maker’s logo.`,media_listener_hint:`Someone seated in the middle of the sofa, where the speakers are aimed.`,media_room_movable:`Turn and move the room by hand`,media_room_movable_hint:`Drag to turn it; two fingers, a right-button drag or the wheel to pan and zoom.`,batteries:`Batteries`,batteries_critical:`{count} running out`,batteries_ok:`All fine`,batteries_none:`No batteries found`,batteries_none_critical:`No battery is running out`,battery_low:`Low`,battery_fine:`Fine`,batteries_enabled:`Show the batteries`,batteries_enabled_hint:`Every battery Home Assistant knows of, found by itself -- one added later shows too.`,batteries_hide_when_ok:`Only while one is running out`,batteries_hide_when_ok_hint:`The row is hidden while every battery is fine.`,batteries_only_critical:`List only those running out`,batteries_only_critical_hint:`The popup leaves the fine ones out.`,batteries_threshold:`Running out at`,batteries_threshold_hint:`A battery at or under this is shown in red.`,batteries_hidden:`Left out`,batteries_hidden_hint:`Batteries not to show, e.g. a phone’s.`,system_buttons:`Actions`,system_buttons_hint:`Up to twelve buttons in the settings popup: restarting Home Assistant, letting devices join the Zigbee network.`,add_system_button:`Add action`,system_button_confirm:`Tap again to confirm`,system_button_confirm_option:`Ask for a second tap`,system_button_confirm_option_hint:`For what should not happen by accident, like a restart.`,media_heights_front:`Front heights`,media_heights_rear:`Rear heights`,media_mount_wall:`Bookshelves high on the wall`,media_mount_ceiling:`Round, in the ceiling`,media_sub_output:`Subwoofer output`,media_sub_output_hint:`The receiver’s own switch for its subwoofer output; found by itself with Denon’s HACS integration. Off, every subwoofer is drawn switched off.`,media_listener_sleeps:`Asleep while everything is off`,media_listener_sleeps_hint:`The listener lies down on the sofa while the receiver and the TV are off.`,media_tv_entity:`TV switched on`,media_tv_entity_hint:`Its power lights the screen in the room. Empty: the receiver’s.`,media_screen_scale:`Picture size`,media_screen_scale_hint:`How much of the screen it takes, the rest left blue.`,media_screen_fit:`Picture fill`,media_screen_fit_contain:`Whole picture (letterbox)`,media_screen_fit_cover:`Fill, cropping`,media_screen_fit_stretch:`Stretch`,speaker_FWL:`Front wide left`,speaker_FWR:`Front wide right`,system_button_on_name:`Name while on`,system_button_off_name:`Name while off`,system_button_names_hint:`For a switch: what the button says in each state, e.g. “Stop Zigbee pairing” and “Allow Zigbee pairing”. Empty: the name.`,kiosk_preview:`Home Assistant’s sidebar`,kiosk_preview_hint_shown:`Shown in this tab. Tap to hide it here, as kiosk mode does.`,kiosk_preview_hint_hidden:`Hidden in this tab. Tap to show it again.`,fullscreen:`Full screen`,fullscreen_on:`On. Tap to leave.`,fullscreen_off:`Off. Tap to fill the screen.`,popup_close:`Popups close by themselves`,popup_close_hint:`After this long without a touch. The PIN’s closes after half a minute regardless.`,popup_close_after:`After {minutes} min`,popup_close_never:`Never`,hide_toasts:`Hide Home Assistant’s messages`,hide_toasts_hint:`The bar at the bottom saying an integration is starting and the like. Only while the dashboard shows; Home Assistant’s other pages keep them.`,update_available_badge:`A new version is ready: reload the dashboard`,media_extra:`Extra button`,media_extra_hint:`One more button of your own at the top right of the tile, beside the volume, and in the details under the outlets -- the room’s automatic lighting, say.`,media_extra_heading:`More`,media_extra_title:`Heading in the details`,media_extra_title_hint:`Above the extra button, under the outlets. Empty: “More”.`,remote:`Remote`,remote_up:`Up`,remote_down:`Down`,remote_left:`Left`,remote_right:`Right`,remote_back:`Back`,remote_home:`Home`,remote_menu:`Menu`,media_more:`More in the details`,media_more_hint:`Buttons of your own, and dropdowns for a select (the receiver’s display brightness, its sound mode), under the heading of the extra button. Not on the tile.`,add_media_more:`Add`,media_hide_controls_off:`No controls on the tile while off`,media_hide_controls_off_hint:`Previous, play and next are left out while nothing plays; the details keep them.`,media_no_art:`No album art from`,media_no_art_hint:`Players whose picture is ignored -- one that keeps sending its last cover while idle, say. The main player can be one.`,media_more_while:`Only while this is on`,media_more_while_hint:`E.g. the receiver its display brightness belongs to. Empty: always shown.`,tile_dishwasher:`Dishwasher`,tile_dishwasher_hint:`A dishwasher, from Home Connect or behind a smart plug (WashData), drawn as one: what runs, the time left, salt and rinse aid.`,tile_washer:`Washing machine`,tile_washer_hint:`A washer, from Home Connect or behind a smart plug (WashData), drawn as one: the drum turning, the time left, its program.`,tile_dryer:`Dryer`,tile_dryer_hint:`A dryer, from Home Connect or behind a smart plug (WashData), drawn as one: the drum turning, the time left, its program.`,appliance_ready:`Ready`,appliance_delayed:`Waiting to start`,appliance_running:`Running`,appliance_paused:`Paused`,appliance_attention:`Needs attention`,appliance_finished:`Done`,appliance_error:`Error`,appliance_aborting:`Stopping`,appliance_left:`{time} left`,appliance_starts_at:`Starts at {time}`,appliance_done_at:`Done at {time}`,plug_running_for:`Running for {time}`,plug_done_at:`Done at {time}`,plug_learning_hint:`WashData is still recognising the program: the time left follows once it is sure.`,plug_power_now:`Power now`,plug_last_run:`Last run`,plug_curve:`Power`,plug_expected:`Expected`,plug_this_run:`This run`,plug_elapsed:`Running for`,plug_energy_projected:`Expected use`,plug_runs:`Runs recorded`,appliance_door_open:`Door open`,appliance_needs_care:`Something to refill or see to`,appliance_low_salt:`Refill salt`,appliance_low_rinse_aid:`Refill rinse aid`,appliance_low_idos1:`Refill i-DOS 1`,appliance_low_idos2:`Refill i-DOS 2`,appliance_program:`Program`,appliance_power:`Power`,appliance_start:`Start`,appliance_pause:`Pause`,appliance_resume:`Resume`,appliance_abort:`Stop`,appliance_controls:`Run`,appliance_options:`Options`,appliance_salt:`Salt`,appliance_rinse_aid:`Rinse aid`,appliance_temperature:`Temperature`,appliance_spin:`Spin`,appliance_drying_target:`Drying target`,appliance_load:`Recommended load`,appliance_energy:`Energy (estimate)`,appliance_water:`Water (estimate)`,appliance_starts:`Runs so far`,appliance_level_full:`Full`,appliance_level_low:`Low`,appliance_level_empty:`Empty`,intercom_hide_f1:`No F1 button in the details`,intercom_hide_call_guard:`No concierge call in the details`,intercom_hide_wifi:`No Wi-Fi strength in the details`,intercom_hide_connection:`No connection status in the details`,intercom_opened:`Opened {time}`,intercom_waking:`Waking the camera…`,media_video_info:`Video`,media_video_input:`Video in`,media_video_output:`Video out`,media_hdr:`HDR`,media_color_format:`Colour format`,media_bit_depth:`Colour depth`,tile_music_assistant:`Music Assistant`,tile_music_assistant_hint:`What plays, with its controls; in the details the library, the player to play on, and party mode with a join code.`,music_play_on:`Play on`,music_move_here:`Move the music here`,music_add_to_queue:`Add to the queue`,music_queue:`Queue`,music_queue_empty:`Nothing in the queue`,music_up_next:`Up next · {count}`,music_play_from_here:`Play from here`,music_play_next:`Play next`,music_remove_from_queue:`Remove from the queue`,music_library:`Library`,music_playlists:`Playlists`,music_albums:`Albums`,music_artists:`Artists`,music_tracks:`Tracks`,music_radio:`Radio`,music_search:`Search Music Assistant`,music_loading:`Loading…`,music_failed:`Music Assistant did not answer.`,music_nothing_found:`Nothing here.`,music_party:`Party`,music_party_mode:`Party mode`,music_party_on:`Guests can join`,music_party_switching:`Switching…`,music_party_code:`Join code`,music_party_scan:`Scan to add your songs`,music_party_scan_hint:`Point your phone's camera at the code: no app, no account.`,button_opens_music:`Music Assistant`,button_music:`Music Assistant player`,button_music_hint:`The player to start with. The button opens Music Assistant's details straight away, as a tap on its tile does.`,music_party_needs_token:`Needs a Music Assistant admin token in the integration's options`,music_party_no_plugin:`Music Assistant's Party plugin is not set up`,music_party_failed:`Music Assistant refused the change`,tile_music_party:`Party mode`,tile_music_party_hint:`Music Assistant's party mode as a button: a tap switches it, the join code fills the tile while it is on, a double tap shows it large.`,music_party_start:`Start party mode`,music_party_karaoke:`Karaoke`,music_party_on_display:`On {name}`,music_party_show:`Show the Party dashboard`,music_party_shown:`Showing the Party dashboard`,music_idle:`Idle`,music_no_players:`No Music Assistant player`,music_party_hide_when_idle:`Only while Music Assistant plays`,music_party_hide_when_idle_hint:`The tile is left off the dashboard while nothing plays and no party is on.`,music_party_stop:`End party mode`},G={en:nd,de:{loading:`Verbindung zu Home Assistant wird hergestellt…`,connection_lost:`Keine Verbindung zu Home Assistant`,connection_lost_hint:`Home Assistant startet vielleicht gerade neu. Das Dashboard verbindet sich von selbst wieder, sobald es zurück ist.`,connection_lost_since:`Seit {time} getrennt`,not_loaded:`Better Wall Dashboard ist nicht eingerichtet. Die Integration unter Einstellungen → Geräte & Dienste hinzufügen.`,temperature:`Temperatur`,humidity:`Luftfeuchtigkeit`,open_openings:`Offene Fenster und Türen`,openings:`Fenster und Türen`,none_open:`Alles geschlossen`,open:`Offen`,opening_tilted:`Gekippt`,opening_ajar:`Angelehnt`,closed:`Geschlossen`,travel_time:`Fahrzeit Arbeit`,travel_work_zone:`Arbeitsort als Zone`,travel_work_zone_hint:`Wo die Route auf der Karte endet. Nur die Karte: die Minuten kommen weiter vom Sensor. Leer: das Ziel des Sensors.`,travel_work_address:`Oder die Adresse der Arbeit`,travel_work_address_hint:`Gilt, wenn keine Zone gewählt ist. Gespeichert in Home Assistant, beim Dashboard.`,quick_actions:`Quick Actions`,on:`An`,off:`Aus`,home:`Zuhause`,away:`Abwesend`,unavailable:`Nicht verfügbar`,unknown:`Unbekannt`,no_events:`Keine anstehenden Termine`,all_day:`Ganztägig`,tomorrow:`Morgen`,happening_now:`Jetzt`,event_day:`Tag {index} von {count}`,calendar:`Kalender`,weather:`Wetter`,forecast_daily:`Nächste Tage`,no_forecast:`Dieser Wetterdienst liefert keine Vorhersage.`,feels_like:`Gefühlt`,wind:`Wind`,rain:`Regen`,uv_index:`UV-Index`,pressure:`Luftdruck`,moon:`Mond`,moon_lit:`{percent} % beleuchtet`,moon_next_full:`Vollmond {date}`,moon_new_moon:`Neumond`,moon_waxing_crescent:`Zunehmende Sichel`,moon_first_quarter:`Erstes Viertel`,moon_waxing_gibbous:`Zunehmender Mond`,moon_full_moon:`Vollmond`,moon_waning_gibbous:`Abnehmender Mond`,moon_last_quarter:`Letztes Viertel`,moon_waning_crescent:`Abnehmende Sichel`,pressure_low:`Tiefstwert der letzten 3 Tage`,lightning_nearby:`Blitze in der Nähe`,pin_title:`PIN eingeben`,pin:`PIN für die Home-Assistant-Seitenleiste`,pin_hint:`4 bis 8 Ziffern. Wird abgefragt, bevor ein langer Druck auf die Uhr am Tablet die Seitenleiste von Home Assistant öffnet. Leer: keine PIN.`,pin_wrong:`Falscher PIN`,pin_locked:`Zu viele Versuche. Erneut in {seconds} s.`,pin_delete:`Löschen`,pin_confirm:`Bestätigen`,lightning_within:`Im Umkreis von {range} {unit}`,thunderstorm:`Gewitter in der Nähe`,lightning_none:`Keine`,lightning_count:`{count} Blitze`,lightning_nearest:`Nächster Einschlag`,lightning_direction:`Richtung`,lightning_last:`Letzter Blitz`,pressure_high:`Höchstwert der letzten 3 Tage`,sunrise:`Sonnenaufgang`,sunset:`Sonnenuntergang`,high_today:`Höchstwert heute`,low_today:`Tiefstwert heute`,today:`Heute`,notifications:`Benachrichtigungen`,no_notifications:`Keine neuen Benachrichtigungen`,dismiss:`Verwerfen`,dismiss_all:`Alle verwerfen`,settings:`Einstellungen`,system:`System`,guest_wifi:`Gäste-WLAN`,guest_wifi_hint:`Mit der Handykamera scannen, um beizutreten.`,guest_wifi_missing:`Für dieses Dashboard ist kein Gästenetz eingerichtet.`,network:`Netzwerk`,password:`Passwort`,signal:`Signal`,absence_mode:`Abwesenheitsmodus`,guest_mode:`Gastmodus`,night_mode:`Nachtmodus`,history:`Verlauf`,last_hours:`Letzte {hours} Stunden`,lowest:`Tiefstwert`,highest:`Höchstwert`,average:`Durchschnitt`,route:`Route`,via:`über`,traffic_delay:`+{minutes} Min. Verkehr`,map_blocked:`Google hat die Karte für diesen Schlüssel blockiert. In der Google Cloud Console die Maps JavaScript API zu den API-Einschränkungen des Schlüssels hinzufügen.`,map_key_error:`Die Karte konnte mit diesem Schlüssel nicht geladen werden. In der Google Cloud Console die Maps JavaScript API und die Routes API dafür aktivieren.`,no_map:`Im Editor einen Google-Maps-API-Schlüssel (oder eine Einbettungs-URL) eintragen, um die Routen hier zu sehen.`,close:`Schließen`,reload:`Dashboard neu laden`,app_error:`Beim Zeichnen dieser Seite ist etwas schiefgegangen.`,app_error_reloading:`Beim Zeichnen des Dashboards ist etwas schiefgegangen. Es lädt sich gleich von selbst neu.`,reload_hint:`Holt die neueste Version, am Cache der App vorbei.`,update_available:`Eine neue Version des Dashboards ist installiert.`,update_available_tap:`Neue Version installiert – tippen zum Laden`,update:`Update`,kiosk:`Home-Assistant-Seitenleiste ausblenden`,edit_dashboard:`Dashboard bearbeiten`,edit_elsewhere:`Öffnet den Editor in einem eigenen Bereich`,preview:`Vorschau`,portrait:`Hochformat`,landscape:`Querformat`,version:`Version`,dashboard:`Dashboard`,empty_section:`Leerer Bereich`,empty_popup:`Noch leer. Im Editor Kacheln zu diesem Button hinzufügen.`,not_found:`Entität nicht gefunden`,editor_title:`Dashboard-Editor`,save:`Speichern`,saved:`Gespeichert`,saving:`Wird gespeichert…`,discard:`Änderungen verwerfen`,unsaved:`Ungespeicherte Änderungen`,add:`Hinzufügen`,remove:`Entfernen`,move_up:`Nach oben`,move_down:`Nach unten`,duplicate:`Duplizieren`,new_dashboard:`Neues Dashboard`,delete_dashboard:`Dashboard löschen`,confirm_delete:`„{name}“ löschen? Zugewiesene Benutzer sehen dann das Standard-Dashboard.`,tab_general:`Allgemein`,tab_sidebar:`Seitenleiste`,tab_pages:`Seiten`,tab_buttons:`Buttons`,tab_users:`Benutzer`,tab_json:`JSON`,name:`Name`,icon:`Symbol`,entity:`Entität`,entities:`Entitäten`,background_image:`Oder die Adresse eines Bilds`,background_image_hint:`Zum Beispiel /local/wand.jpg. Leer verwendet das mitgelieferte Bild.`,background_dim:`Hintergrund abdunkeln`,background_mode:`Als Hintergrund`,background_mode_image:`Ein Bild`,background_mode_color:`Eine einfarbige Fläche`,background_color:`Farbe`,background_blur:`Hintergrund weichzeichnen`,status_icons:`Statussymbole`,wifi_signal:`WLAN-Signalsensor dieses Tablets`,wifi_signal_hint:`Der Sensor „WLAN-Signalstärke“ der Companion-App.`,guest_qr_image:`Bild-Entität mit QR-Code`,guest_qr_image_hint:`Die UniFi-Integration stellt eine pro Netzwerk bereit. Hat Vorrang vor den Feldern darunter.`,security:`Verschlüsselung`,hidden_network:`Verstecktes Netzwerk`,room_climate:`Raumklima`,hours:`Stunden Verlauf`,persons:`Personen`,travel_sensor:`Fahrzeit-Sensor`,map_url:`Google-Maps-Einbettungs-URL`,map_url_hint:`In Google Maps die Route planen, dann Teilen → Karte einbetten, und den src des iframes kopieren.`,maps_api_key:`Google-Maps-API-Schlüssel`,maps_api_key_hint:`Benötigt die Maps JavaScript API und die Routes API. Die Routen werden dann auf einer eigenen Karte ohne Google-Einblendungen gezeichnet.`,calendars:`Kalender`,days:`Tage`,weather_entity:`Wetter-Entität`,outdoor_temperature:`Außentemperatur-Sensor`,notifications_enabled:`Benachrichtigungen anzeigen`,notifications_prefix:`ID-Präfix`,notifications_prefix_hint:`Nur Benachrichtigungen, deren ID mit einem davon beginnt: zum Beispiel wall_all_ für alle Tablets und wall_living_ für dieses. Keiner zeigt alle dauerhaften Benachrichtigungen.`,system_stats:`Systemstatistik`,page:`Seite`,add_page:`Seite hinzufügen`,column_split:`Spaltenaufteilung (%)`,row_split:`Zeilenaufteilung (%)`,section:`Bereich`,columns:`Spalten`,rows:`Zeilen`,square_cells:`Quadratische Zellen`,status_entities:`Werte in der Kopfzeile (bis zu zwei)`,status_icon_hint:`Leer: das der Entität.`,add_status:`Wert hinzufügen`,tiles:`Kacheln`,pick_tile:`Kachel hinzufügen`,pick_tile_hint:`Wähle, was sie ist; eingerichtet wird sie danach.`,add_tile:`Kachel hinzufügen`,type:`Typ`,width:`Breite`,height:`Höhe`,button:`Button`,add_button:`Button hinzufügen`,user:`Benutzer`,assigned_dashboard:`Dashboard`,start_page:`Startseite`,admin:`Admin`,inactive:`Inaktiv`,json_hint:`Das ganze Dashboard, wie es gespeichert wird. Ungültige Teile werden beim Speichern verworfen.`,json_invalid:`Das ist kein gültiges JSON.`,apply:`Übernehmen`,tile_entity:`Entitäts-Button`,tile_entity_hint:`Schaltet, startet oder drückt eine Sache mit einem Tippen. Ein Licht öffnet sich mit Doppeltippen.`,tile_sensor:`Sensor mit Verlauf`,tile_sensor_hint:`Ein Messwert mit dem letzten Tag als Verlauf; ein Tippen zeigt die Historie.`,tile_cover:`Rollladen`,tile_cover_hint:`Ein Rollladen: hoch, stopp, runter, Lieblingspositionen und seine Position per Doppeltippen.`,tile_adaptive_cover:`Adaptive Cover Pro`,tile_adaptive_cover_hint:`Ein von Adaptive Cover Pro gesteuerter Rollladen: was ihn steuert, und per Doppeltippen warum.`,acp_badge_auto:`Auto`,acp_badge_manual:`Manuell`,acp_badge_weather:`Wetterschutz`,acp_badge_glare_zone:`Blendung`,acp_badge_climate:`Klima`,acp_badge_cloud:`Bewölkt`,acp_badge_custom_position:`Eigene Position`,acp_badge_solar:`Sonnennachführung`,acp_badge_motion:`Niemand da`,acp_badge_off:`Aus`,acp_badge_off_schedule:`Außerhalb Zeitplan`,acp_reset_manual:`Zurück zur Automatik`,acp_target:`Ziel`,acp_actual:`Aktuell`,acp_control:`Steuerung`,acp_sun:`Sonne`,acp_sun_on_window:`Am Fenster`,acp_sun_off_window:`Nicht am Fenster`,acp_sun_away:`Sonne nicht am Fenster: noch nichts zu beschatten`,acp_switches:`Steuerung`,acp_enabled:`Integration`,acp_automatic:`Automatik`,acp_climate_mode:`Klimamodus`,acp_motion_control:`Anwesenheit`,acp_decision:`Entscheidung`,acp_details:`Details`,acp_manual_until:`Manuell bis`,acp_motion:`Anwesenheit`,acp_sun_window:`Sonne am Fenster`,acp_last_action:`Letzte Bewegung`,acp_climate:`Klima`,acp_indoor:`Innen`,acp_outdoor:`Außen`,acp_forecast:`Plan für heute`,acp_history:`Letzte 24 Stunden`,acp_history_target:`Ziel`,acp_history_actual:`Tatsächlich`,acp_window:`Fenster`,acp_sun_today:`Sonne heute`,acp_activity:`Aktivität`,acp_event_buffer:`Erweitert — Ereignispuffer`,acp_no_activity:`In den letzten 24 Stunden ist nichts passiert.`,acp_events_count:`{shown} von {all} Ereignissen`,acp_buffer_size:`Puffergröße {size}`,acp_copy_diagnostics:`Diagnose kopieren`,acp_copied:`Kopiert`,acp_filter_events:`Ereignisse filtern…`,loading_short:`Lädt…`,acp_tip_fov:`Was das Fenster sieht: {from} bis {to}`,acp_tip_blind:`Toter Winkel: {from} bis {to}`,acp_tip_path:`Die Bahn der Sonne heute`,acp_tip_window:`Das Fenster zeigt nach {bearing}`,acp_tip_sun:`Die Sonne jetzt: {azimuth}, {elevation} hoch`,compass_n:`N`,compass_e:`O`,compass_s:`S`,compass_w:`W`,acp_status_active:`Aktiv`,acp_status_calibrating:`Kalibriert`,acp_status_outside_time_window:`Außerhalb des Zeitplans`,acp_status_position_delta_too_small:`Änderung zu klein`,acp_status_time_delta_too_small:`Wartet zwischen Bewegungen`,acp_status_manual_override:`Von Hand gehalten`,acp_status_automatic_control_off:`Automatik aus`,acp_status_sun_not_visible:`Sonne nicht am Fenster`,acp_status_weather_override_active:`Wetterschutz aktiv`,acp_status_motion_timeout:`Niemand da`,acp_motion_not_configured:`Nicht eingerichtet`,acp_motion_motion_detected:`Jemand da`,acp_motion_timeout_pending:`Läuft ab`,acp_motion_no_motion:`Niemand da`,acp_motion_holding:`Hält`,acp_motion_waiting_for_data:`Wartet auf Daten`,acp_climate_summer_mode:`Sommer`,acp_climate_winter_mode:`Winter`,acp_climate_intermediate:`Übergang`,acp_handler_weather:`Wetter`,acp_handler_manual_override:`Manuell`,acp_handler_custom_position:`Eigene Position`,acp_handler_motion_timeout:`Anwesenheit`,acp_handler_cloud_suppression:`Wolken`,acp_handler_climate:`Klima`,acp_handler_glare_zone:`Blendung`,acp_handler_solar:`Sonne`,acp_handler_default:`Standard`,acp_decides:`entscheidet`,acp_would:`wäre {position}`,cover_open:`Geöffnet`,cover_closed:`Geschlossen`,cover_opening:`Öffnet`,cover_closing:`Schließt`,cover_up:`Hoch`,cover_stop:`Stopp`,cover_down:`Runter`,cover_position:`Position`,cover_tilt:`Neigung`,cover_active_when:`Als aktiv dargestellt`,cover_active_when_hint:`Wann die Kachel leuchtet: solange Licht hereinkommt oder solange der Rollladen unten ist.`,cover_active_open:`Wenn geöffnet`,cover_active_closed:`Wenn geschlossen`,cover_active_never:`Nie`,cover_stop_only_moving:`Stopp nur während der Fahrt`,cover_presets:`Positionen`,cover_presets_hint:`Bis zu vier, 0 bis 100 %: eine Reihe Buttons unter der Steuerung, wo die Kachel Platz hat, und in ihren Details.`,cover_stop_only_moving_hint:`Für Rollläden, die melden, dass sie fahren. Bei einem, der das nicht tut, wäre Stopp nie verfügbar.`,brightness:`Helligkeit`,light_power:`An / Aus`,light_color:`Farbe`,light_temperature:`Farbtemperatur`,light_members:`Lampen`,light_hide_presets:`Farbvorlagen ausblenden`,light_hide_presets_hint:`In den Details des Lichts, die ein Doppeltipp auf die Kachel öffnet.`,tile_better_lighting:`Better-Lighting-Raum`,tile_better_lighting_hint:`Ein Better-Lighting-Raum: sein Licht, seine Szenen und was es geschaltet hat.`,bl_presence:`Anwesenheit erkannt`,bl_nobody:`Niemand da`,bl_night:`Nachtmodus`,bl_simulating:`Anwesenheit wird simuliert`,bl_by_hand:`Von Hand an`,bl_automatic:`Automatisch an`,bl_switching_off:`Schaltet ab`,bl_back_to_adaptive:`Zurück zu adaptiv`,bl_scenes:`Szenen`,bl_previous_scene:`Vorherige Szene`,bl_next_scene:`Nächste Szene`,bl_shown_scenes:`Szenen in der Liste`,bl_shown_scenes_hint:`Ausgeschaltete fehlen in der Liste und werden von den Pfeilen übersprungen.`,bl_button_entity:`Zusätzlicher Button`,bl_button_entity_hint:`Eine beliebige Entität als weiterer Button neben dem Raum: eine Szene, ein Skript, ein Schalter.`,bl_button_icon:`Symbol des zusätzlichen Buttons`,options_json:`Optionen (JSON)`,nav_status:`Status & WLAN`,nav_dashboards:`Dashboards`,nav_house:`Zuhause`,menu:`Menü`,editor_menu:`Editor-Menü`,more:`Mehr`,edit_json:`Als JSON bearbeiten`,device:`Gerät`,background:`Hintergrund`,security_heading:`Tablet-Sicherheit`,not_set:`Nicht gesetzt`,name_hint:`Leer verwendet den Namen der Entität.`,empty_list:`Noch nichts hier.`,empty_tiles:`Noch keine Kacheln. Füge unten die erste hinzu.`,add_quick_action:`Schnellaktion hinzufügen`,rules:`Nur anzeigen, wenn`,rules_hint:`Alle zugleich. Ohne Regel immer sichtbar.`,rules_count:`{count} Regeln`,rules_one:`1 Regel`,add_rule:`Regel hinzufügen`,rule_type:`Regel`,rule_state:`Eine Entität hat einen Zustand`,rule_numeric:`Ein Wert liegt über oder unter`,rule_time:`Eine Tageszeit`,rule_sun:`Tag oder Nacht`,rule_home:`Jemand zu Hause`,rule_state_value:`Zustand`,rule_state_value_hint:`Wie Home Assistant ihn nennt: on, off, home, playing …`,rule_not:`Jeder Zustand außer diesem`,rule_above:`Über`,rule_below:`Unter`,rule_after:`Ab`,rule_before:`Bis`,rule_before_hint:`Früher als der Beginn geht über Mitternacht.`,rule_day:`Tagsüber`,rule_night:`Nachts`,rule_anyone:`Jemand ist zu Hause`,rule_nobody:`Niemand ist zu Hause`,add_statistic:`Statistik hinzufügen`,status_icons_hint:`Modi oben in der Seitenleiste, links vom WLAN-Symbol, jeder nur, solange er an ist: ein Helfer, ein Schalter oder ein Binärsensor.`,open_network:`Offen (ohne Passwort)`,openings_hint:`Fenster, Türen, Rollläden und Schlösser. Die Seitenleiste zählt die offenen.`,openings_hide_when_closed:`Nur, wenn etwas offen ist`,openings_hide_when_closed_hint:`Die Zeile verschwindet aus der Seitenleiste, solange alle Fenster und Türen zu sind.`,openings_only_open:`Nur Offenes auflisten`,openings_only_open_hint:`Das Popup lässt weg, was geschlossen ist.`,travel_name_hint:`Leer zeigt „Fahrzeit zur Arbeit“.`,map:`Karte`,calendar_days_hint:`Wie viele Tage mit Terminen die Seitenleiste zeigt. Sie schaut zwei Wochen voraus.`,outdoor_temperature_hint:`Wird statt der Temperatur der Vorhersage angezeigt, wenn gesetzt.`,lead_general:`Name des Dashboards, sein Hintergrund und die PIN, die das Tablet schützt.`,lead_status:`Die Symbole oben in der Seitenleiste und das Gäste-WLAN, das sie öffnen.`,lead_climate:`Die beiden Verläufe unter der Uhr.`,lead_persons:`Wer zu Hause ist, zwei pro Zeile.`,lead_openings:`Offene Fenster und Türen, gezählt in einer Zeile.`,lead_batteries:`Jede Batterie im Haus, von selbst gefunden, und welche fast leer sind.`,lead_travel:`Die Fahrzeit-Zeile und die Karte, die sie öffnet.`,lead_quick:`Ein Tipp schaltet: bis drei eine pro Zeile, ab vier zwei pro Zeile.`,lead_calendar:`Die anstehenden Termine in der Seitenleiste.`,lead_weather:`Das Wetter unten in der Seitenleiste und die Vorhersage, die es öffnet.`,lead_notifications:`Die Buttons unten in der Seitenleiste: die Benachrichtigungen von Home Assistant hinter der Glocke, und die Einstellungen.`,lead_system:`Werte, die im Einstellungs-Popup angezeigt werden.`,lead_pages:`Die Seiten wischen in dieser Reihenfolge.`,lead_page:`Wie die Seite aufgeteilt ist, und der Bereich in jeder Zelle.`,lead_section:`Kopfzeile eines Bereichs, sein Raster und seine Kacheln.`,lead_buttons:`Bis zu fünf Buttons unten, jeder öffnet ein Popup mit Kacheln.`,lead_button:`Wie der Button in der Leiste aussieht, und was er öffnet: ein Popup mit Kacheln oder eine Sprechanlage.`,lead_users:`Welches Dashboard jeder Benutzer sieht, ob im Vollbild, und bei wem Home Assistant darauf startet. Wird sofort gespeichert.`,page_n:`Seite {n}`,section_n:`Bereich {n}`,button_n:`Button {n}`,cell_n:`Zelle {n}`,no_sections:`Noch keine Bereiche`,layout:`Aufteilung`,sections:`Bereiche`,sections_hint:`{cells} Zellen, zeilenweise gefüllt.`,split_hint:`Prozent, bis zu drei, z. B. 75, 25.`,add_section:`Bereich hinzufügen`,tiles_count:`{count} Kacheln`,section_header:`Kopfzeile`,grid:`Raster`,square_cells_hint:`Gleiche quadratische Zellen in jedem Bereich, damit Kacheln seitenweit fluchten.`,button_columns_hint:`Spalten des Popup-Rasters.`,button_opens:`Öffnet`,button_opens_tiles:`Ein Popup mit Kacheln`,button_opens_intercom:`Eine Sprechanlage`,button_intercom:`Sprechanlage`,button_intercom_hint:`Ihre Kamera. Der Button öffnet die Details der Sprechanlage direkt, wie ein Tipp auf ihre Kachel.`,kiosk_user_hint:`Ohne Seitenleiste und Kopfzeile von Home Assistant.`,start_page_hint:`Home Assistant startet für diesen Benutzer auf diesem Dashboard.`,about:`Über`,about_blurb:`Ein Vollbild-Dashboard für Wandtablets, ausgeliefert von seiner eigenen Integration und hier eingerichtet.`,about_version:`Integration`,about_page:`Diese Seite`,about_repo:`Dokumentation`,about_issues:`Problem melden`,clock:`Uhr`,clock_style:`Darstellung`,clock_digital:`Digital`,clock_analog:`Analog`,clock_seconds:`Sekunden anzeigen`,lead_clock:`Die Uhrzeit oben in der Seitenleiste. Ein langer Druck darauf öffnet die Seitenleiste von Home Assistant.`,settings_enabled:`Einstellungs-Button anzeigen`,settings_enabled_hint:`Das Zahnrad unten in der Seitenleiste. Ausgeblendet wird das Tablet stattdessen aus dem Editor neu geladen.`,sidebar_only:`Nur dieses Dashboard in der Seitenleiste von Home Assistant`,sidebar_only_hint:`Blendet alle anderen Einträge und die Benachrichtigungen in der Seitenleiste dieses Benutzers aus; das Profil bleibt. Später hinzugefügte Panels werden ebenfalls ausgeblendet.`,reload_tablets:`Tablets damit neu laden`,tablets_reloaded:`Auf {count} Tablet(s) mit diesem Dashboard neu geladen.`,cancel:`Abbrechen`,delete:`Löschen`,discard_title:`Ungespeicherte Änderungen verwerfen?`,discard_text:`Was seit dem letzten Speichern geändert wurde, geht verloren.`,delete_title:`„{name}“ löschen?`,add_status_icon:`Statussymbol hinzufügen`,wifi_heading:`WLAN`,background_media:`Hintergrundbild`,background_media_hint:`Aus der Medienbibliothek von Home Assistant. Leer verwendet das mitgelieferte Bild.`,tile_media:`Mediaplayer`,tile_media_hint:`Was spielt, mit Cover, Ein/Aus, Lautstärke und Steuerung; per Doppeltippen die ganze Anlage und der Raum.`,tile_intercom:`Sprechanlage`,tile_intercom_hint:`Eine Fermax-Blue-Sprechanlage: ihre Kamera, ihre Türen und wer geläutet hat.`,intercom_ringing:`Es läutet`,intercom_live:`Live`,intercom_offline:`Offline`,intercom_online:`Online`,intercom_rang:`Geläutet {time}`,intercom_never:`Nie`,intercom_no_picture:`Noch kein Bild`,intercom_open_door:`Tür öffnen`,intercom_tap_again:`Nochmal tippen`,intercom_doors:`Türen`,intercom_live_view:`Live-Bild`,intercom_next_camera:`Nächste Kamera`,intercom_f1:`F1`,intercom_call_guard:`Hausmeister rufen`,intercom_dnd:`Nicht stören`,intercom_wifi:`WLAN`,intercom_connection:`Verbindung`,intercom_open_on_ring:`Beim Läuten öffnen`,intercom_open_on_ring_hint:`Die Details öffnen sich von selbst, wenn es läutet, mit der Kamera.`,intercom_hide_picture:`Kein Bild auf der Kachel`,intercom_hide_picture_hint:`Das Bild des letzten Besuchers fehlt auf der Kachel; die Details behalten es.`,media_power:`Ein- oder ausschalten`,media_volume:`Lautstärke`,media_volume_up:`Lauter`,media_volume_down:`Leiser`,media_mute:`Stumm`,media_muted:`Stumm`,media_play:`Abspielen`,media_pause:`Pause`,media_previous:`Zurück`,media_next:`Weiter`,media_stop:`Stopp`,media_shuffle:`Zufällig`,media_repeat:`Wiederholen`,media_nothing:`Keine Wiedergabe`,media_current_source:`Aktuelle Quelle`,media_now_playing:`Wiedergabe`,media_audio_format:`Audioformat`,media_sound_mode:`Klangmodus`,media_decoder:`Decoder`,media_input_signal:`Eingangssignal`,media_source_channels:`Kanäle der Quelle`,media_sample_rate:`Abtastrate`,media_switches:`Steckdosen`,media_night:`Nachtmodus`,media_speakers:`Lautsprecher`,speaker_active:`Spielt`,speaker_silent:`Still`,speaker_unknown:`Unbekannt`,speaker_unpowered:`Ausgeschaltet`,speaker_FL:`Front links`,speaker_FR:`Front rechts`,speaker_C:`Center`,speaker_SL:`Surround links`,speaker_SR:`Surround rechts`,speaker_SBL:`Surround hinten links`,speaker_SBR:`Surround hinten rechts`,speaker_FHL:`Höhe vorne links`,speaker_FHR:`Höhe vorne rechts`,speaker_TML:`Decke Mitte links`,speaker_TMR:`Decke Mitte rechts`,speaker_RHL:`Höhe hinten links`,speaker_RHR:`Höhe hinten rechts`,speaker_SW1:`Subwoofer 1 (vorne)`,speaker_SW2:`Subwoofer 2 (vorne)`,speaker_SW3:`Subwoofer 3 (hinten)`,speaker_SW4:`Subwoofer 4 (hinten)`,media_players:`Weitere Player`,media_players_hint:`Was darüber spielt, z. B. die Streaming-Box und der Fernseher. Die Kachel zeigt, bei wem davon und beim Haupt-Player am meisten los ist; bei Gleichstand den früheren.`,media_power_entity:`Ein/Aus-Taste schaltet`,media_power_entity_hint:`Leer: den Haupt-Player.`,media_volume_entity:`Lautstärke von`,media_volume_entity_hint:`Der Player, dessen Lautstärke gezeigt und geändert wird. Leer: der Haupt-Player.`,media_volume_unit:`Lautstärke in`,media_volume_auto:`Automatisch (dB bei einem Denon-Receiver)`,media_volume_db:`Dezibel`,media_volume_percent:`Prozent`,media_presets:`Quellen-Voreinstellungen`,media_presets_hint:`In den Details: ein Tippen wechselt zur Quelle.`,add_media_preset:`Voreinstellung hinzufügen`,media_preset_kind:`Macht`,media_preset_source:`Eingang wählen`,media_preset_app:`App öffnen`,media_preset_run:`Skript oder Szene ausführen`,media_preset_value:`Eingang`,media_preset_app_id:`App`,media_preset_app_hint:`Auswählen oder das Paket eintippen (z. B. com.plexapp.android). Ein LG-Fernseher listet seine installierten Apps selbst: dafür „Eingang wählen“ nehmen.`,media_switches_title:`Überschrift der Steckdosen`,media_switches_hint:`Steckdosen, die in den Details geschaltet werden, z. B. die der Subwoofer.`,add_media_switch:`Steckdose hinzufügen`,media_switch_subs:`Versorgt die Subwoofer`,media_switch_subs_hint:`Im Raum als ausgeschaltet gezeichnet, solange sie aus ist.`,media_devices:`Geräte`,media_devices_hint:`Ihr Ein/Aus und was sie zeigen, in den Details.`,add_media_device:`Gerät hinzufügen`,media_device_info:`Was es zeigt`,media_device_info_hint:`Ein Sensor, z. B. „4K HDR“. Leer: sein Eingang.`,media_device_sources:`Eingänge zur Auswahl`,media_device_sources_hint:`Eine Auswahl neben dem Ein/Aus; ein Tipp auf den Rest schaltet es weiter.`,media_sources:`Eingänge`,media_night_entity:`Nachtmodus`,media_night_entity_hint:`Ein Schalter, Input Boolean oder Skript, das die Anlage leiser stellt.`,media_night_text:`Beschreibung des Nachtmodus`,media_sound_heading:`Ton`,media_mode_entity:`Klangmodus aus`,media_mode_entity_hint:`Leer: der des Lautstärke-Players, oder Denons Sensor, wo die HACS-Integration einen hat.`,media_format_entity:`Kanäle der Quelle aus`,media_format_entity_hint:`Ein Sensor wie „3/2/.1“ oder „5.1“. Bei Denons HACS-Integration von selbst gefunden.`,media_layout:`Lautsprecher im Raum`,media_layout_hint:`In den Details gezeichnet, leuchtend nach dem, was der Receiver spielt.`,media_layout_bed:`Auf Ohrhöhe`,media_layout_subs:`Subwoofer`,media_layout_heights:`Höhenlautsprecher`,media_sofa:`Sofa`,media_sofa_none:`Keines`,media_sofa_straight:`Gerade`,media_sofa_l_left:`L-Form, Liege links`,media_sofa_l_right:`L-Form, Liege rechts`,media_view_reset:`Zurück zur ersten Ansicht`,media_audio_info:`Audio`,media_listener:`Zuhörer zeigen`,media_walls:`Wände zeigen`,media_screen:`Auf dem Bildschirm`,media_screen_off:`Nichts`,media_screen_art:`Was gerade läuft`,media_screen_image:`Ein Bild`,media_screen_picture:`Bild auf dem Bildschirm`,media_screen_picture_hint:`Aus der Medienbibliothek von Home Assistant, z. B. das Logo deines Receiver-Herstellers.`,media_listener_hint:`Jemand in der Mitte des Sofas, wohin die Lautsprecher zielen.`,media_room_movable:`Raum von Hand drehen und verschieben`,media_room_movable_hint:`Ziehen dreht ihn; zwei Finger, Ziehen mit rechter Maustaste oder das Mausrad verschieben und zoomen.`,batteries:`Batterien`,batteries_critical:`{count} fast leer`,batteries_ok:`Alle in Ordnung`,batteries_none:`Keine Batterien gefunden`,batteries_none_critical:`Keine Batterie ist fast leer`,battery_low:`Schwach`,battery_fine:`In Ordnung`,batteries_enabled:`Batterien zeigen`,batteries_enabled_hint:`Jede Batterie, die Home Assistant kennt, von selbst gefunden -- auch später hinzugefügte.`,batteries_hide_when_ok:`Nur wenn eine fast leer ist`,batteries_hide_when_ok_hint:`Die Zeile ist ausgeblendet, solange alle Batterien in Ordnung sind.`,batteries_only_critical:`Nur fast leere auflisten`,batteries_only_critical_hint:`Das Popup lässt die vollen weg.`,batteries_threshold:`Fast leer ab`,batteries_threshold_hint:`Eine Batterie auf oder unter diesem Wert wird rot gezeigt.`,batteries_hidden:`Ausgelassen`,batteries_hidden_hint:`Batterien, die nicht gezeigt werden, z. B. die des Handys.`,system_buttons:`Aktionen`,system_buttons_hint:`Bis zu zwölf Buttons im Einstellungs-Popup: Home Assistant neu starten, Geräte ins Zigbee-Netz aufnehmen.`,add_system_button:`Aktion hinzufügen`,system_button_confirm:`Zum Bestätigen nochmal tippen`,system_button_confirm_option:`Zweites Tippen verlangen`,system_button_confirm_option_hint:`Für was nicht versehentlich passieren soll, wie ein Neustart.`,media_heights_front:`Höhenlautsprecher vorne`,media_heights_rear:`Höhenlautsprecher hinten`,media_mount_wall:`Regallautsprecher hoch an der Wand`,media_mount_ceiling:`Rund, in der Decke`,media_sub_output:`Subwoofer-Ausgang`,media_sub_output_hint:`Der Schalter des Receivers für seinen Subwoofer-Ausgang; bei Denons HACS-Integration von selbst gefunden. Aus, werden alle Subwoofer als ausgeschaltet gezeichnet.`,media_listener_sleeps:`Schläft, wenn alles aus ist`,media_listener_sleeps_hint:`Der Zuhörer legt sich aufs Sofa, solange Receiver und Fernseher aus sind.`,media_tv_entity:`Fernseher eingeschaltet`,media_tv_entity_hint:`Sein Ein/Aus lässt den Bildschirm im Raum leuchten. Leer: der des Receivers.`,media_screen_scale:`Bildgröße`,media_screen_scale_hint:`Wie viel des Bildschirms es einnimmt, der Rest bleibt blau.`,media_screen_fit:`Bildfüllung`,media_screen_fit_contain:`Ganzes Bild (Letterbox)`,media_screen_fit_cover:`Füllen, beschnitten`,media_screen_fit_stretch:`Strecken`,speaker_FWL:`Front Wide links`,speaker_FWR:`Front Wide rechts`,system_button_on_name:`Name wenn an`,system_button_off_name:`Name wenn aus`,system_button_names_hint:`Für einen Schalter: was der Button in jedem Zustand sagt, z. B. „Zigbee-Kopplung beenden“ und „Zigbee-Kopplung erlauben“. Leer: der Name.`,kiosk_preview:`Seitenleiste von Home Assistant`,kiosk_preview_hint_shown:`In diesem Tab sichtbar. Tippen blendet sie hier aus, wie der Kiosk-Modus.`,kiosk_preview_hint_hidden:`In diesem Tab ausgeblendet. Tippen zeigt sie wieder.`,fullscreen:`Vollbild`,fullscreen_on:`An. Tippen zum Verlassen.`,fullscreen_off:`Aus. Tippen, um den Bildschirm zu füllen.`,popup_close:`Popups schließen von selbst`,popup_close_hint:`Nach so langer Zeit ohne Berührung. Die PIN-Abfrage schließt sich immer nach einer halben Minute.`,popup_close_after:`Nach {minutes} Min.`,popup_close_never:`Nie`,hide_toasts:`Meldungen von Home Assistant ausblenden`,hide_toasts_hint:`Die Leiste unten, die z. B. sagt, dass eine Integration startet. Nur solange das Dashboard zu sehen ist; die anderen Seiten von Home Assistant zeigen sie weiter.`,update_available_badge:`Eine neue Version ist bereit: Dashboard neu laden`,media_extra:`Zusätzlicher Button`,media_extra_hint:`Ein weiterer Button oben rechts auf der Kachel, neben der Lautstärke, und in den Details unter den Steckdosen -- z. B. die automatische Lichtsteuerung des Raums.`,media_extra_heading:`Weiteres`,media_extra_title:`Überschrift in den Details`,media_extra_title_hint:`Über dem zusätzlichen Button, unter den Steckdosen. Leer: „Weiteres“.`,remote:`Fernbedienung`,remote_up:`Hoch`,remote_down:`Runter`,remote_left:`Links`,remote_right:`Rechts`,remote_back:`Zurück`,remote_home:`Startseite`,remote_menu:`Menü`,media_more:`Mehr in den Details`,media_more_hint:`Eigene Buttons und Auswahllisten für ein Select (Display-Helligkeit des Receivers, sein Klangmodus), unter der Überschrift des zusätzlichen Buttons. Nicht auf der Kachel.`,add_media_more:`Hinzufügen`,media_hide_controls_off:`Keine Steuerung auf der Kachel, wenn aus`,media_hide_controls_off_hint:`Zurück, Abspielen und Weiter fehlen, solange nichts läuft; die Details behalten sie.`,media_no_art:`Kein Albumcover von`,media_no_art_hint:`Player, deren Bild ignoriert wird -- etwa einer, der sein letztes Cover auch im Leerlauf weiterschickt. Auch der Haupt-Player.`,media_more_while:`Nur wenn das eingeschaltet ist`,media_more_while_hint:`Z. B. der Receiver, zu dem die Display-Helligkeit gehört. Leer: immer sichtbar.`,tile_dishwasher:`Geschirrspüler`,tile_dishwasher_hint:`Ein Geschirrspüler, über Home Connect oder einen Zwischenstecker (WashData), als solcher gezeichnet: was läuft, die Restzeit, Salz und Klarspüler.`,tile_washer:`Waschmaschine`,tile_washer_hint:`Eine Waschmaschine, über Home Connect oder einen Zwischenstecker (WashData), als solche gezeichnet: die Trommel dreht sich, Restzeit und Programm.`,tile_dryer:`Trockner`,tile_dryer_hint:`Ein Trockner, über Home Connect oder einen Zwischenstecker (WashData), als solcher gezeichnet: die Trommel dreht sich, Restzeit und Programm.`,appliance_ready:`Bereit`,appliance_delayed:`Startet später`,appliance_running:`Läuft`,appliance_paused:`Pausiert`,appliance_attention:`Braucht Aufmerksamkeit`,appliance_finished:`Fertig`,appliance_error:`Fehler`,appliance_aborting:`Wird abgebrochen`,appliance_left:`Noch {time}`,appliance_starts_at:`Startet um {time}`,appliance_done_at:`Fertig um {time}`,plug_running_for:`Läuft seit {time}`,plug_done_at:`Fertig um {time}`,plug_learning_hint:`WashData erkennt das Programm noch: Die Restzeit folgt, sobald es sicher ist.`,plug_power_now:`Leistung jetzt`,plug_last_run:`Letzter Lauf`,plug_curve:`Leistung`,plug_expected:`Erwartet`,plug_this_run:`Dieser Lauf`,plug_elapsed:`Läuft seit`,plug_energy_projected:`Erwarteter Verbrauch`,plug_runs:`Aufgezeichnete Läufe`,appliance_door_open:`Tür offen`,appliance_needs_care:`Etwas nachzufüllen oder zu prüfen`,appliance_low_salt:`Salz nachfüllen`,appliance_low_rinse_aid:`Klarspüler nachfüllen`,appliance_low_idos1:`i-DOS 1 nachfüllen`,appliance_low_idos2:`i-DOS 2 nachfüllen`,appliance_program:`Programm`,appliance_power:`Ein/Aus`,appliance_start:`Starten`,appliance_pause:`Pausieren`,appliance_resume:`Fortsetzen`,appliance_abort:`Abbrechen`,appliance_controls:`Programmablauf`,appliance_options:`Optionen`,appliance_salt:`Salz`,appliance_rinse_aid:`Klarspüler`,appliance_temperature:`Temperatur`,appliance_spin:`Schleudern`,appliance_drying_target:`Trockenziel`,appliance_load:`Empfohlene Beladung`,appliance_energy:`Energie (Schätzung)`,appliance_water:`Wasser (Schätzung)`,appliance_starts:`Bisherige Starts`,appliance_level_full:`Voll`,appliance_level_low:`Fast leer`,appliance_level_empty:`Leer`,intercom_hide_f1:`Keine F1-Taste in den Details`,intercom_hide_call_guard:`Kein Concierge-Ruf in den Details`,intercom_hide_wifi:`Keine WLAN-Stärke in den Details`,intercom_hide_connection:`Kein Verbindungsstatus in den Details`,intercom_opened:`Geöffnet {time}`,intercom_waking:`Kamera wird geweckt…`,media_video_info:`Video`,media_video_input:`Video-Eingang`,media_video_output:`Video-Ausgang`,media_hdr:`HDR`,media_color_format:`Farbformat`,media_bit_depth:`Farbtiefe`,tile_music_assistant:`Music Assistant`,tile_music_assistant_hint:`Was läuft, mit Steuerung; in den Details die Mediathek, der Player zum Abspielen und der Partymodus mit Beitritts-Code.`,music_play_on:`Abspielen auf`,music_move_here:`Musik hierher verschieben`,music_add_to_queue:`Zur Warteschlange hinzufügen`,music_queue:`Warteschlange`,music_queue_empty:`Die Warteschlange ist leer`,music_up_next:`Als Nächstes · {count}`,music_play_from_here:`Ab hier abspielen`,music_play_next:`Als Nächstes abspielen`,music_remove_from_queue:`Aus der Warteschlange entfernen`,music_library:`Mediathek`,music_playlists:`Playlists`,music_albums:`Alben`,music_artists:`Interpreten`,music_tracks:`Titel`,music_radio:`Radio`,music_search:`In Music Assistant suchen`,music_loading:`Wird geladen…`,music_failed:`Music Assistant hat nicht geantwortet.`,music_nothing_found:`Nichts gefunden.`,music_party:`Party`,music_party_mode:`Partymodus`,music_party_on:`Gäste können beitreten`,music_party_switching:`Wird umgeschaltet…`,music_party_code:`Beitritts-Code`,music_party_scan:`Scannen und eigene Songs hinzufügen`,music_party_scan_hint:`Die Handykamera auf den Code richten: keine App, kein Konto.`,button_opens_music:`Music Assistant`,button_music:`Music-Assistant-Player`,button_music_hint:`Der Player für den Anfang. Die Taste öffnet die Details von Music Assistant direkt, wie ein Tipp auf seine Kachel.`,music_party_needs_token:`Braucht ein Admin-Token von Music Assistant in den Optionen der Integration`,music_party_no_plugin:`Das Party-Plugin von Music Assistant ist nicht eingerichtet`,music_party_failed:`Music Assistant hat die Änderung abgelehnt`,tile_music_party:`Partymodus`,tile_music_party_hint:`Der Partymodus von Music Assistant als Taste: ein Tipp schaltet ihn, eingeschaltet füllt der Beitritts-Code die Kachel, ein Doppeltipp zeigt ihn groß.`,music_party_start:`Partymodus starten`,music_party_karaoke:`Karaoke`,music_party_on_display:`Auf {name}`,music_party_show:`Party-Dashboard zeigen`,music_party_shown:`Zeigt das Party-Dashboard`,music_idle:`Bereit`,music_no_players:`Kein Music-Assistant-Player`,music_party_hide_when_idle:`Nur während Music Assistant spielt`,music_party_hide_when_idle_hint:`Die Kachel bleibt vom Dashboard weg, solange nichts spielt und keine Party läuft.`,music_party_stop:`Partymodus beenden`}};function K(e,t,n){let r=(G[e.split(`-`)[0]]??nd)[t]??nd[t]??t;if(n)for(let[e,t]of Object.entries(n))r=r.replaceAll(`{${e}}`,String(t));return r}function q(e){return L(t=>e?t.entities[e]:void 0)}function rd(){return L(e=>e.connection)}function id(e){return L(t=>e?t.entitiesRegistryDisplay[e]?.display_precision:void 0)}function J(){let e=L(e=>e.locale?.language),t=L(e=>e.config?.language);return e||t||navigator.language||`en`}function Y(){let e=J();return(0,v.useCallback)((t,n)=>K(e,t,n),[e])}function ad(){return L(e=>e.entities[`sun.sun`]?.state===`below_horizon`)}function od(){return L(e=>e.helpers.joinHassUrl)}function X(){let e=rd();return(0,v.useCallback)(async(t,n,r,i,a=!1)=>{if(e)return e.sendMessagePromise({type:`call_service`,domain:t,service:n,service_data:r,target:i,...a?{return_response:!0}:{}})},[e])}function sd(e){return{light:`mdi:lightbulb`,switch:`mdi:toggle-switch-variant`,fan:`mdi:fan`,cover:`mdi:window-shutter`,climate:`mdi:thermostat`,media_player:`mdi:speaker`,lock:`mdi:lock`,vacuum:`mdi:robot-vacuum`,scene:`mdi:palette`,script:`mdi:script-text`,input_boolean:`mdi:toggle-switch-variant`,automation:`mdi:robot`,button:`mdi:gesture-tap-button`,sensor:`mdi:eye`,binary_sensor:`mdi:checkbox-blank-circle-outline`}[e.split(`.`)[0]]??`mdi:gesture-tap`}var cd=[`automation`,`button`,`climate`,`cover`,`fan`,`humidifier`,`input_boolean`,`input_button`,`light`,`media_player`,`remote`,`scene`,`script`,`siren`,`switch`,`vacuum`,`valve`];function ld(e){let t=e.split(`.`)[0];switch(t){case`scene`:case`script`:return[t,`turn_on`];case`button`:case`input_button`:return[t,`press`];case`lock`:return[t,`toggle`];case`cover`:return[t,`toggle`];case`automation`:case`fan`:case`input_boolean`:case`light`:case`switch`:case`media_player`:case`climate`:case`humidifier`:case`siren`:case`vacuum`:return[t,`toggle`];default:return[`homeassistant`,`toggle`]}}function ud(e,t,n,r){let i=rd(),a=(0,v.useRef)({build:t,onEvent:n,onError:r});(0,v.useEffect)(()=>{a.current={build:t,onEvent:n,onError:r}}),(0,v.useEffect)(()=>{if(!i||e===null)return;let t,n=!1;return i.subscribeMessage(e=>a.current.onEvent(e),a.current.build(),{resubscribe:!0}).then(e=>{n?e():t=e}).catch(e=>a.current.onError?.(e)),()=>{n=!0,Promise.resolve(t?.()).catch(()=>void 0)}},[i,e])}var dd=!1,fd=!1,pd=null,md=null;function hd(){let e=fd&&(md??dd);if(e!==pd){if(!e&&pd!==!0){pd=e;return}pd=e,window.dispatchEvent(new CustomEvent(`hass-kiosk-mode`,{detail:{enable:e}}))}}function gd(e){dd=e,hd()}function _d(e){fd=e,hd()}function vd(e){e.dispatchEvent(new CustomEvent(`hass-toggle-menu`,{bubbles:!0,composed:!0,detail:{open:!0}}))}function yd(){return pd===!0}function bd(){return md=!yd(),hd(),yd()}var xd=`bwd-hide-toasts`,Sd=!1,Cd=!1;function wd(){let e=document.querySelector(`home-assistant`)?.shadowRoot;if(!e)return;let t=e.getElementById(xd);if(Sd&&Cd&&!t){let t=document.createElement(`style`);t.id=xd,t.textContent=`notification-manager { display: none !important; }`,e.append(t)}else!(Sd&&Cd)&&t&&t.remove()}function Td(e){Sd=e,wd()}function Ed(e){Cd=e,wd()}var Dd=`better-wall-dashboard-sidebar`,Od=`#sidebar-notifications { display: none !important; }`;function kd(){return((document.querySelector(`home-assistant`)?.shadowRoot)?.querySelector(`home-assistant-main`)?.shadowRoot)?.querySelector(`ha-sidebar`)?.shadowRoot??null}function Ad(e){let t=kd();if(!t)return;let n=t.getElementById(Dd);if(e&&!n){let e=document.createElement(`style`);e.id=Dd,e.textContent=Od,t.append(e)}e||n?.remove()}var jd=null;function Md(e){jd=e}function Nd(){return jd}function Pd(e=Nd()){if(!e)return null;try{return new URL(e).searchParams.get(`v`)}catch{return null}}function Fd(e,t){try{let{pathname:n}=new URL(e);return n.startsWith(t)?!0:!(n.split(`/`).pop()??``).includes(`.`)}catch{return!1}}async function Id(e,t=`/better_wall_dashboard/`){if(e)try{if(!(await fetch(e,{cache:`reload`})).ok)return`missing`}catch{return`missing`}try{if(`caches`in window)for(let e of await caches.keys()){let n=await caches.open(e);for(let e of await n.keys())Fd(e.url,t)&&await n.delete(e)}await(await navigator.serviceWorker?.getRegistration())?.update()}catch{}return window.location.reload(),`reloading`}var Ld=(0,v.createContext)({view:null,error:null,preview:()=>void 0,previewing:null}),Rd=`better-wall-dashboard:preview`;function zd(){try{return new URLSearchParams(window.location.search).get(`dashboard`)||window.localStorage.getItem(Rd)}catch{return null}}function Bd(e){try{e?window.localStorage.setItem(Rd,e):window.localStorage.removeItem(Rd)}catch{}}var Vd=({children:e})=>{let[t,n]=(0,v.useState)(null),[r,i]=(0,v.useState)(null),[a,o]=(0,v.useState)(zd);ud(a??``,()=>({type:`better_wall_dashboard/subscribe`,dashboard:a}),e=>{if(`reload`in e){Id(Nd());return}i(null),n(e)},e=>i(e.code??e.message??`error`)),(0,v.useEffect)(()=>{gd(!!t?.kiosk)},[t?.kiosk]),(0,v.useEffect)(()=>{Td(!!t?.dashboard.hide_toasts)},[t?.dashboard.hide_toasts]),(0,v.useEffect)(()=>{Ad(!!t?.sidebar_only)},[t?.sidebar_only]);let s=(0,v.useCallback)(e=>{Bd(e),o(e)},[]),c=(0,v.useMemo)(()=>({view:t,error:r,preview:s,previewing:a}),[t,r,s,a]);return(0,C.jsx)(Ld.Provider,{value:c,children:e})},Hd=({view:e,focusPage:t,children:n})=>{let r=(0,v.useMemo)(()=>({view:e,error:null,preview:()=>void 0,previewing:null,focusPage:t}),[e,t]);return(0,C.jsx)(Ld.Provider,{value:r,children:n})};function Ud(){return(0,v.useContext)(Ld)}function Wd(){let{view:e}=(0,v.useContext)(Ld);if(!e)throw Error(`useDashboard() before the dashboard has loaded`);return e.dashboard}function Gd(e){let t=1/0,n=1/0;for(let r of e)r.width<=0||r.height<=0||r.columns<1||r.rows<1||(t=Math.min(t,(r.width-(r.columns-1)*r.gap)/r.columns),n=Math.min(n,(r.height-(r.rows-1)*r.gap)/r.rows));return!Number.isFinite(t)||!Number.isFinite(n)||t<=0||n<=0?null:(t=Math.min(t,n*1),n=Math.min(n,t*1),{width:Math.floor(t),height:Math.floor(n)})}function Kd(e,t,n,r,i=0){let a=(Math.abs(t)>n*.12||Math.abs(i)>.5)&&t!==0?e+(t<0?1:-1):e;return Math.max(0,Math.min(r-1,a))}function qd(e,t,n=0){return!(Math.abs(e)>t/3||Math.abs(n)>.6&&Math.abs(e)>24)||e===0?0:e<0?-1:1}function Jd(e,t){let n=e.composedPath()[0];if(!(n instanceof Element))return!1;let r=n.closest(`dialog`);return r!==null&&t.contains(r)&&!r.contains(t)}function Yd(e,t){let n=e.target,r=e.currentTarget;if(!n||!r)return!1;let i=n.closest(t);if(i&&r.contains(i))return!0;let a=n.closest(`dialog`);return a!==null&&!a.contains(r)}function Xd(e,t){(0,v.useEffect)(()=>{let n=e.current;if(!n)return;let r=null,i=0,a=e=>{e.stopPropagation(),e.preventDefault()},o=e=>{e.pointerType===`mouse`&&e.button===0&&(Jd(e,n)||(r={id:e.pointerId,x:e.clientX,left:n.scrollLeft,moved:!1,lastX:e.clientX,lastT:e.timeStamp,velocity:0}))},s=e=>{if(!r||e.pointerId!==r.id)return;if(e.buttons===0){c(e);return}let t=e.clientX-r.x;if(!r.moved){if(Math.abs(t)<6)return;r.moved=!0,i+=1,n.setPointerCapture(r.id),n.style.scrollSnapType=`none`,n.style.cursor=`grabbing`}let a=e.timeStamp-r.lastT;a>0&&(r.velocity=(e.clientX-r.lastX)/a),r.lastX=e.clientX,r.lastT=e.timeStamp,n.scrollLeft=r.left-t},c=e=>{if(!r||e.pointerId!==r.id)return;let o=r;if(r=null,!o.moved)return;n.style.cursor=``,n.addEventListener(`click`,a,{capture:!0,once:!0}),window.setTimeout(()=>n.removeEventListener(`click`,a,{capture:!0}),0);let s=n.clientWidth,c=Kd(Math.round(o.left/s),e.clientX-o.x,s,t,o.velocity),l=i,u=()=>{l!==i||r?.moved||(n.style.scrollSnapType=``)};n.addEventListener(`scrollend`,u,{once:!0}),window.setTimeout(u,700),n.scrollTo({left:c*s,behavior:`smooth`})},l=e=>e.preventDefault();return n.addEventListener(`pointerdown`,o),n.addEventListener(`pointermove`,s),n.addEventListener(`pointerup`,c),n.addEventListener(`pointercancel`,c),n.addEventListener(`dragstart`,l),()=>{n.removeEventListener(`pointerdown`,o),n.removeEventListener(`pointermove`,s),n.removeEventListener(`pointerup`,c),n.removeEventListener(`pointercancel`,c),n.removeEventListener(`dragstart`,l)}},[e,t])}var Zd=e=>e.split(/[?#]/)[0].split(`/`).pop()??``;function Qd(e){let t=Zd(e.url).toLowerCase();return(e.type??`module`)!==`css`&&/icon/.test(t)&&!/card/.test(t)&&/\.m?js$/.test(t)}var $d=0,ef=new Set,tf=()=>$d;function nf(e){return ef.add(e),()=>ef.delete(e)}var rf=null;function af(e){return document.querySelector(`script[src="${CSS.escape(e)}"]`)?Promise.resolve():new Promise(t=>{let n=Object.assign(document.createElement(`script`),{src:e,async:!0});n.onload=n.onerror=()=>t(),document.head.append(n)})}function of(e,t){return rf??=(async()=>{let n;try{n=await e()}catch{return}let r=(Array.isArray(n)?n:[]).filter(e=>typeof e?.url==`string`&&Qd(e));r.length&&(await Promise.all(r.map(e=>{let n=new URL(e.url,t).href;return e.type===`js`?af(n):k(()=>import(n).then(()=>void 0,()=>void 0),[],import.meta.url)})),$d+=1,ef.forEach(e=>e()))})(),rf}var sf=U.span`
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
`,Z=(0,v.memo)(({icon:e,size:t,color:n,className:r})=>{let i=typeof customElements<`u`&&customElements.get(`ha-icon`),a=(0,v.useSyncExternalStore)(nf,tf);return(0,C.jsx)(sf,{$size:t,$color:n,className:r,children:i?(0,C.jsx)(`ha-icon`,{icon:e},e.includes(`:`)&&!e.startsWith(`mdi:`)?a:0):(0,C.jsx)(bo,{icon:e})})});function cf(e,t){let n=e.split(`.`)[0];return n===`input_number`||n===`number`||n===`counter`?!0:n===`sensor`?Number.isFinite(Number(t.state))&&t.state!==``?!0:`state_class`in t.attributes:!1}function lf(e,t){let n=new Set;for(let[r,i]of Object.entries(e)){if(!r.startsWith(`sensor.`)||t(r)!==`adaptive_cover_pro`)continue;let e=i.attributes.actual_positions;e&&typeof e==`object`&&Object.keys(e).forEach(e=>n.add(e))}return[...n].sort()}var uf=new Set([`unavailable`,`unknown`,``]);function df(e){return e!=null&&!uf.has(e)}function ff(e){if(!df(e))return null;let t=Number(e);return Number.isFinite(t)?t:null}var pf=new Set([`de`,`fr`,`cs`,`da`,`fi`,`nb`,`no`,`pl`,`ru`,`sk`,`sv`,`uk`,`es`,`bg`]);function mf(e,t){return!e||e===`°`?``:e===`%`?pf.has(t.split(`-`)[0])?` `:``:` `}function hf(e,t,n=1,r=0){return new Intl.NumberFormat(t,{maximumFractionDigits:n,minimumFractionDigits:Math.min(r,n)}).format(e)}function gf(e,t,n,r){let i=ff(e);if(i===null)return df(e)?e:`–`;let a=hf(i,n,r??1,r??0);return t?`${a}${mf(t,n)}${t}`:a}function _f(e,t){let n=Math.max(0,Math.round(e)),r=Math.floor(n/60),i=n%60,a=(e,n)=>new Intl.NumberFormat(t,{style:`unit`,unit:n,unitDisplay:`short`}).format(e);return r?i?`${a(r,`hour`)} ${a(i,`minute`)}`:a(r,`hour`):a(i,`minute`)}function vf(e,t){let n=ff(e);if(n===null)return null;switch(t){case`s`:return n/60;case`h`:return n*60;case`d`:return n*1440;default:return n}}function yf(e,t,n){return new Intl.DateTimeFormat(t,{hour:`2-digit`,minute:`2-digit`,hour12:n}).format(e)}function bf(e,t){return new Intl.DateTimeFormat(t,{day:`2-digit`,month:`2-digit`,year:`numeric`}).format(e)}function xf(e,t,n=`short`){return new Intl.DateTimeFormat(t,{weekday:n}).format(e).replace(/\.$/,``)}function Sf(e,t,n=Date.now()){let r=Math.round((e.getTime()-n)/1e3),i=new Intl.RelativeTimeFormat(t,{numeric:`auto`}),a=Math.abs(r);return a<60?i.format(r,`second`):a<3600?i.format(Math.round(r/60),`minute`):a<86400?i.format(Math.round(r/3600),`hour`):i.format(Math.round(r/86400),`day`)}function Cf(e){let t=new Date(e);return t.setHours(0,0,0,0),t}function wf(e,t){let n=new Date(e);return n.setDate(n.getDate()+t),n}function Tf(e){return e===`unavailable`?`unavailable`:e===`unknown`?`unknown`:null}var Ef=H`
  background-image:
    radial-gradient(120px circle at var(--glow-x, 50%) var(--glow-y, 50%), rgba(255, 255, 255, 0.06), rgba(255, 255, 255, 0)),
    var(--own-sheen, none);
`,Q=(e,t)=>H`
  /* Marks it as one that glows, for the wave a press sends out (glow.ts). */
  --glow: 1;
  transition: background-color 0.2s ease;

  @media (hover: hover) {
    &:hover:enabled {
      background-color: ${e};
      ${Ef}
    }
  }

  &:active:enabled {
    background-color: ${t};
  }
`,Df=e=>H`
  --glow: 1;
  transition: background-color 0.2s ease;

  @media (hover: hover) {
    &:hover {
      background-color: ${e};
      ${Ef}
    }
  }
`,Of=(e,t=0)=>H`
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
`,kf=Of(`rgba(255, 255, 255, 0.035)`),Af=H`
  border-radius: ${W(1.1)};
  ${kf}

  &[data-on='true'] {
    background-color: ${({theme:e})=>e.card.on};
    --own-sheen: radial-gradient(
      circle at 0 0,
      color-mix(in srgb, var(--on-color, ${({theme:e})=>e.colors.warm}) 24%, transparent),
      transparent 190px
    );
  }
`,jf=H`
  ${({theme:e})=>Q(e.bubble.background,e.bubble.hover)}
  /* A double tap opens a light: it must not zoom the page instead. */
  touch-action: manipulation;
`,Mf=U.div`
  position: relative;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  ${Af}
  overflow: hidden;
`,Nf=300;function Pf(e,t){let n=(0,v.useRef)(0);return(0,v.useEffect)(()=>()=>window.clearTimeout(n.current),[]),()=>{if(!t){e();return}if(n.current){window.clearTimeout(n.current),n.current=0,t();return}n.current=window.setTimeout(()=>{n.current=0,e()},Nf)}}function Ff(e){let t=e/100,n=e=>Math.round(Math.min(255,Math.max(0,e))),r=t<=66?255:329.698727446*(t-60)**-.1332047592,i=t<=66?99.4708025861*Math.log(t)-161.1195681661:288.1221695283*(t-60)**-.0755148492,a=t>=66?255:t<=19?0:138.5177312231*Math.log(t-10)-305.0447927307;return[n(r),n(i),n(a)]}function If(e){let t=e.rgb_color??(e.color_temp_kelvin?Ff(e.color_temp_kelvin):null);return t?`rgb(${t.join(`, `)})`:void 0}function Lf(e,t){return e&&t?Math.round(t/255*100):0}var Rf=new Set([`hs`,`xy`,`rgb`,`rgbw`,`rgbww`]);function zf(e){let t=e??[];return{brightness:t.some(e=>e!==`onoff`),color:t.some(e=>Rf.has(e)),temperature:t.includes(`color_temp`)}}function Bf(e,t,n){let r=(Math.atan2(t,e)*180/Math.PI+360)%360,i=Math.min(1,Math.hypot(e,t)/n)*100;return[Math.round(r),Math.round(i)]}function $([e,t],n){let r=e*Math.PI/180,i=Math.min(100,Math.max(0,t))/100*n;return{x:Math.cos(r)*i,y:Math.sin(r)*i}}function Vf(e,t,n){let r=n-Math.min(1,Math.max(0,e))*(n-t);return Math.min(n,Math.max(t,Math.round(r/50)*50))}function Hf(e,t,n){return n<=t?.5:Math.min(1,Math.max(0,(n-e)/(n-t)))}function Uf([e,t]){let n=t/100,r=t=>{let r=(t+e/60)%6;return Math.round(255*(1-n*Math.max(0,Math.min(r,4-r,1))))};return[r(5),r(3),r(1)]}var Wf=[2e3,2700,4e3,6500],Gf=[[127,172,255],[215,150,255],[255,158,243],[255,110,84]],Kf=(0,v.createContext)(12e4),qf=(0,v.createContext)(!1),Jf=(0,v.createContext)(null),Yf=m(),Xf=$u`
  from { opacity: 0; transform: translateY(${W(3)}) scale(0.98); }
  to { opacity: 1; transform: none; }
`,Zf=$u`
  from { opacity: 1; transform: none; }
  to { opacity: 0; transform: translateY(${W(2)}) scale(0.98); }
`,Qf=$u`
  from { opacity: 0; }
  to { opacity: 1; }
`,$f=$u`
  from { opacity: 1; }
  to { opacity: 0; }
`,ep=U.dialog`
  /* The dialog is in the top layer, so none of this is relative to the
     dashboard: no transformed ancestor can offset it and no stacking context
     can bury it. */
  width: ${({$width:e,$full:t})=>t?`calc(100vw - 32px)`:`min(calc(100vw - 32px), ${W(e)})`};
  max-width: ${({$full:e})=>e?`1600px`:`none`};
  /* fit-content, not auto: a modal dialog is positioned with inset: 0, and
     height: auto would stretch it from top to bottom whatever it holds. */
  height: ${({$full:e})=>e?`calc(100dvh - 32px)`:`fit-content`};
  max-height: ${({$full:e})=>e?`none`:`min(calc(100dvh - 32px), 92dvh)`};
  padding: 0;
  border-radius: ${W(1.8)};
  ${Of(`rgba(24, 24, 28, 0.62)`,28)}
  /* Lifted further than a tile: it floats over the dashboard. */
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.1),
    0 ${W(1)} ${W(4)} rgba(0, 0, 0, 0.5);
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
    animation: ${Xf} 0.28s cubic-bezier(0.215, 0.61, 0.355, 1);
  }

  &:focus {
    outline: none;
  }

  &::backdrop {
    background: ${({theme:e})=>e.popup.backdrop};
  }

  &[open]::backdrop {
    animation: ${Qf} 0.28s ease-out;
  }

  /* On its way out (Popup sets it, then closes when this ends): nothing in
     it takes a tap any more. */
  &[data-closing] {
    animation: ${Zf} ${200}ms ease-in forwards;
    pointer-events: none;
  }

  &[data-closing]::backdrop {
    animation: ${$f} ${200}ms ease-in forwards;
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
    width: ${({$width:e,$full:t})=>t?`calc(100% - 32px)`:`min(calc(100% - 32px), ${W(e)})`};
    max-width: none;
    height: ${({$full:e})=>e?`calc(100% - 32px)`:`fit-content`};
    max-height: calc(100% - 32px);
  }

  /* A filter would make a covered one the frame its own popup is placed in; its backdrop dims it instead. */
  &[data-inline][data-covered] {
    filter: none;
  }
`,tp=U.div`
  position: fixed;
  inset: 0;
  z-index: 20;
  background: ${({theme:e})=>e.popup.backdrop};
  animation: ${Qf} 0.28s ease-out;

  &[data-closing] {
    animation: ${$f} ${200}ms ease-in forwards;
  }
`,np=U.header`
  display: flex;
  align-items: center;
  gap: ${W(.8)};
  padding: ${W(1.2)} ${W(1.2)} ${W(.8)} ${W(1.4)};
  flex-shrink: 0;
`,rp=U.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: ${W(3.2)};
  height: ${W(3.2)};
  border-radius: 50%;
  background: ${({theme:e})=>e.bubble.icon};
  font-size: ${W(1.7)};
  color: ${({$color:e})=>e??`inherit`};
  flex-shrink: 0;
`,ip=U.div`
  flex: 1;
  min-width: 0;

  h2 {
    margin: 0;
    font-size: ${W(1.5)};
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  p {
    font-size: ${W(1)};
    color: ${({theme:e})=>e.text.secondary};
    margin-top: ${W(.15)};
  }
`,ap=U.button`
  width: ${W(3.4)};
  height: ${W(3.4)};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${W(1.8)};
  flex-shrink: 0;
  ${({theme:e})=>Q(e.bubble.background,e.bubble.pressed)}
`,op=U.div`
  flex: 1;
  padding: ${W(.4)} ${W(1.4)} ${W(1.6)};
  font-size: ${W(1.05)};
  overflow-y: ${({$fixed:e})=>e?`hidden`:`auto`};
  /* Vertical only: a notification swiped away slides past the edge, and
     would otherwise give the body a horizontal scrollbar. */
  overflow-x: hidden;
  overscroll-behavior: contain;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: ${W(.7)};

  /* Sections keep their size and the body scrolls. A child with its own
     overflow -- the hourly forecast strip -- would otherwise be allowed to
     shrink below its content, and did, to a sliver. */
  > * {
    flex-shrink: 0;
  }
`,sp=U.div`
  ${op} > & {
    flex: 0 1 auto;
  }

  min-height: ${W(6)};
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`,cp=[];function lp(){cp.forEach((e,t)=>{e.toggleAttribute(`data-nested`,t>0),e.toggleAttribute(`data-covered`,t<cp.length-1)})}function up(e){cp.includes(e)||cp.push(e),lp()}function dp(e){let t=cp.indexOf(e);t>=0&&cp.splice(t,1),e.removeAttribute(`data-covered`),lp()}function fp(e){dp(e),e.removeAttribute(`data-nested`)}var pp=({open:e,onClose:t,title:n,subtitle:r,icon:i,iconColor:a,glow:o,width:s=50,idleMs:c,full:l=!1,fixedBody:u=!1,actions:d,children:f})=>{let p=(0,v.useRef)(null),m=Y(),h=(0,v.useContext)(Kf),g=(0,v.useContext)(qf),_=(0,v.useContext)(Jf),y=c??h,[b,x]=(0,v.useState)(e);e&&!b&&x(!0),(0,v.useEffect)(()=>{let t=p.current;if(t&&(e&&!t.open&&t.isConnected&&(t.setAttribute(`autofocus`,``),g?t.show():t.showModal(),up(t)),!e&&t.open&&!(`closing`in t.dataset))){t.dataset.closing=``,dp(t);let e=!1,n=()=>{e||(e=!0,t.removeEventListener(`animationend`,r),delete t.dataset.closing,t.close(),fp(t),t.getRootNode().activeElement?.blur(),x(!1))},r=e=>e.target===t&&n();t.addEventListener(`animationend`,r),window.setTimeout(n,300)}}),(0,v.useEffect)(()=>{let e=p.current;return()=>{e&&fp(e)}},[]),(0,v.useEffect)(()=>{let n=p.current;if(!e||!n||!y)return;let r=window.setTimeout(t,y),i=()=>{window.clearTimeout(r),r=window.setTimeout(t,y)};return n.addEventListener(`pointerdown`,i),n.addEventListener(`keydown`,i),n.addEventListener(`scroll`,i,!0),()=>{window.clearTimeout(r),n.removeEventListener(`pointerdown`,i),n.removeEventListener(`keydown`,i),n.removeEventListener(`scroll`,i,!0)}},[e,y,t]);let S=(0,C.jsxs)(C.Fragment,{children:[g&&b&&(0,C.jsx)(tp,{"data-closing":e?void 0:``,onClick:t}),(0,C.jsx)(ep,{ref:p,"data-inline":g||void 0,tabIndex:-1,$width:s,$full:l,"data-on":!!o,style:o?{"--on-color":o}:void 0,onClose:n=>n.target===n.currentTarget&&e&&t(),onCancel:e=>{e.target===e.currentTarget&&(e.preventDefault(),t())},onClick:e=>{e.target===e.currentTarget&&t()},children:b&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(np,{children:[i&&(0,C.jsx)(rp,{$color:a,children:(0,C.jsx)(Z,{icon:i})}),(0,C.jsxs)(ip,{children:[(0,C.jsx)(`h2`,{children:n}),r&&(0,C.jsx)(`p`,{children:r})]}),d,(0,C.jsx)(ap,{type:`button`,onClick:t,"aria-label":m(`close`),children:(0,C.jsx)(Z,{icon:`mdi:close`})})]}),(0,C.jsx)(op,{$fixed:u,children:f})]})})]});return g&&_?(0,Yf.createPortal)(S,_):S},mp=U.button`
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  min-width: 0;
  height: ${W(3.4)};
  border-radius: ${W(1.7)};
  background-color: ${({theme:e,$background:t})=>t??e.bubble.background};
  overflow: hidden;
  /* A bubble that is part of a bigger button -- a graph card's header -- keeps that button's hand. */
  cursor: ${({$interactive:e})=>e?`pointer`:`inherit`};
  ${({$interactive:e,theme:t})=>e&&Q(t.bubble.hover,t.bubble.pressed)}

  /* What it switches is on: as a tile that is on, a shade clearer, with a
     shine in its icon's colour (--on-color) -- from the left, the pill's
     round end, where the tile's comes from its corner. */
  &[data-on='true'] {
    background-color: ${({theme:e})=>e.bubble.on};
    /* Most of the way along the pill, so on reads at a glance. */
    --own-sheen: radial-gradient(ellipse 85% 180% at 0 50%, color-mix(in srgb, var(--on-color, #fff) 22%, transparent), transparent);
    background-image: var(--own-sheen);
  }
`,hp=U.span`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: ${W(2.5)};
  height: ${W(2.5)};
  margin: ${W(.4)};
  border-radius: 50%;
  background-color: ${({theme:e})=>e.bubble.icon};
  overflow: hidden;
  font-size: ${W(1.35)};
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
`,gp=U.span`
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
  flex: 1;
  margin: 0 ${W(1)} 0 ${W(.25)};
  line-height: 1.35;
  pointer-events: none;
`,_p=U.span`
  font-size: ${W(.95)};
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,vp=U.span`
  font-size: ${W(.88)};
  opacity: 0.7;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,yp=U.span`
  display: flex;
  align-items: center;
  gap: ${W(.3)};
  margin-right: ${W(.8)};
  font-size: ${W(.8)};
  color: ${({theme:e})=>e.text.secondary};
  flex-shrink: 0;
`,bp=(0,v.memo)(({name:e,state:t,icon:n,picture:r,active:i=!0,iconColor:a,lit:o=!1,background:s,trailing:c,onClick:l,className:u})=>(0,C.jsxs)(mp,{as:l?`button`:`span`,type:l?`button`:void 0,onClick:l,$interactive:!!l,$background:s,"data-on":o,style:o&&a?{"--on-color":a}:void 0,className:u,children:[(0,C.jsx)(hp,{$active:i||!!r,$color:a,children:r?(0,C.jsx)(`img`,{src:r,alt:``}):n?(0,C.jsx)(Z,{icon:n}):null}),(0,C.jsxs)(gp,{children:[(0,C.jsx)(_p,{children:e}),t!=null&&t!==``&&(0,C.jsx)(vp,{children:t})]}),c&&(0,C.jsx)(yp,{children:c})]}));function xp(e,t,n){let r=(0,v.useRef)(null),[i,a]=(0,v.useState)(null),[o,s]=(0,v.useState)(!1),c=(0,v.useRef)({pick:e,onRelease:t}),l=(0,v.useRef)(n);return(0,v.useEffect)(()=>{c.current={pick:e,onRelease:t},l.current=n}),(0,v.useEffect)(()=>{let e=r.current;if(!e)return;let t=null,n,i=0,o=t=>{n=c.current.pick(t,e.getBoundingClientRect()),a({value:n,since:l.current})},u=n=>{n.button===0&&(n.stopPropagation(),t=n.pointerId,e.setPointerCapture(t),window.clearTimeout(i),o(n),s(!0))},d=e=>{e.pointerId===t&&o(e)},f=e=>{e.pointerId===t&&n!==void 0&&(t=null,s(!1),a({value:n,since:l.current}),c.current.onRelease(n),i=window.setTimeout(()=>a(null),4e3))},p=e=>{e.pointerId===t&&(t=null,s(!1),a(null))};return e.addEventListener(`pointerdown`,u),e.addEventListener(`pointermove`,d),e.addEventListener(`pointerup`,f),e.addEventListener(`pointercancel`,p),()=>{window.clearTimeout(i),e.removeEventListener(`pointerdown`,u),e.removeEventListener(`pointermove`,d),e.removeEventListener(`pointerup`,f),e.removeEventListener(`pointercancel`,p)}},[]),{ref:r,value:i&&(o||i.since===n)?i.value:null,dragging:o}}function Sp(e,t,n){let r=n===`x`?(e.clientX-t.left)/t.width:(t.bottom-e.clientY)/t.height;return Math.min(1,Math.max(0,r))}var Cp=U.div`
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  height: ${({$height:e})=>W(e)};
  border-radius: ${({$height:e})=>W(e/2)};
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
    right: ${W(.6)};
    width: ${W(.25)};
    border-radius: ${W(.2)};
    background: ${({$color:e})=>e};
  }

  .fill[data-empty='true']::after {
    display: none;
  }

  /* The number only while dragging, as Better Lighting's card has it. */
  .value {
    position: absolute;
    right: ${W(1.2)};
    top: 50%;
    transform: translateY(-50%);
    font-size: ${W(.95)};
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    pointer-events: none;
  }
`,wp=(0,v.memo)(({percent:e,color:t,label:n,reported:r,onChange:i,height:a=2.8})=>{let{ref:o,value:s,dragging:c}=xp((e,t)=>Math.max(1,Math.round(Sp(e,t,`x`)*100)),i,r),l=s??e;return(0,C.jsxs)(Cp,{ref:o,$color:t,$height:a,role:`slider`,tabIndex:0,"aria-label":n,"aria-valuemin":1,"aria-valuemax":100,"aria-valuenow":l,"data-dragging":c,onKeyDown:e=>{(e.key===`ArrowRight`||e.key===`ArrowUp`)&&i(Math.min(100,l+5)),(e.key===`ArrowLeft`||e.key===`ArrowDown`)&&i(Math.max(1,l-5))},children:[(0,C.jsx)(`span`,{className:`fill`,"data-empty":l===0,style:{width:`${l}%`}}),c&&(0,C.jsxs)(`span`,{className:`value`,children:[l,` %`]})]})}),Tp=21,Ep=U.div`
  position: relative;
  width: ${W(8.6)};
  height: ${W(Tp)};
  border-radius: ${W(2.6)};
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
    top: ${W(.9)};
    left: 36%;
    right: 36%;
    height: ${W(.3)};
    border-radius: ${W(.2)};
    background: ${({$color:e})=>e};
  }

  .fill[data-empty='true']::after {
    display: none;
  }

  /* On the white: a bar across it where it is set. */
  .marker {
    position: absolute;
    left: ${W(1.2)};
    right: ${W(1.2)};
    height: ${W(.5)};
    border-radius: ${W(.3)};
    background: #fff;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.45);
    transform: translateY(50%);
    transition: bottom 0.3s ease;
  }
`,Dp=U.div`
  position: relative;
  width: ${W(Tp)};
  height: ${W(Tp)};
  border-radius: 50%;
  /* White in the middle over the hues, red to the right and on clockwise. */
  background:
    radial-gradient(circle closest-side, #fff, rgba(255, 255, 255, 0)), conic-gradient(from 90deg, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
  cursor: pointer;
  touch-action: none;

  .marker {
    position: absolute;
    width: ${W(2.2)};
    height: ${W(2.2)};
    border-radius: 50%;
    border: 3px solid #fff;
    box-shadow: 0 1px 6px rgba(0, 0, 0, 0.5);
    box-sizing: border-box;
    transform: translate(-50%, -50%);
    pointer-events: none;
  }
`,Op=(0,v.memo)(({label:e,reported:t,percent:n,color:r,min:i=1,onChange:a})=>{let{ref:o,value:s,dragging:c}=xp((e,t)=>Math.max(i,Math.round(Sp(e,t,`y`)*100)),a,t),l=s??n;return(0,C.jsx)(Ep,{ref:o,$color:r,role:`slider`,tabIndex:0,"aria-label":e,"aria-orientation":`vertical`,"aria-valuemin":i,"aria-valuemax":100,"aria-valuenow":l,"data-dragging":c,onKeyDown:e=>{(e.key===`ArrowUp`||e.key===`ArrowRight`)&&a(Math.min(100,l+5)),(e.key===`ArrowDown`||e.key===`ArrowLeft`)&&a(Math.max(i,l-5))},children:(0,C.jsx)(`span`,{className:`fill`,"data-empty":l===0,style:{height:`${l}%`}})})}),kp=(0,v.memo)(({label:e,reported:t,kelvin:n,min:r,max:i,onChange:a})=>{let{ref:o,value:s,dragging:c}=xp((e,t)=>Vf(Sp(e,t,`y`),r,i),a,t),l=s??n,u=[0,.25,.5,.75,1].map(e=>`rgb(${Ff(r+e*(i-r)).join(`, `)})`);return(0,C.jsx)(Ep,{ref:o,$color:`#fff`,style:{background:`linear-gradient(to bottom, ${u.join(`, `)})`},role:`slider`,tabIndex:0,"aria-label":e,"aria-orientation":`vertical`,"aria-valuemin":r,"aria-valuemax":i,"aria-valuenow":l,"data-dragging":c,onKeyDown:e=>{let t=Math.max(50,Math.round((i-r)/20/50)*50),n=l??r;e.key===`ArrowUp`&&a(Math.max(r,n-t)),e.key===`ArrowDown`&&a(Math.min(i,n+t))},children:l!==void 0&&(0,C.jsx)(`span`,{className:`marker`,style:{bottom:`calc(${W(.6)} + ${Hf(l,r,i)} * (100% - ${W(1.2)}))`}})})}),Ap=(0,v.memo)(({label:e,reported:t,hs:n,onChange:r})=>{let{ref:i,value:a}=xp((e,t)=>Bf(e.clientX-(t.left+t.width/2),e.clientY-(t.top+t.height/2),t.width/2),r,t),o=a??n,s=o?$(o,50):null;return(0,C.jsx)(Dp,{ref:i,role:`slider`,tabIndex:0,"aria-label":e,"aria-valuetext":o?`${o[0]}°, ${o[1]} %`:void 0,children:s&&o&&(0,C.jsx)(`span`,{className:`marker`,style:{left:`${50+s.x}%`,top:`${50+s.y}%`,background:`rgb(${Uf(o).join(`, `)})`}})})}),jp=U.div`
  display: grid;
  grid-template-columns: ${({$side:e})=>e?`auto minmax(0, 1fr)`:`auto`};
  justify-content: ${({$side:e})=>e?`stretch`:`center`};
  gap: ${W(2.4)};
  align-items: start;

  .control {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${W(1.4)};
    min-width: ${W(21)};
  }

  .modes {
    display: flex;
    align-items: center;
    gap: ${W(.4)};
    padding: ${W(.4)};
    border-radius: ${W(2.2)};
    background: ${({theme:e})=>e.bubble.background};
  }

  .divider {
    width: 1px;
    align-self: stretch;
    margin: ${W(.4)} ${W(.2)};
    background: rgba(255, 255, 255, 0.12);
  }

  .mode {
    width: ${W(3.4)};
    height: ${W(3.4)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${W(1.45)};
    color: ${({theme:e})=>e.text.secondary};
    ${({theme:e})=>Q(e.bubble.hover,e.bubble.pressed)}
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
    width: ${W(1.7)};
    height: ${W(1.7)};
    border-radius: 50%;
  }

  .swatch.wheel {
    background:
      radial-gradient(circle closest-side, #fff, rgba(255, 255, 255, 0)),
      conic-gradient(from 90deg, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
  }

  .swatch.white {
    background: linear-gradient(to bottom, rgb(${Ff(2e3).join(`, `)}), #fff, rgb(${Ff(6500).join(`, `)}));
  }

  .side {
    display: flex;
    flex-direction: column;
    gap: ${W(1.6)};
    min-width: 0;
  }

  .side h3 {
    margin: 0 0 ${W(.2)};
    font-size: ${W(1.05)};
    font-weight: 600;
    color: ${({theme:e})=>e.text.secondary};
  }

  .presets {
    display: grid;
    grid-template-columns: repeat(4, ${W(3.4)});
    gap: ${W(1)};
  }

  .preset {
    width: ${W(3.4)};
    height: ${W(3.4)};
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
    gap: ${W(.6)};
  }

  .member {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
    gap: ${W(.6)};
    align-items: center;
  }

  /* Off, a lamp has no level to show: its row is only the switch. */
  .member[data-on='false'] {
    grid-template-columns: minmax(0, 1fr);
  }
`,Mp=(0,v.memo)(({entityId:e})=>{let t=Y(),n=B(),r=q(e),i=X();if(!r)return null;let a=r.state===`on`,o=r.attributes,s=If(o)??n.colors.warm,c=Lf(a,o.brightness),l=zf(o.supported_color_modes);return(0,C.jsxs)(`div`,{className:`member`,"data-on":a,children:[(0,C.jsx)(bp,{name:o.friendly_name??e,state:a?l.brightness?`${c} %`:t(`on`):Tf(r.state)?t(Tf(r.state)):t(`off`),icon:o.icon??`mdi:lightbulb`,active:a,lit:a,iconColor:a?s:void 0,onClick:()=>void i(`light`,`toggle`,void 0,{entity_id:e})}),a&&l.brightness&&(0,C.jsx)(wp,{percent:c,color:s,height:3.4,label:t(`brightness`),reported:r.last_updated,onChange:t=>void i(`light`,`turn_on`,{brightness_pct:t},{entity_id:e})})]})}),Np=({entityId:e,presets:t})=>{let n=Y(),r=B(),i=q(e),a=X(),o=i?.attributes??{},s=zf(o.supported_color_modes),[c,l]=(0,v.useState)(()=>s.brightness?`brightness`:s.color?`color`:s.temperature?`temperature`:`brightness`);if(!i)return(0,C.jsx)(`p`,{children:n(`not_found`)});let u=i.state===`on`,d=If(o)??r.colors.warm,f=Lf(u,o.brightness),p=t=>void a(`light`,`turn_on`,t,{entity_id:e}),m=(o.entity_id??[]).filter(t=>t.startsWith(`light.`)&&t!==e),h=o.min_color_temp_kelvin??2e3,g=o.max_color_temp_kelvin??6500,_=t?[...(s.temperature?Wf.filter(e=>e>=h&&e<=g):[]).map(e=>({key:`k${e}`,color:`rgb(${Ff(e).join(`, `)})`,apply:()=>p({color_temp_kelvin:e})})),...(s.color?Gf:[]).map(e=>({key:e.join(`,`),color:`rgb(${e.join(`, `)})`,apply:()=>p({rgb_color:e})}))]:[],y=m.length>0,b=c===`color`&&!s.color||c===`temperature`&&!s.temperature?`brightness`:c;return(0,C.jsxs)(jp,{$side:y,children:[(0,C.jsxs)(`div`,{className:`control`,children:[b===`color`?(0,C.jsx)(Ap,{label:n(`light_color`),reported:i.last_updated,hs:u?o.hs_color:void 0,onChange:e=>p({hs_color:e})}):b===`temperature`?(0,C.jsx)(kp,{label:n(`light_temperature`),reported:i.last_updated,kelvin:u?o.color_temp_kelvin:void 0,min:h,max:g,onChange:e=>p({color_temp_kelvin:e})}):s.brightness&&(0,C.jsx)(Op,{label:n(`brightness`),reported:i.last_updated,percent:f,color:d,onChange:e=>p({brightness_pct:e})}),(0,C.jsxs)(`div`,{className:`modes`,children:[(0,C.jsx)(`button`,{type:`button`,className:`mode power`,"aria-pressed":u,"aria-label":n(`light_power`),"data-tip":n(`light_power`),onClick:()=>void a(`light`,`toggle`,void 0,{entity_id:e}),children:(0,C.jsx)(Z,{icon:`mdi:power`})}),(s.color||s.temperature)&&(0,C.jsx)(`span`,{className:`divider`}),s.brightness&&(s.color||s.temperature)&&(0,C.jsx)(`button`,{type:`button`,className:`mode`,"data-selected":b===`brightness`,"aria-label":n(`brightness`),"data-tip":n(`brightness`),onClick:()=>l(`brightness`),children:(0,C.jsx)(Z,{icon:`mdi:brightness-6`})}),s.color&&(0,C.jsx)(`button`,{type:`button`,className:`mode`,"data-selected":b===`color`,"aria-label":n(`light_color`),"data-tip":n(`light_color`),onClick:()=>l(`color`),children:(0,C.jsx)(`span`,{className:`swatch wheel`})}),s.temperature&&(0,C.jsx)(`button`,{type:`button`,className:`mode`,"data-selected":b===`temperature`,"aria-label":n(`light_temperature`),"data-tip":n(`light_temperature`),onClick:()=>l(`temperature`),children:(0,C.jsx)(`span`,{className:`swatch white`})})]}),_.length>0&&(0,C.jsx)(`div`,{className:`presets`,children:_.map(e=>(0,C.jsx)(`button`,{type:`button`,className:`preset`,style:{background:e.color},"aria-label":e.color,onClick:e.apply},e.key))})]}),y&&(0,C.jsx)(`div`,{className:`side`,children:m.length>0&&(0,C.jsxs)(`div`,{children:[(0,C.jsx)(`h3`,{children:n(`light_members`)}),(0,C.jsx)(`div`,{className:`members`,children:m.map(e=>(0,C.jsx)(Mp,{entityId:e},e))})]})})]})},Pp=(0,v.memo)(({open:e,onClose:t,entityId:n,name:r,icon:i,presets:a=!0})=>{let o=Y(),s=B(),c=q(n),l=c?.attributes??{},u=c?.state===`on`,d=zf(l.supported_color_modes),f=Lf(u,l.brightness),p=u?If(l)??s.colors.warm:void 0,m=Tf(c?.state),h=c?u?d.brightness?`${o(`on`)} · ${f} %`:o(`on`):o(m||`off`):o(`not_found`),g=(l.entity_id??[]).some(e=>e.startsWith(`light.`)&&e!==n);return(0,C.jsx)(pp,{open:e,onClose:t,title:r,subtitle:h,icon:i,iconColor:p,glow:p,width:g?68:34,children:(0,C.jsx)(Np,{entityId:n,presets:a})})}),Fp=new Set([`on`,`open`,`opening`,`unlocked`,`playing`,`heat`,`cool`,`heat_cool`,`auto`,`home`]),Ip=U(Mf).attrs({as:`button`,type:`button`})`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: ${W(.8)};
  text-align: left;
  ${jf}

  .icon {
    width: ${W(2.8)};
    height: ${W(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${W(1.4)};
    /* On: the icon in the light's own colour, on a wash of it. */
    background: ${({$active:e,$glow:t,theme:n})=>e?`color-mix(in srgb, ${t??n.colors.warm} 22%, transparent)`:n.bubble.icon};
    color: ${({$active:e,$glow:t,theme:n})=>e?t??n.colors.warm:n.text.secondary};
    transition:
      background 0.3s ease,
      color 0.3s ease;
  }

  .name {
    font-size: ${W(1.05)};
    font-weight: 600;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .state {
    font-size: ${W(.95)};
    color: ${({theme:e})=>e.text.secondary};
  }
`,Lp=(0,v.memo)(({tile:e})=>{let t=q(e.entity||void 0),n=X(),r=Y(),[i,a]=(0,v.useState)(!1),o=e.entity.startsWith(`light.`),s=t?Fp.has(t.state):!1,c=s?If(t?.attributes):void 0,l=t?t.state===`on`?r(`on`):t.state===`off`?r(`off`):Tf(t.state)?r(Tf(t.state)):t.state:r(`not_found`),u=e.name||t?.attributes.friendly_name||e.entity,d=e.icon||t?.attributes.icon||sd(e.entity),f=Pf(()=>{let[t,r]=ld(e.entity);n(t,r,void 0,{entity_id:e.entity})},o?()=>a(!0):void 0);return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(Ip,{$active:s,$glow:c,"data-on":s,style:c?{"--on-color":c}:void 0,disabled:!t,onClick:f,children:[(0,C.jsx)(`span`,{className:`icon`,children:(0,C.jsx)(Z,{icon:d})}),(0,C.jsxs)(`span`,{children:[(0,C.jsx)(`div`,{className:`name`,children:u}),(0,C.jsx)(`div`,{className:`state`,children:l})]})]}),o&&(0,C.jsx)(Pp,{open:i,onClose:()=>a(!1),entityId:e.entity,name:u,icon:d,presets:e.options.hide_presets!==!0})]})}),Rp=36e5;function zp(e,t,n,r){let i=[];for(let a of e){let e=(r-a.t)/Rp*n-t*n;if(e<0){let t=Math.floor(Math.abs(e));(i[t]??=[]).push(a)}else i[0]=[a]}return i.length=Math.ceil(t*n),i}var Bp=e=>e.reduce((e,t)=>e+t.v,0)/e.length;function Vp(e,t){let n=t.width??500,r=t.height??100,i=t.fill?0:t.lineWidth,a=t.lineWidth,o=n-i*2,s=r-a*4,c=t.smoothing??!0,l=t.now??Date.now(),u=e.filter(e=>Number.isFinite(e.v));if(!u.length)return null;let d=zp(u,t.hours,t.pointsPerHour,l),f=o/(t.hours*t.pointsPerHour-1);f=Number.isFinite(f)?f:o;let p=d.find(Boolean),m=l-t.hours*Rp,h=Rp/t.pointsPerHour,g=[];for(let e=0;e<d.length;e+=1){let t=f*e+i,n=m+(e+.5)*h,r=d[e];r?(p=r,g.push([t,Bp(r),n])):g.push([t,p[p.length-1].v,n])}g.length===1&&g.push([o+i,g[0][1],l]);let _=g.map(([,e])=>e),v=Math.min(..._),y=Math.max(..._),b=(y-v)/s||1,x=g.map(([e,t,n])=>({x:e,y:s-(t-v)/b+a*2,v:t,t:n})),S=(e,t)=>({x:(e.x-t.x)/2+t.x,y:(e.y-t.y)/2+t.y}),C=e=>Math.round(e*100)/100,w=`M${C(x[0].x)},${C(x[0].y)}`,T=x[0];for(let e of x){let t=c?S(T,e):e;w+=` ${C(t.x)},${C(t.y)} Q ${C(e.x)},${C(e.y)}`,T=e}w+=` ${C(T.x)},${C(T.y)}`;let ee=`${w} L ${C(o-i*2)}, ${r} L ${C(x[0].x)}, ${r} z`,E=c?x.slice(1).map((e,t)=>({...S(x[t],e),v:(x[t].v+e.v)/2,t:(x[t].t+e.t)/2})):x;return{width:n,height:r,line:w,fill:ee,points:E,min:v,max:y}}function Hp(e){let t=e.filter(e=>Number.isFinite(e.v));if(!t.length)return null;let n=t[0],r=t[0];for(let e of t)e.v<n.v&&(n=e),e.v>r.v&&(r=e);return{min:n,max:r}}function Up(e){let t=e.filter(Number.isFinite);return t.length?{min:Math.min(...t),max:Math.max(...t)}:null}var Wp=U.div`
  position: absolute;
  z-index: 2;
  transform: translate(-50%, calc(-100% - ${W(.9)}));
  padding: ${W(.25)} ${W(.6)};
  border-radius: ${W(.6)};
  background: rgba(18, 18, 22, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: ${({theme:e})=>e.text.primary};
  font-size: ${W(.9)};
  font-weight: 500;
  white-space: nowrap;
  pointer-events: none;
`,Gp=$u`
  0% { opacity: 0; stroke-dashoffset: 1; }
  25% { opacity: 1; }
  100% { opacity: 1; stroke-dashoffset: 0; }
`,Kp=$u`
  0% { opacity: 0; }
  100% { opacity: 0.15; }
`,qp=$u`
  0% { opacity: 0; }
  100% { opacity: 1; }
`,Jp=U.div`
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
    animation: ${Gp} 1s cubic-bezier(0.215, 0.61, 0.355, 1) forwards;
  }

  .fill {
    opacity: 0;
    animation: ${Kp} 0.5s cubic-bezier(0.215, 0.61, 0.355, 1) forwards;
  }

  .points {
    opacity: 0;
    animation: ${qp} 0.5s cubic-bezier(0.215, 0.61, 0.355, 1) 0.5s forwards;
  }
`,Yp=U.div`
  position: absolute;
  inset: ${W(.3)} auto ${W(.3)} ${W(.8)};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  font-size: ${W(.85)};
  font-weight: 500;
  color: ${({theme:e})=>e.text.primary};
  pointer-events: none;
  z-index: 1;

  /* A dark chip under each, so it reads over the line and the fill alike. */
  span {
    background: rgba(18, 18, 22, 0.72);
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
    border-radius: ${W(.5)};
    padding: ${W(.05)} ${W(.45)};
  }
`,Xp=(0,v.memo)(({samples:e,hours:t,pointsPerHour:n=.5,color:r,lineWidth:i=5,fill:a=!0,showPoints:o=!1,labels:s,tooltip:c,className:l})=>{let u=(0,v.useRef)(null),[d,f]=(0,v.useState)(.25),[p,m]=(0,v.useState)(null),h=(0,v.useId)();(0,v.useLayoutEffect)(()=>{let e=u.current;if(!e)return;let t=()=>{let{width:t,height:n}=e.getBoundingClientRect();t&&n&&f(Math.round(n/t*1e3)/1e3)};t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]);let g=Math.max(20,500*d),_=(0,v.useMemo)(()=>Vp(e,{hours:t,pointsPerHour:n,lineWidth:i,fill:a,height:g}),[e,t,n,i,a,g]),y=e=>{if(!_||!c||!_.points.length)return;let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*500,r=0;_.points.forEach((e,t)=>{Math.abs(e.x-n)<Math.abs(_.points[r].x-n)&&(r=t)}),m(r)},b=_&&p!==null?_.points[p]:void 0;return(0,C.jsxs)(Jp,{ref:u,className:l,"data-inspectable":c?``:void 0,onPointerMove:c?y:void 0,onPointerDown:c?y:void 0,onPointerLeave:c?e=>e.pointerType===`mouse`&&m(null):void 0,children:[_&&(0,C.jsxs)(`svg`,{viewBox:`0 0 500 ${_.height}`,preserveAspectRatio:`none`,"aria-hidden":`true`,children:[a&&(0,C.jsx)(`path`,{className:`fill`,d:_.fill,fill:r}),(0,C.jsx)(`path`,{className:`line`,d:_.line,fill:`none`,stroke:r,strokeWidth:i,pathLength:1}),o&&(0,C.jsx)(`g`,{className:`points`,fill:`rgba(30, 30, 34, 1)`,stroke:r,strokeWidth:i/2,children:_.points.map((e,t)=>(0,C.jsx)(`circle`,{cx:e.x,cy:e.y,r:i},`${h}-${t}`))}),b&&(0,C.jsxs)(`g`,{className:`inspect`,children:[(0,C.jsx)(`line`,{x1:b.x,x2:b.x,y1:0,y2:_.height,stroke:`rgba(255, 255, 255, 0.25)`,strokeWidth:1,vectorEffect:`non-scaling-stroke`}),(0,C.jsx)(`circle`,{cx:b.x,cy:b.y,r:i*1.6,fill:r,stroke:`#fff`,strokeWidth:i/2})]})]}),_&&b&&c&&(0,C.jsx)(Wp,{style:{left:`${Math.min(88,Math.max(12,b.x/500*100))}%`,top:`${b.y/_.height*100}%`},children:c(b)}),_&&s&&(0,C.jsxs)(Yp,{children:[(0,C.jsx)(`span`,{children:s(_.max)}),(0,C.jsx)(`span`,{children:s(_.min)})]})]})}),Zp=U.div`
  position: relative;
  display: flex;
  gap: ${W(.3)};

  button {
    position: relative;
    z-index: 1;
    padding: ${W(.3)} ${W(.7)};
    border-radius: ${W(1)};
    font-size: ${W(.96)};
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
    border-radius: ${W(1)};
    background: ${({theme:e})=>e.bubble.header};
    transition:
      transform 0.3s cubic-bezier(0.3, 0, 0.2, 1),
      width 0.3s cubic-bezier(0.3, 0, 0.2, 1);
    pointer-events: none;
  }
`;function Qp({options:e,value:t,onChange:n,label:r}){let i=(0,v.useRef)(null),a=(0,v.useRef)(null),o=(0,v.useRef)(!1);return(0,v.useLayoutEffect)(()=>{let e=i.current,t=a.current;if(!e||!t)return;let n=()=>{let n=e.querySelector(`button[aria-pressed="true"]`);n&&(o.current||(t.style.transition=`none`),t.style.width=`${n.offsetWidth}px`,t.style.height=`${n.offsetHeight}px`,t.style.transform=`translate(${n.offsetLeft}px, ${n.offsetTop}px)`,o.current||=(t.offsetWidth,t.style.transition=``,!0))};n();let r=new ResizeObserver(n);return r.observe(e),()=>r.disconnect()},[t]),(0,C.jsxs)(Zp,{ref:i,role:`group`,"aria-label":r,children:[(0,C.jsx)(`span`,{ref:a,className:`thumb`,"aria-hidden":`true`}),e.map(e=>(0,C.jsx)(`button`,{type:`button`,"aria-pressed":e.value===t,onClick:()=>n(e.value),children:e.label},e.value))]})}function $p(e){let[t,n]=(0,v.useState)(()=>Date.now());return(0,v.useEffect)(()=>{let t,r=()=>{let i=e-Date.now()%e+20;t=window.setTimeout(()=>{n(Date.now()),r()},i)};r();let i=()=>{document.visibilityState===`visible`&&n(Date.now())};return document.addEventListener(`visibilitychange`,i),()=>{window.clearTimeout(t),document.removeEventListener(`visibilitychange`,i)}},[e]),t}var em=[];function tm(e,t){let[n,r]=(0,v.useState)({key:null,samples:[]}),i=$p(6e5),a=e?`${e}|${t}`:null;ud(a,()=>({type:`history/stream`,entity_ids:[e],start_time:new Date(Date.now()-t*36e5).toISOString(),minimal_response:!0,no_attributes:!0,significant_changes_only:!1}),t=>{let n=(t.states?.[e]??[]).map(e=>({t:(e.lc??e.lu)*1e3,v:Number(e.s)})).filter(e=>Number.isFinite(e.v));r(e=>({key:a,samples:[...e.key===a?e.samples:[],...n].sort((e,t)=>e.t-t.t)}))});let o=n.key===a?n.samples:em;return(0,v.useMemo)(()=>{let e=i-t*36e5,n=o.findIndex(t=>t.t>=e);return n===-1&&(n=o.length),o.slice(Math.max(0,n-1))},[o,i,t])}var nm=[6,24,72,168],rm=U.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: ${W(1)};

  strong {
    font-size: ${W(3.12)};
    font-weight: 400;
  }
`,im=U.div`
  height: ${W(11)};

  svg {
    border-radius: ${W(1.2)};
  }
`,am=U.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${W(.6)};

  div {
    background: ${({theme:e})=>e.bubble.background};
    border-radius: ${W(1)};
    padding: ${W(.6)} ${W(.8)};
    display: flex;
    flex-direction: column;
    gap: ${W(.15)};
  }

  span {
    font-size: ${W(.9)};
    color: ${({theme:e})=>e.text.secondary};
  }

  strong {
    font-size: ${W(1.26)};
    font-weight: 600;
  }
`,om=({open:e,onClose:t,entityId:n,name:r,icon:i,color:a})=>{let o=q(n),s=J(),c=o?Sf(new Date(o.last_changed),s):void 0;return(0,C.jsx)(pp,{open:e,onClose:t,title:r,subtitle:c,icon:i,iconColor:a,width:58,children:(0,C.jsx)(sm,{entityId:n,color:a})})},sm=({entityId:e,color:t})=>{let[n,r]=(0,v.useState)(24),i=q(e),a=id(e),o=J(),s=Y(),c=tm(e,n),l=$p(6e4),u=i?.attributes.unit_of_measurement,d=e=>gf(String(e),u,o,a),f=(0,v.useMemo)(()=>Hp(c),[c]),p=(0,v.useMemo)(()=>{if(c.length<2)return c[0]?.v;let e=l-n*36e5,t=0,r=0;return c.forEach((n,i)=>{let a=Math.max(n.t,e),o=i+1<c.length?c[i+1].t:l;o>a&&(t+=n.v*(o-a),r+=o-a)}),r?t/r:void 0},[c,n,l]),m=e=>{let t=new Date(e);return new Date().toDateString()===t.toDateString()?yf(t,o):`${t.toLocaleDateString(o,{weekday:`short`})} ${yf(t,o)}`};return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(rm,{children:[(0,C.jsx)(`strong`,{children:gf(i?.state,u,o,a)}),(0,C.jsx)(Qp,{label:s(`history`),value:n,onChange:r,options:nm.map(e=>({value:e,label:e<48?`${e} h`:`${e/24} d`}))})]}),(0,C.jsx)(im,{children:(0,C.jsx)(Xp,{samples:c,hours:n,pointsPerHour:n<=24?1:24/n,lineWidth:3,color:t,showPoints:!0,labels:d,tooltip:e=>`${d(e.v)} · ${m(e.t)}`})}),(0,C.jsxs)(am,{children:[(0,C.jsxs)(`div`,{children:[(0,C.jsxs)(`span`,{children:[s(`lowest`),f?` · ${m(f.min.t)}`:``]}),(0,C.jsx)(`strong`,{children:f?d(f.min.v):`–`})]}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(`span`,{children:s(`average`)}),(0,C.jsx)(`strong`,{children:f&&p!==void 0?d(p):`–`})]}),(0,C.jsxs)(`div`,{children:[(0,C.jsxs)(`span`,{children:[s(`highest`),f?` · ${m(f.max.t)}`:``]}),(0,C.jsx)(`strong`,{children:f?d(f.max.v):`–`})]})]})]})},cm=U(Mf).attrs({as:`button`,type:`button`})`
  display: flex;
  flex-direction: column;
  text-align: left;
  ${jf}

  /* The head every card has: its icon in a circle, the name over the value. */
  .head {
    display: flex;
    align-items: center;
    gap: ${W(.8)};
    min-width: 0;
    padding: ${W(.8)} ${W(.8)} 0;
  }

  .icon {
    flex: none;
    width: ${W(2.8)};
    height: ${W(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${W(1.4)};
    /* A reading is neither on nor off: its icon in the plain, unlit style. */
    background: ${({theme:e})=>e.bubble.icon};
    color: ${({theme:e})=>e.text.secondary};
  }

  .text {
    display: flex;
    flex-direction: column;
    gap: ${W(.3)};
    min-width: 0;
  }

  .name {
    font-size: ${W(1.05)};
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .value {
    font-size: ${W(.95)};
    color: ${({theme:e})=>e.text.secondary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .graph {
    flex: 1;
    min-height: ${W(1.5)};
    pointer-events: none;
  }
`,lm=(0,v.memo)(({tile:e})=>{let t=q(e.entity||void 0),n=id(e.entity||void 0),r=J(),i=B(),[a,o]=(0,v.useState)(!1),s=typeof e.options.hours==`number`?e.options.hours:24,c=typeof e.options.color==`string`?e.options.color:i.colors.temperature,l=tm(e.entity||void 0,s),u=e.name||t?.attributes.friendly_name||e.entity,d=t?.attributes.device_class,f=e.icon||t?.attributes.icon||(d===`temperature`?`mdi:thermometer`:d===`humidity`?`mdi:water-percent`:`mdi:chart-line`);return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(cm,{onClick:()=>o(!0),disabled:!e.entity,children:[(0,C.jsxs)(`span`,{className:`head`,children:[(0,C.jsx)(`span`,{className:`icon`,children:(0,C.jsx)(Z,{icon:f})}),(0,C.jsxs)(`span`,{className:`text`,children:[(0,C.jsx)(`span`,{className:`name`,children:u}),(0,C.jsx)(`span`,{className:`value`,children:gf(t?.state,t?.attributes.unit_of_measurement,r,n)})]})]}),(0,C.jsx)(`span`,{className:`graph`,children:(0,C.jsx)(Xp,{samples:l,hours:s,color:c})})]}),e.entity&&(0,C.jsx)(om,{open:a,onClose:()=>o(!1),entityId:e.entity,name:u,icon:f,color:c})]})});function um(e){return L(t=>{let n=e?t.entitiesRegistryDisplay[e]?.device_id:void 0;if(n)return Object.values(t.entitiesRegistryDisplay).find(e=>e.device_id===n&&e.entity_id.startsWith(`select.`))?.entity_id})}function dm(e,t){if(!e)return null;let n=Math.round((Date.parse(e)-t)/1e3);return Number.isFinite(n)&&n>0?n:null}function fm(e){let t=e=>String(e).padStart(2,`0`),n=Math.floor(e/60);return n<60?`${n}:${t(e%60)}`:`${Math.floor(n/60)}h ${t(n%60)}m`}function pm(e,t,n){if(!e.length)return;let r=t===void 0?-1:e.indexOf(t);return r<0?n>0?e[0]:e[e.length-1]:e[(r+n+e.length)%e.length]}function mm(e,t,n){let r=[];return e.bl_presence===!0&&r.push(`presence`),e.bl_presence===!1&&r.push(`nobody`),e.bl_night===!0&&r.push(`night`),e.bl_simulating===!0&&r.push(`simulating`),t&&!n&&e.bl_held_by_hand!==void 0&&r.push(e.bl_held_by_hand?`by_hand`:`automatic`),r}var hm={presence:{icon:`mdi:motion-sensor`,label:`bl_presence`},nobody:{icon:`mdi:motion-sensor-off`,label:`bl_nobody`},night:{icon:`mdi:weather-night`,label:`bl_night`},simulating:{icon:`mdi:home-clock`,label:`bl_simulating`},by_hand:{icon:`mdi:hand-back-right`,label:`bl_by_hand`},automatic:{icon:`mdi:auto-mode`,label:`bl_automatic`}},gm=new Set([`off`,`closed`,`idle`,`unavailable`,`unknown`,``]),_m=U(Mf)`
  display: flex;
  flex-direction: column;
  gap: ${W(.6)};
  padding: ${W(.8)};
  /* Sized by its cells, and asked how tall it came out: one unit to the em,
     so the query below reads in the same units as the rows it adds up. */
  container-type: size;
  font-size: ${W(1)};
  /* The card is the button that switches the room: glass that glows under
     the pointer, and gives when pressed (bounce.ts, by data-press). */
  cursor: pointer;
  ${({theme:e})=>Df(e.bubble.hover)}
  /* A double tap opens the details: the browser must not take it for a
     zoom, which ends as one click -- and moves the cover or switches the room. */
  touch-action: manipulation;

  &:focus-visible {
    outline: 2px solid ${({theme:e})=>e.colors.accent};
  }

  .head {
    display: flex;
    align-items: center;
    gap: ${W(.4)};
    min-width: 0;
  }

  .power {
    flex: 1 1 auto;
    display: flex;
    align-items: center;
    gap: ${W(.8)};
    min-width: 0;
  }

  .icon {
    flex: none;
    width: ${W(2.8)};
    height: ${W(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${W(1.4)};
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
    font-size: ${W(1.05)};
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .state {
    display: flex;
    align-items: center;
    gap: ${W(.4)};
    font-size: ${W(.95)};
    color: ${({theme:e})=>e.text.secondary};
    white-space: nowrap;
  }

  .badge {
    display: inline-flex;
    font-size: ${W(1.05)};
  }

  .countdown {
    display: inline-flex;
    align-items: center;
    gap: ${W(.15)};
    font-variant-numeric: tabular-nums;
  }

  .round {
    flex: none;
    width: ${W(2.8)};
    height: ${W(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${W(1.35)};
    background-color: ${({theme:e})=>e.bubble.icon};
    ${({theme:e})=>Q(e.bubble.hover,e.bubble.pressed)}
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
    gap: ${W(.5)};
  }

  .scenes {
    display: grid;
    grid-template-columns: ${W(2.8)} minmax(0, 1fr) ${W(2.8)};
    gap: ${W(.5)};
  }

  .scenes .round {
    border-radius: ${W(1.4)};
  }

  .scene {
    display: flex;
    align-items: center;
    gap: ${W(.6)};
    min-width: 0;
    height: ${W(2.8)};
    padding: 0 ${W(.9)};
    border-radius: ${W(1.4)};
    font-size: ${W(.95)};
    background-color: ${({theme:e})=>e.bubble.icon};
    ${({theme:e})=>Q(e.bubble.hover,e.bubble.pressed)}
  }

  .scene .label {
    flex: 1;
    min-width: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .scene .lead {
    font-size: ${W(1.2)};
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
`,vm=U.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(${W(14)}, 1fr));
  gap: ${W(.6)};
`,ym=({offAt:e})=>{let t=Y(),n=dm(e,$p(1e3));return n===null?null:(0,C.jsxs)(`span`,{className:`countdown`,"data-tip":t(`bl_switching_off`),children:[(0,C.jsx)(Z,{className:`badge`,icon:`mdi:timer-outline`}),fm(n)]})},bm=({entityId:e,icon:t})=>{let n=q(e),r=X();if(!n)return null;let i=n.attributes.friendly_name??e;return(0,C.jsx)(`button`,{type:`button`,className:`round`,"data-tip":i,"aria-label":i,"aria-pressed":!gm.has(n.state.toLowerCase()),onClick:()=>{let[t,n]=ld(e);r(t,n,void 0,{entity_id:e})},children:(0,C.jsx)(Z,{icon:t||n.attributes.icon||sd(e)})})},xm=({selectId:e,hidden:t,on:n,title:r})=>{let i=Y(),a=B(),o=q(e),s=X(),[c,l]=(0,v.useState)(!1),u=(0,v.useCallback)(()=>l(!1),[]);if(!o)return null;let d=(o.attributes.options??[]).filter(e=>!t.includes(e)),f=o.attributes.bl_option_icons??{},p=o.state,m=t=>{t&&t!==p&&s(`select`,`select_option`,{option:t},{entity_id:e})},h=n&&d.length>1;return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(pp,{open:c,onClose:u,title:r,subtitle:i(`bl_scenes`),icon:`mdi:palette-outline`,width:46,children:(0,C.jsx)(vm,{children:d.map(e=>(0,C.jsx)(bp,{name:e,icon:f[e]??`mdi:palette`,iconColor:e===p?a.colors.accent:void 0,trailing:e===p?(0,C.jsx)(Z,{icon:`mdi:check`,color:a.colors.accent}):void 0,onClick:()=>{m(e),u()}},e))})}),(0,C.jsxs)(`div`,{className:`scenes`,children:[(0,C.jsx)(`button`,{type:`button`,className:`round`,"aria-label":i(`bl_previous_scene`),disabled:!h,onClick:()=>m(pm(d,p,-1)),children:(0,C.jsx)(Z,{icon:`mdi:chevron-left`})}),(0,C.jsxs)(`button`,{type:`button`,className:`scene`,onClick:()=>l(!0),children:[(0,C.jsx)(Z,{className:`lead`,icon:f[p]??`mdi:palette`}),(0,C.jsx)(`span`,{className:`label`,children:p}),(0,C.jsx)(Z,{icon:`mdi:chevron-down`})]}),(0,C.jsx)(`button`,{type:`button`,className:`round`,"aria-label":i(`bl_next_scene`),disabled:!h,onClick:()=>m(pm(d,p,1)),children:(0,C.jsx)(Z,{icon:`mdi:chevron-right`})})]})]})},Sm=(0,v.memo)(({tile:e})=>{let t=Y(),n=B(),r=q(e.entity||void 0),i=um(e.entity||void 0),a=X(),o=r?.attributes??{},s=r?.state===`on`,[c,l]=(0,v.useState)(!1),u=Pf(()=>void a(`light`,`toggle`,void 0,{entity_id:e.entity}),()=>l(!0)),d=Array.isArray(e.options.hidden_scenes)?e.options.hidden_scenes:[],f=typeof e.options.button_entity==`string`?e.options.button_entity:``,p=typeof e.options.button_icon==`string`?e.options.button_icon:``,m=e.name||o.friendly_name||e.entity,h=e.icon||o.icon||`mdi:lightbulb-group`,g=If(o)??n.colors.warm,_=Lf(s,o.brightness),y=mm(o,s,!!o.bl_off_at);return r?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Pp,{open:c,onClose:()=>l(!1),entityId:e.entity,name:m,icon:h,presets:e.options.hide_presets!==!0}),(0,C.jsxs)(_m,{$glow:g,"data-on":s,"data-press":!0,style:{"--on-color":g},role:`button`,tabIndex:0,"aria-pressed":s,"aria-label":m,onClick:e=>{Yd(e,`button, [role="slider"]`)||u()},onKeyDown:e=>{e.target!==e.currentTarget||e.key!==`Enter`&&e.key!==` `||(e.preventDefault(),u())},children:[(0,C.jsxs)(`div`,{className:`head`,children:[(0,C.jsxs)(`span`,{className:`power`,children:[(0,C.jsx)(`span`,{className:`icon`,children:(0,C.jsx)(Z,{icon:h})}),(0,C.jsxs)(`span`,{className:`text`,children:[(0,C.jsx)(`div`,{className:`name`,children:m}),(0,C.jsxs)(`div`,{className:`state`,children:[(0,C.jsx)(`span`,{children:s?`${_} %`:Tf(r?.state)?t(Tf(r?.state)):t(`off`)}),y.map(e=>(0,C.jsx)(`span`,{className:`badge`,"data-tip":t(hm[e].label),"aria-label":t(hm[e].label),children:(0,C.jsx)(Z,{icon:hm[e].icon})},e)),o.bl_off_at&&(0,C.jsx)(ym,{offAt:o.bl_off_at})]})]})]}),s&&o.bl_adaptive===!1&&(0,C.jsx)(`button`,{type:`button`,className:`round adaptive`,"data-tip":t(`bl_back_to_adaptive`),"aria-label":t(`bl_back_to_adaptive`),onClick:()=>void a(`better_lighting`,`set_adaptive`,{entity_id:e.entity}),children:(0,C.jsx)(Z,{icon:`mdi:white-balance-sunny`})}),f&&(0,C.jsx)(bm,{entityId:f,icon:p})]}),(0,C.jsxs)(`div`,{className:`controls`,children:[(0,C.jsx)(wp,{percent:_,color:g,label:t(`brightness`),reported:r.last_updated,onChange:t=>void a(`light`,`turn_on`,{brightness_pct:t},{entity_id:e.entity})}),i&&(0,C.jsx)(xm,{selectId:i,hidden:d,on:s,title:m})]})]})]}):(0,C.jsxs)(_m,{$glow:g,children:[(0,C.jsx)(`div`,{className:`name`,children:m||t(`tile_better_lighting`)}),(0,C.jsx)(`div`,{className:`state`,children:t(`not_found`)})]})}),Cm={open:`cover_open`,closed:`cover_closed`,opening:`cover_opening`,closing:`cover_closing`},wm=1,Tm=2,Em=4,Dm=8,Om=128;function km(e){let t=e??0;return{open:(t&wm)!==0,close:(t&Tm)!==0,position:(t&Em)!==0,stop:(t&Dm)!==0,tilt:(t&Om)!==0}}function Am(e,t){let n=e===`opening`||e===`closing`,r=typeof t==`number`?Math.min(100,Math.max(0,Math.round(t))):void 0;return{position:r,moving:n,canOpen:n||!(r===void 0?e===`open`:r>=100),canClose:n||!(r===void 0?e===`closed`:r<=0),open:r===void 0?e===`open`||n:r>0}}var jm=[`open`,`closed`,`never`];function Mm(e,t,n){return!n||t===`never`?!1:t===`closed`?!e.open&&!e.moving:e.open}function Nm(e){if(!Array.isArray(e))return[];let t=[];for(let n of e){let e=Math.round(Number(n));if(!(n===``||n===null||!Number.isFinite(e)||e<0||e>100||t.includes(e))&&(t.push(e),t.length===4))break}return t}var Pm=U.div`
  display: grid;
  grid-template-columns: repeat(${({$count:e})=>e}, minmax(0, 1fr));
  gap: ${({$large:e})=>W(e?.6:.5)};

  /* The tile's own button pill (see CoverTileView), or the details' larger one. */
  button {
    display: flex;
    align-items: center;
    justify-content: center;
    height: ${({$large:e})=>W(e?3.4:2.8)};
    border-radius: ${({$large:e})=>W(e?1.7:1.4)};
    font-size: ${({$large:e})=>W(e?1:.95)};
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    color: ${({theme:e})=>e.text.primary};
    background-color: ${({theme:e,$large:t})=>t?e.bubble.background:e.bubble.icon};
    ${({theme:e})=>Q(e.bubble.hover,e.bubble.pressed)}
  }

  /* Where it stands already: that one lit, as a chosen range is. */
  button[aria-pressed='true'] {
    font-weight: 700;
    background-color: ${({theme:e})=>e.bubble.header};
  }

  button:disabled {
    opacity: 0.35;
  }
`,Fm=(0,v.memo)(({entityId:e,presets:t,large:n=!1,className:r})=>{let i=Y(),a=q(e),o=X();if(!t.length)return null;let s=km(a?.attributes.supported_features),c=Number(a?.attributes.current_position);return(0,C.jsx)(Pm,{$count:t.length,$large:n,className:r,role:`group`,"aria-label":i(`cover_presets`),children:t.map(t=>(0,C.jsxs)(`button`,{type:`button`,"aria-pressed":c===t,disabled:!a||!s.position,onClick:()=>void o(`cover`,`set_cover_position`,{position:t},{entity_id:e}),children:[t,` %`]},t))})}),Im=(e,t)=>$u`
  0% { transform: translateY(${e}px); }
  85%, 100% { transform: translateY(${t}px); }
`,Lm=Im(0,-12),Rm=Im(-12,0),zm=U.svg`
  width: 1em;
  height: 1em;

  .slats {
    animation: ${({$direction:e})=>e===`up`?Lm:Rm} 1.4s ease-in-out infinite;
  }
`,Bm=({direction:e})=>(0,C.jsxs)(zm,{$direction:e,viewBox:`0 0 24 24`,fill:`currentColor`,"aria-hidden":`true`,children:[(0,C.jsx)(`rect`,{x:3,y:3,width:18,height:3,rx:.6}),(0,C.jsx)(`clipPath`,{id:`shade-${e}`,children:(0,C.jsx)(`rect`,{x:4,y:6,width:16,height:15})}),(0,C.jsx)(`g`,{clipPath:`url(#shade-${e})`,children:(0,C.jsx)(`g`,{className:`slats`,children:[0,1,2,3,4].map(e=>(0,C.jsx)(`rect`,{x:5,y:7+e*3,width:14,height:2,rx:.4},e))})})]}),Vm=U(Mf)`
  padding: ${W(.8)};
  /* Asked how tall it came out, in units (one to the em): see the end. */
  container-type: size;
  font-size: ${W(1)};
  /* The tile is the button, as a light's is: glass that glows under the
     pointer and gives when pressed (bounce.ts, by data-press). */
  cursor: pointer;
  ${({theme:e})=>Df(e.bubble.hover)}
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
    gap: ${W(.6)};
    height: 100%;
  }

  .head {
    display: flex;
    align-items: center;
    gap: ${W(.8)};
    min-width: 0;
    text-align: left;
  }

  .icon {
    flex: none;
    width: ${W(2.8)};
    height: ${W(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${W(1.4)};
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
    width: ${W(2.8)};
    height: ${W(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${W(1.35)};
    background-color: color-mix(in srgb, ${({theme:e})=>e.colors.warm} 16%, transparent);
    color: ${({theme:e})=>e.colors.warm};
    ${({theme:e})=>Q(e.bubble.hover,e.bubble.pressed)}
  }

  .text {
    display: flex;
    flex-direction: column;
    gap: ${W(.3)};
    min-width: 0;
  }

  .name {
    font-size: ${W(1.05)};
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
    gap: ${W(.4)};
    font-size: ${W(.95)};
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
    font-size: ${W(1.05)};
  }

  .controls {
    margin-top: auto;
    display: flex;
    flex-direction: column;
    gap: ${W(.5)};
  }

  .buttons {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: ${W(.5)};
  }

  .buttons button {
    height: ${W(2.8)};
    border-radius: ${W(1.4)};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${W(1.35)};
    background-color: ${({theme:e})=>e.bubble.icon};
    ${({theme:e})=>Q(e.bubble.hover,e.bubble.pressed)}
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
      gap: ${W(.5)};
    }

    .icon {
      width: ${W(2.2)};
      height: ${W(2.2)};
      font-size: ${W(1.15)};
    }

    .state {
      gap: ${W(.25)};
    }

    .round {
      width: ${W(2.2)};
      height: ${W(2.2)};
      font-size: ${W(1.1)};
    }

    .state .sign {
      font-size: ${W(.95)};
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
      gap: ${W(.3)};
    }

    .buttons button {
      height: ${W(2.1)};
    }
  }
`,Hm=(0,v.memo)(({tile:e,signs:t,action:n,onDetails:r})=>{let i=Y(),a=B(),o=q(e.entity||void 0),s=X(),c=o?.attributes??{},l=km(c.supported_features),u=Am(o?.state,c.current_position),d=e.name||c.friendly_name||e.entity,f=e.icon||c.icon||sd(e.entity||`cover.x`),p=o?Cm[o.state]:void 0,m=o?Tf(o.state)?i(Tf(o.state)):[p?i(p):o.state,u.position===void 0?``:`${u.position} %`].filter(Boolean).join(` · `):i(`not_found`),h=t=>void s(`cover`,t,void 0,{entity_id:e.entity}),g=Pf(()=>h(`toggle`),r),_=Mm(u,e.options.active_when,!!o),v=e.options.stop_only_moving===!0,y=o?.state===`opening`?`up`:o?.state===`closing`?`down`:null,b={"--on-color":a.colors.cover},x=(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`span`,{className:`icon`,children:y?(0,C.jsx)(Bm,{direction:y}):(0,C.jsx)(Z,{icon:f})}),(0,C.jsxs)(`span`,{className:`text`,children:[(0,C.jsx)(`span`,{className:`name`,children:d}),(0,C.jsxs)(`span`,{className:`state`,children:[(0,C.jsx)(`span`,{className:`full`,children:m}),(0,C.jsx)(`span`,{className:`short`,children:u.position===void 0?m:`${u.position} %`}),t]})]})]});return(0,C.jsx)(Vm,{$color:a.colors.cover,"data-on":_,"data-press":!0,style:b,role:`button`,tabIndex:0,"aria-label":d,onClick:e=>{o&&!Yd(e,`button`)&&g()},onKeyDown:e=>{!o||e.target!==e.currentTarget||e.key!==`Enter`&&e.key!==` `||(e.preventDefault(),g())},children:(0,C.jsxs)(`div`,{className:`body`,children:[(0,C.jsxs)(`div`,{className:`head`,children:[x,n]}),(0,C.jsxs)(`div`,{className:`controls`,children:[(0,C.jsx)(Fm,{className:`presets`,entityId:e.entity,presets:Nm(e.options.positions)}),(0,C.jsxs)(`div`,{className:`buttons`,children:[(0,C.jsx)(`button`,{type:`button`,"aria-label":i(`cover_up`),disabled:!o||!l.open||!u.canOpen,onClick:()=>h(`open_cover`),children:(0,C.jsx)(Z,{icon:`mdi:arrow-up`})}),(0,C.jsx)(`button`,{type:`button`,"aria-label":i(`cover_stop`),disabled:!o||!l.stop||v&&!u.moving,onClick:()=>h(`stop_cover`),children:(0,C.jsx)(Z,{icon:`mdi:stop`})}),(0,C.jsx)(`button`,{type:`button`,"aria-label":i(`cover_down`),disabled:!o||!l.close||!u.canClose,onClick:()=>h(`close_cover`),children:(0,C.jsx)(Z,{icon:`mdi:arrow-down`})})]})]})]})})}),Um=U.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${W(.6)};
  width: 100%;

  button {
    height: ${W(3.4)};
    border-radius: ${W(1.7)};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${W(1.45)};
    background-color: ${({theme:e})=>e.bubble.background};
    ${({theme:e})=>Q(e.bubble.hover,e.bubble.pressed)}
  }

  button:disabled {
    opacity: 0.35;
  }
`,Wm=(0,v.memo)(({entityId:e,stopOnlyMoving:t=!1})=>{let n=Y(),r=q(e),i=X(),a=r?.attributes??{},o=km(a.supported_features),s=Am(r?.state,a.current_position),c=t=>void i(`cover`,t,void 0,{entity_id:e});return(0,C.jsxs)(Um,{children:[(0,C.jsx)(`button`,{type:`button`,"aria-label":n(`cover_up`),disabled:!r||!o.open||!s.canOpen,onClick:()=>c(`open_cover`),children:(0,C.jsx)(Z,{icon:`mdi:arrow-up`})}),(0,C.jsx)(`button`,{type:`button`,"aria-label":n(`cover_stop`),disabled:!r||!o.stop||t&&!s.moving,onClick:()=>c(`stop_cover`),children:(0,C.jsx)(Z,{icon:`mdi:stop`})}),(0,C.jsx)(`button`,{type:`button`,"aria-label":n(`cover_down`),disabled:!r||!o.close||!s.canClose,onClick:()=>c(`close_cover`),children:(0,C.jsx)(Z,{icon:`mdi:arrow-down`})})]})}),Gm=U.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${W(1.4)};

  .columns {
    display: flex;
    gap: ${W(1.6)};
  }

  .column {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${W(.5)};
    font-size: ${W(.9)};
    color: ${({theme:e})=>e.text.secondary};
  }
`,Km=({entityId:e,stopOnlyMoving:t})=>{let n=Y(),r=B(),i=q(e),a=X();if(!i)return(0,C.jsx)(`p`,{children:n(`not_found`)});let o=i.attributes,s=km(o.supported_features),c=Am(i.state,o.current_position),l=Number(o.current_tilt_position),u=(t,n)=>void a(`cover`,t,n,{entity_id:e});return(0,C.jsxs)(Gm,{children:[(s.position||s.tilt)&&(0,C.jsxs)(`div`,{className:`columns`,children:[s.position&&(0,C.jsxs)(`div`,{className:`column`,children:[(0,C.jsx)(Op,{label:n(`cover_position`),reported:i.last_updated,percent:c.position??0,color:r.colors.cover,min:0,onChange:e=>u(`set_cover_position`,{position:e})}),n(`cover_position`)]}),s.tilt&&(0,C.jsxs)(`div`,{className:`column`,children:[(0,C.jsx)(Op,{label:n(`cover_tilt`),reported:i.last_updated,percent:Number.isFinite(l)?l:0,color:r.colors.cover,min:0,onChange:e=>u(`set_cover_tilt_position`,{tilt_position:e})}),n(`cover_tilt`)]})]}),(0,C.jsx)(Wm,{entityId:e,stopOnlyMoving:t})]})},qm=(0,v.memo)(({open:e,onClose:t,entityId:n,name:r,icon:i,stopOnlyMoving:a=!1})=>{let o=Y(),s=B(),c=q(n),l=Number(c?.attributes.current_position),u=c?Number.isFinite(l)?`${l} %`:void 0:o(`not_found`);return(0,C.jsx)(pp,{open:e,onClose:t,title:r,subtitle:u,icon:i,iconColor:s.colors.cover,width:34,children:(0,C.jsx)(Km,{entityId:n,stopOnlyMoving:a})})}),Jm=(0,v.memo)(({tile:e})=>{let t=q(e.entity||void 0),[n,r]=(0,v.useState)(!1),i=e.name||t?.attributes.friendly_name||e.entity,a=e.icon||t?.attributes.icon||sd(e.entity||`cover.x`);return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Hm,{tile:e,onDetails:t?()=>r(!0):void 0}),t&&(0,C.jsx)(qm,{open:n,onClose:()=>r(!1),entityId:e.entity,name:i,icon:a,stopOnlyMoving:e.options.stop_only_moving===!0})]})}),Ym=U.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(${W(10.5)}, 1fr));
  gap: ${W(.6)};

  grid-auto-flow: dense;

  > div {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    grid-template-rows: auto auto;
    column-gap: ${W(.6)};
    align-items: center;
    padding: ${W(.6)} ${W(.8)};
    border-radius: ${W(1)};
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
    font-size: ${W(1.6)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .label {
    font-size: ${W(.85)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .value {
    font-size: ${W(1.15)};
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`,Xm=U.span`
  display: inline-flex;
  align-items: center;
  gap: ${W(.3)};
  height: ${W(1.8)};
  padding: 0 ${W(.7)} 0 ${W(.5)};
  border-radius: ${W(.9)};
  font-size: ${W(.8)};
  font-weight: 600;
  white-space: nowrap;
  /* A wash of its colour, the way a lit icon sits on one. */
  background: ${({$color:e,theme:t})=>e?`color-mix(in srgb, ${e} 18%, transparent)`:t.bubble.icon};
  color: ${({$color:e,theme:t})=>e??t.text.secondary};

  .chip-icon {
    font-size: ${W(1)};
  }

  /* One that does something: a press brightens it, as a button's does. */
  &:is(button) {
    transition: filter 0.2s ease;
  }

  &:is(button):active {
    filter: brightness(1.3);
  }
`,Zm=(0,v.memo)(({icon:e,label:t,color:n,title:r,onClick:i,action:a})=>(0,C.jsxs)(Xm,{as:i?`button`:`span`,type:i?`button`:void 0,onClick:i,$color:n,"data-tip":r??t,children:[(0,C.jsx)(Z,{className:`chip-icon`,icon:e}),(0,C.jsx)(`span`,{className:`chip-label`,children:t}),a&&(0,C.jsx)(Z,{className:`chip-icon`,icon:a})]})),Qm=`adaptive_cover_pro`,$m={target:`sensor:Cover_Position`,control:`sensor:control_status`,decision:`sensor:decision_trace`,forecast:`sensor:position_forecast`,manualEnd:`sensor:manual_override_end_time`,motion:`sensor:motion_status`,climate:`sensor:climate_status`,startSun:`sensor:Start Sun`,endSun:`sensor:End Sun`,sun:`sensor:sun_position`,lastAction:`sensor:last_cover_action`,manual:`binary_sensor:manual_override`,sunInFront:`binary_sensor:sun_motion`,enabled:`switch:Integration Enabled`,automatic:`switch:Automatic Control`,climateMode:`switch:Climate Mode`,motionControl:`switch:Motion Control`,resetManual:`button:Reset Manual Override`};function eh(e,t){let n=new Map;for(let r of e){if(r.platform!==`adaptive_cover_pro`||r.config_entry_id!==t)continue;let e=`${t}_`;r.unique_id.startsWith(e)&&n.set(`${r.entity_id.split(`.`)[0]}:${r.unique_id.slice(e.length)}`,r.entity_id)}let r={};for(let[e,t]of Object.entries($m)){let i=n.get(t);i&&(r[e]=i)}return r}function th(e,t){for(let[n,r]of Object.entries(t)){if(!n.startsWith(`sensor.`))continue;let t=r.attributes.actual_positions;if(t&&typeof t==`object`&&e in t)return n}}var nh={auto:{icon:`mdi:autorenew`,color:`#4caf50`},manual:{icon:`mdi:hand-back-right`,color:`#ff9800`},weather:{icon:`mdi:shield-sun`,color:`#f44336`},glare_zone:{icon:`mdi:weather-sunny-alert`,color:`#f44336`},climate:{icon:`mdi:thermostat`,color:`#009688`},cloud:{icon:`mdi:weather-cloudy`,color:`#2196f3`},custom_position:{icon:`mdi:bookmark`,color:`#9c27b0`},solar:{icon:`mdi:white-balance-sunny`,color:`#4caf50`},motion:{icon:`mdi:motion-sensor`,color:`#ffeb3b`},off:{icon:`mdi:power`,color:`#9e9e9e`},off_schedule:{icon:`mdi:clock-alert-outline`,color:`#607d8b`}};function rh(e){if(e)return e.startsWith(`custom_position`)?`custom_position`:{manual_override:`manual`,manual:`manual`,weather_override:`weather`,weather:`weather`,motion_timeout:`motion`,motion:`motion`,cloud_suppression:`cloud`,cloud:`cloud`,glare_zone:`glare_zone`,climate:`climate`,solar:`solar`}[e]}function ih(e){if(e.enabled===!1)return`off`;if(e.automatic===!1)return null;let t=rh(e.winner),n=e.manual&&t!==`custom_position`?`manual`:t??`auto`;if(n===`auto`){let t=e.trace.map(e=>e.matched?rh(e.handler):void 0).find(e=>e&&e!==`motion`);t&&(n=t)}return e.inTimeWindow===!1&&n!==`manual`?`off_schedule`:n}function ah(e,t){return e.enabled!==!1&&e.automatic===!0&&!e.manual&&t!==`auto`&&t!==`off_schedule`}var oh={manual_override:`manual`,motion_timeout:`motion`,cloud_suppression:`cloud`};function sh(e,t){return t?e.filter(e=>{let n=e.handler.startsWith(`custom_position`)?`custom_position`:oh[e.handler]??e.handler;return t.includes(n)}):e}var ch={auto:`acp_badge_auto`,manual:`acp_badge_manual`,weather:`acp_badge_weather`,glare_zone:`acp_badge_glare_zone`,climate:`acp_badge_climate`,cloud:`acp_badge_cloud`,custom_position:`acp_badge_custom_position`,solar:`acp_badge_solar`,motion:`acp_badge_motion`,off:`acp_badge_off`,off_schedule:`acp_badge_off_schedule`},lh={active:`acp_status_active`,calibrating:`acp_status_calibrating`,outside_time_window:`acp_status_outside_time_window`,position_delta_too_small:`acp_status_position_delta_too_small`,time_delta_too_small:`acp_status_time_delta_too_small`,manual_override:`acp_status_manual_override`,automatic_control_off:`acp_status_automatic_control_off`,sun_not_visible:`acp_status_sun_not_visible`,weather_override_active:`acp_status_weather_override_active`,motion_timeout:`acp_status_motion_timeout`},uh={not_configured:`acp_motion_not_configured`,motion_detected:`acp_motion_motion_detected`,timeout_pending:`acp_motion_timeout_pending`,no_motion:`acp_motion_no_motion`,holding:`acp_motion_holding`,waiting_for_data:`acp_motion_waiting_for_data`},dh={summer_mode:`acp_climate_summer_mode`,winter_mode:`acp_climate_winter_mode`,intermediate:`acp_climate_intermediate`},fh={weather:`acp_handler_weather`,manual_override:`acp_handler_manual_override`,custom_position:`acp_handler_custom_position`,motion_timeout:`acp_handler_motion_timeout`,cloud_suppression:`acp_handler_cloud_suppression`,climate:`acp_handler_climate`,glare_zone:`acp_handler_glare_zone`,solar:`acp_handler_solar`,default:`acp_handler_default`},ph=e=>fh[e.startsWith(`custom_position`)?`custom_position`:e];function mh(e){let t=q(e.enabled),n=q(e.automatic),r=q(e.manual),i=q(e.decision),a=q(e.manualEnd),o=q(e.sunInFront),s=e=>e===`on`||e!==`off`&&void 0,c=Array.isArray(i?.attributes.trace)?i.attributes.trace:[],l={enabled:s(t?.state),automatic:s(n?.state),manual:r?.state===`on`,winner:i?.state,trace:c,inTimeWindow:i?.attributes.in_time_window},u=ih(l),d=a?Date.parse(a.state):NaN;return{badge:u,auto:ah(l,u),manual:l.manual,manualUntil:l.manual&&Number.isFinite(d)?new Date(d):null,trace:c,winner:i?.state,sunAway:l.enabled!==!1&&l.automatic===!0&&!l.manual&&o?.state===`off`}}var hh=(0,v.memo)(({entities:e})=>{let t=Y(),n=J(),r=X(),i=mh(e),{badge:a}=i,o=i.manualUntil?.toLocaleTimeString(n,{hour:`2-digit`,minute:`2-digit`});return(0,C.jsxs)(C.Fragment,{children:[i.auto&&(0,C.jsx)(Zm,{icon:nh.auto.icon,color:nh.auto.color,label:t(`acp_badge_auto`)}),a&&(0,C.jsx)(Zm,{icon:nh[a].icon,color:nh[a].color,label:a===`manual`&&o?o:t(ch[a]),title:a===`manual`&&e.resetManual?t(`acp_reset_manual`):t(ch[a]),action:a===`manual`&&e.resetManual?`mdi:restore`:void 0,onClick:a===`manual`&&e.resetManual?()=>void r(`button`,`press`,void 0,{entity_id:e.resetManual}):void 0})]})}),gh=(e,t)=>(Math.min(t.end,Math.max(t.start,e))-t.start)/(t.end-t.start)*t.width,_h=(e,t)=>t.height-Math.min(100,Math.max(0,e))/100*t.height;function vh(e,t){let n=[...e].sort((e,t)=>e.t-t.t),r=n.filter(e=>e.t<=t.start).pop(),i=n.filter(e=>e.t>t.start&&e.t<=t.end),a=r??i[0];if(!a)return``;let o=`M${gh(r?t.start:a.t,t).toFixed(1)},${_h(a.v,t).toFixed(1)}`;for(let e of r?i:i.slice(1))o+=` H${gh(e.t,t).toFixed(1)} V${_h(e.v,t).toFixed(1)}`;return`${o} H${gh(t.end,t).toFixed(1)}`}function yh(e,t,n){let r=[...e].sort((e,t)=>e.t-t.t),i=[];return r.forEach((e,a)=>{let o=Math.max(t,e.t),s=Math.min(n,r[a+1]?.t??n);if(s<=o)return;let c=i[i.length-1];c&&c.key===e.key&&c.to===o?c.to=s:i.push({from:o,to:s,key:e.key})}),i}function bh(e,t,n){return Math.min(1,Math.max(0,(e-t)/(n-t)))}function xh(e,t){let n;for(let r of e){if(r.t>t)break;n=r.v}return n}function Sh(e,t){let[n,r]=(0,v.useState)(null),i=n=>{let i=n.currentTarget.getBoundingClientRect(),a=Math.min(1,Math.max(0,(n.clientX-i.left)/i.width));r(e+a*(t-e))};return{t:n,handlers:{onPointerMove:i,onPointerDown:i,onPointerLeave:e=>e.pointerType===`mouse`&&r(null)}}}var Ch=500,wh=100,Th=U.div`
  display: flex;
  flex-direction: column;
  gap: ${W(.35)};
  padding: ${W(.8)};
  border-radius: ${W(1)};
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
    height: ${W(7)};
    overflow: visible;
  }

  .grid {
    stroke: rgba(255, 255, 255, 0.07);
    stroke-width: 1;
  }

  .band {
    position: relative;
    height: ${W(.5)};
    border-radius: ${W(.3)};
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
    font-size: ${W(.8)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .legend {
    display: flex;
    flex-wrap: wrap;
    gap: ${W(1)};
    font-size: ${W(.8)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .legend span {
    display: inline-flex;
    align-items: center;
    gap: ${W(.35)};
  }

  .legend i {
    width: ${W(.9)};
    height: ${W(.25)};
    border-radius: ${W(.15)};
  }
`,Eh=(0,v.memo)(({start:e,end:t,lines:n,bands:r,marker:i})=>{let a=J(),o={start:e,end:t,width:Ch,height:wh},s=e=>new Date(e).toLocaleTimeString(a,{hour:`2-digit`,minute:`2-digit`}),c=Sh(e,t),l=c.t===null?null:bh(c.t,e,t),u=c.t===null?[]:n.flatMap(e=>{let t=xh(e.points,c.t);return t===void 0?[]:[`${e.label} ${Math.round(t)} %`]});return(0,C.jsxs)(Th,{children:[(0,C.jsxs)(`div`,{className:`plot`,...c.handlers,children:[(0,C.jsxs)(`svg`,{viewBox:`0 -4 ${Ch} 108`,preserveAspectRatio:`none`,"aria-hidden":`true`,children:[[0,50,100].map(e=>(0,C.jsx)(`line`,{className:`grid`,x1:0,x2:Ch,y1:wh-e,y2:wh-e,vectorEffect:`non-scaling-stroke`},e)),n.map(e=>(0,C.jsx)(`path`,{d:vh(e.points,o),fill:`none`,stroke:e.color,strokeWidth:2,strokeDasharray:e.dashed?`5 4`:void 0,strokeLinejoin:`round`,vectorEffect:`non-scaling-stroke`},e.label)),l!==null&&(0,C.jsx)(`line`,{x1:l*Ch,x2:l*Ch,y1:0,y2:wh,stroke:`rgba(255, 255, 255, 0.7)`,strokeWidth:1,vectorEffect:`non-scaling-stroke`}),i!==void 0&&(0,C.jsx)(`line`,{x1:bh(i,e,t)*Ch,x2:bh(i,e,t)*Ch,y1:0,y2:wh,stroke:`rgba(255, 255, 255, 0.5)`,strokeWidth:1,vectorEffect:`non-scaling-stroke`})]}),l!==null&&c.t!==null&&u.length>0&&(0,C.jsx)(Wp,{style:{left:`${Math.min(88,Math.max(12,l*100))}%`,top:0},children:[s(c.t),...u].join(` · `)})]}),r&&r.length>0&&(0,C.jsx)(`div`,{className:`band`,children:r.map(n=>(0,C.jsx)(`span`,{"data-tip":n.key,style:{left:`${bh(n.from,e,t)*100}%`,width:`${(bh(n.to,e,t)-bh(n.from,e,t))*100}%`,background:n.color}},`${n.from}-${n.key}`))}),(0,C.jsxs)(`div`,{className:`axis`,children:[(0,C.jsx)(`span`,{children:s(e)}),(0,C.jsx)(`span`,{children:s((e+t)/2)}),(0,C.jsx)(`span`,{children:s(t)})]}),(0,C.jsx)(`div`,{className:`legend`,children:n.map(e=>(0,C.jsxs)(`span`,{children:[(0,C.jsx)(`i`,{style:{background:e.color}}),e.label]},e.label))})]})}),Dh=Math.PI/180;function Oh(e,t,n){let r=e/864e5-10957.5,i=(357.529+.98560028*r)*Dh,a=(280.459+.98564736*r+1.915*Math.sin(i)+.02*Math.sin(2*i))*Dh,o=(23.439-36e-8*r)*Dh,s=Math.atan2(Math.cos(o)*Math.sin(a),Math.cos(a)),c=Math.asin(Math.sin(o)*Math.sin(a)),l=((18.697374558+24.06570982441908*r)*15+n)*Dh-s,u=t*Dh,d=Math.asin(Math.sin(u)*Math.sin(c)+Math.cos(u)*Math.cos(c)*Math.cos(l));return{azimuth:(Math.atan2(Math.sin(l),Math.cos(l)*Math.sin(u)-Math.tan(c)*Math.cos(u))/Dh+180+360)%360,elevation:d/Dh}}function kh(e,t,n,r=10){let i=Math.round(1440/r);return Array.from({length:i+1},(i,a)=>{let o=e+a*r*6e4;return{t:o,...Oh(o,t,n)}})}function Ah(e,t,n){let r=n*(90-Math.min(90,Math.max(0,t)))/90;return{x:r*Math.sin(e*Dh),y:-r*Math.cos(e*Dh)}}function jh(e,t,n){let r=Ah(e,0,n),i=Ah(t,0,n),a=+(((t-e)%360+360)%360>180);return`M0,0 L${r.x.toFixed(2)},${r.y.toFixed(2)} A${n},${n} 0 ${a} 1 ${i.x.toFixed(2)},${i.y.toFixed(2)} Z`}var Mh=100,Nh=-20,Ph=90,Fh=U.div`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: ${W(.6)};

  > div {
    display: flex;
    flex-direction: column;
    gap: ${W(.5)};
    padding: ${W(.8)};
    border-radius: ${W(1)};
    background: ${({theme:e})=>e.bubble.background};
    min-width: 0;
  }

  .compass svg {
    width: ${W(13)};
    height: ${W(13)};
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
    height: ${W(10.5)};
    overflow: visible;
  }

  /* Now, as HTML over the chart: it stays round however the chart is stretched. */
  .dot {
    position: absolute;
    width: ${W(.9)};
    height: ${W(.9)};
    border-radius: 50%;
    transform: translate(-50%, -50%);
    box-shadow: 0 0 0 ${W(.3)} rgba(0, 0, 0, 0.35);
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
    gap: ${W(.6)};
    font-size: ${W(.82)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .caption strong {
    color: ${({theme:e})=>e.text.primary};
    font-weight: 600;
  }

  .axis {
    display: flex;
    justify-content: space-between;
    font-size: ${W(.8)};
    color: ${({theme:e})=>e.text.secondary};
  }
`,Ih=e=>Number.isFinite(Number(e))&&e!==null?Number(e):void 0,Lh=(0,v.memo)(({entities:e})=>{let t=Y(),n=B(),r=J(),i=q(e.sun),a=q(e.startSun),o=q(e.endSun),s=q(e.sunInFront),c=L(e=>e.config?.latitude),l=L(e=>e.config?.longitude),u=$p(6e4),d=new Date(u).setHours(0,0,0,0),f=d+864e5,p=Sh(d,f),m=(0,v.useMemo)(()=>c!==void 0&&l!==void 0?kh(d,c,l):[],[d,c,l]),h=i?.attributes??{},g=Ih(i?.state),_=Ih(h.elevation),y=Ih(h.window_azimuth),b=Ih(h.fov_left)??0,x=Ih(h.fov_right)??0,S=Array.isArray(h.blind_spot_ranges)?h.blind_spot_ranges:[],w=s?.state===`on`,T=e=>{let t=e?Date.parse(e):NaN;return Number.isFinite(t)?new Date(t).toLocaleTimeString(r,{hour:`2-digit`,minute:`2-digit`}):`–`},ee=e=>(e%360+360)%360,E=e=>e===void 0?`–`:`${hf(e,r,0)}°`,te=n.colors.warm,D=m.filter(e=>e.elevation>0).map(e=>Ah(e.azimuth,e.elevation,Mh)).map(e=>`${e.x.toFixed(1)},${e.y.toFixed(1)}`),ne=g!==void 0&&_!==void 0?Ah(g,_,Mh):null,re=y===void 0?null:Ah(y,0,Mh*.78),ie=e=>100-(Math.min(Ph,Math.max(Nh,e))-Nh)/110*100,ae=m.map((e,t)=>`${t?`L`:`M`}${(bh(e.t,d,f)*500).toFixed(1)},${ie(e.elevation).toFixed(1)}`).join(` `),oe=a?Date.parse(a.state):NaN,se=o?Date.parse(o.state):NaN,ce=bh(u,d,f)*500,le=e=>m.length?m[Math.min(m.length-1,Math.max(0,Math.round((e-d)/864e5*(m.length-1))))].elevation:void 0,ue=le(u),de=p.t===null?void 0:le(p.t),fe=p.t===null?null:bh(p.t,d,f);return i?(0,C.jsxs)(Fh,{children:[(0,C.jsxs)(`div`,{className:`compass`,children:[(0,C.jsxs)(`svg`,{viewBox:`-114 -114 228 228`,role:`img`,"aria-label":t(`acp_window`),children:[[Mh,200/3,Mh/3].map(e=>(0,C.jsx)(`circle`,{className:`ring`,r:e},e)),y!==void 0&&(0,C.jsx)(`path`,{d:jh(y-b,y+x,Mh),fill:`color-mix(in srgb, ${n.colors.accent} 16%, transparent)`,stroke:`color-mix(in srgb, ${n.colors.accent} 45%, transparent)`,strokeDasharray:`4 3`,"data-tip":t(`acp_tip_fov`,{from:E(ee(y-b)),to:E(ee(y+x))})}),S.map(([e,r])=>(0,C.jsx)(`path`,{d:jh(e,r,Mh),fill:`color-mix(in srgb, ${n.colors.alert} 16%, transparent)`,"data-tip":t(`acp_tip_blind`,{from:E(e),to:E(r)})},`${e}-${r}`)),D.length>1&&(0,C.jsx)(`polyline`,{points:D.join(` `),fill:`none`,stroke:te,strokeOpacity:.55,strokeWidth:1.5,strokeDasharray:`2 4`}),D.length>1&&(0,C.jsx)(`polyline`,{points:D.join(` `),fill:`none`,stroke:`transparent`,strokeWidth:10,"data-tip":t(`acp_tip_path`)}),re&&(0,C.jsxs)(`g`,{"data-tip":t(`acp_tip_window`,{bearing:E(y)}),children:[(0,C.jsx)(`line`,{x1:0,y1:0,x2:re.x,y2:re.y,stroke:n.colors.cover,strokeWidth:3,strokeLinecap:`round`}),(0,C.jsx)(`line`,{x1:0,y1:0,x2:re.x,y2:re.y,stroke:`transparent`,strokeWidth:12})]}),(0,C.jsx)(`circle`,{r:3,fill:n.colors.cover}),[`N`,`E`,`S`,`W`].map((e,n)=>{let r=Ah(n*90,0,109);return(0,C.jsx)(`text`,{className:`cardinal`,x:r.x,y:r.y,children:t(`compass_${e.toLowerCase()}`)},e)}),ne&&_!==void 0&&_>0&&(0,C.jsxs)(`g`,{"data-tip":`${t(`acp_tip_sun`,{azimuth:E(g),elevation:E(_)})}\n${t(w?`acp_sun_on_window`:`acp_sun_off_window`)}`,children:[w&&(0,C.jsx)(`circle`,{cx:ne.x,cy:ne.y,r:13,fill:te,opacity:.25}),(0,C.jsx)(`circle`,{cx:ne.x,cy:ne.y,r:7,fill:te})]})]}),(0,C.jsxs)(`div`,{className:`caption`,children:[(0,C.jsxs)(`span`,{children:[t(`acp_window`),` `,(0,C.jsx)(`strong`,{children:E(y)})]}),(0,C.jsxs)(`span`,{children:[t(`acp_sun`),` `,(0,C.jsx)(`strong`,{children:E(g)}),` / `,(0,C.jsx)(`strong`,{children:E(_)})]})]})]}),(0,C.jsxs)(`div`,{className:`day`,children:[(0,C.jsxs)(`div`,{className:`caption`,children:[(0,C.jsx)(`span`,{children:t(`acp_sun_today`)}),(0,C.jsxs)(`span`,{children:[t(`acp_sun_window`),` `,(0,C.jsx)(`strong`,{children:T(a?.state)}),` – `,(0,C.jsx)(`strong`,{children:T(o?.state)})]})]}),(0,C.jsxs)(`div`,{className:`plot`,...p.handlers,children:[(0,C.jsxs)(`svg`,{viewBox:`0 0 500 100`,preserveAspectRatio:`none`,"aria-hidden":`true`,children:[Number.isFinite(oe)&&Number.isFinite(se)&&(0,C.jsx)(`rect`,{x:bh(oe,d,f)*500,width:(bh(se,d,f)-bh(oe,d,f))*500,y:0,height:100,fill:`color-mix(in srgb, ${n.colors.accent} 16%, transparent)`}),(0,C.jsx)(`line`,{x1:0,x2:500,y1:ie(0),y2:ie(0),stroke:`rgba(255, 255, 255, 0.18)`,strokeWidth:1,vectorEffect:`non-scaling-stroke`}),(0,C.jsx)(`path`,{d:ae,fill:`none`,stroke:te,strokeWidth:2,vectorEffect:`non-scaling-stroke`}),(0,C.jsx)(`line`,{x1:ce,x2:ce,y1:0,y2:100,stroke:`rgba(255, 255, 255, 0.45)`,strokeWidth:1,vectorEffect:`non-scaling-stroke`}),fe!==null&&(0,C.jsx)(`line`,{x1:fe*500,x2:fe*500,y1:0,y2:100,stroke:`rgba(255, 255, 255, 0.7)`,strokeWidth:1,vectorEffect:`non-scaling-stroke`})]}),ue!==void 0&&(0,C.jsx)(`span`,{className:`dot`,style:{left:`${ce/500*100}%`,top:`${ie(ue)/100*100}%`,background:te}}),fe!==null&&p.t!==null&&de!==void 0&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`span`,{className:`dot`,style:{left:`${fe*100}%`,top:`${ie(de)/100*100}%`,background:`#fff`}}),(0,C.jsxs)(Wp,{style:{left:`${Math.min(88,Math.max(12,fe*100))}%`,top:0},children:[T(new Date(p.t).toISOString()),` · `,E(de)]})]})]}),(0,C.jsxs)(`div`,{className:`axis`,children:[(0,C.jsx)(`span`,{children:`00:00`}),(0,C.jsx)(`span`,{children:`06:00`}),(0,C.jsx)(`span`,{children:`12:00`}),(0,C.jsx)(`span`,{children:`18:00`}),(0,C.jsx)(`span`,{children:`24:00`})]})]})]}):null}),Rh=U.section`
  display: flex;
  flex-direction: column;

  > button {
    display: flex;
    align-items: center;
    gap: ${W(.6)};
    width: 100%;
    padding: ${W(.6)} ${W(.8)};
    border-radius: ${W(1)};
    text-align: left;
    font-size: ${W(1.05)};
    font-weight: 600;
    color: ${({theme:e})=>e.text.secondary};
    ${({theme:e})=>Q(e.bubble.hover,e.bubble.pressed)}
  }

  > button .chevron {
    font-size: ${W(1.3)};
    transition: transform 0.25s ease;
  }

  &[data-open='true'] > button .chevron {
    transform: rotate(90deg);
  }

  > button .extra {
    margin-left: auto;
    font-size: ${W(.85)};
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
    padding-top: ${W(.6)};
  }
`,zh=({title:e,extra:t,children:n})=>{let[r,i]=(0,v.useState)(!1),[a,o]=(0,v.useState)(!1);return(0,C.jsxs)(Rh,{"data-open":r,children:[(0,C.jsxs)(`button`,{type:`button`,"aria-expanded":r,onClick:()=>{i(!r),o(!0)},children:[(0,C.jsx)(Z,{className:`chevron`,icon:`mdi:chevron-right`}),e,t&&(0,C.jsx)(`span`,{className:`extra`,children:t})]}),(0,C.jsx)(`div`,{className:`fold`,children:(0,C.jsx)(`div`,{children:(0,C.jsx)(`div`,{className:`inner`,children:a&&n()})})})]})},Bh=U.div`
  display: flex;
  flex-direction: column;
  max-height: ${W(24)};
  overflow-y: auto;
  padding-right: ${W(.3)};

  .day {
    position: sticky;
    top: 0;
    z-index: 1;
    padding: ${W(.4)} 0 ${W(.3)};
    font-size: ${W(.85)};
    font-weight: 600;
    color: ${({theme:e})=>e.text.secondary};
    background: rgba(24, 24, 28, 0.96);
  }

  .row {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    gap: ${W(.7)};
    align-items: baseline;
    padding: ${W(.45)} ${W(.2)};
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  }

  .dot {
    width: ${W(.6)};
    height: ${W(.6)};
    border-radius: 50%;
    transform: translateY(-1px);
  }

  .what {
    font-size: ${W(.92)};
    font-weight: 600;
    overflow-wrap: anywhere;
  }

  .who {
    font-size: ${W(.82)};
    font-weight: 400;
    color: ${({theme:e})=>e.text.secondary};
  }

  .when {
    font-size: ${W(.82)};
    color: ${({theme:e})=>e.text.secondary};
    font-variant-numeric: tabular-nums;
  }

  .empty {
    padding: ${W(.6)} 0;
    font-size: ${W(.9)};
    color: ${({theme:e})=>e.text.secondary};
  }
`,Vh=U.div`
  display: flex;
  flex-direction: column;
  gap: ${W(.6)};

  .meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: ${W(1)};
    font-size: ${W(.82)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .copy {
    margin-left: auto;
    font-size: ${W(.85)};
    font-weight: 600;
    color: ${({theme:e})=>e.colors.accent};
  }

  input {
    padding: ${W(.55)} ${W(.8)};
    border-radius: ${W(1)};
    border: 1px solid rgba(255, 255, 255, 0.08);
    background: ${({theme:e})=>e.bubble.background};
    color: inherit;
    font: inherit;
    font-size: ${W(.9)};
  }

  .event {
    display: grid;
    grid-template-columns: ${W(3.6)} minmax(0, 0.9fr) minmax(0, 1.4fr);
    gap: ${W(.8)};
    padding: ${W(.5)} ${W(.6)};
    border-left: 3px solid var(--event-color);
    border-radius: ${W(.3)};
    background: ${({theme:e})=>e.bubble.background};
    font-size: ${W(.82)};
  }

  .event .name {
    font-weight: 600;
    overflow-wrap: anywhere;
  }

  .event .details {
    font-family: ui-monospace, 'SFMono-Regular', Menlo, monospace;
    font-size: ${W(.75)};
    color: ${({theme:e})=>e.text.secondary};
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }
`,Hh=({entityIds:e,decisionId:t,controlId:n,coverId:r})=>{let i=Y(),a=B(),o=J(),s=rd(),[c,l]=(0,v.useState)(null),u=e.join(` `),d=L(t=>e.map(e=>t.entities[e]?.attributes.friendly_name??e).join(`
`));if((0,v.useEffect)(()=>{if(!s)return;let e=!0,t=Date.now();return s.sendMessagePromise({type:`logbook/get_events`,start_time:new Date(t-864e5).toISOString(),end_time:new Date(t).toISOString(),entity_ids:u.split(` `)}).then(t=>e&&l([...t].sort((e,t)=>t.when-e.when))).catch(()=>e&&l([])),()=>{e=!1}},[s,u]),!c)return(0,C.jsx)(Bh,{children:(0,C.jsx)(`div`,{className:`empty`,children:i(`loading_short`)})});if(!c.length)return(0,C.jsx)(Bh,{children:(0,C.jsx)(`div`,{className:`empty`,children:i(`acp_no_activity`)})});let f=e=>e.entity_id===r?a.colors.cover:e.entity_id===t?nh[rh(e.state)??`auto`].color:a.text.muted,p=t=>{let n=t?e.indexOf(t):-1;return n>=0?d.split(`
`)[n]:t??``},m=e=>{if(e.message)return e.message;let a=e.state??``;if(e.entity_id===r&&Cm[a])return i(Cm[a]);let o=e.entity_id===t?ph(a):void 0;return o?i(o):e.entity_id===n&&lh[a]?i(lh[a]):a===`on`?i(`on`):a===`off`?i(`off`):a},h=e=>new Date(e*1e3).toLocaleDateString(o,{weekday:`long`,day:`numeric`,month:`long`});return(0,C.jsx)(Bh,{children:c.map((e,t)=>{let n=h(e.when),r=t===0||h(c[t-1].when)!==n;return(0,C.jsxs)(`div`,{children:[r&&(0,C.jsx)(`div`,{className:`day`,children:n}),(0,C.jsxs)(`div`,{className:`row`,children:[(0,C.jsx)(`span`,{className:`dot`,style:{background:f(e)}}),(0,C.jsxs)(`span`,{className:`what`,children:[m(e),` `,(0,C.jsx)(`span`,{className:`who`,children:e.name??p(e.entity_id)})]}),(0,C.jsx)(`span`,{className:`when`,children:new Date(e.when*1e3).toLocaleTimeString(o,{hour:`2-digit`,minute:`2-digit`})})]})]},`${e.when}-${e.entity_id}-${t}`)})})},Uh=e=>/fail|error|gave_up/.test(e)?`#f44336`:/skip/.test(e)?`#ff9800`:/sent|command/.test(e)?`#4caf50`:`rgba(255,255,255,0.25)`,Wh=({targetId:e})=>{let t=Y(),n=J(),r=X(),[i,a]=(0,v.useState)(null),[o,s]=(0,v.useState)(``),[c,l]=(0,v.useState)(!1);(0,v.useEffect)(()=>{let t=!0;return r(`adaptive_cover_pro`,`get_diagnostics`,{},{entity_id:e},!0).then(e=>{if(!t)return;let n=e?.response?.entries??{},r=Object.values(n)[0];a({raw:e?.response,value:r?.diagnostics??{}})}).catch(()=>t&&a({raw:null,value:{}})),()=>{t=!1}},[r,e]);let u=(0,v.useMemo)(()=>[...i?.value.event_timeline??[]].reverse(),[i]);if(!i)return(0,C.jsx)(Vh,{children:(0,C.jsx)(`div`,{className:`meta`,children:t(`loading_short`)})});let d=o.trim().toLowerCase(),f=d?u.filter(e=>JSON.stringify(e).toLowerCase().includes(d)):u,p=e=>{let t=typeof e==`number`?e*(e<0xe8d4a51000?1e3:1):Date.parse(String(e));return Number.isFinite(t)?new Date(t).toLocaleTimeString(n,{hour:`2-digit`,minute:`2-digit`}):``},m=async()=>{let e=JSON.stringify(i.raw,null,2);try{await navigator.clipboard.writeText(e)}catch{let t=document.createElement(`textarea`);t.value=e,document.body.append(t),t.select(),document.execCommand(`copy`),t.remove()}l(!0),window.setTimeout(()=>l(!1),2e3)},h=i.value.data_window;return(0,C.jsxs)(Vh,{children:[(0,C.jsxs)(`div`,{className:`meta`,children:[(0,C.jsx)(`span`,{children:t(`acp_events_count`,{shown:f.length,all:u.length})}),i.value.debug_config?.debug_event_buffer_size!==void 0&&(0,C.jsx)(`span`,{children:t(`acp_buffer_size`,{size:i.value.debug_config.debug_event_buffer_size})}),h?.start&&(0,C.jsxs)(`span`,{children:[p(h.start),` – `,p(h.end)]}),(0,C.jsx)(`button`,{type:`button`,className:`copy`,onClick:()=>void m(),children:t(c?`acp_copied`:`acp_copy_diagnostics`)})]}),(0,C.jsx)(`input`,{type:`search`,value:o,placeholder:t(`acp_filter_events`),onChange:e=>s(e.target.value)}),(0,C.jsx)(Bh,{children:f.map((e,t)=>{let{ts:n,event:r=``,...i}=e;return(0,C.jsxs)(`div`,{className:`event`,style:{"--event-color":Uh(r)},children:[(0,C.jsx)(`span`,{children:p(n)}),(0,C.jsx)(`span`,{className:`name`,children:r}),(0,C.jsx)(`span`,{className:`details`,children:Object.entries(i).map(([e,t])=>`${e}=${typeof t==`object`?JSON.stringify(t):String(t)}`).join(`
`)})]},`${String(n)}-${t}`)})})]})},Gh=(0,v.memo)(({coverId:e,entities:t})=>{let n=Y(),r=[e,t.decision,t.lastAction,t.manual,t.sunInFront,t.control].filter(e=>!!e);return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(zh,{title:n(`acp_activity`),children:()=>(0,C.jsx)(Hh,{entityIds:r,decisionId:t.decision,controlId:t.control,coverId:e})}),t.target&&(0,C.jsx)(zh,{title:n(`acp_event_buffer`),children:()=>(0,C.jsx)(Wh,{targetId:t.target})})]})}),Kh=3e5;function qh(e,t,n,r){let i=rd(),[a,o]=(0,v.useState)(null),s=`${e}|${t}|${n}|${r}`;return(0,v.useEffect)(()=>{if(!i)return;let a=!0,c=()=>{let c=Date.now(),l=c-r*36e5,u=[e,t,n].filter(e=>!!e);i.sendMessagePromise({type:`history/history_during_period`,entity_ids:u,start_time:new Date(l).toISOString(),end_time:new Date(c).toISOString(),minimal_response:!1,no_attributes:!1,significant_changes_only:!1}).then(r=>{if(!a)return;let i=e=>(e.lc??e.lu)*1e3,u={},d=(r[e]??[]).flatMap(e=>{u=e.a??u;let t=Number(u.current_position);return Number.isFinite(t)?[{t:i(e),v:t}]:[]}),f=(t?r[t]??[]:[]).flatMap(e=>{let t=Number(e.s);return e.s!==``&&Number.isFinite(t)?[{t:i(e),v:t}]:[]}),p=(n?r[n]??[]:[]).filter(e=>e.s!==`unknown`&&e.s!==`unavailable`).map(e=>({t:i(e),key:e.s}));o({key:s,value:{actual:d,target:f,winners:p},start:l,end:c})}).catch(()=>void 0)};c();let l=window.setInterval(c,Kh);return()=>{a=!1,window.clearInterval(l)}},[i,e,t,n,r,s]),a?.key===s?a:null}var Jh=U(Ym)`
  grid-template-columns: repeat(auto-fit, minmax(${W(14)}, 1fr));
`,Yh=U.div`
  display: flex;
  flex-direction: column;
  gap: ${W(1.4)};

  h3 {
    margin: 0 0 ${W(.5)};
    font-size: ${W(1.05)};
    font-weight: 600;
    color: ${({theme:e})=>e.text.secondary};
  }

  .badges {
    display: flex;
    flex-wrap: wrap;
    gap: ${W(.4)};
  }

  /* Two columns where there is room: what to do on the left, why and when on the right. */
  .columns {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(${W(26)}, 1fr));
    gap: ${W(1.4)};
    align-items: start;
  }

  .column {
    display: flex;
    flex-direction: column;
    gap: ${W(1.4)};
    min-width: 0;
  }

  .cover-buttons {
    display: flex;
    flex-direction: column;
    gap: ${W(.6)};
    margin-bottom: ${W(.6)};
  }

  .switches {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: ${W(.6)};
  }

  .steps {
    display: flex;
    flex-direction: column;
    gap: ${W(.4)};
  }

  /* Each handler with its own sign, not a choice to tick: the one that
     decides lit in its colour and saying so, one that matched but lost
     still clear, the rest faded back without a box of their own. */
  .step {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    gap: ${W(.7)};
    align-items: center;
    padding: ${W(.45)} ${W(.8)} ${W(.45)} ${W(.45)};
    border-radius: ${W(1.4)};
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
    width: ${W(2.3)};
    height: ${W(2.3)};
    border-radius: 50%;
    font-size: ${W(1.15)};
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
    gap: ${W(.05)};
  }

  .step .verdict {
    font-size: ${W(.75)};
    font-weight: 600;
    color: var(--step-color);
  }

  .step .name {
    font-size: ${W(.95)};
    font-weight: 600;
  }

  .step .reason {
    font-size: ${W(.82)};
    color: ${({theme:e})=>e.text.secondary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .step .position {
    font-size: ${W(.95)};
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }

  .step[data-winner='false'] .position {
    font-weight: 400;
    color: ${({theme:e})=>e.text.secondary};
  }
`,Xh={default:`mdi:window-shutter`,group_lock:`mdi:lock-outline`,group_scene:`mdi:palette-outline`},Zh=[{role:`enabled`,label:`acp_enabled`,icon:`mdi:power`},{role:`automatic`,label:`acp_automatic`,icon:`mdi:autorenew`},{role:`climateMode`,label:`acp_climate_mode`,icon:`mdi:thermostat`},{role:`motionControl`,label:`acp_motion_control`,icon:`mdi:motion-sensor`}],Qh=({entityId:e,label:t,icon:n})=>{let r=Y(),i=q(e),a=X();if(!i)return null;let o=i.state===`on`,s=Tf(i.state);return(0,C.jsx)(bp,{name:t,state:r(s||(o?`on`:`off`)),icon:n,active:o,lit:o,onClick:()=>void a(`switch`,`toggle`,void 0,{entity_id:e})})},$h=e=>typeof e==`number`?e<0xe8d4a51000?e*1e3:e:typeof e==`string`?Date.parse(e):NaN,eg=({coverId:e,entities:t,stopOnlyMoving:n,presets:r})=>{let i=Y(),a=B(),o=J(),s=X(),c=mh(t),l=q(e),u=q(t.target),d=q(t.control),f=q(t.sun),p=q(t.sunInFront),m=q(t.motion),h=q(t.climate),g=q(t.lastAction),_=q(t.forecast),v=qh(e,t.target,t.decision,24),y=q(t.decision)?.attributes.enabled_handlers,b=sh(c.trace,Array.isArray(y)?y:void 0),x=e=>{let t=e?Date.parse(e):NaN;return Number.isFinite(t)?new Date(t).toLocaleTimeString(o,{hour:`2-digit`,minute:`2-digit`}):`–`},S=e=>Number.isFinite(Number(e))&&e!==null?`${Math.round(Number(e))} %`:`–`,w=(e,t)=>t&&e[t]?i(e[t]):t??`–`,T=e=>Number.isFinite(Number(e))?`${hf(Number(e),o,0)}°`:`–`,ee=$p(6e4),E=new Date(ee).setHours(0,0,0,0),te=E+864e5,D=(Array.isArray(_?.attributes.forecast)?_.attributes.forecast:[]).map(e=>({t:$h(e.t),v:Number(e.position)})).filter(e=>Number.isFinite(e.t)&&Number.isFinite(e.v)),ne=e=>nh[rh(e)??`auto`].color,re=h?.attributes??{},ie=re.temperature_unit??`°C`;return(0,C.jsxs)(Yh,{children:[(0,C.jsxs)(Ym,{children:[(0,C.jsxs)(`div`,{children:[(0,C.jsx)(Z,{className:`icon`,icon:`mdi:target`}),(0,C.jsx)(`span`,{className:`label`,children:i(`acp_target`)}),(0,C.jsx)(`span`,{className:`value`,children:S(u?.attributes.linear_position??u?.state)})]}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(Z,{className:`icon`,icon:`mdi:window-shutter`}),(0,C.jsx)(`span`,{className:`label`,children:i(`acp_actual`)}),(0,C.jsxs)(`span`,{className:`value`,children:[l&&Cm[l.state]?`${i(Cm[l.state])} · `:``,S(l?.attributes.current_position)]})]}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(Z,{className:`icon`,icon:`mdi:state-machine`}),(0,C.jsx)(`span`,{className:`label`,children:i(`acp_control`)}),(0,C.jsx)(`span`,{className:`value`,children:w(lh,d?.state)})]}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(Z,{className:`icon`,icon:p?.state===`on`?`mdi:white-balance-sunny`:`mdi:weather-sunny-off`}),(0,C.jsx)(`span`,{className:`label`,children:i(`acp_sun`)}),(0,C.jsxs)(`span`,{className:`value`,children:[p?p.state===`on`?i(`acp_sun_on_window`):i(`acp_sun_off_window`):``,f?` · ${T(f.state)} / ${T(f.attributes.elevation)}`:``]})]})]}),(0,C.jsx)(`div`,{className:`badges`,children:(0,C.jsx)(hh,{entities:t})}),(0,C.jsx)(Lh,{entities:t}),(0,C.jsxs)(`div`,{className:`columns`,children:[(0,C.jsxs)(`div`,{className:`column`,children:[(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h3`,{children:i(`acp_switches`)}),(0,C.jsxs)(`div`,{className:`cover-buttons`,children:[(0,C.jsx)(Wm,{entityId:e,stopOnlyMoving:n}),(0,C.jsx)(Fm,{entityId:e,presets:r,large:!0})]}),(0,C.jsxs)(`div`,{className:`switches`,children:[Zh.map(e=>{let n=t[e.role];return n?(0,C.jsx)(Qh,{entityId:n,label:i(e.label),icon:e.icon},e.role):null}),c.manual&&t.resetManual&&(0,C.jsx)(bp,{name:i(`acp_reset_manual`),icon:`mdi:restore`,iconColor:nh.manual.color,onClick:()=>void s(`button`,`press`,void 0,{entity_id:t.resetManual})})]})]}),b.length>0&&(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h3`,{children:i(`acp_decision`)}),(0,C.jsx)(`div`,{className:`steps`,children:b.map(e=>{let t=ph(e.handler),n=e===c.trace.find(e=>e.matched),r=e.held_position??e.position,o=rh(e.handler),s=r==null?``:`${Math.round(r)} %`;return(0,C.jsxs)(`div`,{className:`step`,"data-matched":e.matched,"data-winner":n,style:{"--step-color":o?nh[o].color:a.colors.accent},children:[(0,C.jsx)(`span`,{className:`sign`,children:(0,C.jsx)(Z,{icon:o?nh[o].icon:Xh[e.handler]??`mdi:window-shutter`})}),(0,C.jsxs)(`span`,{children:[(0,C.jsx)(`div`,{className:`name`,children:t?i(t):e.handler}),e.reason&&(0,C.jsx)(`div`,{className:`reason`,children:e.reason})]}),e.matched&&s&&(0,C.jsxs)(`span`,{className:`outcome`,children:[(0,C.jsx)(`span`,{className:`position`,children:n?s:i(`acp_would`,{position:s})}),n&&(0,C.jsx)(`span`,{className:`verdict`,children:i(`acp_decides`)})]})]},e.handler)})})]})]}),(0,C.jsxs)(`div`,{className:`column`,children:[(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h3`,{children:i(`acp_details`)}),(0,C.jsxs)(Jh,{children:[c.manualUntil&&(0,C.jsxs)(`div`,{children:[(0,C.jsx)(Z,{className:`icon`,icon:`mdi:hand-back-right`}),(0,C.jsx)(`span`,{className:`label`,children:i(`acp_manual_until`)}),(0,C.jsx)(`span`,{className:`value`,children:x(c.manualUntil.toISOString())})]}),m&&m.state!==`not_configured`&&(0,C.jsxs)(`div`,{children:[(0,C.jsx)(Z,{className:`icon`,icon:`mdi:motion-sensor`}),(0,C.jsx)(`span`,{className:`label`,children:i(`acp_motion`)}),(0,C.jsx)(`span`,{className:`value`,children:w(uh,m.state)})]}),typeof g?.attributes.timestamp==`string`&&(0,C.jsxs)(`div`,{children:[(0,C.jsx)(Z,{className:`icon`,icon:`mdi:history`}),(0,C.jsx)(`span`,{className:`label`,children:i(`acp_last_action`)}),(0,C.jsxs)(`span`,{className:`value`,children:[x(g.attributes.timestamp),Number.isFinite(Number(g.attributes.position))?` · ${S(g.attributes.position)}`:``]})]}),h&&(0,C.jsxs)(`div`,{children:[(0,C.jsx)(Z,{className:`icon`,icon:`mdi:thermostat`}),(0,C.jsxs)(`span`,{className:`label`,children:[i(`acp_climate`),` · `,w(dh,h.state)]}),(0,C.jsxs)(`span`,{className:`value`,"data-tip":`${i(`acp_indoor`)} / ${i(`acp_outdoor`)}`,children:[[re.indoor_temperature,re.outdoor_temperature].map(e=>e==null?`–`:hf(Number(e),o,1)).join(` / `),` `,ie]})]})]})]}),D.length>0&&(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h3`,{children:i(`acp_forecast`)}),(0,C.jsx)(Eh,{start:E,end:te,marker:ee,lines:[{points:D,color:a.colors.warm,label:i(`acp_history_target`)}]})]}),v&&(v.value.actual.length>0||v.value.target.length>0)&&(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h3`,{children:i(`acp_history`)}),(0,C.jsx)(Eh,{start:v.start,end:v.end,lines:[{points:v.value.target,color:a.colors.warm,label:i(`acp_history_target`),dashed:!0},{points:v.value.actual,color:a.colors.cover,label:i(`acp_history_actual`)}],bands:yh(v.value.winners,v.start,v.end).map(e=>({...e,color:ne(e.key)}))})]})]})]}),(0,C.jsx)(Gh,{coverId:e,entities:t})]})},tg=[],ng=(0,v.memo)(({open:e,onClose:t,coverId:n,entities:r,name:i,stopOnlyMoving:a=!1,presets:o=tg})=>{let s=B(),c=q(n),l=q(r.target),u=i||c?.attributes.friendly_name||n;return(0,C.jsx)(pp,{open:e,onClose:t,title:u,subtitle:l?.attributes.reason??void 0,icon:`mdi:window-shutter-auto`,iconColor:s.colors.cover,width:72,children:(0,C.jsx)(eg,{coverId:n,entities:r,stopOnlyMoving:a,presets:o})})}),rg=new WeakMap;function ig(e){let t=rg.get(e);return t||(t=e.sendMessagePromise({type:`config/entity_registry/list`}).then(e=>e.filter(e=>e.platform===Qm)),t.catch(()=>rg.delete(e)),rg.set(e,t)),t}function ag(e){let t=rd(),[n,r]=(0,v.useState)(null),i=L(t=>e?th(e,t.entities):void 0);return(0,v.useEffect)(()=>{if(!t)return;let e=!0;return ig(t).then(t=>e&&r(t)).catch(()=>void 0),()=>{e=!1}},[t]),(0,v.useMemo)(()=>{if(!i||!n)return null;let e=n.find(e=>e.entity_id===i)?.config_entry_id;return e?eh(n,e):null},[i,n])}var og=(0,v.memo)(({entities:e})=>{let t=Y(),n=J(),r=mh(e),i=r.manualUntil?.toLocaleTimeString(n,{hour:`2-digit`,minute:`2-digit`}),a=[...r.auto?[`auto`]:[],...r.badge?[r.badge]:[]];return(0,C.jsxs)(C.Fragment,{children:[a.map(e=>{let n=e===`manual`&&i?`${t(ch.manual)} · ${i}`:t(ch[e]);return(0,C.jsx)(`span`,{className:`sign`,"data-tip":n,"aria-label":n,children:(0,C.jsx)(Z,{icon:nh[e].icon})},e)}),r.sunAway&&(0,C.jsx)(`span`,{className:`sign`,"data-tip":t(`acp_sun_away`),"aria-label":t(`acp_sun_away`),children:(0,C.jsx)(Z,{icon:`mdi:weather-sunny-off`})})]})}),sg=(0,v.memo)(({entities:e})=>{let t=Y(),n=X(),{manual:r}=mh(e);return!r||!e.resetManual?null:(0,C.jsx)(`button`,{type:`button`,className:`round`,"data-tip":t(`acp_reset_manual`),"aria-label":t(`acp_reset_manual`),onClick:()=>void n(`button`,`press`,void 0,{entity_id:e.resetManual}),children:(0,C.jsx)(Z,{icon:`mdi:window-shutter-auto`})})}),cg=(0,v.memo)(({tile:e})=>{let t=ag(e.entity||void 0),[n,r]=(0,v.useState)(!1);return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Hm,{tile:e,signs:t&&(0,C.jsx)(og,{entities:t}),action:t&&(0,C.jsx)(sg,{entities:t}),onDetails:t?()=>r(!0):void 0}),t&&(0,C.jsx)(ng,{open:n,onClose:()=>r(!1),coverId:e.entity,entities:t,name:e.name,stopOnlyMoving:e.options.stop_only_moving===!0,presets:Nm(e.options.positions)})]})}),lg=[2,3,5,7,9],ug=[0,1,2,3,4],dg=[0,2,4,6],fg=(e,t)=>[...t].reverse().find(t=>t<=e)??t[0];function pg(e){let t=typeof e==`string`?/^\s*(\d+)\.(\d+)(?:\.(\d+))?\s*$/.exec(e):null;return t?{bed:fg(Number(t[1]),lg),subs:Math.min(4,Number(t[2])),heights:fg(Number(t[3]??0),dg)}:null}var mg=e=>`${e.bed}.${e.subs}.${e.heights}`,hg={2:[`FL`,`FR`],3:[`FL`,`FR`,`C`],5:[`FL`,`FR`,`C`,`SL`,`SR`],7:[`FL`,`FR`,`C`,`SL`,`SR`,`SBL`,`SBR`],9:[`FL`,`FR`,`C`,`FWL`,`FWR`,`SL`,`SR`,`SBL`,`SBR`]},gg={0:[],2:[`FHL`,`FHR`],4:[`FHL`,`FHR`,`RHL`,`RHR`],6:[`FHL`,`FHR`,`TML`,`TMR`,`RHL`,`RHR`]},_g=[`SW1`,`SW2`,`SW3`,`SW4`];function vg(e){return[...hg[e.bed]??hg[2],...gg[e.heights]??[],..._g.slice(0,e.subs)]}var yg=e=>e.startsWith(`SW`),bg=[/atmos/,/dts\s*[:-]?\s*x/,/neural/,/auro/,/imax/,/dolby\s*surround/,/\bdsur\b/,/\+\s*ds\b/,/(multi|m)\s*-?\s*ch(annel)?\s*stereo/,/all\s*(zone|ch)\s*stereo/,/virtual/,/rock arena|jazz club|matrix|mono movie|video game/],xg=[/dolby/,/dts/,/pcm/,/multi\s*ch/,/\bm\s*ch\s*in\b/,/true\s*hd/,/direct/,/\d\.\d/];function Sg(e){let t=(e??``).trim().toLowerCase();return t?bg.some(e=>e.test(t))?`all`:/stereo/.test(t)?`stereo`:xg.some(e=>e.test(t))?`source`:null:null}function Cg(...e){for(let t of e){if(!t)continue;let e=/(\d)\s*\/\s*(\d)\s*\/\s*\.?(\d)(?:\s*\/\s*(\d))?/.exec(t);if(e)return{front:+e[1],surround:+e[2],lfe:+e[3],heights:+(e[4]??0)};let n=/(\d{1,2})\.(\d)(?:\.(\d))?/.exec(t);if(n){let e=+n[1],t=e===4?2:Math.min(3,e);return{front:t,surround:Math.max(0,e-t),lfe:+n[2],heights:+(n[3]??0)}}}return null}function wg(e){let t=Cg(e);return t?`${t.front+t.surround}.${t.lfe}${t.heights?`.${t.heights}`:``}`:e&&/[a-z]/i.test(e)?e.trim():void 0}var Tg=e=>!!Cg(e)&&!/[a-z]/i.test(e??``);function Eg(e){let t=Object.keys(e).filter(t=>e[t]===`active`);if(t.length===0)return;let n=t.filter(e=>gg[6].includes(e)).length,r=t.filter(yg).length;return`${t.length-n-r}.${r}${n?`.${n}`:``}`}function Dg(e){let t=e.front===1?[`C`]:e.front===2?[`FL`,`FR`]:e.front>=3?[`FL`,`FR`,`C`]:[],n=e.surround>=3?[`SL`,`SR`,`SBL`,`SBR`]:e.surround>=1?[`SL`,`SR`]:[];return[...t,...n,...e.heights>0?gg[6]:[],...e.lfe>0?_g:[]]}function Og(e,t,n=[]){let r=vg(e),i=t.on?Sg(t.mode):null,a=t.on&&!i&&(Cg(t.format)||Tg(t.mode))?`source`:i,o=a===`source`?Cg(t.format,t.mode):null,s=t.on?a===`all`?r:a===`stereo`?[`FL`,`FR`]:o?Dg(o):null:[],c={};if(!t.on)return Object.fromEntries(r.map(e=>[e,`unpowered`]));for(let e of r)c[e]=yg(e)&&n.includes(e)?`unpowered`:s===null?`unknown`:s.includes(e)?`active`:`silent`;if(s?.includes(`C`)&&!r.includes(`C`))for(let e of[`FL`,`FR`])c[e]===`silent`&&(c[e]=`active`);return c}function kg(e){let t=e.split(`.`)[0];switch(t){case`button`:case`input_button`:return[t,`press`];case`script`:case`scene`:return[t,`turn_on`];case`automation`:return[t,`trigger`];case`switch`:case`input_boolean`:case`light`:case`fan`:return[t,`toggle`];default:return[`homeassistant`,`turn_on`]}}var Ag={width:4.2,depth:5.4,height:2.6},jg=(e,t,n,r,i,a)=>({x:e,y:t,z:n,w:r,d:i,h:a}),Mg=[`wall`,`ceiling`],Ng={front:`wall`,rear:`wall`};function Pg(e,t){return e===`TML`||e===`TMR`?!0:e===`FHL`||e===`FHR`?t.front===`ceiling`:e===`RHL`||e===`RHR`?t.rear===`ceiling`:!1}var Fg=.26,Ig=.06,Lg=(e,t)=>jg(e,t,Ag.height-Ig,Fg,Fg,Ig);function Rg(e,t=Ng){let n=Ag.depth,r={FL:jg(-1.35,.4,0,.3,.32,1.1),FR:jg(1.35,.4,0,.3,.32,1.1),C:jg(0,.32,.6,.62,.26,.2),FWL:jg(-1.85,2.2,.95,.22,.26,.36),FWR:jg(1.85,2.2,.95,.22,.26,.36),SL:jg(-1.8,4.05,.95,.22,.26,.36),SR:jg(1.8,4.05,.95,.22,.26,.36),SBL:jg(-1.2,n-.3,.9,.28,.28,.52),SBR:jg(1.2,n-.3,.9,.28,.28,.52),FHL:t.front===`ceiling`?Lg(-1.1,1.6):jg(-1.3,.13,2.05,.24,.22,.32),FHR:t.front===`ceiling`?Lg(1.1,1.6):jg(1.3,.13,2.05,.24,.22,.32),TML:Lg(-.8,2.9),TMR:Lg(.8,2.9),RHL:t.rear===`ceiling`?Lg(-1.1,n-.55):jg(-1.3,n-.13,2.05,.24,.22,.32),RHR:t.rear===`ceiling`?Lg(1.1,n-.55):jg(1.3,n-.13,2.05,.24,.22,.32),SW1:jg(e.subs===1?0:-.4,.34,0,.4,.4,.42),SW2:jg(.4,.34,0,.4,.4,.42),SW3:{...jg(e.subs===3?0:-Ag.width/2+.3,n-.3,0,.4,.4,.42),yaw:Math.PI},SW4:{...jg(Ag.width/2-.3,n-.3,0,.4,.4,.42),yaw:Math.PI}};return Object.fromEntries(vg(e).map(e=>[e,Bg.includes(e)&&!Pg(e,t)?Hg(r[e],zg,Vg.includes(e)):r[e]]))}var zg=[0,4.05,1],Bg=[`FL`,`FR`,`FWL`,`FWR`,`SL`,`SR`,`SBL`,`SBR`,`FHL`,`FHR`,`RHL`,`RHR`],Vg=[`FHL`,`FHR`,`RHL`,`RHR`];function Hg(e,t,n=!0){let[r,i,a]=[t[0]-e.x,t[1]-e.y,t[2]-(e.z+e.h/2)];return{...e,yaw:Math.atan2(-r,i),pitch:n?Math.atan2(a,Math.hypot(r,i)):0}}function Ug(e,[t,n,r]){let i=e.pitch??0,a=e.yaw??0,[o,s]=[n*Math.cos(i)-r*Math.sin(i),n*Math.sin(i)+r*Math.cos(i)],[c,l]=[t*Math.cos(a)-o*Math.sin(a),t*Math.sin(a)+o*Math.cos(a)];return[e.x+c,e.y+l,e.z+e.h/2+s]}var Wg=[`none`,`straight`,`l_left`,`l_right`];function Gg(e){if(e===`none`)return[];let[t,n,r,i,a]=[-1.4,1.4,3.72,4.37,4.57],o=.28,s=.14,c=(e,t,n,r,i,a)=>jg((e+t)/2,(n+r)/2,i,t-e,r-n,a-i),l=e=>({...e,x:-e.x}),u=(e,t,n)=>Array.from({length:n},(a,s)=>{let l=(t-e)/n;return c(e+s*l+.01,e+(s+1)*l-.01,r+.02,i,o,.44000000000000006)}),d=[c(t,n,i,a,0,.83),c(n-s,n,r,i,0,.62)];if(e===`straight`)return[...d,c(t,t+s,r,i,0,.62),c(t+s,n-s,r,i,0,o),...u(t+s,n-s,3)];let f=t+.86,p=t+.2,m=3.1,h=[...d,c(f,n-s,r,i,0,o),...u(f,n-s,2),c(t,p,m,i,0,.83),c(p,f,m,i,0,o),c(t,f,2.45,m,0,o),c(p+.02,f-.02,m,i,o,.44000000000000006),c(t+.02,f-.02,2.47,3.0900000000000003,o,.44000000000000006)];return e===`l_right`?h.map(l):h}var Kg=jg(0,.05,.95,1.5,.06,.86);function qg(e,t=Ng){return Pg(e,t)?`ceiling`:e===`FL`||e===`FR`?`tower`:e===`C`?`center`:e.startsWith(`SW`)?`sub`:e===`SBL`||e===`SBR`?`threeWay`:`bookshelf`}var Jg=[`SL`,`SR`,`FWL`,`FWR`];function Yg(e,t=28){let n=e.w/2,r=r=>Array.from({length:t},(i,a)=>{let o=a/t*Math.PI*2;return[e.x+n*Math.cos(o),e.y+n*Math.sin(o),r]}),[i,a]=[r(e.z),r(e.z+e.h)],o=i.map((e,n)=>{let r=(n+1)%t,o=(n+.5)/t*Math.PI*2;return{name:`side`,points:[e,i[r],a[r],a[n]],normal:[Math.cos(o),Math.sin(o),0]}});return[{name:`bottom`,points:i,normal:[0,0,-1]},...o,{name:`top`,points:a,normal:[0,0,1]}]}function Xg(e,t,n){return e[0]*(n[0]-t[0])+e[1]*(n[1]-t[1])+e[2]*(n[2]-t[2])>0}var Zg={tower:[[.5,.9,.13],[.5,.76,.22],[.5,.54,.32],[.5,.3,.32]],bookshelf:[[.5,.8,.14],[.5,.4,.32]],threeWay:[[.5,.87,.12],[.5,.67,.2],[.5,.33,.32]],center:[[.22,.5,.13],[.78,.5,.13],[.5,.5,.06]],sub:[[.5,.5,.36]],ceiling:[[.5,.5,.36]]};function Qg(e,t,n,r,i,a=24){let o=i*e.w,s=-e.w/2+n*e.w;return Array.from({length:a},(n,i)=>{let c=i/a*Math.PI*2;return Ug(e,t===`back`?[s+o*Math.cos(c),e.d/2,-e.h/2+r*e.h+o*Math.sin(c)]:[s+o*Math.cos(c),-e.d/2+r*e.d+o*Math.sin(c),e.h/2])})}function $g(e){let[t,n,r]=[e.w/2,e.d/2,e.h/2];return[[-t,-n,-r],[t,-n,-r],[t,n,-r],[-t,n,-r],[-t,-n,r],[t,-n,r],[t,n,r],[-t,n,r]].map(t=>Ug(e,t))}var e_=[{name:`back`,corners:[3,2,6,7]},{name:`front`,corners:[1,0,4,5]},{name:`left`,corners:[0,3,7,4]},{name:`right`,corners:[2,1,5,6]},{name:`top`,corners:[4,7,6,5]},{name:`bottom`,corners:[0,1,2,3]}],t_=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],n_=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],r_=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],i_=e=>{let t=Math.hypot(...e);return[e[0]/t,e[1]/t,e[2]/t]},a_={turn:0,tilt:0,zoom:1,panX:0,panY:0},o_=[0,Ag.depth+2.2,Ag.height+3.6],s_=[0,Ag.depth*.46,0],c_=(e,t,n)=>Math.min(n,Math.max(t,e));function l_(e){let t=t_(o_,s_),n=Math.asin(t[2]/Math.hypot(...t));return{turn:e.turn,tilt:c_(e.tilt,.12-n,1.5-n),zoom:c_(e.zoom,.75,1.8),panX:c_(e.panX,-1.5,1.5),panY:c_(e.panY,-1.5,1.5)}}function u_(e=a_){let t=t_(o_,s_),n=Math.hypot(...t)*e.zoom,r=Math.asin(t[2]/Math.hypot(...t))+e.tilt,i=Math.atan2(t[0],t[1])+e.turn,a=[s_[0]+e.panX*Math.cos(i)-e.panY*Math.sin(i),s_[1]-e.panX*Math.sin(i)-e.panY*Math.cos(i),s_[2]],o=[a[0]+n*Math.cos(r)*Math.sin(i),a[1]+n*Math.cos(r)*Math.cos(i),a[2]+n*Math.sin(r)],s=i_(t_(a,o)),c=i_(r_([0,0,1],s));return{eye:o,forward:s,right:c,up:r_(s,c)}}function d_(){let[e,t]=[zg[0],zg[1]-.04],n=(e,t,n)=>({from:e,to:t,radius:n}),r=e=>[e(-1),e(1)];return{limbs:[...r(r=>n([e+r*.1,t+.1,.53],[e+r*.12,t-.34,.54],.08)),...r(r=>n([e+r*.12,t-.4,.5],[e+r*.13,t-.44,.1],.06)),...r(r=>n([e+r*.13,t-.44,.045],[e+r*.14,t-.6,.045],.045)),n([e,t+.12,.6],[e,t+.18,.88],.16),n([e-.19,t+.18,.93],[e+.19,t+.18,.93],.075),n([e,t+.17,.96],[e,t+.15,1.06],.05),...r(r=>n([e+r*.22,t+.18,.9],[e+r*.25,t+.08,.66],.055)),...r(r=>n([e+r*.25,t+.06,.64],[e+r*.16,t-.2,.63],.048))],head:[e,t+.13,1.17],headRadius:.1}}function f_(e){let t=e===`l_right`?-1:1,n=e=>.445+e,r=n=>(e===`straight`?n:.02-n)*t,i=(e,t,n)=>[r(e),4.04+t,n],a=(e,t,n)=>({from:e,to:t,radius:n}),o=e=>[e(-1),e(1)];return{limbs:[...o(e=>a(i(.32,e*.1,n(.08)),i(-.06,e*.1,n(.08)),.08)),...o(e=>a(i(-.1,e*.1,n(.06)),i(-.44,e*.1,n(.06)),.06)),...o(e=>a(i(-.48,e*.1,n(.045)),i(-.5,e*.1,n(.045)+.1),.045)),a(i(.38,0,n(.14)),i(.78,0,n(.14)),.14),a(i(.84,-.19,n(.075)),i(.84,.19,n(.075)),.075),...o(e=>a(i(.82,e*.24,n(.055)),i(.56,e*.25,n(.055)),.055)),...o(e=>a(i(.54,e*.25,n(.048)),i(.3,e*.22,n(.048)),.048))],head:i(1.04,0,n(.1)),headRadius:.1}}function p_(e,t){let n=t_(e,t.eye),r=n_(n,t.forward);return{x:n_(n,t.right)/r,y:-n_(n,t.up)/r,depth:r}}function m_(e){let t=0;for(let n=0;n<e.length;n++){let[r,i]=e[n],[a,o]=e[(n+1)%e.length];t+=r*o-a*i}return-t}function h_(e,t=0){return{min:[0,1,2].map(n=>Math.min(...e.map(e=>e[n]))-t),max:[0,1,2].map(n=>Math.max(...e.map(e=>e[n]))+t)}}var g_=e=>h_($g(e)),__=e=>h_([e.from,e.to],e.radius),v_=(e,t)=>h_([e],t);function y_(e,t,n){for(let r of[0,1,2]){if(e.max[r]<=t.min[r]+1e-6)return n[r]>=e.max[r];if(t.max[r]<=e.min[r]+1e-6)return n[r]<=t.max[r]}return null}function b_(e,t){let n=e.length,r=e.map(()=>[]),i=Array(n).fill(0),a=(e,t)=>e[0]<t[2]&&t[0]<e[2]&&e[1]<t[3]&&t[1]<e[3];for(let o=0;o<n;o++)for(let s=o+1;s<n;s++){if(!a(e[o].rect,e[s].rect))continue;let n=y_(e[o].bounds,e[s].bounds,t);if(n===null)continue;let[c,l]=n?[o,s]:[s,o];r[c].push(l),i[l]+=1}let o=[],s=Array(n).fill(!1);for(;o.length<n;){let t=-1;for(let r=0;r<n;r++)s[r]||i[r]>0||(t<0||e[r].depth>e[t].depth)&&(t=r);if(t<0)for(let r=0;r<n;r++)!s[r]&&(t<0||e[r].depth>e[t].depth)&&(t=r);s[t]=!0,o.push(t);for(let e of r[t])--i[e]}return o}var x_={pause:1,seek:2,volumeSet:4,volumeMute:8,previous:16,next:32,turnOn:128,turnOff:256,volumeStep:1024,selectSource:2048,stop:4096,play:16384,shuffle:32768,repeat:262144};function S_(e){let t=typeof e==`number`?e:0;return Object.fromEntries(Object.entries(x_).map(([e,n])=>[e,(t&n)!==0]))}var C_=[`off`,`standby`,`unavailable`,`unknown`];function w_(e){return!!e&&!C_.includes(e.state)}function T_(e){let t=e?.entity_picture_local,n=e?.entity_picture;return typeof t==`string`&&t?t:typeof n==`string`&&n?n:void 0}function E_(e){return w_(e)?e.state===`playing`?4:e.state===`paused`||e.state===`buffering`?3:e.attributes.media_title?2:1:0}function D_(e,t){let n,r=-1;for(let i of e){let e=E_(t[i]);e>r&&(n=i,r=e)}return n}function O_(e,t){let n=Number(e?.attributes.media_duration);if(!e||!Number.isFinite(n)||n<=0)return null;let r=Number(e.attributes.media_position);Number.isFinite(r)||(r=0);let i=Date.parse(String(e.attributes.media_position_updated_at??``));return e.state===`playing`&&Number.isFinite(i)&&(r+=Math.max(0,t-i)/1e3),{position:Math.min(n,Math.max(0,r)),duration:n}}function k_(e){let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=String(t%60).padStart(2,`0`);return n?`${n}:${String(r).padStart(2,`0`)}:${i}`:`${String(r).padStart(2,`0`)}:${i}`}var A_=[`auto`,`db`,`percent`];function j_(e,t){return e===`db`||e!==`percent`&&t===`denonavr`}function M_(e){return Math.round((e*100-80)*2)/2}var N_=[`source`,`app`,`run`],P_=e=>typeof e==`string`?e:``;function F_(e,t,n){return Array.isArray(e)?e.filter(e=>!!e&&typeof e==`object`).slice(0,t).map(n):[]}var I_=(e,t)=>({id:P_(e.id)||`item-${t}`,entity:P_(e.entity),name:P_(e.name),icon:P_(e.icon)}),L_=e=>F_(e,8,(e,t)=>({...I_(e,t),kind:N_.includes(e.kind)?e.kind:`source`,value:P_(e.value)})),R_=e=>F_(e,4,(e,t)=>({...I_(e,t),subs:Array.isArray(e.subs)?e.subs.filter(e=>typeof e==`string`):[]})),z_=e=>F_(e,4,(e,t)=>({...I_(e,t),info:P_(e.info),sources:e.sources===!0}));function B_(e,t){if(!w_(t)||!e.value)return!1;let n=e.value.toLowerCase();return e.kind===`source`?String(t.attributes.source??``).toLowerCase()===n:e.kind===`app`&&String(t.attributes.app_id??``).toLowerCase()===n}function V_(e,t){if(e.kind===`run`){let[t,n]=kg(e.entity);return[{domain:t,service:n}]}let n=w_(t)?[]:[{domain:`media_player`,service:`turn_on`}];return e.kind===`app`?[...n,{domain:`media_player`,service:`play_media`,data:{media_content_type:`app`,media_content_id:e.value}}]:[...n,{domain:`media_player`,service:`select_source`,data:{source:e.value}}]}var H_={volume:`volume`,format:`audio_format`,decoder:`decoder`,signal:`input_signal`,sampleRate:`sample_rate`,modeInfo:`mode_info`,soundMode:`sound_mode`,inputChannels:`input_channels`,videoIn:`video_input`,videoOut:`video_output`,hdrIn:`hdr_input`,hdrOut:`hdr_output`,colorIn:`color_space_input`,colorOut:`color_space_output`,depthIn:`pixel_depth_input`,depthOut:`pixel_depth_output`,subOutput:`subwoofer_switch`};function U_(e,t,n={}){let r=t[e]?.device_id;if(!r)return{};let i=e=>!!e&&(e===r||n[e]?.via_device_id===r),a={};for(let e of Object.values(t)){if(!i(e.device_id)||e.platform!==`denon_avr`)continue;let t=Object.keys(H_).find(t=>H_[t]===e.translation_key);(!t||e.entity_id.startsWith(t===`subOutput`?`switch.`:`sensor.`))&&t&&(!a[t]||e.device_id===r)&&(a[t]=e.entity_id)}return a}var W_=e=>!e||/^[-–\s/.]*$/.test(e)||/^(no_or_unknown_signal|unknown|unavailable|none|non)$/i.test(e.trim());function G_(e){if(W_(e))return;let t=/^ycbcr_(4)(\d)(\d)(_bt2020)?$/i.exec(e.trim());return t?`YCbCr ${t[1]}:${t[2]}:${t[3]}${t[4]?` · BT.2020`:``}`:e.trim().toLowerCase()===`rgb`?`RGB`:e.trim()}function K_(e){if(W_(e))return;let t=/(\d+)/.exec(e);return t?`${t[1]} bit`:e.trim()}function q_(e){if(W_(e))return;let t=e.trim(),n=/^(.+?)[\s:]*(\d+(?:\.\d+)?)\s*hz$/i.exec(t);return n?`${n[1]} · ${n[2]} Hz`:t}function J_(e){if(W_(e))return;let t=e.toLowerCase().replace(/[\s_-]/g,``);if(!/^(sdr|off|no|none)$/.test(t))return t.includes(`dolbyvision`)||t===`dv`||t.includes(`dovi`)?`dolby_vision`:t.includes(`hdr10+`)||t.includes(`hdr10plus`)?`hdr10plus`:t.includes(`hdr10`)?`hdr10`:t.includes(`hlg`)?`hlg`:`hdr`}function Y_(e){let t=J_(e);if(t)return{dolby_vision:`Dolby Vision`,hdr10plus:`HDR10+`,hdr10:`HDR10`,hlg:`HLG`,hdr:e.trim()}[t]}var X_=[`contain`,`cover`,`stretch`],Z_=[`off`,`art`,`image`];function Q_(e,t){let n=Array.isArray(t.players)?t.players.filter(e=>typeof e==`string`&&e!==``):[];return{main:e,players:[...new Set([e,...n].filter(Boolean))],noArt:Array.isArray(t.no_art)?t.no_art.filter(e=>typeof e==`string`&&e!==``):[],power:P_(t.power)||e,volume:P_(t.volume)||e,volumeUnit:A_.includes(t.volume_unit)?t.volume_unit:`auto`,presets:L_(t.presets),switches:R_(t.switches),switchesTitle:P_(t.switches_title),devices:z_(t.devices),night:P_(t.night),nightText:P_(t.night_text),modeEntity:P_(t.mode_entity),formatEntity:P_(t.format_entity),layout:pg(t.speakers),sofa:Wg.includes(t.sofa)?t.sofa:`none`,listener:t.listener===!0,roomMovable:t.room_movable===!0,walls:t.hide_walls!==!0,screen:Z_.includes(t.screen)?t.screen:`off`,screenImage:P_(t.screen_image),screenScale:typeof t.screen_scale==`number`?Math.min(100,Math.max(30,Math.round(t.screen_scale))):90,screenFit:X_.includes(t.screen_fit)?t.screen_fit:`contain`,tvEntity:P_(t.tv_entity),sleeps:t.listener_sleeps===!0,mounts:{front:Mg.includes(t.heights_front)?t.heights_front:`wall`,rear:Mg.includes(t.heights_rear)?t.heights_rear:`wall`},subOutput:P_(t.sub_output),extra:{entity:P_(t.extra_entity),icon:P_(t.extra_icon),name:P_(t.extra_name),title:P_(t.extra_title)},hideControlsOff:t.hide_controls_off===!0,more:F_(t.more,8,(e,t)=>({...I_(e,t),shownWhile:P_(e.shownWhile)}))}}var $_={"com.google.android.backdrop":{name:`Screensaver`,icon:`mdi:image-multiple`},"com.google.android.tvlauncher":{name:`Home`,icon:`mdi:home`},"com.google.android.leanbacklauncher":{name:`Home`,icon:`mdi:home`},"com.google.android.apps.tv.launcherx":{name:`Home`,icon:`mdi:home`},"com.google.android.youtube.tv":{name:`YouTube`,icon:`mdi:youtube`},"com.google.android.youtube.tvmusic":{name:`YouTube Music`,icon:`mdi:youtube`},"com.google.android.youtube.tvkids":{name:`YouTube Kids`,icon:`mdi:youtube`},"com.google.android.videos":{name:`Google TV`,icon:`mdi:google`},"com.google.android.apps.mediashell":{name:`Chromecast`,icon:`mdi:cast`},"com.netflix.ninja":{name:`Netflix`,icon:`mdi:netflix`},"com.plexapp.android":{name:`Plex`,icon:`mdi:plex`},"com.disney.disneyplus":{name:`Disney+`,icon:`mdi:movie-open`},"com.nousguide.android.orftvthek":{name:`ORF ON`,icon:`mdi:television-classic`},"com.amazon.amazonvideo.livingroom":{name:`Prime Video`,icon:`mdi:movie-open`},"com.apple.atve.androidtv.appletv":{name:`Apple TV`,icon:`mdi:apple`},"com.wbd.stream":{name:`Max`,icon:`mdi:movie-open`},"com.spotify.tv.android":{name:`Spotify`,icon:`mdi:spotify`},"com.aspiro.tidal":{name:`Tidal`,icon:`mdi:music-circle`},"com.aspiro.tidal.tv":{name:`Tidal`,icon:`mdi:music-circle`},"deezer.android.tv":{name:`Deezer`,icon:`mdi:music-circle`},"org.xbmc.kodi":{name:`Kodi`,icon:`mdi:kodi`},"com.nvidia.tegrazone3":{name:`NVIDIA Games`,icon:`mdi:controller`},"com.nvidia.geforcenow":{name:`GeForce NOW`,icon:`mdi:controller`},"com.valvesoftware.steamlink":{name:`Steam Link`,icon:`mdi:steam`},"com.android.tv.settings":{name:`Settings`,icon:`mdi:cog`},"com.android.vending":{name:`Play Store`,icon:`mdi:google-play`},"com.google.android.tv":{name:`Live TV`,icon:`mdi:television-guide`},"com.zattoo.player":{name:`Zattoo`,icon:`mdi:television-guide`},"tv.twitch.android.app":{name:`Twitch`,icon:`mdi:twitch`},"com.jellyfin.androidtv":{name:`Jellyfin`,icon:`mdi:movie-open`},"org.jellyfin.androidtv":{name:`Jellyfin`,icon:`mdi:movie-open`},"com.emby.embyatv":{name:`Emby`,icon:`mdi:emby`},"com.amazon.music.tv":{name:`Amazon Music`,icon:`mdi:music-circle`},"com.dazn":{name:`DAZN`,icon:`mdi:soccer`},"de.zdf.android.zdfmediathek":{name:`ZDF`,icon:`mdi:television-classic`},"de.swr.avp.ard.tv":{name:`ARD Mediathek`,icon:`mdi:television-classic`},"com.sky.skyticket":{name:`WOW`,icon:`mdi:movie-open`},"de.sky.online":{name:`WOW`,icon:`mdi:movie-open`},"com.waipu.app.waipu":{name:`waipu.tv`,icon:`mdi:television-guide`},"com.rtl.rtlnow":{name:`RTL+`,icon:`mdi:television-classic`},"de.prosiebensat1digital.seventv":{name:`Joyn`,icon:`mdi:television-classic`},"com.joyn.app":{name:`Joyn`,icon:`mdi:television-classic`},"de.magentatv.android.tv":{name:`MagentaTV`,icon:`mdi:television-guide`},"com.google.android.apps.youtube.unplugged":{name:`YouTube TV`,icon:`mdi:youtube-tv`}},ev=new Set([`com`,`org`,`net`,`de`,`tv`,`android`,`app`,`apps`,`google`,`mobile`,`androidtv`,`atv`,`player`,`leanback`]);function tv(e){let t=$_[e.toLowerCase()];if(t)return t.name;if(!/^[a-z][\w]*(\.[\w]+)+$/i.test(e))return e;let n=e.split(`.`).reverse().find(e=>!ev.has(e.toLowerCase())&&e.length>1);return n?n.charAt(0).toUpperCase()+n.slice(1):e}var nv={orf:`mdi:television-classic`,"orf on":`mdi:television-classic`,"orf tvthek":`mdi:television-classic`,ard:`mdi:television-classic`,"ard mediathek":`mdi:television-classic`,"zdf mediathek":`mdi:television-classic`,"disney+":`mdi:movie-open`,"amazon prime video":`mdi:movie-open`},rv=new Map([...Object.values($_).map(e=>[e.name.toLowerCase(),e.icon]),...Object.entries(nv)]),iv={tidal:{phu:`phu:tidal-logo`,si:`si:tidal`},"prime video":{phu:`phu:prime-video`,si:`si:primevideo`},"amazon prime video":{phu:`phu:prime-video`,si:`si:primevideo`},"disney+":{phu:`phu:disney-plus`},netflix:{phu:`phu:netflix`,si:`si:netflix`},youtube:{phu:`phu:youtube`,si:`si:youtube`},"youtube music":{phu:`phu:youtube-music`,si:`si:youtubemusic`},"youtube kids":{phu:`phu:youtube-kids`},"youtube tv":{phu:`phu:youtube-tv`},plex:{phu:`phu:plex`,si:`si:plex`},spotify:{phu:`phu:spotify`,si:`si:spotify`},twitch:{phu:`phu:twitch`,si:`si:twitch`},kodi:{phu:`phu:kodi`,si:`si:kodi`},jellyfin:{phu:`phu:jellyfin`,si:`si:jellyfin`},emby:{phu:`phu:emby`},deezer:{phu:`phu:deezer-logo`,si:`si:deezer`},"apple tv":{phu:`phu:apple-tv`,si:`si:appletv`},"amazon music":{phu:`phu:amazon-music`},"steam link":{phu:`phu:steam`},"geforce now":{phu:`phu:nvidia-geforce`},chromecast:{phu:`phu:chromecast`},ard:{phu:`phu:ARD`},"ard mediathek":{phu:`phu:ARD`},zdf:{phu:`phu:zdf`},"zdf mediathek":{phu:`phu:zdf`},dazn:{phu:`phu:dazn`},"waipu.tv":{phu:`phu:waiputv`},magentatv:{phu:`phu:magentatv`},"rtl+":{phu:`phu:rtl`},wow:{phu:`phu:wow`},zattoo:{phu:`phu:zattoo`},max:{phu:`phu:max`}};function av(e,t=[]){if(!e)return;let n=tv(e),r=iv[n.toLowerCase()];return(r&&[`phu`,`si`].filter(e=>t.includes(e)).map(e=>r[e]).find(Boolean))??$_[e.toLowerCase()]?.icon??rv.get(n.toLowerCase())}function ov(){let e=new Set;return Object.entries($_).filter(([,t])=>!e.has(t.name)&&e.add(t.name)).map(([e,t])=>({id:e,...t})).sort((e,t)=>e.name.localeCompare(t.name))}function sv(e,t=[]){let n=e?.attributes??{},r=n.app_id??n.app_name??n.source;return typeof r==`string`?av(r,t):void 0}function cv(e){let t=e?.attributes??{},n=t.app_name??t.source;return typeof n==`string`&&n?tv(n):void 0}function lv(e,t){if(!e)return e;let n=/^\s*(\d+(?:[.,]\d+)?)\s*k(?:hz)?\s*$/i.exec(e),r=/^\s*(\d{4,6})\s*(?:hz)?\s*$/i.exec(e),i=n?Number(n[1].replace(`,`,`.`)):r?Number(r[1])/1e3:NaN;return Number.isFinite(i)?`${hf(i,t,1)} kHz`:e}function uv(e,t){return t?`mdi:volume-off`:e===null||e<.34?`mdi:volume-low`:e<.67?`mdi:volume-medium`:`mdi:volume-high`}var dv=U.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({$large:e})=>W(e?.8:.5)};

  button {
    flex: 1 1 0;
    min-width: 0;
    height: ${({$large:e})=>W(e?3.4:2.8)};
    border-radius: ${({$large:e})=>W(e?1.7:1.4)};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${({$large:e})=>W(e?1.45:1.35)};
    background-color: ${({theme:e,$large:t})=>t?e.bubble.background:e.bubble.icon};
    ${({theme:e})=>Q(e.bubble.hover,e.bubble.pressed)}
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
    flex: 0 1 ${W(12)};
  }

  .round {
    flex: none;
    width: ${({$large:e})=>W(e?3.4:2.8)};
  }

  button[aria-pressed='true'] {
    color: ${({theme:e})=>e.colors.accent};
  }

  .main {
    flex: none;
    width: ${({$large:e})=>W(e?4.4:3.6)};
    height: ${({$large:e})=>W(e?4.4:3.6)};
    border-radius: 50%;
    font-size: ${({$large:e})=>W(e?1.9:1.6)};
    box-shadow: inset 0 0 0 2px ${({theme:e})=>e.bubble.header};
    transition: box-shadow 0.3s ease;
  }

  .main[data-playing='true'] {
    color: ${({theme:e})=>e.colors.accent};
    box-shadow:
      inset 0 0 0 2px ${({theme:e})=>e.colors.accent},
      0 0 ${W(1.2)} color-mix(in srgb, ${({theme:e})=>e.colors.accent} 35%, transparent);
  }
`,fv={off:`all`,all:`one`,one:`off`},pv={off:`mdi:repeat-off`,all:`mdi:repeat`,one:`mdi:repeat-once`},mv=(0,v.memo)(({entityId:e,full:t=!1,large:n=!1,className:r})=>{let i=Y(),a=q(e),o=X(),s=a?.attributes??{},c=S_(s.supported_features),l=w_(a),u=a?.state===`playing`,d=(t,n)=>e&&void o(`media_player`,t,n,{entity_id:e}),f=typeof s.repeat==`string`?s.repeat:`off`;return(0,C.jsxs)(dv,{$large:n,$full:t,"data-full":t,className:r,children:[(0,C.jsxs)(`span`,{className:`side start`,children:[t&&c.shuffle&&(0,C.jsx)(`button`,{className:`round`,type:`button`,"aria-label":i(`media_shuffle`),"data-tip":i(`media_shuffle`),"aria-pressed":s.shuffle===!0,disabled:!l,onClick:()=>d(`shuffle_set`,{shuffle:s.shuffle!==!0}),children:(0,C.jsx)(Z,{icon:s.shuffle===!0?`mdi:shuffle-variant`:`mdi:shuffle-disabled`})}),t&&c.repeat&&(0,C.jsx)(`button`,{className:`round`,type:`button`,"aria-label":i(`media_repeat`),"data-tip":i(`media_repeat`),"aria-pressed":f!==`off`,disabled:!l,onClick:()=>d(`repeat_set`,{repeat:fv[f]??`off`}),children:(0,C.jsx)(Z,{icon:pv[f]??`mdi:repeat`})}),(0,C.jsx)(`button`,{type:`button`,className:`skip`,"aria-label":i(`media_previous`),disabled:!l||!c.previous,onClick:()=>d(`media_previous_track`),children:(0,C.jsx)(Z,{icon:`mdi:skip-previous`})})]}),(0,C.jsx)(`button`,{type:`button`,className:`main`,"data-playing":u,"aria-label":i(u?`media_pause`:`media_play`),disabled:!l||!(c.pause||c.play),onClick:()=>d(`media_play_pause`),children:(0,C.jsx)(Z,{icon:u?`mdi:pause`:`mdi:play`})}),(0,C.jsxs)(`span`,{className:`side end`,children:[(0,C.jsx)(`button`,{type:`button`,className:`skip`,"aria-label":i(`media_next`),disabled:!l||!c.next,onClick:()=>d(`media_next_track`),children:(0,C.jsx)(Z,{icon:`mdi:skip-next`})}),t&&c.stop&&(0,C.jsx)(`button`,{type:`button`,className:`round`,"aria-label":i(`media_stop`),"data-tip":i(`media_stop`),disabled:!l,onClick:()=>d(`media_stop`),children:(0,C.jsx)(Z,{icon:`mdi:stop`})})]})]})}),hv=U.div`
  display: flex;
  flex-direction: column;
  gap: ${W(.35)};

  /* Inline, the times sit either side of the track, as a player's own "now playing" has them. */
  &[data-inline='true'] {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: center;
    gap: ${W(.9)};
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
    height: ${W(.35)};
    border-radius: ${W(.2)};
    background: ${({theme:e})=>e.bubble.header};
    cursor: ${({$seekable:e})=>e?`pointer`:`default`};
    /* The track takes the finger, or the page would swipe instead. */
    touch-action: ${({$seekable:e})=>e?`none`:`auto`};
  }

  /* A taller target than it looks, for a finger. */
  .track::before {
    content: '';
    position: absolute;
    inset: ${W(-.8)} 0;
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
    width: ${W(.9)};
    height: ${W(.9)};
    border-radius: 50%;
    background: #fff;
    transform: translate(-50%, -50%);
    box-shadow: 0 0 ${W(.4)} rgba(0, 0, 0, 0.4);
  }

  .times {
    display: flex;
    justify-content: space-between;
    font-size: ${W(.8)};
    font-variant-numeric: tabular-nums;
    color: ${({theme:e})=>e.text.secondary};
  }
`,gv=(0,v.memo)(({entityId:e,seekable:t=!1,inline:n=!1,className:r})=>{let i=q(e),a=X(),o=O_(i,$p(1e3)),s=t&&S_(i?.attributes.supported_features).seek,c=xp((e,t)=>Sp(e,t,`x`),t=>o&&e&&void a(`media_player`,`media_seek`,{seek_position:Math.round(t*o.duration)},{entity_id:e}),i?.attributes.media_position_updated_at);if(!o)return null;let l=s&&c.value!==null?c.value:o.position/o.duration,u=l*o.duration;return(0,C.jsxs)(hv,{$seekable:s,"data-inline":n,className:r,children:[(0,C.jsxs)(`div`,{className:`track`,ref:s?c.ref:void 0,children:[(0,C.jsx)(`span`,{className:`fill`,style:{width:`${l*100}%`}}),(0,C.jsx)(`span`,{className:`dot`,style:{left:`${l*100}%`}})]}),(0,C.jsxs)(`div`,{className:`times`,children:[(0,C.jsx)(`span`,{children:k_(u)}),(0,C.jsxs)(`span`,{children:[`-`,k_(o.duration-u)]})]})]})}),_v=U.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(${W(14)}, 1fr));
  gap: ${W(.6)};
`,vv=(0,v.memo)(({open:e,onClose:t,title:n,icon:r,options:i,current:a,onChoose:o,label:s})=>{let c=B();return(0,C.jsx)(pp,{open:e,onClose:t,title:n,icon:r,width:40,children:(0,C.jsx)(_v,{children:i.map(e=>(0,C.jsx)(bp,{name:s?s(e):e,icon:r,active:e===a,iconColor:e===a?c.colors.accent:void 0,trailing:e===a?(0,C.jsx)(Z,{icon:`mdi:check`,color:c.colors.accent}):void 0,onClick:()=>{e!==a&&o(e),t()}},e))})})});function yv(e){let t=window.customIconsets;return!!(t&&e in t)}function bv(){return[`phu`,`si`].filter(yv)}var xv=U.div`
  display: flex;
  gap: ${W(.6)};
  overflow-x: auto;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }

  > * {
    flex: 1 0 ${W(12)};
    max-width: ${W(20)};
  }
`,Sv=({preset:e})=>{let t=B(),n=q(e.entity||void 0),r=X(),i=B_(e,n),a=e.name||e.value||n?.attributes.friendly_name||e.entity;return(0,C.jsx)(bp,{name:a,state:n?.attributes.friendly_name??void 0,icon:e.icon||(e.kind===`run`?void 0:av(e.value,bv()))||n?.attributes.icon||sd(e.entity||`media_player.x`),iconColor:i?t.colors.accent:void 0,active:i,lit:i,onClick:async()=>{if(e.entity)for(let t of V_(e,n))await r(t.domain,t.service,t.data,{entity_id:e.entity})}})},Cv=(0,v.memo)(({activeId:e,presets:t,inputsOf:n})=>{let r=Y(),i=B(),a=q(e),o=w_(a),s=t.find(t=>t.entity===e&&B_(t,a)),c=cv(a)??a?.attributes.friendly_name??e??``,l=q(n||void 0),u=X(),[d,f]=(0,v.useState)(!1),p=(0,v.useCallback)(()=>f(!1),[]),m=Array.isArray(l?.attributes.source_list)?l.attributes.source_list:[],h=l?.attributes.friendly_name??n;return(0,C.jsxs)(xv,{children:[(0,C.jsx)(bp,{name:r(`media_current_source`),state:s?.name||c,icon:s?.icon||sv(a,bv())||a?.attributes.icon||`mdi:play-network`,iconColor:o?i.colors.accent:void 0,lit:o,trailing:m.length>0?(0,C.jsx)(Z,{icon:`mdi:chevron-down`}):void 0,onClick:m.length>0?()=>f(!0):void 0}),m.length>0&&(0,C.jsx)(vv,{open:d,onClose:p,title:h,icon:`mdi:import`,options:m,current:l?.attributes.source,onChoose:e=>void u(`media_player`,`select_source`,{source:e},{entity_id:n})}),t.filter(e=>e!==s).map(e=>(0,C.jsx)(Sv,{preset:e},e.id))]})}),wv=16,Tv=U.div`
  display: flex;
  flex-direction: column;
  gap: ${W(.7)};
  padding: ${W(.8)} ${W(.9)};
  border-radius: ${W(1)};
  background: ${({theme:e})=>e.bubble.background};

  .head {
    display: flex;
    align-items: center;
    gap: ${W(.5)};
    font-size: ${W(.85)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .head .icon {
    font-size: ${W(1.3)};
  }

  .value {
    font-size: ${W(2.2)};
    font-weight: 700;
    line-height: 1;
    font-variant-numeric: tabular-nums;
  }

  .steps {
    display: grid;
    grid-template-columns: repeat(${wv}, minmax(0, 1fr));
    gap: ${W(.25)};
    height: ${W(.9)};
    cursor: pointer;
    /* The steps take the finger, or the page would swipe instead. */
    touch-action: none;
  }

  .steps[data-disabled='true'] {
    cursor: default;
  }

  .steps span {
    border-radius: ${W(.2)};
    background: ${({theme:e})=>e.bubble.header};
    transition: background 0.2s ease;
  }

  .steps span[data-lit='true'] {
    background: ${({theme:e})=>e.colors.accent};
  }

  .buttons {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: ${W(.6)};
  }

  .buttons button {
    height: ${W(3)};
    border-radius: ${W(1.5)};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${W(1.35)};
    background-color: ${({theme:e})=>e.bubble.icon};
    ${({theme:e})=>Q(e.bubble.hover,e.bubble.pressed)}
  }

  .buttons button[aria-pressed='true'] {
    color: ${({theme:e})=>e.colors.accent};
  }

  .buttons button:disabled {
    opacity: 0.35;
  }
`,Ev=(0,v.memo)(({entityId:e,volume:t})=>{let n=Y(),r=q(e),i=X(),a=S_(r?.attributes.supported_features),o=w_(r),s=(t,n)=>void i(`media_player`,t,n,{entity_id:e}),c=o&&a.volumeSet,l=xp((e,t)=>Sp(e,t,`x`),e=>c&&s(`volume_set`,{volume_level:Math.round(e*100)/100}),r?.attributes.volume_level),u=l.value??t.level??0,d=o?Math.round(u*wv):0;return(0,C.jsxs)(Tv,{children:[(0,C.jsxs)(`div`,{className:`head`,children:[(0,C.jsx)(Z,{className:`icon`,icon:uv(t.level,t.muted)}),(0,C.jsx)(`span`,{children:n(`media_volume`)})]}),(0,C.jsx)(`div`,{className:`value`,children:o?t.muted?n(`media_muted`):t.text:n(`off`)}),(0,C.jsx)(`div`,{className:`steps`,ref:c?l.ref:void 0,"data-disabled":!c,"aria-hidden":`true`,children:Array.from({length:wv},(e,t)=>(0,C.jsx)(`span`,{"data-lit":t<d},t))}),(0,C.jsxs)(`div`,{className:`buttons`,children:[(0,C.jsx)(`button`,{type:`button`,"aria-label":n(`media_volume_down`),disabled:!o||!(a.volumeStep||a.volumeSet),onClick:()=>s(`volume_down`),children:(0,C.jsx)(Z,{icon:`mdi:volume-minus`})}),(0,C.jsx)(`button`,{type:`button`,"aria-label":n(`media_mute`),"aria-pressed":t.muted,disabled:!o||!a.volumeMute,onClick:()=>s(`volume_mute`,{is_volume_muted:!t.muted}),children:(0,C.jsx)(Z,{icon:t.muted?`mdi:volume-off`:`mdi:volume-mute`})}),(0,C.jsx)(`button`,{type:`button`,"aria-label":n(`media_volume_up`),disabled:!o||!(a.volumeStep||a.volumeSet),onClick:()=>s(`volume_up`),children:(0,C.jsx)(Z,{icon:`mdi:volume-plus`})})]})]})}),Dv=.008,Ov=.008;function kv(e){let t=(0,v.useRef)(null),[n,r]=(0,v.useState)(a_);return(0,v.useEffect)(()=>{let n=t.current;if(!n||!e)return;let i=new Map,a=!1,o=e=>r(t=>l_(e(t))),s=e=>{let t=e;t.stopPropagation(),n.setPointerCapture(t.pointerId),i.set(t.pointerId,{x:t.clientX,y:t.clientY}),a=t.button===2||t.shiftKey},c=e=>{i.delete(e.pointerId)},l=e=>{let t=e,n=i.get(t.pointerId);if(!n)return;if(t.pointerType===`mouse`&&t.buttons===0)return c(e);let[r,s]=[t.clientX-n.x,t.clientY-n.y],l=[...i.entries()].find(([e])=>e!==t.pointerId)?.[1];if(l){let e=Math.hypot(n.x-l.x,n.y-l.y),i=Math.hypot(t.clientX-l.x,t.clientY-l.y);o(t=>({...t,zoom:i>0?t.zoom*(e/i):t.zoom,panX:t.panX-r/2*Ov*t.zoom,panY:t.panY+s/2*Ov*t.zoom}))}else o(a?e=>({...e,panX:e.panX-r*Ov*e.zoom,panY:e.panY+s*Ov*e.zoom}):e=>({...e,turn:e.turn-r*Dv,tilt:e.tilt+s*Dv}));i.set(t.pointerId,{x:t.clientX,y:t.clientY})},u=e=>{let t=e;t.preventDefault(),o(e=>({...e,zoom:e.zoom*Math.exp(t.deltaY*.0015)}))},d=e=>e.preventDefault();return n.addEventListener(`pointerdown`,s),n.addEventListener(`pointermove`,l),n.addEventListener(`pointerup`,c),n.addEventListener(`pointercancel`,c),n.addEventListener(`wheel`,u,{passive:!1}),n.addEventListener(`contextmenu`,d),()=>{n.removeEventListener(`pointerdown`,s),n.removeEventListener(`pointermove`,l),n.removeEventListener(`pointerup`,c),n.removeEventListener(`pointercancel`,c),n.removeEventListener(`wheel`,u),n.removeEventListener(`contextmenu`,d)}},[e]),{ref:t,view:n,moved:Object.keys(a_).some(e=>n[e]!==a_[e]),reset:()=>r(a_)}}var Av=U.figure`
  --lit: ${({theme:e})=>e.colors.accent};
  position: relative;
  margin: 0;
  display: flex;
  min-height: 0;
  padding: ${W(.6)};
  border-radius: ${W(1)};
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
    top: ${W(.7)};
    right: ${W(.7)};
    width: ${W(2.6)};
    height: ${W(2.6)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${W(1.3)};
    background-color: ${({theme:e})=>e.bubble.icon};
    ${({theme:e})=>Q(e.bubble.hover,e.bubble.pressed)}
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
`,jv=1e3,Mv=(e,t)=>{let n=p_(e,t);return[n.x*jv,n.y*jv]},Nv=e=>e.map(e=>`${e[0].toFixed(1)},${e[1].toFixed(1)}`).join(` `);function Pv(e,t){let n=$g(e).map(e=>Mv(e,t)),r=new Set;return{faces:e_.map(e=>{let t=e.corners.map(e=>n[e]);return m_(t)<=0?null:(r.add(e.name),(0,C.jsx)(`polygon`,{"data-face":e.name,points:Nv(t)},e.name))}),shown:r}}var Fv=(e,t)=>p_([e.x,e.y,e.z+e.h/2],t).depth;function Iv(e,t){let n=[0,1,2,3,4,5,6,7].map(n=>Mv([(n&1?e.max:e.min)[0],(n&2?e.max:e.min)[1],(n&4?e.max:e.min)[2]],t)),r=n.map(e=>e[0]),i=n.map(e=>e[1]);return[Math.min(...r),Math.min(...i),Math.max(...r),Math.max(...i)]}var Lv=[6,4],Rv={contain:`xMidYMid meet`,cover:`xMidYMid slice`,stretch:`none`};function zv(e,t,n,r,i){let{x:a,y:o,z:s,w:c,d:l,h:u}=Kg,[d,f]=[c*r/100,u*r/100],p=(e,n)=>Mv([a-c/2+e,o+l/2,s+u-n],t),[m,h]=Lv,g=[];for(let t=0;t<m;t++)for(let r=0;r<h;r++){let[a,o,s,l]=[t*c/m,(t+1)*c/m,r*u/h,(r+1)*u/h],[_,v,y]=[p(a,s),p(o,s),p(a,l)],b=[(v[0]-_[0])/(o-a),(v[1]-_[1])/(o-a)],x=[(y[0]-_[0])/(l-s),(y[1]-_[1])/(l-s)],S=[b[0],b[1],x[0],x[1],_[0]-b[0]*a-x[0]*s,_[1]-b[1]*a-x[1]*s],w=.004;g.push((0,C.jsxs)(`g`,{transform:`matrix(${S.join(` `)})`,children:[(0,C.jsx)(`clipPath`,{id:`${n}-cell-${t}-${r}`,children:(0,C.jsx)(`rect`,{x:a-w,y:s-w,width:o-a+w*2,height:l-s+w*2})}),(0,C.jsx)(`image`,{href:e,x:(c-d)/2,y:(u-f)/2,width:d,height:f,preserveAspectRatio:Rv[i],clipPath:`url(#${n}-cell-${t}-${r})`})]},`${t}-${r}`))}return g}function Bv(e,t){let n=new Set,r=[];return Yg(e).forEach((i,a)=>{if(!Xg(i.normal,i.points[0],t.eye))return;n.add(i.name);let o=i.points.map(e=>Mv(e,t));if(r.push((0,C.jsx)(`polygon`,{"data-face":i.name===`bottom`?`back`:i.name,points:Nv(o)},a)),i.name===`bottom`||i.name===`top`){let n=[e.x,e.y,i.points[0][2]],o=i.points.map(e=>Mv([n[0]+(e[0]-n[0])*.72,n[1]+(e[1]-n[1])*.72,n[2]],t));r.push((0,C.jsx)(`polygon`,{className:i.name===`bottom`?`driver`:`can`,points:Nv(o)},`${a}-inner`))}}),{faces:r,shown:n}}function Vv(e,t,n){let[r,i]=Mv(e,n),[a,o]=Mv([e[0]+n.right[0]*t,e[1]+n.right[1]*t,e[2]+n.right[2]*t],n);return Math.hypot(a-r,o-i)}function Hv(e,t,n,r){let{limbs:i,head:a,headRadius:o}=n,s=i.map((t,n)=>{let r=[0,1,2].map(e=>(t.from[e]+t.to[e])/2),i=Vv(r,t.radius*2,e),[a,o]=[Mv(t.from,e),Mv(t.to,e)];return{key:`limb-${n}`,depth:p_(r,e).depth,bounds:__(t),element:(0,C.jsx)(`g`,{className:`person`,children:(0,C.jsx)(`line`,{className:`limb`,x1:a[0],y1:a[1],x2:o[0],y2:o[1],strokeWidth:i})})}}),[c,l]=Mv(a,e),u=Vv(a,o,e),d=Vv(a,o*1.6,e),f=c>=i.reduce((t,n)=>t+Mv(n.from,e)[0]+Mv(n.to,e)[0],0)/(i.length*2)?1:-1;return s.push({key:`head`,depth:p_(a,e).depth,bounds:v_(a,o),element:(0,C.jsxs)(`g`,{className:`person`,children:[(0,C.jsx)(`circle`,{cx:c,cy:l,r:u,fill:`url(#${t}-head)`}),r&&(0,C.jsxs)(`g`,{className:`zz`,fontSize:d,children:[(0,C.jsx)(`text`,{x:c+f*u*1.3,y:l-u*1.1,textAnchor:`middle`,children:`z`}),(0,C.jsx)(`text`,{x:c+f*u*2.2,y:l-u*2,textAnchor:`middle`,fontSize:`1.3em`,children:`Z`})]})]})}),s}var[Uv,Wv,Gv]=[Ag.width/2,Ag.depth,Ag.height],Kv=[{key:`floor`,corners:[[-Uv,0,0],[Uv,0,0],[Uv,Wv,0],[-Uv,Wv,0]],inside:e=>e[2]>0},{key:`front`,corners:[[-Uv,0,0],[-Uv,0,Gv],[Uv,0,Gv],[Uv,0,0]],inside:e=>e[1]>0},{key:`back`,corners:[[Uv,Wv,0],[Uv,Wv,Gv],[-Uv,Wv,Gv],[-Uv,Wv,0]],inside:e=>e[1]<Wv},{key:`left`,corners:[[-Uv,0,0],[-Uv,Wv,0],[-Uv,Wv,Gv],[-Uv,0,Gv]],inside:e=>e[0]>-Uv},{key:`right`,corners:[[Uv,0,0],[Uv,0,Gv],[Uv,Wv,Gv],[Uv,Wv,0]],inside:e=>e[0]<Uv}],qv=(0,v.memo)(({layout:e,mounts:t,sofa:n,states:r,on:i,listener:a,movable:o,walls:s,screen:c,screenScale:l,screenFit:u})=>{let d=Y(),f=(0,v.useId)().replace(/:/g,``),{ref:p,view:m,moved:h,reset:g}=kv(o),_=(0,v.useMemo)(()=>u_(m),[m]),y=(0,v.useMemo)(()=>Rg(e,t),[e,t]),b=(0,v.useMemo)(()=>{let e=u_(),t=Kv.flatMap(t=>t.corners.map(t=>Mv(t,e))),n=t.map(e=>e[0]),r=t.map(e=>e[1]);return[Math.min(...n)-10,Math.min(...r)-10,Math.max(...n)-Math.min(...n)+20,Math.max(...r)-Math.min(...r)+20].map(e=>Math.round(e)).join(` `)},[]),x=e=>Mv(e,_),S=Kv.filter(e=>s||e.key===`floor`).map(e=>e.inside(_.eye)?(0,C.jsx)(`polygon`,{className:`wall`,points:Nv(e.corners.map(x)),fill:`url(#${f}-${e.key===`floor`?`floor`:`wall`})`},e.key):e.key===`floor`?null:(0,C.jsx)(`polyline`,{className:`edge`,points:Nv([e.corners[1],e.corners[2]].map(x))},e.key)),w=[];for(let e=-Uv+.6;e<Uv-.01;e+=.6)w.push([x([e,0,0]),x([e,Wv,0])]);for(let e=.6;e<Wv-.01;e+=.6)w.push([x([-Uv,e,0]),x([Uv,e,0])]);let T=[],ee=(e,t,n,r,i)=>{let{faces:a,shown:o}=Pv(n,_);T.push({key:e,depth:Fv(n,_),bounds:g_(n),element:(0,C.jsxs)(`g`,{className:`solid ${t}`,...r,children:[a,o.has(`back`)&&i]})})};ee(`screen`,`screen`,Kg,{"data-on":i},c?zv(c,_,f,l,u):null),Gg(n).forEach((e,t)=>ee(`sofa-${t}`,`sofa`,e));let E=a===`asleep`&&n!==`none`;a&&T.push(...Hv(_,f,E?f_(n):d_(),E));let te=[];for(let[e,n]of Object.entries(y)){let i=r[e]??`unknown`,a=qg(e,t),o=a===`ceiling`,{faces:s,shown:c}=o?Bv(n,_):Pv(n,_),l=!o&&c.has(`back`)?Zg[a].map(([e,t,r],i)=>(0,C.jsx)(`polygon`,{className:`driver`,points:Nv(Qg(n,`back`,e,t,r).map(x))},`driver-${i}`)):null,u=Jg.includes(e);if(i===`active`&&(n.z<1.2||o)){let t=Qg({...n,z:0,h:0,d:0,yaw:0,pitch:0},`top`,.5,0,.6/n.w,28).map(x);te.push((0,C.jsx)(`polygon`,{points:Nv(t),fill:`url(#${f}-pool)`},e))}let[p,m]=[x([n.x,n.y,0]),x([n.x,n.y,n.z])];T.push({key:e,depth:Fv(n,_),bounds:u?{...g_(n),min:[g_(n).min[0],g_(n).min[1],0]}:g_(n),element:(0,C.jsxs)(`g`,{className:`speaker`,"data-state":i,"data-tip":`${d(`speaker_${e}`)} · ${d(`speaker_${i}`)}`,filter:i===`active`?`url(#${f}-glow)`:void 0,children:[u&&(0,C.jsx)(`line`,{className:`stand`,x1:p[0],y1:p[1],x2:m[0],y2:m[1]}),s,l]})})}let D=b_(T.map(e=>({bounds:e.bounds,depth:e.depth,rect:Iv(e.bounds,_)})),_.eye).map(e=>T[e]);return(0,C.jsxs)(Av,{"data-movable":o,children:[(0,C.jsxs)(`svg`,{ref:p,viewBox:b,role:`img`,"aria-label":d(`media_speakers`),style:{"--screen":`url(#${f}-screen)`},children:[(0,C.jsxs)(`defs`,{children:[(0,C.jsxs)(`linearGradient`,{id:`${f}-wall`,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[(0,C.jsx)(`stop`,{offset:`0`,stopColor:`#16283a`,stopOpacity:`0.9`}),(0,C.jsx)(`stop`,{offset:`1`,stopColor:`#0b1520`,stopOpacity:`0.9`})]}),(0,C.jsxs)(`radialGradient`,{id:`${f}-floor`,cx:`0.5`,cy:`0.45`,r:`0.7`,children:[(0,C.jsx)(`stop`,{offset:`0`,stopColor:`#14222f`}),(0,C.jsx)(`stop`,{offset:`1`,stopColor:`#070c12`})]}),(0,C.jsxs)(`radialGradient`,{id:`${f}-pool`,children:[(0,C.jsx)(`stop`,{offset:`0`,stopColor:`var(--lit)`,stopOpacity:`0.35`}),(0,C.jsx)(`stop`,{offset:`1`,stopColor:`var(--lit)`,stopOpacity:`0`})]}),(0,C.jsxs)(`radialGradient`,{id:`${f}-head`,cx:`0.38`,cy:`0.32`,r:`0.75`,children:[(0,C.jsx)(`stop`,{offset:`0`,stopColor:`#b4c2d4`}),(0,C.jsx)(`stop`,{offset:`1`,stopColor:`#7788a0`})]}),(0,C.jsxs)(`linearGradient`,{id:`${f}-screen`,x1:`0`,y1:`0`,x2:`1`,y2:`1`,children:[(0,C.jsx)(`stop`,{offset:`0`,stopColor:`#12314a`}),(0,C.jsx)(`stop`,{offset:`1`,stopColor:`#05101a`})]}),(0,C.jsxs)(`filter`,{id:`${f}-glow`,x:`-60%`,y:`-60%`,width:`220%`,height:`220%`,children:[(0,C.jsx)(`feGaussianBlur`,{in:`SourceGraphic`,stdDeviation:`7`,result:`blur`}),(0,C.jsxs)(`feMerge`,{children:[(0,C.jsx)(`feMergeNode`,{in:`blur`}),(0,C.jsx)(`feMergeNode`,{in:`blur`}),(0,C.jsx)(`feMergeNode`,{in:`blur`}),(0,C.jsx)(`feMergeNode`,{in:`SourceGraphic`})]})]})]}),S,_.eye[2]>0&&w.map(([e,t],n)=>(0,C.jsx)(`line`,{className:`grid`,x1:e[0],y1:e[1],x2:t[0],y2:t[1]},n)),te,D.map(e=>(0,C.jsx)(`g`,{children:e.element},e.key))]}),h&&(0,C.jsx)(`button`,{type:`button`,className:`reset`,"aria-label":d(`media_view_reset`),"data-tip":d(`media_view_reset`),onClick:g,children:(0,C.jsx)(Z,{icon:`mdi:camera-retake-outline`})})]})}),Jv=e=>Symbol.iterator in e,Yv=e=>`entries`in e,Xv=(e,t)=>{let n=e instanceof Map?e:new Map(e.entries()),r=t instanceof Map?t:new Map(t.entries());if(n.size!==r.size)return!1;for(let[e,t]of n)if(!r.has(e)||!Object.is(t,r.get(e)))return!1;return!0},Zv=(e,t)=>{let n=e[Symbol.iterator](),r=t[Symbol.iterator](),i=n.next(),a=r.next();for(;!i.done&&!a.done;){if(!Object.is(i.value,a.value))return!1;i=n.next(),a=r.next()}return!!i.done&&!!a.done};function Qv(e,t){return Object.is(e,t)?!0:typeof e!=`object`||!e||typeof t!=`object`||!t||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)?!1:Jv(e)&&Jv(t)?Yv(e)&&Yv(t)?Xv(e,t):Zv(e,t):Xv({entries:()=>Object.entries(e)},{entries:()=>Object.entries(t)})}function $v(e){let t=v.useRef(void 0);return n=>{let r=e(n);return Qv(t.current,r)?t.current:t.current=r}}function ey(e,t){let n=[],r=new Set;for(let i of e){let e=t[i];if(!e)continue;let a=null;if(e.platform===`webostv`&&i.startsWith(`media_player.`)&&(a={player:i,kind:`webos`,entity:i}),e.platform===`androidtv_remote`){let n=i.startsWith(`remote.`)?i:Object.values(t).find(t=>t?.device_id===e.device_id&&t?.platform===`androidtv_remote`&&t.entity_id.startsWith(`remote.`))?.entity_id;n&&(a={player:i,kind:`android`,entity:n})}a&&!r.has(a.entity)&&(r.add(a.entity),n.push(a))}return n}var ty={up:`DPAD_UP`,down:`DPAD_DOWN`,left:`DPAD_LEFT`,right:`DPAD_RIGHT`,ok:`DPAD_CENTER`,back:`BACK`,home:`HOME`,menu:`MENU`,playPause:`MEDIA_PLAY_PAUSE`},ny={up:`UP`,down:`DOWN`,left:`LEFT`,right:`RIGHT`,ok:`ENTER`,back:`BACK`,home:`HOME`,menu:`MENU`};function ry(e,t){return e.kind===`android`?{domain:`remote`,service:`send_command`,data:{command:ty[t]},entity:e.entity}:t===`playPause`?{domain:`media_player`,service:`media_play_pause`,data:{},entity:e.entity}:{domain:`webostv`,service:`button`,data:{button:ny[t]},entity:e.entity}}var iy=[`off`,`standby`,`unavailable`,`unknown`];function ay(e){let t=String(e.attributes.app_id??``),n=String(e.attributes.source??``);return/^com\.webos\.app\.(hdmi|externalinput|composite|component)/i.test(t)||/^(hdmi|av|component|composite)\b/i.test(n)}function oy(e,t,n){let r=e=>{let t=n[e.player];return!!t&&!iy.includes(t.state)},i=e.find(e=>e.player===t&&r(e));return i&&!(i.kind===`webos`&&ay(n[i.player]))?i:e.find(e=>e.kind===`webos`&&r(e)&&!ay(n[e.player]))??e.find(e=>e.kind===`android`&&r(e))}function sy(e){let t=(0,v.useMemo)(()=>[...new Set([...e.players,...e.devices.map(e=>e.entity),e.power].filter(Boolean))],[e]),n=L(e=>JSON.stringify(ey(t,e.entitiesRegistryDisplay)));return(0,v.useMemo)(()=>JSON.parse(n),[n])}var cy=U.div`
  /* The pad, and its keys in two pairs beside it: low enough to fit under the volume. */
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${W(1.2)};
  padding: ${W(.8)};
  border-radius: ${W(1)};
  background: ${({theme:e})=>e.bubble.background};

  button {
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    font-size: ${W(1.5)};
    ${({theme:e})=>Q(e.bubble.hover,e.bubble.pressed)}
  }

  button:disabled {
    opacity: 0.35;
  }

  /* The pad: a ring of four arrows round OK, as a remote has it. */
  .pad {
    position: relative;
    flex: none;
    width: ${W(10.4)};
    height: ${W(10.4)};
    border-radius: 50%;
    background: ${({theme:e})=>e.bubble.icon};
  }

  .pad button {
    position: absolute;
    width: ${W(3.2)};
    height: ${W(3.2)};
    background-color: transparent;
    font-size: ${W(1.6)};
  }

  .pad .up {
    top: ${W(.2)};
    left: 50%;
    transform: translateX(-50%);
  }

  .pad .down {
    bottom: ${W(.2)};
    left: 50%;
    transform: translateX(-50%);
  }

  .pad .left {
    left: ${W(.2)};
    top: 50%;
    transform: translateY(-50%);
  }

  .pad .right {
    right: ${W(.2)};
    top: 50%;
    transform: translateY(-50%);
  }

  .pad .ok {
    left: 50%;
    top: 50%;
    width: ${W(3.9)};
    height: ${W(3.9)};
    transform: translate(-50%, -50%);
    font-size: ${W(1.1)};
    font-weight: 700;
    background-color: ${({theme:e})=>e.bubble.icon};
    box-shadow: inset 0 0 0 2px ${({theme:e})=>e.bubble.header};
  }

  .row {
    display: grid;
    grid-template-columns: repeat(2, auto);
    gap: ${W(.6)};
  }

  .row button {
    width: ${W(3.6)};
    height: ${W(3.6)};
    font-size: ${W(1.35)};
    background-color: ${({theme:e})=>e.bubble.icon};
  }
`,ly=(0,v.memo)(({config:e,activeId:t})=>{let n=Y(),r=sy(e),i=L($v(e=>r.map(t=>e.entities[t.player]))),a=Object.fromEntries(r.map((e,t)=>[e.player,i[t]])),o=oy(r,t,a),s=X();if(!o)return null;let c=e.devices.find(e=>e.entity===o.player)?.name||a[o.player]?.attributes.friendly_name||o.player,l=e=>{let t=ry(o,e);s(t.domain,t.service,t.data,{entity_id:t.entity})},u=(e,t,n,r)=>(0,C.jsx)(`button`,{type:`button`,className:r,"aria-label":n,"data-tip":n,onClick:()=>l(e),children:e===`ok`?`OK`:(0,C.jsx)(Z,{icon:t})});return(0,C.jsxs)(`section`,{children:[(0,C.jsxs)(`h3`,{children:[n(`remote`),` · `,c]}),(0,C.jsxs)(cy,{children:[(0,C.jsxs)(`div`,{className:`pad`,children:[u(`up`,`mdi:chevron-up`,n(`remote_up`),`up`),u(`left`,`mdi:chevron-left`,n(`remote_left`),`left`),u(`ok`,``,`OK`,`ok`),u(`right`,`mdi:chevron-right`,n(`remote_right`),`right`),u(`down`,`mdi:chevron-down`,n(`remote_down`),`down`)]}),(0,C.jsxs)(`div`,{className:`row`,children:[u(`back`,`mdi:arrow-u-left-top`,n(`remote_back`)),u(`home`,`mdi:home`,n(`remote_home`)),u(`menu`,`mdi:menu`,n(`remote_menu`)),u(`playPause`,`mdi:play-pause`,n(`media_play`))]})]})]})});function uy(e){return L(t=>D_(e,t.entities))}function dy(e,t=[]){let n=q(e&&!t.includes(e)?e:void 0),r=od(),i=T_(n?.attributes);if(i)return i.startsWith(`/`)&&r?r(i):i}function fy(e){let t=L(t=>JSON.stringify(U_(e,t.entitiesRegistryDisplay,t.devices)));return(0,v.useMemo)(()=>JSON.parse(t),[t])}var py=e=>{let t=e?.trim();return t&&![`unknown`,`unavailable`,`none`].includes(t.toLowerCase())?t:void 0};function my(e,t,n,r,i=``){let a=J(),o=q(e||void 0),s=L(t=>t.entitiesRegistryDisplay[e]?.platform),c=fy(e),l=q(c.volume),u=q(c.modeInfo),d=q(c.soundMode),f=q(n||void 0),p=q(r||c.format),m=q(c.decoder),h=q(c.signal),g=q(c.sampleRate),_=q(i||c.subOutput),v=q(c.inputChannels),y=o?.attributes??{},b=Number(y.volume_level),x=y.volume_level===void 0||!Number.isFinite(b)?null:b,S=Number(py(l?.state)),C=`–`;t!==`percent`&&Number.isFinite(S)?C=`${hf(S,a,1)} dB`:x!==null&&j_(t,s)?C=`${hf(M_(x),a,1)} dB`:x!==null&&(C=`${Math.round(x*100)} %`);let w=py(f?.state)??py(u?.state)??y.sound_mode_raw??y.sound_mode??py(d?.state);return{on:w_(o),volume:{level:x,text:C,muted:y.is_volume_muted===!0},mode:w,format:py(p?.state),decoder:py(m?.state),signal:/[a-z]/i.test(h?.state??``)?py(h?.state):void 0,sampleRate:py(g?.state),subOutput:_?.state===`on`||_?.state!==`off`&&void 0,inputLayout:hy(v?.state)}}var hy=e=>/^\d+\.\d+(\.\d+)?/.test(e?.trim()??``)?e.trim():void 0;function gy(e){let t=fy(e),n=q(t.videoIn),r=q(t.videoOut),i=q(t.hdrIn),a=q(t.hdrOut),o=q(t.colorIn),s=q(t.colorOut),c=q(t.depthIn),l=q(t.depthOut),u=(e,t,n,r)=>({signal:q_(e),hdr:Y_(t),hdrKind:J_(t),color:G_(n),depth:K_(r)});return{input:u(n?.state,i?.state,o?.state,c?.state),output:u(r?.state,a?.state,s?.state,l?.state)}}var _y=new URL(`background-D0ndr4z6.jpg`,import.meta.url).href,vy=`media-source://`,yy=604800,by=216e5;function xy(e){return Sy(e,_y)}function Sy(e,t){let n=rd(),r=od(),[i,a]=(0,v.useState)(null),o=e.startsWith(vy);return(0,v.useEffect)(()=>{if(!o||!n)return;let t=!0,r=()=>n.sendMessagePromise({type:`media_source/resolve_media`,media_content_id:e,expires:yy}).then(n=>t&&a({id:e,url:n.url})).catch(n=>{console.warn(`Better Wall Dashboard: picture not found`,e,n),t&&a({id:e,url:``})});r();let i=window.setInterval(r,by);return()=>{t=!1,window.clearInterval(i)}},[e,o,n]),e?o?i?.id===e?i.url?r(i.url):t:``:e.startsWith(`/`)?r(e):e:t}var Cy=U.div`
  flex: 1 1 auto;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  gap: ${W(1)};
  min-height: 0;

  h3 {
    margin: 0 0 ${W(.5)};
    font-size: ${W(1.05)};
    font-weight: 600;
    color: ${({theme:e})=>e.text.secondary};
  }

  .middle {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: ${W(1.2)};
    min-height: 0;
  }

  &[data-room='true'] .middle {
    grid-template-columns: minmax(${W(20)}, 1fr) minmax(0, 2fr) minmax(${W(20)}, 1fr);
  }

  /* A column that still runs long on a short screen gives way by itself, unseen. */
  .column {
    display: flex;
    flex-direction: column;
    gap: ${W(.9)};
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
    gap: ${W(.6)};
  }

  /* Asked how wide it came out, in units (see the query below). */
  .playing {
    container-type: inline-size;
    font-size: ${W(1)};
    padding: ${W(.9)} ${W(1.1)};
    border-radius: ${W(1)};
    background: ${({theme:e})=>e.bubble.background};
  }

  /* The track's art and words at the left, its time to their right, and
     the controls under that. */
  .bar {
    display: grid;
    grid-template-columns: minmax(${W(18)}, 1fr) minmax(0, 3fr);
    grid-template-rows: auto auto;
    column-gap: ${W(1.4)};
    row-gap: ${W(.7)};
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
    gap: ${W(.9)};
    min-width: 0;
  }

  .now img,
  .now .placeholder {
    flex: none;
    width: ${W(5.6)};
    height: ${W(5.6)};
    border-radius: ${W(.8)};
    object-fit: cover;
    background: ${({theme:e})=>e.bubble.icon};
  }

  .now .placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${W(2)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .now .text {
    display: flex;
    flex-direction: column;
    gap: ${W(.15)};
    min-width: 0;
  }

  .now .text > span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .now .app {
    font-size: ${W(.85)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .now .title {
    font-size: ${W(1.2)};
    font-weight: 700;
  }

  .times {
    font-size: ${W(.9)};
  }

  .now .artist {
    font-size: ${W(.95)};
    color: ${({theme:e})=>e.text.secondary};
  }
`,wy=(e,t)=>{let[n,r]=ld(t);e(n,r,void 0,{entity_id:t})},Ty=({item:e,info:t})=>{let n=Y(),r=B(),i=q(e.entity||void 0),a=X();if(!i)return null;let o=w_(i),s=Tf(i.state);return(0,C.jsx)(bp,{name:e.name||i.attributes.friendly_name||e.entity,state:s?n(s):[n(o?`on`:`off`),o?t:void 0].filter(Boolean).join(` · `),icon:e.icon||i.attributes.icon||sd(e.entity),iconColor:o?r.colors.success:void 0,active:o,lit:o,onClick:()=>wy(a,e.entity)})},Ey=({item:e})=>{let t=Y(),n=q(e.entity||void 0),r=X(),[i,a]=(0,v.useState)(!1),o=(0,v.useCallback)(()=>a(!1),[]);if(!n)return null;let s=Array.isArray(n.attributes.options)?n.attributes.options:[],c=Tf(n.state),l=e.name||n.attributes.friendly_name||e.entity,u=e.icon||n.attributes.icon||`mdi:format-list-bulleted`;return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(bp,{name:l,state:c?t(c):n.state,icon:u,trailing:(0,C.jsx)(Z,{icon:`mdi:chevron-down`}),onClick:c?void 0:()=>a(!0)}),(0,C.jsx)(vv,{open:i,onClose:o,title:l,icon:u,options:s,current:n.state,onChoose:t=>void r(e.entity.split(`.`)[0],`select_option`,{option:t},{entity_id:e.entity})})]})},Dy=U.div`
  position: relative;
  min-width: 0;

  > button:first-child {
    padding-right: ${W(3.6)};
  }

  > .split {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    width: ${W(3.6)};
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    border: 0;
    border-left: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 0 ${W(1.7)} ${W(1.7)} 0;
    background: none;
    color: ${({theme:e})=>e.text.secondary};
    font-size: ${W(1.2)};
    cursor: pointer;
    ${({theme:e})=>Q(e.bubble.hover,e.bubble.pressed)}
  }
`,Oy=({device:e})=>{let t=Y(),n=q(e.entity||void 0),r=q(e.info||void 0),i=X(),[a,o]=(0,v.useState)(!1),s=(0,v.useCallback)(()=>o(!1),[]),c=r&&![`unknown`,`unavailable`].includes(r.state)?r.state:cv(n),l=Array.isArray(n?.attributes.source_list)?n.attributes.source_list:[];if(!e.sources||!n||l.length===0||Tf(n.state))return(0,C.jsx)(Ty,{item:e,info:c});let u=e.name||n.attributes.friendly_name||e.entity;return(0,C.jsxs)(Dy,{children:[(0,C.jsx)(Ty,{item:e,info:c}),(0,C.jsx)(`button`,{type:`button`,className:`split`,"aria-label":t(`media_sources`),"data-tip":t(`media_sources`),onClick:()=>o(!0),children:(0,C.jsx)(Z,{icon:`mdi:chevron-down`})}),(0,C.jsx)(vv,{open:a,onClose:s,title:u,icon:`mdi:import`,options:l,current:n.attributes.source,onChoose:t=>void i(`media_player`,`select_source`,{source:t},{entity_id:e.entity})})]})},ky=({entityId:e,text:t})=>{let n=Y(),r=B(),i=q(e),a=X();if(!i)return null;let o=i.state===`on`,s=Tf(i.state);return(0,C.jsx)(bp,{name:n(`media_night`),state:s?n(s):t||n(o?`on`:`off`),icon:i.attributes.icon||`mdi:weather-night`,iconColor:o?r.colors.accent:void 0,active:o,lit:o,onClick:()=>wy(a,e)})},Ay=e=>/dolby/i.test(e??``)?`mdi:dolby`:/stereo|direct/i.test(e??``)?`mdi:surround-sound-2-0`:`mdi:surround-sound`,jy=(e,t)=>Tg(e)?Eg(t)??wg(e):e,My=({audio:e,states:t})=>{let n=Y(),r=J(),i=[{icon:Ay(e.mode),label:n(`media_sound_mode`),value:jy(e.mode,t)},{icon:`mdi:speaker-multiple`,label:n(`media_source_channels`),value:e.inputLayout??wg(e.format)},{icon:`mdi:chip`,label:n(`media_decoder`),value:e.decoder},{icon:`mdi:video-input-hdmi`,label:n(`media_input_signal`),value:e.signal},{icon:`mdi:waveform`,label:n(`media_sample_rate`),value:lv(e.sampleRate,r)}];return(0,C.jsx)(Ym,{children:i.filter(e=>e.value).map(e=>(0,C.jsxs)(`div`,{style:{gridColumn:`1 / -1`},children:[(0,C.jsx)(Z,{className:`icon`,icon:e.icon}),(0,C.jsx)(`span`,{className:`label`,children:e.label}),(0,C.jsx)(`span`,{className:`value`,children:e.value})]},e.label))})},Ny=(e,t)=>e&&t&&e!==t?`${e} → ${t}`:e??t,Py=e=>e.input.hdrKind===`dolby_vision`||e.output.hdrKind===`dolby_vision`?`mdi:dolby`:`mdi:hdr`,Fy=({video:e})=>{let t=Y(),n=[{icon:`mdi:video-input-hdmi`,label:t(`media_video_input`),value:e.input.signal},{icon:`mdi:television`,label:t(`media_video_output`),value:e.output.signal},{icon:Py(e),label:t(`media_hdr`),value:Ny(e.input.hdr,e.output.hdr)},{icon:`mdi:palette`,label:t(`media_color_format`),value:Ny(e.input.color,e.output.color)},{icon:`mdi:gradient-horizontal`,label:t(`media_bit_depth`),value:Ny(e.input.depth,e.output.depth)}].filter(e=>e.value);return n.length===0?null:(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h3`,{children:t(`media_video_info`)}),(0,C.jsx)(Ym,{children:n.map(e=>(0,C.jsxs)(`div`,{style:{gridColumn:`1 / -1`},children:[(0,C.jsx)(Z,{className:`icon`,icon:e.icon}),(0,C.jsx)(`span`,{className:`label`,children:e.label}),(0,C.jsx)(`span`,{className:`value`,children:e.value})]},e.label))})]})},Iy=({activeId:e,noArt:t})=>{let n=Y(),r=q(e),i=w_(r),a=dy(i?e:void 0,t),[o,s]=(0,v.useState)(null),c=r?.attributes??{},l=Tf(r?.state),u=i?c.media_title??cv(r)??n(`media_nothing`):n(l||`off`),d=[c.media_artist??c.media_series_title,c.media_album_name].filter(Boolean).join(` · `);return(0,C.jsx)(`section`,{className:`playing`,"aria-label":n(`media_now_playing`),children:(0,C.jsxs)(`div`,{className:`bar`,children:[(0,C.jsxs)(`div`,{className:`now`,children:[a&&a!==o?(0,C.jsx)(`img`,{src:a,alt:``,onError:()=>s(a)}):(0,C.jsx)(`span`,{className:`placeholder`,children:(0,C.jsx)(Z,{icon:`mdi:music`})}),(0,C.jsxs)(`div`,{className:`text`,children:[(0,C.jsx)(`span`,{className:`app`,children:cv(r)??c.friendly_name}),(0,C.jsx)(`span`,{className:`title`,children:u}),i&&d&&(0,C.jsx)(`span`,{className:`artist`,children:d})]})]}),(0,C.jsxs)(`div`,{className:`transport`,children:[(0,C.jsx)(gv,{entityId:i?e:void 0,seekable:!0,inline:!0}),(0,C.jsx)(mv,{entityId:e,full:!0,large:!0})]})]})})},Ly=({config:e,activeId:t})=>{let n=Y(),r=my(e.volume,e.volumeUnit,e.modeEntity,e.formatEntity,e.subOutput),i=gy(e.volume),a=[...L(t=>e.switches.filter(e=>t.entities[e.entity]?.state===`off`).flatMap(e=>e.subs).join(` `)).split(` `).filter(Boolean),...r.subOutput===!1?_g:[]],o=e.layout?Og(e.layout,r,a):{},s=L(t=>e.more.filter(e=>e.shownWhile&&!w_(t.entities[e.shownWhile])).map(e=>e.id).join(` `)),c=e.more.filter(e=>!s.split(` `).includes(e.id)),l=q(e.tvEntity||void 0),u=e.tvEntity?w_(l):r.on,d=dy(e.screen===`art`&&u?t:void 0,e.noArt),f=Sy(e.screen===`image`?e.screenImage:``,``),p=u?e.screen===`art`?d:e.screen===`image`?f:void 0:void 0;return(0,C.jsxs)(Cy,{"data-room":e.layout!==null,children:[(0,C.jsx)(Cv,{activeId:t,presets:e.presets,inputsOf:e.main}),(0,C.jsxs)(`div`,{className:`middle`,children:[(0,C.jsxs)(`div`,{className:`column`,children:[r.on&&(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h3`,{children:n(`media_audio_info`)}),(0,C.jsx)(My,{audio:r,states:o})]}),e.volume&&(0,C.jsx)(Ev,{entityId:e.volume,volume:r.volume}),e.night&&(0,C.jsx)(ky,{entityId:e.night,text:e.nightText}),(0,C.jsx)(ly,{config:e,activeId:t})]}),e.layout&&(0,C.jsxs)(`div`,{className:`column room`,children:[(0,C.jsx)(`h3`,{children:n(`media_speakers`)}),(0,C.jsx)(qv,{layout:e.layout,mounts:e.mounts,sofa:e.sofa,states:o,on:u,listener:e.listener?e.sleeps&&!r.on&&!u?`asleep`:`awake`:null,screenScale:e.screenScale,screenFit:e.screenFit,movable:e.roomMovable,walls:e.walls,screen:p||void 0})]}),(0,C.jsxs)(`div`,{className:`column`,children:[r.on&&(0,C.jsx)(Fy,{video:i}),e.devices.length>0&&(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h3`,{children:n(`media_devices`)}),(0,C.jsx)(`div`,{className:`bubbles`,children:e.devices.map(e=>(0,C.jsx)(Oy,{device:e},e.id))})]}),e.switches.length>0&&(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h3`,{children:e.switchesTitle||n(`media_switches`)}),(0,C.jsx)(`div`,{className:`bubbles`,children:e.switches.map(e=>(0,C.jsx)(Ty,{item:e},e.id))})]}),(e.extra.entity||c.length>0)&&(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h3`,{children:e.extra.title||n(`media_extra_heading`)}),(0,C.jsxs)(`div`,{className:`bubbles`,children:[e.extra.entity&&(0,C.jsx)(Ty,{item:{id:`extra`,entity:e.extra.entity,name:e.extra.name,icon:e.extra.icon,subs:[]}}),c.map(e=>/^(input_)?select\./.test(e.entity)?(0,C.jsx)(Ey,{item:e},e.id):(0,C.jsx)(Ty,{item:{...e,subs:[]}},e.id))]})]})]})]}),(0,C.jsx)(Iy,{activeId:t,noArt:e.noArt})]})},Ry=U.button`
  width: ${W(3.4)};
  height: ${W(3.4)};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${W(1.6)};
  ${({theme:e})=>Q(e.bubble.background,e.bubble.pressed)}

  &[aria-pressed='true'] {
    color: ${({theme:e})=>e.colors.accent};
  }
`,zy=({entityId:e})=>{let t=Y(),n=q(e||void 0),r=X();return n?(0,C.jsx)(Ry,{type:`button`,"aria-label":t(`media_power`),"data-tip":t(`media_power`),"aria-pressed":w_(n),onClick:()=>wy(r,e),children:(0,C.jsx)(Z,{icon:`mdi:power`})}):null},By=(0,v.memo)(({open:e,onClose:t,config:n,activeId:r,name:i})=>{let a=B(),o=q(r),s=w_(o)?[cv(o),o?.attributes.media_title].filter(Boolean).join(` · `):void 0;return(0,C.jsx)(pp,{open:e,onClose:t,title:i,subtitle:s,icon:`mdi:multimedia`,iconColor:a.colors.accent,full:!0,fixedBody:!0,actions:(0,C.jsx)(zy,{entityId:n.power}),children:(0,C.jsx)(Ly,{config:n,activeId:r})})}),Vy=U(Mf)`
  /* Asked how big it came out, in units (one to the em): see the end. */
  container-type: size;
  font-size: ${W(1)};
  cursor: pointer;
  ${({theme:e})=>Df(e.bubble.hover)}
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
    gap: ${W(.6)};
    height: 100%;
    padding: ${W(.8)};
    box-sizing: border-box;
  }

  .top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${W(.5)};
  }

  /* The cover tile's round head button, in the accent while on. */
  .power {
    flex: none;
    width: ${W(2.8)};
    height: ${W(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${W(1.35)};
    background-color: rgba(0, 0, 0, 0.3);
    box-shadow: inset 0 0 0 1px ${({theme:e})=>e.bubble.header};
    ${({theme:e})=>Q(e.bubble.hover,e.bubble.pressed)}
  }

  .power[aria-pressed='true'] {
    color: ${({theme:e})=>e.colors.accent};
  }

  .right {
    display: flex;
    align-items: center;
    gap: ${W(.5)};
    min-width: 0;
  }

  .volume {
    display: flex;
    align-items: center;
    gap: ${W(.45)};
    height: ${W(2.8)};
    padding: 0 ${W(1)} 0 ${W(.8)};
    border-radius: ${W(1.4)};
    font-size: ${W(.95)};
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
    height: ${W(2.8)};
    padding: 0 ${W(.8)};
    border-radius: ${W(1.4)};
    font-size: ${W(.85)};
    font-weight: 700;
    letter-spacing: 0.02em;
    white-space: nowrap;
    background-color: rgba(0, 0, 0, 0.3);
    box-shadow: inset 0 0 0 1px ${({theme:e})=>e.bubble.header};
  }

  .volume .speaker {
    font-size: ${W(1.2)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .info {
    margin-top: auto;
    display: flex;
    flex-direction: column;
    gap: ${W(.3)};
    min-width: 0;
    text-shadow: 0 1px ${W(.4)} rgba(0, 0, 0, 0.5);
  }

  .info > span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* Name over state, as every other tile has them. */
  .title {
    font-size: ${W(1.05)};
    font-weight: 600;
  }

  .status {
    font-size: ${W(.95)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .album {
    font-size: ${W(.85)};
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
      gap: ${W(.45)};
    }

    .info {
      gap: ${W(.15)};
    }

    .controls .main {
      width: ${W(2.8)};
      height: ${W(2.8)};
      font-size: ${W(1.35)};
    }
  }

  /* Smaller still, a row of a small cell: everything a size down. */
  @container (height < 9.5em) {
    .body {
      padding: ${W(.6)};
      gap: ${W(.3)};
    }

    .power,
    .volume,
    .hdr {
      height: ${W(2.2)};
    }

    .power {
      width: ${W(2.2)};
      font-size: ${W(1.1)};
    }

    .controls button,
    .controls .main {
      height: ${W(2.2)};
      font-size: ${W(1.1)};
    }

    .controls .main {
      width: ${W(2.2)};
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
      padding: 0 ${W(.7)};
    }

    /* What the picture is, while it is more than plain: "Dolby Vision", "HDR10". */
    .hdr {
      display: flex;
      align-items: center;
      height: ${W(2.8)};
      padding: 0 ${W(.8)};
      border-radius: ${W(1.4)};
      font-size: ${W(.85)};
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
`,Hy=({extra:e})=>{let t=q(e.entity),n=X(),r=e.name||t?.attributes.friendly_name||e.entity;return(0,C.jsx)(`button`,{type:`button`,className:`power`,"aria-label":r,"data-tip":r,"aria-pressed":t?.state===`on`,disabled:!t||t.state===`unavailable`,onClick:()=>{let[t,r]=kg(e.entity);n(t,r,void 0,{entity_id:e.entity})},children:(0,C.jsx)(Z,{icon:e.icon||t?.attributes.icon||sd(e.entity)})})},Uy=(0,v.memo)(({tile:e})=>{let t=Y(),n=B(),r=X(),i=(0,v.useMemo)(()=>Q_(e.entity,e.options),[e.entity,e.options]),a=uy(i.players),o=q(a),s=q(e.entity||void 0),c=q(i.power||void 0),l=dy(w_(o)?a:void 0,i.noArt),u=my(i.volume,i.volumeUnit,i.modeEntity,i.formatEntity),d=gy(i.volume),f=u.on?d.output.hdr??d.input.hdr:void 0,[p,m]=(0,v.useState)(!1),[h,g]=(0,v.useState)(null),_=()=>{if(!i.power)return;let[e,t]=ld(i.power);r(e,t,void 0,{entity_id:i.power})},y=Pf(_,()=>m(!0)),b=o?.attributes??{},x=e.name||s?.attributes.friendly_name||e.entity,S=w_(o),w=cv(o),T=b.friendly_name??x,ee=b.media_title,E=b.media_artist??b.media_series_title,te=Tf(o?.state),D=S?ee??w??t(`media_nothing`):x,ne=S?[E,ee?w??T:T].filter(Boolean).join(` · `):t(s?te||`off`:`not_found`),re=w_(c)||c?.state===`on`;return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(Vy,{"data-on":S,"data-press":!0,style:{"--on-color":n.colors.accent},role:`button`,tabIndex:0,"aria-label":x,onClick:e=>{s&&!Yd(e,`button`)&&y()},onKeyDown:e=>{!s||e.target!==e.currentTarget||e.key!==`Enter`&&e.key!==` `||(e.preventDefault(),m(!0))},children:[l&&l!==h&&(0,C.jsx)(`img`,{className:`art`,src:l,alt:``,onError:()=>g(l)}),l&&l!==h&&(0,C.jsx)(`div`,{className:`shade`}),(0,C.jsxs)(`div`,{className:`body`,children:[(0,C.jsxs)(`div`,{className:`top`,children:[(0,C.jsx)(`button`,{type:`button`,className:`power`,"aria-label":t(`media_power`),"data-tip":t(`media_power`),"aria-pressed":re,disabled:!c,onClick:_,children:(0,C.jsx)(Z,{icon:`mdi:power`})}),(0,C.jsxs)(`span`,{className:`right`,children:[i.extra.entity&&(0,C.jsx)(Hy,{extra:i.extra}),f&&(0,C.jsx)(`span`,{className:`hdr`,"data-tip":t(`media_hdr`),children:f}),u.volume.level!==null&&(0,C.jsxs)(`span`,{className:`volume`,"data-tip":t(`media_volume`),children:[(0,C.jsx)(Z,{className:`speaker`,icon:uv(u.volume.level,u.volume.muted)}),u.on?u.volume.muted?t(`media_muted`):u.volume.text:t(`off`)]})]})]}),(0,C.jsxs)(`div`,{className:`info`,children:[(0,C.jsx)(`span`,{className:`title`,children:D}),(0,C.jsx)(`span`,{className:`status`,children:ne}),S&&typeof b.media_album_name==`string`&&(0,C.jsx)(`span`,{className:`album`,children:b.media_album_name})]}),(0,C.jsx)(gv,{className:`timeline`,entityId:S?a:void 0}),(S||!i.hideControlsOff)&&(0,C.jsx)(mv,{className:`controls`,entityId:a})]})]}),s&&(0,C.jsx)(By,{open:p,onClose:()=>m(!1),config:i,activeId:a,name:x})]})}),Wy=4e3;function Gy(e,t=!0){let[n,r]=(0,v.useState)(!1);return(0,v.useEffect)(()=>{if(!n)return;let e=window.setTimeout(()=>r(!1),Wy);return()=>window.clearTimeout(e)},[n]),{armed:n,press:()=>{if(t&&!n){r(!0);return}r(!1),e()}}}var Ky=`fermax_blue`,qy=12e4,Jy={connection:`binary_sensor:connection`,wifi:`sensor:wifi_signal`,lastCall:`sensor:last_call`,lastOpening:`sensor:last_opening`,doorbell:`event:doorbell`,preview:`button:camera_preview`,videoSource:`button:video_source`,f1:`button:f1`,callGuard:`button:call_guard`,dnd:`switch:dnd`,notifications:`switch:notifications`,photoCaller:`switch:photo_caller`,ringPreview:`switch:ring_preview`};function Yy(e,t){let n=t[e];if(!n?.device_id||n.platform!==`fermax_blue`)return null;let r={camera:e,doors:[]};for(let e of Object.values(t)){if(e.device_id!==n.device_id||e.platform!==`fermax_blue`)continue;let t=`${e.entity_id.split(`.`)[0]}:${e.translation_key}`;if(t===`button:open_door`){r.doors.push(e.entity_id);continue}let i=Object.keys(Jy).find(e=>Jy[e]===t);i&&(r[i]=e.entity_id)}return r.doors.sort(),r}function Xy(e){if(!e)return null;let t=Date.parse(e);return Number.isNaN(t)?null:new Date(t)}function Zy(e,t,n){let r=Xy(e);return r!==null&&t-r.getTime()>=-5e3&&t-r.getTime()<n}function Qy(e,t){return Zy(e,t,qy)}function $y(e,t,n){if(!Zy(e,t,6e4))return!1;let r=Xy(e).getTime(),i=n?Date.parse(n):NaN;return!(Number.isFinite(i)&&i>r+1e3)}var eb=[`f1`,`call_guard`,`wifi`,`connection`];function tb(e){return Array.isArray(e)?eb.filter(t=>e.includes(t)):[]}function nb(e){if(e?.includes(`/api/camera_proxy/`))return e.replace(`/api/camera_proxy/`,`/api/camera_proxy_stream/`)}function rb(e){if(e===null)return`mdi:wifi-strength-off-outline`;let t=Math.max(0,Math.min(4,Math.round(e)));return t===0?`mdi:wifi-strength-outline`:`mdi:wifi-strength-${t}`}function ib(e,t){let n=e.split(` `),r=t.split(` `),i=0;for(;i<n.length-1&&i<r.length-1&&n[i]===r[i];)i++;return n.slice(i).join(` `)}function ab(e){let t=L(t=>JSON.stringify(e?Yy(e,t.entitiesRegistryDisplay):null));return(0,v.useMemo)(()=>JSON.parse(t),[t])}function ob(e,t){let n=Y(),r=q(e)?.attributes.friendly_name,i=q(t)?.attributes.friendly_name;return r?i?ib(r,i):r:n(`intercom_open_door`)}function sb(e){let t=Y(),n=J(),r=ab(e),i=q(e),a=q(r?.doorbell),o=q(r?.lastCall),s=q(r?.connection),c=q(r?.preview),l=$p(5e3),u=a?.state,d=Qy(u,l),f=i?.state===`streaming`,p=Xy(o?.state??u),m=Tf(i?.state),h=i?s?.state===`off`?t(`intercom_offline`):d?t(`intercom_ringing`):f?t(`intercom_live`):m?t(m):p?t(`intercom_rang`,{time:Sf(p,n,l)}):t(`intercom_never`):t(`not_found`);return{entities:r,name:i?.attributes.friendly_name,state:h,ringing:d,streaming:f,live:f||$y(c?.state,l,i?.last_changed),ring:u}}function cb(e,t){let[n,r]=(0,v.useState)(!1),[i,a]=(0,v.useState)(e.ring);return{shown:n||t&&e.ringing&&e.ring!==i,show:()=>r(!0),close:()=>{r(!1),a(e.ring)}}}var lb=U.div`
  display: flex;
  flex-direction: column;
  gap: ${W(1)};

  /* The camera as large as the popup is wide: who is at the door is the point. */
  .view {
    position: relative;
    aspect-ratio: 16 / 9;
    border-radius: ${W(1)};
    overflow: hidden;
    background: ${({theme:e})=>e.bubble.background};
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${({theme:e})=>e.text.muted};
    font-size: ${W(.95)};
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
    top: ${W(.8)};
    left: ${W(.8)};
    padding: ${W(.15)} ${W(.6)};
    border-radius: ${W(.6)};
    background: ${({theme:e})=>e.colors.alert};
    color: #fff;
    font-size: ${W(.8)};
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }

  /* The one button over the picture, in its top right corner: the next camera
     while it streams, waking it again once it has gone back to sleep. */
  .view .corner {
    position: absolute;
    top: ${W(.8)};
    right: ${W(.8)};
    width: ${W(3.6)};
    height: ${W(3.6)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${W(1.7)};
    color: #fff;
    background-color: rgba(0, 0, 0, 0.45);
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.18);
    ${({theme:e})=>Q(`rgba(0, 0, 0, 0.6)`,e.bubble.pressed)}
  }

  .view .waking {
    position: absolute;
    top: ${W(.8)};
    right: ${W(.8)};
    width: ${W(3.6)};
    height: ${W(3.6)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${W(1.7)};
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
    gap: ${W(.6)};
  }

  .doors {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(${W(15)}, 1fr));
    gap: ${W(.6)};
  }

  .buttons {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${W(15)}, 1fr));
    gap: ${W(.6)};
  }
`;function ub(e){let t=X();return()=>{e&&t(`button`,`press`,void 0,{entity_id:e})}}var db=({entityId:e,camera:t})=>{let n=Y(),r=B(),i=q(e),a=ob(e,t),{armed:o,press:s}=Gy(ub(e)),c=i?.state===`unavailable`;return(0,C.jsx)(bp,{name:a,state:o?n(`system_button_confirm`):c?n(`unavailable`):void 0,icon:o?`mdi:door-open`:`mdi:door-closed-lock`,iconColor:o?r.colors.warm:void 0,lit:o,onClick:i&&!c?s:void 0})},fb=({entityId:e,label:t,icon:n,confirm:r=!1,state:i})=>{let a=Y(),o=B(),s=q(e),{armed:c,press:l}=Gy(ub(e),r),u=s?.state===`unavailable`;return(0,C.jsx)(bp,{name:a(t),state:c?a(`system_button_confirm`):u?a(`unavailable`):i,icon:n,iconColor:c?o.colors.warm:void 0,lit:c,onClick:s&&!u?l:void 0})},pb=({entityId:e})=>{let t=Y(),n=B(),r=q(e),i=X(),a=r?.state===`on`,o=Tf(r?.state);return(0,C.jsx)(bp,{name:t(`intercom_dnd`),state:t(o||(a?`on`:`off`)),icon:a?`mdi:bell-off`:`mdi:bell`,iconColor:a?n.colors.accent:void 0,active:a,lit:a,onClick:r&&!o?()=>void i(`switch`,`toggle`,void 0,{entity_id:e}):void 0})},mb=({entities:e})=>{let t=Y(),n=q(e.camera),r=q(e.preview),i=od(),a=$p(2e3),o=ub(e.preview),s=ub(e.videoSource),c=nb(n?.attributes.entity_picture),l=c&&i?i(c):c,u=n?.state===`streaming`,d=!u&&$y(r?.state,a,n?.last_changed),f=!!e.preview&&r?.state!==`unavailable`,p=(0,v.useRef)(!1);return(0,v.useEffect)(()=>{p.current||!f||u||d||(p.current=!0,o())},[f,u,d,o]),(0,C.jsxs)(`div`,{className:`view`,children:[l?(0,C.jsx)(`img`,{src:l,alt:``}):t(`intercom_no_picture`),u&&(0,C.jsx)(`span`,{className:`live`,children:t(`intercom_live`)}),u&&e.videoSource&&(0,C.jsx)(`button`,{type:`button`,className:`corner`,"aria-label":t(`intercom_next_camera`),"data-tip":t(`intercom_next_camera`),onClick:s,children:(0,C.jsx)(Z,{icon:`mdi:camera-switch`})}),d&&(0,C.jsx)(`span`,{className:`waking`,role:`status`,"aria-label":t(`intercom_waking`),"data-tip":t(`intercom_waking`),children:(0,C.jsx)(Z,{icon:`mdi:loading`})}),!u&&!d&&f&&(0,C.jsx)(`button`,{type:`button`,className:`corner`,"aria-label":t(`intercom_live_view`),"data-tip":t(`intercom_live_view`),onClick:o,children:(0,C.jsx)(Z,{icon:`mdi:cctv`})})]})},hb=e=>{let t=q(e),n=J(),r=$p(3e4),i=Xy(t?.state);return i?Sf(i,n,r):null},gb=({entities:e,hide:t})=>{let n=Y(),r=q(e.wifi),i=q(e.connection),a=ff(r?.state),o=[e.wifi&&!t.includes(`wifi`)&&{icon:rb(a),label:n(`intercom_wifi`),value:a===null?`–`:`${a} / 4`},e.connection&&!t.includes(`connection`)&&{icon:i?.state===`off`?`mdi:lan-disconnect`:`mdi:lan-connect`,label:n(`intercom_connection`),value:i?.state===`off`?n(`intercom_offline`):n(`intercom_online`)}].filter(Boolean);return o.length===0?null:(0,C.jsx)(Ym,{children:o.map(e=>(0,C.jsxs)(`div`,{children:[(0,C.jsx)(Z,{className:`icon`,icon:e.icon}),(0,C.jsx)(`span`,{className:`label`,children:e.label}),(0,C.jsx)(`span`,{className:`value`,children:e.value})]},e.label))})},_b=({state:e,lastOpening:t})=>{let n=Y(),r=hb(t);return(0,C.jsx)(C.Fragment,{children:[e,r&&n(`intercom_opened`,{time:r})].filter(Boolean).join(` · `)})},vb=({open:e,onClose:t,entities:n,name:r,subtitle:i,ringing:a,hide:o=[]})=>{let s=Y(),c=B(),l=n.f1&&!o.includes(`f1`),u=n.callGuard&&!o.includes(`call_guard`),d=!!(n.dnd||l||u);return(0,C.jsx)(pp,{open:e,onClose:t,title:r,subtitle:(0,C.jsx)(_b,{state:i,lastOpening:n.lastOpening}),icon:`mdi:doorbell-video`,iconColor:a?c.colors.warm:void 0,glow:a?c.colors.warm:void 0,width:72,children:(0,C.jsxs)(lb,{children:[(0,C.jsx)(mb,{entities:n}),n.doors.length>0&&(0,C.jsx)(`div`,{className:`doors`,"aria-label":s(`intercom_doors`),children:n.doors.map(e=>(0,C.jsx)(db,{entityId:e,camera:n.camera},e))}),d&&(0,C.jsxs)(`div`,{className:`buttons`,children:[n.dnd&&(0,C.jsx)(pb,{entityId:n.dnd}),l&&(0,C.jsx)(fb,{entityId:n.f1,label:`intercom_f1`,icon:`mdi:gesture-tap-button`}),u&&(0,C.jsx)(fb,{entityId:n.callGuard,label:`intercom_call_guard`,icon:`mdi:shield-account`,confirm:!0})]}),(0,C.jsx)(gb,{entities:n,hide:o})]})})},yb=U(Mf)`
  /* Asked how big it came out, in units (one to the em): see the end. */
  container-type: size;
  font-size: ${W(1)};
  cursor: pointer;
  ${({theme:e})=>Df(e.bubble.hover)}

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
    gap: ${W(.6)};
    height: 100%;
    padding: ${W(.8)};
    box-sizing: border-box;
  }

  .head {
    display: flex;
    align-items: center;
    gap: ${W(.8)};
    min-width: 0;
    text-shadow: 0 1px ${W(.4)} rgba(0, 0, 0, 0.5);
  }

  .icon {
    flex: none;
    width: ${W(2.8)};
    height: ${W(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${W(1.4)};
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
    gap: ${W(.3)};
    min-width: 0;
  }

  .name {
    font-size: ${W(1.05)};
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .state {
    font-size: ${W(.95)};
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
    gap: ${W(.5)};
  }

  .doors button {
    height: ${W(2.8)};
    min-width: 0;
    padding: 0 ${W(.8)};
    border-radius: ${W(1.4)};
    display: flex;
    align-items: center;
    justify-content: center;
    gap: ${W(.4)};
    font-size: ${W(.95)};
    font-weight: 600;
    background-color: rgba(0, 0, 0, 0.3);
    box-shadow: inset 0 0 0 1px ${({theme:e})=>e.bubble.header};
    ${({theme:e})=>Q(e.bubble.hover,e.bubble.pressed)}
  }

  .doors button .door-icon {
    flex: none;
    font-size: ${W(1.35)};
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
      padding: ${W(.6)};
      gap: ${W(.3)};
    }

    .doors button {
      height: ${W(2.2)};
    }
  }
`,bb=({entityId:e,camera:t})=>{let n=Y(),r=X(),i=q(e),a=ob(e,t),{armed:o,press:s}=Gy(()=>void r(`button`,`press`,void 0,{entity_id:e}));return(0,C.jsxs)(`button`,{type:`button`,"data-armed":o,"aria-label":a,"data-tip":o?n(`system_button_confirm`):a,disabled:!i||i.state===`unavailable`,onClick:s,children:[(0,C.jsx)(Z,{className:`door-icon`,icon:o?`mdi:door-open`:`mdi:door-closed-lock`}),(0,C.jsx)(`span`,{children:o?n(`intercom_tap_again`):a})]})};function xb(e,t){let n=q(e),r=od(),i=n?.attributes.entity_picture;if(!i||!n)return;let a=t&&nb(i)||`${i}${i.includes(`?`)?`&`:`?`}t=${encodeURIComponent(n.last_updated)}`;return a.startsWith(`/`)&&r?r(a):a}var Sb=(0,v.memo)(({tile:e})=>{let t=B(),n=sb(e.entity||void 0),{entities:r,ringing:i,state:a}=n,o=xb(e.options.hide_picture===!0?void 0:e.entity||void 0,n.live),[s,c]=(0,v.useState)(null),l=cb(n,e.options.open_on_ring!==!1),u=e.name||n.name||e.entity,d=i||n.streaming;return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(yb,{"data-on":d,"data-press":!0,style:{"--on-color":i?t.colors.warm:t.colors.alert},role:`button`,tabIndex:0,"aria-label":u,onClick:e=>{r&&!Yd(e,`button`)&&l.show()},onKeyDown:e=>{!r||e.target!==e.currentTarget||e.key!==`Enter`&&e.key!==` `||(e.preventDefault(),l.show())},children:[o&&o!==s&&(0,C.jsx)(`img`,{className:`picture`,src:o,alt:``,onError:()=>c(o)}),o&&o!==s&&(0,C.jsx)(`div`,{className:`shade`}),(0,C.jsxs)(`div`,{className:`body`,children:[(0,C.jsxs)(`div`,{className:`head`,children:[(0,C.jsx)(`span`,{className:`icon`,children:(0,C.jsx)(Z,{icon:e.icon||(i?`mdi:bell-ring`:`mdi:doorbell-video`)})}),(0,C.jsxs)(`span`,{className:`text`,children:[(0,C.jsx)(`span`,{className:`name`,children:u}),(0,C.jsx)(`span`,{className:`state`,children:a})]})]}),r&&r.doors.length>0&&(0,C.jsx)(`div`,{className:`doors`,children:r.doors.map(e=>(0,C.jsx)(bb,{entityId:e,camera:r.camera},e))})]})]}),r&&(0,C.jsx)(vb,{open:l.shown,onClose:l.close,entities:r,name:u,subtitle:a,ringing:i,hide:tb(e.options.hide)})]})}),Cb=U.svg`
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
`,wb=()=>(0,C.jsxs)(`g`,{children:[(0,C.jsx)(`rect`,{className:`aa-dark`,x:`17`,y:`24`,width:`66`,height:`68`,rx:`2`}),(0,C.jsx)(`path`,{className:`aa-line`,d:`M20 46 H80 M20 80 H80`}),[24,34,44,54,64].map(e=>(0,C.jsx)(`path`,{className:`aa-handle`,d:`M${e} 46 v-7 h6 v7 z`,opacity:`0.55`},e)),[22,30,38,46,54,62,70].map(e=>(0,C.jsx)(`ellipse`,{className:`aa-handle`,cx:e+3,cy:`72`,rx:`2.6`,ry:`8`,opacity:`0.6`},e))]}),Tb=({status:e,doorOpen:t,progress:n,readout:r})=>{let i=e===`running`;return(0,C.jsxs)(C.Fragment,{children:[i&&!t&&(0,C.jsx)(`ellipse`,{className:`aa-light`,cx:`50`,cy:`103`,rx:`9`,ry:`1.8`}),(0,C.jsx)(`rect`,{className:`aa-body`,x:`14`,y:`8`,width:`72`,height:`86`,rx:`4`}),t?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(wb,{}),(0,C.jsx)(`path`,{className:`aa-body`,d:`M10 94 H90 L96 106 H4 Z`}),(0,C.jsx)(`rect`,{className:`aa-panel`,x:`14`,y:`8`,width:`72`,height:`14`,rx:`4`})]}):(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`rect`,{className:`aa-panel`,x:`14`,y:`8`,width:`72`,height:`15`,rx:`4`}),(0,C.jsx)(`rect`,{className:`aa-screen`,x:`38`,y:`11`,width:`24`,height:`9`,rx:`1.6`}),(0,C.jsx)(`text`,{className:`aa-readout`,x:`50`,y:`17.6`,textAnchor:`middle`,children:r}),(0,C.jsx)(`circle`,{className:`aa-led`,cx:`75`,cy:`15.5`,r:`1.7`,opacity:e===`off`?.25:1}),(0,C.jsx)(`rect`,{className:`aa-handle`,x:`28`,y:`27`,width:`44`,height:`3.2`,rx:`1.6`}),(0,C.jsx)(`path`,{className:`aa-line`,d:`M20 88 H80`}),n!==null&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`path`,{className:`aa-track`,d:`M18 23.5 H82`,strokeWidth:`1.4`}),(0,C.jsx)(`path`,{className:`aa-progress`,d:`M18 23.5 H82`,strokeWidth:`1.4`,pathLength:100,strokeDasharray:`100 100`,strokeDashoffset:100-n})]}),i&&(0,C.jsx)(`g`,{children:[38,50,62].map((e,t)=>(0,C.jsx)(`circle`,{className:`aa-drop`,cx:e,cy:`52`,r:`1.3`,style:{animationDelay:`${t*.5}s`}},e))})]}),(0,C.jsx)(`rect`,{className:`aa-handle`,x:`18`,y:`94`,width:`6`,height:`3`,rx:`1`,opacity:`0.4`}),(0,C.jsx)(`rect`,{className:`aa-handle`,x:`76`,y:`94`,width:`6`,height:`3`,rx:`1`,opacity:`0.4`})]})},Eb=({spinning:e,color:t})=>(0,C.jsxs)(`g`,{className:e?`aa-spin`:void 0,style:{transformOrigin:`50px 60px`},children:[(0,C.jsx)(`path`,{className:`aa-cloth`,fill:t,d:`M38 66 q6 -8 14 -2 q4 4 -2 8 q-8 4 -12 -6 z`,opacity:`0.55`}),(0,C.jsx)(`path`,{className:`aa-cloth`,fill:`rgba(255,255,255,0.55)`,d:`M54 50 q8 -2 9 6 q0 5 -6 4 q-6 -2 -3 -10 z`}),(0,C.jsx)(`path`,{className:`aa-cloth`,fill:`rgba(255,180,120,0.55)`,d:`M42 52 q3 -6 9 -3 q2 4 -4 6 z`})]}),Db=({kind:e,status:t,doorOpen:n,progress:r,readout:i,color:a})=>{let o=t===`running`,s=2*Math.PI*23;return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`rect`,{className:`aa-body`,x:`12`,y:`6`,width:`76`,height:`90`,rx:`6`}),(0,C.jsx)(`rect`,{className:`aa-panel`,x:`12`,y:`6`,width:`76`,height:`16`,rx:`6`}),(0,C.jsx)(`circle`,{className:`aa-line`,cx:`25`,cy:`14`,r:`4.6`}),(0,C.jsx)(`path`,{className:`aa-line`,d:`M25 10.4 V13`}),(0,C.jsx)(`rect`,{className:`aa-screen`,x:`50`,y:`9.5`,width:`26`,height:`9`,rx:`1.6`}),(0,C.jsx)(`text`,{className:`aa-readout`,x:`63`,y:`16.1`,textAnchor:`middle`,children:i}),(0,C.jsx)(`circle`,{className:`aa-led`,cx:`82`,cy:`14`,r:`1.5`,opacity:t===`off`?.25:1}),n?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`circle`,{className:`aa-dark`,cx:`50`,cy:`60`,r:`19`}),(0,C.jsx)(`circle`,{className:`aa-line`,cx:`50`,cy:`60`,r:`12`}),(0,C.jsx)(`ellipse`,{className:`aa-body`,cx:`18`,cy:`60`,rx:`7`,ry:`24`}),(0,C.jsx)(`ellipse`,{className:`aa-glass`,cx:`19`,cy:`60`,rx:`4`,ry:`17`})]}):(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`circle`,{className:`aa-track`,cx:`50`,cy:`60`,r:`23`,strokeWidth:`2.2`}),r!==null&&(0,C.jsx)(`circle`,{className:`aa-progress`,cx:`50`,cy:`60`,r:`23`,strokeWidth:`2.2`,strokeDasharray:`${s} ${s}`,strokeDashoffset:s*(1-r/100),transform:`rotate(-90 50 60)`}),(0,C.jsx)(`circle`,{className:`aa-glass`,cx:`50`,cy:`60`,r:`18`}),(0,C.jsxs)(`g`,{clipPath:`url(#appliance-drum)`,children:[o&&e===`washer`&&(0,C.jsx)(`g`,{className:`aa-slosh`,children:(0,C.jsx)(`path`,{className:`aa-water`,d:`M26 64 q6 -3 12 0 t12 0 t12 0 t12 0 V84 H26 Z`})}),o&&e===`dryer`&&(0,C.jsx)(`circle`,{className:`aa-warmth`,cx:`50`,cy:`60`,r:`18`}),(o||t===`paused`||t===`finished`)&&(0,C.jsx)(Eb,{spinning:o,color:a}),!o&&t!==`paused`&&t!==`finished`&&(0,C.jsx)(`g`,{opacity:`0.35`,children:[0,60,120,180,240,300].map(e=>(0,C.jsx)(`circle`,{className:`aa-handle`,cx:50+9*Math.cos(e*Math.PI/180),cy:60+9*Math.sin(e*Math.PI/180),r:`1`},e))})]}),(0,C.jsx)(`path`,{d:`M38 50 q4 -6 11 -7`,stroke:`rgba(255,255,255,0.35)`,strokeWidth:`1.2`,fill:`none`,strokeLinecap:`round`})]}),(0,C.jsx)(`rect`,{className:`aa-handle`,x:`18`,y:`96`,width:`7`,height:`3`,rx:`1`,opacity:`0.4`}),(0,C.jsx)(`rect`,{className:`aa-handle`,x:`75`,y:`96`,width:`7`,height:`3`,rx:`1`,opacity:`0.4`})]})},Ob=(0,v.memo)(e=>(0,C.jsxs)(Cb,{viewBox:`0 0 100 108`,role:`img`,"aria-label":e.label,style:{"--appliance-color":e.color},preserveAspectRatio:`xMidYMid meet`,children:[(0,C.jsxs)(`defs`,{children:[(0,C.jsx)(`clipPath`,{id:`appliance-drum`,children:(0,C.jsx)(`circle`,{cx:`50`,cy:`60`,r:`18`})}),(0,C.jsxs)(`radialGradient`,{id:`appliance-warmth`,children:[(0,C.jsx)(`stop`,{offset:`0%`,stopColor:`rgba(255,170,80,0.65)`}),(0,C.jsx)(`stop`,{offset:`100%`,stopColor:`rgba(255,120,40,0.1)`})]})]}),e.kind===`dishwasher`?(0,C.jsx)(Tb,{...e}):(0,C.jsx)(Db,{...e})]})),kb=`homeconnect_ws`,Ab={operation:[`sensor:sensor_operation_state`],power:[`switch:switch_power_state`],powerState:[`sensor:sensor_power_state`],door:[`binary_sensor:binary_sensor_door_state`],doorState:[`sensor:sensor_door_state`],progress:[`sensor:sensor_program_progress`],remaining:[`sensor:sensor_remaining_program_time`],estimated:[`sensor:sensor_estimated_remaining_program_time`],startIn:[`sensor:sensor_start_in`],finishIn:[`sensor:sensor_finish_in`],activeProgram:[`sensor:sensor_active_program`],program:[`select:select_program`],phase:[`sensor:sensor_program_phase`,`sensor:sensor_laundry_process_phase`],salt:[`sensor:sensor_salt`],rinseAid:[`sensor:sensor_rinse_aid`],idos1:[`sensor:sensor_laundry_status_idos1_fill_level`],idos2:[`sensor:sensor_laundry_status_idos2_fill_level`],spin:[`select:select_laundry_spin_speed`,`sensor:sensor_laundry_spin_speed`],temperature:[`select:select_laundry_option_temperature`],dryingTarget:[`select:select_laundry_drying_target`],start:[`button:button_start_program`],pause:[`button:button_pause_program`],resume:[`button:button_resume_program`],abort:[`button:button_abort_program`],remoteStart:[`binary_sensor:binary_remote_start_allowed`],connection:[`binary_sensor:connection`],energy:[`sensor:sensor_energy_forecast`],water:[`sensor:sensor_water_forecast`],starts:[`sensor:sensor_count_started`],reload:[`sensor:sensor_laundry_reload`],load:[`sensor:sensor_laundry_load_recommendation`]},jb=new Set([`connection`,`binary_remote_start_allowed`,`binary_sensor_program_finished`,`binary_sensor_door_state`]);function Mb(e,t){let n=t[e];if(!n?.device_id||n.platform!==`homeconnect_ws`)return null;let r={options:[],warnings:[]},i=Object.keys(Ab);for(let e of Object.values(t)){if(e.device_id!==n.device_id||e.platform!==`homeconnect_ws`||e.hidden)continue;let a=e.entity_id.split(`.`)[0],o=`${a}:${e.translation_key}`,s=i.find(e=>Ab[e].includes(o));if(s){let n=e=>e?Ab[s].indexOf(`${e.split(`.`)[0]}:${t[e]?.translation_key}`):1/0;(!r[s]||n(e.entity_id)<n(r[s]))&&(r[s]=e.entity_id);continue}a===`switch`&&!e.entity_category?r.options.push(e.entity_id):a===`binary_sensor`&&e.entity_category===`diagnostic`&&!jb.has(e.translation_key??``)&&r.warnings.push(e.entity_id)}return r.options.sort(),r.warnings.sort(),r}function Nb(e,t){let n=Array.isArray(e)?e.join(` `):``;return/dishwasher/.test(n)?`dishwasher`:/laundrycare_dryer|_dryer_/.test(n)?`dryer`:/laundrycare_washer|washerdryer|_washer_/.test(n)?`washer`:t}function Pb(e,t){switch(e){case`run`:return`running`;case`pause`:return`paused`;case`delayedstart`:return`delayed`;case`finished`:return`finished`;case`actionrequired`:return`attention`;case`error`:return`error`;case`aborting`:return`aborting`;case`ready`:return t===!1?`off`:`ready`;case`inactive`:return`off`;default:return t===!1?`off`:`unknown`}}var Fb=e=>e===`running`||e===`paused`||e===`aborting`;function Ib(e,t){let n=Number(e);return!e||!Number.isFinite(n)||n<0?null:t===`s`?n/60:t===`min`?n:t===`d`?n*1440:n*60}function Lb(e){let t=Math.max(0,Math.round(e));return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`}function Rb(e){let t=Number(e);return e&&Number.isFinite(t)?Math.max(0,Math.min(100,t)):null}var zb=e=>e===`empty`||e===`nearly_empty`||e===`poor`,Bb={eco50:{en:`Eco 50°`,de:`Eco 50°`},auto2:{en:`Auto 45–65°`,de:`Auto 45–65°`},auto1:{en:`Auto 35–45°`,de:`Auto 35–45°`},auto3:{en:`Auto 65–75°`,de:`Auto 65–75°`},intensiv70:{en:`Intensive 70°`,de:`Intensiv 70°`},quick45:{en:`Quick 45°`,de:`Schnell 45°`},quick65:{en:`Quick 65°`,de:`Schnell 65°`},glas40:{en:`Glass 40°`,de:`Glas 40°`},nightwash:{en:`Silent`,de:`Leise`},machinecare:{en:`Machine care`,de:`Maschinenpflege`},prerinse:{en:`Pre-rinse`,de:`Vorspülen`},favorite:{en:`Favourite`,de:`Favorit`},cotton:{en:`Cotton`,de:`Baumwolle`},mix:{en:`Mix`,de:`Mix`},easycare:{en:`Easy care`,de:`Pflegeleicht`},synthetic:{en:`Synthetics`,de:`Pflegeleicht`},delicatessilk:{en:`Delicates / silk`,de:`Fein / Seide`},delicatessilkmp:{en:`Delicates / silk`,de:`Fein / Seide`},delicates:{en:`Delicates`,de:`Fein`},wool:{en:`Wool`,de:`Wolle`},woolfinish:{en:`Wool finish`,de:`Wolle finish`},sensitive:{en:`Sensitive`,de:`Sensitive`},shirtsblouses:{en:`Shirts`,de:`Hemden`},shirtblouses:{en:`Shirts`,de:`Hemden`},sportfitness:{en:`Sportswear`,de:`Sport / Fitness`},sportswear:{en:`Sportswear`,de:`Sportbekleidung`},outdoor:{en:`Outdoor`,de:`Outdoor`},darkwash:{en:`Dark wash`,de:`Dunkle Wäsche`},down:{en:`Duvets`,de:`Daunen`},downfeathers:{en:`Down`,de:`Daunen`},drumclean:{en:`Drum clean`,de:`Trommelreinigung`},drumclean70:{en:`Drum clean`,de:`Trommelreinigung`},rinse:{en:`Rinse`,de:`Spülen`},spindrain:{en:`Spin / drain`,de:`Schleudern / Abpumpen`},steaming:{en:`Steam`,de:`Dampf`},eco4060:{en:`Eco 40–60`,de:`Eco 40–60`},auto30:{en:`Auto 30°`,de:`Auto 30°`},auto40:{en:`Auto 40°`,de:`Auto 40°`},super1530:{en:`Super 15/30`,de:`Super 15/30`},super40:{en:`Super 40`,de:`Super 40`},bedlinens:{en:`Bed linen`,de:`Bettwäsche`},towels:{en:`Towels`,de:`Handtücher`},cottoneco:{en:`Eco cotton`,de:`Eco Baumwolle`},ecocottoneu23:{en:`Eco cotton`,de:`Eco Baumwolle`},hygiene:{en:`Hygiene`,de:`Hygiene`},timecold:{en:`Time cold`,de:`Zeit kalt`},timewarm:{en:`Time warm`,de:`Zeit warm`},quickcare:{en:`Quick care`,de:`Schnellpflege`},depthcare:{en:`Deep care`,de:`Tiefenpflege`},connecteddry:{en:`Connected dry`,de:`Connected Trocknen`}},Vb={prerinse:{en:`Pre-rinse`,de:`Vorspülen`},mainwash:{en:`Washing`,de:`Reinigen`},finalrinse:{en:`Final rinse`,de:`Klarspülen`},drying:{en:`Drying`,de:`Trocknen`},prewash:{en:`Pre-wash`,de:`Vorwäsche`},washing:{en:`Washing`,de:`Waschen`},heating:{en:`Heating`,de:`Aufheizen`},rinsing:{en:`Rinsing`,de:`Spülen`},rinsingaquasensor:{en:`Rinsing`,de:`Spülen`},rinsingsoftener:{en:`Softener rinse`,de:`Weichspülen`},rinsingfoam:{en:`Rinsing foam`,de:`Schaum ausspülen`},rinseonly:{en:`Rinsing`,de:`Spülen`},holdafterrinse:{en:`Rinse hold`,de:`Spülstopp`},pumping:{en:`Draining`,de:`Abpumpen`},spinning:{en:`Spinning`,de:`Schleudern`},spinningfinal:{en:`Final spin`,de:`Endschleudern`},intermediatespin:{en:`Spinning`,de:`Zwischenschleudern`},soaking:{en:`Soaking`,de:`Einweichen`},fillingdetergent:{en:`Dosing`,de:`Dosieren`},detectingload:{en:`Weighing`,de:`Beladung erkennen`},detectingtextile:{en:`Sensing fabric`,de:`Textil erkennen`},detectingsoil:{en:`Sensing soil`,de:`Verschmutzung erkennen`},cooldown:{en:`Cooling down`,de:`Abkühlen`},coolingdown:{en:`Cooling down`,de:`Abkühlen`},additionalcoolingdown:{en:`Cooling down`,de:`Abkühlen`},guardingwrinkle:{en:`Anti-crease`,de:`Knitterschutz`},lessironing:{en:`Less ironing`,de:`Weniger Bügeln`},fluffing:{en:`Fluffing`,de:`Auflockern`},steaming:{en:`Steaming`,de:`Dampf`},steamingactive:{en:`Steaming`,de:`Dampf`},hygiene:{en:`Hygiene`,de:`Hygiene`},irondryreached:{en:`Iron dry`,de:`Bügeltrocken`},cupboarddryreached:{en:`Cupboard dry`,de:`Schranktrocken`},cupboarddryplusreached:{en:`Cupboard dry plus`,de:`Schranktrocken plus`},extradryreached:{en:`Extra dry`,de:`Extratrocken`},gentlydryreached:{en:`Gently dry`,de:`Sanft trocken`},slightlydampreached:{en:`Slightly damp`,de:`Leicht feucht`},reload:{en:`Add laundry`,de:`Nachlegen`}},Hb={irondry:{en:`Iron dry`,de:`Bügeltrocken`},gentledry:{en:`Gently dry`,de:`Sanft trocken`},cupboarddry:{en:`Cupboard dry`,de:`Schranktrocken`},cupboarddryplus:{en:`Cupboard dry plus`,de:`Schranktrocken plus`},extradry:{en:`Extra dry`,de:`Extratrocken`},cold:{en:`Cold`,de:`Kalt`},off:{en:`Off`,de:`Aus`},auto:{en:`Auto`,de:`Auto`},max:{en:`Max`,de:`Max`},rinsehold:{en:`Rinse hold`,de:`Spülstopp`}},Ub=e=>e.toLowerCase().startsWith(`de`)?`de`:`en`,Wb=e=>{let t=e.replace(/_/g,` `).trim();return t.charAt(0).toUpperCase()+t.slice(1)};function Gb(e,t){if(!e||[`unknown`,`unavailable`,`none`,``].includes(e))return;let n=Ub(t);if(/^favorite/.test(e)){let t=Number(/(\d+)$/.exec(e)?.[1]??1);return t>1?`${Bb.favorite[n]} ${t}`:Bb.favorite[n]}let r=e.replace(/^.*?_program_/,``),i=r.split(`_`);for(let e of[...i].reverse())if(Bb[e])return Bb[e][n];return Wb(i[i.length-1]??r)}function Kb(e,t){if(e&&![`unknown`,`unavailable`,`none`,`nophase`,`anyphase`,`vacant`].includes(e))return Vb[e]?.[Ub(t)]??Wb(e)}function qb(e,t){if(!e||[`unknown`,`unavailable`].includes(e))return;let n=/^rpm(\d+)$/.exec(e);if(n)return`${n[1]} ${Ub(t)===`de`?`U/min`:`rpm`}`;let r=/^gc(\d+)$/.exec(e);if(r)return`${r[1]} °C`;let i=/^min(\d+)$/.exec(e);if(i)return`${i[1]} min`;let a=/^ul(.+)$/.exec(e);return a?Wb(a[1]):Hb[e]?.[Ub(t)]??Wb(e)}var Jb=`ha_washdata`,Yb={washer_state:`state`,washer_program:`program`,time_remaining:`remaining`,total_duration:`total`,cycle_progress:`progress`,current_phase:`phase`,current_power:`power`,cycle_count:`cycles`,last_cycle_start:`lastStart`,last_cycle_duration:`lastDuration`,last_cycle_energy:`lastEnergy`},Xb=e=>e?.platform===`ha_washdata`&&e.translation_key===`washer_state`;function Zb(e,t,n){let r=t[e];if(!Xb(r))return null;let i={state:e,entry:null};if(!r.device_id)return i;let a=n[r.device_id];i.entry=a?.primary_config_entry??a?.config_entries?.[0]??null;for(let e of Object.values(t)){if(e.device_id!==r.device_id||e.platform!==`ha_washdata`||!e.translation_key)continue;let t=Yb[e.translation_key];t&&t!==`state`&&(i[t]=e.entity_id)}return i}var Qb={off:`off`,idle:`off`,force_stopped:`off`,starting:`running`,running:`running`,ending:`running`,paused:`paused`,user_paused:`paused`,delay_wait:`delayed`,interrupted:`attention`,finished:`finished`,clean:`finished`,anti_wrinkle:`finished`},$b=new Set([``,`none`,`unknown`,`off`,`starting`,`detecting...`,`unavailable`]),ex=e=>{let t=typeof e==`number`?e:typeof e==`string`&&e.trim()?Number(e):NaN;return Number.isFinite(t)?t:null},tx=e=>{let t=typeof e==`string`?Date.parse(e):NaN;return Number.isFinite(t)?new Date(t):null},nx=e=>e&&![`unknown`,`unavailable`,``].includes(e.state)?e.state:null;function rx(e){return e===`mdi:dishwasher`?`dishwasher`:e===`mdi:tumble-dryer`?`dryer`:e===`mdi:water-pump`?null:`washer`}function ix(e){let t=e;if(!t||!Array.isArray(t.points))return null;let n=t.points.filter(e=>Array.isArray(e)&&ex(e[0])!==null&&ex(e[1])!==null),r=ex(t.duration_s)??n.at(-1)?.[0]??0;return n.length>1&&r>0?{points:n,seconds:r}:null}function ax(e){return Array.isArray(e)?e.map(e=>e).filter(e=>typeof e?.name==`string`&&ex(e.start)!==null&&ex(e.end)!==null).map(e=>({name:String(e.name),start:ex(e.start),end:ex(e.end)})).filter(e=>e.end>e.start).sort((e,t)=>e.start-t.start):[]}function ox(e,t,n){let r=t.state,i=r?Qb[r.state]??`unknown`:`unknown`,a=i===`running`||i===`paused`,o=nx(t.program),s=a&&o&&!$b.has(o.toLowerCase())?o:null,c=s?t.program?.attributes??{}:{},l=a?tx(r?.attributes.started_at):null,u=a?ex(nx(t.remaining)):null,d=Date.parse(t.remaining?.last_updated??``),f=Number.isFinite(d)?Math.max(d,n-6e4):n,p=u!==null&&u>0?new Date(Math.round((f+u*6e4)/6e4)*6e4):null,m=a?ex(nx(t.progress)):i===`finished`?100:null,h=tx(nx(t.lastStart));return{kind:rx(r?.attributes.icon)??`washer`,status:i,program:s,phase:a?nx(t.phase):null,progress:m===null?null:Math.max(0,Math.min(100,m)),remaining:u,at:p,info:{entities:e,learning:a&&!s,startedAt:l,elapsed:l?Math.max(0,Math.floor((n-l.getTime())/6e4)):null,total:a?ex(nx(t.total)):null,projected:a?ex(t.progress?.attributes.projected_energy_kwh):null,cycles:ex(nx(t.cycles)),reference:ix(c.reference_profile),phases:ax(c.phase_ranges),lastRun:h?{start:h,minutes:ex(nx(t.lastDuration)),energy:ex(nx(t.lastEnergy))}:null}}}var sx=(e,t)=>t>0?Math.sqrt(Math.max(0,e)/t):0,cx=U.div`
  display: flex;
  flex-direction: column;
  gap: ${W(1.2)};

  .note {
    display: flex;
    gap: ${W(.7)};
    align-items: flex-start;
    font-size: ${W(.98)};
    line-height: 1.4;
    color: ${({theme:e})=>e.text.secondary};
  }

  .note .icon {
    flex: none;
    display: inline-flex;
    font-size: ${W(1.3)};
    margin-top: ${W(.1)};
  }

  .curve {
    display: flex;
    flex-direction: column;
    gap: ${W(.5)};
  }

  .curve svg {
    display: block;
    width: 100%;
    height: ${W(9)};
    overflow: visible;
  }

  .legend {
    display: flex;
    gap: ${W(1.2)};
    font-size: ${W(.88)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .legend span {
    display: inline-flex;
    align-items: center;
    gap: ${W(.4)};
  }

  .legend i {
    width: ${W(1.2)};
    height: ${W(.35)};
    border-radius: ${W(.2)};
    background: var(--appliance-color);
  }

  .legend i.expected {
    background: ${({theme:e})=>e.text.muted};
  }

  .legend .percent {
    margin-left: auto;
    font-variant-numeric: tabular-nums;
  }

  .phases {
    position: relative;
    height: ${W(2.2)};
  }

  .phases span {
    position: absolute;
    top: 0;
    bottom: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    border-radius: ${W(.6)};
    font-size: ${W(.8)};
    white-space: nowrap;
    color: ${({theme:e})=>e.text.secondary};
    background: ${({theme:e})=>e.bubble.background};
  }

  .phases span[data-now='true'] {
    color: ${({theme:e})=>e.text.primary};
    background: color-mix(in srgb, var(--appliance-color) 26%, transparent);
  }
`,lx=e=>Array.isArray(e)?e.filter(e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1])):[];function ux(e,t){let n=e.reference;if(!n)return{expected:[],phases:[]};let r=t&&t>0?t/n.seconds:1,i=e.phases.length>0&&e.phases.every(e=>e.end<=1.001),a=e=>(i?e*n.seconds:e)*r;return{expected:n.points.map(([e,t])=>[e*r,t]),phases:e.phases.map(e=>({...e,start:a(e.start),end:a(e.end)}))}}function dx(e,t,n){let r=rd(),[i,a]=(0,v.useState)(null),o=e.entities.entry,s=e.total;return(0,v.useEffect)(()=>{if(!o||!r)return;let e=!0,n=async()=>{let e=await r.sendMessagePromise({type:`ha_washdata/get_power_history`,entry_id:o});return e.cycle_active?{running:!0,own:lx(e.live),expected:[],elapsed:e.cycle_elapsed_s,length:s?s*60:0}:null},i=async()=>{let e=await r.sendMessagePromise({type:`ha_washdata/get_device_cycles`,entry_id:o,limit:1}),t=[e.cycles?.[0],e.backfill_cycles?.[0]].filter(e=>!!e?.id).sort((e,t)=>Date.parse(t.start_time??``)-Date.parse(e.start_time??``))[0]?.id;if(!t)return null;let n=await r.sendMessagePromise({type:`ha_washdata/get_cycle_power_data`,entry_id:o,cycle_id:t});return{running:!1,own:lx(n.samples),expected:lx(n.expected),elapsed:null,length:n.full_duration_s}},c=()=>(t?n():i()).then(t=>e&&a(t)).catch(()=>e&&a(null));c();let l=t?window.setInterval(c,3e4):void 0;return()=>{e=!1,window.clearInterval(l)}},[r,o,t,s,n]),i}var fx=300,px=100,mx=(e,t,n,r)=>{if(!e.length)return``;let i=`M ${t(e[0][0]).toFixed(1)},${n(e[0][1]).toFixed(1)} ${e.slice(1).map(([e,r])=>`H ${t(e).toFixed(1)} V ${n(r).toFixed(1)}`).join(` `)}`;return r?`${i} V ${px} H ${t(e[0][0]).toFixed(1)} Z`:i},hx=(0,v.memo)(({run:e,info:t,progress:n})=>{let r=Y(),i=B(),a=e.running?ux(t,e.length||null):{expected:e.expected,phases:[]},o=a.expected,s=e.elapsed,c=e.running&&s!==null&&n!==null&&n>0&&!e.length?s/(n/100):e.length,l=Math.max(e.own.at(-1)?.[0]??0,o.at(-1)?.[0]??0,c,(s??0)+300,600),u=Math.max(...e.own.map(e=>e[1]),...o.map(e=>e[1]),100),d=e=>Math.max(0,e)/l*fx,f=e=>px-sx(e,u)*96,p=a.phases;return(0,C.jsxs)(`div`,{className:`curve`,children:[(0,C.jsxs)(`svg`,{viewBox:`0 0 ${fx} ${px}`,preserveAspectRatio:`none`,"aria-label":r(`plug_curve`),role:`img`,children:[e.running&&s!==null&&(0,C.jsx)(`rect`,{x:d(s),y:0,width:Math.max(0,d(c||l)-d(s)),height:px,style:{fill:i.bubble.background}}),o.length>0&&(0,C.jsx)(`path`,{d:mx(o,d,f,!0),style:{fill:i.bubble.background}}),o.length>0&&(0,C.jsx)(`path`,{d:mx(o,d,f,!1),fill:`none`,style:{stroke:i.text.muted},strokeWidth:1,strokeDasharray:`3 3`,vectorEffect:`non-scaling-stroke`}),e.own.length>0&&(0,C.jsx)(`path`,{d:mx(e.own,d,f,!0),style:{fill:`color-mix(in srgb, var(--appliance-color) 22%, transparent)`}}),e.own.length>0&&(0,C.jsx)(`path`,{d:mx(e.own,d,f,!1),fill:`none`,style:{stroke:`var(--appliance-color)`},strokeWidth:2,vectorEffect:`non-scaling-stroke`}),e.running&&c>0&&(0,C.jsx)(`line`,{x1:d(c),x2:d(c),y1:0,y2:px,style:{stroke:i.text.muted},strokeWidth:1,strokeDasharray:`2 3`,vectorEffect:`non-scaling-stroke`}),e.running&&s!==null&&(0,C.jsx)(`line`,{x1:d(s),x2:d(s),y1:0,y2:px,style:{stroke:i.text.secondary},strokeWidth:1,vectorEffect:`non-scaling-stroke`})]}),p.length>0&&(0,C.jsx)(`div`,{className:`phases`,children:p.map(t=>(0,C.jsx)(`span`,{"data-now":e.running&&s!==null&&s>=t.start&&s<t.end,style:{left:`calc(${d(t.start)/fx*100}% + 1px)`,width:`calc(${(d(t.end)-d(t.start))/fx*100}% - 2px)`},title:t.name,children:d(t.end)-d(t.start)>34?t.name:``},`${t.name}-${t.start}`))}),(0,C.jsxs)(`div`,{className:`legend`,children:[(0,C.jsxs)(`span`,{children:[(0,C.jsx)(`i`,{}),e.running?r(`plug_this_run`):r(`plug_last_run`)]}),o.length>0&&(0,C.jsxs)(`span`,{children:[(0,C.jsx)(`i`,{className:`expected`}),r(`plug_expected`)]}),e.running&&n!==null&&(0,C.jsxs)(`span`,{className:`percent`,children:[Math.round(n),` %`]})]})]})}),gx=(e,t)=>`${e.toLocaleString(t,{minimumFractionDigits:2,maximumFractionDigits:2})} kWh`,_x=(0,v.memo)(({view:e})=>{let t=Y(),n=J(),r=e.plug,i=q(r.entities.power),a=e.busy,o=dx(r,a,`${e.status}|${e.program??``}`),s=r.lastRun,c=[];if(a&&r.elapsed!==null&&c.push({icon:`mdi:timer-outline`,label:t(`plug_elapsed`),value:Lb(r.elapsed)}),i&&![`unknown`,`unavailable`].includes(i.state)&&c.push({icon:`mdi:flash-outline`,label:t(`plug_power_now`),value:`${Math.round(Number(i.state))} W`}),a&&r.projected!==null&&c.push({icon:`mdi:lightning-bolt`,label:t(`plug_energy_projected`),value:gx(r.projected,n)}),s&&!a){let e=[yf(s.start,n)];s.minutes!==null&&e.push(Lb(s.minutes)),s.energy!==null&&e.push(gx(s.energy,n)),c.push({icon:`mdi:history`,label:t(`plug_last_run`),value:e.join(` · `)})}return r.cycles!==null&&r.cycles>0&&c.push({icon:`mdi:counter`,label:t(`plug_runs`),value:r.cycles.toLocaleString(n)}),(0,C.jsxs)(cx,{children:[a&&r.learning&&(0,C.jsxs)(`div`,{className:`note`,children:[(0,C.jsx)(Z,{className:`icon`,icon:`mdi:school-outline`}),(0,C.jsx)(`span`,{children:t(`plug_learning_hint`)})]}),o&&o.own.length>0&&(0,C.jsx)(hx,{run:o,info:r,progress:e.progress}),c.length>0&&(0,C.jsx)(Ym,{children:c.map(e=>(0,C.jsxs)(`div`,{children:[(0,C.jsx)(Z,{className:`icon`,icon:e.icon}),(0,C.jsx)(`span`,{className:`label`,children:e.label}),(0,C.jsx)(`span`,{className:`value`,children:e.value})]},e.label))})]})}),vx=U.div`
  display: flex;
  flex-direction: column;
  gap: ${W(1.1)};

  /* The appliance drawn at the left, how its run goes beside it. */
  .top {
    display: grid;
    grid-template-columns: ${W(13)} minmax(0, 1fr);
    gap: ${W(1.2)};
    align-items: center;
  }

  .picture {
    height: ${W(14)};
  }

  .run {
    display: flex;
    flex-direction: column;
    gap: ${W(.5)};
    min-width: 0;
  }

  .program {
    font-size: ${W(1.5)};
    font-weight: 700;
  }

  .phase {
    font-size: ${W(1)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .bar {
    height: ${W(.6)};
    border-radius: ${W(.3)};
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
    gap: ${W(.6)};
  }

  h3 {
    margin: 0;
    font-size: ${W(1.05)};
    font-weight: 600;
    color: ${({theme:e})=>e.text.secondary};
  }

  .buttons {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${W(15)}, 1fr));
    gap: ${W(.6)};
  }

  .warning {
    display: flex;
    align-items: center;
    gap: ${W(.6)};
    padding: ${W(.6)} ${W(.8)};
    border-radius: ${W(1)};
    font-size: ${W(.95)};
    color: ${({theme:e})=>e.colors.warm};
    background: color-mix(in srgb, ${({theme:e})=>e.colors.warm} 12%, transparent);
  }
`;function yx(e,t){return e?t?ib(e,t):e:``}var bx=({entityId:e,label:t,icon:n,confirm:r=!1,color:i})=>{let a=Y(),o=B(),s=q(e),c=X(),{armed:l,press:u}=Gy(()=>void c(`button`,`press`,void 0,{entity_id:e}),r);return!s||s.state===`unavailable`?null:(0,C.jsx)(bp,{name:a(t),state:l?a(`system_button_confirm`):void 0,icon:n,iconColor:l?o.colors.warm:i,lit:l,onClick:u})},xx=({entityId:e,device:t,label:n,icon:r})=>{let i=Y(),a=B(),o=q(e),s=X();if(!o||o.state===`unavailable`)return null;let c=o.state===`on`,l=Tf(o.state);return(0,C.jsx)(bp,{name:n??yx(o.attributes.friendly_name,t),state:i(l||(c?`on`:`off`)),icon:r??(o.attributes.icon||sd(e)),iconColor:c?a.colors.accent:void 0,active:c,lit:c,onClick:()=>void s(`switch`,`toggle`,void 0,{entity_id:e})})},Sx=({entityId:e,disabled:t})=>{let n=Y(),r=J(),i=q(e),a=X(),[o,s]=(0,v.useState)(!1),c=(0,v.useCallback)(()=>s(!1),[]);if(!i||i.state===`unavailable`)return null;let l=Array.isArray(i.attributes.options)?i.attributes.options:[],u=e=>Gb(e,r)??e;return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(bp,{name:n(`appliance_program`),state:u(i.state),icon:`mdi:format-list-bulleted`,trailing:t?void 0:(0,C.jsx)(Z,{icon:`mdi:chevron-down`}),onClick:t?void 0:()=>s(!0)}),(0,C.jsx)(vv,{open:o,onClose:c,title:n(`appliance_program`),icon:`mdi:format-list-bulleted`,options:l,current:i.state,label:u,onChoose:t=>void a(`select`,`select_option`,{option:t},{entity_id:e})})]})};function Cx(e,t){let n=q(e)?.state;if(n&&![`unknown`,`unavailable`].includes(n))return t?t(n):n}var wx={full:`appliance_level_full`,filled:`appliance_level_full`,nearly_empty:`appliance_level_low`,poor:`appliance_level_low`,empty:`appliance_level_empty`},Tx=({view:e})=>{let t=Y(),n=J(),r=e.entities,i=e=>wx[e]?t(wx[e]):e,a=e=>Rb(e)===null?void 0:`${Math.round(Rb(e))} %`,o=e=>qb(e,n),s=Cx(r.salt,i),c=Cx(r.rinseAid,i),l=Cx(r.idos1,i),u=Cx(r.idos2,i),d=Cx(r.spin,o),f=Cx(r.temperature,o),p=Cx(r.dryingTarget,o),m=Cx(r.energy,a),h=Cx(r.water,a),g=Cx(r.starts),_=Cx(r.load),v=[{icon:`mdi:shaker-outline`,label:t(`appliance_salt`),value:s,warn:e.low.includes(`salt`)},{icon:`mdi:water-outline`,label:t(`appliance_rinse_aid`),value:c,warn:e.low.includes(`rinse_aid`)},{icon:`mdi:cup-water`,label:`i-DOS 1`,value:l,warn:e.low.includes(`idos1`)},{icon:`mdi:cup-water`,label:`i-DOS 2`,value:u,warn:e.low.includes(`idos2`)},{icon:`mdi:thermometer`,label:t(`appliance_temperature`),value:f},{icon:`mdi:rotate-right`,label:t(`appliance_spin`),value:d},{icon:`mdi:tshirt-crew-outline`,label:t(`appliance_drying_target`),value:p},{icon:`mdi:weight-kilogram`,label:t(`appliance_load`),value:_&&`${_} kg`},{icon:`mdi:lightning-bolt`,label:t(`appliance_energy`),value:m},{icon:`mdi:water`,label:t(`appliance_water`),value:h},{icon:`mdi:counter`,label:t(`appliance_starts`),value:g}].filter(e=>e.value);return v.length===0?null:(0,C.jsx)(Ym,{children:v.map(e=>(0,C.jsxs)(`div`,{style:e.warn?{color:`var(--warn-color)`}:void 0,children:[(0,C.jsx)(Z,{className:`icon`,icon:e.warn?`mdi:alert-circle-outline`:e.icon}),(0,C.jsx)(`span`,{className:`label`,children:e.label}),(0,C.jsx)(`span`,{className:`value`,children:e.value})]},e.label))})},Ex=({entityId:e,device:t})=>{let n=q(e);return(0,C.jsxs)(`div`,{className:`warning`,children:[(0,C.jsx)(Z,{icon:`mdi:alert-outline`}),(0,C.jsx)(`span`,{children:yx(n?.attributes.friendly_name,t)||e})]})},Dx=({view:e})=>{let t=Y(),n=B(),r=e.entities,i=q(r.remoteStart),a=q(r.operation)?.attributes.friendly_name??``,o=L(e=>r.options.filter(t=>e.entities[t]&&e.entities[t].state!==`unavailable`).join(` `)).split(` `).filter(Boolean),s=(e.status===`ready`||e.status===`off`)&&i?.state!==`off`;return(0,C.jsxs)(C.Fragment,{children:[e.warnings.map(e=>(0,C.jsx)(Ex,{entityId:e,device:a},e)),(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h3`,{children:t(`appliance_controls`)}),(0,C.jsxs)(`div`,{className:`buttons`,children:[r.power&&(0,C.jsx)(xx,{entityId:r.power,device:a,label:t(`appliance_power`),icon:`mdi:power`}),r.program&&(0,C.jsx)(Sx,{entityId:r.program,disabled:e.busy}),r.start&&s&&(0,C.jsx)(bx,{entityId:r.start,label:`appliance_start`,icon:`mdi:play`,color:n.colors.success}),r.pause&&e.status===`running`&&(0,C.jsx)(bx,{entityId:r.pause,label:`appliance_pause`,icon:`mdi:pause`}),r.resume&&e.status===`paused`&&(0,C.jsx)(bx,{entityId:r.resume,label:`appliance_resume`,icon:`mdi:play`}),r.abort&&(e.busy||e.status===`delayed`)&&(0,C.jsx)(bx,{entityId:r.abort,label:`appliance_abort`,icon:`mdi:stop`,confirm:!0})]})]}),o.length>0&&(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h3`,{children:t(`appliance_options`)}),(0,C.jsx)(`div`,{className:`buttons`,children:o.map(e=>(0,C.jsx)(xx,{entityId:e,device:a},e))})]}),(0,C.jsx)(Tx,{view:e})]})},Ox=(0,v.memo)(({open:e,onClose:t,view:n,name:r,state:i,color:a,icon:o})=>{let s=Y(),c=B(),l=J(),u=[i,n.busy&&n.at?s(`appliance_done_at`,{time:yf(n.at,l)}):void 0].filter(Boolean).join(` · `);return(0,C.jsx)(pp,{open:e,onClose:t,title:r,subtitle:u,icon:o,iconColor:n.busy?a:void 0,width:64,children:(0,C.jsxs)(vx,{style:{"--appliance-color":a,"--warn-color":c.colors.warm},children:[(0,C.jsxs)(`div`,{className:`top`,children:[(0,C.jsx)(`div`,{className:`picture`,children:(0,C.jsx)(Ob,{kind:n.kind,status:n.online?n.status:`off`,doorOpen:n.doorOpen,progress:n.busy?n.progress:null,readout:n.remaining===null?n.status===`finished`?`End`:``:Lb(n.remaining),color:a,label:`${r}: ${i}`})}),(0,C.jsxs)(`div`,{className:`run`,children:[(0,C.jsx)(`span`,{className:`program`,children:n.program??i}),n.phase&&(0,C.jsx)(`span`,{className:`phase`,children:n.phase}),n.busy&&n.remaining!==null&&(0,C.jsx)(`span`,{className:`phase`,children:s(`appliance_left`,{time:Lb(n.remaining)})}),n.status===`delayed`&&n.at&&(0,C.jsx)(`span`,{className:`phase`,children:s(`appliance_starts_at`,{time:yf(n.at,l)})}),n.progress!==null&&(0,C.jsx)(`div`,{className:`bar`,role:`progressbar`,"aria-valuenow":n.progress,"aria-valuemin":0,"aria-valuemax":100,children:(0,C.jsx)(`span`,{style:{width:`${n.progress}%`}})})]})]}),n.plug?(0,C.jsx)(_x,{view:n}):n.entities&&(0,C.jsx)(Dx,{view:n})]})})});function kx(e){let t=L(t=>JSON.stringify(e?Mb(e,t.entitiesRegistryDisplay):null));return(0,v.useMemo)(()=>JSON.parse(t),[t])}function Ax(e){let t=L(t=>JSON.stringify(e?Zb(e,t.entitiesRegistryDisplay,t.devices):null));return(0,v.useMemo)(()=>JSON.parse(t),[t])}function jx(e){let t=L(t=>{if(!e)return`null`;let n={};for(let[r,i]of Object.entries(e)){let e=r!==`entry`&&i?t.entities[i]:void 0;e&&(n[r]={state:e.state,attributes:e.attributes,last_updated:e.last_updated})}return JSON.stringify(n)});return(0,v.useMemo)(()=>JSON.parse(t),[t])}var Mx=e=>e&&![`unknown`,`unavailable`,`none`].includes(e)?e:void 0;function Nx(e,t){let n=J(),r=Ax(e),i=jx(r),a=kx(r?void 0:e),o=q(a?.operation),s=q(a?.power),c=q(a?.powerState),l=q(a?.door),u=q(a?.doorState),d=q(a?.progress),f=q(a?.remaining),p=q(a?.estimated),m=q(a?.startIn),h=q(a?.finishIn),g=q(a?.activeProgram),_=q(a?.program),v=q(a?.phase),y=q(a?.connection),b=q(a?.salt),x=q(a?.rinseAid),S=q(a?.idos1),C=q(a?.idos2),w=L(e=>(a?.warnings??[]).filter(t=>e.entities[t]?.state===`on`).join(` `)),T=$p(3e4),ee=s?s.state===`on`:c?c.state===`on`:void 0,E=Pb(Mx(o?.state),ee),te=Fb(E),D=Nb(_?.attributes.options??g?.attributes.options,t),ne=Mx(g?.state)??(E===`off`?void 0:Mx(_?.state)),re=e=>Ib(Mx(e?.state),e?.attributes.unit_of_measurement),ie=te?re(f)??re(p):null,ae=E===`delayed`?re(m)??re(h):null,oe=ie??ae,se=Date.parse((te?f?.last_updated??p?.last_updated:m?.last_updated)??``),ce=Number.isFinite(se)?Math.max(se,T-6e4):T,le=oe!==null&&oe>0?new Date(Math.round((ce+oe*6e4)/6e4)*6e4):null,ue=l?.state===`on`||[`open`,`ajar`].includes(u?.state??``),de=[[`salt`,b],[`rinse_aid`,x],[`idos1`,S],[`idos2`,C]].filter(([,e])=>zb(e?.state)).map(([e])=>e);if(r&&i){let e=ox(r,i,T);return{entities:null,kind:e.kind,status:e.status,busy:Fb(e.status),online:i.state!==void 0&&e.status!==`unknown`,program:e.program??void 0,phase:e.phase??void 0,progress:e.progress,remaining:e.remaining,at:e.at,doorOpen:!1,low:[],warnings:[],plug:e.info}}return{entities:a,kind:D,status:E,busy:te,online:y?y.state===`on`:!!o&&o?.state!==`unavailable`,program:Gb(ne,n),phase:te?Kb(Mx(v?.state),n):void 0,progress:te?Rb(Mx(d?.state)):E===`finished`?100:null,remaining:oe,at:le,doorOpen:ue,low:de,warnings:w.split(` `).filter(Boolean)}}var Px={off:`off`,ready:`appliance_ready`,delayed:`appliance_delayed`,running:`appliance_running`,paused:`appliance_paused`,attention:`appliance_attention`,finished:`appliance_finished`,error:`appliance_error`,aborting:`appliance_aborting`,unknown:`unknown`};function Fx(e,t){return e===`finished`?t.colors.success:e===`attention`||e===`paused`||e===`delayed`?t.colors.warm:e===`error`||e===`aborting`?t.colors.alert:t.colors.accent}var Ix={dishwasher:`mdi:dishwasher`,washer:`mdi:washing-machine`,dryer:`mdi:tumble-dryer`};function Lx(e){let t=Y(),n=J();if(e.plug){if(!e.online)return t(`unavailable`);if(e.status===`running`&&e.remaining!==null)return t(`appliance_left`,{time:Lb(e.remaining)});if(e.status===`running`&&e.plug.elapsed!==null)return t(`plug_running_for`,{time:Lb(e.plug.elapsed)});let r=e.plug.lastRun;return e.status===`finished`&&r?.minutes!=null?t(`plug_done_at`,{time:yf(new Date(r.start.getTime()+r.minutes*6e4),n)}):t(Px[e.status])}return e.entities?e.online?e.status===`running`&&e.remaining!==null?t(`appliance_left`,{time:Lb(e.remaining)}):e.status===`delayed`&&e.at?t(`appliance_starts_at`,{time:yf(e.at,n)}):e.doorOpen&&!e.busy?t(`appliance_door_open`):t(Px[e.status]):t(`unavailable`):t(`not_found`)}var Rx=U(Mf)`
  /* Asked how big it came out, in units (one to the em): see the end. */
  container-type: size;
  font-size: ${W(1)};
  cursor: pointer;
  ${({theme:e})=>Df(e.bubble.hover)}

  &:focus-visible {
    outline: 2px solid ${({theme:e})=>e.colors.accent};
  }

  .body {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: ${W(.4)};
    height: 100%;
    padding: ${W(.7)};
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
    gap: ${W(.2)};
    min-width: 0;
  }

  .text > span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .name {
    font-size: ${W(1.05)};
    font-weight: 600;
  }

  .state {
    font-size: ${W(.95)};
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
    gap: ${W(.5)};
    font-size: ${W(.9)};
    color: ${({theme:e})=>e.text.secondary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .details .row svg {
    flex: none;
    font-size: ${W(1.1)};
  }

  .details .row.warn {
    color: ${({theme:e})=>e.colors.warm};
  }

  .bar {
    height: ${W(.45)};
    border-radius: ${W(.3)};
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
    top: ${W(.6)};
    right: ${W(.6)};
    width: ${W(2)};
    height: ${W(2)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${W(1.15)};
    color: #1b1b1b;
    background: ${({theme:e})=>e.colors.warm};
  }

  /* Wide enough: the picture at the left, the words and the run beside it. */
  @container (width >= 18em) and (height < 22em) {
    .body {
      flex-direction: row;
      align-items: stretch;
      gap: ${W(.9)};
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
      gap: ${W(.5)};
    }

    .details {
      display: flex;
      flex-direction: column;
      gap: ${W(.4)};
    }
  }

  /* Tall and wide: the words under the picture, and the run under them. */
  @container (width >= 18em) and (height >= 22em) {
    .details {
      display: flex;
      flex-direction: column;
      gap: ${W(.4)};
    }
  }

  /* Small: tighter, and the name alone over the state. */
  @container (height < 10em) {
    .body {
      padding: ${W(.5)};
      gap: ${W(.2)};
    }

    .name {
      font-size: ${W(.95)};
    }

    .state {
      font-size: ${W(.85)};
    }
  }
`,zx=e=>e.status===`finished`?`End`:e.status===`off`||!e.online?``:e.remaining===null?e.status===`ready`?`--:--`:``:Lb(e.remaining),Bx=({tile:e,kind:t})=>{let n=Y(),r=B(),i=J(),a=Nx(e.entity||void 0,t),o=L(t=>{let n=t.entitiesRegistryDisplay[e.entity]?.device_id,r=n?t.devices[n]:void 0;return r?.name_by_user||r?.name||void 0}),[s,c]=(0,v.useState)(!1),l=Lx(a),u=Fx(a.status,r),d=a.busy||a.status===`finished`||a.status===`attention`,f=e.name||o||n(`tile_${a.kind}`),p=a.low.length>0||a.warnings.length>0;return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(Rx,{"data-on":d,"data-press":!0,style:{"--on-color":u},role:`button`,tabIndex:0,"aria-label":f,onClick:()=>(a.entities||a.plug)&&c(!0),onKeyDown:e=>{!(a.entities||a.plug)||e.target!==e.currentTarget||e.key!==`Enter`&&e.key!==` `||(e.preventDefault(),c(!0))},children:[(0,C.jsxs)(`div`,{className:`body`,children:[(0,C.jsx)(`div`,{className:`art`,children:(0,C.jsx)(Ob,{kind:a.kind,status:a.online?a.status:`off`,doorOpen:a.doorOpen,progress:a.busy?a.progress:null,readout:zx(a),color:u,label:`${f}: ${l}`})}),(0,C.jsxs)(`div`,{className:`side`,children:[(0,C.jsxs)(`div`,{className:`text`,children:[(0,C.jsx)(`span`,{className:`name`,children:f}),(0,C.jsx)(`span`,{className:`state`,"data-tone":d?`on`:void 0,children:l})]}),(0,C.jsxs)(`div`,{className:`details`,children:[a.program&&(0,C.jsxs)(`span`,{className:`row`,children:[(0,C.jsx)(Z,{icon:`mdi:format-list-bulleted`}),[a.program,a.phase].filter(Boolean).join(` · `)]}),a.at&&a.busy&&(0,C.jsxs)(`span`,{className:`row`,children:[(0,C.jsx)(Z,{icon:`mdi:flag-checkered`}),n(`appliance_done_at`,{time:yf(a.at,i)})]}),a.busy&&a.progress!==null&&(0,C.jsx)(`div`,{className:`bar`,role:`progressbar`,"aria-valuenow":a.progress,"aria-valuemin":0,"aria-valuemax":100,children:(0,C.jsx)(`span`,{style:{width:`${a.progress}%`}})}),a.low.map(e=>(0,C.jsxs)(`span`,{className:`row warn`,children:[(0,C.jsx)(Z,{icon:`mdi:alert-circle-outline`}),n(`appliance_low_${e}`)]},e))]})]})]}),p&&(0,C.jsx)(`span`,{className:`badge`,"data-tip":n(`appliance_needs_care`),children:(0,C.jsx)(Z,{icon:`mdi:exclamation-thick`})})]}),(a.entities||a.plug)&&(0,C.jsx)(Ox,{open:s,onClose:()=>c(!1),view:a,name:f,state:l,color:u,icon:e.icon||Ix[a.kind]})]})},Vx=(0,v.memo)(e=>(0,C.jsx)(Bx,{...e,kind:`dishwasher`})),Hx=(0,v.memo)(e=>(0,C.jsx)(Bx,{...e,kind:`washer`})),Ux=(0,v.memo)(e=>(0,C.jsx)(Bx,{...e,kind:`dryer`})),Wx=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(Wx||{}),Gx=[0,1],Kx=[1,0],qx=[2,3],Jx=[3,2],Yx={L:Gx,M:Kx,Q:qx,H:Jx},Xx=/^\d*$/,Zx=/^[A-Z0-9 $%*+./:-]*$/,Qx=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,$x=1,eS=40,tS=3,nS=3,rS=40,iS=10,aS=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],oS=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],sS=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<$x||e>eS)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,Wx.Timing),this.setFunctionModule(e,6,e%2==0,Wx.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,lS(r,e));this.setFunctionModule(8,7,lS(r,6)),this.setFunctionModule(8,8,lS(r,7)),this.setFunctionModule(7,8,lS(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,lS(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,lS(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,lS(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=lS(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,Wx.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,Wx.Alignment)}setFunctionModule(e,t,n,r=Wx.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==wS(t,n))throw RangeError(`Invalid argument`);let r=oS[n[0]][t],i=aS[n[0]][t],a=Math.floor(CS(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=TS(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=ES(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(CS(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=lS(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=tS:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*rS),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*rS}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=tS:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*rS),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*rS}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=nS)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*iS,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function cS(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function lS(e,t){return!!(e>>>t&1)}var uS=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},dS=[1,10,12,14],fS=[2,9,11,13],pS=[4,8,16,16];function mS(e,t){return e[Math.floor((t+7)/17)+1]}function hS(e){let t=[];for(let n of e)cS(n,8,t);return new uS(pS,e.length,t)}function gS(e){if(!yS(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);cS(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new uS(dS,e.length,t)}function _S(e){if(!bS(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=Qx.indexOf(e.charAt(n))*45;r+=Qx.indexOf(e.charAt(n+1)),cS(r,11,t)}return n<e.length&&cS(Qx.indexOf(e.charAt(n)),6,t),new uS(fS,e.length,t)}function vS(e){return e===``?[]:yS(e)?[gS(e)]:bS(e)?[_S(e)]:[hS(SS(e))]}function yS(e){return Xx.test(e)}function bS(e){return Zx.test(e)}function xS(e,t){let n=0;for(let r of e){let e=mS(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function SS(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function CS(e){if(e<$x||e>eS)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function wS(e,t){return Math.floor(CS(e)/8)-aS[t[0]][e]*oS[t[0]][e]}function TS(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=DS(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=DS(n,2)}return t}function ES(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=DS(t,e))}return n}function DS(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function OS(e,t,n=1,r=40,i=-1,a=!0){if(!($x<=n&&n<=r&&r<=eS)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=wS(o,t)*8,i=xS(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[Kx,qx,Jx])a&&s<=wS(o,e)*8&&(t=e);let c=[];for(let t of e){cS(t.mode[0],4,c),cS(t.numChars,mS(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=wS(o,t)*8;cS(0,Math.min(4,l-c.length),c),cS(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)cS(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new sS(o,t,u,i)}function kS(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?vS(e):Array.isArray(e)?[hS(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=OS(c,Yx[n],i,a,o,r),u=AS({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function AS(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=Wx.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}var jS=U.div`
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
    font-size: ${W(3)};
  }
`,MS=`#ffffff`,NS=(e,t,n)=>e<7&&t<7||e>=n-7&&t<7||e<7&&t>=n-7,PS=({payload:e,icon:t=`mdi:wifi`})=>{let{data:n,size:r}=(0,v.useMemo)(()=>kS(e,{ecc:`H`,border:0}),[e]),i=Math.ceil(r*.26),a=(r-i)/2,o=(e,t)=>e+1>a&&e<a+i&&t+1>a&&t<a+i,s=[];n.forEach((e,t)=>e.forEach((e,n)=>{e&&!NS(n,t,r)&&!o(n,t)&&s.push((0,C.jsx)(`circle`,{cx:n+.5,cy:t+.5,r:.47},`${n}-${t}`))}));let c=[[0,0],[r-7,0],[0,r-7]];return(0,C.jsxs)(jS,{children:[(0,C.jsxs)(`svg`,{viewBox:`0 0 ${r} ${r}`,role:`img`,"aria-hidden":`true`,children:[(0,C.jsx)(`g`,{fill:MS,children:s}),c.map(([e,t])=>(0,C.jsxs)(`g`,{children:[(0,C.jsx)(`rect`,{x:e+.5,y:t+.5,width:6,height:6,rx:1.9,fill:`none`,stroke:MS,strokeWidth:1}),(0,C.jsx)(`rect`,{x:e+2,y:t+2,width:3,height:3,rx:.9,fill:MS})]},`${e}-${t}`))]}),(0,C.jsx)(`span`,{className:`badge`,children:(0,C.jsx)(Z,{icon:t})})]})},FS=16,IS=U.div`
  display: flex;
  align-items: center;
  gap: ${W(.6)};

  button {
    flex: 0 0 auto;
    width: ${W(2.6)};
    height: ${W(2.6)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${W(1.3)};
    color: ${({theme:e})=>e.text.secondary};
    background-color: ${({theme:e})=>e.bubble.icon};
    ${({theme:e})=>Q(e.bubble.hover,e.bubble.pressed)}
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
    grid-template-columns: repeat(${FS}, minmax(0, 1fr));
    gap: ${W(.2)};
    height: ${W(.8)};
    /* A finger's height to land on, the steps drawn in its middle. */
    padding: ${W(.9)} 0;
    box-sizing: content-box;
    cursor: pointer;
    touch-action: none;
  }

  .steps[data-disabled='true'] {
    cursor: default;
  }

  .steps span {
    border-radius: ${W(.2)};
    background: ${({theme:e})=>e.bubble.header};
    transition: background 0.2s ease;
  }

  .steps span[data-lit='true'] {
    background: ${({theme:e})=>e.colors.accent};
  }

  .level {
    flex: 0 0 auto;
    min-width: ${W(3.4)};
    text-align: right;
    font-size: ${W(.95)};
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    color: ${({theme:e})=>e.text.secondary};
  }

  .level.stretch {
    flex: 1 1 auto;
    text-align: center;
  }
`,LS=(0,v.memo)(({entityId:e,volume:t})=>{let n=Y(),r=q(e),i=X(),a=S_(r?.attributes.supported_features),o=w_(r),s=(t,n)=>void i(`media_player`,t,n,{entity_id:e}),c=o&&a.volumeSet,l=xp((e,t)=>Sp(e,t,`x`),e=>c&&s(`volume_set`,{volume_level:Math.round(e*100)/100}),r?.attributes.volume_level),u=l.value??t.level??0,d=o?Math.round(u*FS):0,f=o?t.muted?n(`media_muted`):t.text:n(`off`);return(0,C.jsxs)(IS,{"aria-label":n(`media_volume`),children:[(0,C.jsx)(`button`,{type:`button`,"aria-label":n(`media_mute`),"data-tip":n(`media_mute`),"aria-pressed":t.muted,disabled:!o||!a.volumeMute,onClick:()=>s(`volume_mute`,{is_volume_muted:!t.muted}),children:(0,C.jsx)(Z,{icon:t.muted?`mdi:volume-off`:uv(t.level,t.muted)})}),a.volumeSet?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`div`,{className:`steps`,ref:c?l.ref:void 0,"data-disabled":!c,"aria-hidden":`true`,children:Array.from({length:FS},(e,t)=>(0,C.jsx)(`span`,{"data-lit":t<d},t))}),(0,C.jsx)(`span`,{className:`level`,children:f})]}):(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`button`,{type:`button`,"aria-label":n(`media_volume_down`),disabled:!o||!a.volumeStep,onClick:()=>s(`volume_down`),children:(0,C.jsx)(Z,{icon:`mdi:volume-minus`})}),(0,C.jsx)(`span`,{className:`level stretch`,children:f}),(0,C.jsx)(`button`,{type:`button`,"aria-label":n(`media_volume_up`),disabled:!o||!a.volumeStep,onClick:()=>s(`volume_up`),children:(0,C.jsx)(Z,{icon:`mdi:volume-plus`})})]})]})}),RS=`music_assistant`,zS=[`playlist`,`album`,`artist`,`track`,`radio`],BS=e=>typeof e==`string`?e:``;function VS(e,t=``){if(!e||typeof e!=`object`)return null;let n=e,r=BS(n.uri),i=BS(n.name);if(!r||!i)return null;let a=(Array.isArray(n.artists)?n.artists:[]).map(e=>BS(e&&typeof e==`object`?e.name:e)).filter(Boolean).join(`, `),o=n.image,s=typeof o==`string`?o:o&&typeof o==`object`?BS(o.path??o.url):``;return{uri:r,name:BS(n.version)?`${i} (${BS(n.version)})`:i,kind:BS(n.media_type)||t,by:a||BS(n.owner),image:s||void 0,favorite:n.favorite===!0}}function HS(e,t){let n=e&&typeof e==`object`?e.items:void 0;return(Array.isArray(n)?n:[]).map(e=>VS(e,t)).filter(e=>e!==null)}var US={playlist:`playlists`,album:`albums`,artist:`artists`,track:`tracks`,radio:`radio`};function WS(e,t){if(!e||typeof e!=`object`)return[];let n=e;return(t?[t]:zS).flatMap(e=>{let t=n[US[e]];return(Array.isArray(t)?t:[]).map(t=>VS(t,e)).filter(e=>e!==null)})}var GS={available:!1,enabled:!1,url:null,karaoke:null},KS=(e,t)=>e[t]?.attributes.device_class===`tv`;function qS(e,t){return YS(e,t).filter(t=>KS(e,t))}function JS(e){return e?.state===`playing`?e.attributes.media_content_id===`party`||/party/i.test(String(e.attributes.media_title??``)):!1}function YS(e,t){return Object.keys(e).filter(n=>n.startsWith(`media_player.`)&&t(n)===`music_assistant`&&e[n]?.state!==`unavailable`).sort((t,n)=>String(e[t]?.attributes.friendly_name??t).localeCompare(String(e[n]?.attributes.friendly_name??n)))}function XS(e,t,n){return e.find(e=>e.player_id===t)??e.find(e=>e.entity_id===n)??e.find(e=>e.state===`playing`)??e[0]}var ZS={queueId:null,currentIndex:null,total:0,lockedIndex:null,items:[]},QS=e=>typeof e==`number`&&Number.isInteger(e)?e:null;function $S(e){if(!e||typeof e!=`object`)return ZS;let t=e,n=(Array.isArray(t.items)?t.items:[]).map(e=>{if(!e||typeof e!=`object`)return null;let t=e,n=BS(t.queue_item_id),r=QS(t.index);if(!n||r===null)return null;let i=typeof t.duration==`number`&&t.duration>0?t.duration:null;return{id:n,index:r,name:BS(t.name)||n,artist:BS(t.artist)||null,album:BS(t.album)||null,duration:i,image:BS(t.image)||null,available:t.available!==!1}}).filter(e=>e!==null);return{queueId:BS(t.queue_id)||null,currentIndex:QS(t.current_index),total:QS(t.total)??n.length,lockedIndex:QS(t.locked_index),items:n}}function eC(e,t){return t.index>Math.max(e.currentIndex??-1,e.lockedIndex??-1)}var tC=U.div`
  display: flex;
  flex-direction: column;
  gap: ${W(.6)};

  /* The join code, as large as the column, on its own card. */
  .code {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${W(.6)};
    padding: ${W(1)};
    border-radius: ${W(1)};
    background: ${({theme:e})=>e.bubble.background};
    box-shadow: inset 0 0 0 1px color-mix(in srgb, ${({theme:e})=>e.colors.warm} 45%, transparent);
  }

  .code .qr {
    width: 100%;
    max-width: ${W(15)};
    aspect-ratio: 1;
  }

  .code .scan {
    font-size: ${W(1)};
    font-weight: 600;
    text-align: center;
  }

  .code .hint {
    font-size: ${W(.8)};
    color: ${({theme:e})=>e.text.secondary};
    text-align: center;
  }
`,nC={needs_token:`music_party_needs_token`,no_party:`music_party_no_plugin`,failed:`music_party_failed`},rC=({id:e})=>{let t=Y(),n=B(),r=X(),i=q(e);if(!i)return null;let a=JS(i),o=i.attributes.friendly_name??e;return(0,C.jsx)(bp,{name:t(`music_party_on_display`,{name:o}),state:t(a?`music_party_shown`:`music_party_show`),icon:`mdi:television-play`,iconColor:a?n.colors.warm:void 0,active:a,lit:a,onClick:()=>void(a?r(`media_player`,`turn_off`,void 0,{entity_id:e}):r(`media_player`,`play_media`,{media_content_type:`dashboard`,media_content_id:`party`},{entity_id:e}))})},iC=(0,v.memo)(({party:e,busy:t,error:n,setEnabled:r,setKaraoke:i,displays:a,code:o=!0})=>{let s=Y(),c=B();return(0,C.jsxs)(tC,{children:[o&&e.enabled&&e.url&&(0,C.jsxs)(`div`,{className:`code`,children:[(0,C.jsx)(`span`,{className:`qr`,children:(0,C.jsx)(PS,{payload:e.url,icon:`mdi:party-popper`})}),(0,C.jsx)(`span`,{className:`scan`,children:s(`music_party_scan`)}),(0,C.jsx)(`span`,{className:`hint`,children:s(`music_party_scan_hint`)})]}),(0,C.jsx)(bp,{name:s(`music_party_mode`),state:t?s(`music_party_switching`):n?s(nC[n.code]):e.enabled?s(`music_party_on`):s(`off`),icon:`mdi:party-popper`,iconColor:e.enabled?c.colors.warm:void 0,active:e.enabled,lit:e.enabled,onClick:t?void 0:()=>r(!e.enabled)}),e.enabled&&e.karaoke!==null&&(0,C.jsx)(bp,{name:s(`music_party_karaoke`),state:e.karaoke?s(`on`):s(`off`),icon:`mdi:microphone-variant`,iconColor:e.karaoke?c.colors.warm:void 0,active:e.karaoke,lit:e.karaoke,onClick:t?void 0:()=>i(!e.karaoke)}),e.enabled&&a.map(e=>(0,C.jsx)(rC,{id:e},e))]})}),aC=U.div`
  display: flex;
  gap: ${W(.6)};

  button {
    flex: 1 1 0;
    min-width: 0;
    height: ${W(2.8)};
    border-radius: ${W(1.4)};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${W(1.35)};
    font-variant-numeric: tabular-nums;
    background-color: ${({theme:e})=>e.bubble.icon};
    ${({theme:e})=>Q(e.bubble.hover,e.bubble.pressed)}
  }
`,oC=(0,v.memo)(({music:e,now:t,volume:n=!1,className:r})=>{let i=Y(),a=e.target?.player_id;if(!a)return null;let o=t=>void e.command(t,{player_id:a});return(0,C.jsxs)(`div`,{className:r,style:{display:`flex`,flexDirection:`column`,gap:`inherit`},children:[(0,C.jsxs)(aC,{children:[(0,C.jsx)(`button`,{type:`button`,"aria-label":i(`media_previous`),"data-tip":i(`media_previous`),onClick:()=>o(`players/cmd/previous`),children:(0,C.jsx)(Z,{icon:`mdi:skip-previous`})}),(0,C.jsx)(`button`,{type:`button`,"aria-label":t.playing?i(`media_pause`):i(`media_play`),"data-tip":t.playing?i(`media_pause`):i(`media_play`),onClick:()=>o(`players/cmd/play_pause`),children:(0,C.jsx)(Z,{icon:t.playing?`mdi:pause`:`mdi:play`})}),(0,C.jsx)(`button`,{type:`button`,"aria-label":i(`media_next`),"data-tip":i(`media_next`),onClick:()=>o(`players/cmd/next`),children:(0,C.jsx)(Z,{icon:`mdi:skip-next`})})]}),n&&(0,C.jsxs)(aC,{children:[(0,C.jsx)(`button`,{type:`button`,"aria-label":i(`media_volume_down`),onClick:()=>o(`players/cmd/volume_down`),children:(0,C.jsx)(Z,{icon:`mdi:volume-minus`})}),(0,C.jsx)(`button`,{type:`button`,"aria-label":i(`media_volume`),disabled:!0,children:t.volume===null?`–`:`${Math.round(t.volume*100)} %`}),(0,C.jsx)(`button`,{type:`button`,"aria-label":i(`media_volume_up`),onClick:()=>o(`players/cmd/volume_up`),children:(0,C.jsx)(Z,{icon:`mdi:volume-plus`})})]})]})});function sC(e,t){let n=rd(),[r,i]=(0,v.useState)([]);return(0,v.useEffect)(()=>{if(!n||!e)return;let r=!0,a=()=>n.sendMessagePromise({type:`better_wall_dashboard/music_assistant/players`,entity_id:e}).then(e=>r&&i(Array.isArray(e)?e:[])).catch(()=>void 0);a();let o=window.setInterval(()=>void a(),t?4e3:2e4);return()=>{r=!1,window.clearInterval(o)}},[n,e,t]),r}function cC(e){let t=L(e=>Object.keys(e.entities).some(t=>t.startsWith(`media_player.`)&&e.entitiesRegistryDisplay[t]?.platform===`music_assistant`&&e.entities[t]?.attributes.device_class!==`tv`&&e.entities[t]?.state===`playing`)),n=sC(e,!1);return t||n.some(e=>e.state===`playing`)}function lC(){let e=L(e=>qS(e.entities,t=>e.entitiesRegistryDisplay[t]?.platform).join(` `));return(0,v.useMemo)(()=>e.split(` `).filter(Boolean),[e])}var uC=e=>{try{return window.localStorage.getItem(e)}catch{return null}},dC=(e,t)=>{try{window.localStorage.setItem(e,t)}catch{}};function fC(e){let t=`better-wall-dashboard:music-target:${e}`,[n,r]=(0,v.useState)(()=>uC(t));return[n,(0,v.useCallback)(e=>{dC(t,e),r(e)},[t])]}var pC=15e3;function mC(e){let t=rd(),[n,r]=(0,v.useState)(GS),[i,a]=(0,v.useState)(!1),[o,s]=(0,v.useState)(null),[c,l]=(0,v.useState)(0),u=(0,v.useCallback)(()=>l(e=>e+1),[]);(0,v.useEffect)(()=>{if(!t||!e)return;let n=!0,i=()=>t.sendMessagePromise({type:`better_wall_dashboard/music_assistant/party`,entity_id:e}).then(e=>n&&r(e)).catch(()=>n&&r(GS));i();let a=window.setInterval(()=>void i(),pC);return()=>{n=!1,window.clearInterval(a)}},[t,e,c]);let d=X(),f=lC(),p=(0,v.useCallback)(e=>Promise.allSettled(f.filter(t=>e||JS(L.getState().entities[t])).map(t=>e?d(`media_player`,`play_media`,{media_content_type:`dashboard`,media_content_id:`party`},{entity_id:t}):d(`media_player`,`turn_off`,void 0,{entity_id:t}))),[d,f]),m=(0,v.useCallback)(n=>{t&&e&&(a(!0),s(null),t.sendMessagePromise({type:`better_wall_dashboard/music_assistant/set_party`,entity_id:e,...n}).then(e=>{r(t=>({...e,entry_id:t.entry_id})),n.enabled!==void 0&&p(n.enabled&&e.enabled)}).catch(e=>s({code:e?.code===`needs_token`||e?.code===`no_party`?e.code:`failed`,message:e?.message??String(e)})).finally(()=>a(!1)))},[t,e,p]),h=(0,v.useCallback)(e=>m({enabled:e}),[m]),g=(0,v.useCallback)(e=>m({karaoke:e}),[m]);return{party:{available:n.available,enabled:n.enabled,url:n.url,karaoke:n.karaoke??null},entryId:n.entry_id??null,busy:i,error:o,setEnabled:h,setKaraoke:g,refresh:u}}function hC(e,t,n=!1){let r=rd(),i=sC(t||void 0,n),a=lC(),[o,s]=fC(e),c=XS(i,o,t),l=mC(t||void 0);return{entity:t,players:i,displays:a,target:c,setTarget:s,command:(0,v.useCallback)((e,n)=>r?.sendMessagePromise({type:`better_wall_dashboard/music_assistant/command`,entity_id:t,command:e,args:n}),[r,t]),...l}}var gC=4e3;function _C(e,t,n){let r=rd(),[i,a]=(0,v.useState)({key:``,queue:ZS}),[o,s]=(0,v.useState)(0),c=(0,v.useCallback)(()=>s(e=>e+1),[]),l=`${e}|${t}`;return(0,v.useEffect)(()=>{if(!r||!e||!t||!n)return;let i=!0,o=()=>r.sendMessagePromise({type:`better_wall_dashboard/music_assistant/queue`,entity_id:e,player_id:t}).then(e=>i&&a({key:l,queue:$S(e)})).catch(()=>i&&a({key:l,queue:ZS}));o();let s=window.setInterval(()=>void o(),gC);return()=>{i=!1,window.clearInterval(s)}},[r,e,t,n,o,l]),{queue:i.key===l?i.queue:ZS,loaded:i.key===l,refresh:c}}var vC=new Map;function yC(e){let t=rd(),[,n]=(0,v.useState)(0),r=e.filter(e=>e.startsWith(`http://`)).filter(e=>!vC.has(e)).join(`
`);return(0,v.useEffect)(()=>{if(!t||!r)return;let e=!0;return t.sendMessagePromise({type:`better_wall_dashboard/music_assistant/images`,urls:r.split(`
`)}).then(t=>{for(let[e,n]of Object.entries(t))vC.set(e,n);e&&n(e=>e+1)}).catch(()=>void 0),()=>{e=!1}},[t,r]),Object.fromEntries(e.map(e=>[e,e.startsWith(`http://`)?vC.get(e)??``:e]))}function bC(e,t,n){let r=X(),[i,a]=(0,v.useState)({key:``,items:[],failed:!1}),o=n.trim(),s=`${e}|${t}|${o}`;return(0,v.useEffect)(()=>{if(!e)return;let n=!0,i=window.setTimeout(()=>{(o?r(`music_assistant`,`search`,{config_entry_id:e,name:o,media_type:[t],limit:40},void 0,!0).then(e=>WS(e?.response,t)):r(`music_assistant`,`get_library`,{config_entry_id:e,media_type:t,limit:120,order_by:t===`track`?`last_played_desc`:`name`},void 0,!0).then(e=>HS(e?.response,t))).then(e=>n&&a({key:s,items:e,failed:!1})).catch(()=>n&&a({key:s,items:[],failed:!0}))},o?400:0);return()=>{n=!1,window.clearTimeout(i)}},[r,e,t,o,s]),{items:i.key===s?i.items:[],loading:!!e&&i.key!==s,failed:i.key===s&&i.failed}}function xC(e){let t=q(e?.entity_id??void 0),n=od(),r=yC(e?.image?[e.image]:[]);if(e){if(t){let r=t.attributes,i=T_(r),a=Number(r.volume_level);return{entityId:e.entity_id,name:r.friendly_name??e.name,state:t.state,playing:t.state===`playing`,on:w_(t),title:r.media_title,artist:r.media_artist,album:r.media_album_name,image:i&&i.startsWith(`/`)&&n?n(i):i,volume:Number.isFinite(a)&&r.volume_level!==void 0?a:null,muted:r.is_volume_muted===!0}}return{name:e.name,state:e.state,playing:e.state===`playing`,on:e.powered!==!1&&(e.state!==`idle`||!!e.title),title:e.title??void 0,artist:e.artist??void 0,album:e.album??void 0,image:e.image&&r[e.image]||void 0,volume:e.volume,muted:e.muted}}}var SC=U.div`
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: ${W(.3)};
  scrollbar-width: thin;

  .heading {
    padding: ${W(.6)} ${W(.4)} ${W(.2)};
    font-size: ${W(.85)};
    font-weight: 600;
    color: ${({theme:e})=>e.text.secondary};
  }

  .empty {
    padding: ${W(2)};
    text-align: center;
    color: ${({theme:e})=>e.text.muted};
  }
`,CC=U.div`
  display: flex;
  align-items: center;
  gap: ${W(.4)};
  min-width: 0;
  border-radius: ${W(.9)};
  background: ${({theme:e,$current:t})=>t?e.bubble.header:`transparent`};

  .play {
    flex: 1 1 auto;
    display: flex;
    align-items: center;
    gap: ${W(.8)};
    min-width: 0;
    padding: ${W(.45)} ${W(.5)};
    border-radius: ${W(.9)};
    text-align: left;
    ${({theme:e})=>Q(`transparent`,e.bubble.pressed)}
  }

  .play:disabled {
    opacity: 0.45;
  }

  .thumb {
    flex: 0 0 auto;
    width: ${W(3.2)};
    height: ${W(3.2)};
    border-radius: ${W(.5)};
    object-fit: cover;
    background: ${({theme:e})=>e.bubble.icon};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${W(1.4)};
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
    font-size: ${W(1)};
    font-weight: ${({$current:e})=>e?700:600};
    color: ${({theme:e,$current:t})=>t?e.colors.accent:e.text.primary};
  }

  .by {
    font-size: ${W(.82)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .length {
    flex: 0 0 auto;
    font-size: ${W(.82)};
    font-variant-numeric: tabular-nums;
    color: ${({theme:e})=>e.text.muted};
  }

  /* As wide on every row, so the lengths line up whatever a row offers. */
  .actions {
    flex: 0 0 auto;
    display: ${({$actions:e})=>e?`flex`:`none`};
    justify-content: flex-end;
    gap: ${W(.2)};
    width: ${W(5.8)};
  }

  .action {
    flex: 0 0 auto;
    width: ${W(2.8)};
    height: ${W(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${W(1.25)};
    color: ${({theme:e})=>e.text.secondary};
    ${({theme:e})=>Q(`transparent`,e.bubble.pressed)}
  }
`,wC=({item:e,image:t,current:n,free:r,next:i,actions:a,onPlay:o,onNext:s,onRemove:c})=>{let l=Y(),u=B(),d=od(),[f,p]=(0,v.useState)(!1),m=t&&t.startsWith(`/`)&&d?d(t):t;return(0,C.jsxs)(CC,{$current:n,$actions:a,"aria-current":n||void 0,children:[(0,C.jsxs)(`button`,{type:`button`,className:`play`,disabled:!e.available,onClick:o,"aria-label":`${l(`music_play_from_here`)}: ${e.name}`,children:[n?(0,C.jsx)(`span`,{className:`thumb`,children:(0,C.jsx)(Z,{icon:`mdi:equalizer`,color:u.colors.accent})}):m&&!f?(0,C.jsx)(`img`,{className:`thumb`,src:m,alt:``,loading:`lazy`,onError:()=>p(!0)}):(0,C.jsx)(`span`,{className:`thumb`,children:(0,C.jsx)(Z,{icon:`mdi:music-note`})}),(0,C.jsxs)(`span`,{className:`text`,children:[(0,C.jsx)(`span`,{className:`name`,children:e.name}),(e.artist||e.album)&&(0,C.jsx)(`span`,{className:`by`,children:[e.artist,e.album].filter(Boolean).join(` · `)})]}),e.duration!==null&&(0,C.jsx)(`span`,{className:`length`,children:k_(e.duration)})]}),(0,C.jsxs)(`span`,{className:`actions`,children:[r&&!i&&(0,C.jsx)(`button`,{type:`button`,className:`action`,"aria-label":l(`music_play_next`),"data-tip":l(`music_play_next`),onClick:s,children:(0,C.jsx)(Z,{icon:`mdi:playlist-play`})}),r&&(0,C.jsx)(`button`,{type:`button`,className:`action`,"aria-label":l(`music_remove_from_queue`),"data-tip":l(`music_remove_from_queue`),onClick:c,children:(0,C.jsx)(Z,{icon:`mdi:close`})})]})]})},TC=({queue:e,loading:t,onPlay:n,onNext:r,onRemove:i})=>{let a=Y(),o=yC(e.items.map(e=>e.image).filter(e=>!!e)),s=e.items.find(t=>t.index===e.currentIndex),c=e.items.filter(e=>e!==s),l=c.find(t=>eC(e,t)),u=t=>(0,C.jsx)(wC,{item:t,image:t.image&&o[t.image]||void 0,current:t===s,free:eC(e,t),next:t===l,actions:l!==void 0,onPlay:()=>n(t),onNext:()=>r(t),onRemove:()=>i(t)},t.id);if(e.items.length===0)return(0,C.jsx)(SC,{children:(0,C.jsx)(`span`,{className:`empty`,children:a(t?`music_loading`:`music_queue_empty`)})});let d=e.currentIndex===null?e.total:e.total-e.currentIndex-1;return(0,C.jsxs)(SC,{"aria-label":a(`music_queue`),children:[s&&(0,C.jsx)(`span`,{className:`heading`,children:a(`media_now_playing`)}),s&&u(s),c.length>0&&(0,C.jsx)(`span`,{className:`heading`,children:a(`music_up_next`,{count:Math.max(d,c.length)})}),c.map(u)]})},EC=U.div`
  flex: 1 1 auto;
  display: grid;
  grid-template-columns: minmax(${W(22)}, 1fr) minmax(0, 2.2fr);
  gap: ${W(1.4)};
  min-height: 0;

  h3 {
    margin: 0 0 ${W(.5)};
    font-size: ${W(1.05)};
    font-weight: 600;
    color: ${({theme:e})=>e.text.secondary};
  }

  .column {
    display: flex;
    flex-direction: column;
    gap: ${W(1)};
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
    gap: ${W(.8)};
    padding: ${W(1)};
    border-radius: ${W(1)};
    background: ${({theme:e})=>e.bubble.background};
  }

  .now .cover {
    width: 100%;
    aspect-ratio: 1;
    max-height: ${W(18)};
    object-fit: cover;
    border-radius: ${W(.8)};
    background: ${({theme:e})=>e.bubble.icon};
  }

  .now .placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${W(4)};
    color: ${({theme:e})=>e.text.muted};
  }

  .now .title {
    font-size: ${W(1.3)};
    font-weight: 700;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .now .artist {
    font-size: ${W(.95)};
    color: ${({theme:e})=>e.text.secondary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .bubbles {
    display: grid;
    gap: ${W(.6)};
  }

  .split {
    position: relative;
    min-width: 0;
  }

  .split:has(.move) > button:first-child {
    padding-right: ${W(3.6)};
  }

  .split > .move {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    width: ${W(3.6)};
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    border: 0;
    border-left: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 0 ${W(1.7)} ${W(1.7)} 0;
    background: none;
    color: ${({theme:e})=>e.text.secondary};
    font-size: ${W(1.2)};
    ${({theme:e})=>Q(e.bubble.hover,e.bubble.pressed)}
  }

  .library {
    display: flex;
    flex-direction: column;
    gap: ${W(.9)};
    min-width: 0;
    min-height: 0;
  }

  .bar {
    display: flex;
    align-items: center;
    gap: ${W(1)};
    flex-wrap: wrap;
  }

  .search {
    flex: 1 1 ${W(16)};
    display: flex;
    align-items: center;
    gap: ${W(.5)};
    height: ${W(3)};
    padding: 0 ${W(1)};
    border-radius: ${W(1.5)};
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
    font-size: ${W(1)};
  }

  .grid {
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${W(10.5)}, 1fr));
    align-content: start;
    gap: ${W(.9)};
    scrollbar-width: thin;
  }

  .empty {
    grid-column: 1 / -1;
    padding: ${W(2)};
    text-align: center;
    color: ${({theme:e})=>e.text.muted};
  }
`,DC=U.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: ${W(.35)};
  min-width: 0;

  .play {
    display: flex;
    flex-direction: column;
    gap: ${W(.35)};
    min-width: 0;
    padding: ${W(.4)};
    border-radius: ${W(.9)};
    text-align: left;
    ${({theme:e})=>Q(`transparent`,e.bubble.pressed)}
  }

  .art {
    width: 100%;
    aspect-ratio: 1;
    border-radius: ${W(.7)};
    object-fit: cover;
    background: ${({theme:e})=>e.bubble.icon};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${W(2.6)};
    color: ${({theme:e})=>e.text.muted};
  }

  .name,
  .by {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .name {
    font-size: ${W(.95)};
    font-weight: 600;
  }

  .by {
    font-size: ${W(.8)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .add {
    position: absolute;
    top: ${W(.8)};
    right: ${W(.8)};
    width: ${W(2.6)};
    height: ${W(2.6)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${W(1.3)};
    color: #fff;
    background-color: rgba(0, 0, 0, 0.5);
    ${({theme:e})=>Q(`rgba(0, 0, 0, 0.65)`,e.bubble.pressed)}
  }
`,OC={playlist:`mdi:playlist-music`,album:`mdi:album`,artist:`mdi:account-music`,track:`mdi:music-note`,radio:`mdi:radio`},kC={playlist:`music_playlists`,album:`music_albums`,artist:`music_artists`,track:`music_tracks`,radio:`music_radio`},AC=({item:e,kind:t,image:n,onPlay:r})=>{let i=Y(),a=od(),[o,s]=(0,v.useState)(!1),c=n&&n.startsWith(`/`)&&a?a(n):n;return(0,C.jsxs)(DC,{children:[(0,C.jsxs)(`button`,{type:`button`,className:`play`,onClick:()=>r(e,`play`),"aria-label":`${i(`media_play`)}: ${e.name}`,children:[c&&!o?(0,C.jsx)(`img`,{className:`art`,src:c,alt:``,loading:`lazy`,onError:()=>s(!0)}):(0,C.jsx)(`span`,{className:`art`,children:(0,C.jsx)(Z,{icon:OC[t]})}),(0,C.jsx)(`span`,{className:`name`,children:e.name}),e.by&&(0,C.jsx)(`span`,{className:`by`,children:e.by})]}),t!==`artist`&&t!==`radio`&&(0,C.jsx)(`button`,{type:`button`,className:`add`,"aria-label":i(`music_add_to_queue`),"data-tip":i(`music_add_to_queue`),onClick:()=>r(e,`add`),children:(0,C.jsx)(Z,{icon:`mdi:playlist-plus`})})]})},jC=({player:e,chosen:t,moveable:n,onChoose:r,onMove:i})=>{let a=Y(),o=B(),s=e.state===`playing`?e.title??a(`media_play`):e.state===`paused`?a(`media_pause`):e.powered===!1?a(`off`):a(`music_idle`);return(0,C.jsxs)(`div`,{className:`split`,children:[(0,C.jsx)(bp,{name:e.name,state:s,icon:t?`mdi:speaker-wireless`:e.type===`group`?`mdi:speaker-multiple`:`mdi:speaker`,iconColor:t?o.colors.accent:void 0,active:t||e.state===`playing`,lit:t,trailing:t?(0,C.jsx)(Z,{icon:`mdi:check`,color:o.colors.accent}):void 0,onClick:r}),n&&(0,C.jsx)(`button`,{type:`button`,className:`move`,"aria-label":a(`music_move_here`),"data-tip":a(`music_move_here`),onClick:i,children:(0,C.jsx)(Z,{icon:`mdi:swap-horizontal`})})]})},MC=({open:e,onClose:t,name:n,music:r})=>{let i=B();return(0,C.jsx)(pp,{open:e,onClose:t,title:n,subtitle:r.target?.name,icon:`mdi:music-box-multiple`,iconColor:i.colors.accent,full:!0,fixedBody:!0,children:(0,C.jsx)(NC,{music:r})})},NC=({music:e})=>{let t=Y(),{target:n,players:r,setTarget:i,entryId:a,party:o,refresh:s}=e;(0,v.useEffect)(()=>s(),[s]);let c=xC(n),[l,u]=(0,v.useState)(null),[d,f]=(0,v.useState)(()=>n?.state===`playing`||n?.state===`paused`?`queue`:`playlist`),p=d===`queue`,m=p?`playlist`:d,[h,g]=(0,v.useState)(``),{items:_,loading:y,failed:b}=bC(p?null:a,m,h),{queue:x,loaded:S,refresh:w}=_C(e.entity||void 0,n?.player_id,p),T=yC(_.map(e=>e.image).filter(e=>!!e)),ee=my(c?.entityId??``,`percent`,``,``),E=(t,r)=>{n&&e.command(`player_queues/play_media`,{queue_id:n.player_id,media:[t.uri],option:r})},te=(t,n)=>{x.queueId&&e.command(t,{queue_id:x.queueId,...n})?.finally(w)},D=e=>te(`player_queues/play_index`,{index:e.id}),ne=e=>te(`player_queues/move_item`,{queue_item_id:e.id,pos_shift:0}),re=e=>te(`player_queues/delete_item`,{item_id_or_index:e.id}),ie=t=>{n&&e.command(`player_queues/transfer`,{source_queue_id:n.player_id,target_queue_id:t,auto_play:!0}),i(t)};return(0,C.jsxs)(EC,{children:[(0,C.jsxs)(`div`,{className:`column`,children:[(0,C.jsxs)(`section`,{className:`now`,"aria-label":t(`media_now_playing`),children:[c?.image&&c.image!==l?(0,C.jsx)(`img`,{className:`cover`,src:c.image,alt:``,onError:()=>u(c.image)}):(0,C.jsx)(`span`,{className:`cover placeholder`,children:(0,C.jsx)(Z,{icon:`mdi:music`})}),(0,C.jsx)(`span`,{className:`title`,children:c?.on&&c.title?c.title:t(`media_nothing`)}),c?.on&&(c.artist||c.album)&&(0,C.jsx)(`span`,{className:`artist`,children:[c.artist,c.album].filter(Boolean).join(` · `)}),c?.entityId?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(gv,{entityId:c.on?c.entityId:void 0,seekable:!0}),(0,C.jsx)(mv,{entityId:c.entityId,full:!0}),ee.volume.level!==null&&(0,C.jsx)(LS,{entityId:c.entityId,volume:ee.volume})]}):c&&(0,C.jsx)(oC,{music:e,now:c,volume:!0})]}),o.available&&(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h3`,{children:t(`music_party`)}),(0,C.jsx)(iC,{party:o,busy:e.busy,error:e.error,setEnabled:e.setEnabled,setKaraoke:e.setKaraoke,displays:e.displays})]}),(0,C.jsxs)(`section`,{children:[(0,C.jsx)(`h3`,{children:t(`music_play_on`)}),(0,C.jsx)(`div`,{className:`bubbles`,children:r.map(e=>(0,C.jsx)(jC,{player:e,chosen:e.player_id===n?.player_id,moveable:e.player_id!==n?.player_id&&n?.state===`playing`,onChoose:()=>i(e.player_id),onMove:()=>ie(e.player_id)},e.player_id))})]})]}),(0,C.jsxs)(`div`,{className:`library`,children:[(0,C.jsxs)(`div`,{className:`bar`,children:[(0,C.jsx)(Qp,{label:t(`music_library`),value:d,options:[{value:`queue`,label:t(`music_queue`)},...zS.map(e=>({value:e,label:t(kC[e])}))],onChange:f}),!p&&(0,C.jsxs)(`label`,{className:`search`,children:[(0,C.jsx)(Z,{icon:`mdi:magnify`}),(0,C.jsx)(`input`,{type:`search`,value:h,placeholder:t(`music_search`),onChange:e=>g(e.target.value)})]})]}),p?(0,C.jsx)(TC,{queue:x,loading:!S,onPlay:D,onNext:ne,onRemove:re}):(0,C.jsxs)(`div`,{className:`grid`,children:[_.map(e=>(0,C.jsx)(AC,{item:e,kind:m,image:e.image&&(T[e.image]||void 0),onPlay:E},e.uri)),!a&&(0,C.jsx)(`span`,{className:`empty`,children:t(`not_found`)}),a&&y&&_.length===0&&(0,C.jsx)(`span`,{className:`empty`,children:t(`music_loading`)}),a&&!y&&b&&(0,C.jsx)(`span`,{className:`empty`,children:t(`music_failed`)}),a&&!y&&!b&&_.length===0&&(0,C.jsx)(`span`,{className:`empty`,children:t(`music_nothing_found`)})]})]})]})},PC=(0,v.memo)(MC),FC=U.div`
  display: grid;
  grid-template-columns: ${W(24)} minmax(0, 1fr);
  gap: ${W(1.6)};
  align-items: start;

  .code {
    width: ${W(24)};
    height: ${W(24)};
    padding: ${W(1)};
    border-radius: ${W(1.2)};
    background: ${({theme:e})=>e.bubble.background};
    box-sizing: border-box;
  }

  .words {
    display: flex;
    flex-direction: column;
    gap: ${W(.8)};
    min-width: 0;
  }

  .lead {
    font-size: ${W(1.5)};
    font-weight: 700;
  }

  .hint {
    font-size: ${W(.95)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .link {
    font-size: ${W(.8)};
    color: ${({theme:e})=>e.text.muted};
    word-break: break-all;
  }
`,IC=(0,v.memo)(({open:e,onClose:t,title:n,party:r,...i})=>{let a=Y(),o=B();return(0,C.jsx)(pp,{open:e,onClose:t,title:n,icon:`mdi:party-popper`,iconColor:o.colors.warm,width:60,children:(0,C.jsxs)(FC,{children:[(0,C.jsx)(`div`,{className:`code`,children:r.url&&(0,C.jsx)(PS,{payload:r.url,icon:`mdi:party-popper`})}),(0,C.jsxs)(`div`,{className:`words`,children:[(0,C.jsx)(`span`,{className:`lead`,children:a(`music_party_scan`)}),(0,C.jsx)(`span`,{className:`hint`,children:a(`music_party_scan_hint`)}),r.url&&(0,C.jsx)(`span`,{className:`link`,children:r.url}),(0,C.jsx)(iC,{party:r,...i,code:!1})]})]})})}),LC=U(Mf)`
  /* Asked how big it came out, in units (one to the em): see the end. */
  container-type: size;
  font-size: ${W(1)};
  cursor: pointer;
  ${({theme:e})=>Df(e.bubble.hover)}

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
    gap: ${W(.6)};
    height: 100%;
    padding: ${W(.8)};
    box-sizing: border-box;
  }

  .top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: ${W(.5)};
    min-height: 0;
  }

  .chip {
    display: flex;
    align-items: center;
    gap: ${W(.45)};
    height: ${W(2.8)};
    min-width: 0;
    padding: 0 ${W(1)} 0 ${W(.8)};
    border-radius: ${W(1.4)};
    font-size: ${W(.95)};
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
    font-size: ${W(1.2)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .right {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: ${W(.5)};
    min-height: 0;
  }

  /* The party's join code on the tile itself, to be scanned from the tile. */
  .party {
    width: ${W(9)};
    height: ${W(9)};
    padding: ${W(.6)};
    border-radius: ${W(1)};
    box-sizing: border-box;
    background-color: rgba(0, 0, 0, 0.55);
    box-shadow: inset 0 0 0 1px ${({theme:e})=>e.colors.warm};
    ${({theme:e})=>Q(`rgba(0, 0, 0, 0.7)`,e.bubble.pressed)}
  }

  .party .icon {
    display: none;
  }

  .info {
    margin-top: auto;
    display: flex;
    flex-direction: column;
    gap: ${W(.3)};
    min-width: 0;
    text-shadow: 0 1px ${W(.4)} rgba(0, 0, 0, 0.5);
  }

  .info > span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .title {
    font-size: ${W(1.05)};
    font-weight: 600;
  }

  .status {
    font-size: ${W(.95)};
    color: ${({theme:e})=>e.text.secondary};
  }

  /* Smaller, the code goes to a button, then the time line. Last, so they win. */
  @container (height < 19em) {
    .party {
      width: ${W(6)};
      height: ${W(6)};
      padding: ${W(.4)};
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
      width: ${W(2.8)};
      height: ${W(2.8)};
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: ${W(1.35)};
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
`,RC=(0,v.memo)(({tile:e})=>{let t=Y(),n=B(),[r,i]=(0,v.useState)(!1),[a,o]=(0,v.useState)(!1),s=hC(e.id,e.entity,r),{target:c,party:l}=s,u=xC(c),d=my(u?.entityId??``,`percent`,``,``),[f,p]=(0,v.useState)(null),m=e.name||t(`tile_music_assistant`),h=!!u?.on,g=h?u?.image:void 0,_=h&&u?.title?u.title:m,y=h&&u?.title?[u.artist,u.album].filter(Boolean).join(` · `):t(c?`media_nothing`:`music_no_players`),b=u?.entityId?d.volume.level===null?null:d.volume.text:u?.volume==null?null:`${Math.round(u.volume*100)} %`,x=l.enabled&&l.url;return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(LC,{"data-on":u?.playing,"data-press":!0,style:{"--on-color":n.colors.accent},role:`button`,tabIndex:0,"aria-label":m,onClick:e=>{Yd(e,`button`)||i(!0)},onKeyDown:e=>{e.target!==e.currentTarget||e.key!==`Enter`&&e.key!==` `||(e.preventDefault(),i(!0))},children:[g&&g!==f&&(0,C.jsx)(`img`,{className:`art`,src:g,alt:``,onError:()=>p(g)}),g&&g!==f&&(0,C.jsx)(`div`,{className:`shade`}),(0,C.jsxs)(`div`,{className:`body`,children:[(0,C.jsxs)(`div`,{className:`top`,children:[(0,C.jsxs)(`span`,{className:`chip`,"data-tip":t(`music_play_on`),children:[(0,C.jsx)(Z,{icon:`mdi:speaker-wireless`}),(0,C.jsx)(`span`,{children:c?.name??m}),b&&(0,C.jsxs)(`span`,{className:`volume`,children:[`· `,u?.muted?t(`media_muted`):b]})]}),x&&(0,C.jsx)(`span`,{className:`right`,children:(0,C.jsxs)(`button`,{type:`button`,className:`party`,"aria-label":t(`music_party_code`),"data-tip":t(`music_party_code`),onClick:()=>o(!0),children:[(0,C.jsx)(`span`,{className:`qr`,children:(0,C.jsx)(PS,{payload:l.url,icon:`mdi:party-popper`})}),(0,C.jsx)(Z,{className:`icon`,icon:`mdi:qrcode`})]})})]}),(0,C.jsxs)(`div`,{className:`info`,children:[(0,C.jsx)(`span`,{className:`title`,children:_}),(0,C.jsx)(`span`,{className:`status`,children:y})]}),u?.entityId?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(gv,{className:`timeline`,entityId:h?u.entityId:void 0}),(0,C.jsx)(mv,{className:`controls`,entityId:u.entityId})]}):u&&(0,C.jsx)(oC,{className:`controls`,music:s,now:u})]})]}),(0,C.jsx)(PC,{open:r,onClose:()=>i(!1),name:m,music:s}),(0,C.jsx)(IC,{open:a&&!!l.url,onClose:()=>o(!1),title:t(`music_party`),party:l,busy:s.busy,error:s.error,setEnabled:s.setEnabled,setKaraoke:s.setKaraoke,displays:s.displays})]})}),zC=U(Mf)`
  /* Asked how big it came out, in units (one to the em): see the end. */
  container-type: size;
  font-size: ${W(1)};
  cursor: pointer;
  ${({theme:e})=>Df(e.bubble.hover)}
  /* A double tap opens the code large: not a zoom. */
  touch-action: manipulation;

  &:focus-visible {
    outline: 2px solid ${({theme:e})=>e.colors.accent};
  }

  .body {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: ${W(.5)};
    height: 100%;
    padding: ${W(.8)};
    box-sizing: border-box;
  }

  /* Off: a button, as the entity tile is one. */
  .icon {
    width: ${W(2.8)};
    height: ${W(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${W(1.4)};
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
    gap: ${W(.2)};
    min-width: 0;
  }

  .text > span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .name {
    font-size: ${W(1.05)};
    font-weight: 600;
  }

  .state {
    font-size: ${W(.95)};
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
    font-size: ${W(.9)};
    font-weight: 600;
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  @container (height < 10em) {
    .body {
      padding: ${W(.5)};
    }

    .scan {
      display: none;
    }
  }
`,BC=(0,v.memo)(({tile:e})=>{let t=Y(),n=B(),{party:r,busy:i,error:a,setEnabled:o,setKaraoke:s}=mC(e.entity||void 0),c=lC(),l=cC(e.entity||void 0),[u,d]=(0,v.useState)(!1),f=e.name||t(`music_party`),p=r.enabled&&!!r.url,m=Pf(()=>{r.available&&!i&&o(!r.enabled)},()=>p&&d(!0));if(!p&&!l&&e.options.hide_when_idle===!0)return null;let h=r.available?i?t(`music_party_switching`):a?.code===`needs_token`?t(`music_party_needs_token`):t(a?`music_party_failed`:`off`):t(`music_party_no_plugin`);return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(zC,{"data-on":p,"data-press":!0,style:{"--on-color":n.colors.warm},role:`button`,tabIndex:0,"aria-label":t(p?`music_party_stop`:`music_party_start`),"data-tip":t(p?`music_party_stop`:`music_party_start`),onClick:m,onKeyDown:e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),p?d(!0):m())},children:(0,C.jsx)(`div`,{className:`body`,children:p?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`div`,{className:`code`,children:(0,C.jsx)(`span`,{children:(0,C.jsx)(PS,{payload:r.url,icon:`mdi:party-popper`})})}),(0,C.jsx)(`span`,{className:`scan`,children:t(i?`music_party_switching`:`music_party_scan`)})]}):(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`span`,{className:`icon`,children:(0,C.jsx)(Z,{icon:e.icon||`mdi:party-popper`})}),(0,C.jsxs)(`span`,{className:`text`,children:[(0,C.jsx)(`span`,{className:`name`,children:f}),(0,C.jsx)(`span`,{className:`state`,children:h})]})]})})}),(0,C.jsx)(IC,{open:u&&p,onClose:()=>d(!1),title:f,party:r,busy:i,error:a,setEnabled:o,setKaraoke:s,displays:c})]})}),VC=[{type:`entity`,label:`tile_entity`,description:`tile_entity_hint`,icon:`mdi:gesture-tap-button`,component:Lp,needsEntity:!0,domains:cd,size:[1,1]},{type:`sensor`,label:`tile_sensor`,description:`tile_sensor_hint`,icon:`mdi:chart-bell-curve-cumulative`,component:lm,needsEntity:!0,domains:[`sensor`,`input_number`,`number`,`counter`],pickerEntities:e=>Object.keys(e).filter(t=>cf(t,e[t])),size:[2,1]},{type:`cover`,label:`tile_cover`,description:`tile_cover_hint`,icon:`mdi:window-shutter`,component:Jm,needsEntity:!0,domains:[`cover`],size:[2,1]},{type:`better_lighting`,label:`tile_better_lighting`,description:`tile_better_lighting_hint`,icon:`mdi:lightbulb-group`,component:Sm,needsEntity:!0,domains:[`light`],size:[2,2],integration:`better_lighting`,pickerIntegration:`better_lighting`},{type:`adaptive_cover`,label:`tile_adaptive_cover`,description:`tile_adaptive_cover_hint`,icon:`mdi:window-shutter-auto`,component:cg,needsEntity:!0,domains:[`cover`],size:[2,2],integration:`adaptive_cover_pro`,pickerEntities:lf},{type:`media`,label:`tile_media`,description:`tile_media_hint`,icon:`mdi:multimedia`,component:Uy,needsEntity:!0,domains:[`media_player`],size:[2,2]},{type:`intercom`,label:`tile_intercom`,description:`tile_intercom_hint`,icon:`mdi:doorbell-video`,component:Sb,needsEntity:!0,domains:[`camera`],size:[2,2],integration:`fermax_blue`,pickerIntegration:`fermax_blue`}],HC=(e,t)=>Object.keys(e).filter(n=>{let r=e[n].attributes.options;return n.startsWith(`sensor.`)&&t(n)===`homeconnect_ws`&&Array.isArray(r)&&r.includes(`run`)&&r.includes(`finished`)}),UC=e=>(t,n)=>Object.keys(t).filter(r=>{let i=n(r);return Xb(i&&{entity_id:r,...i})&&rx(t[r].attributes.icon)===e}),WC=(e,t,n)=>({type:e,label:`tile_${e}`,description:`tile_${e}_hint`,icon:t,component:n,needsEntity:!0,domains:[`sensor`],size:[1,1],integration:[kb,Jb],pickerEntities:(t,n,r)=>[...HC(t,n),...UC(e)(t,r)]});VC.push(WC(`dishwasher`,`mdi:dishwasher`,Vx),WC(`washer`,`mdi:washing-machine`,Hx),WC(`dryer`,`mdi:tumble-dryer`,Ux),{type:`music_assistant`,label:`tile_music_assistant`,description:`tile_music_assistant_hint`,icon:`mdi:music-box-multiple`,component:RC,needsEntity:!0,domains:[`media_player`],size:[2,2],integration:RS,pickerIntegration:RS},{type:`music_party`,label:`tile_music_party`,description:`tile_music_party_hint`,icon:`mdi:party-popper`,component:BC,needsEntity:!0,domains:[`media_player`],size:[1,1],integration:RS,pickerIntegration:RS});var GC=Object.fromEntries(VC.map(e=>[e.type,e])),KC=(0,v.memo)(({tile:e,place:t})=>{let n=GC[e.type]?.component;return n?(0,C.jsx)(`div`,{"data-tile":!0,style:{gridColumn:`${t.column+1} / span ${t.w}`,gridRow:`${t.row+1} / span ${t.h}`,minWidth:0,minHeight:0},children:(0,C.jsx)(n,{tile:e})}):null});function qC(e,t,n){let r=new Set,i=(e,t,n,i)=>{for(let a=t;a<t+i;a++)for(let t=e;t<e+n;t++)if(r.has(`${t},${a}`))return!1;return!0},a=0;return e.map(e=>{let o=Math.max(1,Math.min(t,e.w)),s=a;for(;!i(s%t,Math.floor(s/t),o,1)||s%t>t-o;)s++;let c=s%t,l=Math.floor(s/t),u=Math.max(1,Math.min(e.h,n-l));for(;u>1&&!i(c,l,o,u);)u--;for(let e=l;e<l+u;e++)for(let t=c;t<c+o;t++)r.add(`${t},${e}`);return a=s,{column:c,row:l,w:o,h:u}})}var JC=U.div`
  container-type: size;
  min-width: 0;
  min-height: 0;
  width: 100%;
  height: 100%;
`,YC=U.div`
  --gap: ${W(.55)};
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
`,XC=(0,v.memo)(({tiles:e,columns:t,rows:n,square:r})=>{let i=(0,v.useMemo)(()=>qC(e,t,n),[e,t,n]);return(0,C.jsx)(JC,{"data-cell-grid":r?``:void 0,"data-columns":t,"data-rows":n,children:(0,C.jsx)(YC,{$columns:t,$rows:n,$square:r,children:e.map((e,t)=>(0,C.jsx)(KC,{tile:e,place:i[t]},e.id))})})}),ZC=U.section`
  display: grid;
  grid-template-rows: ${({$headed:e})=>e?`${W(2.6)} minmax(0, 1fr)`:`minmax(0, 1fr)`};
  row-gap: ${W(.4)};
  min-width: 0;
  min-height: 0;
`,QC=U.header`
  display: flex;
  align-items: center;
  min-width: 0;
  padding: 0 ${W(.3)};

  /* One gap throughout: icon, name, rule and readings as evenly apart as
     the readings are from their dots. */
  .icon {
    font-size: ${W(1.35)};
    margin-right: ${W(.9)};
  }

  h2 {
    margin: 0 ${W(.9)} 0 0;
    font-size: ${W(1.2)};
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* The tiles' glass, as far as a thin line can carry it: a tint a little
     stronger than theirs, their hairline edge and top highlight. */
  .line,
  .dot {
    height: ${W(.5)};
    border-radius: ${W(.5)};
    box-sizing: border-box;
    background: linear-gradient(to bottom, rgba(255, 255, 255, 0.09), rgba(255, 255, 255, 0.05));
    border: 1px solid rgba(255, 255, 255, 0.06);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.07);
  }

  /* Kept clear of the first reading by that reading's own margin, the same
     gap as either side of a dot; without readings it runs to the end. */
  .line {
    flex: 1;
    min-width: ${W(1)};
  }

  /* Between two readings: the rule again, as a dot. */
  .dot {
    flex: none;
    width: ${W(.5)};
    margin-left: ${W(.9)};
  }
`,$C=U.span`
  display: inline-flex;
  align-items: center;
  gap: ${W(.3)};
  font-size: ${W(.95)};
  white-space: nowrap;
  margin-left: ${W(.9)};
  color: ${({theme:e})=>e.text.primary};

  .reading-icon {
    font-size: ${W(.95)};
  }
`,ew=({iso:e})=>{let t=J(),n=$p(6e4),r=new Date(e),i=Sf(r,t,n);return(0,C.jsx)(`span`,{"data-tip":r.toLocaleString(t,{weekday:`short`,day:`numeric`,month:`short`,hour:`2-digit`,minute:`2-digit`}),children:i.charAt(0).toLocaleUpperCase(t)+i.slice(1)})},tw=({entityId:e,icon:t})=>{let n=q(e),r=id(e),i=J(),a=n?.attributes.device_class,o=t||n?.attributes.icon||(a===`temperature`?`mdi:thermometer`:a===`humidity`?`mdi:water`:a===`timestamp`?`mdi:clock-outline`:`mdi:information-outline`),s=a===`timestamp`&&n&&Number.isFinite(Date.parse(n.state));return(0,C.jsxs)($C,{children:[(0,C.jsx)(Z,{className:`reading-icon`,icon:o}),s?(0,C.jsx)(ew,{iso:n.state}):gf(n?.state,n?.attributes.unit_of_measurement,i,r)]})},nw=(0,v.memo)(({section:e})=>{let t=!!(e.name||e.icon||e.status.length);return(0,C.jsxs)(ZC,{$headed:t,children:[t&&(0,C.jsxs)(QC,{children:[e.icon&&(0,C.jsx)(Z,{className:`icon`,icon:e.icon}),e.name&&(0,C.jsx)(`h2`,{children:e.name}),(0,C.jsx)(`span`,{className:`line`}),e.status.map((t,n)=>(0,C.jsxs)(v.Fragment,{children:[n>0&&(0,C.jsx)(`span`,{className:`dot`}),(0,C.jsx)(tw,{entityId:t,icon:e.status_icons?.[t]})]},t))]}),(0,C.jsx)(XC,{tiles:e.tiles,columns:e.columns,rows:e.rows,square:e.square})]})}),rw=U.div`
  display: grid;
  grid-template-columns: ${({$columns:e})=>e};
  grid-template-rows: ${({$rows:e})=>e};
  gap: ${W(.9)};
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  /* Back in from the swiper's faded edge; see PageSwiper. */
  padding: 0 ${W(1.1)};
`,iw=e=>e.map(e=>`minmax(0, ${e}fr)`).join(` `),aw=(0,v.memo)(({page:e})=>(0,C.jsx)(rw,{$columns:iw(e.columns),$rows:iw(e.rows),children:e.sections.map(e=>(0,C.jsx)(nw,{section:e},e.id))})),ow=U.div`
  display: grid;
  grid-template-rows: minmax(0, 1fr) auto;
  min-height: 0;
  min-width: 0;
`,sw=W(1.1),cw=U.div`
  margin: 0 calc(-1 * ${sw});
  mask-image: linear-gradient(to right, transparent, black ${sw}, black calc(100% - ${sw}), transparent);
  -webkit-mask-image: linear-gradient(to right, transparent, black ${sw}, black calc(100% - ${sw}), transparent);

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
`,lw=`round(nearest, calc(var(--u) * 0.6), 2px)`,uw=U.div`
  display: flex;
  justify-content: center;
  height: ${W(1.6)};
  align-items: center;

  button {
    width: ${W(1.2)};
    height: ${W(1.6)};
    display: flex;
    align-items: center;
    justify-content: center;
  }

  button::after {
    content: '';
    width: ${lw};
    height: ${lw};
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
`,dw=(0,v.memo)(({pages:e})=>{let t=(0,v.useRef)(null),[n,r]=(0,v.useState)(0);Xd(t,e.length),(0,v.useEffect)(()=>{let e=t.current;if(!e)return;let n=0,i=()=>{cancelAnimationFrame(n),n=requestAnimationFrame(()=>{let t=Math.round(e.scrollLeft/Math.max(1,e.clientWidth));r(e=>e===t?e:t)})};return e.addEventListener(`scroll`,i,{passive:!0}),()=>{e.removeEventListener(`scroll`,i),cancelAnimationFrame(n)}},[]),(0,v.useLayoutEffect)(()=>{let e=t.current;if(!e)return;let n=()=>{let t=Gd([...e.querySelectorAll(`[data-cell-grid]`)].map(e=>{let t=e.clientWidth,n=e.clientHeight,r=e.firstElementChild;return{width:t,height:n,gap:r&&parseFloat(getComputedStyle(r).columnGap)||0,columns:Number(e.dataset.columns),rows:Number(e.dataset.rows)}}));t?(e.style.setProperty(`--cell-w`,`${t.width}px`),e.style.setProperty(`--cell-h`,`${t.height}px`)):(e.style.removeProperty(`--cell-w`),e.style.removeProperty(`--cell-h`))};n();let r=new ResizeObserver(n);return r.observe(e),()=>r.disconnect()},[e]);let i=e=>{let n=t.current;n?.scrollTo({left:e*n.clientWidth,behavior:`smooth`})},{focusPage:a}=Ud();return(0,v.useEffect)(()=>{let e=t.current;a!==void 0&&e&&e.scrollTo({left:a*e.clientWidth,behavior:`smooth`})},[a]),(0,C.jsxs)(ow,{children:[(0,C.jsx)(cw,{ref:t,children:e.map(e=>(0,C.jsx)(aw,{page:e},e.id))}),(0,C.jsx)(uw,{children:e.length>1&&e.map((e,t)=>(0,C.jsx)(`button`,{type:`button`,"aria-label":`${t+1}`,"aria-current":t===n,onClick:()=>i(t)},e.id))})]})}),fw=U.nav`
  display: grid;
  grid-template-columns: repeat(${({$count:e})=>e}, minmax(0, 1fr));
  column-gap: ${W(.7)};
  height: ${W(3.2)};
`,pw=U.button`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  min-width: 0;
  padding: 0 ${W(1)} 0 ${W(3.4)};
  ${Af}
  ${jf}
  font-size: ${W(1.15)};

  .icon {
    position: absolute;
    left: ${W(1.4)};
    font-size: ${W(1.8)};
  }

  .name {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`,mw=U.p`
  color: ${({theme:e})=>e.text.secondary};
  text-align: center;
  padding: ${W(2)} 0;
`,hw=U.div`
  height: ${({$rows:e})=>W(e*8)};
  max-height: 60dvh;
`,gw=({button:e})=>{let t=Y();if(!e.tiles.length)return(0,C.jsx)(mw,{children:t(`empty_popup`)});let n=e.tiles.reduce((e,t)=>e+t.w*t.h,0),r=Math.max(1,Math.ceil(n/e.columns));return(0,C.jsx)(hw,{$rows:r,children:(0,C.jsx)(XC,{tiles:e.tiles,columns:e.columns,rows:r,square:!1})})},_w=({button:e,open:t,onClose:n})=>(0,C.jsx)(pp,{open:t,onClose:n,title:e.name,icon:e.icon,width:Math.max(50,e.columns*14),children:(0,C.jsx)(gw,{button:e})}),vw=({button:e,open:t,onClose:n})=>{let r=Y(),i=sb(e.entity||void 0),a=cb(i,e.open_on_ring!==!1);return i.entities?(0,C.jsx)(vb,{open:t||a.shown,onClose:()=>{a.close(),n()},entities:i.entities,name:e.name||i.name||i.entities.camera,subtitle:i.state,ringing:i.ringing,hide:tb(e.intercom_hide)}):(0,C.jsx)(pp,{open:t,onClose:n,title:e.name,icon:e.icon,children:(0,C.jsx)(mw,{children:r(`not_found`)})})},yw=({button:e,open:t,onClose:n})=>{let r=Y(),i=hC(e.id,e.entity??``);return e.entity?(0,C.jsx)(PC,{open:t,onClose:n,name:e.name||r(`tile_music_assistant`),music:i}):(0,C.jsx)(pp,{open:t,onClose:n,title:e.name,icon:e.icon,children:(0,C.jsx)(mw,{children:r(`not_found`)})})},bw=(0,v.memo)(({buttons:e})=>{let[t,n]=(0,v.useState)(null),r=(0,v.useCallback)(()=>n(null),[]);return e.length?(0,C.jsxs)(fw,{$count:e.length,"data-bounce":!0,children:[e.map(e=>(0,C.jsxs)(pw,{type:`button`,onClick:()=>n(e.id),children:[e.icon&&(0,C.jsx)(Z,{className:`icon`,icon:e.icon}),(0,C.jsx)(`span`,{className:`name`,children:e.name})]},e.id)),e.map(e=>{let n=e.opens===`intercom`?vw:e.opens===`music_assistant`?yw:_w;return(0,C.jsx)(n,{button:e,open:t===e.id,onClose:r},e.id)})]}):null}),xw=U.main`
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  display: grid;
  grid-template-rows: minmax(0, 1fr) auto;
  row-gap: ${W(.6)};
`,Sw=()=>{let e=Wd();return(0,C.jsxs)(xw,{children:[(0,C.jsx)(dw,{pages:e.pages}),(0,C.jsx)(bw,{buttons:e.buttons})]})},Cw=U(U.div`
  position: relative;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  border-radius: ${W(1.2)};
  ${kf}
  padding: ${W(1)};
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
  padding: ${W(.9)} ${W(1.1)} ${W(.6)};

  [data-orientation='portrait'] & {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr) auto;
    grid-template-areas:
      'header right'
      'left right'
      'left footer';
    column-gap: ${W(1.4)};
  }
`,ww=U.div`
  grid-area: body;
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;

  /* In portrait both columns are the band's own grid items. */
  [data-orientation='portrait'] & {
    display: contents;
  }
`,Tw=U.div`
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
`,Ew=U.div`
  grid-area: ${({$area:e})=>e};
  min-width: 0;
  /* Every block keeps its content's height; the calendar alone gives way. */
  flex: none;

  /* Spaced from the next only when something in it shows: a block hidden by
     its settings still holds its popup, closed, and was not empty -- its
     spacing doubled the gap where it had been. */
  &:has(> :not(dialog)) {
    padding-bottom: ${W(.6)};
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
    margin-top: ${W(.6)};
  }

  /* The last block sits on the card's own padding, not on its own too. */
  &[data-area='footer'] {
    padding-bottom: 0;
  }

  [data-orientation='portrait'] &[data-area='footer'] {
    align-self: end;
  }
`,Dw=U.h3`
  margin: ${W(.5)} 0 ${W(.2)} ${W(.2)};
  font-size: ${W(1.2)};
  font-weight: 600;
`,Ow=U.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
  line-height: 1;
  font-weight: 300;
`,kw=U.p`
  font-size: ${W(6.4)};
  letter-spacing: -0.02em;
  margin-left: -0.04em;
`,Aw=U.span`
  font-size: 0.42em;
  margin-left: 0.08em;
  color: ${({theme:e})=>e.text.secondary};
  font-variant-numeric: tabular-nums;
`,jw=U.p`
  font-size: ${W(2.05)};
  margin-top: ${W(.35)};
  padding-left: ${W(.1)};
  white-space: nowrap;
`,Mw=({timeProps:e,seconds:t=!1})=>{let n=new Date($p(t?1e3:6e4)),r=J();return(0,C.jsxs)(Ow,{children:[(0,C.jsx)(`div`,{...e,children:(0,C.jsxs)(kw,{children:[yf(n,r),t&&(0,C.jsx)(Aw,{children:String(n.getSeconds()).padStart(2,`0`)})]})}),(0,C.jsx)(jw,{children:bf(n,r)})]})},Nw=$u`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,Pw=U.div`
  width: ${W(8.8)};
  height: ${W(8.8)};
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
    animation-name: ${Nw};
    animation-timing-function: linear;
    animation-iteration-count: infinite;
  }
`,Fw=(e,t)=>{let n=e*2*Math.PI;return{x:50+t*Math.sin(n),y:50-t*Math.cos(n)}},Iw=({period:e,into:t,length:n,width:r,tail:i=7,color:a,shadow:o})=>(0,C.jsx)(`g`,{filter:`url(#${o})`,children:(0,C.jsx)(`g`,{className:`hand`,style:{animationDuration:`${e}s`,animationDelay:`-${t}s`},children:(0,C.jsx)(`line`,{x1:50,y1:50+i,x2:50,y2:50-n,stroke:a,strokeWidth:r,strokeLinecap:`round`})})}),Lw=({timeProps:e,seconds:t=!1})=>{let n=$p(6e5),r=`clock-shadow-${(0,v.useId)().replace(/[^\w-]/g,``)}`,i=new Date(n),a=i.getSeconds()+i.getMilliseconds()/1e3,o=i.getMinutes()*60+a,s=i.getHours()%12*3600+o;return(0,C.jsx)(Pw,{...e,children:(0,C.jsxs)(`svg`,{viewBox:`0 0 100 100`,role:`img`,"aria-label":i.toLocaleTimeString(),children:[Array.from({length:12},(e,t)=>{if(t%3==0){let e=Fw(t/12,44),n=Fw(t/12,35);return(0,C.jsx)(`line`,{x1:n.x,y1:n.y,x2:e.x,y2:e.y,stroke:`rgba(255, 255, 255, 0.75)`,strokeWidth:3.5,strokeLinecap:`round`},t)}let n=Fw(t/12,40);return(0,C.jsx)(`circle`,{cx:n.x,cy:n.y,r:1.9,fill:`rgba(255, 255, 255, 0.35)`},t)}),(0,C.jsx)(`defs`,{children:(0,C.jsx)(`filter`,{id:r,x:`-50%`,y:`-50%`,width:`200%`,height:`200%`,children:(0,C.jsx)(`feDropShadow`,{dx:0,dy:1,stdDeviation:1.3,floodColor:`#000`,floodOpacity:.5})})}),(0,C.jsxs)(`g`,{children:[(0,C.jsx)(Iw,{period:43200,into:s,length:23,width:6.5,tail:5,color:`#c9ccd1`,shadow:r}),(0,C.jsx)(Iw,{period:3600,into:o,length:36,width:3.8,tail:6,color:`#ffffff`,shadow:r}),t&&(0,C.jsx)(Iw,{period:60,into:a,length:40,width:1.3,tail:11,color:`rgba(255, 255, 255, 0.85)`,shadow:r})]},n),(0,C.jsx)(`circle`,{cx:50,cy:50,r:3.4,fill:`#fff`,filter:`url(#${r})`})]})})},Rw=U.p`
  font-size: ${W(1.8)};
  font-weight: 300;
  line-height: 1.1;
  white-space: nowrap;
`,zw=()=>{let e=new Date($p(6e4)),t=J();return(0,C.jsx)(Rw,{children:bf(e,t)})},Bw=(0,v.memo)(Mw),Vw=U.span`
  position: absolute;
  top: ${W(-.1)};
  right: ${W(-.1)};
  background-color: ${({theme:e})=>e.colors.alert};
  color: #fff;
  border-radius: ${W(.6)};
  min-width: ${W(1.2)};
  height: ${W(1.2)};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${W(.7)};
  font-weight: 600;
  line-height: 1;
  padding: 0 ${W(.35)};
  pointer-events: none;

  &[data-dot] {
    min-width: ${W(.8)};
    height: ${W(.8)};
    padding: 0;
    top: ${W(.2)};
    right: ${W(.2)};
  }
`,Hw=U.button`
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  width: ${W(3)};
  height: ${W(3)};
  border-radius: 50%;
  flex-shrink: 0;
  font-size: ${W(1.5)};
  color: ${({theme:e,$active:t})=>t===!1?e.text.secondary:e.text.primary};
  ${({theme:e})=>Q(e.bubble.background,e.bubble.pressed)}
`,Uw=({icon:e,onClick:t,badge:n,dot:r,label:i,active:a,color:o})=>(0,C.jsxs)(Hw,{type:`button`,onClick:t,"aria-label":i,"data-tip":i,$active:a,children:[(0,C.jsx)(Z,{icon:e,color:o}),n!==void 0&&n>0&&(0,C.jsx)(Vw,{children:n>99?`99+`:n}),r&&!n&&(0,C.jsx)(Vw,{"data-dot":!0})]});function Ww(e){return e===null||!Number.isFinite(e)?null:e>=-55?4:e>=-66?3:e>=-77?2:+(e>=-88)}function Gw(e,t){return t?e===null?`mdi:wifi-strength-off-outline`:[`mdi:wifi-strength-outline`,`mdi:wifi-strength-1`,`mdi:wifi-strength-2`,`mdi:wifi-strength-3`,`mdi:wifi-strength-4`][e]:`mdi:wifi`}function Kw(e,t,n,r){let i=e=>e.replace(/([\\;,:"])/g,`\\$1`),a=[`T:${n}`,`S:${i(e)}`];return n!==`nopass`&&a.push(`P:${i(t)}`),r&&a.push(`H:true`),`WIFI:${a.join(`;`)};;`}var qw=U.div`
  align-self: center;
  width: min(100%, ${W(22)});
  aspect-ratio: 1;
  /* The dark around the code is its quiet zone. */
  padding: ${W(1)};

  /* The UniFi integration's picture is dark on white: on a card of its own. */
  > img {
    width: 100%;
    height: 100%;
    display: block;
    padding: ${W(1.2)};
    border-radius: ${W(1.8)};
    background: #fff;
    box-sizing: border-box;
  }
`,Jw=U.p`
  text-align: center;
  color: ${({theme:e})=>e.text.secondary};
  font-size: ${W(1.08)};
`,Yw=({open:e,onClose:t,config:n})=>{let r=Y(),i=n.guest_wifi;return(0,C.jsx)(pp,{open:e,onClose:t,title:r(`guest_wifi`),icon:`mdi:qrcode`,width:42,children:(0,C.jsx)(Xw,{wifi:i})})},Xw=({wifi:e})=>{let t=Y(),n=q(e.qr_image||void 0),r=od(),i=n?.attributes.entity_picture;return i?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(qw,{children:(0,C.jsx)(`img`,{src:r(i),alt:t(`guest_wifi`)})}),(0,C.jsx)(Jw,{children:t(`guest_wifi_hint`)})]}):e.ssid?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(qw,{children:(0,C.jsx)(PS,{payload:Kw(e.ssid,e.password,e.security,e.hidden)})}),(0,C.jsx)(Jw,{children:t(`guest_wifi_hint`)})]}):(0,C.jsx)(Jw,{children:t(`guest_wifi_missing`)})},Zw=8,Qw=U.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${W(1.2)};
  padding-bottom: ${W(.4)};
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
    gap: ${W(.8)};
    height: ${W(1.2)};
    align-items: center;
  }

  .dot {
    width: ${W(1)};
    height: ${W(1)};
    border-radius: 50%;
    background: ${({theme:e})=>e.text.primary};
  }

  .hint {
    min-height: 1.4em;
    font-size: ${W(1)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .hint.error {
    color: ${({theme:e})=>e.colors.alert};
  }
`,$w=U.div`
  display: grid;
  grid-template-columns: repeat(3, ${W(4.6)});
  gap: ${W(.8)};

  button {
    width: ${W(4.6)};
    height: ${W(4.6)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${W(1.8)};
    background: ${({theme:e})=>e.bubble.background};
    ${({theme:e})=>Q(e.bubble.hover,e.bubble.pressed)}
  }

  button:disabled {
    opacity: 0.35;
  }

  .confirm {
    color: ${({theme:e})=>e.colors.temperature};
  }
`,eT=({open:e,onClose:t,dashboardId:n,required:r,onUnlocked:i})=>{let a=Y(),o=rd(),[s,c]=(0,v.useState)(``),[l,u]=(0,v.useState)(null),[d,f]=(0,v.useState)(!1),p=()=>{c(``),u(null),t()},m=async()=>{if(s&&!d){f(!0);try{let e=await o?.sendMessagePromise({type:`better_wall_dashboard/verify_pin`,pin:s,dashboard:n});if(c(``),e?.ok){p(),i();return}u({text:e?.locked_for?a(`pin_locked`,{seconds:e.locked_for}):a(`pin_wrong`),error:!0})}finally{f(!1)}}},h=e=>{u(null),c(t=>t.length<Zw?t+e:t)};return(0,C.jsx)(pp,{open:e,onClose:p,title:a(`pin_title`),icon:`mdi:lock-outline`,width:30,idleMs:3e4,children:(0,C.jsxs)(Qw,{tabIndex:-1,onKeyDown:e=>{/^[0-9]$/.test(e.key)&&h(e.key),e.key===`Backspace`&&c(e=>e.slice(0,-1)),e.key===`Enter`&&m()},children:[(0,C.jsx)(`div`,{className:`dots`,"aria-label":a(`pin_title`),children:Array.from({length:s.length},(e,t)=>(0,C.jsx)(`span`,{className:`dot`},t))}),(0,C.jsx)(`div`,{className:l?.error?`hint error`:`hint`,children:l?.text??``}),(0,C.jsxs)($w,{children:[[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`].map(e=>(0,C.jsx)(`button`,{type:`button`,onClick:()=>h(e),children:e},e)),(0,C.jsx)(`button`,{type:`button`,"aria-label":a(`pin_delete`),disabled:!s,onClick:()=>c(e=>e.slice(0,-1)),children:(0,C.jsx)(Z,{icon:`mdi:backspace-outline`})}),(0,C.jsx)(`button`,{type:`button`,onClick:()=>h(`0`),children:`0`}),(0,C.jsx)(`button`,{type:`button`,className:`confirm`,"aria-label":a(`pin_confirm`),disabled:!s||d,onClick:()=>void m(),children:(0,C.jsx)(Z,{icon:`mdi:check`})})]})]})})};function tT(e,t=3e3){let n=(0,v.useRef)(void 0),r=(0,v.useCallback)(()=>{window.clearTimeout(n.current),n.current=void 0},[]);return{onPointerDown:(0,v.useCallback)(i=>{let a=i.currentTarget;r(),n.current=window.setTimeout(()=>e(a),t)},[r,t,e]),onPointerUp:r,onPointerLeave:r,onPointerCancel:r}}function nT(e,t=300){let[n,r]=(0,v.useState)(e?`shown`:null);return(0,v.useEffect)(()=>{let n=0,i=0;return e?n=requestAnimationFrame(()=>{r(e=>e===`shown`?e:`enter`),n=requestAnimationFrame(()=>r(`shown`))}):(n=requestAnimationFrame(()=>r(e=>e===null?null:`leave`)),i=window.setTimeout(()=>r(null),t)),()=>{cancelAnimationFrame(n),window.clearTimeout(i)}},[e,t]),n}var rT=U.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  /* No gap: the icons' own boxes already keep them clear of the clock. */
  padding: 0 0 ${W(.5)} ${W(.3)};
`,iT=U.div`
  flex: 1 1 0;
  /* At least two to a row before it wraps. */
  min-width: ${W(6)};
  display: flex;
  flex-direction: row-reverse;
  flex-wrap: wrap;
  align-content: flex-start;
  margin: ${W(-.3)} ${W(-.6)} 0 0;

  > :not(dialog) {
    width: ${W(3)};
    height: ${W(3)};
    flex: none;
  }
`,aT=U.div`
  flex: 1 1 0;
  align-self: stretch;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: space-between;
  gap: ${W(.4)};
  min-width: 0;

  > :first-child {
    flex: none;
    align-self: stretch;
  }
`,oT=U.span`
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${W(1.5)};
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
`,sT=e=>e===`on`||e===`true`,cT=({item:e})=>{let t=q(e.entity||void 0),n=nT(sT(t?.state));if(!n)return null;let r=e.name||t?.attributes.friendly_name||e.entity;return(0,C.jsx)(oT,{"data-tip":r,"aria-label":r,"data-presence":n,children:(0,C.jsx)(Z,{icon:e.icon||t?.attributes.icon||sd(e.entity)})})},lT=({config:e})=>{let t=Y(),[n,r]=(0,v.useState)(!1),i=q(e.status.wifi_signal||void 0),a=!!e.status.wifi_signal,o=Gw(Ww(ff(i?.state)),a),s=(0,v.useCallback)(()=>r(!1),[]);return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Uw,{icon:o,label:t(`guest_wifi`),onClick:()=>r(!0)}),(0,C.jsx)(Yw,{open:n,onClose:s,config:e})]})};function uT(){let{view:e}=Ud(),[t,n]=(0,v.useState)(!1),r=!!e?.pin_required,i=(0,v.useRef)(null);return{longPress:tT(e=>{i.current=e,r?n(!0):vd(e)}),popup:(0,C.jsx)(eT,{open:t,onClose:()=>n(!1),dashboardId:e?.dashboard.id??``,required:r,onUnlocked:()=>i.current&&vd(i.current)})}}var dT=(0,v.memo)(({config:e})=>{let{longPress:t,popup:n}=uT(),r=(0,C.jsxs)(iT,{children:[(0,C.jsx)(lT,{config:e}),[...e.status.icons??[]].reverse().map(e=>(0,C.jsx)(cT,{item:e},e.id))]});return e.clock?.style===`analog`?(0,C.jsxs)(rT,{children:[n,(0,C.jsx)(Lw,{timeProps:t,seconds:e.clock?.seconds}),(0,C.jsxs)(aT,{children:[r,(0,C.jsx)(zw,{})]})]}):(0,C.jsxs)(rT,{children:[n,(0,C.jsx)(Bw,{timeProps:t,seconds:e.clock?.seconds}),r]})}),fT=U.button`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  border-radius: ${W(1.65)};
  background: ${({theme:e})=>e.bubble.inset};
  overflow: hidden;
  cursor: pointer;
  ${({theme:e})=>Q(e.bubble.background,e.bubble.hover)}

  /* The header fills the card's top corners -- the same radius, and no
     border between them to show as a ring -- and is a pill underneath. */
  > :first-child {
    border-radius: ${W(1.65)} ${W(1.65)} ${W(1.7)} ${W(1.7)};
  }
`,pT=U.div`
  height: ${W(3.9)};
  pointer-events: none;
`,mT=(0,v.memo)(({entityId:e,name:t,state:n,icon:r,color:i,hours:a,onClick:o})=>{let s=tm(e,a),c=B();return(0,C.jsxs)(fT,{type:`button`,onClick:o,"aria-label":`${t}: ${n}`,children:[(0,C.jsx)(bp,{name:t,state:n,icon:r,background:c.bubble.header}),(0,C.jsx)(pT,{children:(0,C.jsx)(Xp,{samples:s,hours:a,color:i})})]})}),hT=U.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(0, 1fr));
  gap: ${W(.6)};
`,gT=({entityId:e,name:t,icon:n,color:r,hours:i})=>{let a=q(e),o=id(e),s=J(),[c,l]=(0,v.useState)(!1),u=(0,v.useCallback)(()=>l(!1),[]),d=gf(a?.state,a?.attributes.unit_of_measurement,s,o);return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(mT,{entityId:e,name:t,state:d,icon:n,color:r,hours:i,onClick:()=>l(!0)}),(0,C.jsx)(om,{open:c,onClose:u,entityId:e,name:t,icon:n,color:r})]})},_T=(0,v.memo)(({config:e})=>{let t=Y(),n=B();return!e.temperature&&!e.humidity?null:(0,C.jsxs)(hT,{children:[e.temperature&&(0,C.jsx)(gT,{entityId:e.temperature,name:t(`temperature`),icon:`mdi:thermometer`,color:n.colors.temperature,hours:e.hours}),e.humidity&&(0,C.jsx)(gT,{entityId:e.humidity,name:t(`humidity`),icon:`mdi:water`,color:n.colors.humidity,hours:e.hours})]})}),vT=U.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${W(.6)};

  > :last-child:nth-child(odd) {
    grid-column: 1 / -1;
  }
`,yT=({entityId:e})=>{let t=q(e),n=od(),r=Y();if(!t)return(0,C.jsx)(bp,{name:e,state:r(`not_found`),icon:`mdi:account-question`,active:!1});let i=t.attributes.entity_picture,a=t.state===`home`?r(`home`):t.state===`not_home`?r(`away`):t.state===`unknown`||t.state===`unavailable`?r(`unavailable`):t.state;return(0,C.jsx)(bp,{name:t.attributes.friendly_name||e,state:a,picture:i?n(i):void 0,icon:`mdi:account`,active:t.state===`home`})},bT=(0,v.memo)(({entities:e})=>e.length?(0,C.jsx)(vT,{children:e.map(e=>(0,C.jsx)(yT,{entityId:e},e))}):null);function xT(e,t){if(t===void 0||t===`unavailable`||t===`unknown`)return null;switch(e.split(`.`)[0]){case`binary_sensor`:case`input_boolean`:case`switch`:return t===`on`;case`cover`:return t===`open`||t===`opening`||t===`closing`;case`lock`:return t===`unlocked`||t===`open`||t===`opening`;default:return t.trim()!==``&&Number.isFinite(Number(t))?Number(t)>0:t!==`closed`&&t!==`off`}}function ST(e){let t=0;for(let{entityId:n,state:r}of e)n.startsWith(`sensor.`)&&r!==void 0&&Number.isFinite(Number(r))?t+=Math.max(0,Math.round(Number(r))):xT(n,r)&&(t+=1);return t}var CT=U.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${W(.6)};
`;function wT(e,t){switch(e){case`door`:return t?`mdi:door-open`:`mdi:door-closed`;case`garage_door`:return t?`mdi:garage-open`:`mdi:garage`;case`lock`:return t?`mdi:lock-open-variant`:`mdi:lock`;default:return t?`mdi:window-open-variant`:`mdi:window-closed-variant`}}var TT=({entityId:e})=>{let t=q(e),n=Y(),r=J(),i=B(),a=xT(e,t?.state),o=t?.attributes.friendly_name||e,s=t?Sf(new Date(t.last_changed),r):``,c=wT(t?.attributes.device_class,!!a),l=t?.state===`tilted`?n(`opening_tilted`):t?.state===`ajar`?n(`opening_ajar`):n(`open`);return(0,C.jsx)(bp,{name:o,state:a===null?n(`unavailable`):`${a?l:n(`closed`)} · ${s}`,icon:t?.attributes.icon??c,iconColor:a?i.colors.alert:void 0,active:!!a})},ET=U.p`
  margin: 0;
  padding: ${W(1)} 0;
  text-align: center;
  color: ${({theme:e})=>e.text.secondary};
`,DT=({open:e,onClose:t,entities:n,onlyOpen:r=!1})=>{let i=Y();return(0,C.jsx)(pp,{open:e,onClose:t,title:i(`openings`),icon:`mdi:window-open-variant`,width:58,children:(0,C.jsx)(OT,{entities:n,onlyOpen:r})})},OT=({entities:e,onlyOpen:t})=>{let n=Y(),r=L($v(t=>e.map(e=>t.entities[e]?.state))),i=t=>{let n=xT(e[t],r[t]);return n?0:n===null?1:2},a=e.map((e,t)=>({id:e,rank:i(t)})).filter(e=>!t||e.rank===0).sort((e,t)=>e.rank-t.rank);return a.length?(0,C.jsx)(CT,{children:a.map(({id:e})=>(0,C.jsx)(TT,{entityId:e},e))}):(0,C.jsx)(ET,{children:n(`none_open`)})},kT=(0,v.memo)(({entities:e,view:t})=>{let n=Y(),r=B(),[i,a]=(0,v.useState)(!1),o=(0,v.useCallback)(()=>a(!1),[]),s=L($v(t=>e.map(e=>t.entities[e]?.state)));if(!e.length)return null;let c=ST(e.map((e,t)=>({entityId:e,state:s[t]}))),l=!!t?.hide_when_closed&&c===0;return(0,C.jsxs)(C.Fragment,{children:[!l&&(0,C.jsx)(bp,{name:n(`open_openings`),state:String(c),icon:c?`mdi:window-open-variant`:`mdi:window-closed-variant`,iconColor:c?r.colors.alert:void 0,active:c>0,onClick:()=>a(!0)}),(0,C.jsx)(DT,{open:i,onClose:o,entities:e,onlyOpen:!!t?.only_open})]})}),AT={enabled:!1,hide_when_ok:!1,only_critical:!1,threshold:20,hidden:[]},jT=(e,t)=>t?.attributes.device_class===`battery`&&(e.startsWith(`sensor.`)||e.startsWith(`binary_sensor.`));function MT(e,t){return Object.keys(e).filter(n=>jT(n,e[n])&&!t.includes(n)).sort()}function NT(e,t,n){let r=t?.state;if(!t||r===`unavailable`||r===`unknown`)return{level:null,critical:!1,unknown:!0};if(e.startsWith(`binary_sensor.`))return{level:null,critical:r===`on`,unknown:!1};let i=Number(r);return Number.isFinite(i)?{level:i,critical:i<=n,unknown:!1}:{level:null,critical:!1,unknown:!0}}function PT(e,t){let n=e=>e.critical?0:e.unknown?2:1;return n(e)-n(t)||(e.level??101)-(t.level??101)}function FT(e){if(e.unknown)return`mdi:battery-unknown`;if(e.level===null)return e.critical?`mdi:battery-alert-variant-outline`:`mdi:battery`;if(e.critical&&e.level<10)return`mdi:battery-alert`;let t=Math.round(e.level/10)*10;return t>=100?`mdi:battery`:t<=0?`mdi:battery-outline`:`mdi:battery-${t}`}var IT=U.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${W(.6)};
`,LT=U.p`
  margin: 0;
  padding: ${W(1)} 0;
  text-align: center;
  color: ${({theme:e})=>e.text.secondary};
`,RT=({entityId:e,threshold:t})=>{let n=Y(),r=B(),i=J(),a=q(e),o=NT(e,a,t),s=o.unknown?n(`unavailable`):o.level===null?o.critical?n(`battery_low`):n(`battery_fine`):`${hf(o.level,i,0)} %`;return(0,C.jsx)(bp,{name:a?.attributes.friendly_name??e,state:s,icon:FT(o),iconColor:o.critical?r.colors.alert:void 0,active:o.critical})},zT=({config:e})=>{let t=Y(),{threshold:n,hidden:r,only_critical:i}=e,a=L($v(e=>MT(e.entities,r))),o=L($v(e=>a.map(t=>e.entities[t]?.state))),s=a.map((e,t)=>({id:e,reading:NT(e,{state:o[t]??`unknown`,attributes:{}},n)})).filter(e=>!i||e.reading.critical).sort((e,t)=>PT(e.reading,t.reading));return s.length?(0,C.jsx)(IT,{children:s.map(e=>(0,C.jsx)(RT,{entityId:e.id,threshold:n},e.id))}):(0,C.jsx)(LT,{children:t(i?`batteries_none_critical`:`batteries_none`)})},BT=({open:e,onClose:t,config:n})=>{let r=Y();return(0,C.jsx)(pp,{open:e,onClose:t,title:r(`batteries`),icon:`mdi:battery-high`,width:58,children:(0,C.jsx)(zT,{config:n})})},VT=(0,v.memo)(({config:e})=>{let t=Y(),n=B(),[r,i]=(0,v.useState)(!1),a=(0,v.useCallback)(()=>i(!1),[]),o=(0,v.useMemo)(()=>e?.hidden??[],[e?.hidden]),s=e?.threshold??20,c=L(t=>e?.enabled?MT(t.entities,o).filter(e=>NT(e,t.entities[e],s).critical).length:0);if(!e?.enabled)return null;let l=!e.hide_when_ok||c>0;return(0,C.jsxs)(C.Fragment,{children:[l&&(0,C.jsx)(bp,{name:t(`batteries`),state:c?t(`batteries_critical`,{count:c}):t(`batteries_ok`),icon:c?`mdi:battery-alert-variant-outline`:`mdi:battery-high`,iconColor:c?n.colors.alert:void 0,active:c>0,onClick:()=>i(!0)}),(0,C.jsx)(BT,{open:r,onClose:a,config:e})]})});function HT(e){let t=e.map_url.trim();if(!t)return null;let n=t.match(/src="([^"]+)"/)?.[1]??t;try{let e=new URL(n);if(e.protocol===`https:`&&e.hostname===`www.google.com`&&e.pathname.startsWith(`/maps/embed`))return e.toString()}catch{}return null}function UT(e,t,n){let r=Number(e?.attributes.latitude),i=Number(e?.attributes.longitude);return e&&Number.isFinite(r)&&Number.isFinite(i)?`${r},${i}`:t?.trim()?t.trim():n}var WT=null,GT=!1,KT=new Set,qT=`__betterWallDashboardMapsReady`;function JT(e){return GT&&e(),KT.add(e),()=>KT.delete(e)}function YT(e,t){return typeof google<`u`&&google.maps?.Map?Promise.resolve(google.maps):WT||(WT=new Promise((n,r)=>{let i=new URLSearchParams({key:e,v:`weekly`,libraries:`geometry`,language:t,callback:qT,loading:`async`});window[qT]=()=>n(google.maps),window.gm_authFailure=()=>{GT=!0,KT.forEach(e=>e()),r(Error(`auth`))};let a=document.createElement(`script`);a.src=`https://maps.googleapis.com/maps/api/js?${i}`,a.async=!0,a.onerror=()=>r(Error(`load`)),document.head.append(a)}).catch(e=>{throw WT=null,e}),WT)}var XT=/^\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*$/;function ZT(e){let t=e.match(XT);return t?{location:{latLng:{latitude:Number(t[1]),longitude:Number(t[2])}}}:{address:e}}var QT=`https://routes.googleapis.com/directions/v2:computeRoutes`,$T=`routes.description,routes.duration,routes.staticDuration,routes.distanceMeters,routes.polyline.encodedPolyline`;function eE(e,t,n){let r={origin:ZT(e),destination:ZT(t),travelMode:`DRIVE`,routingPreference:`TRAFFIC_AWARE`,computeAlternativeRoutes:!0,languageCode:n,units:`METRIC`};return[r,{...r,routeModifiers:{avoidHighways:!0}}]}function tE(e,t=3){let n=new Set;return e.flat().sort((e,t)=>e.duration-t.duration).filter(e=>{let t=e.description||e.polyline;return!n.has(t)&&(n.add(t),!0)}).slice(0,t)}function nE(e){let t=typeof e==`string`?parseFloat(e):Number(e);return Number.isFinite(t)?t:0}function rE(e){let t=e?.routes;return Array.isArray(t)?t.map(e=>{let t=e;return{description:typeof t.description==`string`?t.description:``,duration:nE(t.duration),staticDuration:nE(t.staticDuration),distanceMeters:Number(t.distanceMeters)||0,polyline:(t.polyline?.encodedPolyline??``).trim()}}).filter(e=>e.polyline&&e.duration>0).sort((e,t)=>e.duration-t.duration):[]}function iE(e){let t=Math.round((e.duration-e.staticDuration)/60);return t>=3?t:0}var aE=[{elementType:`geometry`,stylers:[{color:`#1d2126`}]},{elementType:`labels.text.fill`,stylers:[{color:`#8a939c`}]},{elementType:`labels.text.stroke`,stylers:[{color:`#1d2126`}]},{featureType:`administrative`,elementType:`geometry`,stylers:[{visibility:`off`}]},{featureType:`poi`,stylers:[{visibility:`off`}]},{featureType:`transit`,stylers:[{visibility:`off`}]},{featureType:`road`,elementType:`labels.icon`,stylers:[{visibility:`off`}]},{featureType:`road`,elementType:`geometry`,stylers:[{color:`#2c333b`}]},{featureType:`road.highway`,elementType:`geometry`,stylers:[{color:`#3a434d`}]},{featureType:`water`,elementType:`geometry`,stylers:[{color:`#121820`}]},{featureType:`landscape.natural`,elementType:`geometry`,stylers:[{color:`#1a1f23`}]}],oE=U.div`
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: ${W(1.2)};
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
    min-height: ${W(10)};
  }
`,sE=U.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(${W(13)}, 1fr));
  gap: ${W(.6)};

  button {
    display: flex;
    flex-direction: column;
    gap: ${W(.15)};
    padding: ${W(.7)} ${W(1)};
    border-radius: ${W(1)};
    background: ${({theme:e})=>e.bubble.background};
    border: 2px solid transparent;
    text-align: left;
  }

  button[aria-pressed='true'] {
    border-color: ${({theme:e})=>e.colors.temperature};
  }

  .time {
    font-size: ${W(1.5)};
    font-weight: 600;
  }

  .via {
    font-size: ${W(.95)};
    color: ${({theme:e})=>e.text.secondary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .delay {
    font-size: ${W(.9)};
    color: ${({theme:e})=>e.colors.warm};
  }
`,cE=U.p`
  color: ${({theme:e})=>e.text.secondary};
  font-size: ${W(1)};
  padding: ${W(1)} 0;
`,lE=`#03a9f4`,uE=`#7d8892`,dE=({apiKey:e,origin:t,destination:n})=>{let r=Y(),i=J(),a=(0,v.useRef)(null),o=(0,v.useRef)(null),s=(0,v.useRef)([]),[c,l]=(0,v.useState)([]),[u,d]=(0,v.useState)(0),[f,p]=(0,v.useState)(!1),[m,h]=(0,v.useState)(!1),[g,_]=(0,v.useState)(!1);return(0,v.useEffect)(()=>JT(()=>_(!0)),[]),(0,v.useEffect)(()=>{let t=!1;return YT(e,i).then(e=>{t||!a.current||o.current||(o.current=new e.Map(a.current,{disableDefaultUI:!0,clickableIcons:!1,keyboardShortcuts:!1,gestureHandling:`greedy`,backgroundColor:`#1d2126`,styles:aE,center:{lat:0,lng:0},zoom:2}),h(!0))}).catch(()=>!t&&p(!0)),()=>{t=!0}},[e,i]),(0,v.useEffect)(()=>{let r=!1,a=t=>fetch(QT,{method:`POST`,headers:{"Content-Type":`application/json`,"X-Goog-Api-Key":e,"X-Goog-FieldMask":$T},body:JSON.stringify(t)}).then(e=>e.json()).then(rE),o=()=>Promise.allSettled(eE(t,n,i).map(a)).then(e=>{if(r)return;let t=tE(e.map(e=>e.status===`fulfilled`?e.value:[]));p(t.length===0),l(t)});o();let s=window.setInterval(o,3e5);return()=>{r=!0,window.clearInterval(s)}},[e,t,n,i]),(0,v.useEffect)(()=>{let e=o.current;if(!e||!c.length||typeof google>`u`)return;s.current.forEach(e=>e.setMap(null));let t=new google.maps.LatLngBounds,n=e=>({offset:e,icon:{path:google.maps.SymbolPath.CIRCLE,scale:6,fillColor:lE,fillOpacity:1,strokeColor:`#ffffff`,strokeWeight:2}});s.current=c.map((r,i)=>{let a=google.maps.geometry.encoding.decodePath(r.polyline);a.forEach(e=>t.extend(e));let o=i===u;return new google.maps.Polyline({map:e,path:a,strokeColor:o?lE:uE,strokeOpacity:o?1:.7,strokeWeight:o?6:5,zIndex:o?2:1,clickable:!1,icons:o?[n(`0%`),n(`100%`)]:[]})}),e.fitBounds(t,32)},[c,u,m]),f&&!c.length?(0,C.jsx)(cE,{children:r(`map_key_error`)}):(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(oE,{ref:a,style:g?{display:`none`}:void 0}),g&&(0,C.jsx)(cE,{children:r(`map_blocked`)}),c.length>0&&(0,C.jsx)(sE,{children:c.map((e,t)=>{let n=iE(e);return(0,C.jsxs)(`button`,{type:`button`,"aria-pressed":t===u,onClick:()=>d(t),children:[(0,C.jsx)(`span`,{className:`time`,children:_f(e.duration/60,i)}),e.description&&(0,C.jsxs)(`span`,{className:`via`,children:[r(`via`),` `,e.description]}),n>0&&(0,C.jsx)(`span`,{className:`delay`,children:r(`traffic_delay`,{minutes:n})})]},e.polyline)})})]})},fE=U.div`
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: ${W(1.2)};
  overflow: hidden;
  background: ${({theme:e})=>e.bubble.inset};

  /* The one part that gives way on a short screen, so the routes and the
     graph below always fit without the popup scrolling. */
  && {
    flex: 0 1 auto;
    min-height: ${W(10)};
  }

  iframe {
    width: 100%;
    height: 100%;
    border: 0;
    display: block;
  }
`,pE=U.div`
  height: ${W(6)};

  svg {
    border-radius: ${W(1.2)};
  }
`,mE=U.p`
  color: ${({theme:e})=>e.text.secondary};
  font-size: ${W(1.08)};
  padding: ${W(2)};
  text-align: center;
`,hE=({open:e,onClose:t,config:n})=>{let r=Y(),i=J(),a=q(n.entity||void 0),o=vf(a?.state,a?.attributes.unit_of_measurement);return(0,C.jsx)(pp,{open:e,onClose:t,title:n.name||r(`travel_time`),subtitle:o===null?void 0:_f(o,i),icon:`mdi:car-clock`,width:72,fixedBody:!0,children:(0,C.jsx)(gE,{config:n})})},gE=({config:e})=>{let t=Y(),n=J(),r=B(),i=q(e.entity||void 0),a=tm(e.entity||void 0,24),o=q(e.work_zone||void 0),s=i?.attributes??{},c=s.origin,l=UT(o,e.work_address,s.destination),u=!!(e.maps_api_key&&c&&l),d=u?null:HT(e);return(0,C.jsxs)(C.Fragment,{children:[u?(0,C.jsx)(dE,{apiKey:e.maps_api_key,origin:c,destination:l}):(0,C.jsx)(fE,{children:d?(0,C.jsx)(`iframe`,{src:d,title:t(`route`),loading:`lazy`,referrerPolicy:`no-referrer-when-downgrade`,allowFullScreen:!0}):(0,C.jsx)(mE,{children:t(`no_map`)})}),(0,C.jsx)(pE,{children:(0,C.jsx)(Xp,{samples:a,hours:24,pointsPerHour:2,lineWidth:3,color:r.colors.accent,labels:e=>_f(e,n),tooltip:e=>`${_f(e.v,n)} · ${yf(new Date(e.t),n)}`})})]})},_E=(0,v.memo)(({config:e})=>{let t=Y(),n=J(),r=q(e.entity||void 0),[i,a]=(0,v.useState)(!1),o=(0,v.useCallback)(()=>a(!1),[]);if(!e.entity)return null;let s=vf(r?.state,r?.attributes.unit_of_measurement);return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(bp,{name:e.name||t(`travel_time`),state:s===null?t(`unavailable`):_f(s,n),icon:`mdi:car-clock`,active:!1,onClick:()=>a(!0)}),(0,C.jsx)(hE,{open:i,onClose:o,config:e})]})}),vE=e=>{let[t,n]=e.split(`:`).map(Number);return Number.isFinite(t)&&Number.isFinite(n)?t*60+n:void 0};function yE(e,t){switch(e.type){case`state`:{if(!e.entity||!e.state)return!0;let n=t.state(e.entity);return n===void 0||n===e.state!==e.not}case`numeric`:{if(!e.entity||e.above===null&&e.below===null)return!0;let n=Number(t.state(e.entity));return Number.isFinite(n)?(e.above===null||n>e.above)&&(e.below===null||n<e.below):!1}case`time`:{let n=vE(e.after),r=vE(e.before);if(n===void 0&&r===void 0)return!0;let i=t.minutes;return n!==void 0&&r!==void 0?n<=r?i>=n&&i<r:i>=n||i<r:n===void 0?i<r:i>=n}case`sun`:return t.day===void 0||t.day===(e.when===`day`);case`home`:return t.anyoneHome===void 0||t.anyoneHome===(e.who===`anyone`)}}function bE(e,t){return(e??[]).every(e=>yE(e,t))}function xE(e){let t=$p(6e4),n=L(n=>{let r=n.entities,i=Object.keys(r).filter(e=>e.startsWith(`person.`)),a=new Date(t),o={state:e=>r[e]?.state,minutes:a.getHours()*60+a.getMinutes(),day:r[`sun.sun`]?r[`sun.sun`].state===`above_horizon`:void 0,anyoneHome:i.length?i.some(e=>r[e].state===`home`):void 0};return e.map(e=>bE(e.rules,o)?`1`:`0`).join(``)});return e.filter((e,t)=>n[t]===`1`)}var SE=U.div`
  display: grid;
  grid-template-columns: repeat(${({$columns:e})=>e}, minmax(0, 1fr));
  gap: ${W(.6)};
`,CE=new Set([`on`,`open`,`unlocked`,`playing`,`home`,`heat`,`cool`,`auto`]),wE=({action:e})=>{let t=q(e.entity),n=X(),r=Y(),i=t?CE.has(t.state):!1,a=t?t.state===`on`?r(`on`):t.state===`off`?r(`off`):Tf(t.state)?r(Tf(t.state)):t.state:r(`not_found`);return(0,C.jsx)(bp,{name:e.name||t?.attributes.friendly_name||e.entity,state:a,icon:e.icon||t?.attributes.icon||sd(e.entity),active:i,lit:i,onClick:t?()=>{let[t,r]=ld(e.entity);n(t,r,void 0,{entity_id:e.entity})}:void 0})},TE=(0,v.memo)(({actions:e})=>{let t=Y(),n=xE(e.filter(e=>e.entity));return n.length?(0,C.jsxs)(`div`,{children:[(0,C.jsx)(Dw,{children:t(`quick_actions`)}),(0,C.jsx)(SE,{$columns:n.length>3?2:1,children:n.map(e=>(0,C.jsx)(wE,{action:e},e.id))})]}):null}),EE={pages:10,quickActions:6,statusIcons:6,buttons:5,sectionStatus:2,system:8,systemButtons:12,sectionCells:12,tiles:64,calendarDays:14};function DE(e,t,n=new Date){let r=Cf(n);return Array.from({length:t},(t,n)=>{let i=wf(r,n),a=wf(i,1);return{day:i,events:e.filter(e=>e.start<a&&e.end>i)}})}var OE=864e5,kE=[`#03a9f4`,`#ff9f43`,`#4cd964`,`#ff5e8a`,`#b388ff`,`#26c6da`,`#ffd54f`];function AE(e){return kE[(e%kE.length+kE.length)%kE.length]}function jE(e,t=Date.now()){let n=e.start.getTime(),r=e.end.getTime();return r<=n||t<n||t>=r?null:(t-n)/(r-n)}function ME(e,t){let n=Cf(e.start).getTime(),r=Cf(new Date(e.end.getTime()-1)).getTime(),i=Math.round((r-n)/OE)+1;return i<=1?null:{index:Math.round((Cf(t).getTime()-n)/OE)+1,count:i}}function NE(e){return(e??``).replace(/<br\s*\/?>/gi,`
`).replace(/<[^>]+>/g,` `).replace(/&nbsp;/g,` `).replace(/&amp;/g,`&`).replace(/[ \t]+/g,` `).replace(/ *\n */g,`
`).trim()}function PE(e,t,n,r=`long`,i=new Date){let a=Cf(i).getTime(),o=new Intl.DateTimeFormat(t,{weekday:r,day:`numeric`,month:r}).format(e);return Cf(e).getTime()===a?{label:n.today,date:o}:Cf(e).getTime()===wf(new Date(a),1).getTime()?{label:n.tomorrow,date:o}:{label:o,date:``}}var FE=U.div`
  display: flex;
  flex-direction: column;

  & + & {
    margin-top: ${W(.7)};
  }

  h4 {
    display: flex;
    align-items: baseline;
    gap: ${W(.5)};
    margin: 0 0 ${W(.2)} ${W(.3)};
    font-size: ${W(.95)};
    font-weight: 600;
  }

  h4 span {
    font-weight: 400;
    color: ${({theme:e})=>e.text.secondary};
  }
`,IE=U.div`
  position: relative;
  border-radius: ${W(1.7)};
  overflow: hidden;

  .progress {
    position: absolute;
    left: ${W(3.3)};
    right: ${W(1)};
    bottom: ${W(.2)};
    height: ${W(.2)};
    border-radius: ${W(.2)};
    background: rgba(255, 255, 255, 0.08);
    overflow: hidden;
  }

  .progress span {
    display: block;
    height: 100%;
  }
`,LE=(0,v.memo)(({day:e,events:t,calendars:n,now:r})=>{let i=J(),a=Y(),o=PE(e,i,{today:a(`today`),tomorrow:a(`tomorrow`)},`short`,new Date(r));return(0,C.jsxs)(FE,{children:[(0,C.jsxs)(`h4`,{children:[o.label,o.date&&(0,C.jsx)(`span`,{children:o.date})]}),t.length===0&&(0,C.jsx)(bp,{name:a(`no_events`),icon:`mdi:calendar-check-outline`,active:!1,background:`transparent`}),t.map(t=>{let o=AE(n.indexOf(t.calendar)),s=t.allDay?null:jE(t,r),c=ME(t,e),l=c?a(`event_day`,c):t.allDay?a(`all_day`):`${yf(t.start,i)} – ${yf(t.end,i)}`;return(0,C.jsxs)(IE,{children:[(0,C.jsx)(bp,{name:t.summary,state:s===null?l:`${a(`happening_now`)} · ${l}`,icon:t.allDay||c?`mdi:calendar-star`:`mdi:calendar-clock`,iconColor:o,background:`transparent`}),s!==null&&(0,C.jsx)(`span`,{className:`progress`,children:(0,C.jsx)(`span`,{style:{width:`${s*100}%`,background:o}})})]},`${t.calendar}-${t.start.getTime()}-${t.summary}`)})]})}),RE=[];function zE(e){if(/^\d{4}-\d{2}-\d{2}$/.test(e)){let[t,n,r]=e.split(`-`).map(Number);return{date:new Date(t,n-1,r),allDay:!0}}return{date:new Date(e),allDay:!1}}function BE(e,t){let n=X(),[r,i]=(0,v.useState)(null),[a,o]=(0,v.useState)(0),s=L(t=>e.map(e=>`${e}:${t.entities[e]?.state}:${t.entities[e]?.last_changed}`).join(`|`)),c=e.join(`,`);return(0,v.useEffect)(()=>{let e=window.setInterval(()=>o(e=>e+1),9e5);return()=>window.clearInterval(e)},[]),(0,v.useEffect)(()=>{if(!c)return;let e=!1,r=Cf(new Date),a=wf(r,t);return n(`calendar`,`get_events`,{start_date_time:r.toISOString(),end_date_time:a.toISOString()},{entity_id:c.split(`,`)},!0).then(t=>{if(e||!t)return;let n=t.response??{},r=[];for(let[e,t]of Object.entries(n))for(let n of t.events??[]){let t=zE(n.start),i=zE(n.end);r.push({calendar:e,summary:n.summary,start:t.date,end:i.date,allDay:t.allDay,location:n.location,description:n.description})}r.sort((e,t)=>e.start.getTime()-t.start.getTime()||Number(t.allDay)-Number(e.allDay)),i(r)}).catch(()=>{e||i([])}),()=>{e=!0}},[n,c,t,s,a]),c?r:RE}function VE(e,t){let n=BE(e,t);return(0,v.useMemo)(()=>n?DE(n,t):null,[n,t])}var HE=U.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${W(.5)};

  button {
    display: inline-flex;
    align-items: center;
    gap: ${W(.5)};
    padding: ${W(.45)} ${W(.9)};
    border-radius: ${W(2)};
    background: ${({theme:e})=>e.bubble.background};
    font-size: ${W(1)};
  }

  button[aria-pressed='false'] {
    opacity: 0.45;
  }

  .dot {
    width: ${W(.7)};
    height: ${W(.7)};
    border-radius: 50%;
  }
`,UE=U.section`
  display: flex;
  flex-direction: column;
  gap: ${W(.5)};

  h3 {
    display: flex;
    align-items: baseline;
    gap: ${W(.6)};
    margin: ${W(.4)} 0 0 ${W(.2)};
    font-size: ${W(1.2)};
    font-weight: 600;
  }

  h3 span {
    font-size: ${W(1)};
    font-weight: 400;
    color: ${({theme:e})=>e.text.secondary};
  }
`,WE=U.article`
  display: grid;
  grid-template-columns: ${W(.35)} ${W(5.2)} minmax(0, 1fr);
  column-gap: ${W(.9)};
  padding: ${W(.7)} ${W(1)} ${W(.7)} ${W(.7)};
  border-radius: ${W(1)};
  background: ${({theme:e})=>e.bubble.background};
  opacity: ${({$past:e})=>e?.5:1};

  .bar {
    border-radius: ${W(.2)};
    background: ${({$color:e})=>e};
  }

  .time {
    display: flex;
    flex-direction: column;
    justify-content: center;
    line-height: 1.2;
  }

  .start {
    font-size: ${W(1.2)};
    font-weight: 600;
  }

  .end,
  .all-day {
    font-size: ${W(.9)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .body {
    display: flex;
    flex-direction: column;
    gap: ${W(.25)};
    min-width: 0;
  }

  .title {
    display: flex;
    align-items: center;
    gap: ${W(.6)};
  }

  .summary {
    flex: 1;
    min-width: 0;
    font-size: ${W(1.15)};
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .badge {
    flex: none;
    padding: ${W(.1)} ${W(.6)};
    border-radius: ${W(1)};
    font-size: ${W(.85)};
    font-weight: 600;
    background: ${({$color:e})=>`${e}33`};
    color: ${({$color:e})=>e};
  }

  .meta {
    display: flex;
    flex-wrap: wrap;
    gap: ${W(.2)} ${W(1)};
    font-size: ${W(.95)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .meta span {
    display: inline-flex;
    align-items: center;
    gap: ${W(.3)};
    min-width: 0;
  }

  .description {
    font-size: ${W(.95)};
    color: ${({theme:e})=>e.text.secondary};
    white-space: pre-line;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .progress {
    height: ${W(.3)};
    margin-top: ${W(.3)};
    border-radius: ${W(.3)};
    background: rgba(255, 255, 255, 0.08);
    overflow: hidden;
  }

  .progress div {
    height: 100%;
    background: ${({$color:e})=>e};
  }
`,GE=U.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${W(.6)};
  padding: ${W(2)} 0;
  font-size: ${W(1.15)};
  color: ${({theme:e})=>e.text.secondary};

  .icon {
    font-size: ${W(3)};
  }
`,KE=({entityId:e,color:t,shown:n,onToggle:r})=>{let i=q(e);return(0,C.jsxs)(`button`,{type:`button`,"aria-pressed":n,onClick:r,children:[(0,C.jsx)(`span`,{className:`dot`,style:{background:t}}),i?.attributes.friendly_name??e]})},qE=({event:e,day:t,color:n,now:r,next:i})=>{let a=Y(),o=J(),s=jE(e,r),c=ME(e,t),l=NE(e.description),u=(e.end.getTime()-e.start.getTime())/6e4;return(0,C.jsxs)(WE,{$color:n,$past:e.end.getTime()<=r,children:[(0,C.jsx)(`span`,{className:`bar`}),(0,C.jsx)(`div`,{className:`time`,children:e.allDay||c?(0,C.jsx)(`span`,{className:`all-day`,children:c?a(`event_day`,c):a(`all_day`)}):(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`span`,{className:`start`,children:yf(e.start,o)}),(0,C.jsx)(`span`,{className:`end`,children:yf(e.end,o)})]})}),(0,C.jsxs)(`div`,{className:`body`,children:[(0,C.jsxs)(`div`,{className:`title`,children:[(0,C.jsx)(`span`,{className:`summary`,children:e.summary}),s!==null&&!e.allDay&&(0,C.jsx)(`span`,{className:`badge`,children:a(`happening_now`)}),i&&(0,C.jsx)(`span`,{className:`badge`,children:Sf(e.start,o,r)})]}),(0,C.jsxs)(`div`,{className:`meta`,children:[e.location&&(0,C.jsxs)(`span`,{children:[(0,C.jsx)(Z,{icon:`mdi:map-marker-outline`}),e.location]}),!e.allDay&&!c&&(0,C.jsxs)(`span`,{children:[(0,C.jsx)(Z,{icon:`mdi:timer-outline`}),_f(u,o)]})]}),l&&(0,C.jsx)(`div`,{className:`description`,children:l}),s!==null&&!e.allDay&&(0,C.jsx)(`div`,{className:`progress`,children:(0,C.jsx)(`div`,{style:{width:`${s*100}%`}})})]})]})},JE=({entities:e})=>{let t=Y(),n=J(),r=$p(6e4),i=VE(e,14),[a,o]=(0,v.useState)([]),s=t=>AE(e.indexOf(t)),c=e=>o(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e]),l=(i??[]).map(({day:e,events:t})=>({day:e,events:t.filter(e=>!a.includes(e.calendar))})).filter(({events:e})=>e.length),u=Cf(new Date(r)).getTime(),d=l.find(({day:e})=>e.getTime()===u)?.events.find(e=>!e.allDay&&e.start.getTime()>r);return(0,C.jsxs)(C.Fragment,{children:[e.length>1&&(0,C.jsx)(HE,{children:e.map(e=>(0,C.jsx)(KE,{entityId:e,color:s(e),shown:!a.includes(e),onToggle:()=>c(e)},e))}),i&&!l.length&&(0,C.jsxs)(GE,{children:[(0,C.jsx)(Z,{className:`icon`,icon:`mdi:calendar-check-outline`}),t(`no_events`)]}),l.map(({day:e,events:i})=>{let a=PE(e,n,{today:t(`today`),tomorrow:t(`tomorrow`)},`long`,new Date(r));return(0,C.jsxs)(UE,{children:[(0,C.jsxs)(`h3`,{children:[a.label,a.date&&(0,C.jsx)(`span`,{children:a.date})]}),i.map(t=>(0,C.jsx)(qE,{event:t,day:e,color:s(t.calendar),now:r,next:t===d},`${t.calendar}-${t.start.getTime()}-${t.summary}`))]},e.getTime())})]})},YE=({open:e,onClose:t,entities:n})=>{let r=Y();return(0,C.jsx)(pp,{open:e,onClose:t,title:r(`calendar`),icon:`mdi:calendar`,width:58,children:(0,C.jsx)(JE,{entities:n})})},XE=new WeakSet;function ZE(e,t=!0,n=`y`){(0,v.useEffect)(()=>{let t=e.current;if(!t)return;let r=e=>n===`x`?e.clientX:e.clientY,i=()=>n===`x`?t.scrollLeft:t.scrollTop,a=()=>n===`x`?t.scrollWidth-t.clientWidth:t.scrollHeight-t.clientHeight,o=null,s=e=>{e.stopPropagation(),e.preventDefault()},c=e=>{e.pointerType!==`mouse`||e.button!==0||XE.has(e)||Jd(e,t)||a()<=0||(XE.add(e),o={id:e.pointerId,from:r(e),start:i(),moved:!1,last:r(e),lastT:e.timeStamp,velocity:0})},l=e=>{if(!o||e.pointerId!==o.id)return;if(e.buttons===0){u(e);return}let i=r(e)-o.from;if(!o.moved){if(Math.abs(i)<6)return;o.moved=!0,t.setPointerCapture(o.id),t.style.cursor=`grabbing`}let a=e.timeStamp-o.lastT;a>0&&(o.velocity=(r(e)-o.last)/a),o.last=r(e),o.lastT=e.timeStamp,n===`x`?t.scrollLeft=o.start-i:t.scrollTop=o.start-i},u=e=>{if(!o||e.pointerId!==o.id)return;let r=o;if(o=null,!r.moved)return;t.style.cursor=``,t.addEventListener(`click`,s,{capture:!0,once:!0}),window.setTimeout(()=>t.removeEventListener(`click`,s,{capture:!0}),0);let i=-r.velocity*250;t.scrollBy(n===`x`?{left:i,behavior:`smooth`}:{top:i,behavior:`smooth`})},d=e=>e.preventDefault();return t.addEventListener(`pointerdown`,c),t.addEventListener(`pointermove`,l),t.addEventListener(`pointerup`,u),t.addEventListener(`pointercancel`,u),t.addEventListener(`dragstart`,d),()=>{t.removeEventListener(`pointerdown`,c),t.removeEventListener(`pointermove`,l),t.removeEventListener(`pointerup`,u),t.removeEventListener(`pointercancel`,u),t.removeEventListener(`dragstart`,d)}},[e,t,n])}var QE=U.div`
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
  padding: ${W(.3)} 0 ${W(1.4)};
  cursor: pointer;
  mask-image: linear-gradient(to bottom, black calc(100% - ${W(1.4)}), transparent);
  -webkit-mask-image: linear-gradient(to bottom, black calc(100% - ${W(1.4)}), transparent);

  &::-webkit-scrollbar {
    display: none;
  }
`,$E=(0,v.memo)(({config:e})=>{let t=Y(),[n,r]=(0,v.useState)(!1),i=(0,v.useCallback)(()=>r(!1),[]),a=(0,v.useRef)(null),o=$p(6e4),s=VE(e.entities,EE.calendarDays),c=e.entities.length>0;ZE(a,c);let l=(0,v.useMemo)(()=>{let t=s?.map(({day:e,events:t})=>({day:e,events:t.filter(e=>e.end.getTime()>o)}));if(!t)return t;let[n,...r]=t;return[n,...r.filter(({events:e})=>e.length).slice(0,Math.max(0,e.days-+!!n.events.length))]},[s,o,e.days]);return c?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(QE,{ref:a,role:`button`,tabIndex:0,onClick:()=>r(!0),onKeyDown:e=>(e.key===`Enter`||e.key===` `)&&r(!0),"aria-label":t(`calendar`),children:l?.map(({day:t,events:n})=>(0,C.jsx)(LE,{day:t,events:n,calendars:e.entities,now:o},t.getTime()))}),(0,C.jsx)(YE,{open:n,onClose:i,entities:e.entities})]}):null}),eD=6e5;function tD(){let e=rd(),[t,n]=(0,v.useState)(null);(0,v.useEffect)(()=>{if(!e)return;let t=!0,r=0,i=(a=6)=>e.sendMessagePromise({type:`better_wall_dashboard/version`}).then(e=>t&&n(e)).catch(()=>{t&&a>1&&(r=window.setTimeout(()=>void i(a-1),15e3))});i();let a=window.setInterval(()=>void i(),eD),o=()=>{window.clearTimeout(r),r=window.setTimeout(()=>void i(),15e3)};return e.addEventListener(`ready`,o),()=>{t=!1,window.clearInterval(a),window.clearTimeout(r),e.removeEventListener(`ready`,o)}},[e]);let r=Pd();return{version:t,outdated:!!(r&&t&&t.app!==r)}}var nD=Object.assign({"../assets/weather_icons/clear-night.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cg%3e%3cpath%20fill='none'%20stroke='%2372b9d5'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='3'%20d='M46.66%2036.2a16.66%2016.66%200%2001-16.78-16.55%2016.29%2016.29%200%2001.55-4.15A16.56%2016.56%200%201048.5%2036.1c-.61.06-1.22.1-1.84.1z'/%3e%3canimateTransform%20attributeName='transform'%20dur='10s'%20repeatCount='indefinite'%20type='rotate'%20values='-5%2032%2032;15%2032%2032;-5%2032%2032'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/cloudy.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cg%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linejoin='round'%20stroke-width='3'%20d='M46.5%2031.5h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0h28a7%207%200%20000-14z'/%3e%3canimateTransform%20attributeName='transform'%20dur='7s'%20repeatCount='indefinite'%20type='translate'%20values='-3%200;%203%200;%20-3%200'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/exceptional.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cg%3e%3cpath%20fill='none'%20stroke='%23f59e0b'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M42.5%2032A10.5%2010.5%200%201132%2021.5%2010.5%2010.5%200%200142.5%2032zM32%2015.71V9.5m0%2045v-6.21m11.52-27.81l4.39-4.39M16.09%2047.91l4.39-4.39m0-23l-4.39-4.39m31.82%2031.78l-4.39-4.39M15.71%2032H9.5m45%200h-6.21'/%3e%3canimateTransform%20attributeName='transform'%20dur='45s'%20from='0%2032%2032'%20repeatCount='indefinite'%20to='360%2032%2032'%20type='rotate'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/fog.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linejoin='round'%20stroke-width='3'%20d='M46.5%2031.5h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0h28a7%207%200%20000-14z'/%3e%3cg%3e%3cpath%20fill='none'%20stroke='%23d1d5db'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M17%2058h30'/%3e%3canimateTransform%20attributeName='transform'%20begin='0s'%20dur='5s'%20repeatCount='indefinite'%20type='translate'%20values='-4%200;%204%200;%20-4%200'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='none'%20stroke='%23d1d5db'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M17%2052h30'/%3e%3canimateTransform%20attributeName='transform'%20begin='-4s'%20dur='5s'%20repeatCount='indefinite'%20type='translate'%20values='-4%200;%204%200;%20-4%200'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/hail.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='3'%20d='M43.67%2045.5h2.83a7%207%200%20000-14h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0'/%3e%3cg%3e%3ccircle%20cx='24'%20cy='45'%20r='1.5'%20fill='%2372b8d4'/%3e%3canimateTransform%20attributeName='transform'%20dur='0.6s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2018;%20-4%2014'/%3e%3canimate%20attributeName='opacity'%20dur='0.6s'%20repeatCount='indefinite'%20values='1;1;0'/%3e%3c/g%3e%3cg%3e%3ccircle%20cx='31'%20cy='45'%20r='1.5'%20fill='%2372b8d4'/%3e%3canimateTransform%20attributeName='transform'%20begin='-0.4s'%20dur='0.6s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2018;%20-4%2014'/%3e%3canimate%20attributeName='opacity'%20begin='-0.4s'%20dur='0.6s'%20repeatCount='indefinite'%20values='1;1;0'/%3e%3c/g%3e%3cg%3e%3ccircle%20cx='38'%20cy='45'%20r='1.5'%20fill='%2372b8d4'/%3e%3canimateTransform%20attributeName='transform'%20begin='-0.2s'%20dur='0.6s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2018;%20-4%2014'/%3e%3canimate%20attributeName='opacity'%20begin='-0.2s'%20dur='0.6s'%20repeatCount='indefinite'%20values='1;1;0'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/lightning-bolt.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='%23f59e0b'%20d='M29%2015.5l-6%2018h6l-3%2015%2015-21h-9l6-12h-9z'%3e%3canimate%20attributeName='opacity'%20dur='2s'%20repeatCount='indefinite'%20values='1;%201;%201;%201;%201;%201;%200.1;%201;%200.1;%201;%201;%200.1;%201;%200.1;%201'/%3e%3c/path%3e%3c/svg%3e`,"../assets/weather_icons/lightning-rainy.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='3'%20d='M43.67%2045.5h2.83a7%207%200%20000-14h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0'/%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M24.39%2043.03l-.78%204.94'/%3e%3canimateTransform%20attributeName='transform'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M31.39%2043.03l-.78%204.94'/%3e%3canimateTransform%20attributeName='transform'%20begin='-0.4s'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20begin='-0.4s'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M38.39%2043.03l-.78%204.94'/%3e%3canimateTransform%20attributeName='transform'%20begin='-0.2s'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20begin='-0.2s'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='%23f59e0b'%20d='M30%2036l-4%2012h4l-2%2010%2010-14h-6l4-8h-6z'/%3e%3canimate%20attributeName='opacity'%20dur='2s'%20repeatCount='indefinite'%20values='1;1;1;1;1;1;0.1;1;0.1;1;1;0.1;1;0.1;1'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/lightning.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='3'%20d='M43.67%2045.5h2.83a7%207%200%20000-14h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0'/%3e%3cg%3e%3cpath%20fill='%23f59e0b'%20d='M30%2036l-4%2012h4l-2%2010%2010-14h-6l4-8h-6z'/%3e%3canimate%20attributeName='opacity'%20dur='2s'%20repeatCount='indefinite'%20values='1;1;1;1;1;1;0.1;1;0.1;1;1;0.1;1;0.1;1'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/loader.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20100%20100'%3e%3cstyle%3e%20.loader%20{%20fill:%20%230e1315;%20}%20%3c/style%3e%3cg%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-1.160337552742616s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(30%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-1.0548523206751055s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(60%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-0.9493670886075949s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(90%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-0.8438818565400843s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(120%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-0.7383966244725738s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(150%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-0.6329113924050632s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(180%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-0.5274261603375527s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(210%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-0.42194092827004215s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(240%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-0.3164556962025316s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(270%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-0.21097046413502107s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(300%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-0.10548523206751054s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(330%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='0s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/partly-cloudy-night.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cdefs%3e%3cclipPath%20id='a'%3e%3cpath%20fill='none'%20d='M12%2035l-5.28-4.21-2-6%201-7%204-5%205-3h6l5%201%203%203L33%2020l-6%204h-6l-3%203v4l-4%202-2%202z'/%3e%3c/clipPath%3e%3c/defs%3e%3cg%20clip-path='url(%23a)'%3e%3cg%3e%3cpath%20fill='none'%20stroke='%2372b9d5'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='2'%20d='M29.33%2026.68a10.61%2010.61%200%2001-10.68-10.54A10.5%2010.5%200%200119%2013.5a10.54%2010.54%200%201011.5%2013.11%2011.48%2011.48%200%2001-1.17.07z'/%3e%3canimateTransform%20attributeName='transform'%20dur='10s'%20repeatCount='indefinite'%20type='rotate'%20values='-10%2019.22%2024.293;10%2019.22%2024.293;-10%2019.22%2024.293'/%3e%3c/g%3e%3c/g%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linejoin='round'%20stroke-width='3'%20d='M46.5%2031.5h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0h28a7%207%200%20000-14z'/%3e%3c/svg%3e`,"../assets/weather_icons/partlycloudy.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cdefs%3e%3cclipPath%20id='a'%3e%3cpath%20fill='none'%20d='M12%2035l-5.28-4.21-2-6%201-7%204-5%205-3h6l5%201%203%203L33%2020l-6%204h-6l-3%203v4l-4%202-2%202z'/%3e%3c/clipPath%3e%3c/defs%3e%3cg%20clip-path='url(%23a)'%3e%3cg%3e%3cpath%20fill='none'%20stroke='%23f59e0b'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M23.5%2024a4.5%204.5%200%2011-4.5-4.5%204.49%204.49%200%20014.5%204.5zM19%2015.67V12.5m0%2023v-3.17m5.89-14.22l2.24-2.24M10.87%2032.13l2.24-2.24m0-11.78l-2.24-2.24m16.26%2016.26l-2.24-2.24M7.5%2024h3.17m19.83%200h-3.17'/%3e%3canimateTransform%20attributeName='transform'%20dur='45s'%20from='0%2019%2024'%20repeatCount='indefinite'%20to='360%2019%2024'%20type='rotate'/%3e%3c/g%3e%3c/g%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linejoin='round'%20stroke-width='3'%20d='M46.5%2031.5h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0h28a7%207%200%20000-14z'/%3e%3c/svg%3e`,"../assets/weather_icons/pouring.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='3'%20d='M43.67%2045.5h2.83a7%207%200%20000-14h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0'/%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M24.39%2043.03l-.78%204.94'/%3e%3canimateTransform%20attributeName='transform'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M31.39%2043.03l-.78%204.94'/%3e%3canimateTransform%20attributeName='transform'%20begin='-0.4s'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20begin='-0.4s'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M38.39%2043.03l-.78%204.94'/%3e%3canimateTransform%20attributeName='transform'%20begin='-0.2s'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20begin='-0.2s'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/raindrop.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='3'%20d='M32%2017c-6.09%209-10%2014.62-10%2020.09a10%2010%200%200020%200C42%2031.62%2038.09%2026%2032%2017z'%3e%3canimateTransform%20attributeName='transform'%20calcMode='spline'%20dur='5s'%20keySplines='0.5%200%200.5%201;%200.5%200%200.5%201'%20repeatCount='indefinite'%20type='scale'%20values='1%201;%201%20.9;%201%201'/%3e%3c/path%3e%3c/svg%3e`,"../assets/weather_icons/rainy.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='3'%20d='M43.67%2045.5h2.83a7%207%200%20000-14h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0'/%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M24.39%2043.03l-.78%204.94'/%3e%3canimateTransform%20attributeName='transform'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M31.39%2043.03l-.78%204.94'/%3e%3canimateTransform%20attributeName='transform'%20begin='-0.4s'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20begin='-0.4s'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M38.39%2043.03l-.78%204.94'/%3e%3canimateTransform%20attributeName='transform'%20begin='-0.2s'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20begin='-0.2s'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/snowy-rainy.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='3'%20d='M43.67%2045.5h2.83a7%207%200%20000-14h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0'/%3e%3cg%3e%3ccircle%20cx='24'%20cy='45'%20r='1.25'%20fill='none'%20stroke='%2372b8d4'%20stroke-miterlimit='10'/%3e%3cpath%20fill='none'%20stroke='%2372b8d4'%20stroke-linecap='round'%20stroke-miterlimit='10'%20d='M26.17%2046.25l-1.09-.63m-2.16-1.24l-1.09-.63M24%2042.5v1.25m0%203.75v-1.25m-1.08-.63l-1.09.63m4.34-2.5l-1.09.63'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20begin='-2s'%20dur='4s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-6;%20-1%2012'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20dur='9s'%20repeatCount='indefinite'%20type='rotate'%20values='0%2024%2045;%20360%2024%2045'/%3e%3canimate%20attributeName='opacity'%20begin='-2s'%20dur='4s'%20repeatCount='indefinite'%20values='0;1;1;1;0'/%3e%3c/g%3e%3cg%3e%3ccircle%20cx='38'%20cy='45'%20r='1.25'%20fill='none'%20stroke='%2372b8d4'%20stroke-miterlimit='10'/%3e%3cpath%20fill='none'%20stroke='%2372b8d4'%20stroke-linecap='round'%20stroke-miterlimit='10'%20d='M40.17%2046.25l-1.09-.63m-2.16-1.24l-1.09-.63M38%2042.5v1.25m0%203.75v-1.25m-1.08-.63l-1.09.63m4.34-2.5l-1.09.63'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20begin='-1s'%20dur='4s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-6;%20-1%2012'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20dur='9s'%20repeatCount='indefinite'%20type='rotate'%20values='0%2038%2045;%20360%2038%2045'/%3e%3canimate%20attributeName='opacity'%20begin='-1s'%20dur='4s'%20repeatCount='indefinite'%20values='0;1;1;1;0'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M24.08%2045.01l-.16.98'/%3e%3canimateTransform%20attributeName='transform'%20dur='1.5s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20dur='1.5s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M31.08%2045.01l-.16.98'/%3e%3canimateTransform%20attributeName='transform'%20begin='-0.5s'%20dur='1.5s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20begin='-0.5s'%20dur='1.5s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M38.08%2045.01l-.16.98'/%3e%3canimateTransform%20attributeName='transform'%20begin='-1s'%20dur='1.5s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20begin='-1s'%20dur='1.5s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/snowy.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='3'%20d='M43.67%2045.5h2.83a7%207%200%20000-14h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0'/%3e%3cg%3e%3ccircle%20cx='31'%20cy='45'%20r='1.25'%20fill='none'%20stroke='%2372b8d4'%20stroke-miterlimit='10'/%3e%3cpath%20fill='none'%20stroke='%2372b8d4'%20stroke-linecap='round'%20stroke-miterlimit='10'%20d='M33.17%2046.25l-1.09-.63m-2.16-1.24l-1.09-.63M31%2042.5v1.25m0%203.75v-1.25m-1.08-.63l-1.09.63m4.34-2.5l-1.09.63'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20dur='4s'%20repeatCount='indefinite'%20type='translate'%20values='-1%20-6;%201%2012'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20dur='9s'%20repeatCount='indefinite'%20type='rotate'%20values='0%2031%2045;%20360%2031%2045'/%3e%3canimate%20attributeName='opacity'%20dur='4s'%20repeatCount='indefinite'%20values='0;1;1;1;0'/%3e%3c/g%3e%3cg%3e%3ccircle%20cx='24'%20cy='45'%20r='1.25'%20fill='none'%20stroke='%2372b8d4'%20stroke-miterlimit='10'/%3e%3cpath%20fill='none'%20stroke='%2372b8d4'%20stroke-linecap='round'%20stroke-miterlimit='10'%20d='M26.17%2046.25l-1.09-.63m-2.16-1.24l-1.09-.63M24%2042.5v1.25m0%203.75v-1.25m-1.08-.63l-1.09.63m4.34-2.5l-1.09.63'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20begin='-2s'%20dur='4s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-6;%20-1%2012'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20dur='9s'%20repeatCount='indefinite'%20type='rotate'%20values='0%2024%2045;%20360%2024%2045'/%3e%3canimate%20attributeName='opacity'%20begin='-2s'%20dur='4s'%20repeatCount='indefinite'%20values='0;1;1;1;0'/%3e%3c/g%3e%3cg%3e%3ccircle%20cx='38'%20cy='45'%20r='1.25'%20fill='none'%20stroke='%2372b8d4'%20stroke-miterlimit='10'/%3e%3cpath%20fill='none'%20stroke='%2372b8d4'%20stroke-linecap='round'%20stroke-miterlimit='10'%20d='M40.17%2046.25l-1.09-.63m-2.16-1.24l-1.09-.63M38%2042.5v1.25m0%203.75v-1.25m-1.08-.63l-1.09.63m4.34-2.5l-1.09.63'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20begin='-1s'%20dur='4s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-6;%20-1%2012'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20dur='9s'%20repeatCount='indefinite'%20type='rotate'%20values='0%2038%2045;%20360%2038%2045'/%3e%3canimate%20attributeName='opacity'%20begin='-1s'%20dur='4s'%20repeatCount='indefinite'%20values='0;1;1;1;0'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/sunny.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cg%3e%3cpath%20fill='none'%20stroke='%23f59e0b'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M42.5%2032A10.5%2010.5%200%201132%2021.5%2010.5%2010.5%200%200142.5%2032zM32%2015.71V9.5m0%2045v-6.21m11.52-27.81l4.39-4.39M16.09%2047.91l4.39-4.39m0-23l-4.39-4.39m31.82%2031.78l-4.39-4.39M15.71%2032H9.5m45%200h-6.21'/%3e%3canimateTransform%20attributeName='transform'%20dur='45s'%20from='0%2032%2032'%20repeatCount='indefinite'%20to='360%2032%2032'%20type='rotate'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/thermometer-colder.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3ccircle%20cx='32'%20cy='42'%20r='4'%20fill='%23ef4444'/%3e%3cpath%20fill='none'%20stroke='%23ef4444'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M32%2033v8.5'%3e%3canimateTransform%20attributeName='transform'%20dur='1s'%20repeatCount='indefinite'%20type='translate'%20values='0%200;%200%201;%200%200'/%3e%3c/path%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='2'%20d='M44%2026v12l-3-3.45L44%2038l3-3.45'/%3e%3canimateTransform%20attributeName='transform'%20begin='0s'%20dur='1.5s'%20keyTimes='0.0;%200.5;%200.9;%201.0'%20repeatCount='indefinite'%20type='translate'%20values='0%200;%200%200;%200%206;%200%206'/%3e%3canimate%20attributeName='opacity'%20dur='1.5s'%20keyTimes='0.0;%200.3;%200.8;%200.9;%201.0'%20repeatCount='indefinite'%20values='0;%201;%201;%200;%200'/%3e%3c/g%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='2'%20d='M39%2041.9a7%207%200%2011-14%200%207.12%207.12%200%20013-5.83v-17a4%204%200%20118%200v17a7.12%207.12%200%20013%205.83zM32.5%2025h3m-3-4h3m-3%208h3'/%3e%3c/svg%3e`,"../assets/weather_icons/thermometer-warmer.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3ccircle%20cx='32'%20cy='42'%20r='4'%20fill='%23ef4444'/%3e%3cpath%20fill='none'%20stroke='%23ef4444'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M32%2019v22.5'%3e%3canimateTransform%20attributeName='transform'%20dur='1s'%20repeatCount='indefinite'%20type='translate'%20values='0%200;%200%201;%200%200'/%3e%3c/path%3e%3cg%3e%3cpath%20fill='none'%20stroke='%23ef4444'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='2'%20d='M44%2038V26l-3%203.45L44%2026l3%203.45'/%3e%3canimateTransform%20attributeName='transform'%20begin='0s'%20dur='1.5s'%20keyTimes='0.0;%200.5;%200.9;%201.0'%20repeatCount='indefinite'%20type='translate'%20values='0%200;%200%200;%200%20-6;%200%20-6'/%3e%3canimate%20attributeName='opacity'%20dur='1.5s'%20keyTimes='0.0;%200.3;%200.8;%200.9;%201.0'%20repeatCount='indefinite'%20values='0;%201;%201;%200;%200'/%3e%3c/g%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='2'%20d='M39%2041.9a7%207%200%2011-14%200%207.12%207.12%200%20013-5.83v-17a4%204%200%20118%200v17a7.12%207.12%200%20013%205.83zM32.5%2025h3m-3-4h3m-3%208h3'/%3e%3c/svg%3e`,"../assets/weather_icons/umbrella.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23d1d5db'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='3'%20d='M32%2032.69v12.5c0%202.12-1.9%202.12-3%202.12a3%203%200%2001-3-2.12m6-28.69v1'/%3e%3cpath%20fill='none'%20stroke='%23ef4444'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='2'%20d='M45.5%2033.12c0-8.28-6-15-13.5-15s-13.5%206.72-13.5%2015l1.43-.91a6%206%200%20016.58.08l1.24.83.77-.54a6%206%200%20017%200l.77.54%201.24-.83a6%206%200%20016.58-.08z'%3e%3canimateTransform%20attributeName='transform'%20dur='2s'%20repeatCount='indefinite'%20type='translate'%20values='0%200;%200%200.5;%200%200'/%3e%3c/path%3e%3c/svg%3e`,"../assets/weather_icons/uv-index-10.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cg%3e%3cpath%20fill='none'%20stroke='%23f59e0b'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M42.5%2032A10.5%2010.5%200%201132%2021.5%2010.5%2010.5%200%200142.5%2032zM32%2015.71V9.5m0%2045v-6.21m11.52-27.81l4.39-4.39M16.09%2047.91l4.39-4.39m0-23l-4.39-4.39m31.82%2031.78l-4.39-4.39M15.71%2032H9.5m45%200h-6.21'/%3e%3canimateTransform%20attributeName='transform'%20dur='45s'%20from='0%2032%2032'%20repeatCount='indefinite'%20to='360%2032%2032'%20type='rotate'/%3e%3c/g%3e%3crect%20width='21'%20height='21'%20x='33.5'%20y='33.5'%20fill='%23ff3c00'%20stroke='%23fff'%20stroke-miterlimit='10'%20stroke-width='2'%20rx='6'/%3e%3cpath%20fill='%23fff'%20d='M41.9%2040.1a.5.5%200%2001.1.36v7.08a.5.5%200%2001-.1.36.46.46%200%2001-.35.1h-.89a.46.46%200%2001-.35-.1.5.5%200%2001-.1-.36v-5.29l-1.07.62a.42.42%200%2001-.68-.18l-.38-.69a.45.45%200%2001-.07-.35.64.64%200%2001.29-.27l2-1.18a1.24%201.24%200%2001.64-.18h.63a.46.46%200%2001.33.08zM44.8%2040.72a3.74%203.74%200%20014.41%200%202.54%202.54%200%2001.79%202v2.6a2.53%202.53%200%2001-.79%202A3.09%203.09%200%200147%2048a3.14%203.14%200%2001-2.21-.73%202.53%202.53%200%2001-.8-2v-2.6a2.51%202.51%200%2001.81-1.95zm3.1%201.16a1.33%201.33%200%2000-.89-.27%201.35%201.35%200%2000-.91.27%201%201%200%2000-.32.79v2.65a1%201%200%2000.32.79%201.31%201.31%200%2000.91.28%201.28%201.28%200%2000.89-.28%201%201%200%2000.32-.79v-2.65a1%201%200%2000-.32-.79z'/%3e%3c/svg%3e`,"../assets/weather_icons/uv-index-11.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cg%3e%3cpath%20fill='none'%20stroke='%23f59e0b'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M42.5%2032A10.5%2010.5%200%201132%2021.5%2010.5%2010.5%200%200142.5%2032zM32%2015.71V9.5m0%2045v-6.21m11.52-27.81l4.39-4.39M16.09%2047.91l4.39-4.39m0-23l-4.39-4.39m31.82%2031.78l-4.39-4.39M15.71%2032H9.5m45%200h-6.21'/%3e%3canimateTransform%20attributeName='transform'%20dur='45s'%20from='0%2032%2032'%20repeatCount='indefinite'%20to='360%2032%2032'%20type='rotate'/%3e%3c/g%3e%3crect%20width='21'%20height='21'%20x='33.5'%20y='33.5'%20fill='%239936d4'%20stroke='%23fff'%20stroke-miterlimit='10'%20stroke-width='2'%20rx='6'/%3e%3cpath%20fill='%23fff'%20d='M42.9%2040.1a.5.5%200%2001.1.36v7.08a.5.5%200%2001-.1.36.46.46%200%2001-.35.1h-.89a.46.46%200%2001-.35-.1.5.5%200%2001-.1-.36v-5.29l-1.07.62a.42.42%200%2001-.68-.18l-.39-.69a.43.43%200%20010-.35.56.56%200%2001.28-.27l2-1.18a1.18%201.18%200%2001.63-.18h.63a.46.46%200%2001.29.08zM47.9%2040.1a.5.5%200%2001.1.36v7.08a.5.5%200%2001-.1.36.46.46%200%2001-.35.1h-.89a.46.46%200%2001-.35-.1.5.5%200%2001-.1-.36v-5.29l-1.07.62a.42.42%200%2001-.68-.18l-.38-.69a.45.45%200%2001-.07-.35.64.64%200%2001.29-.27l2-1.18a1.24%201.24%200%2001.64-.18h.63a.46.46%200%2001.33.08z'/%3e%3c/svg%3e`,"../assets/weather_icons/uv-index-9.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cg%3e%3cpath%20fill='none'%20stroke='%23f59e0b'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M42.5%2032A10.5%2010.5%200%201132%2021.5%2010.5%2010.5%200%200142.5%2032zM32%2015.71V9.5m0%2045v-6.21m11.52-27.81l4.39-4.39M16.09%2047.91l4.39-4.39m0-23l-4.39-4.39m31.82%2031.78l-4.39-4.39M15.71%2032H9.5m45%200h-6.21'/%3e%3canimateTransform%20attributeName='transform'%20dur='45s'%20from='0%2032%2032'%20repeatCount='indefinite'%20to='360%2032%2032'%20type='rotate'/%3e%3c/g%3e%3crect%20width='21'%20height='21'%20x='33.5'%20y='33.5'%20fill='%23ff3c00'%20stroke='%23fff'%20stroke-miterlimit='10'%20stroke-width='2'%20rx='6'/%3e%3cpath%20fill='%23fff'%20d='M43.89%2045a3.21%203.21%200%2001-2.18-.63%202.38%202.38%200%2001-.71-1.84%202.25%202.25%200%2001.8-1.85A3.29%203.29%200%200144%2040a3%203%200%20012.23.76%202.84%202.84%200%2001.77%202.12v2.24a2.81%202.81%200%2001-.78%202.12A3%203%200%200144%2048a2.75%202.75%200%2001-2.88-1.73.4.4%200%20010-.35.53.53%200%2001.29-.21l.78-.29a.42.42%200%2001.34%200%20.75.75%200%2001.22.31%201.21%201.21%200%20001.26.69%201.11%201.11%200%20001.27-1.25v-.23a6.78%206.78%200%2001-1.39.06zm.11-3.41q-1.26%200-1.26.93a.84.84%200%2000.29.7%201.63%201.63%200%20001%20.23%203.43%203.43%200%20001.26-.18v-.48q-.03-1.2-1.29-1.2z'/%3e%3c/svg%3e`,"../assets/weather_icons/windy-variant.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-dasharray='35%2022'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M43.64%2020a5%205%200%20113.61%208.46h-35.5'%3e%3canimate%20attributeName='stroke-dashoffset'%20dur='2s'%20repeatCount='indefinite'%20values='-57;%2057'/%3e%3c/path%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-dasharray='24%2015'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M29.14%2044a5%205%200%20103.61-8.46h-21'%3e%3canimate%20attributeName='stroke-dashoffset'%20begin='-1.5s'%20dur='2s'%20repeatCount='indefinite'%20values='-39;%2039'/%3e%3c/path%3e%3c/svg%3e`,"../assets/weather_icons/windy.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-dasharray='35%2022'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M43.64%2020a5%205%200%20113.61%208.46h-35.5'%3e%3canimate%20attributeName='stroke-dashoffset'%20dur='2s'%20repeatCount='indefinite'%20values='-57;%2057'/%3e%3c/path%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-dasharray='24%2015'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M29.14%2044a5%205%200%20103.61-8.46h-21'%3e%3canimate%20attributeName='stroke-dashoffset'%20begin='-1.5s'%20dur='2s'%20repeatCount='indefinite'%20values='-39;%2039'/%3e%3c/path%3e%3c/svg%3e`}),rD=e=>nD[`../assets/weather_icons/${e}.svg`],iD=[`clear-night`,`cloudy`,`exceptional`,`fog`,`hail`,`lightning`,`lightning-rainy`,`partlycloudy`,`pouring`,`rainy`,`snowy`,`snowy-rainy`,`sunny`,`windy`,`windy-variant`];function aD(e,t){return e?t&&e===`sunny`?`clear-night`:t&&e===`partlycloudy`?`partly-cloudy-night`:iD.includes(e)?e:`exceptional`:`cloudy`}function oD(e,t){return rD(aD(e,t))??rD(`cloudy`)}var sD={en:{"clear-night":`Clear`,cloudy:`Cloudy`,exceptional:`Exceptional`,fog:`Fog`,hail:`Hail`,lightning:`Lightning`,"lightning-rainy":`Thunderstorm`,partlycloudy:`Partly cloudy`,pouring:`Pouring`,rainy:`Rainy`,snowy:`Snowy`,"snowy-rainy":`Sleet`,sunny:`Sunny`,windy:`Windy`,"windy-variant":`Windy and cloudy`},de:{"clear-night":`Klar`,cloudy:`Bewölkt`,exceptional:`Außergewöhnlich`,fog:`Nebel`,hail:`Hagel`,lightning:`Gewitter`,"lightning-rainy":`Gewitter mit Regen`,partlycloudy:`Teilweise bewölkt`,pouring:`Starkregen`,rainy:`Regnerisch`,snowy:`Schnee`,"snowy-rainy":`Schneeregen`,sunny:`Sonnig`,windy:`Windig`,"windy-variant":`Windig und bewölkt`}};function cD(e,t){return e?(sD[t.split(`-`)[0]]??sD.en)[e]??e:``}var lD={en:[`N`,`NE`,`E`,`SE`,`S`,`SW`,`W`,`NW`],de:[`N`,`NO`,`O`,`SO`,`S`,`SW`,`W`,`NW`]};function uD(e,t){return(lD[t.split(`-`)[0]]??lD.en)[Math.round((e%360+360)%360/45)%8]}var dD={hPa:1,mbar:1,Pa:.01,kPa:10,inHg:33.8639,mmHg:1.33322,psi:68.9476};function fD(e,t){return e*(dD[t??`hPa`]??1)}function pD(e){return Math.min(1,Math.max(0,(e-960)/100))}var mD=864e5;function hD(e,t,n){let r=Date.parse(t??``),i=Date.parse(n??``);if(!Number.isFinite(e)||!Number.isFinite(r)||!Number.isFinite(i))return null;let a=e=>(e%mD+mD)%mD;return a(e-i)<a(r-i)}var gD=U.img`
  width: ${({$size:e})=>e};
  height: ${({$size:e})=>e};
  flex-shrink: 0;
  display: block;
`;function _D(e,t){let n=`<!-- ${t} -->`;return e.startsWith(`data:image/svg+xml;base64,`)?`data:image/svg+xml;base64,${btoa(atob(e.slice(26))+n)}`:e.startsWith(`data:image/svg+xml,`)?`${e}${encodeURIComponent(n)}`:`${e}${e.includes(`?`)?`&`:`?`}timeline=${encodeURIComponent(t)}`}var vD=(0,v.memo)(({condition:e,night:t=!1,size:n,timeline:r})=>{let i=oD(e,t),a=i&&r?_D(i,r):i;return a?(0,C.jsx)(gD,{src:a,alt:``,$size:n,draggable:!1}):null}),yD=({children:e})=>{let t=(0,v.useRef)(null);return ZE(t),(0,C.jsx)(sp,{ref:t,children:e})};function bD(e,t,n){let r=rd(),[i,a]=(0,v.useState)(null),o=`${e}|${t}|${n}`;return(0,v.useEffect)(()=>{if(!r)return;let i=!1;return r.sendMessagePromise({type:`history/history_during_period`,entity_ids:[e],start_time:new Date(Date.now()-n*36e5).toISOString(),minimal_response:!1,no_attributes:!1,significant_changes_only:!1}).then(n=>{if(i)return;let r=(n[e]??[]).map(e=>Number(e.a?.[t]));a({key:o,value:Up(r)})}).catch(()=>!i&&a({key:o,value:null})),()=>{i=!0}},[r,e,t,n,o]),i?.key===o?i.value:null}var xD=120,SD=68,CD=60,wD=62,TD=40,ED=5,DD=U.div`
  grid-column: 1 / -1;
  position: relative;
  justify-self: center;
  width: 100%;
  max-width: ${W(11)};
  aspect-ratio: ${xD} / ${SD};
  margin-top: ${W(.7)};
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
`,OD=(e,t=TD)=>{let n=Math.PI*(1+e);return{x:+(CD+t*Math.cos(n)).toFixed(2),y:+(wD+t*Math.sin(n)).toFixed(2)}},kD=(e,t)=>{let n=OD(e),r=OD(t);return`M ${n.x} ${n.y} A ${TD} ${TD} 0 0 1 ${r.x} ${r.y}`},AD=e=>[OD(e,TD-ED/2),OD(e-.035,45.5),OD(e+.035,45.5)].map(({x:e,y:t})=>`${e},${t}`).join(` `),jD=[{fraction:.14,icon:`mdi:weather-pouring`},{fraction:.5,icon:`mdi:weather-partly-cloudy`},{fraction:.86,icon:`mdi:weather-sunny`}],MD=({entityId:e,value:t,unit:n})=>{let r=Y(),i=J(),a=B(),o=bD(e,`pressure`,72),s=e=>pD(fD(e,n)),c=n===`inHg`||n===`kPa`?2:0,l=OD(s(t)),u=o&&o.max>o.min?o:null;return(0,C.jsxs)(`div`,{className:`tall`,children:[(0,C.jsx)(Z,{className:`icon`,icon:`mdi:gauge`}),(0,C.jsx)(`span`,{className:`label`,children:r(`pressure`)}),(0,C.jsxs)(`span`,{className:`value`,children:[hf(t,i,c),` `,n??`hPa`]}),(0,C.jsxs)(DD,{children:[(0,C.jsxs)(`svg`,{viewBox:`0 0 ${xD} ${SD}`,"aria-hidden":`true`,children:[(0,C.jsx)(`path`,{d:kD(0,1),fill:`none`,stroke:`rgba(255, 255, 255, 0.08)`,strokeWidth:ED,strokeLinecap:`round`}),u&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`polygon`,{points:AD(s(u.min)),fill:a.colors.temperature,"data-tip":`${r(`pressure_low`)}: ${hf(u.min,i,c)}`}),(0,C.jsx)(`polygon`,{points:AD(s(u.max)),fill:a.colors.alert,"data-tip":`${r(`pressure_high`)}: ${hf(u.max,i,c)}`})]}),(0,C.jsx)(`circle`,{cx:l.x,cy:l.y,r:4.6,fill:`#fff`,stroke:`#1c1c20`,strokeWidth:2})]}),jD.map(e=>{let t=OD(e.fraction,55);return(0,C.jsx)(`span`,{className:`glyph`,style:{left:`${t.x/xD*100}%`,top:`${t.y/SD*100}%`},children:(0,C.jsx)(Z,{icon:e.icon,size:`100%`})},e.icon)})]})]})},ND=29.530588853,PD=Date.UTC(2e3,0,6,18,14),FD=864e5;function ID(e){return((e-PD)/FD%ND+ND)%ND}function LD(e){return(1-Math.cos(2*Math.PI*ID(e)/ND))/2}function RD(e){return ID(e)<ND/2}function zD(e){return e+(ND/2-ID(e)+ND)%ND*FD}function BD(e,t,n,r=!1){let i=Math.min(1,Math.max(0,e)),a=Math.abs(2*i-1)*n,o=t!==r,s=+!!o,c=i<.5===o?0:1;return`M0,${-n} A${n},${n} 0 0 ${s} 0,${n} A${a.toFixed(2)},${n} 0 0 ${c} 0,${-n} Z`}var VD={new_moon:`moon_new_moon`,waxing_crescent:`moon_waxing_crescent`,first_quarter:`moon_first_quarter`,waxing_gibbous:`moon_waxing_gibbous`,full_moon:`moon_full_moon`,waning_gibbous:`moon_waning_gibbous`,last_quarter:`moon_last_quarter`,waning_crescent:`moon_waning_crescent`},HD=U.div`
  .label,
  .value {
    grid-column: 1 / -1;
  }
`,UD=U.div`
  grid-column: 1 / -1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${W(.35)};
  margin-top: ${W(.5)};

  svg {
    width: ${W(4.6)};
    height: ${W(4.6)};
    overflow: visible;
  }

  .details {
    font-size: ${W(.82)};
    color: ${({theme:e})=>e.text.secondary};
    text-align: center;
  }
`,WD=(0,v.memo)(({entityId:e})=>{let t=Y(),n=J(),r=q(e),i=L(e=>e.config?.latitude),a=$p(36e5);if(!r)return null;let o=VD[r.state],s=LD(a),c=new Date(zD(a)).toLocaleDateString(n,{day:`numeric`,month:`short`});return(0,C.jsxs)(HD,{className:`tall`,children:[(0,C.jsx)(`span`,{className:`label`,children:t(`moon`)}),(0,C.jsx)(`span`,{className:`value`,children:o?t(o):r.state}),(0,C.jsxs)(UD,{children:[(0,C.jsxs)(`svg`,{viewBox:`-12 -12 24 24`,"aria-hidden":`true`,children:[(0,C.jsx)(`defs`,{children:(0,C.jsxs)(`radialGradient`,{id:`bwd-moon-lit`,cx:`40%`,cy:`35%`,r:`75%`,children:[(0,C.jsx)(`stop`,{offset:`0`,stopColor:`#f6f3ea`}),(0,C.jsx)(`stop`,{offset:`1`,stopColor:`#c3bfb2`})]})}),(0,C.jsx)(`circle`,{r:11.5,fill:`rgba(255, 246, 220, 1)`,opacity:.04+s*.08}),(0,C.jsx)(`circle`,{r:10,fill:`rgba(255, 255, 255, 0.07)`,stroke:`rgba(255, 255, 255, 0.12)`,strokeWidth:.4}),(0,C.jsx)(`path`,{d:BD(s,RD(a),10,(i??0)<0),fill:`url(#bwd-moon-lit)`})]}),(0,C.jsxs)(`span`,{className:`details`,children:[t(`moon_lit`,{percent:Math.round(s*100)}),` · `,t(`moon_next_full`,{date:c})]})]})]})});function GD(){return L(e=>Object.values(e.entitiesRegistryDisplay).find(e=>e.platform===`moon`&&e.entity_id.startsWith(`sensor.`))?.entity_id)}var KD=[`distance`,`azimuth`,`counter`];function qD(e){let t={};for(let n of e){if(n.pl!==`blitzortung`||!n.ei.startsWith(`sensor.`))continue;let e=KD.find(e=>e===n.tk);e&&!t[e]&&(t[e]=n.ei)}return t.distance?{distance:t.distance,azimuth:t.azimuth??``,counter:t.counter??``}:null}var JD=e=>e*Math.PI/180;function YD(e,t){let n=JD(e.lat),r=JD(t.lat),i=JD(t.lon-e.lon),a=Math.sin(i)*Math.cos(r),o=Math.cos(n)*Math.sin(r)-Math.sin(n)*Math.cos(r)*Math.cos(i);return(Math.atan2(a,o)*180/Math.PI+360)%360}function XD(e){return[10,25,50,100,200,500,1e3,2e3,5e3].find(t=>e<=t)??Math.ceil(e/1e3)*1e3}function ZD(e,t){let n=Math.min(1,e.distance/t);return{x:n*Math.sin(JD(e.bearing)),y:-n*Math.cos(JD(e.bearing))}}var QD=U(Ym)`
  grid-template-columns: ${W(7.8)} repeat(2, minmax(0, 1fr));

  > .radar {
    display: block;
    grid-row: span 2;
    padding: ${W(.4)};
  }

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`,$D=50,eO=({lightning:e,range:t})=>{let n=B(),r=e.strikes[0]?.time??0,i=e.strikes[e.strikes.length-1]?.time??r,a=e=>r===i?0:(r-e)/(r-i);return(0,C.jsx)(`div`,{className:`radar`,children:(0,C.jsxs)(`svg`,{viewBox:`-56 -56 112 112`,"aria-hidden":`true`,children:[(0,C.jsxs)(`g`,{fill:`none`,stroke:`rgba(255, 255, 255, 0.08)`,strokeWidth:1.5,children:[(0,C.jsx)(`circle`,{r:$D}),(0,C.jsx)(`circle`,{r:$D/2}),(0,C.jsx)(`path`,{d:`M 0 -50 V ${$D} M -50 0 H ${$D}`,strokeWidth:1})]}),(0,C.jsx)(`path`,{d:`M 0 -55 V -45`,stroke:`rgba(255, 255, 255, 0.35)`,strokeWidth:2,strokeLinecap:`round`}),[...e.strikes].reverse().map((r,i)=>{let o=ZD(r,t),s=i===e.strikes.length-1;return(0,C.jsx)(`circle`,{cx:o.x*$D,cy:o.y*$D,r:s?3.6:2.4,fill:n.colors.warm,opacity:1-.75*a(r.time)},`${r.time}-${i}`)}),(0,C.jsx)(`circle`,{r:3.6,fill:`#fff`,stroke:`#1c1c20`,strokeWidth:1.8})]})})},tO=()=>{let e=Y();return(0,C.jsxs)(`div`,{children:[(0,C.jsx)(Z,{className:`icon`,icon:`mdi:flash-off-outline`}),(0,C.jsx)(`span`,{className:`label`,children:e(`lightning_nearby`)}),(0,C.jsx)(`span`,{className:`value`,children:e(`lightning_none`)})]})},nO=({lightning:e})=>{let t=Y(),n=J(),r=$p(3e4),i=ff(q(e.sensors.counter||void 0)?.state),a=ff(q(e.sensors.azimuth||void 0)?.state),o=e.strikes[0],s=Math.min(...e.strikes.map(e=>e.distance)),c=a??o?.bearing,l=i||e.strikes.length,u=XD(Math.max(...e.strikes.map(e=>e.distance)));return(0,C.jsxs)(QD,{children:[(0,C.jsx)(eO,{lightning:e,range:u}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(Z,{className:`icon`,icon:`mdi:flash`}),(0,C.jsx)(`span`,{className:`label`,children:t(`lightning_within`,{range:u,unit:e.unit})}),(0,C.jsx)(`span`,{className:`value`,children:t(`lightning_count`,{count:l})})]}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(Z,{className:`icon`,icon:`mdi:map-marker-radius-outline`}),(0,C.jsx)(`span`,{className:`label`,children:t(`lightning_nearest`)}),(0,C.jsx)(`span`,{className:`value`,children:`${hf(s,n,0)} ${e.unit}`})]}),c!=null&&(0,C.jsxs)(`div`,{children:[(0,C.jsx)(Z,{className:`icon`,icon:`mdi:compass-outline`}),(0,C.jsx)(`span`,{className:`label`,children:t(`lightning_direction`)}),(0,C.jsx)(`span`,{className:`value`,children:uD(c,n)})]}),o&&Number.isFinite(o.time)&&(0,C.jsxs)(`div`,{children:[(0,C.jsx)(Z,{className:`icon`,icon:`mdi:clock-outline`}),(0,C.jsx)(`span`,{className:`label`,children:t(`lightning_last`)}),(0,C.jsx)(`span`,{className:`value`,children:Sf(new Date(o.time),n,r)})]})]})};function rO(){let e=rd(),[t,n]=(0,v.useState)(null);return(0,v.useEffect)(()=>{if(!e)return;let t=!1;return e.sendMessagePromise({type:`config/entity_registry/list_for_display`}).then(e=>!t&&n(qD(e.entities??[]))).catch(()=>!t&&n(null)),()=>{t=!0}},[e]),t}function iO(){let e=rO(),t=L(e=>{let t=e.entities[`zone.home`]?.attributes,n=[`${t?.latitude},${t?.longitude}`];for(let[t,r]of Object.entries(e.entities)){if(!t.startsWith(`geo_location.`)||r.attributes.source!==`blitzortung`)continue;let e=r.attributes;n.push([r.state,e.latitude,e.longitude,e.publication_date,e.unit_of_measurement].join(`,`))}return n.join(`|`)});return(0,v.useMemo)(()=>{if(!e)return null;let[n,...r]=t.split(`|`),[i,a]=n.split(`,`).map(Number),o=`km`,s=r.map(e=>{let[t,n,r,s,c]=e.split(`,`);return c&&(o=c),{distance:Number(t),bearing:YD({lat:i,lon:a},{lat:Number(n),lon:Number(r)}),time:Date.parse(s)}}).filter(e=>Number.isFinite(e.distance)&&Number.isFinite(e.bearing)).sort((e,t)=>t.time-e.time);return{sensors:e,strikes:s,unit:o}},[e,t])}function aO(e,t){let[n,r]=(0,v.useState)(null),[i,a]=(0,v.useState)(!1);return ud(e?`${e}|${t}`:null,()=>({type:`weather/subscribe_forecast`,entity_id:e,forecast_type:t}),e=>{a(!1),r(e.forecast??[])},()=>a(!0)),{forecast:n,unsupported:i}}var oO=U.div`
  display: grid;
  grid-template-columns: auto auto minmax(0, 1fr);
  align-items: center;
  gap: ${W(1.4)};

  .reading {
    display: flex;
    align-items: center;
    gap: ${W(1)};
  }

  .temperature {
    font-size: ${W(4)};
    font-weight: 300;
    line-height: 1;
    white-space: nowrap;
  }

  .condition {
    font-size: ${W(1.3)};
    margin-top: ${W(.3)};
  }

  .feels {
    font-size: ${W(1)};
    color: ${({theme:e})=>e.text.secondary};
    margin-top: ${W(.2)};
  }

  /* Today's high and low, marked as in the sidebar's weather button. */
  .today {
    display: flex;
    flex-direction: column;
    gap: ${W(.2)};
    font-size: ${W(1.2)};
  }

  .today div {
    display: flex;
    align-items: center;
    gap: ${W(.15)};
  }

  .today .icon {
    font-size: ${W(1.4)};
    color: ${({theme:e})=>e.text.secondary};
  }
`,sO=U.h3`
  margin: ${W(.6)} 0 0;
  font-size: ${W(1.15)};
  font-weight: 600;
`,cO=U.div`
  min-width: 0;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
  /* Fades out at the right, so a strip longer than the room reads as more. */
  mask-image: linear-gradient(to right, black calc(100% - ${W(2)}), transparent);
  -webkit-mask-image: linear-gradient(to right, black calc(100% - ${W(2)}), transparent);

  &::-webkit-scrollbar {
    display: none;
  }

  .strip {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: ${W(4.6)};
    width: max-content;
    padding-right: ${W(2)};
  }

  .hour {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${W(.15)};
    font-size: ${W(.95)};
  }

  .time {
    color: ${({theme:e})=>e.text.secondary};
  }

  .temp {
    font-size: ${W(1.15)};
    font-weight: 600;
  }

  .rain {
    min-height: 1.2em;
    font-size: ${W(.8)};
    color: ${({theme:e})=>e.colors.temperature};
  }
`,lO=U.div`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  padding: ${W(.8)} ${W(.4)};
  border-radius: ${W(1.2)};
  background: ${({theme:e})=>e.bubble.inset};

  > div {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${W(.3)};
    min-width: 0;
  }

  .day {
    font-size: ${W(1)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .high {
    font-size: ${W(1.25)};
    font-weight: 600;
    margin-top: ${W(.2)};
  }

  .low {
    font-size: ${W(1.1)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .rain {
    display: flex;
    align-items: center;
    gap: ${W(.1)};
    min-height: 1.3em;
    font-size: ${W(.85)};
    color: ${({theme:e})=>e.colors.temperature};
  }
`,uO=U.p`
  color: ${({theme:e})=>e.text.secondary};
  font-size: ${W(1)};
`,dO=({open:e,onClose:t,entityId:n,temperature:r})=>{let i=Y(),a=q(n);return(0,C.jsx)(pp,{open:e,onClose:t,title:i(`weather`),subtitle:a?.attributes.friendly_name,icon:`mdi:weather-partly-cloudy`,width:66,fixedBody:!0,children:(0,C.jsx)(hO,{entityId:n,temperature:r})})},fO=(e,t)=>e===void 0?`–`:`${hf(e,t,0)}°`,pO=({hours:e})=>{let t=J(),n=q(`sun.sun`),r=e=>e.is_daytime===void 0?hD(Date.parse(e.datetime),n?.attributes.next_rising,n?.attributes.next_setting)===!0:e.is_daytime===!1,i=(0,v.useRef)(null);return ZE(i,!0,`x`),(0,C.jsx)(cO,{ref:i,children:(0,C.jsx)(`div`,{className:`strip`,children:e.map(e=>(0,C.jsxs)(`div`,{className:`hour`,children:[(0,C.jsx)(`span`,{className:`time`,children:yf(new Date(e.datetime),t)}),(0,C.jsx)(vD,{timeline:`popup`,condition:e.condition,night:r(e),size:W(2.6)}),(0,C.jsx)(`span`,{className:`temp`,children:fO(e.temperature,t)}),(0,C.jsx)(`span`,{className:`rain`,children:e.precipitation_probability?`${e.precipitation_probability} %`:``})]},e.datetime))})})},mO=({days:e})=>{let t=J(),n=Y();return(0,C.jsx)(lO,{children:e.map((e,r)=>(0,C.jsxs)(`div`,{children:[(0,C.jsx)(`span`,{className:`day`,children:r===0?n(`today`):xf(new Date(e.datetime),t)}),(0,C.jsx)(vD,{timeline:`popup`,condition:e.condition,size:W(3)}),(0,C.jsx)(`span`,{className:`high`,children:fO(e.temperature,t)}),(0,C.jsx)(`span`,{className:`low`,children:fO(e.templow,t)}),(0,C.jsx)(`span`,{className:`rain`,children:e.precipitation_probability?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Z,{icon:`mdi:water`}),e.precipitation_probability,` %`]}):null})]},e.datetime))})},hO=({entityId:e,temperature:t})=>{let n=Y(),r=J(),i=ad(),a=q(e),o=q(`sun.sun`),s=aO(e,`hourly`),c=aO(e,`daily`),l=$p(6e5),u=a?.attributes??{},d=(s.forecast??[]).filter(e=>new Date(e.datetime).getTime()>l-36e5),f=Cf(new Date(l)).getTime()+864e5,p=d.filter(e=>new Date(e.datetime).getTime()<f),m=p.length>=6?p:d.slice(0,8),h=(c.forecast??[]).slice(0,7),g=h[0],_=g?.precipitation_probability??m[0]?.precipitation_probability,v=g?.precipitation,y=e=>typeof e==`string`?yf(new Date(e),r):void 0,b=(e,t=0)=>e==null?void 0:hf(Number(e),r,t),x=[{icon:`mdi:water-percent`,label:n(`humidity`),value:b(u.humidity)&&`${b(u.humidity)} %`},{icon:`mdi:weather-windy`,label:n(`wind`),value:b(u.wind_speed)&&`${b(u.wind_speed)} ${u.wind_speed_unit??``}${u.wind_bearing===void 0?``:` ${uD(Number(u.wind_bearing),r)}`}`},{icon:`mdi:weather-rainy`,label:n(`rain`),value:[_===void 0?null:`${_} %`,v?`${b(v,1)} ${u.precipitation_unit??`mm`}`:null].filter(Boolean).join(` · `)||void 0},{icon:`mdi:sun-wireless`,label:n(`uv_index`),value:b(u.uv_index)},{icon:`mdi:weather-sunset-up`,label:n(`sunrise`),value:y(o?.attributes.next_rising)},{icon:`mdi:weather-sunset-down`,label:n(`sunset`),value:y(o?.attributes.next_setting)}].filter(e=>e.value),S=iO(),w=S&&S.strikes.length>0?S:null,T=typeof u.pressure==`number`?{value:u.pressure,unit:u.pressure_unit}:null,ee=GD();return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(oO,{children:[(0,C.jsx)(vD,{timeline:`popup`,condition:a?.state,night:i,size:W(7.5)}),(0,C.jsxs)(`div`,{children:[(0,C.jsxs)(`div`,{className:`reading`,children:[(0,C.jsx)(`span`,{className:`temperature`,children:t}),g&&(0,C.jsxs)(`div`,{className:`today`,children:[(0,C.jsxs)(`div`,{"data-tip":n(`high_today`),children:[(0,C.jsx)(Z,{className:`icon`,icon:`mdi:arrow-up-thin`}),fO(g.temperature,r)]}),(0,C.jsxs)(`div`,{"data-tip":n(`low_today`),children:[(0,C.jsx)(Z,{className:`icon`,icon:`mdi:arrow-down-thin`}),fO(g.templow,r)]})]})]}),(0,C.jsx)(`div`,{className:`condition`,children:cD(a?.state,r)}),typeof u.apparent_temperature==`number`&&(0,C.jsxs)(`div`,{className:`feels`,children:[n(`feels_like`),` `,fO(u.apparent_temperature,r)]})]}),m.length>1?(0,C.jsx)(pO,{hours:m}):(0,C.jsx)(`span`,{})]}),(x.length>0||T||ee)&&(0,C.jsxs)(Ym,{children:[T&&(0,C.jsx)(MD,{entityId:e,value:T.value,unit:T.unit}),ee&&(0,C.jsx)(WD,{entityId:ee}),S&&!w&&(0,C.jsx)(tO,{}),x.map(e=>(0,C.jsxs)(`div`,{children:[(0,C.jsx)(Z,{className:`icon`,icon:e.icon}),(0,C.jsx)(`span`,{className:`label`,children:e.label}),(0,C.jsx)(`span`,{className:`value`,children:e.value})]},e.label))]}),w&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(sO,{children:n(`thunderstorm`)}),(0,C.jsx)(nO,{lightning:w})]}),h.length>0&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(sO,{children:n(`forecast_daily`)}),(0,C.jsx)(yD,{children:(0,C.jsx)(mO,{days:h})})]}),s.unsupported&&c.unsupported&&(0,C.jsx)(uO,{children:n(`no_forecast`)})]})};function gO(e){let[t,n]=(0,v.useState)(0),[r,i]=(0,v.useState)(0),[a,o]=(0,v.useState)(!1),s=(0,v.useRef)(null),c=e=>{r||e.pointerType===`mouse`&&e.button!==0||(s.current={id:e.pointerId,x:e.clientX,y:e.clientY,moved:!1,lastX:e.clientX,lastT:e.timeStamp,velocity:0})},l=e=>{let t=s.current;if(!t||e.pointerId!==t.id)return;let r=e.clientX-t.x;if(!t.moved){if(Math.abs(r)<8||Math.abs(r)<Math.abs(e.clientY-t.y))return;t.moved=!0,o(!0),e.currentTarget.setPointerCapture(t.id)}let i=e.timeStamp-t.lastT;i>0&&(t.velocity=(e.clientX-t.lastX)/i),t.lastX=e.clientX,t.lastT=e.timeStamp,n(r)},u=t=>{let r=s.current;if(s.current=null,!r||!r.moved)return;o(!1);let a=t.currentTarget,c=e=>{e.stopPropagation(),e.preventDefault()};a.addEventListener(`click`,c,{capture:!0,once:!0}),window.setTimeout(()=>a.removeEventListener(`click`,c,{capture:!0}),0);let l=qd(t.clientX-r.x,a.offsetWidth,r.velocity);if(!l){n(0);return}i(l),n(l*a.offsetWidth*1.1),window.setTimeout(e,220)};return{style:{transform:t?`translateX(${t}px)`:void 0,opacity:r?0:1-Math.min(.6,Math.abs(t)/600),transition:a?`none`:`transform 0.22s ease, opacity 0.22s ease, background-color 0.2s ease`,touchAction:`pan-y`},handlers:{onPointerDown:c,onPointerMove:l,onPointerUp:u,onPointerCancel:u}}}var _O=U.article`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: ${W(.2)} ${W(.8)};
  padding: ${W(.8)} ${W(.8)} ${W(.8)} ${W(1)};
  cursor: grab;
  user-select: none;
  border-radius: ${W(1.2)};
  background: ${({theme:e})=>e.bubble.background};
  ${({theme:e})=>Df(e.bubble.hover)}

  h4 {
    margin: 0;
    font-size: ${W(1.14)};
    font-weight: 600;
  }

  time {
    font-size: ${W(.9)};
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
    font-size: ${W(1.08)};
    white-space: pre-line;
    overflow-wrap: anywhere;
    color: ${({theme:e})=>e.text.primary};
  }

  /* Centred on the whole card, however many lines the message takes. */
  button {
    grid-row: 1 / 4;
    grid-column: 2;
    align-self: center;
    width: ${W(3)};
    height: ${W(3)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${W(1.5)};
    color: ${({theme:e})=>e.text.secondary};
    ${({theme:e})=>Q(e.bubble.hover,e.bubble.pressed)}
  }
`,vO=U.div`
  display: flex;
  justify-content: flex-end;

  button {
    padding: ${W(.4)} ${W(1)};
    border-radius: ${W(1)};
    background: ${({theme:e})=>e.bubble.background};
    font-size: ${W(1.02)};
  }
`,yO=U.p`
  color: ${({theme:e})=>e.text.secondary};
  text-align: center;
  padding: ${W(2)} 0;
`,bO=({item:e,onDismiss:t})=>{let n=Y(),r=J(),i=gO(t);return(0,C.jsxs)(_O,{style:i.style,...i.handlers,"data-glow":!0,children:[(0,C.jsx)(`h4`,{children:e.title||n(`notifications`)}),(0,C.jsx)(`button`,{type:`button`,onClick:t,"aria-label":n(`dismiss`),"data-tip":n(`dismiss`),children:(0,C.jsx)(Z,{icon:`mdi:close`})}),(0,C.jsx)(`time`,{dateTime:e.created_at,children:Sf(new Date(e.created_at),r)}),(0,C.jsx)(`p`,{className:`message`,children:e.message.replace(/\*\*|__|`/g,``)})]})},xO=({open:e,onClose:t,notifications:n,onDismiss:r,onDismissAll:i})=>{let a=Y();return(0,C.jsxs)(pp,{open:e,onClose:t,title:a(`notifications`),icon:`mdi:bell`,width:54,children:[n.length===0&&(0,C.jsx)(yO,{children:a(`no_notifications`)}),n.length>1&&(0,C.jsx)(vO,{children:(0,C.jsx)(`button`,{type:`button`,onClick:i,children:a(`dismiss_all`)})}),n.map(e=>(0,C.jsx)(bO,{item:e,onDismiss:()=>r(e.notification_id)},e.notification_id))]})},SO={mode:`dashboard`,narrow:!1,embedded:!1},CO=new Set;function wO(e){let t={...SO,...e};(t.mode!==SO.mode||t.narrow!==SO.narrow||t.embedded!==SO.embedded)&&(SO=t,CO.forEach(e=>e()))}function TO(){return(0,v.useSyncExternalStore)(e=>(CO.add(e),()=>CO.delete(e)),()=>SO)}var EO=U.section`
  display: flex;
  flex-direction: column;
  gap: ${W(.6)};

  h3 {
    margin: ${W(.4)} 0 0;
    font-size: ${W(1.14)};
    font-weight: 600;
  }
`,DO=$u`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.4; transform: scale(0.7); }
`,OO=U.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${W(.6)};
`,kO=U.p`
  font-size: ${W(.96)};
  color: ${({theme:e})=>e.text.secondary};
`,AO=U.span`
  display: inline-flex;
  align-items: center;
  gap: ${W(.4)};
  padding: ${W(.2)} ${W(.7)};
  border-radius: ${W(1)};
  background: color-mix(in srgb, ${({theme:e})=>e.colors.accent} 20%, transparent);
  color: ${({theme:e})=>e.colors.accent};
  font-size: ${W(.85)};
  font-weight: 600;

  &::before {
    content: '';
    width: ${W(.5)};
    height: ${W(.5)};
    border-radius: 50%;
    background: currentColor;
    animation: ${DO} 1.6s ease-in-out infinite;
  }
`,jO=U(kO)`
  display: flex;
  justify-content: space-between;
  gap: ${W(1)};
  margin-top: ${W(.8)};
`,MO=U.select`
  width: 100%;
  padding: ${W(.6)};
  border-radius: ${W(1)};
  border: ${({theme:e})=>e.card.border};
  background: ${({theme:e})=>e.bubble.background};
`;function NO(){window.history.pushState(null,``,`/better-wall-dashboard-editor`),window.dispatchEvent(new CustomEvent(`location-changed`,{detail:{replace:!1}}))}var PO=[`temperature`,`humidity`,`warm`,`accent`],FO=({stat:e,color:t})=>{let n=q(e.entity),r=id(e.entity),i=J(),[a,o]=(0,v.useState)(!1),s=e.name||n?.attributes.friendly_name||e.entity,c=e.icon||n?.attributes.icon||`mdi:chart-line`,l=gf(n?.state,n?.attributes.unit_of_measurement,i,r);return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(mT,{entityId:e.entity,name:s,state:l,icon:c,color:t,hours:24,onClick:()=>o(!0)}),(0,C.jsx)(om,{open:a,onClose:()=>o(!1),entityId:e.entity,name:s,icon:c,color:t})]})},IO=U.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(${W(15)}, 1fr));
  gap: ${W(.6)};
`,LO=({button:e})=>{let t=Y(),n=B(),r=q(e.entity),i=X(),{armed:a,press:o}=Gy(()=>{let[t,n]=kg(e.entity);i(t,n,void 0,{entity_id:e.entity})},e.confirm),s=!!r&&[`on`,`off`].includes(r.state),c=r?.state===`on`,l=e.name||r?.attributes.friendly_name||e.entity,u=s&&(c?e.on_name:e.off_name)||l;return(0,C.jsx)(bp,{name:u,state:a?t(`system_button_confirm`):r?Tf(r.state)?t(Tf(r.state)):s?t(c?`on`:`off`):void 0:t(`not_found`),icon:e.icon||r?.attributes.icon||sd(e.entity),iconColor:a?n.colors.warm:c?n.colors.accent:void 0,active:!s||c,lit:a||c,onClick:()=>{r&&o()}})},RO=({embedded:e})=>{let t=Y(),[n,r]=(0,v.useState)(yd),[i,a]=(0,v.useState)(()=>!!document.fullscreenElement);return(0,v.useEffect)(()=>{let e=()=>a(!!document.fullscreenElement);return document.addEventListener(`fullscreenchange`,e),()=>document.removeEventListener(`fullscreenchange`,e)},[]),(0,C.jsxs)(C.Fragment,{children:[e&&(0,C.jsx)(bp,{name:t(`kiosk_preview`),state:t(n?`kiosk_preview_hint_hidden`:`kiosk_preview_hint_shown`),icon:n?`mdi:dock-left`:`mdi:page-layout-sidebar-left`,onClick:()=>r(bd())}),document.fullscreenEnabled&&(0,C.jsx)(bp,{name:t(`fullscreen`),state:t(i?`fullscreen_on`:`fullscreen_off`),icon:i?`mdi:fullscreen-exit`:`mdi:fullscreen`,onClick:()=>void(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())})]})},zO=({config:e})=>{let t=Y(),n=B(),{view:r,preview:i,previewing:a}=Ud(),{embedded:o}=TO(),[s,c]=(0,v.useState)(!1),l=Pd(),{version:u,outdated:d}=tD(),f=e.system.filter(e=>e.entity),p=(e.system_buttons??[]).filter(e=>e.entity);return(0,C.jsxs)(C.Fragment,{children:[f.length>0&&(0,C.jsxs)(EO,{children:[(0,C.jsx)(`h3`,{children:t(`system`)}),(0,C.jsx)(OO,{children:f.map((e,t)=>(0,C.jsx)(FO,{stat:e,color:n.colors[PO[t%PO.length]]},e.id))})]}),p.length>0&&(0,C.jsxs)(EO,{children:[(0,C.jsx)(`h3`,{children:t(`system_buttons`)}),(0,C.jsx)(IO,{children:p.map(e=>(0,C.jsx)(LO,{button:e},e.id))})]}),(0,C.jsxs)(EO,{children:[(0,C.jsx)(`h3`,{children:t(`settings`)}),(0,C.jsx)(bp,{name:t(`reload`),state:t(s?`not_found`:d?`update_available_tap`:`reload_hint`),icon:`mdi:refresh`,trailing:d?(0,C.jsx)(AO,{children:t(`update`)}):void 0,onClick:async()=>{let e=Nd(),t=null;if(e&&l){let n=new URL(e);u&&n.searchParams.set(`v`,u.app),t=n.toString()}let n=await Id(t);c(n===`missing`)}}),r?.is_admin&&(0,C.jsxs)(C.Fragment,{children:[o&&(0,C.jsx)(bp,{name:t(`edit_dashboard`),state:t(`edit_elsewhere`),icon:`mdi:view-dashboard-edit`,onClick:NO}),(0,C.jsx)(RO,{embedded:o}),r.dashboards.length>1&&(0,C.jsxs)(`label`,{children:[(0,C.jsx)(kO,{children:t(`dashboard`)}),(0,C.jsxs)(MO,{value:a??``,onChange:e=>i(e.target.value||null),children:[(0,C.jsx)(`option`,{value:``,children:`—`}),r.dashboards.map(e=>(0,C.jsx)(`option`,{value:e.id,children:e.name},e.id))]})]})]}),u&&(0,C.jsxs)(jO,{children:[(0,C.jsx)(`span`,{children:`Better Wall Dashboard`}),(0,C.jsxs)(`span`,{children:[t(`version`),` `,u.version,l?` · ${l}`:``]})]})]})]})},BO=({open:e,onClose:t,config:n})=>{let r=Y();return(0,C.jsx)(pp,{open:e,onClose:t,title:r(`settings`),icon:`mdi:cog`,width:56,children:(0,C.jsx)(zO,{config:n})})};function VO(e,t){return!t.length||t.some(t=>e.startsWith(t))}function HO(e){return e.prefixes?e.prefixes:e.prefix?[e.prefix]:[]}function UO(e){return[...new Set(e.flatMap(e=>HO(e.sidebar.notifications)))]}function WO(e,t){let[n,r]=(0,v.useState)({}),i=X();ud(e?`notifications`:null,()=>({type:`persistent_notification/subscribe`}),e=>{r(t=>{if(e.type===`current`)return{...e.notifications};let n={...t};for(let[t,r]of Object.entries(e.notifications))e.type===`removed`?delete n[t]:n[t]=r;return n})});let a=(0,v.useMemo)(()=>Object.values(n).filter(e=>VO(e.notification_id,t)).sort((e,t)=>t.created_at.localeCompare(e.created_at)),[n,t]),o=(0,v.useCallback)(e=>i(`persistent_notification`,`dismiss`,{notification_id:e}),[i]),s=(0,v.useCallback)(()=>Promise.all(a.map(e=>o(e.notification_id))),[a,o]);return{notifications:e?a:[],dismiss:o,dismissAll:s}}var GO=U.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: ${W(.5)};
  padding-top: ${W(.4)};
  margin: 0 ${W(-.4)} ${W(-.3)};
`,KO=U.button`
  flex: 1 1 auto;
  display: grid;
  /* The text gives way to the high and low, cut short, rather than pushing
     them out over the buttons beside it. */
  grid-template-columns: auto minmax(0, max-content) auto;
  justify-content: start;
  grid-template-rows: auto auto;
  column-gap: ${W(1)};
  align-items: center;
  min-width: 0;
  text-align: left;
  padding: ${W(.4)} ${W(.7)} ${W(.4)} ${W(.4)};
  border-radius: ${W(1)};
  ${({theme:e})=>Q(e.bubble.background,e.bubble.hover)}

  > :first-child {
    grid-row: 1 / 3;
  }

  .temperature {
    font-size: ${W(1.7)};
    font-weight: 700;
    align-self: end;
    white-space: nowrap;
  }

  .condition {
    font-size: ${W(1)};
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
    gap: ${W(.15)};
    font-size: ${W(1.05)};
    white-space: nowrap;
  }

  .range span {
    display: flex;
    align-items: center;
    gap: ${W(.1)};
  }

  .range .icon {
    font-size: ${W(1.3)};
    color: ${({theme:e})=>e.text.secondary};
  }
`,qO=U.div`
  display: flex;
  gap: ${W(.2)};
  flex-shrink: 0;
`,JO=({config:e})=>{let t=q(e.entity||void 0),n=q(e.temperature||void 0),r=id(e.temperature||void 0),i=ad(),a=J(),o=Y(),[s,c]=(0,v.useState)(!1),l=(0,v.useCallback)(()=>c(!1),[]),u=aO(e.entity||void 0,`daily`).forecast?.[0];if(!e.entity&&!e.temperature)return(0,C.jsx)(`span`,{});let d=e=>e===void 0?`–`:`${hf(e,a,0)}°`,f=n?gf(n.state,n.attributes.unit_of_measurement,a,r):t?gf(String(t.attributes.temperature),t.attributes.temperature_unit,a):`–`;return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(KO,{type:`button`,onClick:()=>c(!0),disabled:!e.entity,"aria-label":o(`weather`),children:[(0,C.jsx)(vD,{condition:t?.state,night:i,size:W(4.4)}),(0,C.jsx)(`span`,{className:`temperature`,children:f}),(0,C.jsx)(`span`,{className:`condition`,children:cD(t?.state,a)}),u&&(0,C.jsxs)(`span`,{className:`range`,children:[(0,C.jsxs)(`span`,{"data-tip":o(`high_today`),children:[(0,C.jsx)(Z,{className:`icon`,icon:`mdi:arrow-up-thin`}),d(u.temperature)]}),(0,C.jsxs)(`span`,{"data-tip":o(`low_today`),children:[(0,C.jsx)(Z,{className:`icon`,icon:`mdi:arrow-down-thin`}),d(u.templow)]})]})]}),e.entity&&(0,C.jsx)(dO,{open:s,onClose:l,entityId:e.entity,temperature:f})]})},YO=(0,v.memo)(({config:e})=>{let t=Y(),n=(0,v.useMemo)(()=>HO(e.notifications),[e.notifications]),{notifications:r,dismiss:i,dismissAll:a}=WO(e.notifications.enabled,n),[o,s]=(0,v.useState)(null),{outdated:c}=tD(),l=(0,v.useCallback)(()=>s(null),[]);return(0,C.jsxs)(GO,{children:[(0,C.jsx)(JO,{config:e.weather}),(0,C.jsxs)(qO,{children:[e.notifications.enabled&&(0,C.jsx)(Uw,{icon:`mdi:bell`,label:t(`notifications`),badge:r.length,onClick:()=>s(`notifications`)}),e.settings?.enabled!==!1&&(0,C.jsx)(Uw,{icon:`mdi:cog`,label:t(c?`update_available_badge`:`settings`),dot:c,onClick:()=>s(`settings`)})]}),(0,C.jsx)(xO,{open:o===`notifications`,onClose:l,notifications:r,onDismiss:i,onDismissAll:a}),(0,C.jsx)(BO,{open:o===`settings`,onClose:l,config:e})]})}),XO=()=>{let{sidebar:e}=Wd();return(0,C.jsxs)(Cw,{as:`aside`,"data-bounce":!0,children:[(0,C.jsx)(Ew,{$area:`header`,"data-area":`header`,children:(0,C.jsx)(dT,{config:e})}),(0,C.jsxs)(ww,{children:[(0,C.jsxs)(Tw,{$side:`left`,children:[(0,C.jsx)(Ew,{$area:`climate`,"data-area":`climate`,children:(0,C.jsx)(_T,{config:e.climate})}),(0,C.jsx)(Ew,{$area:`persons`,"data-area":`persons`,children:(0,C.jsx)(bT,{entities:e.persons})}),(0,C.jsx)(Ew,{$area:`openings`,"data-area":`openings`,children:(0,C.jsx)(kT,{entities:e.openings,view:e.openings_view})}),(0,C.jsx)(Ew,{$area:`batteries`,"data-area":`batteries`,children:(0,C.jsx)(VT,{config:e.batteries})}),(0,C.jsx)(Ew,{$area:`travel`,"data-area":`travel`,children:(0,C.jsx)(_E,{config:e.travel})})]}),(0,C.jsxs)(Tw,{$side:`right`,children:[(0,C.jsx)(Ew,{$area:`quick`,"data-area":`quick`,children:(0,C.jsx)(TE,{actions:e.quick_actions})}),(0,C.jsx)(Ew,{$area:`calendar`,"data-area":`calendar`,children:(0,C.jsx)($E,{config:e.calendar})})]})]}),(0,C.jsx)(Ew,{$area:`footer`,"data-area":`footer`,children:(0,C.jsx)(YO,{config:e})})]})},ZO=$u`
  0%, 100% { opacity: 0.35; }
  50% { opacity: 1; }
`,QO=U.div`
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
    animation: ${ZO} 1.6s ease-in-out infinite;
  }
`,$O=({message:e,children:t})=>(0,C.jsxs)(QO,{children:[(0,C.jsx)(`svg`,{className:`mark`,viewBox:`0 0 24 24`,fill:`currentColor`,"aria-hidden":`true`,children:(0,C.jsx)(`path`,{d:`M3.5 4h17A2.5 2.5 0 0 1 23 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-17A2.5 2.5 0 0 1 1 17.5v-11A2.5 2.5 0 0 1 3.5 4z M2.8 5.8v12.4h18.4V5.8z M4.6 7.6h3.8v8.8H4.6z M10 7.6h4.3v3.9H10z M15.3 7.6h4.3v3.9h-4.3z M10 12.5h4.3v3.9H10z M15.3 12.5h4.3v3.9h-4.3z`})}),e&&(0,C.jsx)(`p`,{children:e}),t]}),ek=U.div`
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
`,tk=U.div`
  position: absolute;
  inset: 0;
  z-index: -1;
  background-color: ${({$color:e})=>e??`#131313`};
  overflow: hidden;

  ${({$image:e,$dim:t=0,$blur:n=0})=>e&&H`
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
`,nk=U.div`
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: clamp(${W(24)}, 24%, ${W(36)}) minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr);
  gap: ${W(1.1)};
  /* The notch and rounded corners of a tablet held in portrait. */
  padding: max(${W(1.1)}, env(safe-area-inset-top)) max(${W(1.1)}, env(safe-area-inset-right)) max(${W(1.1)}, env(safe-area-inset-bottom))
    max(${W(1.1)}, env(safe-area-inset-left));

  [data-orientation='portrait'] > & {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr);
  }
`;function rk(e,t){let n=t>e,r=8+.007*(n?e:t),i=n?e/58:e/94;return Math.max(11,Math.min(22,r,i))}function ik(e){(0,v.useLayoutEffect)(()=>{let t=e.current;if(!t)return;let n=()=>{let e=t.offsetWidth,n=t.offsetHeight;e&&n&&(t.style.setProperty(`--u`,`${rk(e,n).toFixed(2)}px`),t.dataset.orientation=n>e?`portrait`:`landscape`)};n();let r=new ResizeObserver(n);return r.observe(t),()=>r.disconnect()},[e])}function ak(e){if(e.pointerType!==`mouse`)return;let t=e.target.closest?.(`button, [role="button"], [data-glow]`);if(!t)return;let n=t.getBoundingClientRect();t.style.setProperty(`--glow-x`,`${e.clientX-n.left}px`),t.style.setProperty(`--glow-y`,`${e.clientY-n.top}px`)}function ok(e){for(let t of e.nativeEvent.composedPath()){if(t===e.currentTarget)return null;if(t instanceof HTMLElement&&getComputedStyle(t).getPropertyValue(`--glow`).trim()===`1`)return t.disabled?null:t}return null}function sk(e){if(e.button!==0)return;let t=e.pointerType!==`mouse`,n=ok(e);if(!n)return;let r=n.getBoundingClientRect(),i=e.clientX-r.left,a=e.clientY-r.top,o=Math.hypot(Math.max(i,r.width-i),Math.max(a,r.height-a));getComputedStyle(n).position===`static`&&(n.style.position=`relative`);let s=document.createElement(`span`);s.setAttribute(`aria-hidden`,`true`),s.style.cssText=`position:absolute;inset:0;border-radius:inherit;overflow:hidden;pointer-events:none;`;let c=document.createElement(`span`);c.style.cssText=[`position:absolute`,`left:${i-o}px`,`top:${a-o}px`,`width:${o*2}px`,`height:${o*2}px`,`border-radius:50%`,`background:radial-gradient(circle closest-side, rgba(255,255,255,${t?.24:.14}) 75%, rgba(255,255,255,0) 100%)`].join(`;`),s.append(c),n.append(s),c.animate([{transform:`scale(${t?.15:0})`,opacity:1},{transform:`scale(1)`,opacity:.8,offset:.7},{transform:`scale(1)`,opacity:0}],{duration:800,easing:`cubic-bezier(0.2, 0, 0.2, 1)`}).finished.catch(()=>void 0).finally(()=>s.remove())}function ck(){lk({name:`--own-sheen`,syntax:`*`,inherits:!1}),lk({name:`--glow`,syntax:`*`,inherits:!1}),lk({name:`--dot-hole`,syntax:`<percentage>`,inherits:!1,initialValue:`70%`})}function lk(e){try{CSS.registerProperty(e)}catch{}}var uk=[{transform:`scale(1)`,offset:0,easing:`cubic-bezier(0.33, 0, 0.2, 1)`},{transform:`scale(0.95)`,offset:.3,easing:`cubic-bezier(0.3, 1.35, 0.5, 1)`},{transform:`scale(1)`,offset:1}];function dk(e){let t=e.target,n=t.closest(`button, [data-press]`);if(!n||t.closest(`[role="slider"]`))return;let r=t.closest(`[data-tile]`),i=r??t.closest(`[data-bounce]`);if(!i)return;let a=t.closest(`dialog`);if(a&&i.contains(a))return;let o=!r||n.hasAttribute(`data-press`)||n.parentElement===r,s=r?[...r.children].find(e=>e.contains(n))??n:n;(o?s:n).animate(uk,{duration:560})}var fk=`M4,1C2.89,1 2,1.89 2,3V7C2,8.11 2.89,9 4,9H1V11H13V9H10C11.11,9 12,8.11 12,7V3C12,1.89 11.11,1 10,1H4M4,3H10V7H4V3M14,13C12.89,13 12,13.89 12,15V19C12,20.11 12.89,21 14,21H11V23H23V21H20C21.11,21 22,20.11 22,19V15C22,13.89 21.11,13 20,13H14M3.88,13.46L2.46,14.88L4.59,17L2.46,19.12L3.88,20.54L6,18.41L8.12,20.54L9.54,19.12L7.41,17L9.54,14.88L8.12,13.46L6,15.59L3.88,13.46M14,15H20V19H14V15Z`,pk=$u`
  0%, 100% { opacity: 0.45; transform: scale(0.94); }
  50% { opacity: 1; transform: scale(1); }
`,mk=U.dialog`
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
    padding: ${W(1.6)};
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
    gap: ${W(.8)};
    max-width: ${W(34)};
    padding: ${W(2.4)} ${W(2.6)};
    border-radius: ${W(1.8)};
    text-align: center;
    ${Of(`rgba(24, 24, 28, 0.62)`)}
  }

  .mark {
    display: flex;
    align-items: center;
    justify-content: center;
    width: ${W(4.6)};
    height: ${W(4.6)};
    margin-bottom: ${W(.4)};
    border-radius: 50%;
    font-size: ${W(2.3)};
    background: color-mix(in srgb, ${({theme:e})=>e.colors.warm} 16%, transparent);
    color: ${({theme:e})=>e.colors.warm};
    animation: ${pk} 2s ease-in-out infinite;
  }

  h2 {
    margin: 0;
    font-size: ${W(1.5)};
    font-weight: 600;
  }

  p {
    margin: 0;
    font-size: ${W(1)};
    line-height: 1.45;
    color: ${({theme:e})=>e.text.secondary};
  }

  .since {
    font-size: ${W(.9)};
    font-variant-numeric: tabular-nums;
    color: ${({theme:e})=>e.text.muted};
  }
`;function hk(e){let t=Math.max(0,Math.floor(e/1e3)),n=e=>String(e).padStart(2,`0`),r=Math.floor(t/3600),i=Math.floor(t%3600/60);return r?`${r}:${n(i)}:${n(t%60)}`:`${i}:${n(t%60)}`}var gk=(0,v.memo)(({since:e})=>{let t=Y(),n=(0,v.useRef)(null),r=$p(1e3);return(0,v.useEffect)(()=>{let e=n.current;if(!e)return;let t=()=>{e.isConnected&&!e.open&&e.showModal()};t();let r=window.setInterval(t,500);return()=>{window.clearInterval(r),e.open&&e.close()}},[]),(0,C.jsx)(mk,{ref:n,role:`alert`,"aria-live":`assertive`,onCancel:e=>e.preventDefault(),children:(0,C.jsxs)(`div`,{className:`card`,children:[(0,C.jsx)(`span`,{className:`mark`,children:(0,C.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`1em`,height:`1em`,fill:`currentColor`,"aria-hidden":`true`,children:(0,C.jsx)(`path`,{d:fk})})}),(0,C.jsx)(`h2`,{children:t(`connection_lost`)}),(0,C.jsx)(`p`,{children:t(`connection_lost_hint`)}),(0,C.jsx)(`span`,{className:`since`,children:t(`connection_lost_since`,{time:hk(r-e)})})]})})}),_k=2e3;function vk(){let e=rd(),[t,n]=(0,v.useState)(null);return(0,v.useEffect)(()=>{if(!e)return;let t=0,r=null,i=()=>{if(r!==null)return;r=Date.now();let e=r;t=window.setTimeout(()=>n(e),_k)},a=()=>{r=null,window.clearTimeout(t),n(null)};return e.addEventListener(`disconnected`,i),e.addEventListener(`reconnect-error`,i),e.addEventListener(`ready`,a),e.connected||i(),()=>{window.clearTimeout(t),e.removeEventListener(`disconnected`,i),e.removeEventListener(`reconnect-error`,i),e.removeEventListener(`ready`,a)}},[e]),t}var yk=U.div`
  position: absolute;
  inset: 0;
  z-index: 30;
  pointer-events: none;

  > * {
    pointer-events: auto;
  }
`,bk=()=>{let{view:e,error:t}=Ud(),n=Y();return t?(0,C.jsx)($O,{message:t===`not_loaded`||t===`unknown_command`?n(`not_loaded`):t}):e?(0,C.jsx)(xk,{}):(0,C.jsx)($O,{message:n(`loading`)})},xk=()=>{let e=(0,v.useRef)(null),{view:t}=Ud();ik(e);let n=t.dashboard.background,r=xy(n.image),i=n.mode===`color`,a=vk(),o=t.dashboard.popup_close_minutes??2,s=(0,v.useContext)(qf),[c,l]=(0,v.useState)(null);return(0,C.jsx)(Kf.Provider,{value:o*6e4,children:(0,C.jsx)(Jf.Provider,{value:c,children:(0,C.jsxs)(ek,{ref:e,onPointerMove:ak,onPointerDown:sk,onClick:dk,children:[i?(0,C.jsx)(tk,{$color:n.color}):(0,C.jsx)(tk,{$image:r,$dim:n.dim,$blur:n.blur}),(0,C.jsxs)(nk,{children:[(0,C.jsx)(XO,{}),(0,C.jsx)(Sw,{})]}),a!==null&&(0,C.jsx)(gk,{since:a}),s&&(0,C.jsx)(yk,{ref:l})]})})})};function Sk(e,t=3){return(0,v.lazy)(async()=>{for(let n=1;;n+=1)try{return await e()}catch(e){if(n>=t)throw e;await new Promise(e=>setTimeout(e,1e3*n))}})}var Ck=350,wk=8,Tk=U.div`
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
`;function Ek(e){for(let t of e.composedPath())if(t instanceof Element&&t.hasAttribute(`data-tip`))return t;return null}var Dk=()=>{let e=(0,v.useRef)(null);return(0,v.useEffect)(()=>{let t=e.current;if(!t?.showPopover)return;let n=null,r=0,i=()=>{window.clearTimeout(r),n=null,t.matches(`:popover-open`)&&t.hidePopover()},a=e=>{let n=e.getAttribute(`data-tip`);if(!n||!e.isConnected||!t.isConnected)return;t.textContent=n,t.matches(`:popover-open`)&&t.hidePopover(),t.showPopover();let r=e.getBoundingClientRect(),i=t.offsetWidth,a=t.offsetHeight,o=Math.min(window.innerWidth-i-wk,Math.max(wk,r.left+r.width/2-i/2)),s=r.top-a-wk>=wk?r.top-a-wk:r.bottom+wk;t.style.left=`${o}px`,t.style.top=`${s}px`},o=null,s=e=>{if(e.pointerType!==`mouse`)return;let t=e.composedPath()[0]??null;if(t===o)return;o=t;let s=Ek(e);s!==n&&(i(),s&&(n=s,r=window.setTimeout(()=>a(s),Ck)))},c=e=>{e.relatedTarget||i()},l=()=>i();return window.addEventListener(`pointermove`,s,!0),window.addEventListener(`pointerout`,c,!0),window.addEventListener(`pointerdown`,i,!0),window.addEventListener(`wheel`,l,{capture:!0,passive:!0}),window.addEventListener(`keydown`,i,!0),()=>{i(),window.removeEventListener(`pointermove`,s,!0),window.removeEventListener(`pointerout`,c,!0),window.removeEventListener(`pointerdown`,i,!0),window.removeEventListener(`wheel`,l,{capture:!0}),window.removeEventListener(`keydown`,i,!0)}},[]),(0,C.jsx)(Tk,{ref:e,popover:`manual`,role:`tooltip`})},Ok=({base:e})=>{let t=rd();return(0,v.useEffect)(()=>{t&&of(()=>t.sendMessagePromise({type:`lovelace/resources`}),e)},[t,e]),null},kk=15e3,Ak=class extends v.Component{state={failed:!1};timer=0;static getDerivedStateFromError(){return{failed:!0}}componentDidCatch(e,t){console.error(`Better Wall Dashboard failed to draw`,e,t.componentStack),this.props.autoReload&&(this.timer=window.setTimeout(()=>window.location.reload(),kk))}componentWillUnmount(){window.clearTimeout(this.timer)}render(){if(!this.state.failed)return this.props.children;let e=navigator.language;return(0,C.jsx)($O,{message:K(e,this.props.autoReload?`app_error_reloading`:`app_error`),children:(0,C.jsx)(`button`,{type:`button`,className:`action`,onClick:()=>window.location.reload(),children:K(e,`reload`)})})}},jk=Sk(()=>k(()=>import(`./EditorPage-q-KSToSa.js`),[],import.meta.url)),Mk=()=>{let{mode:e}=TO();return e===`editor`?(0,C.jsx)(Ak,{autoReload:!1,children:(0,C.jsx)(v.Suspense,{fallback:(0,C.jsx)($O,{}),children:(0,C.jsx)(jk,{})})},`editor`):(0,C.jsx)(Ak,{autoReload:!0,children:(0,C.jsx)(Vd,{children:(0,C.jsx)(bk,{})})},`dashboard`)},Nk=({hassUrl:e,hassToken:t,embedded:n,styleTarget:r})=>{let i=(0,v.useMemo)(()=>ct({key:`bwd`,container:r,speedy:!1}),[r]);return(0,C.jsx)(Ru,{target:r,disableCSSOMInjection:!0,children:(0,C.jsx)(pi,{value:i,children:(0,C.jsxs)(Bu,{theme:ed,children:[(0,C.jsx)(td,{}),(0,C.jsx)(Dk,{}),(0,C.jsxs)(Ks,{hassUrl:e,hassToken:t,loading:(0,C.jsx)($O,{}),wrapperProps:{className:`bwd-connect`},options:{handleResumeOptions:{suspendWhenHidden:!n}},children:[(0,C.jsx)(Ok,{base:n?window.location.origin:e}),(0,C.jsx)(Mk,{})]})]})})})},Pk=null,Fk=`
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
`;function Ik(e,t,n=`dashboard`){let r=e.shadowRoot??e.attachShadow({mode:`open`});if(!r.querySelector(`style[data-host]`)){let e=document.createElement(`style`);e.dataset.host=``,e.textContent=Fk,r.append(e)}if(!Pk){Pk=document.createElement(`div`),Pk.className=`bwd-host`;let e=document.createElement(`div`),n=document.createElement(`div`);n.className=`bwd-root`,Pk.append(e,n),(0,y.createRoot)(n).render((0,C.jsx)(Nk,{...t,styleTarget:e}))}r.append(Pk),Lk(Pk),wO({mode:n,embedded:t.embedded}),_d(n===`dashboard`),Ed(n===`dashboard`)}function Lk(e){for(let t of e.querySelectorAll(`dialog[open]`))t.matches(`:modal`)||t.hasAttribute(`data-inline`)||(t.removeAttribute(`open`),t.showModal())}function Rk(e){Pk&&e.shadowRoot?.contains(Pk)&&(_d(!1),Ed(!1))}var zk=null,Bk=new Set;function Vk(e){zk=e,Bk.forEach(t=>t(e))}function Hk(){return zk}function Uk(e){return Bk.add(e),()=>Bk.delete(e)}function Wk(e,t){class n extends HTMLElement{route;panel;_narrow=!1;_hass=null;get hass(){return this._hass}set hass(e){this._hass=e,this.isConnected&&Vk(e)}get narrow(){return this._narrow}set narrow(e){this._narrow=!!e,this.isConnected&&wO({narrow:this._narrow})}connectedCallback(){for(let e of[`narrow`,`hass`]){if(!Object.prototype.hasOwnProperty.call(this,e))continue;let t=this[e];delete this[e],this[e]=t}Ik(this,{hassUrl:window.location.origin,embedded:!0},t),wO({narrow:this._narrow}),Vk(this._hass)}disconnectedCallback(){Rk(this)}}customElements.get(e)||customElements.define(e,n)}Md(globalThis.__betterWallDashboardEntry??import.meta.url),ck(),Wk(`better-wall-dashboard-panel`,`dashboard`),Wk(`better-wall-dashboard-editor`,`editor`);export{jm as A,cd as B,Mg as C,_g as D,dg as E,Hd as F,H as G,rd as H,Pd as I,S as J,U as K,Id as L,um as M,qf as N,ug as O,Z as P,Nd as R,Q_ as S,lg as T,q as U,sd as V,Y as W,c as X,f as Y,N_ as _,UO as a,A_ as b,AT as c,GC as d,RS as f,$v as g,tb as h,HO as i,Nm as j,mg as k,MT as l,eb as m,Uk as n,TO as o,Ky as p,L as q,xk as r,EE as s,Hk as t,VC as u,X_ as v,Wg as w,ov as x,Z_ as y,vd as z};