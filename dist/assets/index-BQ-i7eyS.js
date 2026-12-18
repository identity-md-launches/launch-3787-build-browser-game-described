(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var pg={exports:{}},qu={},mg={exports:{}},at={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Uo=Symbol.for("react.element"),Ax=Symbol.for("react.portal"),Rx=Symbol.for("react.fragment"),bx=Symbol.for("react.strict_mode"),Cx=Symbol.for("react.profiler"),Px=Symbol.for("react.provider"),Lx=Symbol.for("react.context"),Ix=Symbol.for("react.forward_ref"),Dx=Symbol.for("react.suspense"),Nx=Symbol.for("react.memo"),Ux=Symbol.for("react.lazy"),kp=Symbol.iterator;function Fx(t){return t===null||typeof t!="object"?null:(t=kp&&t[kp]||t["@@iterator"],typeof t=="function"?t:null)}var gg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},vg=Object.assign,_g={};function _a(t,e,n){this.props=t,this.context=e,this.refs=_g,this.updater=n||gg}_a.prototype.isReactComponent={};_a.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};_a.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function xg(){}xg.prototype=_a.prototype;function gh(t,e,n){this.props=t,this.context=e,this.refs=_g,this.updater=n||gg}var vh=gh.prototype=new xg;vh.constructor=gh;vg(vh,_a.prototype);vh.isPureReactComponent=!0;var zp=Array.isArray,Sg=Object.prototype.hasOwnProperty,_h={current:null},yg={key:!0,ref:!0,__self:!0,__source:!0};function Mg(t,e,n){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)Sg.call(e,i)&&!yg.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var l=Array(o),u=0;u<o;u++)l[u]=arguments[u+2];r.children=l}if(t&&t.defaultProps)for(i in o=t.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:Uo,type:t,key:s,ref:a,props:r,_owner:_h.current}}function Ox(t,e){return{$$typeof:Uo,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function xh(t){return typeof t=="object"&&t!==null&&t.$$typeof===Uo}function kx(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Bp=/\/+/g;function gc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?kx(""+t.key):e.toString(36)}function Hl(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case Uo:case Ax:a=!0}}if(a)return a=t,r=r(a),t=i===""?"."+gc(a,0):i,zp(r)?(n="",t!=null&&(n=t.replace(Bp,"$&/")+"/"),Hl(r,e,n,"",function(u){return u})):r!=null&&(xh(r)&&(r=Ox(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(Bp,"$&/")+"/")+t)),e.push(r)),1;if(a=0,i=i===""?".":i+":",zp(t))for(var o=0;o<t.length;o++){s=t[o];var l=i+gc(s,o);a+=Hl(s,e,n,l,r)}else if(l=Fx(t),typeof l=="function")for(t=l.call(t),o=0;!(s=t.next()).done;)s=s.value,l=i+gc(s,o++),a+=Hl(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function Wo(t,e,n){if(t==null)return t;var i=[],r=0;return Hl(t,i,"","",function(s){return e.call(n,s,r++)}),i}function zx(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var kn={current:null},Gl={transition:null},Bx={ReactCurrentDispatcher:kn,ReactCurrentBatchConfig:Gl,ReactCurrentOwner:_h};function Eg(){throw Error("act(...) is not supported in production builds of React.")}at.Children={map:Wo,forEach:function(t,e,n){Wo(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Wo(t,function(){e++}),e},toArray:function(t){return Wo(t,function(e){return e})||[]},only:function(t){if(!xh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};at.Component=_a;at.Fragment=Rx;at.Profiler=Cx;at.PureComponent=gh;at.StrictMode=bx;at.Suspense=Dx;at.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Bx;at.act=Eg;at.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=vg({},t.props),r=t.key,s=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=_h.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var o=t.type.defaultProps;for(l in e)Sg.call(e,l)&&!yg.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){o=Array(l);for(var u=0;u<l;u++)o[u]=arguments[u+2];i.children=o}return{$$typeof:Uo,type:t.type,key:r,ref:s,props:i,_owner:a}};at.createContext=function(t){return t={$$typeof:Lx,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:Px,_context:t},t.Consumer=t};at.createElement=Mg;at.createFactory=function(t){var e=Mg.bind(null,t);return e.type=t,e};at.createRef=function(){return{current:null}};at.forwardRef=function(t){return{$$typeof:Ix,render:t}};at.isValidElement=xh;at.lazy=function(t){return{$$typeof:Ux,_payload:{_status:-1,_result:t},_init:zx}};at.memo=function(t,e){return{$$typeof:Nx,type:t,compare:e===void 0?null:e}};at.startTransition=function(t){var e=Gl.transition;Gl.transition={};try{t()}finally{Gl.transition=e}};at.unstable_act=Eg;at.useCallback=function(t,e){return kn.current.useCallback(t,e)};at.useContext=function(t){return kn.current.useContext(t)};at.useDebugValue=function(){};at.useDeferredValue=function(t){return kn.current.useDeferredValue(t)};at.useEffect=function(t,e){return kn.current.useEffect(t,e)};at.useId=function(){return kn.current.useId()};at.useImperativeHandle=function(t,e,n){return kn.current.useImperativeHandle(t,e,n)};at.useInsertionEffect=function(t,e){return kn.current.useInsertionEffect(t,e)};at.useLayoutEffect=function(t,e){return kn.current.useLayoutEffect(t,e)};at.useMemo=function(t,e){return kn.current.useMemo(t,e)};at.useReducer=function(t,e,n){return kn.current.useReducer(t,e,n)};at.useRef=function(t){return kn.current.useRef(t)};at.useState=function(t){return kn.current.useState(t)};at.useSyncExternalStore=function(t,e,n){return kn.current.useSyncExternalStore(t,e,n)};at.useTransition=function(){return kn.current.useTransition()};at.version="18.3.1";mg.exports=at;var Ja=mg.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hx=Ja,Gx=Symbol.for("react.element"),Vx=Symbol.for("react.fragment"),Wx=Object.prototype.hasOwnProperty,Xx=Hx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,qx={key:!0,ref:!0,__self:!0,__source:!0};function wg(t,e,n){var i,r={},s=null,a=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)Wx.call(e,i)&&!qx.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Gx,type:t,key:s,ref:a,props:r,_owner:Xx.current}}qu.Fragment=Vx;qu.jsx=wg;qu.jsxs=wg;pg.exports=qu;var Tg=pg.exports;const Yx="arcade-sdk",$x="arcade-host",Ag=2,wf=/^[a-z][a-z0-9-]{1,23}$/,Rg=4096;let Vl={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Hp=!1,Tf=new Set,Af="",Rf=null,ja=!1,bf=null,Va=!1,Wl="",Wa=null;function Jr(t){window.parent!==window&&window.parent.postMessage({ns:Yx,v:Ag,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==$x||e.v!==Ag||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Tf=new Set(e.owned.filter(n=>typeof n=="string"&&wf.test(n))),typeof e.saved=="string"&&e.saved.length<=Rg&&(Af=e.saved),Va=e.store===!0,Wl=typeof e.coin=="string"&&wf.test(e.coin)?e.coin:"",Wa==null||Wa(),Wa=null):e.type==="continue"&&ja&&Rf?(ja=!1,Rf()):e.type==="pause"&&bf&&bf())});function Kx(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);Wa=()=>{window.clearTimeout(n),e()},Jr({type:"hello"})})}const vn={ready(){Hp||(Hp=!0,Jr({type:"ready"}))},gameplayStart(){ja=!1,Jr({type:"gameplayStart"})},gameOver(t,e){ja=!e,Jr({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){Vl=t},owns(t){return Tf.has(t)},setOwnedForPreview(t){Tf=new Set(t.filter(e=>wf.test(e)))},onContinue(t){Rf=t},onPause(t){bf=t},hasStore(){return Va},hasContinue(){return Va&&Wl!==""},openStore(){Va&&Jr({type:"store"})},offerContinue(){Va&&Wl&&ja&&Jr({type:"store",item:Wl})},loadSaved(){return Af},save(t){t.length>Rg||(Af=t,Jr({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Vl,stats:{...Vl.stats},camera:[...Vl.camera]}),writable:!1,configurable:!1});var bg={exports:{}},ri={},Cg={exports:{}},Pg={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(k,V){var G=k.length;k.push(V);e:for(;0<G;){var B=G-1>>>1,ce=k[B];if(0<r(ce,V))k[B]=V,k[G]=ce,G=B;else break e}}function n(k){return k.length===0?null:k[0]}function i(k){if(k.length===0)return null;var V=k[0],G=k.pop();if(G!==V){k[0]=G;e:for(var B=0,ce=k.length,ye=ce>>>1;B<ye;){var J=2*(B+1)-1,de=k[J],ge=J+1,fe=k[ge];if(0>r(de,G))ge<ce&&0>r(fe,de)?(k[B]=fe,k[ge]=G,B=ge):(k[B]=de,k[J]=G,B=J);else if(ge<ce&&0>r(fe,G))k[B]=fe,k[ge]=G,B=ge;else break e}}return V}function r(k,V){var G=k.sortIndex-V.sortIndex;return G!==0?G:k.id-V.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();t.unstable_now=function(){return a.now()-o}}var l=[],u=[],d=1,g=null,f=3,v=!1,_=!1,M=!1,p=typeof setTimeout=="function"?setTimeout:null,c=typeof clearTimeout=="function"?clearTimeout:null,h=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(k){for(var V=n(u);V!==null;){if(V.callback===null)i(u);else if(V.startTime<=k)i(u),V.sortIndex=V.expirationTime,e(l,V);else break;V=n(u)}}function S(k){if(M=!1,x(k),!_)if(n(l)!==null)_=!0,$(w);else{var V=n(u);V!==null&&N(S,V.startTime-k)}}function w(k,V){_=!1,M&&(M=!1,c(y),y=-1),v=!0;var G=f;try{for(x(V),g=n(l);g!==null&&(!(g.expirationTime>V)||k&&!R());){var B=g.callback;if(typeof B=="function"){g.callback=null,f=g.priorityLevel;var ce=B(g.expirationTime<=V);V=t.unstable_now(),typeof ce=="function"?g.callback=ce:g===n(l)&&i(l),x(V)}else i(l);g=n(l)}if(g!==null)var ye=!0;else{var J=n(u);J!==null&&N(S,J.startTime-V),ye=!1}return ye}finally{g=null,f=G,v=!1}}var T=!1,m=null,y=-1,C=5,b=-1;function R(){return!(t.unstable_now()-b<C)}function L(){if(m!==null){var k=t.unstable_now();b=k;var V=!0;try{V=m(!0,k)}finally{V?F():(T=!1,m=null)}}else T=!1}var F;if(typeof h=="function")F=function(){h(L)};else if(typeof MessageChannel<"u"){var I=new MessageChannel,W=I.port2;I.port1.onmessage=L,F=function(){W.postMessage(null)}}else F=function(){p(L,0)};function $(k){m=k,T||(T=!0,F())}function N(k,V){y=p(function(){k(t.unstable_now())},V)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(k){k.callback=null},t.unstable_continueExecution=function(){_||v||(_=!0,$(w))},t.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<k?Math.floor(1e3/k):5},t.unstable_getCurrentPriorityLevel=function(){return f},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(k){switch(f){case 1:case 2:case 3:var V=3;break;default:V=f}var G=f;f=V;try{return k()}finally{f=G}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(k,V){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var G=f;f=k;try{return V()}finally{f=G}},t.unstable_scheduleCallback=function(k,V,G){var B=t.unstable_now();switch(typeof G=="object"&&G!==null?(G=G.delay,G=typeof G=="number"&&0<G?B+G:B):G=B,k){case 1:var ce=-1;break;case 2:ce=250;break;case 5:ce=1073741823;break;case 4:ce=1e4;break;default:ce=5e3}return ce=G+ce,k={id:d++,callback:V,priorityLevel:k,startTime:G,expirationTime:ce,sortIndex:-1},G>B?(k.sortIndex=G,e(u,k),n(l)===null&&k===n(u)&&(M?(c(y),y=-1):M=!0,N(S,G-B))):(k.sortIndex=ce,e(l,k),_||v||(_=!0,$(w))),k},t.unstable_shouldYield=R,t.unstable_wrapCallback=function(k){var V=f;return function(){var G=f;f=V;try{return k.apply(this,arguments)}finally{f=G}}}})(Pg);Cg.exports=Pg;var Zx=Cg.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qx=Ja,ii=Zx;function _e(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Lg=new Set,co={};function hs(t,e){sa(t,e),sa(t+"Capture",e)}function sa(t,e){for(co[t]=e,t=0;t<e.length;t++)Lg.add(e[t])}var ir=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Cf=Object.prototype.hasOwnProperty,Jx=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Gp={},Vp={};function jx(t){return Cf.call(Vp,t)?!0:Cf.call(Gp,t)?!1:Jx.test(t)?Vp[t]=!0:(Gp[t]=!0,!1)}function eS(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function tS(t,e,n,i){if(e===null||typeof e>"u"||eS(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function zn(t,e,n,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var hn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){hn[t]=new zn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];hn[e]=new zn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){hn[t]=new zn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){hn[t]=new zn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){hn[t]=new zn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){hn[t]=new zn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){hn[t]=new zn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){hn[t]=new zn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){hn[t]=new zn(t,5,!1,t.toLowerCase(),null,!1,!1)});var Sh=/[\-:]([a-z])/g;function yh(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Sh,yh);hn[e]=new zn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Sh,yh);hn[e]=new zn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Sh,yh);hn[e]=new zn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){hn[t]=new zn(t,1,!1,t.toLowerCase(),null,!1,!1)});hn.xlinkHref=new zn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){hn[t]=new zn(t,1,!1,t.toLowerCase(),null,!0,!0)});function Mh(t,e,n,i){var r=hn.hasOwnProperty(e)?hn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(tS(e,n,r,i)&&(n=null),i||r===null?jx(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var lr=Qx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Xo=Symbol.for("react.element"),zs=Symbol.for("react.portal"),Bs=Symbol.for("react.fragment"),Eh=Symbol.for("react.strict_mode"),Pf=Symbol.for("react.profiler"),Ig=Symbol.for("react.provider"),Dg=Symbol.for("react.context"),wh=Symbol.for("react.forward_ref"),Lf=Symbol.for("react.suspense"),If=Symbol.for("react.suspense_list"),Th=Symbol.for("react.memo"),xr=Symbol.for("react.lazy"),Ng=Symbol.for("react.offscreen"),Wp=Symbol.iterator;function Aa(t){return t===null||typeof t!="object"?null:(t=Wp&&t[Wp]||t["@@iterator"],typeof t=="function"?t:null)}var Ot=Object.assign,vc;function Xa(t){if(vc===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);vc=e&&e[1]||""}return`
`+vc+t}var _c=!1;function xc(t,e){if(!t||_c)return"";_c=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=a&&0<=o);break}}}finally{_c=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Xa(t):""}function nS(t){switch(t.tag){case 5:return Xa(t.type);case 16:return Xa("Lazy");case 13:return Xa("Suspense");case 19:return Xa("SuspenseList");case 0:case 2:case 15:return t=xc(t.type,!1),t;case 11:return t=xc(t.type.render,!1),t;case 1:return t=xc(t.type,!0),t;default:return""}}function Df(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Bs:return"Fragment";case zs:return"Portal";case Pf:return"Profiler";case Eh:return"StrictMode";case Lf:return"Suspense";case If:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Dg:return(t.displayName||"Context")+".Consumer";case Ig:return(t._context.displayName||"Context")+".Provider";case wh:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Th:return e=t.displayName||null,e!==null?e:Df(t.type)||"Memo";case xr:e=t._payload,t=t._init;try{return Df(t(e))}catch{}}return null}function iS(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Df(e);case 8:return e===Eh?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Or(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Ug(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function rS(t){var e=Ug(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function qo(t){t._valueTracker||(t._valueTracker=rS(t))}function Fg(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=Ug(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function cu(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Nf(t,e){var n=e.checked;return Ot({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Xp(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Or(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Og(t,e){e=e.checked,e!=null&&Mh(t,"checked",e,!1)}function Uf(t,e){Og(t,e);var n=Or(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Ff(t,e.type,n):e.hasOwnProperty("defaultValue")&&Ff(t,e.type,Or(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function qp(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Ff(t,e,n){(e!=="number"||cu(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var qa=Array.isArray;function Js(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Or(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Of(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(_e(91));return Ot({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Yp(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(_e(92));if(qa(n)){if(1<n.length)throw Error(_e(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Or(n)}}function kg(t,e){var n=Or(e.value),i=Or(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function $p(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function zg(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function kf(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?zg(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Yo,Bg=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Yo=Yo||document.createElement("div"),Yo.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Yo.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function fo(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var eo={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},sS=["Webkit","ms","Moz","O"];Object.keys(eo).forEach(function(t){sS.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),eo[e]=eo[t]})});function Hg(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||eo.hasOwnProperty(t)&&eo[t]?(""+e).trim():e+"px"}function Gg(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Hg(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var aS=Ot({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function zf(t,e){if(e){if(aS[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(_e(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(_e(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(_e(61))}if(e.style!=null&&typeof e.style!="object")throw Error(_e(62))}}function Bf(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Hf=null;function Ah(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Gf=null,js=null,ea=null;function Kp(t){if(t=ko(t)){if(typeof Gf!="function")throw Error(_e(280));var e=t.stateNode;e&&(e=Qu(e),Gf(t.stateNode,t.type,e))}}function Vg(t){js?ea?ea.push(t):ea=[t]:js=t}function Wg(){if(js){var t=js,e=ea;if(ea=js=null,Kp(t),e)for(t=0;t<e.length;t++)Kp(e[t])}}function Xg(t,e){return t(e)}function qg(){}var Sc=!1;function Yg(t,e,n){if(Sc)return t(e,n);Sc=!0;try{return Xg(t,e,n)}finally{Sc=!1,(js!==null||ea!==null)&&(qg(),Wg())}}function ho(t,e){var n=t.stateNode;if(n===null)return null;var i=Qu(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(_e(231,e,typeof n));return n}var Vf=!1;if(ir)try{var Ra={};Object.defineProperty(Ra,"passive",{get:function(){Vf=!0}}),window.addEventListener("test",Ra,Ra),window.removeEventListener("test",Ra,Ra)}catch{Vf=!1}function oS(t,e,n,i,r,s,a,o,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(d){this.onError(d)}}var to=!1,fu=null,du=!1,Wf=null,lS={onError:function(t){to=!0,fu=t}};function uS(t,e,n,i,r,s,a,o,l){to=!1,fu=null,oS.apply(lS,arguments)}function cS(t,e,n,i,r,s,a,o,l){if(uS.apply(this,arguments),to){if(to){var u=fu;to=!1,fu=null}else throw Error(_e(198));du||(du=!0,Wf=u)}}function ps(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function $g(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Zp(t){if(ps(t)!==t)throw Error(_e(188))}function fS(t){var e=t.alternate;if(!e){if(e=ps(t),e===null)throw Error(_e(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Zp(r),t;if(s===i)return Zp(r),e;s=s.sibling}throw Error(_e(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a)throw Error(_e(189))}}if(n.alternate!==i)throw Error(_e(190))}if(n.tag!==3)throw Error(_e(188));return n.stateNode.current===n?t:e}function Kg(t){return t=fS(t),t!==null?Zg(t):null}function Zg(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Zg(t);if(e!==null)return e;t=t.sibling}return null}var Qg=ii.unstable_scheduleCallback,Qp=ii.unstable_cancelCallback,dS=ii.unstable_shouldYield,hS=ii.unstable_requestPaint,Ht=ii.unstable_now,pS=ii.unstable_getCurrentPriorityLevel,Rh=ii.unstable_ImmediatePriority,Jg=ii.unstable_UserBlockingPriority,hu=ii.unstable_NormalPriority,mS=ii.unstable_LowPriority,jg=ii.unstable_IdlePriority,Yu=null,Bi=null;function gS(t){if(Bi&&typeof Bi.onCommitFiberRoot=="function")try{Bi.onCommitFiberRoot(Yu,t,void 0,(t.current.flags&128)===128)}catch{}}var Ai=Math.clz32?Math.clz32:xS,vS=Math.log,_S=Math.LN2;function xS(t){return t>>>=0,t===0?32:31-(vS(t)/_S|0)|0}var $o=64,Ko=4194304;function Ya(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function pu(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,a=n&268435455;if(a!==0){var o=a&~r;o!==0?i=Ya(o):(s&=a,s!==0&&(i=Ya(s)))}else a=n&~r,a!==0?i=Ya(a):s!==0&&(i=Ya(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Ai(e),r=1<<n,i|=t[n],e&=~r;return i}function SS(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function yS(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var a=31-Ai(s),o=1<<a,l=r[a];l===-1?(!(o&n)||o&i)&&(r[a]=SS(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}}function Xf(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function ev(){var t=$o;return $o<<=1,!($o&4194240)&&($o=64),t}function yc(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Fo(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Ai(e),t[e]=n}function MS(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Ai(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function bh(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Ai(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var St=0;function tv(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var nv,Ch,iv,rv,sv,qf=!1,Zo=[],Cr=null,Pr=null,Lr=null,po=new Map,mo=new Map,Mr=[],ES="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Jp(t,e){switch(t){case"focusin":case"focusout":Cr=null;break;case"dragenter":case"dragleave":Pr=null;break;case"mouseover":case"mouseout":Lr=null;break;case"pointerover":case"pointerout":po.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":mo.delete(e.pointerId)}}function ba(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=ko(e),e!==null&&Ch(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function wS(t,e,n,i,r){switch(e){case"focusin":return Cr=ba(Cr,t,e,n,i,r),!0;case"dragenter":return Pr=ba(Pr,t,e,n,i,r),!0;case"mouseover":return Lr=ba(Lr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return po.set(s,ba(po.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,mo.set(s,ba(mo.get(s)||null,t,e,n,i,r)),!0}return!1}function av(t){var e=ts(t.target);if(e!==null){var n=ps(e);if(n!==null){if(e=n.tag,e===13){if(e=$g(n),e!==null){t.blockedOn=e,sv(t.priority,function(){iv(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Xl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Yf(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Hf=i,n.target.dispatchEvent(i),Hf=null}else return e=ko(n),e!==null&&Ch(e),t.blockedOn=n,!1;e.shift()}return!0}function jp(t,e,n){Xl(t)&&n.delete(e)}function TS(){qf=!1,Cr!==null&&Xl(Cr)&&(Cr=null),Pr!==null&&Xl(Pr)&&(Pr=null),Lr!==null&&Xl(Lr)&&(Lr=null),po.forEach(jp),mo.forEach(jp)}function Ca(t,e){t.blockedOn===e&&(t.blockedOn=null,qf||(qf=!0,ii.unstable_scheduleCallback(ii.unstable_NormalPriority,TS)))}function go(t){function e(r){return Ca(r,t)}if(0<Zo.length){Ca(Zo[0],t);for(var n=1;n<Zo.length;n++){var i=Zo[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Cr!==null&&Ca(Cr,t),Pr!==null&&Ca(Pr,t),Lr!==null&&Ca(Lr,t),po.forEach(e),mo.forEach(e),n=0;n<Mr.length;n++)i=Mr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Mr.length&&(n=Mr[0],n.blockedOn===null);)av(n),n.blockedOn===null&&Mr.shift()}var ta=lr.ReactCurrentBatchConfig,mu=!0;function AS(t,e,n,i){var r=St,s=ta.transition;ta.transition=null;try{St=1,Ph(t,e,n,i)}finally{St=r,ta.transition=s}}function RS(t,e,n,i){var r=St,s=ta.transition;ta.transition=null;try{St=4,Ph(t,e,n,i)}finally{St=r,ta.transition=s}}function Ph(t,e,n,i){if(mu){var r=Yf(t,e,n,i);if(r===null)Lc(t,e,i,gu,n),Jp(t,i);else if(wS(r,t,e,n,i))i.stopPropagation();else if(Jp(t,i),e&4&&-1<ES.indexOf(t)){for(;r!==null;){var s=ko(r);if(s!==null&&nv(s),s=Yf(t,e,n,i),s===null&&Lc(t,e,i,gu,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else Lc(t,e,i,null,n)}}var gu=null;function Yf(t,e,n,i){if(gu=null,t=Ah(i),t=ts(t),t!==null)if(e=ps(t),e===null)t=null;else if(n=e.tag,n===13){if(t=$g(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return gu=t,null}function ov(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(pS()){case Rh:return 1;case Jg:return 4;case hu:case mS:return 16;case jg:return 536870912;default:return 16}default:return 16}}var Tr=null,Lh=null,ql=null;function lv(){if(ql)return ql;var t,e=Lh,n=e.length,i,r="value"in Tr?Tr.value:Tr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[s-i];i++);return ql=r.slice(t,1<i?1-i:void 0)}function Yl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Qo(){return!0}function em(){return!1}function si(t){function e(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Qo:em,this.isPropagationStopped=em,this}return Ot(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Qo)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Qo)},persist:function(){},isPersistent:Qo}),e}var xa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ih=si(xa),Oo=Ot({},xa,{view:0,detail:0}),bS=si(Oo),Mc,Ec,Pa,$u=Ot({},Oo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Dh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Pa&&(Pa&&t.type==="mousemove"?(Mc=t.screenX-Pa.screenX,Ec=t.screenY-Pa.screenY):Ec=Mc=0,Pa=t),Mc)},movementY:function(t){return"movementY"in t?t.movementY:Ec}}),tm=si($u),CS=Ot({},$u,{dataTransfer:0}),PS=si(CS),LS=Ot({},Oo,{relatedTarget:0}),wc=si(LS),IS=Ot({},xa,{animationName:0,elapsedTime:0,pseudoElement:0}),DS=si(IS),NS=Ot({},xa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),US=si(NS),FS=Ot({},xa,{data:0}),nm=si(FS),OS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},kS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},zS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function BS(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=zS[t])?!!e[t]:!1}function Dh(){return BS}var HS=Ot({},Oo,{key:function(t){if(t.key){var e=OS[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Yl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?kS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Dh,charCode:function(t){return t.type==="keypress"?Yl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Yl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),GS=si(HS),VS=Ot({},$u,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),im=si(VS),WS=Ot({},Oo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Dh}),XS=si(WS),qS=Ot({},xa,{propertyName:0,elapsedTime:0,pseudoElement:0}),YS=si(qS),$S=Ot({},$u,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),KS=si($S),ZS=[9,13,27,32],Nh=ir&&"CompositionEvent"in window,no=null;ir&&"documentMode"in document&&(no=document.documentMode);var QS=ir&&"TextEvent"in window&&!no,uv=ir&&(!Nh||no&&8<no&&11>=no),rm=" ",sm=!1;function cv(t,e){switch(t){case"keyup":return ZS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function fv(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Hs=!1;function JS(t,e){switch(t){case"compositionend":return fv(e);case"keypress":return e.which!==32?null:(sm=!0,rm);case"textInput":return t=e.data,t===rm&&sm?null:t;default:return null}}function jS(t,e){if(Hs)return t==="compositionend"||!Nh&&cv(t,e)?(t=lv(),ql=Lh=Tr=null,Hs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return uv&&e.locale!=="ko"?null:e.data;default:return null}}var ey={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function am(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!ey[t.type]:e==="textarea"}function dv(t,e,n,i){Vg(i),e=vu(e,"onChange"),0<e.length&&(n=new Ih("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var io=null,vo=null;function ty(t){Ev(t,0)}function Ku(t){var e=Ws(t);if(Fg(e))return t}function ny(t,e){if(t==="change")return e}var hv=!1;if(ir){var Tc;if(ir){var Ac="oninput"in document;if(!Ac){var om=document.createElement("div");om.setAttribute("oninput","return;"),Ac=typeof om.oninput=="function"}Tc=Ac}else Tc=!1;hv=Tc&&(!document.documentMode||9<document.documentMode)}function lm(){io&&(io.detachEvent("onpropertychange",pv),vo=io=null)}function pv(t){if(t.propertyName==="value"&&Ku(vo)){var e=[];dv(e,vo,t,Ah(t)),Yg(ty,e)}}function iy(t,e,n){t==="focusin"?(lm(),io=e,vo=n,io.attachEvent("onpropertychange",pv)):t==="focusout"&&lm()}function ry(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Ku(vo)}function sy(t,e){if(t==="click")return Ku(e)}function ay(t,e){if(t==="input"||t==="change")return Ku(e)}function oy(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var bi=typeof Object.is=="function"?Object.is:oy;function _o(t,e){if(bi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Cf.call(e,r)||!bi(t[r],e[r]))return!1}return!0}function um(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function cm(t,e){var n=um(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=um(n)}}function mv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?mv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function gv(){for(var t=window,e=cu();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=cu(t.document)}return e}function Uh(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function ly(t){var e=gv(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&mv(n.ownerDocument.documentElement,n)){if(i!==null&&Uh(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=cm(n,s);var a=cm(n,i);r&&a&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var uy=ir&&"documentMode"in document&&11>=document.documentMode,Gs=null,$f=null,ro=null,Kf=!1;function fm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Kf||Gs==null||Gs!==cu(i)||(i=Gs,"selectionStart"in i&&Uh(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),ro&&_o(ro,i)||(ro=i,i=vu($f,"onSelect"),0<i.length&&(e=new Ih("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Gs)))}function Jo(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Vs={animationend:Jo("Animation","AnimationEnd"),animationiteration:Jo("Animation","AnimationIteration"),animationstart:Jo("Animation","AnimationStart"),transitionend:Jo("Transition","TransitionEnd")},Rc={},vv={};ir&&(vv=document.createElement("div").style,"AnimationEvent"in window||(delete Vs.animationend.animation,delete Vs.animationiteration.animation,delete Vs.animationstart.animation),"TransitionEvent"in window||delete Vs.transitionend.transition);function Zu(t){if(Rc[t])return Rc[t];if(!Vs[t])return t;var e=Vs[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in vv)return Rc[t]=e[n];return t}var _v=Zu("animationend"),xv=Zu("animationiteration"),Sv=Zu("animationstart"),yv=Zu("transitionend"),Mv=new Map,dm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Hr(t,e){Mv.set(t,e),hs(e,[t])}for(var bc=0;bc<dm.length;bc++){var Cc=dm[bc],cy=Cc.toLowerCase(),fy=Cc[0].toUpperCase()+Cc.slice(1);Hr(cy,"on"+fy)}Hr(_v,"onAnimationEnd");Hr(xv,"onAnimationIteration");Hr(Sv,"onAnimationStart");Hr("dblclick","onDoubleClick");Hr("focusin","onFocus");Hr("focusout","onBlur");Hr(yv,"onTransitionEnd");sa("onMouseEnter",["mouseout","mouseover"]);sa("onMouseLeave",["mouseout","mouseover"]);sa("onPointerEnter",["pointerout","pointerover"]);sa("onPointerLeave",["pointerout","pointerover"]);hs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));hs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));hs("onBeforeInput",["compositionend","keypress","textInput","paste"]);hs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));hs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));hs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $a="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),dy=new Set("cancel close invalid load scroll toggle".split(" ").concat($a));function hm(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,cS(i,e,void 0,t),t.currentTarget=null}function Ev(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;hm(r,o,u),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,u=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;hm(r,o,u),s=l}}}if(du)throw t=Wf,du=!1,Wf=null,t}function bt(t,e){var n=e[ed];n===void 0&&(n=e[ed]=new Set);var i=t+"__bubble";n.has(i)||(wv(e,t,2,!1),n.add(i))}function Pc(t,e,n){var i=0;e&&(i|=4),wv(n,t,i,e)}var jo="_reactListening"+Math.random().toString(36).slice(2);function xo(t){if(!t[jo]){t[jo]=!0,Lg.forEach(function(n){n!=="selectionchange"&&(dy.has(n)||Pc(n,!1,t),Pc(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[jo]||(e[jo]=!0,Pc("selectionchange",!1,e))}}function wv(t,e,n,i){switch(ov(e)){case 1:var r=AS;break;case 4:r=RS;break;default:r=Ph}n=r.bind(null,e,n,t),r=void 0,!Vf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Lc(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=ts(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}Yg(function(){var u=s,d=Ah(n),g=[];e:{var f=Mv.get(t);if(f!==void 0){var v=Ih,_=t;switch(t){case"keypress":if(Yl(n)===0)break e;case"keydown":case"keyup":v=GS;break;case"focusin":_="focus",v=wc;break;case"focusout":_="blur",v=wc;break;case"beforeblur":case"afterblur":v=wc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":v=tm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":v=PS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":v=XS;break;case _v:case xv:case Sv:v=DS;break;case yv:v=YS;break;case"scroll":v=bS;break;case"wheel":v=KS;break;case"copy":case"cut":case"paste":v=US;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":v=im}var M=(e&4)!==0,p=!M&&t==="scroll",c=M?f!==null?f+"Capture":null:f;M=[];for(var h=u,x;h!==null;){x=h;var S=x.stateNode;if(x.tag===5&&S!==null&&(x=S,c!==null&&(S=ho(h,c),S!=null&&M.push(So(h,S,x)))),p)break;h=h.return}0<M.length&&(f=new v(f,_,null,n,d),g.push({event:f,listeners:M}))}}if(!(e&7)){e:{if(f=t==="mouseover"||t==="pointerover",v=t==="mouseout"||t==="pointerout",f&&n!==Hf&&(_=n.relatedTarget||n.fromElement)&&(ts(_)||_[rr]))break e;if((v||f)&&(f=d.window===d?d:(f=d.ownerDocument)?f.defaultView||f.parentWindow:window,v?(_=n.relatedTarget||n.toElement,v=u,_=_?ts(_):null,_!==null&&(p=ps(_),_!==p||_.tag!==5&&_.tag!==6)&&(_=null)):(v=null,_=u),v!==_)){if(M=tm,S="onMouseLeave",c="onMouseEnter",h="mouse",(t==="pointerout"||t==="pointerover")&&(M=im,S="onPointerLeave",c="onPointerEnter",h="pointer"),p=v==null?f:Ws(v),x=_==null?f:Ws(_),f=new M(S,h+"leave",v,n,d),f.target=p,f.relatedTarget=x,S=null,ts(d)===u&&(M=new M(c,h+"enter",_,n,d),M.target=x,M.relatedTarget=p,S=M),p=S,v&&_)t:{for(M=v,c=_,h=0,x=M;x;x=Ss(x))h++;for(x=0,S=c;S;S=Ss(S))x++;for(;0<h-x;)M=Ss(M),h--;for(;0<x-h;)c=Ss(c),x--;for(;h--;){if(M===c||c!==null&&M===c.alternate)break t;M=Ss(M),c=Ss(c)}M=null}else M=null;v!==null&&pm(g,f,v,M,!1),_!==null&&p!==null&&pm(g,p,_,M,!0)}}e:{if(f=u?Ws(u):window,v=f.nodeName&&f.nodeName.toLowerCase(),v==="select"||v==="input"&&f.type==="file")var w=ny;else if(am(f))if(hv)w=ay;else{w=ry;var T=iy}else(v=f.nodeName)&&v.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(w=sy);if(w&&(w=w(t,u))){dv(g,w,n,d);break e}T&&T(t,f,u),t==="focusout"&&(T=f._wrapperState)&&T.controlled&&f.type==="number"&&Ff(f,"number",f.value)}switch(T=u?Ws(u):window,t){case"focusin":(am(T)||T.contentEditable==="true")&&(Gs=T,$f=u,ro=null);break;case"focusout":ro=$f=Gs=null;break;case"mousedown":Kf=!0;break;case"contextmenu":case"mouseup":case"dragend":Kf=!1,fm(g,n,d);break;case"selectionchange":if(uy)break;case"keydown":case"keyup":fm(g,n,d)}var m;if(Nh)e:{switch(t){case"compositionstart":var y="onCompositionStart";break e;case"compositionend":y="onCompositionEnd";break e;case"compositionupdate":y="onCompositionUpdate";break e}y=void 0}else Hs?cv(t,n)&&(y="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(y="onCompositionStart");y&&(uv&&n.locale!=="ko"&&(Hs||y!=="onCompositionStart"?y==="onCompositionEnd"&&Hs&&(m=lv()):(Tr=d,Lh="value"in Tr?Tr.value:Tr.textContent,Hs=!0)),T=vu(u,y),0<T.length&&(y=new nm(y,t,null,n,d),g.push({event:y,listeners:T}),m?y.data=m:(m=fv(n),m!==null&&(y.data=m)))),(m=QS?JS(t,n):jS(t,n))&&(u=vu(u,"onBeforeInput"),0<u.length&&(d=new nm("onBeforeInput","beforeinput",null,n,d),g.push({event:d,listeners:u}),d.data=m))}Ev(g,e)})}function So(t,e,n){return{instance:t,listener:e,currentTarget:n}}function vu(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=ho(t,n),s!=null&&i.unshift(So(t,s,r)),s=ho(t,e),s!=null&&i.push(So(t,s,r))),t=t.return}return i}function Ss(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function pm(t,e,n,i,r){for(var s=e._reactName,a=[];n!==null&&n!==i;){var o=n,l=o.alternate,u=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&u!==null&&(o=u,r?(l=ho(n,s),l!=null&&a.unshift(So(n,l,o))):r||(l=ho(n,s),l!=null&&a.push(So(n,l,o)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var hy=/\r\n?/g,py=/\u0000|\uFFFD/g;function mm(t){return(typeof t=="string"?t:""+t).replace(hy,`
`).replace(py,"")}function el(t,e,n){if(e=mm(e),mm(t)!==e&&n)throw Error(_e(425))}function _u(){}var Zf=null,Qf=null;function Jf(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var jf=typeof setTimeout=="function"?setTimeout:void 0,my=typeof clearTimeout=="function"?clearTimeout:void 0,gm=typeof Promise=="function"?Promise:void 0,gy=typeof queueMicrotask=="function"?queueMicrotask:typeof gm<"u"?function(t){return gm.resolve(null).then(t).catch(vy)}:jf;function vy(t){setTimeout(function(){throw t})}function Ic(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),go(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);go(e)}function Ir(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function vm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Sa=Math.random().toString(36).slice(2),Ui="__reactFiber$"+Sa,yo="__reactProps$"+Sa,rr="__reactContainer$"+Sa,ed="__reactEvents$"+Sa,_y="__reactListeners$"+Sa,xy="__reactHandles$"+Sa;function ts(t){var e=t[Ui];if(e)return e;for(var n=t.parentNode;n;){if(e=n[rr]||n[Ui]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=vm(t);t!==null;){if(n=t[Ui])return n;t=vm(t)}return e}t=n,n=t.parentNode}return null}function ko(t){return t=t[Ui]||t[rr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Ws(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(_e(33))}function Qu(t){return t[yo]||null}var td=[],Xs=-1;function Gr(t){return{current:t}}function Ct(t){0>Xs||(t.current=td[Xs],td[Xs]=null,Xs--)}function Tt(t,e){Xs++,td[Xs]=t.current,t.current=e}var kr={},Cn=Gr(kr),Wn=Gr(!1),os=kr;function aa(t,e){var n=t.type.contextTypes;if(!n)return kr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Xn(t){return t=t.childContextTypes,t!=null}function xu(){Ct(Wn),Ct(Cn)}function _m(t,e,n){if(Cn.current!==kr)throw Error(_e(168));Tt(Cn,e),Tt(Wn,n)}function Tv(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(_e(108,iS(t)||"Unknown",r));return Ot({},n,i)}function Su(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||kr,os=Cn.current,Tt(Cn,t),Tt(Wn,Wn.current),!0}function xm(t,e,n){var i=t.stateNode;if(!i)throw Error(_e(169));n?(t=Tv(t,e,os),i.__reactInternalMemoizedMergedChildContext=t,Ct(Wn),Ct(Cn),Tt(Cn,t)):Ct(Wn),Tt(Wn,n)}var Zi=null,Ju=!1,Dc=!1;function Av(t){Zi===null?Zi=[t]:Zi.push(t)}function Sy(t){Ju=!0,Av(t)}function Vr(){if(!Dc&&Zi!==null){Dc=!0;var t=0,e=St;try{var n=Zi;for(St=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Zi=null,Ju=!1}catch(r){throw Zi!==null&&(Zi=Zi.slice(t+1)),Qg(Rh,Vr),r}finally{St=e,Dc=!1}}return null}var qs=[],Ys=0,yu=null,Mu=0,ui=[],ci=0,ls=null,Qi=1,Ji="";function jr(t,e){qs[Ys++]=Mu,qs[Ys++]=yu,yu=t,Mu=e}function Rv(t,e,n){ui[ci++]=Qi,ui[ci++]=Ji,ui[ci++]=ls,ls=t;var i=Qi;t=Ji;var r=32-Ai(i)-1;i&=~(1<<r),n+=1;var s=32-Ai(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,Qi=1<<32-Ai(e)+r|n<<r|i,Ji=s+t}else Qi=1<<s|n<<r|i,Ji=t}function Fh(t){t.return!==null&&(jr(t,1),Rv(t,1,0))}function Oh(t){for(;t===yu;)yu=qs[--Ys],qs[Ys]=null,Mu=qs[--Ys],qs[Ys]=null;for(;t===ls;)ls=ui[--ci],ui[ci]=null,Ji=ui[--ci],ui[ci]=null,Qi=ui[--ci],ui[ci]=null}var ni=null,ti=null,It=!1,Ei=null;function bv(t,e){var n=di(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Sm(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,ni=t,ti=Ir(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,ni=t,ti=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=ls!==null?{id:Qi,overflow:Ji}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=di(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,ni=t,ti=null,!0):!1;default:return!1}}function nd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function id(t){if(It){var e=ti;if(e){var n=e;if(!Sm(t,e)){if(nd(t))throw Error(_e(418));e=Ir(n.nextSibling);var i=ni;e&&Sm(t,e)?bv(i,n):(t.flags=t.flags&-4097|2,It=!1,ni=t)}}else{if(nd(t))throw Error(_e(418));t.flags=t.flags&-4097|2,It=!1,ni=t}}}function ym(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;ni=t}function tl(t){if(t!==ni)return!1;if(!It)return ym(t),It=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Jf(t.type,t.memoizedProps)),e&&(e=ti)){if(nd(t))throw Cv(),Error(_e(418));for(;e;)bv(t,e),e=Ir(e.nextSibling)}if(ym(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(_e(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){ti=Ir(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}ti=null}}else ti=ni?Ir(t.stateNode.nextSibling):null;return!0}function Cv(){for(var t=ti;t;)t=Ir(t.nextSibling)}function oa(){ti=ni=null,It=!1}function kh(t){Ei===null?Ei=[t]:Ei.push(t)}var yy=lr.ReactCurrentBatchConfig;function La(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(_e(309));var i=n.stateNode}if(!i)throw Error(_e(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof t!="string")throw Error(_e(284));if(!n._owner)throw Error(_e(290,t))}return t}function nl(t,e){throw t=Object.prototype.toString.call(e),Error(_e(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Mm(t){var e=t._init;return e(t._payload)}function Pv(t){function e(c,h){if(t){var x=c.deletions;x===null?(c.deletions=[h],c.flags|=16):x.push(h)}}function n(c,h){if(!t)return null;for(;h!==null;)e(c,h),h=h.sibling;return null}function i(c,h){for(c=new Map;h!==null;)h.key!==null?c.set(h.key,h):c.set(h.index,h),h=h.sibling;return c}function r(c,h){return c=Fr(c,h),c.index=0,c.sibling=null,c}function s(c,h,x){return c.index=x,t?(x=c.alternate,x!==null?(x=x.index,x<h?(c.flags|=2,h):x):(c.flags|=2,h)):(c.flags|=1048576,h)}function a(c){return t&&c.alternate===null&&(c.flags|=2),c}function o(c,h,x,S){return h===null||h.tag!==6?(h=Bc(x,c.mode,S),h.return=c,h):(h=r(h,x),h.return=c,h)}function l(c,h,x,S){var w=x.type;return w===Bs?d(c,h,x.props.children,S,x.key):h!==null&&(h.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===xr&&Mm(w)===h.type)?(S=r(h,x.props),S.ref=La(c,h,x),S.return=c,S):(S=eu(x.type,x.key,x.props,null,c.mode,S),S.ref=La(c,h,x),S.return=c,S)}function u(c,h,x,S){return h===null||h.tag!==4||h.stateNode.containerInfo!==x.containerInfo||h.stateNode.implementation!==x.implementation?(h=Hc(x,c.mode,S),h.return=c,h):(h=r(h,x.children||[]),h.return=c,h)}function d(c,h,x,S,w){return h===null||h.tag!==7?(h=ss(x,c.mode,S,w),h.return=c,h):(h=r(h,x),h.return=c,h)}function g(c,h,x){if(typeof h=="string"&&h!==""||typeof h=="number")return h=Bc(""+h,c.mode,x),h.return=c,h;if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Xo:return x=eu(h.type,h.key,h.props,null,c.mode,x),x.ref=La(c,null,h),x.return=c,x;case zs:return h=Hc(h,c.mode,x),h.return=c,h;case xr:var S=h._init;return g(c,S(h._payload),x)}if(qa(h)||Aa(h))return h=ss(h,c.mode,x,null),h.return=c,h;nl(c,h)}return null}function f(c,h,x,S){var w=h!==null?h.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return w!==null?null:o(c,h,""+x,S);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Xo:return x.key===w?l(c,h,x,S):null;case zs:return x.key===w?u(c,h,x,S):null;case xr:return w=x._init,f(c,h,w(x._payload),S)}if(qa(x)||Aa(x))return w!==null?null:d(c,h,x,S,null);nl(c,x)}return null}function v(c,h,x,S,w){if(typeof S=="string"&&S!==""||typeof S=="number")return c=c.get(x)||null,o(h,c,""+S,w);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Xo:return c=c.get(S.key===null?x:S.key)||null,l(h,c,S,w);case zs:return c=c.get(S.key===null?x:S.key)||null,u(h,c,S,w);case xr:var T=S._init;return v(c,h,x,T(S._payload),w)}if(qa(S)||Aa(S))return c=c.get(x)||null,d(h,c,S,w,null);nl(h,S)}return null}function _(c,h,x,S){for(var w=null,T=null,m=h,y=h=0,C=null;m!==null&&y<x.length;y++){m.index>y?(C=m,m=null):C=m.sibling;var b=f(c,m,x[y],S);if(b===null){m===null&&(m=C);break}t&&m&&b.alternate===null&&e(c,m),h=s(b,h,y),T===null?w=b:T.sibling=b,T=b,m=C}if(y===x.length)return n(c,m),It&&jr(c,y),w;if(m===null){for(;y<x.length;y++)m=g(c,x[y],S),m!==null&&(h=s(m,h,y),T===null?w=m:T.sibling=m,T=m);return It&&jr(c,y),w}for(m=i(c,m);y<x.length;y++)C=v(m,c,y,x[y],S),C!==null&&(t&&C.alternate!==null&&m.delete(C.key===null?y:C.key),h=s(C,h,y),T===null?w=C:T.sibling=C,T=C);return t&&m.forEach(function(R){return e(c,R)}),It&&jr(c,y),w}function M(c,h,x,S){var w=Aa(x);if(typeof w!="function")throw Error(_e(150));if(x=w.call(x),x==null)throw Error(_e(151));for(var T=w=null,m=h,y=h=0,C=null,b=x.next();m!==null&&!b.done;y++,b=x.next()){m.index>y?(C=m,m=null):C=m.sibling;var R=f(c,m,b.value,S);if(R===null){m===null&&(m=C);break}t&&m&&R.alternate===null&&e(c,m),h=s(R,h,y),T===null?w=R:T.sibling=R,T=R,m=C}if(b.done)return n(c,m),It&&jr(c,y),w;if(m===null){for(;!b.done;y++,b=x.next())b=g(c,b.value,S),b!==null&&(h=s(b,h,y),T===null?w=b:T.sibling=b,T=b);return It&&jr(c,y),w}for(m=i(c,m);!b.done;y++,b=x.next())b=v(m,c,y,b.value,S),b!==null&&(t&&b.alternate!==null&&m.delete(b.key===null?y:b.key),h=s(b,h,y),T===null?w=b:T.sibling=b,T=b);return t&&m.forEach(function(L){return e(c,L)}),It&&jr(c,y),w}function p(c,h,x,S){if(typeof x=="object"&&x!==null&&x.type===Bs&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case Xo:e:{for(var w=x.key,T=h;T!==null;){if(T.key===w){if(w=x.type,w===Bs){if(T.tag===7){n(c,T.sibling),h=r(T,x.props.children),h.return=c,c=h;break e}}else if(T.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===xr&&Mm(w)===T.type){n(c,T.sibling),h=r(T,x.props),h.ref=La(c,T,x),h.return=c,c=h;break e}n(c,T);break}else e(c,T);T=T.sibling}x.type===Bs?(h=ss(x.props.children,c.mode,S,x.key),h.return=c,c=h):(S=eu(x.type,x.key,x.props,null,c.mode,S),S.ref=La(c,h,x),S.return=c,c=S)}return a(c);case zs:e:{for(T=x.key;h!==null;){if(h.key===T)if(h.tag===4&&h.stateNode.containerInfo===x.containerInfo&&h.stateNode.implementation===x.implementation){n(c,h.sibling),h=r(h,x.children||[]),h.return=c,c=h;break e}else{n(c,h);break}else e(c,h);h=h.sibling}h=Hc(x,c.mode,S),h.return=c,c=h}return a(c);case xr:return T=x._init,p(c,h,T(x._payload),S)}if(qa(x))return _(c,h,x,S);if(Aa(x))return M(c,h,x,S);nl(c,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,h!==null&&h.tag===6?(n(c,h.sibling),h=r(h,x),h.return=c,c=h):(n(c,h),h=Bc(x,c.mode,S),h.return=c,c=h),a(c)):n(c,h)}return p}var la=Pv(!0),Lv=Pv(!1),Eu=Gr(null),wu=null,$s=null,zh=null;function Bh(){zh=$s=wu=null}function Hh(t){var e=Eu.current;Ct(Eu),t._currentValue=e}function rd(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function na(t,e){wu=t,zh=$s=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Gn=!0),t.firstContext=null)}function pi(t){var e=t._currentValue;if(zh!==t)if(t={context:t,memoizedValue:e,next:null},$s===null){if(wu===null)throw Error(_e(308));$s=t,wu.dependencies={lanes:0,firstContext:t}}else $s=$s.next=t;return e}var ns=null;function Gh(t){ns===null?ns=[t]:ns.push(t)}function Iv(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Gh(e)):(n.next=r.next,r.next=n),e.interleaved=n,sr(t,i)}function sr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Sr=!1;function Vh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Dv(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function er(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Dr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,pt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,sr(t,n)}return r=i.interleaved,r===null?(e.next=e,Gh(i)):(e.next=r.next,r.next=e),i.interleaved=e,sr(t,n)}function $l(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,bh(t,n)}}function Em(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Tu(t,e,n,i){var r=t.updateQueue;Sr=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,u=l.next;l.next=null,a===null?s=u:a.next=u,a=l;var d=t.alternate;d!==null&&(d=d.updateQueue,o=d.lastBaseUpdate,o!==a&&(o===null?d.firstBaseUpdate=u:o.next=u,d.lastBaseUpdate=l))}if(s!==null){var g=r.baseState;a=0,d=u=l=null,o=s;do{var f=o.lane,v=o.eventTime;if((i&f)===f){d!==null&&(d=d.next={eventTime:v,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var _=t,M=o;switch(f=e,v=n,M.tag){case 1:if(_=M.payload,typeof _=="function"){g=_.call(v,g,f);break e}g=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=M.payload,f=typeof _=="function"?_.call(v,g,f):_,f==null)break e;g=Ot({},g,f);break e;case 2:Sr=!0}}o.callback!==null&&o.lane!==0&&(t.flags|=64,f=r.effects,f===null?r.effects=[o]:f.push(o))}else v={eventTime:v,lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},d===null?(u=d=v,l=g):d=d.next=v,a|=f;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;f=o,o=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(d===null&&(l=g),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=d,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);cs|=a,t.lanes=a,t.memoizedState=g}}function wm(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(_e(191,r));r.call(i)}}}var zo={},Hi=Gr(zo),Mo=Gr(zo),Eo=Gr(zo);function is(t){if(t===zo)throw Error(_e(174));return t}function Wh(t,e){switch(Tt(Eo,e),Tt(Mo,t),Tt(Hi,zo),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:kf(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=kf(e,t)}Ct(Hi),Tt(Hi,e)}function ua(){Ct(Hi),Ct(Mo),Ct(Eo)}function Nv(t){is(Eo.current);var e=is(Hi.current),n=kf(e,t.type);e!==n&&(Tt(Mo,t),Tt(Hi,n))}function Xh(t){Mo.current===t&&(Ct(Hi),Ct(Mo))}var Nt=Gr(0);function Au(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Nc=[];function qh(){for(var t=0;t<Nc.length;t++)Nc[t]._workInProgressVersionPrimary=null;Nc.length=0}var Kl=lr.ReactCurrentDispatcher,Uc=lr.ReactCurrentBatchConfig,us=0,Ft=null,$t=null,sn=null,Ru=!1,so=!1,wo=0,My=0;function _n(){throw Error(_e(321))}function Yh(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!bi(t[n],e[n]))return!1;return!0}function $h(t,e,n,i,r,s){if(us=s,Ft=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Kl.current=t===null||t.memoizedState===null?Ay:Ry,t=n(i,r),so){s=0;do{if(so=!1,wo=0,25<=s)throw Error(_e(301));s+=1,sn=$t=null,e.updateQueue=null,Kl.current=by,t=n(i,r)}while(so)}if(Kl.current=bu,e=$t!==null&&$t.next!==null,us=0,sn=$t=Ft=null,Ru=!1,e)throw Error(_e(300));return t}function Kh(){var t=wo!==0;return wo=0,t}function Di(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?Ft.memoizedState=sn=t:sn=sn.next=t,sn}function mi(){if($t===null){var t=Ft.alternate;t=t!==null?t.memoizedState:null}else t=$t.next;var e=sn===null?Ft.memoizedState:sn.next;if(e!==null)sn=e,$t=t;else{if(t===null)throw Error(_e(310));$t=t,t={memoizedState:$t.memoizedState,baseState:$t.baseState,baseQueue:$t.baseQueue,queue:$t.queue,next:null},sn===null?Ft.memoizedState=sn=t:sn=sn.next=t}return sn}function To(t,e){return typeof e=="function"?e(t):e}function Fc(t){var e=mi(),n=e.queue;if(n===null)throw Error(_e(311));n.lastRenderedReducer=t;var i=$t,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,u=s;do{var d=u.lane;if((us&d)===d)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var g={lane:d,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(o=l=g,a=i):l=l.next=g,Ft.lanes|=d,cs|=d}u=u.next}while(u!==null&&u!==s);l===null?a=i:l.next=o,bi(i,e.memoizedState)||(Gn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Ft.lanes|=s,cs|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Oc(t){var e=mi(),n=e.queue;if(n===null)throw Error(_e(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=t(s,a.action),a=a.next;while(a!==r);bi(s,e.memoizedState)||(Gn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function Uv(){}function Fv(t,e){var n=Ft,i=mi(),r=e(),s=!bi(i.memoizedState,r);if(s&&(i.memoizedState=r,Gn=!0),i=i.queue,Zh(zv.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||sn!==null&&sn.memoizedState.tag&1){if(n.flags|=2048,Ao(9,kv.bind(null,n,i,r,e),void 0,null),an===null)throw Error(_e(349));us&30||Ov(n,e,r)}return r}function Ov(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Ft.updateQueue,e===null?(e={lastEffect:null,stores:null},Ft.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function kv(t,e,n,i){e.value=n,e.getSnapshot=i,Bv(e)&&Hv(t)}function zv(t,e,n){return n(function(){Bv(e)&&Hv(t)})}function Bv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!bi(t,n)}catch{return!0}}function Hv(t){var e=sr(t,1);e!==null&&Ri(e,t,1,-1)}function Tm(t){var e=Di();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:To,lastRenderedState:t},e.queue=t,t=t.dispatch=Ty.bind(null,Ft,t),[e.memoizedState,t]}function Ao(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Ft.updateQueue,e===null?(e={lastEffect:null,stores:null},Ft.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function Gv(){return mi().memoizedState}function Zl(t,e,n,i){var r=Di();Ft.flags|=t,r.memoizedState=Ao(1|e,n,void 0,i===void 0?null:i)}function ju(t,e,n,i){var r=mi();i=i===void 0?null:i;var s=void 0;if($t!==null){var a=$t.memoizedState;if(s=a.destroy,i!==null&&Yh(i,a.deps)){r.memoizedState=Ao(e,n,s,i);return}}Ft.flags|=t,r.memoizedState=Ao(1|e,n,s,i)}function Am(t,e){return Zl(8390656,8,t,e)}function Zh(t,e){return ju(2048,8,t,e)}function Vv(t,e){return ju(4,2,t,e)}function Wv(t,e){return ju(4,4,t,e)}function Xv(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function qv(t,e,n){return n=n!=null?n.concat([t]):null,ju(4,4,Xv.bind(null,e,t),n)}function Qh(){}function Yv(t,e){var n=mi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Yh(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function $v(t,e){var n=mi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Yh(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function Kv(t,e,n){return us&21?(bi(n,e)||(n=ev(),Ft.lanes|=n,cs|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Gn=!0),t.memoizedState=n)}function Ey(t,e){var n=St;St=n!==0&&4>n?n:4,t(!0);var i=Uc.transition;Uc.transition={};try{t(!1),e()}finally{St=n,Uc.transition=i}}function Zv(){return mi().memoizedState}function wy(t,e,n){var i=Ur(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},Qv(t))Jv(e,n);else if(n=Iv(t,e,n,i),n!==null){var r=Un();Ri(n,t,i,r),jv(n,e,i)}}function Ty(t,e,n){var i=Ur(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(Qv(t))Jv(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,n);if(r.hasEagerState=!0,r.eagerState=o,bi(o,a)){var l=e.interleaved;l===null?(r.next=r,Gh(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=Iv(t,e,r,i),n!==null&&(r=Un(),Ri(n,t,i,r),jv(n,e,i))}}function Qv(t){var e=t.alternate;return t===Ft||e!==null&&e===Ft}function Jv(t,e){so=Ru=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function jv(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,bh(t,n)}}var bu={readContext:pi,useCallback:_n,useContext:_n,useEffect:_n,useImperativeHandle:_n,useInsertionEffect:_n,useLayoutEffect:_n,useMemo:_n,useReducer:_n,useRef:_n,useState:_n,useDebugValue:_n,useDeferredValue:_n,useTransition:_n,useMutableSource:_n,useSyncExternalStore:_n,useId:_n,unstable_isNewReconciler:!1},Ay={readContext:pi,useCallback:function(t,e){return Di().memoizedState=[t,e===void 0?null:e],t},useContext:pi,useEffect:Am,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Zl(4194308,4,Xv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Zl(4194308,4,t,e)},useInsertionEffect:function(t,e){return Zl(4,2,t,e)},useMemo:function(t,e){var n=Di();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Di();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=wy.bind(null,Ft,t),[i.memoizedState,t]},useRef:function(t){var e=Di();return t={current:t},e.memoizedState=t},useState:Tm,useDebugValue:Qh,useDeferredValue:function(t){return Di().memoizedState=t},useTransition:function(){var t=Tm(!1),e=t[0];return t=Ey.bind(null,t[1]),Di().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Ft,r=Di();if(It){if(n===void 0)throw Error(_e(407));n=n()}else{if(n=e(),an===null)throw Error(_e(349));us&30||Ov(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,Am(zv.bind(null,i,s,t),[t]),i.flags|=2048,Ao(9,kv.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Di(),e=an.identifierPrefix;if(It){var n=Ji,i=Qi;n=(i&~(1<<32-Ai(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=wo++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=My++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},Ry={readContext:pi,useCallback:Yv,useContext:pi,useEffect:Zh,useImperativeHandle:qv,useInsertionEffect:Vv,useLayoutEffect:Wv,useMemo:$v,useReducer:Fc,useRef:Gv,useState:function(){return Fc(To)},useDebugValue:Qh,useDeferredValue:function(t){var e=mi();return Kv(e,$t.memoizedState,t)},useTransition:function(){var t=Fc(To)[0],e=mi().memoizedState;return[t,e]},useMutableSource:Uv,useSyncExternalStore:Fv,useId:Zv,unstable_isNewReconciler:!1},by={readContext:pi,useCallback:Yv,useContext:pi,useEffect:Zh,useImperativeHandle:qv,useInsertionEffect:Vv,useLayoutEffect:Wv,useMemo:$v,useReducer:Oc,useRef:Gv,useState:function(){return Oc(To)},useDebugValue:Qh,useDeferredValue:function(t){var e=mi();return $t===null?e.memoizedState=t:Kv(e,$t.memoizedState,t)},useTransition:function(){var t=Oc(To)[0],e=mi().memoizedState;return[t,e]},useMutableSource:Uv,useSyncExternalStore:Fv,useId:Zv,unstable_isNewReconciler:!1};function yi(t,e){if(t&&t.defaultProps){e=Ot({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function sd(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Ot({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var ec={isMounted:function(t){return(t=t._reactInternals)?ps(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Un(),r=Ur(t),s=er(i,r);s.payload=e,n!=null&&(s.callback=n),e=Dr(t,s,r),e!==null&&(Ri(e,t,r,i),$l(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Un(),r=Ur(t),s=er(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Dr(t,s,r),e!==null&&(Ri(e,t,r,i),$l(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Un(),i=Ur(t),r=er(n,i);r.tag=2,e!=null&&(r.callback=e),e=Dr(t,r,i),e!==null&&(Ri(e,t,i,n),$l(e,t,i))}};function Rm(t,e,n,i,r,s,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!_o(n,i)||!_o(r,s):!0}function e_(t,e,n){var i=!1,r=kr,s=e.contextType;return typeof s=="object"&&s!==null?s=pi(s):(r=Xn(e)?os:Cn.current,i=e.contextTypes,s=(i=i!=null)?aa(t,r):kr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=ec,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function bm(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&ec.enqueueReplaceState(e,e.state,null)}function ad(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Vh(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=pi(s):(s=Xn(e)?os:Cn.current,r.context=aa(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(sd(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&ec.enqueueReplaceState(r,r.state,null),Tu(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function ca(t,e){try{var n="",i=e;do n+=nS(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function kc(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function od(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var Cy=typeof WeakMap=="function"?WeakMap:Map;function t_(t,e,n){n=er(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Pu||(Pu=!0,vd=i),od(t,e)},n}function n_(t,e,n){n=er(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){od(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){od(t,e),typeof i!="function"&&(Nr===null?Nr=new Set([this]):Nr.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function Cm(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new Cy;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=Vy.bind(null,t,e,n),e.then(t,t))}function Pm(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Lm(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=er(-1,1),e.tag=2,Dr(n,e,1))),n.lanes|=1),t)}var Py=lr.ReactCurrentOwner,Gn=!1;function Nn(t,e,n,i){e.child=t===null?Lv(e,null,n,i):la(e,t.child,n,i)}function Im(t,e,n,i,r){n=n.render;var s=e.ref;return na(e,r),i=$h(t,e,n,i,s,r),n=Kh(),t!==null&&!Gn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,ar(t,e,r)):(It&&n&&Fh(e),e.flags|=1,Nn(t,e,i,r),e.child)}function Dm(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!sp(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,i_(t,e,s,i,r)):(t=eu(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:_o,n(a,i)&&t.ref===e.ref)return ar(t,e,r)}return e.flags|=1,t=Fr(s,i),t.ref=e.ref,t.return=e,e.child=t}function i_(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(_o(s,i)&&t.ref===e.ref)if(Gn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(Gn=!0);else return e.lanes=t.lanes,ar(t,e,r)}return ld(t,e,n,i,r)}function r_(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Tt(Zs,Qn),Qn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Tt(Zs,Qn),Qn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,Tt(Zs,Qn),Qn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,Tt(Zs,Qn),Qn|=i;return Nn(t,e,r,n),e.child}function s_(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function ld(t,e,n,i,r){var s=Xn(n)?os:Cn.current;return s=aa(e,s),na(e,r),n=$h(t,e,n,i,s,r),i=Kh(),t!==null&&!Gn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,ar(t,e,r)):(It&&i&&Fh(e),e.flags|=1,Nn(t,e,n,r),e.child)}function Nm(t,e,n,i,r){if(Xn(n)){var s=!0;Su(e)}else s=!1;if(na(e,r),e.stateNode===null)Ql(t,e),e_(e,n,i),ad(e,n,i,r),i=!0;else if(t===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,u=n.contextType;typeof u=="object"&&u!==null?u=pi(u):(u=Xn(n)?os:Cn.current,u=aa(e,u));var d=n.getDerivedStateFromProps,g=typeof d=="function"||typeof a.getSnapshotBeforeUpdate=="function";g||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==u)&&bm(e,a,i,u),Sr=!1;var f=e.memoizedState;a.state=f,Tu(e,i,a,r),l=e.memoizedState,o!==i||f!==l||Wn.current||Sr?(typeof d=="function"&&(sd(e,n,d,i),l=e.memoizedState),(o=Sr||Rm(e,n,o,i,f,l,u))?(g||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=u,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,Dv(t,e),o=e.memoizedProps,u=e.type===e.elementType?o:yi(e.type,o),a.props=u,g=e.pendingProps,f=a.context,l=n.contextType,typeof l=="object"&&l!==null?l=pi(l):(l=Xn(n)?os:Cn.current,l=aa(e,l));var v=n.getDerivedStateFromProps;(d=typeof v=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==g||f!==l)&&bm(e,a,i,l),Sr=!1,f=e.memoizedState,a.state=f,Tu(e,i,a,r);var _=e.memoizedState;o!==g||f!==_||Wn.current||Sr?(typeof v=="function"&&(sd(e,n,v,i),_=e.memoizedState),(u=Sr||Rm(e,n,u,i,f,_,l)||!1)?(d||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,_,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,_,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=_),a.props=i,a.state=_,a.context=l,i=u):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),i=!1)}return ud(t,e,n,i,s,r)}function ud(t,e,n,i,r,s){s_(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&xm(e,n,!1),ar(t,e,s);i=e.stateNode,Py.current=e;var o=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=la(e,t.child,null,s),e.child=la(e,null,o,s)):Nn(t,e,o,s),e.memoizedState=i.state,r&&xm(e,n,!0),e.child}function a_(t){var e=t.stateNode;e.pendingContext?_m(t,e.pendingContext,e.pendingContext!==e.context):e.context&&_m(t,e.context,!1),Wh(t,e.containerInfo)}function Um(t,e,n,i,r){return oa(),kh(r),e.flags|=256,Nn(t,e,n,i),e.child}var cd={dehydrated:null,treeContext:null,retryLane:0};function fd(t){return{baseLanes:t,cachePool:null,transitions:null}}function o_(t,e,n){var i=e.pendingProps,r=Nt.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=t!==null&&t.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),Tt(Nt,r&1),t===null)return id(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,t=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=ic(a,i,0,null),t=ss(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=fd(n),e.memoizedState=cd,t):Jh(e,a));if(r=t.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return Ly(t,e,a,i,o,r,n);if(s){s=i.fallback,a=e.mode,r=t.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Fr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=Fr(o,s):(s=ss(s,a,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=t.child.memoizedState,a=a===null?fd(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=t.childLanes&~n,e.memoizedState=cd,i}return s=t.child,t=s.sibling,i=Fr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Jh(t,e){return e=ic({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function il(t,e,n,i){return i!==null&&kh(i),la(e,t.child,null,n),t=Jh(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Ly(t,e,n,i,r,s,a){if(n)return e.flags&256?(e.flags&=-257,i=kc(Error(_e(422))),il(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=ic({mode:"visible",children:i.children},r,0,null),s=ss(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&la(e,t.child,null,a),e.child.memoizedState=fd(a),e.memoizedState=cd,s);if(!(e.mode&1))return il(t,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(_e(419)),i=kc(s,i,void 0),il(t,e,a,i)}if(o=(a&t.childLanes)!==0,Gn||o){if(i=an,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,sr(t,r),Ri(i,t,r,-1))}return rp(),i=kc(Error(_e(421))),il(t,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=Wy.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,ti=Ir(r.nextSibling),ni=e,It=!0,Ei=null,t!==null&&(ui[ci++]=Qi,ui[ci++]=Ji,ui[ci++]=ls,Qi=t.id,Ji=t.overflow,ls=e),e=Jh(e,i.children),e.flags|=4096,e)}function Fm(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),rd(t.return,e,n)}function zc(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function l_(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Nn(t,e,i.children,n),i=Nt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Fm(t,n,e);else if(t.tag===19)Fm(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(Tt(Nt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Au(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),zc(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Au(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}zc(e,!0,n,null,s);break;case"together":zc(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Ql(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function ar(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),cs|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(_e(153));if(e.child!==null){for(t=e.child,n=Fr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Fr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function Iy(t,e,n){switch(e.tag){case 3:a_(e),oa();break;case 5:Nv(e);break;case 1:Xn(e.type)&&Su(e);break;case 4:Wh(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Tt(Eu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Tt(Nt,Nt.current&1),e.flags|=128,null):n&e.child.childLanes?o_(t,e,n):(Tt(Nt,Nt.current&1),t=ar(t,e,n),t!==null?t.sibling:null);Tt(Nt,Nt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return l_(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Tt(Nt,Nt.current),i)break;return null;case 22:case 23:return e.lanes=0,r_(t,e,n)}return ar(t,e,n)}var u_,dd,c_,f_;u_=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};dd=function(){};c_=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,is(Hi.current);var s=null;switch(n){case"input":r=Nf(t,r),i=Nf(t,i),s=[];break;case"select":r=Ot({},r,{value:void 0}),i=Ot({},i,{value:void 0}),s=[];break;case"textarea":r=Of(t,r),i=Of(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=_u)}zf(n,i);var a;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var o=r[u];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(co.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(o=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==o&&(l!=null||o!=null))if(u==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(n||(n={}),n[a]=l[a])}else n||(s||(s=[]),s.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(co.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&bt("scroll",t),s||o===l||(s=[])):(s=s||[]).push(u,l))}n&&(s=s||[]).push("style",n);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};f_=function(t,e,n,i){n!==i&&(e.flags|=4)};function Ia(t,e){if(!It)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function xn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function Dy(t,e,n){var i=e.pendingProps;switch(Oh(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return xn(e),null;case 1:return Xn(e.type)&&xu(),xn(e),null;case 3:return i=e.stateNode,ua(),Ct(Wn),Ct(Cn),qh(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(tl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Ei!==null&&(Sd(Ei),Ei=null))),dd(t,e),xn(e),null;case 5:Xh(e);var r=is(Eo.current);if(n=e.type,t!==null&&e.stateNode!=null)c_(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(_e(166));return xn(e),null}if(t=is(Hi.current),tl(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Ui]=e,i[yo]=s,t=(e.mode&1)!==0,n){case"dialog":bt("cancel",i),bt("close",i);break;case"iframe":case"object":case"embed":bt("load",i);break;case"video":case"audio":for(r=0;r<$a.length;r++)bt($a[r],i);break;case"source":bt("error",i);break;case"img":case"image":case"link":bt("error",i),bt("load",i);break;case"details":bt("toggle",i);break;case"input":Xp(i,s),bt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},bt("invalid",i);break;case"textarea":Yp(i,s),bt("invalid",i)}zf(n,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&el(i.textContent,o,t),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&el(i.textContent,o,t),r=["children",""+o]):co.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&bt("scroll",i)}switch(n){case"input":qo(i),qp(i,s,!0);break;case"textarea":qo(i),$p(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=_u)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=zg(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[Ui]=e,t[yo]=i,u_(t,e,!1,!1),e.stateNode=t;e:{switch(a=Bf(n,i),n){case"dialog":bt("cancel",t),bt("close",t),r=i;break;case"iframe":case"object":case"embed":bt("load",t),r=i;break;case"video":case"audio":for(r=0;r<$a.length;r++)bt($a[r],t);r=i;break;case"source":bt("error",t),r=i;break;case"img":case"image":case"link":bt("error",t),bt("load",t),r=i;break;case"details":bt("toggle",t),r=i;break;case"input":Xp(t,i),r=Nf(t,i),bt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Ot({},i,{value:void 0}),bt("invalid",t);break;case"textarea":Yp(t,i),r=Of(t,i),bt("invalid",t);break;default:r=i}zf(n,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?Gg(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Bg(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&fo(t,l):typeof l=="number"&&fo(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(co.hasOwnProperty(s)?l!=null&&s==="onScroll"&&bt("scroll",t):l!=null&&Mh(t,s,l,a))}switch(n){case"input":qo(t),qp(t,i,!1);break;case"textarea":qo(t),$p(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Or(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Js(t,!!i.multiple,s,!1):i.defaultValue!=null&&Js(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=_u)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return xn(e),null;case 6:if(t&&e.stateNode!=null)f_(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(_e(166));if(n=is(Eo.current),is(Hi.current),tl(e)){if(i=e.stateNode,n=e.memoizedProps,i[Ui]=e,(s=i.nodeValue!==n)&&(t=ni,t!==null))switch(t.tag){case 3:el(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&el(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Ui]=e,e.stateNode=i}return xn(e),null;case 13:if(Ct(Nt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(It&&ti!==null&&e.mode&1&&!(e.flags&128))Cv(),oa(),e.flags|=98560,s=!1;else if(s=tl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(_e(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(_e(317));s[Ui]=e}else oa(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;xn(e),s=!1}else Ei!==null&&(Sd(Ei),Ei=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Nt.current&1?Qt===0&&(Qt=3):rp())),e.updateQueue!==null&&(e.flags|=4),xn(e),null);case 4:return ua(),dd(t,e),t===null&&xo(e.stateNode.containerInfo),xn(e),null;case 10:return Hh(e.type._context),xn(e),null;case 17:return Xn(e.type)&&xu(),xn(e),null;case 19:if(Ct(Nt),s=e.memoizedState,s===null)return xn(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)Ia(s,!1);else{if(Qt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=Au(t),a!==null){for(e.flags|=128,Ia(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,t=a.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Tt(Nt,Nt.current&1|2),e.child}t=t.sibling}s.tail!==null&&Ht()>fa&&(e.flags|=128,i=!0,Ia(s,!1),e.lanes=4194304)}else{if(!i)if(t=Au(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Ia(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!It)return xn(e),null}else 2*Ht()-s.renderingStartTime>fa&&n!==1073741824&&(e.flags|=128,i=!0,Ia(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(n=s.last,n!==null?n.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Ht(),e.sibling=null,n=Nt.current,Tt(Nt,i?n&1|2:n&1),e):(xn(e),null);case 22:case 23:return ip(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Qn&1073741824&&(xn(e),e.subtreeFlags&6&&(e.flags|=8192)):xn(e),null;case 24:return null;case 25:return null}throw Error(_e(156,e.tag))}function Ny(t,e){switch(Oh(e),e.tag){case 1:return Xn(e.type)&&xu(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ua(),Ct(Wn),Ct(Cn),qh(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Xh(e),null;case 13:if(Ct(Nt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(_e(340));oa()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Ct(Nt),null;case 4:return ua(),null;case 10:return Hh(e.type._context),null;case 22:case 23:return ip(),null;case 24:return null;default:return null}}var rl=!1,Mn=!1,Uy=typeof WeakSet=="function"?WeakSet:Set,Le=null;function Ks(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){zt(t,e,i)}else n.current=null}function hd(t,e,n){try{n()}catch(i){zt(t,e,i)}}var Om=!1;function Fy(t,e){if(Zf=mu,t=gv(),Uh(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var a=0,o=-1,l=-1,u=0,d=0,g=t,f=null;t:for(;;){for(var v;g!==n||r!==0&&g.nodeType!==3||(o=a+r),g!==s||i!==0&&g.nodeType!==3||(l=a+i),g.nodeType===3&&(a+=g.nodeValue.length),(v=g.firstChild)!==null;)f=g,g=v;for(;;){if(g===t)break t;if(f===n&&++u===r&&(o=a),f===s&&++d===i&&(l=a),(v=g.nextSibling)!==null)break;g=f,f=g.parentNode}g=v}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Qf={focusedElem:t,selectionRange:n},mu=!1,Le=e;Le!==null;)if(e=Le,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Le=t;else for(;Le!==null;){e=Le;try{var _=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var M=_.memoizedProps,p=_.memoizedState,c=e.stateNode,h=c.getSnapshotBeforeUpdate(e.elementType===e.type?M:yi(e.type,M),p);c.__reactInternalSnapshotBeforeUpdate=h}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(_e(163))}}catch(S){zt(e,e.return,S)}if(t=e.sibling,t!==null){t.return=e.return,Le=t;break}Le=e.return}return _=Om,Om=!1,_}function ao(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&hd(e,n,s)}r=r.next}while(r!==i)}}function tc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function pd(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function d_(t){var e=t.alternate;e!==null&&(t.alternate=null,d_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Ui],delete e[yo],delete e[ed],delete e[_y],delete e[xy])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function h_(t){return t.tag===5||t.tag===3||t.tag===4}function km(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||h_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function md(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=_u));else if(i!==4&&(t=t.child,t!==null))for(md(t,e,n),t=t.sibling;t!==null;)md(t,e,n),t=t.sibling}function gd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(gd(t,e,n),t=t.sibling;t!==null;)gd(t,e,n),t=t.sibling}var cn=null,Mi=!1;function dr(t,e,n){for(n=n.child;n!==null;)p_(t,e,n),n=n.sibling}function p_(t,e,n){if(Bi&&typeof Bi.onCommitFiberUnmount=="function")try{Bi.onCommitFiberUnmount(Yu,n)}catch{}switch(n.tag){case 5:Mn||Ks(n,e);case 6:var i=cn,r=Mi;cn=null,dr(t,e,n),cn=i,Mi=r,cn!==null&&(Mi?(t=cn,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):cn.removeChild(n.stateNode));break;case 18:cn!==null&&(Mi?(t=cn,n=n.stateNode,t.nodeType===8?Ic(t.parentNode,n):t.nodeType===1&&Ic(t,n),go(t)):Ic(cn,n.stateNode));break;case 4:i=cn,r=Mi,cn=n.stateNode.containerInfo,Mi=!0,dr(t,e,n),cn=i,Mi=r;break;case 0:case 11:case 14:case 15:if(!Mn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&hd(n,e,a),r=r.next}while(r!==i)}dr(t,e,n);break;case 1:if(!Mn&&(Ks(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(o){zt(n,e,o)}dr(t,e,n);break;case 21:dr(t,e,n);break;case 22:n.mode&1?(Mn=(i=Mn)||n.memoizedState!==null,dr(t,e,n),Mn=i):dr(t,e,n);break;default:dr(t,e,n)}}function zm(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new Uy),e.forEach(function(i){var r=Xy.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function vi(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:cn=o.stateNode,Mi=!1;break e;case 3:cn=o.stateNode.containerInfo,Mi=!0;break e;case 4:cn=o.stateNode.containerInfo,Mi=!0;break e}o=o.return}if(cn===null)throw Error(_e(160));p_(s,a,r),cn=null,Mi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){zt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)m_(e,t),e=e.sibling}function m_(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(vi(e,t),Ci(t),i&4){try{ao(3,t,t.return),tc(3,t)}catch(M){zt(t,t.return,M)}try{ao(5,t,t.return)}catch(M){zt(t,t.return,M)}}break;case 1:vi(e,t),Ci(t),i&512&&n!==null&&Ks(n,n.return);break;case 5:if(vi(e,t),Ci(t),i&512&&n!==null&&Ks(n,n.return),t.flags&32){var r=t.stateNode;try{fo(r,"")}catch(M){zt(t,t.return,M)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,a=n!==null?n.memoizedProps:s,o=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&Og(r,s),Bf(o,a);var u=Bf(o,s);for(a=0;a<l.length;a+=2){var d=l[a],g=l[a+1];d==="style"?Gg(r,g):d==="dangerouslySetInnerHTML"?Bg(r,g):d==="children"?fo(r,g):Mh(r,d,g,u)}switch(o){case"input":Uf(r,s);break;case"textarea":kg(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var v=s.value;v!=null?Js(r,!!s.multiple,v,!1):f!==!!s.multiple&&(s.defaultValue!=null?Js(r,!!s.multiple,s.defaultValue,!0):Js(r,!!s.multiple,s.multiple?[]:"",!1))}r[yo]=s}catch(M){zt(t,t.return,M)}}break;case 6:if(vi(e,t),Ci(t),i&4){if(t.stateNode===null)throw Error(_e(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(M){zt(t,t.return,M)}}break;case 3:if(vi(e,t),Ci(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{go(e.containerInfo)}catch(M){zt(t,t.return,M)}break;case 4:vi(e,t),Ci(t);break;case 13:vi(e,t),Ci(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(tp=Ht())),i&4&&zm(t);break;case 22:if(d=n!==null&&n.memoizedState!==null,t.mode&1?(Mn=(u=Mn)||d,vi(e,t),Mn=u):vi(e,t),Ci(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!d&&t.mode&1)for(Le=t,d=t.child;d!==null;){for(g=Le=d;Le!==null;){switch(f=Le,v=f.child,f.tag){case 0:case 11:case 14:case 15:ao(4,f,f.return);break;case 1:Ks(f,f.return);var _=f.stateNode;if(typeof _.componentWillUnmount=="function"){i=f,n=f.return;try{e=i,_.props=e.memoizedProps,_.state=e.memoizedState,_.componentWillUnmount()}catch(M){zt(i,n,M)}}break;case 5:Ks(f,f.return);break;case 22:if(f.memoizedState!==null){Hm(g);continue}}v!==null?(v.return=f,Le=v):Hm(g)}d=d.sibling}e:for(d=null,g=t;;){if(g.tag===5){if(d===null){d=g;try{r=g.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=g.stateNode,l=g.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=Hg("display",a))}catch(M){zt(t,t.return,M)}}}else if(g.tag===6){if(d===null)try{g.stateNode.nodeValue=u?"":g.memoizedProps}catch(M){zt(t,t.return,M)}}else if((g.tag!==22&&g.tag!==23||g.memoizedState===null||g===t)&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===t)break e;for(;g.sibling===null;){if(g.return===null||g.return===t)break e;d===g&&(d=null),g=g.return}d===g&&(d=null),g.sibling.return=g.return,g=g.sibling}}break;case 19:vi(e,t),Ci(t),i&4&&zm(t);break;case 21:break;default:vi(e,t),Ci(t)}}function Ci(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(h_(n)){var i=n;break e}n=n.return}throw Error(_e(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(fo(r,""),i.flags&=-33);var s=km(t);gd(t,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=km(t);md(t,o,a);break;default:throw Error(_e(161))}}catch(l){zt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function Oy(t,e,n){Le=t,g_(t)}function g_(t,e,n){for(var i=(t.mode&1)!==0;Le!==null;){var r=Le,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||rl;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||Mn;o=rl;var u=Mn;if(rl=a,(Mn=l)&&!u)for(Le=r;Le!==null;)a=Le,l=a.child,a.tag===22&&a.memoizedState!==null?Gm(r):l!==null?(l.return=a,Le=l):Gm(r);for(;s!==null;)Le=s,g_(s),s=s.sibling;Le=r,rl=o,Mn=u}Bm(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Le=s):Bm(t)}}function Bm(t){for(;Le!==null;){var e=Le;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Mn||tc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Mn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:yi(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&wm(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}wm(e,a,n)}break;case 5:var o=e.stateNode;if(n===null&&e.flags&4){n=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var d=u.memoizedState;if(d!==null){var g=d.dehydrated;g!==null&&go(g)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(_e(163))}Mn||e.flags&512&&pd(e)}catch(f){zt(e,e.return,f)}}if(e===t){Le=null;break}if(n=e.sibling,n!==null){n.return=e.return,Le=n;break}Le=e.return}}function Hm(t){for(;Le!==null;){var e=Le;if(e===t){Le=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Le=n;break}Le=e.return}}function Gm(t){for(;Le!==null;){var e=Le;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{tc(4,e)}catch(l){zt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){zt(e,r,l)}}var s=e.return;try{pd(e)}catch(l){zt(e,s,l)}break;case 5:var a=e.return;try{pd(e)}catch(l){zt(e,a,l)}}}catch(l){zt(e,e.return,l)}if(e===t){Le=null;break}var o=e.sibling;if(o!==null){o.return=e.return,Le=o;break}Le=e.return}}var ky=Math.ceil,Cu=lr.ReactCurrentDispatcher,jh=lr.ReactCurrentOwner,hi=lr.ReactCurrentBatchConfig,pt=0,an=null,Yt=null,dn=0,Qn=0,Zs=Gr(0),Qt=0,Ro=null,cs=0,nc=0,ep=0,oo=null,Bn=null,tp=0,fa=1/0,Ki=null,Pu=!1,vd=null,Nr=null,sl=!1,Ar=null,Lu=0,lo=0,_d=null,Jl=-1,jl=0;function Un(){return pt&6?Ht():Jl!==-1?Jl:Jl=Ht()}function Ur(t){return t.mode&1?pt&2&&dn!==0?dn&-dn:yy.transition!==null?(jl===0&&(jl=ev()),jl):(t=St,t!==0||(t=window.event,t=t===void 0?16:ov(t.type)),t):1}function Ri(t,e,n,i){if(50<lo)throw lo=0,_d=null,Error(_e(185));Fo(t,n,i),(!(pt&2)||t!==an)&&(t===an&&(!(pt&2)&&(nc|=n),Qt===4&&Er(t,dn)),qn(t,i),n===1&&pt===0&&!(e.mode&1)&&(fa=Ht()+500,Ju&&Vr()))}function qn(t,e){var n=t.callbackNode;yS(t,e);var i=pu(t,t===an?dn:0);if(i===0)n!==null&&Qp(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Qp(n),e===1)t.tag===0?Sy(Vm.bind(null,t)):Av(Vm.bind(null,t)),gy(function(){!(pt&6)&&Vr()}),n=null;else{switch(tv(i)){case 1:n=Rh;break;case 4:n=Jg;break;case 16:n=hu;break;case 536870912:n=jg;break;default:n=hu}n=w_(n,v_.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function v_(t,e){if(Jl=-1,jl=0,pt&6)throw Error(_e(327));var n=t.callbackNode;if(ia()&&t.callbackNode!==n)return null;var i=pu(t,t===an?dn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Iu(t,i);else{e=i;var r=pt;pt|=2;var s=x_();(an!==t||dn!==e)&&(Ki=null,fa=Ht()+500,rs(t,e));do try{Hy();break}catch(o){__(t,o)}while(!0);Bh(),Cu.current=s,pt=r,Yt!==null?e=0:(an=null,dn=0,e=Qt)}if(e!==0){if(e===2&&(r=Xf(t),r!==0&&(i=r,e=xd(t,r))),e===1)throw n=Ro,rs(t,0),Er(t,i),qn(t,Ht()),n;if(e===6)Er(t,i);else{if(r=t.current.alternate,!(i&30)&&!zy(r)&&(e=Iu(t,i),e===2&&(s=Xf(t),s!==0&&(i=s,e=xd(t,s))),e===1))throw n=Ro,rs(t,0),Er(t,i),qn(t,Ht()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(_e(345));case 2:es(t,Bn,Ki);break;case 3:if(Er(t,i),(i&130023424)===i&&(e=tp+500-Ht(),10<e)){if(pu(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Un(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=jf(es.bind(null,t,Bn,Ki),e);break}es(t,Bn,Ki);break;case 4:if(Er(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var a=31-Ai(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=Ht()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*ky(i/1960))-i,10<i){t.timeoutHandle=jf(es.bind(null,t,Bn,Ki),i);break}es(t,Bn,Ki);break;case 5:es(t,Bn,Ki);break;default:throw Error(_e(329))}}}return qn(t,Ht()),t.callbackNode===n?v_.bind(null,t):null}function xd(t,e){var n=oo;return t.current.memoizedState.isDehydrated&&(rs(t,e).flags|=256),t=Iu(t,e),t!==2&&(e=Bn,Bn=n,e!==null&&Sd(e)),t}function Sd(t){Bn===null?Bn=t:Bn.push.apply(Bn,t)}function zy(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!bi(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Er(t,e){for(e&=~ep,e&=~nc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Ai(e),i=1<<n;t[n]=-1,e&=~i}}function Vm(t){if(pt&6)throw Error(_e(327));ia();var e=pu(t,0);if(!(e&1))return qn(t,Ht()),null;var n=Iu(t,e);if(t.tag!==0&&n===2){var i=Xf(t);i!==0&&(e=i,n=xd(t,i))}if(n===1)throw n=Ro,rs(t,0),Er(t,e),qn(t,Ht()),n;if(n===6)throw Error(_e(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,es(t,Bn,Ki),qn(t,Ht()),null}function np(t,e){var n=pt;pt|=1;try{return t(e)}finally{pt=n,pt===0&&(fa=Ht()+500,Ju&&Vr())}}function fs(t){Ar!==null&&Ar.tag===0&&!(pt&6)&&ia();var e=pt;pt|=1;var n=hi.transition,i=St;try{if(hi.transition=null,St=1,t)return t()}finally{St=i,hi.transition=n,pt=e,!(pt&6)&&Vr()}}function ip(){Qn=Zs.current,Ct(Zs)}function rs(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,my(n)),Yt!==null)for(n=Yt.return;n!==null;){var i=n;switch(Oh(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&xu();break;case 3:ua(),Ct(Wn),Ct(Cn),qh();break;case 5:Xh(i);break;case 4:ua();break;case 13:Ct(Nt);break;case 19:Ct(Nt);break;case 10:Hh(i.type._context);break;case 22:case 23:ip()}n=n.return}if(an=t,Yt=t=Fr(t.current,null),dn=Qn=e,Qt=0,Ro=null,ep=nc=cs=0,Bn=oo=null,ns!==null){for(e=0;e<ns.length;e++)if(n=ns[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}n.pending=i}ns=null}return t}function __(t,e){do{var n=Yt;try{if(Bh(),Kl.current=bu,Ru){for(var i=Ft.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Ru=!1}if(us=0,sn=$t=Ft=null,so=!1,wo=0,jh.current=null,n===null||n.return===null){Qt=1,Ro=e,Yt=null;break}e:{var s=t,a=n.return,o=n,l=e;if(e=dn,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,d=o,g=d.tag;if(!(d.mode&1)&&(g===0||g===11||g===15)){var f=d.alternate;f?(d.updateQueue=f.updateQueue,d.memoizedState=f.memoizedState,d.lanes=f.lanes):(d.updateQueue=null,d.memoizedState=null)}var v=Pm(a);if(v!==null){v.flags&=-257,Lm(v,a,o,s,e),v.mode&1&&Cm(s,u,e),e=v,l=u;var _=e.updateQueue;if(_===null){var M=new Set;M.add(l),e.updateQueue=M}else _.add(l);break e}else{if(!(e&1)){Cm(s,u,e),rp();break e}l=Error(_e(426))}}else if(It&&o.mode&1){var p=Pm(a);if(p!==null){!(p.flags&65536)&&(p.flags|=256),Lm(p,a,o,s,e),kh(ca(l,o));break e}}s=l=ca(l,o),Qt!==4&&(Qt=2),oo===null?oo=[s]:oo.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var c=t_(s,l,e);Em(s,c);break e;case 1:o=l;var h=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof h.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(Nr===null||!Nr.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=n_(s,o,e);Em(s,S);break e}}s=s.return}while(s!==null)}y_(n)}catch(w){e=w,Yt===n&&n!==null&&(Yt=n=n.return);continue}break}while(!0)}function x_(){var t=Cu.current;return Cu.current=bu,t===null?bu:t}function rp(){(Qt===0||Qt===3||Qt===2)&&(Qt=4),an===null||!(cs&268435455)&&!(nc&268435455)||Er(an,dn)}function Iu(t,e){var n=pt;pt|=2;var i=x_();(an!==t||dn!==e)&&(Ki=null,rs(t,e));do try{By();break}catch(r){__(t,r)}while(!0);if(Bh(),pt=n,Cu.current=i,Yt!==null)throw Error(_e(261));return an=null,dn=0,Qt}function By(){for(;Yt!==null;)S_(Yt)}function Hy(){for(;Yt!==null&&!dS();)S_(Yt)}function S_(t){var e=E_(t.alternate,t,Qn);t.memoizedProps=t.pendingProps,e===null?y_(t):Yt=e,jh.current=null}function y_(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=Ny(n,e),n!==null){n.flags&=32767,Yt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Qt=6,Yt=null;return}}else if(n=Dy(n,e,Qn),n!==null){Yt=n;return}if(e=e.sibling,e!==null){Yt=e;return}Yt=e=t}while(e!==null);Qt===0&&(Qt=5)}function es(t,e,n){var i=St,r=hi.transition;try{hi.transition=null,St=1,Gy(t,e,n,i)}finally{hi.transition=r,St=i}return null}function Gy(t,e,n,i){do ia();while(Ar!==null);if(pt&6)throw Error(_e(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(_e(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(MS(t,s),t===an&&(Yt=an=null,dn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||sl||(sl=!0,w_(hu,function(){return ia(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=hi.transition,hi.transition=null;var a=St;St=1;var o=pt;pt|=4,jh.current=null,Fy(t,n),m_(n,t),ly(Qf),mu=!!Zf,Qf=Zf=null,t.current=n,Oy(n),hS(),pt=o,St=a,hi.transition=s}else t.current=n;if(sl&&(sl=!1,Ar=t,Lu=r),s=t.pendingLanes,s===0&&(Nr=null),gS(n.stateNode),qn(t,Ht()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Pu)throw Pu=!1,t=vd,vd=null,t;return Lu&1&&t.tag!==0&&ia(),s=t.pendingLanes,s&1?t===_d?lo++:(lo=0,_d=t):lo=0,Vr(),null}function ia(){if(Ar!==null){var t=tv(Lu),e=hi.transition,n=St;try{if(hi.transition=null,St=16>t?16:t,Ar===null)var i=!1;else{if(t=Ar,Ar=null,Lu=0,pt&6)throw Error(_e(331));var r=pt;for(pt|=4,Le=t.current;Le!==null;){var s=Le,a=s.child;if(Le.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var u=o[l];for(Le=u;Le!==null;){var d=Le;switch(d.tag){case 0:case 11:case 15:ao(8,d,s)}var g=d.child;if(g!==null)g.return=d,Le=g;else for(;Le!==null;){d=Le;var f=d.sibling,v=d.return;if(d_(d),d===u){Le=null;break}if(f!==null){f.return=v,Le=f;break}Le=v}}}var _=s.alternate;if(_!==null){var M=_.child;if(M!==null){_.child=null;do{var p=M.sibling;M.sibling=null,M=p}while(M!==null)}}Le=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,Le=a;else e:for(;Le!==null;){if(s=Le,s.flags&2048)switch(s.tag){case 0:case 11:case 15:ao(9,s,s.return)}var c=s.sibling;if(c!==null){c.return=s.return,Le=c;break e}Le=s.return}}var h=t.current;for(Le=h;Le!==null;){a=Le;var x=a.child;if(a.subtreeFlags&2064&&x!==null)x.return=a,Le=x;else e:for(a=h;Le!==null;){if(o=Le,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:tc(9,o)}}catch(w){zt(o,o.return,w)}if(o===a){Le=null;break e}var S=o.sibling;if(S!==null){S.return=o.return,Le=S;break e}Le=o.return}}if(pt=r,Vr(),Bi&&typeof Bi.onPostCommitFiberRoot=="function")try{Bi.onPostCommitFiberRoot(Yu,t)}catch{}i=!0}return i}finally{St=n,hi.transition=e}}return!1}function Wm(t,e,n){e=ca(n,e),e=t_(t,e,1),t=Dr(t,e,1),e=Un(),t!==null&&(Fo(t,1,e),qn(t,e))}function zt(t,e,n){if(t.tag===3)Wm(t,t,n);else for(;e!==null;){if(e.tag===3){Wm(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Nr===null||!Nr.has(i))){t=ca(n,t),t=n_(e,t,1),e=Dr(e,t,1),t=Un(),e!==null&&(Fo(e,1,t),qn(e,t));break}}e=e.return}}function Vy(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Un(),t.pingedLanes|=t.suspendedLanes&n,an===t&&(dn&n)===n&&(Qt===4||Qt===3&&(dn&130023424)===dn&&500>Ht()-tp?rs(t,0):ep|=n),qn(t,e)}function M_(t,e){e===0&&(t.mode&1?(e=Ko,Ko<<=1,!(Ko&130023424)&&(Ko=4194304)):e=1);var n=Un();t=sr(t,e),t!==null&&(Fo(t,e,n),qn(t,n))}function Wy(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),M_(t,n)}function Xy(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(_e(314))}i!==null&&i.delete(e),M_(t,n)}var E_;E_=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Wn.current)Gn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Gn=!1,Iy(t,e,n);Gn=!!(t.flags&131072)}else Gn=!1,It&&e.flags&1048576&&Rv(e,Mu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Ql(t,e),t=e.pendingProps;var r=aa(e,Cn.current);na(e,n),r=$h(null,e,i,t,r,n);var s=Kh();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Xn(i)?(s=!0,Su(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Vh(e),r.updater=ec,e.stateNode=r,r._reactInternals=e,ad(e,i,t,n),e=ud(null,e,i,!0,s,n)):(e.tag=0,It&&s&&Fh(e),Nn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Ql(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=Yy(i),t=yi(i,t),r){case 0:e=ld(null,e,i,t,n);break e;case 1:e=Nm(null,e,i,t,n);break e;case 11:e=Im(null,e,i,t,n);break e;case 14:e=Dm(null,e,i,yi(i.type,t),n);break e}throw Error(_e(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:yi(i,r),ld(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:yi(i,r),Nm(t,e,i,r,n);case 3:e:{if(a_(e),t===null)throw Error(_e(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Dv(t,e),Tu(e,i,null,n);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=ca(Error(_e(423)),e),e=Um(t,e,i,n,r);break e}else if(i!==r){r=ca(Error(_e(424)),e),e=Um(t,e,i,n,r);break e}else for(ti=Ir(e.stateNode.containerInfo.firstChild),ni=e,It=!0,Ei=null,n=Lv(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(oa(),i===r){e=ar(t,e,n);break e}Nn(t,e,i,n)}e=e.child}return e;case 5:return Nv(e),t===null&&id(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,a=r.children,Jf(i,r)?a=null:s!==null&&Jf(i,s)&&(e.flags|=32),s_(t,e),Nn(t,e,a,n),e.child;case 6:return t===null&&id(e),null;case 13:return o_(t,e,n);case 4:return Wh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=la(e,null,i,n):Nn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:yi(i,r),Im(t,e,i,r,n);case 7:return Nn(t,e,e.pendingProps,n),e.child;case 8:return Nn(t,e,e.pendingProps.children,n),e.child;case 12:return Nn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,Tt(Eu,i._currentValue),i._currentValue=a,s!==null)if(bi(s.value,a)){if(s.children===r.children&&!Wn.current){e=ar(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=er(-1,n&-n),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var d=u.pending;d===null?l.next=l:(l.next=d.next,d.next=l),u.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),rd(s.return,n,e),o.lanes|=n;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(_e(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),rd(a,n,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}Nn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,na(e,n),r=pi(r),i=i(r),e.flags|=1,Nn(t,e,i,n),e.child;case 14:return i=e.type,r=yi(i,e.pendingProps),r=yi(i.type,r),Dm(t,e,i,r,n);case 15:return i_(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:yi(i,r),Ql(t,e),e.tag=1,Xn(i)?(t=!0,Su(e)):t=!1,na(e,n),e_(e,i,r),ad(e,i,r,n),ud(null,e,i,!0,t,n);case 19:return l_(t,e,n);case 22:return r_(t,e,n)}throw Error(_e(156,e.tag))};function w_(t,e){return Qg(t,e)}function qy(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function di(t,e,n,i){return new qy(t,e,n,i)}function sp(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Yy(t){if(typeof t=="function")return sp(t)?1:0;if(t!=null){if(t=t.$$typeof,t===wh)return 11;if(t===Th)return 14}return 2}function Fr(t,e){var n=t.alternate;return n===null?(n=di(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function eu(t,e,n,i,r,s){var a=2;if(i=t,typeof t=="function")sp(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case Bs:return ss(n.children,r,s,e);case Eh:a=8,r|=8;break;case Pf:return t=di(12,n,e,r|2),t.elementType=Pf,t.lanes=s,t;case Lf:return t=di(13,n,e,r),t.elementType=Lf,t.lanes=s,t;case If:return t=di(19,n,e,r),t.elementType=If,t.lanes=s,t;case Ng:return ic(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Ig:a=10;break e;case Dg:a=9;break e;case wh:a=11;break e;case Th:a=14;break e;case xr:a=16,i=null;break e}throw Error(_e(130,t==null?t:typeof t,""))}return e=di(a,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function ss(t,e,n,i){return t=di(7,t,i,e),t.lanes=n,t}function ic(t,e,n,i){return t=di(22,t,i,e),t.elementType=Ng,t.lanes=n,t.stateNode={isHidden:!1},t}function Bc(t,e,n){return t=di(6,t,null,e),t.lanes=n,t}function Hc(t,e,n){return e=di(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function $y(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=yc(0),this.expirationTimes=yc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=yc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function ap(t,e,n,i,r,s,a,o,l){return t=new $y(t,e,n,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=di(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Vh(s),t}function Ky(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:zs,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function T_(t){if(!t)return kr;t=t._reactInternals;e:{if(ps(t)!==t||t.tag!==1)throw Error(_e(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Xn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(_e(171))}if(t.tag===1){var n=t.type;if(Xn(n))return Tv(t,n,e)}return e}function A_(t,e,n,i,r,s,a,o,l){return t=ap(n,i,!0,t,r,s,a,o,l),t.context=T_(null),n=t.current,i=Un(),r=Ur(n),s=er(i,r),s.callback=e??null,Dr(n,s,r),t.current.lanes=r,Fo(t,r,i),qn(t,i),t}function rc(t,e,n,i){var r=e.current,s=Un(),a=Ur(r);return n=T_(n),e.context===null?e.context=n:e.pendingContext=n,e=er(s,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Dr(r,e,a),t!==null&&(Ri(t,r,a,s),$l(t,r,a)),a}function Du(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Xm(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function op(t,e){Xm(t,e),(t=t.alternate)&&Xm(t,e)}function Zy(){return null}var R_=typeof reportError=="function"?reportError:function(t){console.error(t)};function lp(t){this._internalRoot=t}sc.prototype.render=lp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(_e(409));rc(t,e,null,null)};sc.prototype.unmount=lp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;fs(function(){rc(null,t,null,null)}),e[rr]=null}};function sc(t){this._internalRoot=t}sc.prototype.unstable_scheduleHydration=function(t){if(t){var e=rv();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Mr.length&&e!==0&&e<Mr[n].priority;n++);Mr.splice(n,0,t),n===0&&av(t)}};function up(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function ac(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function qm(){}function Qy(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=Du(a);s.call(u)}}var a=A_(e,i,t,0,null,!1,!1,"",qm);return t._reactRootContainer=a,t[rr]=a.current,xo(t.nodeType===8?t.parentNode:t),fs(),a}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var u=Du(l);o.call(u)}}var l=ap(t,0,!1,null,null,!1,!1,"",qm);return t._reactRootContainer=l,t[rr]=l.current,xo(t.nodeType===8?t.parentNode:t),fs(function(){rc(e,l,n,i)}),l}function oc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=Du(a);o.call(l)}}rc(e,a,t,r)}else a=Qy(n,e,t,r,i);return Du(a)}nv=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Ya(e.pendingLanes);n!==0&&(bh(e,n|1),qn(e,Ht()),!(pt&6)&&(fa=Ht()+500,Vr()))}break;case 13:fs(function(){var i=sr(t,1);if(i!==null){var r=Un();Ri(i,t,1,r)}}),op(t,1)}};Ch=function(t){if(t.tag===13){var e=sr(t,134217728);if(e!==null){var n=Un();Ri(e,t,134217728,n)}op(t,134217728)}};iv=function(t){if(t.tag===13){var e=Ur(t),n=sr(t,e);if(n!==null){var i=Un();Ri(n,t,e,i)}op(t,e)}};rv=function(){return St};sv=function(t,e){var n=St;try{return St=t,e()}finally{St=n}};Gf=function(t,e,n){switch(e){case"input":if(Uf(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Qu(i);if(!r)throw Error(_e(90));Fg(i),Uf(i,r)}}}break;case"textarea":kg(t,n);break;case"select":e=n.value,e!=null&&Js(t,!!n.multiple,e,!1)}};Xg=np;qg=fs;var Jy={usingClientEntryPoint:!1,Events:[ko,Ws,Qu,Vg,Wg,np]},Da={findFiberByHostInstance:ts,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},jy={bundleType:Da.bundleType,version:Da.version,rendererPackageName:Da.rendererPackageName,rendererConfig:Da.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:lr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Kg(t),t===null?null:t.stateNode},findFiberByHostInstance:Da.findFiberByHostInstance||Zy,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var al=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!al.isDisabled&&al.supportsFiber)try{Yu=al.inject(jy),Bi=al}catch{}}ri.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Jy;ri.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!up(e))throw Error(_e(200));return Ky(t,e,null,n)};ri.createRoot=function(t,e){if(!up(t))throw Error(_e(299));var n=!1,i="",r=R_;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=ap(t,1,!1,null,null,n,!1,i,r),t[rr]=e.current,xo(t.nodeType===8?t.parentNode:t),new lp(e)};ri.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(_e(188)):(t=Object.keys(t).join(","),Error(_e(268,t)));return t=Kg(e),t=t===null?null:t.stateNode,t};ri.flushSync=function(t){return fs(t)};ri.hydrate=function(t,e,n){if(!ac(e))throw Error(_e(200));return oc(null,t,e,!0,n)};ri.hydrateRoot=function(t,e,n){if(!up(t))throw Error(_e(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",a=R_;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=A_(e,null,t,1,n??null,r,!1,s,a),t[rr]=e.current,xo(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new sc(e)};ri.render=function(t,e,n){if(!ac(e))throw Error(_e(200));return oc(null,t,e,!1,n)};ri.unmountComponentAtNode=function(t){if(!ac(t))throw Error(_e(40));return t._reactRootContainer?(fs(function(){oc(null,null,t,!1,function(){t._reactRootContainer=null,t[rr]=null})}),!0):!1};ri.unstable_batchedUpdates=np;ri.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!ac(n))throw Error(_e(200));if(t==null||t._reactInternals===void 0)throw Error(_e(38));return oc(t,e,n,!1,i)};ri.version="18.3.1-next-f1338f8080-20240426";function b_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(b_)}catch(t){console.error(t)}}b_(),bg.exports=ri;var eM=bg.exports,C_,Ym=eM;C_=Ym.createRoot,Ym.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const cp="187",tM=0,$m=1,nM=2,tu=1,P_=2,Ka=3,or=0,Rn=1,Fi=2,as=0,uo=1,En=2,Km=3,Zm=4,iM=5,ks=100,rM=101,sM=102,aM=103,oM=104,lM=200,uM=201,cM=202,fM=203,L_=204,I_=205,dM=206,hM=207,pM=208,mM=209,gM=210,vM=211,_M=212,xM=213,SM=214,yd=0,Md=1,Ed=2,bo=3,wd=4,Td=5,Ad=6,Rd=7,D_=0,yM=1,MM=2,tr=0,fp=1,dp=2,hp=3,lc=4,pp=5,mp=6,gp=7,N_=300,da=301,Co=302,Gc=303,Vc=304,Nu=1e3,ji=1001,bd=1002,fn=1003,EM=1004,ol=1005,Vn=1006,Wc=1007,Rr=1008,ei=1009,U_=1010,F_=1011,Po=1012,vp=1013,Gi=1014,ki=1015,Fn=1016,_p=1017,xp=1018,ha=1020,O_=35902,k_=35899,z_=1021,B_=1022,zi=1023,zr=1026,br=1027,H_=1028,Sp=1029,ds=1030,yp=1031,Mp=1033,nu=33776,iu=33777,ru=33778,su=33779,Cd=35840,Pd=35841,Ld=35842,Id=35843,Dd=36196,Nd=37492,Ud=37496,Fd=37488,Od=37489,Uu=37490,kd=37491,zd=37808,Bd=37809,Hd=37810,Gd=37811,Vd=37812,Wd=37813,Xd=37814,qd=37815,Yd=37816,$d=37817,Kd=37818,Zd=37819,Qd=37820,Jd=37821,jd=36492,eh=36494,th=36495,nh=36283,ih=36284,Fu=36285,rh=36286,wM=3200,sh=0,TM=1,wr="",Jn="srgb",Ou="srgb-linear",ku="linear",xt="srgb",Xc=7680,AM=519,RM=512,bM=513,CM=514,G_=515,PM=516,LM=517,V_=518,W_=519,X_=35044,au=35048,Qm="300 es",Ti=2e3,Lo=2001;function IM(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function zu(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function DM(){const t=zu("canvas");return t.style.display="block",t}const Jm={};function Bu(...t){const e="THREE."+t.shift();console.log(e,...t)}function q_(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Ye(...t){t=q_(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function gt(...t){t=q_(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function ou(...t){const e=t.join(" ");e in Jm||(Jm[e]=!0,Ye(...t))}function NM(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const UM={[yd]:yd,[Ed]:Ad,[wd]:wd,[bo]:Td,[Md]:Md,[Ad]:Ed,[Rd]:Rd,[Td]:bo};class ms{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qc=Math.PI/180,ah=180/Math.PI;function gs(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[t&255]+Sn[t>>8&255]+Sn[t>>16&255]+Sn[t>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[n&63|128]+Sn[n>>8&255]+"-"+Sn[n>>16&255]+Sn[n>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function ft(t,e,n){return Math.max(e,Math.min(n,t))}function FM(t,e){return(t%e+e)%e}function Yc(t,e,n){return(1-n)*t+n*e}function OM(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function uc(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Y_(t,e){if(e.constructor===Float32Array)return t;const n=uc(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function $_(t,e){if(e.constructor===Float32Array)return t;const n=uc(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const Dp=class Dp{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=ft(this.x,e.x,n.x),this.y=ft(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=ft(this.x,e,n),this.y=ft(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Dp.prototype.isVector2=!0;let ke=Dp;class Wr{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],u=i[r+1],d=i[r+2],g=i[r+3],f=s[a+0],v=s[a+1],_=s[a+2],M=s[a+3];if(g!==M||l!==f||u!==v||d!==_){let p=l*f+u*v+d*_+g*M;p<0&&(f=-f,v=-v,_=-_,M=-M,p=-p);let c=1-o;if(p<.9995){const h=Math.acos(p),x=Math.sin(h);c=Math.sin(c*h)/x,o=Math.sin(o*h)/x,l=l*c+f*o,u=u*c+v*o,d=d*c+_*o,g=g*c+M*o}else{l=l*c+f*o,u=u*c+v*o,d=d*c+_*o,g=g*c+M*o;const h=1/Math.sqrt(l*l+u*u+d*d+g*g);l*=h,u*=h,d*=h,g*=h}}e[n]=l,e[n+1]=u,e[n+2]=d,e[n+3]=g}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],l=i[r+1],u=i[r+2],d=i[r+3],g=s[a],f=s[a+1],v=s[a+2],_=s[a+3];return e[n]=o*_+d*g+l*v-u*f,e[n+1]=l*_+d*f+u*g-o*v,e[n+2]=u*_+d*v+o*f-l*g,e[n+3]=d*_-o*g-l*f-u*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(i/2),d=o(r/2),g=o(s/2),f=l(i/2),v=l(r/2),_=l(s/2);switch(a){case"XYZ":this._x=f*d*g+u*v*_,this._y=u*v*g-f*d*_,this._z=u*d*_+f*v*g,this._w=u*d*g-f*v*_;break;case"YXZ":this._x=f*d*g+u*v*_,this._y=u*v*g-f*d*_,this._z=u*d*_-f*v*g,this._w=u*d*g+f*v*_;break;case"ZXY":this._x=f*d*g-u*v*_,this._y=u*v*g+f*d*_,this._z=u*d*_+f*v*g,this._w=u*d*g-f*v*_;break;case"ZYX":this._x=f*d*g-u*v*_,this._y=u*v*g+f*d*_,this._z=u*d*_-f*v*g,this._w=u*d*g+f*v*_;break;case"YZX":this._x=f*d*g+u*v*_,this._y=u*v*g+f*d*_,this._z=u*d*_-f*v*g,this._w=u*d*g-f*v*_;break;case"XZY":this._x=f*d*g-u*v*_,this._y=u*v*g-f*d*_,this._z=u*d*_+f*v*g,this._w=u*d*g+f*v*_;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],u=n[2],d=n[6],g=n[10],f=i+o+g;if(f>0){const v=.5/Math.sqrt(f+1);this._w=.25/v,this._x=(d-l)*v,this._y=(s-u)*v,this._z=(a-r)*v}else if(i>o&&i>g){const v=2*Math.sqrt(1+i-o-g);this._w=(d-l)/v,this._x=.25*v,this._y=(r+a)/v,this._z=(s+u)/v}else if(o>g){const v=2*Math.sqrt(1+o-i-g);this._w=(s-u)/v,this._x=(r+a)/v,this._y=.25*v,this._z=(l+d)/v}else{const v=2*Math.sqrt(1+g-i-o);this._w=(a-r)/v,this._x=(s+u)/v,this._y=(l+d)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,u=n._z,d=n._w;return this._x=i*d+a*o+r*u-s*l,this._y=r*d+a*l+s*o-i*u,this._z=s*d+a*u+i*l-r*o,this._w=a*d-i*o-r*l-s*u,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-n;if(o<.9995){const u=Math.acos(o),d=Math.sin(u);l=Math.sin(l*u)/d,n=Math.sin(n*u)/d,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Np=class Np{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(jm.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(jm.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*r-o*i),d=2*(o*n-s*r),g=2*(s*i-a*n);return this.x=n+l*u+a*g-o*d,this.y=i+l*d+o*u-s*g,this.z=r+l*g+s*d-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=ft(this.x,e.x,n.x),this.y=ft(this.y,e.y,n.y),this.z=ft(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=ft(this.x,e,n),this.y=ft(this.y,e,n),this.z=ft(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return $c.copy(this).projectOnVector(e),this.sub($c)}reflect(e){return this.sub($c.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Np.prototype.isVector3=!0;let z=Np;const $c=new z,jm=new Wr,Up=class Up{constructor(e,n,i,r,s,a,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,u)}set(e,n,i,r,s,a,o,l,u){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=n,d[4]=s,d[5]=l,d[6]=i,d[7]=a,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],u=i[1],d=i[4],g=i[7],f=i[2],v=i[5],_=i[8],M=r[0],p=r[3],c=r[6],h=r[1],x=r[4],S=r[7],w=r[2],T=r[5],m=r[8];return s[0]=a*M+o*h+l*w,s[3]=a*p+o*x+l*T,s[6]=a*c+o*S+l*m,s[1]=u*M+d*h+g*w,s[4]=u*p+d*x+g*T,s[7]=u*c+d*S+g*m,s[2]=f*M+v*h+_*w,s[5]=f*p+v*x+_*T,s[8]=f*c+v*S+_*m,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],d=e[8];return n*a*d-n*o*u-i*s*d+i*o*l+r*s*u-r*a*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],d=e[8],g=d*a-o*u,f=o*l-d*s,v=u*s-a*l,_=n*g+i*f+r*v;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return e[0]=g*M,e[1]=(r*u-d*i)*M,e[2]=(o*i-r*a)*M,e[3]=f*M,e[4]=(d*n-r*l)*M,e[5]=(r*s-o*n)*M,e[6]=v*M,e[7]=(i*l-u*n)*M,e[8]=(a*n-i*s)*M,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*a+u*o)+a+e,-r*u,r*l,-r*(-u*a+l*o)+o+n,0,0,1),this}scale(e,n){return ou("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kc.makeScale(e,n)),this}rotate(e){return ou("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kc.makeRotation(-e)),this}translate(e,n){return ou("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kc.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Up.prototype.isMatrix3=!0;let $e=Up;const Kc=new $e,e0=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),t0=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kM(){const t={enabled:!0,workingColorSpace:Ou,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===xt&&(r.r=nr(r.r),r.g=nr(r.g),r.b=nr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(r.r=ra(r.r),r.g=ra(r.g),r.b=ra(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===wr?ku:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Ou]:{primaries:e,whitePoint:i,transfer:ku,toXYZ:e0,fromXYZ:t0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Jn},outputColorSpaceConfig:{drawingBufferColorSpace:Jn}},[Jn]:{primaries:e,whitePoint:i,transfer:xt,toXYZ:e0,fromXYZ:t0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Jn}}}),t}const ut=kM();function nr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function ra(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let ys;class zM{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ys===void 0&&(ys=zu("canvas")),ys.width=e.width,ys.height=e.height;const r=ys.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ys}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=zu("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=nr(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(nr(n[i]/255)*255):n[i]=nr(n[i]);return{data:n,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let BM=0;class Ep{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:BM++}),this.uuid=gs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Zc(r[a].image)):s.push(Zc(r[a]))}else s=Zc(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Zc(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?zM.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}let HM=0;const Qc=new z;class bn extends ms{constructor(e=bn.DEFAULT_IMAGE,n=bn.DEFAULT_MAPPING,i=ji,r=ji,s=Vn,a=Rr,o=zi,l=ei,u=bn.DEFAULT_ANISOTROPY,d=wr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:HM++}),this.uuid=gs(),this.name="",this.source=new Ep(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qc).x}get height(){return this.source.getSize(Qc).y}get depth(){return this.source.getSize(Qc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Ye(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Ye(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==N_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nu:e.x=e.x-Math.floor(e.x);break;case ji:e.x=e.x<0?0:1;break;case bd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nu:e.y=e.y-Math.floor(e.y);break;case ji:e.y=e.y<0?0:1;break;case bd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=N_;bn.DEFAULT_ANISOTROPY=1;const Fp=class Fp{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,u=l[0],d=l[4],g=l[8],f=l[1],v=l[5],_=l[9],M=l[2],p=l[6],c=l[10];if(Math.abs(d-f)<.01&&Math.abs(g-M)<.01&&Math.abs(_-p)<.01){if(Math.abs(d+f)<.1&&Math.abs(g+M)<.1&&Math.abs(_+p)<.1&&Math.abs(u+v+c-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const x=(u+1)/2,S=(v+1)/2,w=(c+1)/2,T=(d+f)/4,m=(g+M)/4,y=(_+p)/4;return x>S&&x>w?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=T/i,s=m/i):S>w?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=T/r,s=y/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=m/s,r=y/s),this.set(i,r,s,n),this}let h=Math.sqrt((p-_)*(p-_)+(g-M)*(g-M)+(f-d)*(f-d));return Math.abs(h)<.001&&(h=1),this.x=(p-_)/h,this.y=(g-M)/h,this.z=(f-d)/h,this.w=Math.acos((u+v+c-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=ft(this.x,e.x,n.x),this.y=ft(this.y,e.y,n.y),this.z=ft(this.z,e.z,n.z),this.w=ft(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=ft(this.x,e,n),this.y=ft(this.y,e,n),this.z=ft(this.z,e,n),this.w=ft(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fp.prototype.isVector4=!0;let Ut=Fp;class GM extends ms{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Ut(0,0,e,n),this.scissorTest=!1,this.viewport=new Ut(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new bn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new Ep(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class On extends GM{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class K_ extends bn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class VM extends bn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Xu=class Xu{constructor(e,n,i,r,s,a,o,l,u,d,g,f,v,_,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,u,d,g,f,v,_,M,p)}set(e,n,i,r,s,a,o,l,u,d,g,f,v,_,M,p){const c=this.elements;return c[0]=e,c[4]=n,c[8]=i,c[12]=r,c[1]=s,c[5]=a,c[9]=o,c[13]=l,c[2]=u,c[6]=d,c[10]=g,c[14]=f,c[3]=v,c[7]=_,c[11]=M,c[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xu().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Ms.setFromMatrixColumn(e,0).length(),s=1/Ms.setFromMatrixColumn(e,1).length(),a=1/Ms.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),u=Math.sin(r),d=Math.cos(s),g=Math.sin(s);if(e.order==="XYZ"){const f=a*d,v=a*g,_=o*d,M=o*g;n[0]=l*d,n[4]=-l*g,n[8]=u,n[1]=v+_*u,n[5]=f-M*u,n[9]=-o*l,n[2]=M-f*u,n[6]=_+v*u,n[10]=a*l}else if(e.order==="YXZ"){const f=l*d,v=l*g,_=u*d,M=u*g;n[0]=f+M*o,n[4]=_*o-v,n[8]=a*u,n[1]=a*g,n[5]=a*d,n[9]=-o,n[2]=v*o-_,n[6]=M+f*o,n[10]=a*l}else if(e.order==="ZXY"){const f=l*d,v=l*g,_=u*d,M=u*g;n[0]=f-M*o,n[4]=-a*g,n[8]=_+v*o,n[1]=v+_*o,n[5]=a*d,n[9]=M-f*o,n[2]=-a*u,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){const f=a*d,v=a*g,_=o*d,M=o*g;n[0]=l*d,n[4]=_*u-v,n[8]=f*u+M,n[1]=l*g,n[5]=M*u+f,n[9]=v*u-_,n[2]=-u,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){const f=a*l,v=a*u,_=o*l,M=o*u;n[0]=l*d,n[4]=M-f*g,n[8]=_*g+v,n[1]=g,n[5]=a*d,n[9]=-o*d,n[2]=-u*d,n[6]=v*g+_,n[10]=f-M*g}else if(e.order==="XZY"){const f=a*l,v=a*u,_=o*l,M=o*u;n[0]=l*d,n[4]=-g,n[8]=u*d,n[1]=f*g+M,n[5]=a*d,n[9]=v*g-_,n[2]=_*g-v,n[6]=o*d,n[10]=M*g+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(WM,e,XM)}lookAt(e,n,i){const r=this.elements;return Kn.subVectors(e,n),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),hr.crossVectors(i,Kn),hr.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),hr.crossVectors(i,Kn)),hr.normalize(),ll.crossVectors(Kn,hr),r[0]=hr.x,r[4]=ll.x,r[8]=Kn.x,r[1]=hr.y,r[5]=ll.y,r[9]=Kn.y,r[2]=hr.z,r[6]=ll.z,r[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],u=i[12],d=i[1],g=i[5],f=i[9],v=i[13],_=i[2],M=i[6],p=i[10],c=i[14],h=i[3],x=i[7],S=i[11],w=i[15],T=r[0],m=r[4],y=r[8],C=r[12],b=r[1],R=r[5],L=r[9],F=r[13],I=r[2],W=r[6],$=r[10],N=r[14],k=r[3],V=r[7],G=r[11],B=r[15];return s[0]=a*T+o*b+l*I+u*k,s[4]=a*m+o*R+l*W+u*V,s[8]=a*y+o*L+l*$+u*G,s[12]=a*C+o*F+l*N+u*B,s[1]=d*T+g*b+f*I+v*k,s[5]=d*m+g*R+f*W+v*V,s[9]=d*y+g*L+f*$+v*G,s[13]=d*C+g*F+f*N+v*B,s[2]=_*T+M*b+p*I+c*k,s[6]=_*m+M*R+p*W+c*V,s[10]=_*y+M*L+p*$+c*G,s[14]=_*C+M*F+p*N+c*B,s[3]=h*T+x*b+S*I+w*k,s[7]=h*m+x*R+S*W+w*V,s[11]=h*y+x*L+S*$+w*G,s[15]=h*C+x*F+S*N+w*B,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],u=e[13],d=e[2],g=e[6],f=e[10],v=e[14],_=e[3],M=e[7],p=e[11],c=e[15],h=l*v-u*f,x=o*v-u*g,S=o*f-l*g,w=a*v-u*d,T=a*f-l*d,m=a*g-o*d;return n*(M*h-p*x+c*S)-i*(_*h-p*w+c*T)+r*(_*x-M*w+c*m)-s*(_*S-M*T+p*m)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],u=e[6],d=e[10];return n*(a*d-o*u)-i*(s*d-o*l)+r*(s*u-a*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],d=e[8],g=e[9],f=e[10],v=e[11],_=e[12],M=e[13],p=e[14],c=e[15],h=n*o-i*a,x=n*l-r*a,S=n*u-s*a,w=i*l-r*o,T=i*u-s*o,m=r*u-s*l,y=d*M-g*_,C=d*p-f*_,b=d*c-v*_,R=g*p-f*M,L=g*c-v*M,F=f*c-v*p,I=h*F-x*L+S*R+w*b-T*C+m*y;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const W=1/I;return e[0]=(o*F-l*L+u*R)*W,e[1]=(r*L-i*F-s*R)*W,e[2]=(M*m-p*T+c*w)*W,e[3]=(f*T-g*m-v*w)*W,e[4]=(l*b-a*F-u*C)*W,e[5]=(n*F-r*b+s*C)*W,e[6]=(p*S-_*m-c*x)*W,e[7]=(d*m-f*S+v*x)*W,e[8]=(a*L-o*b+u*y)*W,e[9]=(i*b-n*L-s*y)*W,e[10]=(_*T-M*S+c*h)*W,e[11]=(g*S-d*T-v*h)*W,e[12]=(o*C-a*R-l*y)*W,e[13]=(n*R-i*C+r*y)*W,e[14]=(M*x-_*w-p*h)*W,e[15]=(d*w-g*x+f*h)*W,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,u=s*a,d=s*o;return this.set(u*a+i,u*o-r*l,u*l+r*o,0,u*o+r*l,d*o+i,d*l-r*a,0,u*l-r*o,d*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,u=s+s,d=a+a,g=o+o,f=s*u,v=s*d,_=s*g,M=a*d,p=a*g,c=o*g,h=l*u,x=l*d,S=l*g,w=i.x,T=i.y,m=i.z;return r[0]=(1-(M+c))*w,r[1]=(v+S)*w,r[2]=(_-x)*w,r[3]=0,r[4]=(v-S)*T,r[5]=(1-(f+c))*T,r[6]=(p+h)*T,r[7]=0,r[8]=(_+x)*m,r[9]=(p-h)*m,r[10]=(1-(f+M))*m,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=Ms.set(r[0],r[1],r[2]).length();const o=Ms.set(r[4],r[5],r[6]).length(),l=Ms.set(r[8],r[9],r[10]).length();s<0&&(a=-a),_i.copy(this);const u=1/a,d=1/o,g=1/l;return _i.elements[0]*=u,_i.elements[1]*=u,_i.elements[2]*=u,_i.elements[4]*=d,_i.elements[5]*=d,_i.elements[6]*=d,_i.elements[8]*=g,_i.elements[9]*=g,_i.elements[10]*=g,n.setFromRotationMatrix(_i),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,r,s,a,o=Ti,l=!1){const u=this.elements,d=2*s/(n-e),g=2*s/(i-r),f=(n+e)/(n-e),v=(i+r)/(i-r);let _,M;if(l)_=s/(a-s),M=a*s/(a-s);else if(o===Ti)_=-(a+s)/(a-s),M=-2*a*s/(a-s);else if(o===Lo)_=-a/(a-s),M=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=d,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=g,u[9]=v,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=Ti,l=!1){const u=this.elements,d=2/(n-e),g=2/(i-r),f=-(n+e)/(n-e),v=-(i+r)/(i-r);let _,M;if(l)_=1/(a-s),M=a/(a-s);else if(o===Ti)_=-2/(a-s),M=-(a+s)/(a-s);else if(o===Lo)_=-1/(a-s),M=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=d,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=g,u[9]=0,u[13]=v,u[2]=0,u[6]=0,u[10]=_,u[14]=M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Xu.prototype.isMatrix4=!0;let Pt=Xu;const Ms=new z,_i=new Pt,WM=new z(0,0,0),XM=new z(1,1,1),hr=new z,ll=new z,Kn=new z,n0=new Pt,i0=new Wr;class Br{constructor(e=0,n=0,i=0,r=Br.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],u=r[5],d=r[9],g=r[2],f=r[6],v=r[10];switch(n){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,v),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,v),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-g,s),this._z=0);break;case"ZXY":this._x=Math.asin(ft(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-g,v),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ft(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(f,v),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-g,s)):(this._x=0,this._y=Math.atan2(o,v));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,v),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return n0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(n0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return i0.setFromEuler(this),this.setFromQuaternion(i0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Br.DEFAULT_ORDER="XYZ";class Z_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let qM=0;const r0=new z,Es=new Wr,Wi=new Pt,ul=new z,Na=new z,YM=new z,$M=new Wr,s0=new z(1,0,0),a0=new z(0,1,0),o0=new z(0,0,1),l0={type:"added"},KM={type:"removed"},ws={type:"childadded",child:null},Jc={type:"childremoved",child:null};class Bt extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qM++}),this.uuid=gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bt.DEFAULT_UP.clone();const e=new z,n=new Br,i=new Wr,r=new z(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pt},normalMatrix:{value:new $e}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=Bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Z_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Es.setFromAxisAngle(e,n),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,n){return Es.setFromAxisAngle(e,n),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(s0,e)}rotateY(e){return this.rotateOnAxis(a0,e)}rotateZ(e){return this.rotateOnAxis(o0,e)}translateOnAxis(e,n){return r0.copy(e).applyQuaternion(this.quaternion),this.position.add(r0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(s0,e)}translateY(e){return this.translateOnAxis(a0,e)}translateZ(e){return this.translateOnAxis(o0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?ul.copy(e):ul.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Na,ul,this.up):Wi.lookAt(ul,Na,this.up),this.quaternion.setFromRotationMatrix(Wi),r&&(Wi.extractRotation(r.matrixWorld),Es.setFromRotationMatrix(Wi),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(l0),ws.child=e,this.dispatchEvent(ws),ws.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(KM),Jc.child=e,this.dispatchEvent(Jc),Jc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(l0),ws.child=e,this.dispatchEvent(ws),ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,e,YM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,$M,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let u=0,d=l.length;u<d;u++){const g=l[u];s(e.shapes,g)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){const o=a(e.geometries),l=a(e.materials),u=a(e.textures),d=a(e.images),g=a(e.shapes),f=a(e.skeletons),v=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),d.length>0&&(i.images=d),g.length>0&&(i.shapes=g),f.length>0&&(i.skeletons=f),v.length>0&&(i.animations=v),_.length>0&&(i.nodes=_)}return i.object=r,i;function a(o){const l=[];for(const u in o){const d=o[u];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Bt.DEFAULT_UP=new z(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Hn extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ZM={type:"move"};class jc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const M of e.hand.values()){const p=n.getJointPose(M,i),c=this._getHandJoint(u,M);p!==null&&(c.matrix.fromArray(p.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=p.radius),c.visible=p!==null}const d=u.joints["index-finger-tip"],g=u.joints["thumb-tip"],f=d.position.distanceTo(g.position),v=.02,_=.005;u.inputState.pinching&&f>v+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=v-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ZM)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Hn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const Q_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pr={h:0,s:0,l:0},cl={h:0,s:0,l:0};function ef(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Xe{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=ut.workingColorSpace){return this.r=e,this.g=n,this.b=i,ut.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=ut.workingColorSpace){if(e=FM(e,1),n=ft(n,0,1),i=ft(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=ef(a,s,e+1/3),this.g=ef(a,s,e),this.b=ef(a,s,e-1/3)}return ut.colorSpaceToWorking(this,r),this}setStyle(e,n=Jn){function i(s){s!==void 0&&parseFloat(s)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Ye("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Jn){const i=Q_[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}copyLinearToSRGB(e){return this.r=ra(e.r),this.g=ra(e.g),this.b=ra(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jn){return ut.workingToColorSpace(yn.copy(this),e),Math.round(ft(yn.r*255,0,255))*65536+Math.round(ft(yn.g*255,0,255))*256+Math.round(ft(yn.b*255,0,255))}getHexString(e=Jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=ut.workingColorSpace){ut.workingToColorSpace(yn.copy(this),n);const i=yn.r,r=yn.g,s=yn.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,u;const d=(o+a)/2;if(o===a)l=0,u=0;else{const g=a-o;switch(u=d<=.5?g/(a+o):g/(2-a-o),a){case i:l=(r-s)/g+(r<s?6:0);break;case r:l=(s-i)/g+2;break;case s:l=(i-r)/g+4;break}l/=6}return e.h=l,e.s=u,e.l=d,e}getRGB(e,n=ut.workingColorSpace){return ut.workingToColorSpace(yn.copy(this),n),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=Jn){ut.workingToColorSpace(yn.copy(this),e);const n=yn.r,i=yn.g,r=yn.b;return e!==Jn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(pr),this.setHSL(pr.h+e,pr.s+n,pr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(pr),e.getHSL(cl);const i=Yc(pr.h,cl.h,n),r=Yc(pr.s,cl.s,n),s=Yc(pr.l,cl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new Xe;Xe.NAMES=Q_;class J_ extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Br,this.environmentIntensity=1,this.environmentRotation=new Br,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const xi=new z,Xi=new z,tf=new z,qi=new z,Ts=new z,As=new z,u0=new z,nf=new z,rf=new z,sf=new z,af=new Ut,of=new Ut,lf=new Ut;class fi{constructor(e=new z,n=new z,i=new z){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),xi.subVectors(e,n),r.cross(xi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){xi.subVectors(r,n),Xi.subVectors(i,n),tf.subVectors(e,n);const a=xi.dot(xi),o=xi.dot(Xi),l=xi.dot(tf),u=Xi.dot(Xi),d=Xi.dot(tf),g=a*u-o*o;if(g===0)return s.set(0,0,0),null;const f=1/g,v=(u*l-o*d)*f,_=(a*d-o*l)*f;return s.set(1-v-_,_,v)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,qi.x),l.addScaledVector(a,qi.y),l.addScaledVector(o,qi.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return af.setScalar(0),of.setScalar(0),lf.setScalar(0),af.fromBufferAttribute(e,n),of.fromBufferAttribute(e,i),lf.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(af,s.x),a.addScaledVector(of,s.y),a.addScaledVector(lf,s.z),a}static isFrontFacing(e,n,i,r){return xi.subVectors(i,n),Xi.subVectors(e,n),xi.cross(Xi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),xi.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return fi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return fi.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;Ts.subVectors(r,i),As.subVectors(s,i),nf.subVectors(e,i);const l=Ts.dot(nf),u=As.dot(nf);if(l<=0&&u<=0)return n.copy(i);rf.subVectors(e,r);const d=Ts.dot(rf),g=As.dot(rf);if(d>=0&&g<=d)return n.copy(r);const f=l*g-d*u;if(f<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),n.copy(i).addScaledVector(Ts,a);sf.subVectors(e,s);const v=Ts.dot(sf),_=As.dot(sf);if(_>=0&&v<=_)return n.copy(s);const M=v*u-l*_;if(M<=0&&u>=0&&_<=0)return o=u/(u-_),n.copy(i).addScaledVector(As,o);const p=d*_-v*g;if(p<=0&&g-d>=0&&v-_>=0)return u0.subVectors(s,r),o=(g-d)/(g-d+(v-_)),n.copy(r).addScaledVector(u0,o);const c=1/(p+M+f);return a=M*c,o=f*c,n.copy(i).addScaledVector(Ts,a).addScaledVector(As,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ya{constructor(e=new z(1/0,1/0,1/0),n=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Si.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Si.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Si.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Si):Si.fromBufferAttribute(s,a),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fl.copy(i.boundingBox)),fl.applyMatrix4(e.matrixWorld),this.union(fl)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ua),dl.subVectors(this.max,Ua),Rs.subVectors(e.a,Ua),bs.subVectors(e.b,Ua),Cs.subVectors(e.c,Ua),mr.subVectors(bs,Rs),gr.subVectors(Cs,bs),$r.subVectors(Rs,Cs);let n=[0,-mr.z,mr.y,0,-gr.z,gr.y,0,-$r.z,$r.y,mr.z,0,-mr.x,gr.z,0,-gr.x,$r.z,0,-$r.x,-mr.y,mr.x,0,-gr.y,gr.x,0,-$r.y,$r.x,0];return!uf(n,Rs,bs,Cs,dl)||(n=[1,0,0,0,1,0,0,0,1],!uf(n,Rs,bs,Cs,dl))?!1:(hl.crossVectors(mr,gr),n=[hl.x,hl.y,hl.z],uf(n,Rs,bs,Cs,dl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Yi=[new z,new z,new z,new z,new z,new z,new z,new z],Si=new z,fl=new ya,Rs=new z,bs=new z,Cs=new z,mr=new z,gr=new z,$r=new z,Ua=new z,dl=new z,hl=new z,Kr=new z;function uf(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){Kr.fromArray(t,s);const o=r.x*Math.abs(Kr.x)+r.y*Math.abs(Kr.y)+r.z*Math.abs(Kr.z),l=e.dot(Kr),u=n.dot(Kr),d=i.dot(Kr);if(Math.max(-Math.max(l,u,d),Math.min(l,u,d))>o)return!1}return!0}const Xt=new z,pl=new ke;let QM=0;class Yn extends ms{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:QM++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=X_,this.updateRanges=[],this.gpuType=ki,this.version=0,this._normalizationScale=e!==void 0?uc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)pl.fromBufferAttribute(this,n),pl.applyMatrix3(e),this.setXY(n,pl.x,pl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.applyMatrix3(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.applyMatrix4(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.applyNormalMatrix(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.transformDirection(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Y_(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):$_(e,this.array)}}class j_ extends Yn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class ex extends Yn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class yt extends Yn{constructor(e,n,i){super(new Float32Array(e),n,i)}}const JM=new ya,Fa=new z,cf=new z;class cc{constructor(e=new z,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):JM.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fa.subVectors(e,this.center);const n=Fa.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Fa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fa.copy(e.center).add(cf)),this.expandByPoint(Fa.copy(e.center).sub(cf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let jM=0;const oi=new Pt,ff=new Bt,Ps=new z,Zn=new ya,Oa=new ya,nn=new z;class Jt extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jM++}),this.uuid=gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(IM(e)?ex:j_)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new $e().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,n,i){return oi.makeTranslation(e,n,i),this.applyMatrix4(oi),this}scale(e,n,i){return oi.makeScale(e,n,i),this.applyMatrix4(oi),this}lookAt(e){return ff.lookAt(e),ff.updateMatrix(),this.applyMatrix4(ff.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new yt(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ya);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Zn.setFromBufferAttribute(s),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cc);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const i=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];Oa.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(Zn.min,Oa.min),Zn.expandByPoint(nn),nn.addVectors(Zn.max,Oa.max),Zn.expandByPoint(nn)):(Zn.expandByPoint(Oa.min),Zn.expandByPoint(Oa.max))}Zn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)nn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(nn));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],l=this.morphTargetsRelative;for(let u=0,d=o.count;u<d;u++)nn.fromBufferAttribute(o,u),l&&(Ps.fromBufferAttribute(e,u),nn.add(Ps)),r=Math.max(r,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Yn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],u=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new z,l[C]=new z;const d=new z,g=new z,f=new z,v=new ke,_=new ke,M=new ke,p=new z,c=new z;function h(C,b,R){u[C]=u[b]=u[R]=1,d.fromBufferAttribute(i,C),g.fromBufferAttribute(i,b),f.fromBufferAttribute(i,R),v.fromBufferAttribute(s,C),_.fromBufferAttribute(s,b),M.fromBufferAttribute(s,R),g.sub(d),f.sub(d),_.sub(v),M.sub(v);const L=1/(_.x*M.y-M.x*_.y);isFinite(L)&&(p.copy(g).multiplyScalar(M.y).addScaledVector(f,-_.y).multiplyScalar(L),c.copy(f).multiplyScalar(_.x).addScaledVector(g,-M.x).multiplyScalar(L),o[C].add(p),o[b].add(p),o[R].add(p),l[C].add(c),l[b].add(c),l[R].add(c))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,b=x.length;C<b;++C){const R=x[C],L=R.start,F=R.count;for(let I=L,W=L+F;I<W;I+=3)h(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const S=new z,w=new z,T=new z,m=new z;function y(C){T.fromBufferAttribute(r,C),m.copy(T);const b=o[C];S.copy(b),S.sub(T.multiplyScalar(T.dot(b))).normalize(),w.crossVectors(m,b);const L=w.dot(l[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,L)}for(let C=0,b=i.count;C<b;++C)u[C]&&y(C);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Yn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,v=i.count;f<v;f++)i.setXYZ(f,0,0,0);const r=new z,s=new z,a=new z,o=new z,l=new z,u=new z,d=new z,g=new z;if(e)for(let f=0,v=e.count;f<v;f+=3){const _=e.getX(f+0),M=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(n,_),s.fromBufferAttribute(n,M),a.fromBufferAttribute(n,p),d.subVectors(a,s),g.subVectors(r,s),d.cross(g),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,M),u.fromBufferAttribute(i,p),o.add(d),l.add(d),u.add(d),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(p,u.x,u.y,u.z)}else for(let f=0,v=n.count;f<v;f+=3)r.fromBufferAttribute(n,f+0),s.fromBufferAttribute(n,f+1),a.fromBufferAttribute(n,f+2),d.subVectors(a,s),g.subVectors(r,s),d.cross(g),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)nn.fromBufferAttribute(e,n),nn.normalize(),e.setXYZ(n,nn.x,nn.y,nn.z)}toNonIndexed(){function e(o,l){const u=o.array,d=o.itemSize,g=o.normalized,f=new u.constructor(l.length*d);let v=0,_=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?v=l[M]*o.data.stride+o.offset:v=l[M]*d;for(let c=0;c<d;c++)f[_++]=u[v++]}return new Yn(f,d,g)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Jt,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],u=e(l,i);n.setAttribute(o,u)}const s=this.morphAttributes;for(const o in s){const l=[],u=s[o];for(let d=0,g=u.length;d<g;d++){const f=u[d],v=e(f,i);l.push(v)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const u=a[o];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],d=[];for(let g=0,f=u.length;g<f;g++){const v=u[g];d.push(v.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const d=r[u];this.setAttribute(u,d.clone(n))}const s=e.morphAttributes;for(const u in s){const d=[],g=s[u];for(let f=0,v=g.length;f<v;f++)d.push(g[f].clone(n));this.morphAttributes[u]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,d=a.length;u<d;u++){const g=a[u];this.addGroup(g.start,g.count,g.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class e1{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=X_,this.updateRanges=[],this.version=0,this.uuid=gs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=c0(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[n]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=c0(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:n,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function c0(t){return t.buffer._uuid===void 0&&(t.buffer._uuid=gs()),t.byteOffset===0&&t.byteLength===t.buffer.byteLength?t.buffer._uuid:t.buffer._uuid+":"+t.byteOffset+":"+t.byteLength}const Ln=new z;class Hu{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?uc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)Ln.fromBufferAttribute(this,n),Ln.applyMatrix4(e),this.setXYZ(n,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Ln.fromBufferAttribute(this,n),Ln.applyNormalMatrix(e),this.setXYZ(n,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Ln.fromBufferAttribute(this,n),Ln.transformDirection(e),this.setXYZ(n,Ln.x,Ln.y,Ln.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=this._denormalize(n)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=this._denormalize(n)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=this._denormalize(n)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=this._denormalize(n)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Bu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new Yn(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Hu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Bu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Y_(e,this.data.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):$_(e,this.data.array)}}const df=new z,t1=new z,n1=new $e;class yr{constructor(e=new z(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=df.subVectors(i,n).cross(t1.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(df),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||n1.getNormalMatrix(e),r=this.coplanarPoint(df).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let i1=0;class vs extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=gs(),this.name="",this.type="Material",this.blending=uo,this.side=or,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=L_,this.blendDst=I_,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=bo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=AM,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xc,this.stencilZFail=Xc,this.stencilZPass=Xc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Ye(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Ye(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new yr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ke().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Oi extends vs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ls;const ka=new z,Is=new z,Ds=new z,Ns=new ke,za=new ke,tx=new Pt,ml=new z,Ba=new z,gl=new z,f0=new ke,hf=new ke,d0=new ke;class wi extends Bt{constructor(e=new Oi){if(super(),this.isSprite=!0,this.type="Sprite",Ls===void 0){Ls=new Jt;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new e1(n,5);Ls.setIndex([0,1,2,0,2,3]),Ls.setAttribute("position",new Hu(i,3,0,!1)),Ls.setAttribute("uv",new Hu(i,2,3,!1))}this.geometry=Ls,this.material=e,this.center=new ke(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,n){e.camera===null&&gt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Is.setFromMatrixScale(this.matrixWorld),tx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ds.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Is.multiplyScalar(-Ds.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;vl(ml.set(-.5,-.5,0),Ds,a,Is,r,s),vl(Ba.set(.5,-.5,0),Ds,a,Is,r,s),vl(gl.set(.5,.5,0),Ds,a,Is,r,s),f0.set(0,0),hf.set(1,0),d0.set(1,1);let o=e.ray.intersectTriangle(ml,Ba,gl,!1,ka);if(o===null&&(vl(Ba.set(-.5,.5,0),Ds,a,Is,r,s),hf.set(0,1),o=e.ray.intersectTriangle(ml,gl,Ba,!1,ka),o===null))return;const l=e.ray.origin.distanceTo(ka);l<e.near||l>e.far||n.push({distance:l,point:ka.clone(),uv:fi.getInterpolation(ka,ml,Ba,gl,f0,hf,d0,new ke),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const n=super.toJSON(e);return n.object.center=this.center.toArray(),n}}function vl(t,e,n,i,r,s){Ns.subVectors(t,n).addScalar(.5).multiply(i),r!==void 0?(za.x=s*Ns.x-r*Ns.y,za.y=r*Ns.x+s*Ns.y):za.copy(Ns),t.copy(e),t.x+=za.x,t.y+=za.y,t.applyMatrix4(tx)}const $i=new z,pf=new z,_l=new z,xl=new z;class nx{constructor(e=new z,n=new z(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=$i.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,n),$i.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){pf.copy(e).add(n).multiplyScalar(.5),_l.copy(n).sub(e).normalize(),xl.copy(this.origin).sub(pf);const s=e.distanceTo(n)*.5,a=-this.direction.dot(_l),o=xl.dot(this.direction),l=-xl.dot(_l),u=xl.lengthSq(),d=Math.abs(1-a*a);let g,f,v,_;if(d>0)if(g=a*l-o,f=a*o-l,_=s*d,g>=0)if(f>=-_)if(f<=_){const M=1/d;g*=M,f*=M,v=g*(g+a*f+2*o)+f*(a*g+f+2*l)+u}else f=s,g=Math.max(0,-(a*f+o)),v=-g*g+f*(f+2*l)+u;else f=-s,g=Math.max(0,-(a*f+o)),v=-g*g+f*(f+2*l)+u;else f<=-_?(g=Math.max(0,-(-a*s+o)),f=g>0?-s:Math.min(Math.max(-s,-l),s),v=-g*g+f*(f+2*l)+u):f<=_?(g=0,f=Math.min(Math.max(-s,-l),s),v=f*(f+2*l)+u):(g=Math.max(0,-(a*s+o)),f=g>0?s:Math.min(Math.max(-s,-l),s),v=-g*g+f*(f+2*l)+u);else f=a>0?-s:s,g=Math.max(0,-(a*f+o)),v=-g*g+f*(f+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,g),r&&r.copy(pf).addScaledVector(_l,f),v}intersectSphere(e,n){if(e.radius<0)return null;$i.subVectors(e.center,this.origin);const i=$i.dot(this.direction),r=$i.dot($i)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l;const u=1/this.direction.x,d=1/this.direction.y,g=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,r=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,r=(e.min.x-f.x)*u),d>=0?(s=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(s=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),g>=0?(o=(e.min.z-f.z)*g,l=(e.max.z-f.z)*g):(o=(e.max.z-f.z)*g,l=(e.min.z-f.z)*g),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,n,i,r,s){const a=this.origin,o=this.direction,l=o.x,u=o.y,d=o.z,g=e.x-a.x,f=e.y-a.y,v=e.z-a.z,_=n.x-a.x,M=n.y-a.y,p=n.z-a.z,c=i.x-a.x,h=i.y-a.y,x=i.z-a.z,S=Math.abs(l),w=Math.abs(u),T=Math.abs(d);let m,y,C,b,R,L,F,I,W,$,N,k;if(S>=w&&S>=T?(C=l,L=g,W=_,k=c,l>=0?(m=u,y=d,b=f,R=v,F=M,I=p,$=h,N=x):(m=d,y=u,b=v,R=f,F=p,I=M,$=x,N=h)):w>=T?(C=u,L=f,W=M,k=h,u>=0?(m=d,y=l,b=v,R=g,F=p,I=_,$=x,N=c):(m=l,y=d,b=g,R=v,F=_,I=p,$=c,N=x)):(C=d,L=v,W=p,k=x,d>=0?(m=l,y=u,b=g,R=f,F=_,I=M,$=c,N=h):(m=u,y=l,b=f,R=g,F=M,I=_,$=h,N=c)),C===0)return null;const V=m/C,G=y/C,B=1/C,ce=b-V*L,ye=R-G*L,J=F-V*W,de=I-G*W,ge=$-V*k,fe=N-G*k,he=ge*de-fe*J,xe=ce*fe-ye*ge,rt=J*ye-de*ce;if(r){if(he<0||xe<0||rt<0)return null}else if((he<0||xe<0||rt<0)&&(he>0||xe>0||rt>0))return null;const pe=he+xe+rt;if(pe===0)return null;const Qe=B*(he*L+xe*W+rt*k);return(pe>0?Qe<0:Qe>0)?null:this.at(Qe/pe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Io extends vs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Br,this.combine=D_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const h0=new Pt,Zr=new nx,Sl=new cc,p0=new z,yl=new z,Ml=new z,El=new z,mf=new z,wl=new z,m0=new z,Tl=new z;class ct extends Bt{constructor(e=new Jt,n=new Io){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){wl.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const d=o[l],g=s[l];d!==0&&(mf.fromBufferAttribute(g,e),a?wl.addScaledVector(mf,d):wl.addScaledVector(mf.sub(n),d))}n.add(wl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Sl.copy(i.boundingSphere),Sl.applyMatrix4(s),Zr.copy(e.ray).recast(e.near),!(Sl.containsPoint(Zr.origin)===!1&&(Zr.intersectSphere(Sl,p0)===null||Zr.origin.distanceToSquared(p0)>(e.far-e.near)**2))&&(h0.copy(s).invert(),Zr.copy(e.ray).applyMatrix4(h0),!(i.boundingBox!==null&&Zr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Zr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,d=s.attributes.uv1,g=s.attributes.normal,f=s.groups,v=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=f.length;_<M;_++){const p=f[_],c=a[p.materialIndex],h=Math.max(p.start,v.start),x=Math.min(o.count,Math.min(p.start+p.count,v.start+v.count));for(let S=h,w=x;S<w;S+=3){const T=o.getX(S),m=o.getX(S+1),y=o.getX(S+2);r=Al(this,c,e,i,u,d,g,T,m,y),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,n.push(r))}}else{const _=Math.max(0,v.start),M=Math.min(o.count,v.start+v.count);for(let p=_,c=M;p<c;p+=3){const h=o.getX(p),x=o.getX(p+1),S=o.getX(p+2);r=Al(this,a,e,i,u,d,g,h,x,S),r&&(r.faceIndex=Math.floor(p/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=f.length;_<M;_++){const p=f[_],c=a[p.materialIndex],h=Math.max(p.start,v.start),x=Math.min(l.count,Math.min(p.start+p.count,v.start+v.count));for(let S=h,w=x;S<w;S+=3){const T=S,m=S+1,y=S+2;r=Al(this,c,e,i,u,d,g,T,m,y),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,n.push(r))}}else{const _=Math.max(0,v.start),M=Math.min(l.count,v.start+v.count);for(let p=_,c=M;p<c;p+=3){const h=p,x=p+1,S=p+2;r=Al(this,a,e,i,u,d,g,h,x,S),r&&(r.faceIndex=Math.floor(p/3),n.push(r))}}}}function r1(t,e,n,i,r,s,a,o){let l;if(e.side===Rn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===or,o),l===null)return null;Tl.copy(o),Tl.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(Tl);return u<n.near||u>n.far?null:{distance:u,point:Tl.clone(),object:t}}function Al(t,e,n,i,r,s,a,o,l,u){t.getVertexPosition(o,yl),t.getVertexPosition(l,Ml),t.getVertexPosition(u,El);const d=r1(t,e,n,i,yl,Ml,El,m0);if(d){const g=new z;fi.getBarycoord(m0,yl,Ml,El,g),r&&(d.uv=fi.getInterpolatedAttribute(r,o,l,u,g,new ke)),s&&(d.uv1=fi.getInterpolatedAttribute(s,o,l,u,g,new ke)),a&&(d.normal=fi.getInterpolatedAttribute(a,o,l,u,g,new z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const f={a:o,b:l,c:u,normal:new z,materialIndex:0};fi.getNormal(yl,Ml,El,f.normal),d.face=f,d.barycoord=g}return d}class s1 extends bn{constructor(e=null,n=1,i=1,r,s,a,o,l,u=fn,d=fn,g,f){super(null,a,o,l,u,d,r,s,g,f),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Qr=new cc,a1=new ke(.5,.5),Rl=new z;class Do{constructor(e=new yr,n=new yr,i=new yr,r=new yr,s=new yr,a=new yr){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ti,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],u=s[3],d=s[4],g=s[5],f=s[6],v=s[7],_=s[8],M=s[9],p=s[10],c=s[11],h=s[12],x=s[13],S=s[14],w=s[15];if(r[0].setComponents(u-a,v-d,c-_,w-h).normalize(),r[1].setComponents(u+a,v+d,c+_,w+h).normalize(),r[2].setComponents(u+o,v+g,c+M,w+x).normalize(),r[3].setComponents(u-o,v-g,c-M,w-x).normalize(),i)r[4].setComponents(l,f,p,S).normalize(),r[5].setComponents(u-l,v-f,c-p,w-S).normalize();else if(r[4].setComponents(u-l,v-f,c-p,w-S).normalize(),n===Ti)r[5].setComponents(u+l,v+f,c+p,w+S).normalize();else if(n===Lo)r[5].setComponents(l,f,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qr)}intersectsSprite(e){Qr.center.set(0,0,0);const n=a1.distanceTo(e.center);return Qr.radius=.7071067811865476+n,Qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Rl.x=r.normal.x>0?e.max.x:e.min.x,Rl.y=r.normal.y>0?e.max.y:e.min.y,Rl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Rl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const g0=new Pt;class wp{constructor(){this.coordinateSystem=Ti,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];g0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Do),i[r].setFromProjectionMatrix(g0,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Do),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new wp().copy(this)}}class oh extends vs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const v0=new Pt,lh=new nx,bl=new cc,Cl=new z;class uh extends Bt{constructor(e=new Jt,n=new oh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bl.copy(i.boundingSphere),bl.applyMatrix4(r),bl.radius+=s,e.ray.intersectsSphere(bl)===!1)return;v0.copy(r).invert(),lh.copy(e.ray).applyMatrix4(v0);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=i.index,g=i.attributes.position;if(u!==null){const f=Math.max(0,a.start),v=Math.min(u.count,a.start+a.count);for(let _=f,M=v;_<M;_++){const p=u.getX(_);Cl.fromBufferAttribute(g,p),_0(Cl,p,l,r,e,n,this)}}else{const f=Math.max(0,a.start),v=Math.min(g.count,a.start+a.count);for(let _=f,M=v;_<M;_++)Cl.fromBufferAttribute(g,_),_0(Cl,_,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function _0(t,e,n,i,r,s,a){const o=lh.distanceSqToPoint(t);if(o<n){const l=new z;lh.closestPointToPoint(t,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class ix extends bn{constructor(e=[],n=da,i,r,s,a,o,l,u,d){super(e,n,i,r,s,a,o,l,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class o1 extends bn{constructor(e,n,i,r,s,a,o,l,u){super(e,n,i,r,s,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class pa extends bn{constructor(e,n,i=Gi,r,s,a,o=fn,l=fn,u,d=zr,g=1){if(d!==zr&&d!==br)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:n,depth:g};super(f,r,s,a,o,l,d,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ep(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class rx extends pa{constructor(e,n=Gi,i=da,r,s,a=fn,o=fn,l,u=zr){const d={width:e,height:e,depth:1},g=[d,d,d,d,d,d];super(e,e,n,i,r,s,a,o,l,u),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class sx extends bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Zt extends Jt{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],u=[],d=[],g=[];let f=0,v=0;_("z","y","x",-1,-1,i,n,e,a,s,0),_("z","y","x",1,-1,i,n,-e,a,s,1),_("x","z","y",1,1,e,i,n,r,a,2),_("x","z","y",1,-1,e,i,-n,r,a,3),_("x","y","z",1,-1,e,n,i,r,s,4),_("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new yt(u,3)),this.setAttribute("normal",new yt(d,3)),this.setAttribute("uv",new yt(g,2));function _(M,p,c,h,x,S,w,T,m,y,C){const b=S/m,R=w/y,L=S/2,F=w/2,I=T/2,W=m+1,$=y+1;let N=0,k=0;const V=new z;for(let G=0;G<$;G++){const B=G*R-F;for(let ce=0;ce<W;ce++){const ye=ce*b-L;V[M]=ye*h,V[p]=B*x,V[c]=I,u.push(V.x,V.y,V.z),V[M]=0,V[p]=0,V[c]=T>0?1:-1,d.push(V.x,V.y,V.z),g.push(ce/m),g.push(1-G/y),N+=1}}for(let G=0;G<y;G++)for(let B=0;B<m;B++){const ce=f+B+W*G,ye=f+B+W*(G+1),J=f+(B+1)+W*(G+1),de=f+(B+1)+W*G;l.push(ce,ye,de),l.push(ye,J,de),k+=6}o.addGroup(v,k,C),v+=k,f+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Tp extends Jt{constructor(e=1,n=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:n,capSegments:i,radialSegments:r,heightSegments:s},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const a=[],o=[],l=[],u=[],d=n/2,g=Math.PI/2*e,f=n,v=2*g+f,_=i*2+s,M=r+1,p=new z,c=new z;for(let h=0;h<=_;h++){let x=0,S=0,w=0,T=0;if(h<=i){const C=h/i,b=C*Math.PI/2;S=-d-e*Math.cos(b),w=e*Math.sin(b),T=-e*Math.cos(b),x=C*g}else if(h<=i+s){const C=(h-i)/s;S=-d+C*n,w=e,T=0,x=g+C*f}else{const C=(h-i-s)/i,b=C*Math.PI/2;S=d+e*Math.sin(b),w=e*Math.cos(b),T=e*Math.sin(b),x=g+f+C*g}const m=Math.max(0,Math.min(1,x/v));let y=0;h===0?y=.5/r:h===_&&(y=-.5/r);for(let C=0;C<=r;C++){const b=C/r,R=b*Math.PI*2,L=Math.sin(R),F=Math.cos(R);c.x=-w*F,c.y=S,c.z=w*L,o.push(c.x,c.y,c.z),p.set(-w*F,T,w*L),p.normalize(),l.push(p.x,p.y,p.z),u.push(b+y,m)}if(h>0){const C=(h-1)*M;for(let b=0;b<r;b++){const R=C+b,L=C+b+1,F=h*M+b,I=h*M+b+1;a.push(R,L,F),a.push(L,I,F)}}}this.setIndex(a),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(l,3)),this.setAttribute("uv",new yt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tp(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ap extends Jt{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],a=[],o=[],l=[],u=new z,d=new ke;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let g=0,f=3;g<=n;g++,f+=3){const v=i+g/n*r;u.x=e*Math.cos(v),u.y=e*Math.sin(v),a.push(u.x,u.y,u.z),o.push(0,0,1),d.x=(a[f]/e+1)/2,d.y=(a[f+1]/e+1)/2,l.push(d.x,d.y)}for(let g=1;g<=n;g++)s.push(g,g+1,0);this.setIndex(s),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(o,3)),this.setAttribute("uv",new yt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ap(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Tn extends Jt{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const d=[],g=[],f=[],v=[];let _=0;const M=[],p=i/2;let c=0;h(),a===!1&&(e>0&&x(!0),n>0&&x(!1)),this.setIndex(d),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(f,3)),this.setAttribute("uv",new yt(v,2));function h(){const S=new z,w=new z;let T=0;const m=(n-e)/i;for(let y=0;y<=s;y++){const C=[],b=y/s,R=b*(n-e)+e;for(let L=0;L<=r;L++){const F=L/r,I=F*l+o,W=Math.sin(I),$=Math.cos(I);w.x=R*W,w.y=-b*i+p,w.z=R*$,g.push(w.x,w.y,w.z),S.set(W,m,$).normalize(),f.push(S.x,S.y,S.z),v.push(F,1-b),C.push(_++)}M.push(C)}for(let y=0;y<r;y++)for(let C=0;C<s;C++){const b=M[C][y],R=M[C+1][y],L=M[C+1][y+1],F=M[C][y+1];(e>0||C!==0)&&(d.push(b,R,F),T+=3),(n>0||C!==s-1)&&(d.push(R,L,F),T+=3)}u.addGroup(c,T,0),c+=T}function x(S){const w=_,T=new ke,m=new z;let y=0;const C=S===!0?e:n,b=S===!0?1:-1;for(let L=1;L<=r;L++)g.push(0,p*b,0),f.push(0,b,0),v.push(.5,.5),_++;const R=_;for(let L=0;L<=r;L++){const I=L/r*l+o,W=Math.cos(I),$=Math.sin(I);m.x=C*$,m.y=p*b,m.z=C*W,g.push(m.x,m.y,m.z),f.push(0,b,0),T.x=W*.5+.5,T.y=$*.5*b+.5,v.push(T.x,T.y),_++}for(let L=0;L<r;L++){const F=w+L,I=R+L;S===!0?d.push(I,I+1,F):d.push(I+1,I,F),y+=3}u.addGroup(c,y,S===!0?1:2),c+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class fc extends Tn{constructor(e=1,n=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,n,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new fc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Rp extends Jt{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],a=[];o(r),u(i),d(),this.setAttribute("position",new yt(s,3)),this.setAttribute("normal",new yt(s.slice(),3)),this.setAttribute("uv",new yt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(h){const x=new z,S=new z,w=new z;for(let T=0;T<n.length;T+=3)v(n[T+0],x),v(n[T+1],S),v(n[T+2],w),l(x,S,w,h)}function l(h,x,S,w){const T=w+1,m=[];for(let y=0;y<=T;y++){m[y]=[];const C=h.clone().lerp(S,y/T),b=x.clone().lerp(S,y/T),R=T-y;for(let L=0;L<=R;L++)L===0&&y===T?m[y][L]=C:m[y][L]=C.clone().lerp(b,L/R)}for(let y=0;y<T;y++)for(let C=0;C<2*(T-y)-1;C++){const b=Math.floor(C/2);C%2===0?(f(m[y][b+1]),f(m[y+1][b]),f(m[y][b])):(f(m[y][b+1]),f(m[y+1][b+1]),f(m[y+1][b]))}}function u(h){const x=new z;for(let S=0;S<s.length;S+=3)x.x=s[S+0],x.y=s[S+1],x.z=s[S+2],x.normalize().multiplyScalar(h),s[S+0]=x.x,s[S+1]=x.y,s[S+2]=x.z}function d(){const h=new z;for(let x=0;x<s.length;x+=3){h.x=s[x+0],h.y=s[x+1],h.z=s[x+2];const S=p(h)/2/Math.PI+.5,w=c(h)/Math.PI+.5;a.push(S,1-w)}_(),g()}function g(){for(let h=0;h<a.length;h+=6){const x=a[h+0],S=a[h+2],w=a[h+4],T=Math.max(x,S,w),m=Math.min(x,S,w);T>.9&&m<.1&&(x<.2&&(a[h+0]+=1),S<.2&&(a[h+2]+=1),w<.2&&(a[h+4]+=1))}}function f(h){s.push(h.x,h.y,h.z)}function v(h,x){const S=h*3;x.x=e[S+0],x.y=e[S+1],x.z=e[S+2]}function _(){const h=new z,x=new z,S=new z,w=new z,T=new ke,m=new ke,y=new ke;for(let C=0,b=0;C<s.length;C+=9,b+=6){h.set(s[C+0],s[C+1],s[C+2]),x.set(s[C+3],s[C+4],s[C+5]),S.set(s[C+6],s[C+7],s[C+8]),T.set(a[b+0],a[b+1]),m.set(a[b+2],a[b+3]),y.set(a[b+4],a[b+5]),w.copy(h).add(x).add(S).divideScalar(3);const R=p(w);M(T,b+0,h,R),M(m,b+2,x,R),M(y,b+4,S,R)}}function M(h,x,S,w){w<0&&h.x===1&&(a[x]=h.x-1),S.x===0&&S.z===0&&(a[x]=w/2/Math.PI+.5)}function p(h){return Math.atan2(h.z,-h.x)}function c(h){return Math.atan2(-h.y,Math.sqrt(h.x*h.x+h.z*h.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rp(e.vertices,e.indices,e.radius,e.detail)}}class Bo extends Rp{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Bo(e.radius,e.detail)}}class dc extends Jt{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),u=o+1,d=l+1,g=e/o,f=n/l,v=[],_=[],M=[],p=[];for(let c=0;c<d;c++){const h=c*f-a;for(let x=0;x<u;x++){const S=x*g-s;_.push(S,-h,0),M.push(0,0,1),p.push(x/o),p.push(1-c/l)}}for(let c=0;c<l;c++)for(let h=0;h<o;h++){const x=h+u*c,S=h+u*(c+1),w=h+1+u*(c+1),T=h+1+u*c;v.push(x,S,T),v.push(S,w,T)}this.setIndex(v),this.setAttribute("position",new yt(_,3)),this.setAttribute("normal",new yt(M,3)),this.setAttribute("uv",new yt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dc(e.width,e.height,e.widthSegments,e.heightSegments)}}class li extends Jt{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let u=0;const d=[],g=new z,f=new z,v=[],_=[],M=[],p=[];for(let c=0;c<=i;c++){const h=[],x=c/i,S=a+x*o,w=e*Math.cos(S),T=Math.sqrt(e*e-w*w);let m=0;c===0&&a===0?m=.5/n:c===i&&l===Math.PI&&(m=-.5/n);for(let y=0;y<=n;y++){const C=y/n,b=r+C*s;g.x=-T*Math.cos(b),g.y=w,g.z=T*Math.sin(b),_.push(g.x,g.y,g.z),f.copy(g).normalize(),M.push(f.x,f.y,f.z),p.push(C+m,1-x),h.push(u++)}d.push(h)}for(let c=0;c<i;c++)for(let h=0;h<n;h++){const x=d[c][h+1],S=d[c][h],w=d[c+1][h],T=d[c+1][h+1];(c!==0||a>0)&&v.push(x,S,T),(c!==i-1||l<Math.PI)&&v.push(S,w,T)}this.setIndex(v),this.setAttribute("position",new yt(_,3)),this.setAttribute("normal",new yt(M,3)),this.setAttribute("uv",new yt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ma extends Jt{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],d=[],g=[],f=new z,v=new z,_=new z;for(let M=0;M<=i;M++){const p=a+M/i*o;for(let c=0;c<=r;c++){const h=c/r*s;v.x=(e+n*Math.cos(p))*Math.cos(h),v.y=(e+n*Math.cos(p))*Math.sin(h),v.z=n*Math.sin(p),u.push(v.x,v.y,v.z),f.x=e*Math.cos(h),f.y=e*Math.sin(h),_.subVectors(v,f).normalize(),d.push(_.x,_.y,_.z),g.push(c/r),g.push(M/i)}}for(let M=1;M<=i;M++)for(let p=1;p<=r;p++){const c=(r+1)*M+p-1,h=(r+1)*(M-1)+p-1,x=(r+1)*(M-1)+p,S=(r+1)*M+p;l.push(c,h,S),l.push(h,x,S)}this.setIndex(l),this.setAttribute("position",new yt(u,3)),this.setAttribute("normal",new yt(d,3)),this.setAttribute("uv",new yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ma(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function ga(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(x0(r))r.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(x0(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function Dn(t){const e={};for(let n=0;n<t.length;n++){const i=ga(t[n]);for(const r in i)e[r]=i[r]}return e}function x0(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function l1(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function ax(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const No={clone:ga,merge:Dn};var u1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class An extends vs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=u1,this.fragmentShader=c1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ga(e.uniforms),this.uniformsGroups=l1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Xe().setHex(r.value);break;case"v2":this.uniforms[i].value=new ke().fromArray(r.value);break;case"v3":this.uniforms[i].value=new z().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ut().fromArray(r.value);break;case"m3":this.uniforms[i].value=new $e().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Pt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ox extends An{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Kt extends vs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sh,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Br,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class f1 extends vs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class d1 extends vs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class hc extends Bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class lx extends hc{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const gf=new Pt,S0=new z,y0=new z;class ux{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Do,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;S0.setFromMatrixPosition(e.matrixWorld),n.position.copy(S0),y0.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(y0),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){gf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(gf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===Lo||e.reversedDepth?n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),n.multiply(gf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Pl=new z,Ll=new Wr,Pi=new z;class cx extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Pl,Ll,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Ll,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Pl,Ll,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Ll,Pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const vr=new z,M0=new ke,E0=new ke;class jn extends cx{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=ah*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(qc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ah*2*Math.atan(Math.tan(qc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){vr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vr.x,vr.y).multiplyScalar(-e/vr.z),vr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vr.x,vr.y).multiplyScalar(-e/vr.z)}getViewSize(e,n){return this.getViewBounds(e,M0,E0),n.subVectors(E0,M0)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(qc*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,u=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/u,r*=a.width/l,i*=a.height/u}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class h1 extends ux{constructor(){super(new jn(90,1,.5,500)),this.isPointLightShadow=!0}}class Gu extends hc{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new h1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class bp extends cx{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class p1 extends ux{constructor(){super(new bp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Vu extends hc{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new p1}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}class m1 extends hc{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}const Us=-90,Fs=1;class ch extends Bt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new jn(Us,Fs,e,n);r.layers=this.layers,this.add(r);const s=new jn(Us,Fs,e,n);s.layers=this.layers,this.add(s);const a=new jn(Us,Fs,e,n);a.layers=this.layers,this.add(a);const o=new jn(Us,Fs,e,n);o.layers=this.layers,this.add(o);const l=new jn(Us,Fs,e,n);l.layers=this.layers,this.add(l);const u=new jn(Us,Fs,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(const u of n)this.remove(u);if(e===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Lo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,u,d]=this.children,g=e.getRenderTarget(),f=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,d),e.setRenderTarget(g,f,v),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class g1 extends jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class v1{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=_1.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function _1(){this._document.hidden===!1&&this.reset()}function w0(t,e,n,i){const r=x1(i);switch(n){case z_:return t*e;case H_:return t*e/r.components*r.byteLength;case Sp:return t*e/r.components*r.byteLength;case ds:return t*e*2/r.components*r.byteLength;case yp:return t*e*2/r.components*r.byteLength;case B_:return t*e*3/r.components*r.byteLength;case zi:return t*e*4/r.components*r.byteLength;case Mp:return t*e*4/r.components*r.byteLength;case nu:case iu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case ru:case su:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Pd:case Id:return Math.max(t,16)*Math.max(e,8)/4;case Cd:case Ld:return Math.max(t,8)*Math.max(e,8)/2;case Dd:case Nd:case Fd:case Od:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Ud:case Uu:case kd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case zd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Bd:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Hd:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Gd:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Vd:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Wd:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Xd:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case qd:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Yd:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case $d:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Kd:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Zd:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Qd:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Jd:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case jd:case eh:case th:return Math.ceil(t/4)*Math.ceil(e/4)*16;case nh:case ih:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Fu:case rh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function x1(t){switch(t){case ei:case U_:return{byteLength:1,components:1};case Po:case F_:case Fn:return{byteLength:2,components:1};case _p:case xp:return{byteLength:2,components:4};case Gi:case vp:case ki:return{byteLength:4,components:1};case O_:case k_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cp}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function fx(){let t=null,e=!1,n=null,i=null;function r(s,a){i=t.requestAnimationFrame(r),n(s,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function S1(t){const e=new WeakMap;function n(o,l){const u=o.array,d=o.usage,g=u.byteLength,f=t.createBuffer();t.bindBuffer(l,f),t.bufferData(l,u,d),o.onUploadCallback();let v;if(u instanceof Float32Array)v=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=t.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?v=t.HALF_FLOAT:v=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=t.SHORT;else if(u instanceof Uint32Array)v=t.UNSIGNED_INT;else if(u instanceof Int32Array)v=t.INT;else if(u instanceof Int8Array)v=t.BYTE;else if(u instanceof Uint8Array)v=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:g}}function i(o,l,u){const d=l.array,g=l.updateRanges;if(t.bindBuffer(u,o),g.length===0)t.bufferSubData(u,0,d);else{g.sort((v,_)=>v.start-_.start);let f=0;for(let v=1;v<g.length;v++){const _=g[f],M=g[v];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++f,g[f]=M)}g.length=f+1;for(let v=0,_=g.length;v<_;v++){const M=g[v];t.bufferSubData(u,M.start*d.BYTES_PER_ELEMENT,d,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=e.get(o);if(u===void 0)e.set(o,n(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,l),u.version=o.version}}return{get:r,remove:s,update:a}}var y1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M1=`#ifdef USE_ALPHAHASH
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
#endif`,E1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R1=`#ifdef USE_AOMAP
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
#endif`,b1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C1=`#ifdef USE_BATCHING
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
#endif`,P1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,I1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,N1=`#ifdef USE_IRIDESCENCE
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
#endif`,U1=`#ifdef USE_BUMPMAP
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
#endif`,F1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,O1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,B1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,H1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,G1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,V1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,W1=`#define PI 3.141592653589793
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
} // validated`,X1=`vec3 transformedNormal = objectNormal;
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
#endif`,q1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Z1="gl_FragColor = linearToOutputTexel( gl_FragColor );",Q1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J1=`#ifdef USE_ENVMAP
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
#endif`,j1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,eE=`#ifdef USE_ENVMAP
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
#endif`,tE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nE=`#ifdef USE_ENVMAP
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
#endif`,iE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,aE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,oE=`#ifdef USE_GRADIENTMAP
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
}`,lE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dE=`#ifdef USE_ENVMAP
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
#endif`,hE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vE=`PhysicalMaterial material;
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
#endif`,_E=`uniform sampler2D dfgLUT;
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
}`,xE=`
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
#endif`,SE=`#if defined( RE_IndirectDiffuse )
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
#endif`,yE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ME=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,EE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,TE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,AE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,RE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,CE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,PE=`#if defined( USE_POINTS_UV )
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
#endif`,LE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,IE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,DE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,NE=`#if defined( USE_MORPHCOLORS )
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
#endif`,UE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,FE=`#ifdef USE_MORPHTARGETS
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
#endif`,OE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,BE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,GE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,VE=`#ifdef USE_NORMALMAP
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
#endif`,WE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,XE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,YE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$E=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,KE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ZE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,QE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,JE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ew=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sw=`float getShadowMask() {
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
}`,aw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ow=`#ifdef USE_SKINNING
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
#endif`,lw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uw=`#ifdef USE_SKINNING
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
#endif`,cw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pw=`#ifdef USE_TRANSMISSION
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
#endif`,mw=`#ifdef USE_TRANSMISSION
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
#endif`,gw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_w=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yw=`uniform sampler2D t2D;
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
}`,Mw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ew=`uniform float backgroundBlurriness;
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
}`,ww=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Aw=`#include <common>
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
}`,Rw=`#if DEPTH_PACKING == 3200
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
}`,bw=`#define DISTANCE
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
}`,Cw=`#define DISTANCE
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
}`,Pw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iw=`uniform float scale;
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
}`,Dw=`uniform vec3 diffuse;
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
}`,Nw=`#include <common>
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
}`,Uw=`uniform vec3 diffuse;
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
}`,Fw=`#define LAMBERT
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
}`,Ow=`#define LAMBERT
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
}`,kw=`#define MATCAP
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
}`,zw=`#define MATCAP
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
}`,Bw=`#define NORMAL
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
}`,Hw=`#define NORMAL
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
}`,Gw=`#define PHONG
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
}`,Vw=`#define PHONG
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
}`,Ww=`#define STANDARD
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
}`,Xw=`#define STANDARD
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
}`,qw=`#define TOON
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
}`,Yw=`#define TOON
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
}`,$w=`uniform float size;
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
}`,Kw=`uniform vec3 diffuse;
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
}`,Zw=`#include <common>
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
}`,Qw=`uniform vec3 color;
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
}`,Jw=`uniform float rotation;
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
}`,jw=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:y1,alphahash_pars_fragment:M1,alphamap_fragment:E1,alphamap_pars_fragment:w1,alphatest_fragment:T1,alphatest_pars_fragment:A1,aomap_fragment:R1,aomap_pars_fragment:b1,batching_pars_vertex:C1,batching_vertex:P1,begin_vertex:L1,beginnormal_vertex:I1,bsdfs:D1,iridescence_fragment:N1,bumpmap_pars_fragment:U1,clipping_planes_fragment:F1,clipping_planes_pars_fragment:O1,clipping_planes_pars_vertex:k1,clipping_planes_vertex:z1,color_fragment:B1,color_pars_fragment:H1,color_pars_vertex:G1,color_vertex:V1,common:W1,defaultnormal_vertex:X1,displacementmap_pars_vertex:q1,displacementmap_vertex:Y1,emissivemap_fragment:$1,emissivemap_pars_fragment:K1,colorspace_fragment:Z1,colorspace_pars_fragment:Q1,envmap_fragment:J1,envmap_common_pars_fragment:j1,envmap_pars_fragment:eE,envmap_pars_vertex:tE,envmap_physical_pars_fragment:dE,envmap_vertex:nE,fog_vertex:iE,fog_pars_vertex:rE,fog_fragment:sE,fog_pars_fragment:aE,gradientmap_pars_fragment:oE,lightmap_pars_fragment:lE,lights_lambert_fragment:uE,lights_lambert_pars_fragment:cE,lights_pars_begin:fE,lights_toon_fragment:hE,lights_toon_pars_fragment:pE,lights_phong_fragment:mE,lights_phong_pars_fragment:gE,lights_physical_fragment:vE,lights_physical_pars_fragment:_E,lights_fragment_begin:xE,lights_fragment_maps:SE,lights_fragment_end:yE,lightprobes_pars_fragment:ME,logdepthbuf_fragment:EE,logdepthbuf_pars_fragment:wE,logdepthbuf_pars_vertex:TE,logdepthbuf_vertex:AE,map_fragment:RE,map_pars_fragment:bE,map_particle_fragment:CE,map_particle_pars_fragment:PE,metalnessmap_fragment:LE,metalnessmap_pars_fragment:IE,morphinstance_vertex:DE,morphcolor_vertex:NE,morphnormal_vertex:UE,morphtarget_pars_vertex:FE,morphtarget_vertex:OE,normal_fragment_begin:kE,normal_fragment_maps:zE,normal_pars_fragment:BE,normal_pars_vertex:HE,normal_vertex:GE,normalmap_pars_fragment:VE,clearcoat_normal_fragment_begin:WE,clearcoat_normal_fragment_maps:XE,clearcoat_pars_fragment:qE,iridescence_pars_fragment:YE,opaque_fragment:$E,packing:KE,premultiplied_alpha_fragment:ZE,project_vertex:QE,dithering_fragment:JE,dithering_pars_fragment:jE,roughnessmap_fragment:ew,roughnessmap_pars_fragment:tw,shadowmap_pars_fragment:nw,shadowmap_pars_vertex:iw,shadowmap_vertex:rw,shadowmask_pars_fragment:sw,skinbase_vertex:aw,skinning_pars_vertex:ow,skinning_vertex:lw,skinnormal_vertex:uw,specularmap_fragment:cw,specularmap_pars_fragment:fw,tonemapping_fragment:dw,tonemapping_pars_fragment:hw,transmission_fragment:pw,transmission_pars_fragment:mw,uv_pars_fragment:gw,uv_pars_vertex:vw,uv_vertex:_w,worldpos_vertex:xw,background_vert:Sw,background_frag:yw,backgroundCube_vert:Mw,backgroundCube_frag:Ew,cube_vert:ww,cube_frag:Tw,depth_vert:Aw,depth_frag:Rw,distance_vert:bw,distance_frag:Cw,equirect_vert:Pw,equirect_frag:Lw,linedashed_vert:Iw,linedashed_frag:Dw,meshbasic_vert:Nw,meshbasic_frag:Uw,meshlambert_vert:Fw,meshlambert_frag:Ow,meshmatcap_vert:kw,meshmatcap_frag:zw,meshnormal_vert:Bw,meshnormal_frag:Hw,meshphong_vert:Gw,meshphong_frag:Vw,meshphysical_vert:Ww,meshphysical_frag:Xw,meshtoon_vert:qw,meshtoon_frag:Yw,points_vert:$w,points_frag:Kw,shadow_vert:Zw,shadow_frag:Qw,sprite_vert:Jw,sprite_frag:jw},Ce={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Ni={basic:{uniforms:Dn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Dn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Dn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Dn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Dn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Xe(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Dn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Dn([Ce.points,Ce.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Dn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Dn([Ce.common,Ce.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Dn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Dn([Ce.sprite,Ce.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:Dn([Ce.common,Ce.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:Dn([Ce.lights,Ce.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Ni.physical={uniforms:Dn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const Il={r:0,b:0,g:0},eT=new Pt,dx=new $e;dx.set(-1,0,0,0,1,0,0,0,1);function tT(t,e,n,i,r,s){const a=new Xe(0);let o=r===!0?0:1,l,u,d=null,g=0,f=null;function v(h){let x=h.isScene===!0?h.background:null;if(x&&x.isTexture){const S=h.backgroundBlurriness>0;x=e.get(x,S)}return x}function _(h){let x=!1;const S=v(h);S===null?p(a,o):S&&S.isColor&&(p(S,1),x=!0);const w=t.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function M(h,x){const S=v(x);S&&S.isCubeTexture?(u===void 0&&(u=new ct(new Zt(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:ga(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,T,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=S,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(eT.makeRotationFromEuler(x.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(dx),u.material.toneMapped=ut.getTransfer(S.colorSpace)!==xt,(d!==S||g!==S.version||f!==t.toneMapping)&&(u.material.needsUpdate=!0,d=S,g=S.version,f=t.toneMapping),u.layers.enableAll(),h.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ct(new dc(2,2),new An({name:"BackgroundMaterial",uniforms:ga(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:or,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ut.getTransfer(S.colorSpace)!==xt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||g!==S.version||f!==t.toneMapping)&&(l.material.needsUpdate=!0,d=S,g=S.version,f=t.toneMapping),l.layers.enableAll(),h.unshift(l,l.geometry,l.material,0,0,null))}function p(h,x){h.getRGB(Il,ax(t)),n.buffers.color.setClear(Il.r,Il.g,Il.b,x,s)}function c(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(h,x=1){a.set(h),o=x,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(h){o=h,p(a,o)},render:_,addToRenderList:M,dispose:c}}function nT(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function o(R,L,F,I,W){let $=!1;const N=g(R,I,F,L);s!==N&&(s=N,u(s.object)),$=v(R,I,F,W),$&&_(R,I,F,W),W!==null&&e.update(W,t.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,S(R,L,F,I),W!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return t.createVertexArray()}function u(R){return t.bindVertexArray(R)}function d(R){return t.deleteVertexArray(R)}function g(R,L,F,I){const W=I.wireframe===!0;let $=i[L.id];$===void 0&&($={},i[L.id]=$);const N=R.isInstancedMesh===!0?R.id:0;let k=$[N];k===void 0&&(k={},$[N]=k);let V=k[F.id];V===void 0&&(V={},k[F.id]=V);let G=V[W];return G===void 0&&(G=f(l()),V[W]=G),G}function f(R){const L=[],F=[],I=[];for(let W=0;W<n;W++)L[W]=0,F[W]=0,I[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:I,object:R,attributes:{},index:null}}function v(R,L,F,I){const W=s.attributes,$=L.attributes;let N=0;const k=F.getAttributes();for(const V in k)if(k[V].location>=0){const B=W[V];let ce=$[V];if(ce===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(ce=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(ce=R.instanceColor)),B===void 0||B.attribute!==ce||ce&&B.data!==ce.data)return!0;N++}return s.attributesNum!==N||s.index!==I}function _(R,L,F,I){const W={},$=L.attributes;let N=0;const k=F.getAttributes();for(const V in k)if(k[V].location>=0){let B=$[V];B===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(B=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(B=R.instanceColor));const ce={};ce.attribute=B,B&&B.data&&(ce.data=B.data),W[V]=ce,N++}s.attributes=W,s.attributesNum=N,s.index=I}function M(){const R=s.newAttributes;for(let L=0,F=R.length;L<F;L++)R[L]=0}function p(R){c(R,0)}function c(R,L){const F=s.newAttributes,I=s.enabledAttributes,W=s.attributeDivisors;F[R]=1,I[R]===0&&(t.enableVertexAttribArray(R),I[R]=1),W[R]!==L&&(t.vertexAttribDivisor(R,L),W[R]=L)}function h(){const R=s.newAttributes,L=s.enabledAttributes;for(let F=0,I=L.length;F<I;F++)L[F]!==R[F]&&(t.disableVertexAttribArray(F),L[F]=0)}function x(R,L,F,I,W,$,N){N===!0?t.vertexAttribIPointer(R,L,F,W,$):t.vertexAttribPointer(R,L,F,I,W,$)}function S(R,L,F,I){M();const W=I.attributes,$=F.getAttributes(),N=L.defaultAttributeValues;for(const k in $){const V=$[k];if(V.location>=0){let G=W[k];if(G===void 0&&(k==="instanceMatrix"&&R.instanceMatrix&&(G=R.instanceMatrix),k==="instanceColor"&&R.instanceColor&&(G=R.instanceColor)),G!==void 0){const B=G.normalized,ce=G.itemSize,ye=e.get(G);if(ye===void 0)continue;const J=ye.buffer,de=ye.type,ge=ye.bytesPerElement,fe=de===t.INT||de===t.UNSIGNED_INT||G.gpuType===vp;if(G.isInterleavedBufferAttribute){const he=G.data,xe=he.isInterleavedBuffer===!0?he.stride:he.itemSize,rt=G.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let pe=0;pe<V.locationSize;pe++)c(V.location+pe,he.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let pe=0;pe<V.locationSize;pe++)p(V.location+pe);t.bindBuffer(t.ARRAY_BUFFER,J);for(let pe=0;pe<V.locationSize;pe++)x(V.location+pe,ce/V.locationSize,de,B,xe*ge,(rt+ce/V.locationSize*pe)*ge,fe)}else{if(G.isInstancedBufferAttribute){for(let he=0;he<V.locationSize;he++)c(V.location+he,G.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let he=0;he<V.locationSize;he++)p(V.location+he);t.bindBuffer(t.ARRAY_BUFFER,J);for(let he=0;he<V.locationSize;he++)x(V.location+he,ce/V.locationSize,de,B,ce*ge,ce/V.locationSize*he*ge,fe)}}else if(N!==void 0){const B=N[k];if(B!==void 0)switch(B.length){case 2:t.vertexAttrib2fv(V.location,B);break;case 3:t.vertexAttrib3fv(V.location,B);break;case 4:t.vertexAttrib4fv(V.location,B);break;default:t.vertexAttrib1fv(V.location,B)}}}}h()}function w(){C();for(const R in i){const L=i[R];for(const F in L){const I=L[F];for(const W in I){const $=I[W];for(const N in $)d($[N].object),delete $[N];delete I[W]}}delete i[R]}}function T(R){if(i[R.id]===void 0)return;const L=i[R.id];for(const F in L){const I=L[F];for(const W in I){const $=I[W];for(const N in $)d($[N].object),delete $[N];delete I[W]}}delete i[R.id]}function m(R){for(const L in i){const F=i[L];for(const I in F){const W=F[I];if(W[R.id]===void 0)continue;const $=W[R.id];for(const N in $)d($[N].object),delete $[N];delete W[R.id]}}}function y(R){for(const L in i){const F=i[L],I=R.isInstancedMesh===!0?R.id:0,W=F[I];if(W!==void 0){for(const $ in W){const N=W[$];for(const k in N)d(N[k].object),delete N[k];delete W[$]}delete F[I],Object.keys(F).length===0&&delete i[L]}}}function C(){b(),a=!0,s!==r&&(s=r,u(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:m,initAttributes:M,enableAttribute:p,disableUnusedAttributes:h}}function iT(t,e,n){let i;function r(l){i=l}function s(l,u){t.drawArrays(i,l,u),n.update(u,i,1)}function a(l,u,d){d!==0&&(t.drawArraysInstanced(i,l,u,d),n.update(u,i,d))}function o(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let f=0;for(let v=0;v<d;v++)f+=u[v];n.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function rT(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const m=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(m){return!(m!==zi&&i.convert(m)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){const y=m===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==ei&&m!==ki&&!y&&i.convert(m)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const d=l(u);d!==u&&(Ye("WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);const g=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.logarithmicDepthBuffer===!0&&g===!1;n.reversedDepthBuffer===!0&&g===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&g===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const v=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=t.getParameter(t.MAX_TEXTURE_SIZE),p=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),c=t.getParameter(t.MAX_VERTEX_ATTRIBS),h=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),x=t.getParameter(t.MAX_VARYING_VECTORS),S=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),w=t.getParameter(t.MAX_SAMPLES),T=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:g,maxTextures:v,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:p,maxAttributes:c,maxVertexUniforms:h,maxVaryings:x,maxFragmentUniforms:S,maxSamples:w,samples:T}}function sT(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new yr,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,f){const v=g.length!==0||f||i!==0||r;return r=f,i=g.length,v},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(g,f){n=d(g,f,0)},this.setState=function(g,f,v){const _=g.clippingPlanes,M=g.clipIntersection,p=g.clipShadows,c=t.get(g);if(!r||_===null||_.length===0||s&&!p)s?d(null):u();else{const h=s?0:i,x=h*4;let S=c.clippingState||null;l.value=S,S=d(_,f,x,v);for(let w=0;w!==x;++w)S[w]=n[w];c.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=h}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(g,f,v,_){const M=g!==null?g.length:0;let p=null;if(M!==0){if(p=l.value,_!==!0||p===null){const c=v+M*4,h=f.matrixWorldInverse;o.getNormalMatrix(h),(p===null||p.length<c)&&(p=new Float32Array(c));for(let x=0,S=v;x!==M;++x,S+=4)a.copy(g[x]).applyMatrix4(h,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,p}}class Cp extends On{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ix(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Zt(5,5,5),s=new An({name:"CubemapFromEquirect",uniforms:ga(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Rn,blending:as});s.uniforms.tEquirect.value=n;const a=new ct(r,s),o=n.minFilter;return n.minFilter===Rr&&(n.minFilter=Vn),new ch(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}const T0=256,aT=3,oT=20,hx=256,px=16,lT=3,uT=new z,cT=new Xe;class Wu{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ch(1,10,null),this._boxMesh=new ct(new Zt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:a=256,position:o=uT}=s,l=this._renderer;this._setSize(a);const u=this._allocateTarget(),d=this._getSourceTarget(!0);n>0&&(d.texture.mipmapsAutoUpdate=!1);const g=l.autoClear,f=l.autoClearColor,v=l.autoClearDepth,_=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(cT));const p=new ch(i,r,d);return p.position.copy(o),p.update(l,e),l.autoClear=g,l.autoClearColor=f,l.autoClearDepth=v,l.autoClearStencil=_,e.background=M,n>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=b0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=R0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(T0,OM(e))}_fromTexture(e,n){e.mapping===da||e.mapping===Co?this._setSize(e.image.length===0?T0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=A0(e,!1,!1),i=Math.log2(e)-aT;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=A0(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const a=e.width>>n;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===da||e.mapping===Co?(this._cubemapMaterial===null&&(this._cubemapMaterial=b0()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=R0()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=fT(),this._integrationMaterial=dT());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/px);for(let a=0;a<=i;a++){const o=Wu.lodToRoughness(a,i);if(a>i-lT)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(n)+.5*Math.log2(6/(hx*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=hT());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function A0(t,e,n){return new Cp(t,{minFilter:Rr,generateMipmaps:e,type:Fn,colorSpace:Ou,depthBuffer:n})}function Ho(t,e,n){return new An({name:t,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:n,side:Rn,blending:as,depthTest:!1,depthWrite:!1})}function fT(){return Ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hx}u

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
	`)}function dT(){return Ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:px}},`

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
	`)}function hT(){return Ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${oT}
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
	`)}function R0(){return Ho("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function b0(){return Ho("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function pT(t){let e=new WeakMap,n=new WeakMap,i=null;function r(f,v=!1){return f==null?null:v?a(f):s(f)}function s(f){if(f&&f.isTexture){const v=f.mapping;if(v===Gc||v===Vc)if(e.has(f)){const _=e.get(f).texture;return o(_,f.mapping)}else{const _=f.image;if(_&&_.height>0){const M=new Cp(_.height);return M.fromEquirectangularTexture(t,f),e.set(f,M),f.addEventListener("dispose",u),o(M.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const v=f.mapping,_=v===Gc||v===Vc,M=v===da||v===Co;if(_||M){let p=n.get(f);const c=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==c)return i===null&&(i=new Wu(t)),p=_?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,n.set(f,p),p.texture;if(p!==void 0)return p.texture;{const h=f.image;return _&&h&&h.height>0||M&&h&&l(h)?(i===null&&(i=new Wu(t)),p=_?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,n.set(f,p),f.addEventListener("dispose",d),p.texture):null}}}return f}function o(f,v){return v===Gc?f.mapping=da:v===Vc&&(f.mapping=Co),f}function l(f){let v=0;const _=6;for(let M=0;M<_;M++)f[M]!==void 0&&v++;return v===_}function u(f){const v=f.target;v.removeEventListener("dispose",u);const _=e.get(v);_!==void 0&&(e.delete(v),_.dispose())}function d(f){const v=f.target;v.removeEventListener("dispose",d);const _=n.get(v);_!==void 0&&(n.delete(v),_.dispose())}function g(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:g}}function mT(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&ou("WebGLRenderer: "+i+" extension not supported."),r}}}function gT(t,e,n,i){const r={},s=new WeakMap,a=new FinalizationRegistry(_=>delete r[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const p in _.attributes)e.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete r[_.id],a.unregister(_);const M=s.get(_);M&&(e.remove(M),s.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,n.memory.geometries--}function u(_,M){return r[M.id]!==void 0||(M.addEventListener("dispose",o),r[M.id]=new WeakRef(M),a.register(M,M.id,M),n.memory.geometries++),M}function d(_){const M=_.attributes;for(const p in M)e.update(M[p],t.ARRAY_BUFFER)}function g(_){const M=_.index,p=_.attributes.position;let c=0;if(p===void 0)return;const h=M!==null?M.array.length:p.array.length/3-1,x=p.count>=65535?ex:j_,S=new x(Math.ceil(h/3)*6,1),w=S.array;if(M!==null){const m=M.array;c=M.version;for(let y=0,C=0;y<h;y+=3){const b=m[y+0],R=m[y+1],L=m[y+2];w[C++]=b,w[C++]=R,w[C++]=R,w[C++]=L,w[C++]=L,w[C++]=b}}else{c=p.version;for(let m=0,y=0;m<h;m+=3){const C=m+0,b=m+1,R=m+2;w[y++]=C,w[y++]=b,w[y++]=b,w[y++]=R,w[y++]=R,w[y++]=C}}S.version=c;const T=s.get(_);T&&e.remove(T),s.set(_,S)}function f(_){const M=s.get(_);if(M){const p=_.index;p!==null&&M.version<p.version&&g(_)}else g(_);return s.get(_)}function v(){for(const _ in r){const M=r[_].deref();M!==void 0&&l(M)}}return{get:u,update:d,getWireframeAttribute:f,dispose:v}}function vT(t,e,n){let i;function r(g){i=g}let s,a;function o(g){s=g.type,a=g.bytesPerElement}function l(g,f){t.drawElements(i,f,s,g*a),n.update(f,i,1)}function u(g,f,v){v!==0&&(t.drawElementsInstanced(i,f,s,g*a,v),n.update(f,i,v))}function d(g,f,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,g,0,v);let M=0;for(let p=0;p<v;p++)M+=f[p];n.update(M,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=d}function _T(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:gt("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function xT(t,e,n){const i=new WeakMap,r=new Ut;function s(a,o,l){const u=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=d!==void 0?d.length:0;let f=i.get(o);if(f===void 0||f.count!==g){let b=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",b)};var v=b;f!==void 0&&f.texture.dispose();const _=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,c=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let S=0;_===!0&&(S=1),M===!0&&(S=2),p===!0&&(S=3);let w=o.attributes.position.count*S,T=1;w>e.maxTextureSize&&(T=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const m=new Float32Array(w*T*4*g),y=new K_(m,w,T,g);y.type=ki,y.needsUpdate=!0;const C=S*4;for(let R=0;R<g;R++){const L=c[R],F=h[R],I=x[R],W=w*T*4*R;for(let $=0;$<L.count;$++){const N=$*C;_===!0&&(r.fromBufferAttribute(L,$),m[W+N+0]=r.x,m[W+N+1]=r.y,m[W+N+2]=r.z,m[W+N+3]=0),M===!0&&(r.fromBufferAttribute(F,$),m[W+N+4]=r.x,m[W+N+5]=r.y,m[W+N+6]=r.z,m[W+N+7]=0),p===!0&&(r.fromBufferAttribute(I,$),m[W+N+8]=r.x,m[W+N+9]=r.y,m[W+N+10]=r.z,m[W+N+11]=I.itemSize===4?r.w:1)}}f={count:g,texture:y,size:new ke(w,T)},i.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let _=0;for(let p=0;p<u.length;p++)_+=u[p];const M=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(t,"morphTargetBaseInfluence",M),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:s}}function ST(t,e,n,i,r){let s=new WeakMap;function a(u){const d=r.render.frame,g=u.geometry,f=e.get(u,g);if(s.get(f)!==d&&(e.update(f),s.set(f,d)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==d&&(n.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,t.ARRAY_BUFFER),s.set(u,d))),u.isSkinnedMesh){const v=u.skeleton;s.get(v)!==d&&(v.update(),s.set(v,d))}return f}function o(){s=new WeakMap}function l(u){const d=u.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),n.remove(d.instanceMatrix),d.instanceColor!==null&&n.remove(d.instanceColor)}return{update:a,dispose:o}}const yT={[fp]:"LINEAR_TONE_MAPPING",[dp]:"REINHARD_TONE_MAPPING",[hp]:"CINEON_TONE_MAPPING",[lc]:"ACES_FILMIC_TONE_MAPPING",[mp]:"AGX_TONE_MAPPING",[gp]:"NEUTRAL_TONE_MAPPING",[pp]:"CUSTOM_TONE_MAPPING"};function MT(t,e,n,i,r,s){const a=new On(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,u=null;const d=new Jt;d.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new yt([0,2,0,0,2,0],2));const g=new ox({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ct(d,g),v=new bp(-1,1,1,-1,0,1);let _=null,M=null,p=!1,c,h=null,x=[],S=!1;this.setSize=function(w,T){a.setSize(w,T),o!==null&&o.setSize(w,T),l!==null&&l.setSize(w,T);for(let m=0;m<x.length;m++){const y=x[m];y.setSize&&y.setSize(w,T)}},this.setEffects=function(w){x=w,S=x.length>0&&x[0].isRenderPass===!0;const T=a.width,m=a.height;x.length>0&&o===null&&(o=new On(T,m,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),l=new On(T,m,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));const y=r===!0&&x.some(C=>C.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&u===null&&(u=new pa(T,m),s===!0&&(u.format=br,u.type=ha)),a.dispose(),a.depthTexture=y?u:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let C=0;C<x.length;C++){const b=x[C];b.setSize&&b.setSize(T,m),y&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(u)}},this.begin=function(w,T){if(p||w.toneMapping===tr&&x.length===0)return!1;if(h=T,T!==null){const m=T.width,y=T.height;(a.width!==m||a.height!==y)&&this.setSize(m,y)}return S===!1&&w.setRenderTarget(a),c=w.toneMapping,w.toneMapping=tr,!0},this.hasRenderPass=function(){return S},this.end=function(w,T){w.toneMapping=c,p=!0;let m=a,y=o;for(let C=0;C<x.length;C++){const b=x[C];b.enabled!==!1&&(b.render(w,y,m,T),b.needsSwap!==!1&&(m=y,y=y===o?l:o))}if(_!==w.outputColorSpace||M!==w.toneMapping){_=w.outputColorSpace,M=w.toneMapping,g.defines={},ut.getTransfer(_)===xt&&(g.defines.SRGB_TRANSFER="");const C=yT[M];C&&(g.defines[C]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=m.texture,w.setRenderTarget(h),w.render(f,v),h=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),d.dispose(),g.dispose()}}const mx=new bn,gx=new pa(1,1),vx=new rx(1),_x=new K_,xx=new VM,Sx=new ix,C0=[],P0=[],L0=new Float32Array(16),I0=new Float32Array(9),D0=new Float32Array(4);function Ma(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=C0[r];if(s===void 0&&(s=new Float32Array(r),C0[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function jt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function en(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function pc(t,e){let n=P0[e];n===void 0&&(n=new Int32Array(e),P0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function ET(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function wT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(jt(n,e))return;t.uniform2fv(this.addr,e),en(n,e)}}function TT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(jt(n,e))return;t.uniform3fv(this.addr,e),en(n,e)}}function AT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(jt(n,e))return;t.uniform4fv(this.addr,e),en(n,e)}}function RT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(jt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),en(n,e)}else{if(jt(n,i))return;D0.set(i),t.uniformMatrix2fv(this.addr,!1,D0),en(n,i)}}function bT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(jt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),en(n,e)}else{if(jt(n,i))return;I0.set(i),t.uniformMatrix3fv(this.addr,!1,I0),en(n,i)}}function CT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(jt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),en(n,e)}else{if(jt(n,i))return;L0.set(i),t.uniformMatrix4fv(this.addr,!1,L0),en(n,i)}}function PT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function LT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(jt(n,e))return;t.uniform2iv(this.addr,e),en(n,e)}}function IT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(jt(n,e))return;t.uniform3iv(this.addr,e),en(n,e)}}function DT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(jt(n,e))return;t.uniform4iv(this.addr,e),en(n,e)}}function NT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function UT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(jt(n,e))return;t.uniform2uiv(this.addr,e),en(n,e)}}function FT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(jt(n,e))return;t.uniform3uiv(this.addr,e),en(n,e)}}function OT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(jt(n,e))return;t.uniform4uiv(this.addr,e),en(n,e)}}function mc(t){return t.version===0&&(t.compareFunction=W_,t.needsUpdate=!0),t}function kT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=mc(gx):s=mx,n.setTexture2D(e||s,r)}function zT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||xx,r)}function BT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=mc(vx):s=Sx,n.setTextureCube(e||s,r)}function HT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||_x,r)}function GT(t){switch(t){case 5126:return ET;case 35664:return wT;case 35665:return TT;case 35666:return AT;case 35674:return RT;case 35675:return bT;case 35676:return CT;case 5124:case 35670:return PT;case 35667:case 35671:return LT;case 35668:case 35672:return IT;case 35669:case 35673:return DT;case 5125:return NT;case 36294:return UT;case 36295:return FT;case 36296:return OT;case 35678:case 36198:case 36298:case 36306:case 35682:return kT;case 35679:case 36299:case 36307:return zT;case 35680:case 36300:case 36308:case 36293:return BT;case 36289:case 36303:case 36311:case 36292:return HT}}function VT(t,e){t.uniform1fv(this.addr,e)}function WT(t,e){const n=Ma(e,this.size,2);t.uniform2fv(this.addr,n)}function XT(t,e){const n=Ma(e,this.size,3);t.uniform3fv(this.addr,n)}function qT(t,e){const n=Ma(e,this.size,4);t.uniform4fv(this.addr,n)}function YT(t,e){const n=Ma(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function $T(t,e){const n=Ma(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function KT(t,e){const n=Ma(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function ZT(t,e){t.uniform1iv(this.addr,e)}function QT(t,e){t.uniform2iv(this.addr,e)}function JT(t,e){t.uniform3iv(this.addr,e)}function jT(t,e){t.uniform4iv(this.addr,e)}function eA(t,e){t.uniform1uiv(this.addr,e)}function tA(t,e){t.uniform2uiv(this.addr,e)}function nA(t,e){t.uniform3uiv(this.addr,e)}function iA(t,e){t.uniform4uiv(this.addr,e)}function rA(t,e,n){const i=this.cache,r=e.length,s=pc(n,r);jt(i,s)||(t.uniform1iv(this.addr,s),en(i,s));let a;this.type===t.SAMPLER_2D_SHADOW?a=mc(gx):a=mx;for(let o=0;o!==r;++o)n.setTexture2D(e[o]||a,s[o])}function sA(t,e,n){const i=this.cache,r=e.length,s=pc(n,r);jt(i,s)||(t.uniform1iv(this.addr,s),en(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||xx,s[a])}function aA(t,e,n){const i=this.cache,r=e.length,s=pc(n,r);jt(i,s)||(t.uniform1iv(this.addr,s),en(i,s));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=mc(vx):a=Sx;for(let o=0;o!==r;++o)n.setTextureCube(e[o]||a,s[o])}function oA(t,e,n){const i=this.cache,r=e.length,s=pc(n,r);jt(i,s)||(t.uniform1iv(this.addr,s),en(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||_x,s[a])}function lA(t){switch(t){case 5126:return VT;case 35664:return WT;case 35665:return XT;case 35666:return qT;case 35674:return YT;case 35675:return $T;case 35676:return KT;case 5124:case 35670:return ZT;case 35667:case 35671:return QT;case 35668:case 35672:return JT;case 35669:case 35673:return jT;case 5125:return eA;case 36294:return tA;case 36295:return nA;case 36296:return iA;case 35678:case 36198:case 36298:case 36306:case 35682:return rA;case 35679:case 36299:case 36307:return sA;case 35680:case 36300:case 36308:case 36293:return aA;case 36289:case 36303:case 36311:case 36292:return oA}}class uA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=GT(n.type)}}class cA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=lA(n.type)}}class fA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const vf=/(\w+)(\])?(\[|\.)?/g;function N0(t,e){t.seq.push(e),t.map[e.id]=e}function dA(t,e,n){const i=t.name,r=i.length;for(vf.lastIndex=0;;){const s=vf.exec(i),a=vf.lastIndex;let o=s[1];const l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===r){N0(n,u===void 0?new uA(o,t,e):new cA(o,t,e));break}else{let g=n.map[o];g===void 0&&(g=new fA(o),N0(n,g)),n=g}}}class lu{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);dA(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function U0(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const hA=37297;let pA=0;function mA(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const F0=new $e;function gA(t){ut._getMatrix(F0,ut.workingColorSpace,t);const e=`mat3( ${F0.elements.map(n=>n.toFixed(4))} )`;switch(ut.getTransfer(t)){case ku:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function O0(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+mA(t.getShaderSource(e),o)}else return s}function vA(t,e){const n=gA(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const _A={[fp]:"Linear",[dp]:"Reinhard",[hp]:"Cineon",[lc]:"ACESFilmic",[mp]:"AgX",[gp]:"Neutral",[pp]:"Custom"};function xA(t,e){const n=_A[e];return n===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Dl=new z;function SA(){ut.getLuminanceCoefficients(Dl);const t=Dl.x.toFixed(4),e=Dl.y.toFixed(4),n=Dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Za).join(`
`)}function MA(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function EA(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Za(t){return t!==""}function k0(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function z0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const wA=/^[ \t]*#include +<([\w\d./]+)>/gm;function fh(t){return t.replace(wA,TA)}function TA(t,e){const n=nt[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return fh(n)}const AA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function B0(t){return t.replace(AA,RA)}function RA(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function H0(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const bA={[tu]:"SHADOWMAP_TYPE_PCF",[Ka]:"SHADOWMAP_TYPE_VSM"};function CA(t){return bA[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const PA={[Co]:"ENVMAP_MODE_REFRACTION"};function LA(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":PA[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const IA={[D_]:"ENVMAP_BLENDING_MULTIPLY",[yM]:"ENVMAP_BLENDING_MIX",[MM]:"ENVMAP_BLENDING_ADD"};function DA(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":IA[t.combine]||"ENVMAP_BLENDING_NONE"}function NA(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=CA(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=LA(n),g=DA(n),f=yA(n),v=MA(s),_=r.createProgram();let M,p,c=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(M=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Za).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Za).join(`
`),p.length>0&&(p+=`
`)):(M=[H0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Za).join(`
`),p=[H0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",n.envMap?"#define "+g:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==tr?"#define TONE_MAPPING":"",n.toneMapping!==tr?nt.tonemapping_pars_fragment:"",n.toneMapping!==tr?xA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,vA("linearToOutputTexel",n.outputColorSpace),SA(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Za).join(`
`)),a=fh(a),a=k0(a,n),a=z0(a,n),o=fh(o),o=k0(o,n),o=z0(o,n),a=B0(a),o=B0(o),n.isRawShaderMaterial!==!0&&(c=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",n.glslVersion===Qm?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Qm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const h=c+M+a,x=c+p+o,S=U0(r,r.VERTEX_SHADER,h),w=U0(r,r.FRAGMENT_SHADER,x);r.attachShader(_,S),r.attachShader(_,w),n.index0AttributeName!==void 0?r.bindAttribLocation(_,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function T(b){if(t.debug.checkShaderErrors){const R=r.getProgramInfoLog(_)||"",L=r.getShaderInfoLog(S)||"",F=r.getShaderInfoLog(w)||"",I=R.trim(),W=L.trim(),$=F.trim();let N=!0,k=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(N=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,_,S,w);else{const V=O0(r,S,"vertex"),G=O0(r,w,"fragment");gt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+I+`
`+V+`
`+G)}else I!==""?Ye("WebGLProgram: Program Info Log:",I):(W===""||$==="")&&(k=!1);k&&(b.diagnostics={runnable:N,programLog:I,vertexShader:{log:W,prefix:M},fragmentShader:{log:$,prefix:p}})}r.deleteShader(S),r.deleteShader(w),m=new lu(r,_),y=EA(r,_)}let m;this.getUniforms=function(){return m===void 0&&T(this),m};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let C=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(_,hA)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=pA++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=w,this}let UA=0;class FA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new OA(e),n.set(e,i)),i}}class OA{constructor(e){this.id=UA++,this.code=e,this.usedTimes=0}}function kA(t){return t===ds||t===Uu||t===Fu}function zA(t,e,n,i,r,s){const a=new Z_,o=new FA,l=new Set,u=[],d=new Map,g=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(m){return l.add(m),m===0?"uv":`uv${m}`}function _(m,y,C,b,R,L){const F=b.fog,I=R.geometry,W=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?b.environment:null,$=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,N=e.get(m.envMap||W,$),k=f[m.type];let V=i.precision;m.precision!==null&&(V=i.getMaxPrecision(m.precision),V!==m.precision&&Ye("WebGLProgram.getParameters:",m.precision,"not supported, using",V,"instead."));const G=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,B=G!==void 0?G.length:0;let ce=0;I.morphAttributes.position!==void 0&&(ce=1),I.morphAttributes.normal!==void 0&&(ce=2),I.morphAttributes.color!==void 0&&(ce=3);let ye,J,de,ge;if(k){const Se=Ni[k];ye=Se.vertexShader,J=Se.fragmentShader}else{ye=m.vertexShader,J=m.fragmentShader;const Se=o.getVertexShaderStage(m),Ve=o.getFragmentShaderStage(m);o.update(m,Se,Ve),de=Se.id,ge=Ve.id}const fe=t.getRenderTarget(),he=t.state.buffers.depth.getReversed(),xe=R.isInstancedMesh===!0,rt=R.isBatchedMesh===!0,pe=!!m.map,Qe=!!m.matcap,Fe=!!N,ze=Fe&&N.isPMREMTexture===!0,dt=!!m.aoMap,mt=!!m.lightMap,qe=!!m.bumpMap&&m.wireframe===!1,je=!!m.normalMap,Lt=!!m.displacementMap,st=!!m.emissiveMap,At=!!m.metalnessMap,Mt=!!m.roughnessMap,Rt=m.anisotropy>0,H=m.clearcoat>0,et=m.diffuseRoughness>0,We=m.dispersion>0,Ke=m.retroreflectivity>0,Me=m.iridescence>0,Je=m.sheen>0,Te=m.transmission>0,Be=Rt&&!!m.anisotropyMap,P=H&&!!m.clearcoatMap,E=H&&!!m.clearcoatNormalMap,X=H&&!!m.clearcoatRoughnessMap,ae=et&&!!m.diffuseRoughnessMap,se=Me&&!!m.iridescenceMap,K=Me&&!!m.iridescenceThicknessMap,ne=Je&&!!m.sheenColorMap,Y=Je&&!!m.sheenRoughnessMap,ie=!!m.specularMap,me=!!m.specularColorMap,D=!!m.specularIntensityMap,re=Te&&!!m.transmissionMap,te=Te&&!!m.thicknessMap,U=!!m.gradientMap,q=!!m.alphaMap,j=m.alphaTest>0,le=!!m.alphaHash,ve=!!m.extensions;let ue=tr;m.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(ue=t.toneMapping);const be=ze?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Ge={shaderID:k,shaderType:m.type,shaderName:m.name,vertexShader:ye,fragmentShader:J,defines:m.defines,customVertexShaderID:de,customFragmentShaderID:ge,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:V,batching:rt,batchingColor:rt&&R._colorsTexture!==null,instancing:xe,instancingColor:xe&&R.instanceColor!==null,instancingMorph:xe&&R.morphTexture!==null,outputColorSpace:fe===null?t.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:pe,matcap:Qe,envMap:Fe,envMapMode:Fe&&N.mapping,envMapPMREM:ze,envMapMaxLod:ze?be.length-1:null,envMapSize:ze?be[0].width:null,aoMap:dt,lightMap:mt,bumpMap:qe,normalMap:je,displacementMap:Lt,emissiveMap:st,normalMapObjectSpace:je&&m.normalMapType===TM,normalMapTangentSpace:je&&m.normalMapType===sh,packedNormalMap:je&&m.normalMapType===sh&&kA(m.normalMap.format),metalnessMap:At,roughnessMap:Mt,anisotropy:Rt,anisotropyMap:Be,clearcoat:H,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:X,diffuseRoughness:et,diffuseRoughnessMap:ae,dispersion:We,retroreflection:Ke,iridescence:Me,iridescenceMap:se,iridescenceThicknessMap:K,sheen:Je,sheenColorMap:ne,sheenRoughnessMap:Y,specularMap:ie,specularColorMap:me,specularIntensityMap:D,transmission:Te,transmissionMap:re,thicknessMap:te,gradientMap:U,opaque:m.transparent===!1&&m.blending===uo&&m.alphaToCoverage===!1,alphaMap:q,alphaTest:j,alphaHash:le,combine:m.combine,mapUv:pe&&v(m.map.channel),aoMapUv:dt&&v(m.aoMap.channel),lightMapUv:mt&&v(m.lightMap.channel),bumpMapUv:qe&&v(m.bumpMap.channel),normalMapUv:je&&v(m.normalMap.channel),displacementMapUv:Lt&&v(m.displacementMap.channel),emissiveMapUv:st&&v(m.emissiveMap.channel),metalnessMapUv:At&&v(m.metalnessMap.channel),roughnessMapUv:Mt&&v(m.roughnessMap.channel),anisotropyMapUv:Be&&v(m.anisotropyMap.channel),clearcoatMapUv:P&&v(m.clearcoatMap.channel),clearcoatNormalMapUv:E&&v(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&v(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&v(m.diffuseRoughnessMap.channel),iridescenceMapUv:se&&v(m.iridescenceMap.channel),iridescenceThicknessMapUv:K&&v(m.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&v(m.sheenColorMap.channel),sheenRoughnessMapUv:Y&&v(m.sheenRoughnessMap.channel),specularMapUv:ie&&v(m.specularMap.channel),specularColorMapUv:me&&v(m.specularColorMap.channel),specularIntensityMapUv:D&&v(m.specularIntensityMap.channel),transmissionMapUv:re&&v(m.transmissionMap.channel),thicknessMapUv:te&&v(m.thicknessMap.channel),alphaMapUv:q&&v(m.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(je||Rt),vertexNormals:!!I.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!I.attributes.uv&&(pe||q),fog:!!F,useFog:m.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||I.attributes.normal===void 0&&je===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:he,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:ce,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:L.filter(Se=>Se.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:t.shadowMap.enabled&&C.length>0,shadowMapType:t.shadowMap.type,toneMapping:ue,decodeVideoTexture:pe&&m.map.isVideoTexture===!0&&ut.getTransfer(m.map.colorSpace)===xt,decodeVideoTextureEmissive:st&&m.emissiveMap.isVideoTexture===!0&&ut.getTransfer(m.emissiveMap.colorSpace)===xt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Fi,flipSided:m.side===Rn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ve&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&m.extensions.multiDraw===!0||rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function M(m){const y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(const C in m.defines)y.push(C),y.push(m.defines[C]);return m.isRawShaderMaterial===!1&&(p(y,m),c(y,m),y.push(t.outputColorSpace)),y.push(m.customProgramCacheKey),y.join()}function p(m,y){m.push(y.precision),m.push(y.outputColorSpace),m.push(y.envMapMode),m.push(y.envMapPMREM),m.push(y.envMapMaxLod),m.push(y.envMapSize),m.push(y.mapUv),m.push(y.alphaMapUv),m.push(y.lightMapUv),m.push(y.aoMapUv),m.push(y.bumpMapUv),m.push(y.normalMapUv),m.push(y.displacementMapUv),m.push(y.emissiveMapUv),m.push(y.metalnessMapUv),m.push(y.roughnessMapUv),m.push(y.anisotropyMapUv),m.push(y.clearcoatMapUv),m.push(y.clearcoatNormalMapUv),m.push(y.clearcoatRoughnessMapUv),m.push(y.diffuseRoughnessMapUv),m.push(y.iridescenceMapUv),m.push(y.iridescenceThicknessMapUv),m.push(y.sheenColorMapUv),m.push(y.sheenRoughnessMapUv),m.push(y.specularMapUv),m.push(y.specularColorMapUv),m.push(y.specularIntensityMapUv),m.push(y.transmissionMapUv),m.push(y.thicknessMapUv),m.push(y.combine),m.push(y.fogExp2),m.push(y.sizeAttenuation),m.push(y.morphTargetsCount),m.push(y.numSunLights),m.push(y.numDirLights),m.push(y.numPointLights),m.push(y.numSpotLights),m.push(y.numSpotLightMaps),m.push(y.numHemiLights),m.push(y.numRectAreaLights),m.push(y.numSunLightShadows),m.push(y.numDirLightShadows),m.push(y.numPointLightShadows),m.push(y.numSpotLightShadows),m.push(y.numSpotLightShadowsWithMaps),m.push(y.numLightProbes),m.push(y.numLightProbeGrids),m.push(y.shadowMapType),m.push(y.toneMapping),m.push(y.numClippingPlanes),m.push(y.numClipIntersection),m.push(y.depthPacking)}function c(m,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function h(m){const y=f[m.type];let C;if(y){const b=Ni[y];C=No.clone(b.uniforms)}else C=m.uniforms;return C}function x(m,y){let C=d.get(y);return C!==void 0?++C.usedTimes:(C=new NA(t,y,m,r),u.push(C),d.set(y,C)),C}function S(m){if(--m.usedTimes===0){const y=u.indexOf(m);u[y]=u[u.length-1],u.pop(),d.delete(m.cacheKey),m.destroy()}}function w(m){o.remove(m)}function T(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:h,acquireProgram:x,releaseProgram:S,releaseShaderCache:w,programs:u,dispose:T}}function BA(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function HA(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function G0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function V0(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(f){let v=0;return f.isInstancedMesh&&(v+=2),f.isSkinnedMesh&&(v+=1),v}function o(f,v,_,M,p,c){let h=t[e];return h===void 0?(h={id:f.id,object:f,geometry:v,material:_,materialVariant:a(f),groupOrder:M,renderOrder:f.renderOrder,z:p,group:c},t[e]=h):(h.id=f.id,h.object=f,h.geometry=v,h.material=_,h.materialVariant=a(f),h.groupOrder=M,h.renderOrder=f.renderOrder,h.z=p,h.group=c),e++,h}function l(f,v,_,M,p,c,h){h.reversedDepth===!0&&(p=-p);const x=o(f,v,_,M,p,c);_.transmission>0?i.push(x):_.transparent===!0?r.push(x):n.push(x)}function u(f,v,_,M,p,c){const h=o(f,v,_,M,p,c);_.transmission>0?i.unshift(h):_.transparent===!0?r.unshift(h):n.unshift(h)}function d(f,v){n.length>1&&n.sort(f||HA),i.length>1&&i.sort(v||G0),r.length>1&&r.sort(v||G0)}function g(){for(let f=e,v=t.length;f<v;f++){const _=t[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:g,sort:d}}function GA(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new V0,t.set(i,[a])):r>=s.length?(a=new V0,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function VA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new z,color:new Xe};break;case"SpotLight":n={position:new z,direction:new z,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new z,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new z,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":n={color:new Xe,position:new z,halfWidth:new z,halfHeight:new z};break}return t[e.id]=n,n}}}function WA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let XA=0;function qA(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function YA(t){const e=new VA,n=WA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new z);const r=new z,s=new Pt,a=new Pt;function o(u){let d=0,g=0,f=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let v=0,_=0,M=0,p=0,c=0,h=0,x=0,S=0,w=0,T=0,m=0,y=0,C=0,b=0;u.sort(qA);for(let L=0,F=u.length;L<F;L++){const I=u[L],W=I.color,$=I.intensity,N=I.distance;let k=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ds?k=I.shadow.map.texture:k=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)d+=W.r*$,g+=W.g*$,f+=W.b*$;else if(I.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(I.sh.coefficients[V],$);b++}else if(I.isSunLight){const V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const G=I.shadow,B=n.get(I);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[_]=B,i.sunShadowMap[_]=k;const ce=G.getViewportCount();for(let ye=0;ye<ce;ye++)i.sunShadowMatrix[M+ye]=G.getMatrix(ye),i.sunShadowCascade[M+ye]=G._cascadeData[ye];M+=ce,_++}i.sun[v]=V,v++}else if(I.isDirectionalLight){const V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const G=I.shadow,B=n.get(I);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,i.directionalShadow[p]=B,i.directionalShadowMap[p]=k,i.directionalShadowMatrix[p]=I.shadow.matrix,w++}i.directional[p]=V,p++}else if(I.isSpotLight){const V=e.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(W).multiplyScalar($),V.distance=N,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,i.spot[h]=V;const G=I.shadow;if(I.map&&(i.spotLightMap[y]=I.map,y++,G.updateMatrices(I),I.castShadow&&C++),i.spotLightMatrix[h]=G.matrix,I.castShadow){const B=n.get(I);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,i.spotShadow[h]=B,i.spotShadowMap[h]=k,m++}h++}else if(I.isRectAreaLight){const V=e.get(I);V.color.copy(W).multiplyScalar($),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),i.rectArea[x]=V,x++}else if(I.isPointLight){const V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){const G=I.shadow,B=n.get(I);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,B.shadowCameraNear=G.camera.near,B.shadowCameraFar=G.camera.far,i.pointShadow[c]=B,i.pointShadowMap[c]=k,i.pointShadowMatrix[c]=I.shadow.matrix,T++}i.point[c]=V,c++}else if(I.isHemisphereLight){const V=e.get(I);V.skyColor.copy(I.color).multiplyScalar($),V.groundColor.copy(I.groundColor).multiplyScalar($),i.hemi[S]=V,S++}}x>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2):(i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=g,i.ambient[2]=f;const R=i.hash;(R.sunLength!==v||R.directionalLength!==p||R.pointLength!==c||R.spotLength!==h||R.rectAreaLength!==x||R.hemiLength!==S||R.numSunShadows!==_||R.numDirectionalShadows!==w||R.numPointShadows!==T||R.numSpotShadows!==m||R.numSpotMaps!==y||R.numLightProbes!==b)&&(i.sun.length=v,i.directional.length=p,i.spot.length=h,i.rectArea.length=x,i.point.length=c,i.hemi.length=S,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+y-C,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=b,R.sunLength=v,R.directionalLength=p,R.pointLength=c,R.spotLength=h,R.rectAreaLength=x,R.hemiLength=S,R.numSunShadows=_,R.numDirectionalShadows=w,R.numPointShadows=T,R.numSpotShadows=m,R.numSpotMaps=y,R.numLightProbes=b,i.version=XA++)}function l(u,d){let g=0,f=0,v=0,_=0,M=0,p=0;const c=d.matrixWorldInverse;for(let h=0,x=u.length;h<x;h++){const S=u[h];if(S.isSunLight){const w=i.sun[g];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(c),g++}else if(S.isDirectionalLight){const w=i.directional[f];w.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(c),f++}else if(S.isSpotLight){const w=i.spot[_];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(c),w.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(c),_++}else if(S.isRectAreaLight){const w=i.rectArea[M];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(c),a.identity(),s.copy(S.matrixWorld),s.premultiply(c),a.extractRotation(s),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),M++}else if(S.isPointLight){const w=i.point[v];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(c),v++}else if(S.isHemisphereLight){const w=i.hemi[p];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(c),p++}}}return{setup:o,setupView:l,state:i}}function W0(t){const e=new YA(t),n=[],i=[],r=[];function s(g){d.camera=g,n.length=0,i.length=0,r.length=0}function a(g){g.isLightProbeGrid?r.push(g):n.push(g)}function o(g){i.push(g)}function l(){e.setup(n),r.sort((g,f)=>g.priority-f.priority||g.id-f.id)}function u(g){e.setupView(n,g)}const d={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o}}function $A(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new W0(t),e.set(r,[o])):s>=a.length?(o=new W0(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const KA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ZA=`uniform sampler2D shadow_pass;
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
}`,QA=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],JA=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],X0=new Pt,Ha=new z,_f=new z;function jA(t,e,n){let i=new Do;const r=new ke,s=new ke,a=new Ut,o=new f1,l=new d1,u={},d=n.maxTextureSize,g={[or]:Rn,[Rn]:or,[Fi]:Fi},f=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:KA,fragmentShader:ZA}),v=f.clone();v.defines.HORIZONTAL_PASS=1;const _=new Jt;_.setAttribute("position",new Yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new ct(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tu;let c=this.type;this.render=function(T,m,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===P_&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=tu);const C=t.getRenderTarget(),b=t.getActiveCubeFace(),R=t.getActiveMipmapLevel(),L=t.state;L.setBlending(as),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const F=c!==this.type;F&&m.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(W=>W.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,W=T.length;I<W;I++){const $=T[I],N=$.shadow;if(N===void 0){Ye("WebGLShadowMap:",$,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);const k=N.getFrameExtents();r.multiply(k),s.copy(N.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/k.x),r.x=s.x*k.x,N.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/k.y),r.y=s.y*k.y,N.mapSize.y=s.y));const V=t.state.buffers.depth.getReversed();if(N.camera._reversedDepth=V,N.map===null||F===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Ka){if($.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new On(r.x,r.y,{format:ds,type:Fn,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),N.map.texture.name=$.name+".shadowMap",N.map.depthTexture=new pa(r.x,r.y,ki),N.map.depthTexture.name=$.name+".shadowMapDepth",N.map.depthTexture.format=zr,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=fn,N.map.depthTexture.magFilter=fn}else $.isPointLight?(N.map=new Cp(r.x),N.map.depthTexture=new rx(r.x,Gi)):(N.map=new On(r.x,r.y),N.map.depthTexture=new pa(r.x,r.y,Gi)),N.map.depthTexture.name=$.name+".shadowMap",N.map.depthTexture.format=zr,this.type===tu?(N.map.depthTexture.compareFunction=V?V_:G_,N.map.depthTexture.minFilter=Vn,N.map.depthTexture.magFilter=Vn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=fn,N.map.depthTexture.magFilter=fn);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==r.x||N.map.height!==r.y)&&N.map.setSize(r.x,r.y);const G=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();$.isPointLight!==!0&&N.updateMatrices($,y);const B=N.camera.layers.mask&4294967294?N.camera.layers:y.layers;for(let ce=0;ce<G;ce++){const ye=N.getCamera(ce);if($.isPointLight){const J=N.camera,de=N.matrix,ge=$.distance||J.far;ge!==J.far&&(J.far=ge,J.updateProjectionMatrix()),Ha.setFromMatrixPosition($.matrixWorld),J.position.copy(Ha),_f.copy(J.position),_f.add(QA[ce]),J.up.copy(JA[ce]),J.lookAt(_f),J.updateMatrixWorld(),de.makeTranslation(-Ha.x,-Ha.y,-Ha.z),X0.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),N._frustum.setFromProjectionMatrix(X0,J.coordinateSystem,J.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)t.setRenderTarget(N.map,ce),t.clear();else{ce===0&&(t.setRenderTarget(N.map),t.clear());const J=N.getViewport(ce);a.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),L.viewport(a)}i=N.getFrustum(ce),S(m,y,ye,$,B,this.type)}N.isPointLightShadow!==!0&&this.type===Ka&&h(N,y),N.needsUpdate=!1}c=this.type,p.needsUpdate=!1,t.setRenderTarget(C,b,R)};function h(T,m){const y=e.update(M);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,v.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,v.needsUpdate=!0),T.mapPass===null?T.mapPass=new On(r.x,r.y,{format:ds,type:Fn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,t.setRenderTarget(T.mapPass),t.clear(),t.renderBufferDirect(m,null,y,f,M,null),v.uniforms.shadow_pass.value=T.mapPass.texture,v.uniforms.resolution.value.set(T.map.width,T.map.height),v.uniforms.radius.value=T.radius,t.setRenderTarget(T.map),t.clear(),t.renderBufferDirect(m,null,y,v,M,null)}function x(T,m,y,C){let b=null;const R=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)b=R;else if(b=y.isPointLight===!0?l:o,t.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){const L=b.uuid,F=m.uuid;let I=u[L];I===void 0&&(I={},u[L]=I);let W=I[F];W===void 0&&(W=b.clone(),I[F]=W,m.addEventListener("dispose",w)),b=W}if(b.visible=m.visible,b.wireframe=m.wireframe,C===Ka?b.side=m.shadowSide!==null?m.shadowSide:m.side:b.side=m.shadowSide!==null?m.shadowSide:g[m.side],b.alphaMap=m.alphaMap,b.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,b.map=m.map,b.clipShadows=m.clipShadows,b.clippingPlanes=m.clippingPlanes,b.clipIntersection=m.clipIntersection,b.displacementMap=m.displacementMap,b.displacementScale=m.displacementScale,b.displacementBias=m.displacementBias,b.wireframeLinewidth=m.wireframeLinewidth,b.linewidth=m.linewidth,y.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const L=t.properties.get(b);L.light=y}return b}function S(T,m,y,C,b,R){if(T.visible===!1)return;if(T.layers.test(b)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&R===Ka)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);const I=e.update(T),W=T.material;if(Array.isArray(W)){const $=I.groups;for(let N=0,k=$.length;N<k;N++){const V=$[N],G=W[V.materialIndex];if(G&&G.visible){const B=x(T,G,C,R);T.onBeforeShadow(t,T,m,y,I,B,V),t.renderBufferDirect(y,null,I,B,T,V),T.onAfterShadow(t,T,m,y,I,B,V)}}}else if(W.visible){const $=x(T,W,C,R);T.onBeforeShadow(t,T,m,y,I,$,null),t.renderBufferDirect(y,null,I,$,T,null),T.onAfterShadow(t,T,m,y,I,$,null)}}const F=T.children;for(let I=0,W=F.length;I<W;I++)S(F[I],m,y,C,b,R)}function w(T){T.target.removeEventListener("dispose",w);for(const y in u){const C=u[y],b=T.target.uuid;b in C&&(C[b].dispose(),delete C[b])}}}function eR(t,e){function n(){let D=!1;const re=new Ut;let te=null;const U=new Ut(0,0,0,0);return{setMask:function(q){te!==q&&!D&&(t.colorMask(q,q,q,q),te=q)},setLocked:function(q){D=q},setClear:function(q,j,le,ve,ue){ue===!0&&(q*=ve,j*=ve,le*=ve),re.set(q,j,le,ve),U.equals(re)===!1&&(t.clearColor(q,j,le,ve),U.copy(re))},reset:function(){D=!1,te=null,U.set(-1,0,0,0)}}}function i(){let D=!1,re=!1,te=null,U=null,q=null;return{setReversed:function(j){if(re!==j){const le=e.get("EXT_clip_control");j?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT),re=j;const ve=q;q=null,this.setClear(ve)}},getReversed:function(){return re},setTest:function(j){j?he(t.DEPTH_TEST):xe(t.DEPTH_TEST)},setMask:function(j){te!==j&&!D&&(t.depthMask(j),te=j)},setFunc:function(j){if(re&&(j=UM[j]),U!==j){switch(j){case yd:t.depthFunc(t.NEVER);break;case Md:t.depthFunc(t.ALWAYS);break;case Ed:t.depthFunc(t.LESS);break;case bo:t.depthFunc(t.LEQUAL);break;case wd:t.depthFunc(t.EQUAL);break;case Td:t.depthFunc(t.GEQUAL);break;case Ad:t.depthFunc(t.GREATER);break;case Rd:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}U=j}},setLocked:function(j){D=j},setClear:function(j){q!==j&&(q=j,re&&(j=1-j),t.clearDepth(j))},reset:function(){D=!1,te=null,U=null,q=null,re=!1}}}function r(){let D=!1,re=null,te=null,U=null,q=null,j=null,le=null,ve=null,ue=null;return{setTest:function(be){D||(be?he(t.STENCIL_TEST):xe(t.STENCIL_TEST))},setMask:function(be){re!==be&&!D&&(t.stencilMask(be),re=be)},setFunc:function(be,Ge,Se){(te!==be||U!==Ge||q!==Se)&&(t.stencilFunc(be,Ge,Se),te=be,U=Ge,q=Se)},setOp:function(be,Ge,Se){(j!==be||le!==Ge||ve!==Se)&&(t.stencilOp(be,Ge,Se),j=be,le=Ge,ve=Se)},setLocked:function(be){D=be},setClear:function(be){ue!==be&&(t.clearStencil(be),ue=be)},reset:function(){D=!1,re=null,te=null,U=null,q=null,j=null,le=null,ve=null,ue=null}}}const s=new n,a=new i,o=new r;let l={};const u=new WeakMap;let d={},g={},f={},v=new WeakMap,_=[],M=null,p=!1,c=null,h=null,x=null,S=null,w=null,T=null,m=null,y=new Xe(0,0,0),C=0,b=!1,R=null,L=null,F=null,I=null,W=null;const $=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,k=0;const V=t.getParameter(t.VERSION);V.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(V)[1]),N=k>=1):V.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),N=k>=2);let G=null,B={};const ce=t.getParameter(t.SCISSOR_BOX),ye=t.getParameter(t.VIEWPORT),J=new Ut().fromArray(ce),de=new Ut().fromArray(ye);function ge(D,re,te,U){const q=new Uint8Array(4),j=t.createTexture();t.bindTexture(D,j),t.texParameteri(D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(D,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let le=0;le<te;le++)D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY?t.texImage3D(re,0,t.RGBA,1,1,U,0,t.RGBA,t.UNSIGNED_BYTE,q):t.texImage2D(re+le,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,q);return j}const fe={};fe[t.TEXTURE_2D]=ge(t.TEXTURE_2D,t.TEXTURE_2D,1),fe[t.TEXTURE_CUBE_MAP]=ge(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[t.TEXTURE_2D_ARRAY]=ge(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),fe[t.TEXTURE_3D]=ge(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(t.DEPTH_TEST),a.setFunc(bo),qe(!1),je($m),he(t.CULL_FACE),dt(as);function he(D){d[D]!==!0&&(t.enable(D),d[D]=!0)}function xe(D){d[D]!==!1&&(t.disable(D),d[D]=!1)}function rt(D,re){return f[D]!==re?(t.bindFramebuffer(D,re),f[D]=re,D===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=re),D===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=re),!0):!1}function pe(D,re){let te=_,U=!1;if(D){te=v.get(re),te===void 0&&(te=[],v.set(re,te));const q=D.textures;if(te.length!==q.length||te[0]!==t.COLOR_ATTACHMENT0){for(let j=0,le=q.length;j<le;j++)te[j]=t.COLOR_ATTACHMENT0+j;te.length=q.length,U=!0}}else te[0]!==t.BACK&&(te[0]=t.BACK,U=!0);U&&t.drawBuffers(te)}function Qe(D){return M!==D?(t.useProgram(D),M=D,!0):!1}const Fe={[ks]:t.FUNC_ADD,[rM]:t.FUNC_SUBTRACT,[sM]:t.FUNC_REVERSE_SUBTRACT};Fe[aM]=t.MIN,Fe[oM]=t.MAX;const ze={[lM]:t.ZERO,[uM]:t.ONE,[cM]:t.SRC_COLOR,[L_]:t.SRC_ALPHA,[gM]:t.SRC_ALPHA_SATURATE,[pM]:t.DST_COLOR,[dM]:t.DST_ALPHA,[fM]:t.ONE_MINUS_SRC_COLOR,[I_]:t.ONE_MINUS_SRC_ALPHA,[mM]:t.ONE_MINUS_DST_COLOR,[hM]:t.ONE_MINUS_DST_ALPHA,[vM]:t.CONSTANT_COLOR,[_M]:t.ONE_MINUS_CONSTANT_COLOR,[xM]:t.CONSTANT_ALPHA,[SM]:t.ONE_MINUS_CONSTANT_ALPHA};function dt(D,re,te,U,q,j,le,ve,ue,be){if(D===as){p===!0&&(xe(t.BLEND),p=!1);return}if(p===!1&&(he(t.BLEND),p=!0),D!==iM){if(D!==c||be!==b){if((h!==ks||w!==ks)&&(t.blendEquation(t.FUNC_ADD),h=ks,w=ks),be)switch(D){case uo:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case En:t.blendFunc(t.ONE,t.ONE);break;case Km:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Zm:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:gt("WebGLState: Invalid blending: ",D);break}else switch(D){case uo:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case En:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Km:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zm:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",D);break}x=null,S=null,T=null,m=null,y.set(0,0,0),C=0,c=D,b=be}return}q=q||re,j=j||te,le=le||U,(re!==h||q!==w)&&(t.blendEquationSeparate(Fe[re],Fe[q]),h=re,w=q),(te!==x||U!==S||j!==T||le!==m)&&(t.blendFuncSeparate(ze[te],ze[U],ze[j],ze[le]),x=te,S=U,T=j,m=le),(ve.equals(y)===!1||ue!==C)&&(t.blendColor(ve.r,ve.g,ve.b,ue),y.copy(ve),C=ue),c=D,b=!1}function mt(D,re){D.side===Fi?xe(t.CULL_FACE):he(t.CULL_FACE);let te=D.side===Rn;re&&(te=!te),qe(te),D.blending===uo&&D.transparent===!1?dt(as):dt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);const U=D.stencilWrite;o.setTest(U),U&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),st(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?he(t.SAMPLE_ALPHA_TO_COVERAGE):xe(t.SAMPLE_ALPHA_TO_COVERAGE)}function qe(D){R!==D&&(D?t.frontFace(t.CW):t.frontFace(t.CCW),R=D)}function je(D){D!==tM?(he(t.CULL_FACE),D!==L&&(D===$m?t.cullFace(t.BACK):D===nM?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):xe(t.CULL_FACE),L=D}function Lt(D){D!==F&&(N&&t.lineWidth(D),F=D)}function st(D,re,te){D?(he(t.POLYGON_OFFSET_FILL),(I!==re||W!==te)&&(I=re,W=te,a.getReversed()&&(re=-re,te=-te),t.polygonOffset(re,te))):xe(t.POLYGON_OFFSET_FILL)}function At(D){D?he(t.SCISSOR_TEST):xe(t.SCISSOR_TEST)}function Mt(D){D===void 0&&(D=t.TEXTURE0+$-1),G!==D&&(t.activeTexture(D),G=D)}function Rt(D,re,te){te===void 0&&(G===null?te=t.TEXTURE0+$-1:te=G);let U=B[te];U===void 0&&(U={type:void 0,texture:void 0},B[te]=U),(U.type!==D||U.texture!==re)&&(G!==te&&(t.activeTexture(te),G=te),t.bindTexture(D,re||fe[D]),U.type=D,U.texture=re)}function H(){const D=B[G];D!==void 0&&D.type!==void 0&&(t.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function et(){try{t.compressedTexImage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function We(){try{t.compressedTexImage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function Ke(){try{t.texSubImage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function Me(){try{t.texSubImage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function Je(){try{t.compressedTexSubImage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function Te(){try{t.compressedTexSubImage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function Be(){try{t.texStorage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function P(){try{t.texStorage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function E(){try{t.texImage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function X(){try{t.texImage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function ae(D){return g[D]!==void 0?g[D]:t.getParameter(D)}function se(D,re){g[D]!==re&&(t.pixelStorei(D,re),g[D]=re)}function K(D){J.equals(D)===!1&&(t.scissor(D.x,D.y,D.z,D.w),J.copy(D))}function ne(D){de.equals(D)===!1&&(t.viewport(D.x,D.y,D.z,D.w),de.copy(D))}function Y(D,re){let te=u.get(re);te===void 0&&(te=new WeakMap,u.set(re,te));let U=te.get(D);U===void 0&&(U=t.getUniformBlockIndex(re,D.name),t.uniformBlockBinding(re,U,U),te.set(D,U))}function ie(D,re,te){const q=u.get(re).get(D);l[q]!==te&&(t.bindBufferBase(t.UNIFORM_BUFFER,q,te),l[q]=te)}function me(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),d={},g={},G=null,B={},f={},l={},v=new WeakMap,_=[],M=null,p=!1,c=null,h=null,x=null,S=null,w=null,T=null,m=null,y=new Xe(0,0,0),C=0,b=!1,R=null,L=null,F=null,I=null,W=null,J.set(0,0,t.canvas.width,t.canvas.height),de.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:he,disable:xe,bindFramebuffer:rt,drawBuffers:pe,useProgram:Qe,setBlending:dt,setMaterial:mt,setFlipSided:qe,setCullFace:je,setLineWidth:Lt,setPolygonOffset:st,setScissorTest:At,activeTexture:Mt,bindTexture:Rt,unbindTexture:H,compressedTexImage2D:et,compressedTexImage3D:We,texImage2D:E,texImage3D:X,pixelStorei:se,getParameter:ae,updateUBOMapping:Y,uniformBlockBinding:ie,texStorage2D:Be,texStorage3D:P,texSubImage2D:Ke,texSubImage3D:Me,compressedTexSubImage2D:Je,compressedTexSubImage3D:Te,scissor:K,viewport:ne,reset:me}}function tR(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ke,d=new WeakMap,g=new Set;let f;const v=new WeakMap,_=new Set,M=new FinalizationRegistry(P=>_.delete(P));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function c(P,E){return p?new OffscreenCanvas(P,E):zu("canvas")}function h(P,E,X){let ae=1;const se=Be(P);if((se.width>X||se.height>X)&&(ae=X/Math.max(se.width,se.height)),ae<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const K=Math.floor(ae*se.width),ne=Math.floor(ae*se.height);f===void 0&&(f=c(K,ne));const Y=E?c(K,ne):f;return Y.width=K,Y.height=ne,Y.getContext("2d").drawImage(P,0,0,K,ne),Ye("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+K+"x"+ne+")."),Y}else return"data"in P&&Ye("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),P;return P}function x(P){return P.generateMipmaps}function S(P){t.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?t.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function T(P,E,X,ae,se,K=!1){if(P!==null){if(t[P]!==void 0)return t[P];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ne;ae&&(ne=e.get("EXT_texture_norm16"),ne||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=E;if(E===t.RED&&(X===t.FLOAT&&(Y=t.R32F),X===t.HALF_FLOAT&&(Y=t.R16F),X===t.UNSIGNED_BYTE&&(Y=t.R8),X===t.UNSIGNED_SHORT&&ne&&(Y=ne.R16_EXT),X===t.SHORT&&ne&&(Y=ne.R16_SNORM_EXT)),E===t.RED_INTEGER&&(X===t.UNSIGNED_BYTE&&(Y=t.R8UI),X===t.UNSIGNED_SHORT&&(Y=t.R16UI),X===t.UNSIGNED_INT&&(Y=t.R32UI),X===t.BYTE&&(Y=t.R8I),X===t.SHORT&&(Y=t.R16I),X===t.INT&&(Y=t.R32I)),E===t.RG&&(X===t.FLOAT&&(Y=t.RG32F),X===t.HALF_FLOAT&&(Y=t.RG16F),X===t.UNSIGNED_BYTE&&(Y=t.RG8),X===t.UNSIGNED_SHORT&&ne&&(Y=ne.RG16_EXT),X===t.SHORT&&ne&&(Y=ne.RG16_SNORM_EXT)),E===t.RG_INTEGER&&(X===t.UNSIGNED_BYTE&&(Y=t.RG8UI),X===t.UNSIGNED_SHORT&&(Y=t.RG16UI),X===t.UNSIGNED_INT&&(Y=t.RG32UI),X===t.BYTE&&(Y=t.RG8I),X===t.SHORT&&(Y=t.RG16I),X===t.INT&&(Y=t.RG32I)),E===t.RGB_INTEGER&&(X===t.UNSIGNED_BYTE&&(Y=t.RGB8UI),X===t.UNSIGNED_SHORT&&(Y=t.RGB16UI),X===t.UNSIGNED_INT&&(Y=t.RGB32UI),X===t.BYTE&&(Y=t.RGB8I),X===t.SHORT&&(Y=t.RGB16I),X===t.INT&&(Y=t.RGB32I)),E===t.RGBA_INTEGER&&(X===t.UNSIGNED_BYTE&&(Y=t.RGBA8UI),X===t.UNSIGNED_SHORT&&(Y=t.RGBA16UI),X===t.UNSIGNED_INT&&(Y=t.RGBA32UI),X===t.BYTE&&(Y=t.RGBA8I),X===t.SHORT&&(Y=t.RGBA16I),X===t.INT&&(Y=t.RGBA32I)),E===t.RGB&&(X===t.UNSIGNED_SHORT&&ne&&(Y=ne.RGB16_EXT),X===t.SHORT&&ne&&(Y=ne.RGB16_SNORM_EXT),X===t.UNSIGNED_INT_5_9_9_9_REV&&(Y=t.RGB9_E5),X===t.UNSIGNED_INT_10F_11F_11F_REV&&(Y=t.R11F_G11F_B10F)),E===t.RGBA){const ie=K?ku:ut.getTransfer(se);X===t.FLOAT&&(Y=t.RGBA32F),X===t.HALF_FLOAT&&(Y=t.RGBA16F),X===t.UNSIGNED_BYTE&&(Y=ie===xt?t.SRGB8_ALPHA8:t.RGBA8),X===t.UNSIGNED_SHORT&&ne&&(Y=ne.RGBA16_EXT),X===t.SHORT&&ne&&(Y=ne.RGBA16_SNORM_EXT),X===t.UNSIGNED_SHORT_4_4_4_4&&(Y=t.RGBA4),X===t.UNSIGNED_SHORT_5_5_5_1&&(Y=t.RGB5_A1)}return(Y===t.R16F||Y===t.R32F||Y===t.RG16F||Y===t.RG32F||Y===t.RGBA16F||Y===t.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function m(P,E){let X;return P?E===null||E===Gi||E===ha?X=t.DEPTH24_STENCIL8:E===ki?X=t.DEPTH32F_STENCIL8:E===Po&&(X=t.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Gi||E===ha?X=t.DEPTH_COMPONENT24:E===ki?X=t.DEPTH_COMPONENT32F:E===Po&&(X=t.DEPTH_COMPONENT16),X}function y(P,E){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==fn&&P.minFilter!==Vn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function C(P){const E=new WeakRef(P);i.get(P).__ref=E,_.add(E),M.register(P,E,E)}function b(P){const E=i.get(P).__ref;E!==void 0&&(_.delete(E),M.unregister(E))}function R(P){F(P.target)}function L(P){I(P.target)}function F(P){P.removeEventListener("dispose",R),b(P),$(P),P.isVideoTexture&&d.delete(P),P.isHTMLTexture&&g.delete(P)}function I(P){P.removeEventListener("dispose",L),b(P),k(P)}function W(){for(const P of _){const E=P.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):F(E))}_.clear(),g.clear()}function $(P){const E=i.get(P);if(E.__webglInit===void 0)return;const X=P.source,ae=v.get(X);if(ae){const se=ae[E.__cacheKey];se.usedTimes--,se.usedTimes===0&&N(P),Object.keys(ae).length===0&&v.delete(X)}i.remove(P)}function N(P){const E=i.get(P);t.deleteTexture(E.__webglTexture);const X=P.source,ae=v.get(X);delete ae[E.__cacheKey],a.memory.textures--}function k(P){const E=i.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();const X=P.depthTexture;if(X&&X.renderTarget===P&&F(X),P.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(E.__webglFramebuffer[se]))for(let K=0;K<E.__webglFramebuffer[se].length;K++)t.deleteFramebuffer(E.__webglFramebuffer[se][K]);else t.deleteFramebuffer(E.__webglFramebuffer[se]);E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer[se])}else{if(Array.isArray(E.__webglFramebuffer))for(let se=0;se<E.__webglFramebuffer.length;se++)t.deleteFramebuffer(E.__webglFramebuffer[se]);else t.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&t.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let se=0;se<E.__webglColorRenderbuffer.length;se++)E.__webglColorRenderbuffer[se]&&t.deleteRenderbuffer(E.__webglColorRenderbuffer[se]);E.__webglDepthRenderbuffer&&t.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const ae=P.textures;for(let se=0,K=ae.length;se<K;se++){const ne=i.get(ae[se]);ne.__webglTexture&&(t.deleteTexture(ne.__webglTexture),a.memory.textures--),i.remove(ae[se])}i.remove(P)}let V=0;function G(){V=0}function B(){return V}function ce(P){V=P}function ye(){const P=V;return P>=r.maxTextures&&Ye("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),V+=1,P}function J(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function de(P,E){const X=i.get(P);if(P.isVideoTexture&&Je(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&X.__version!==P.version){const ae=P.image;if(ae===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(X,P,E);return}}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,X.__webglTexture,t.TEXTURE0+E)}function ge(P,E){const X=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){mt(X,P,E);return}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,X.__webglTexture,t.TEXTURE0+E)}function fe(P,E){const X=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){mt(X,P,E);return}n.bindTexture(t.TEXTURE_3D,X.__webglTexture,t.TEXTURE0+E)}function he(P,E){const X=i.get(P);if(P.version>0&&X.__version!==P.version){qe(X,P,E);return}n.bindTexture(t.TEXTURE_CUBE_MAP,X.__webglTexture,t.TEXTURE0+E)}const xe={[Nu]:t.REPEAT,[ji]:t.CLAMP_TO_EDGE,[bd]:t.MIRRORED_REPEAT},rt={[fn]:t.NEAREST,[EM]:t.NEAREST_MIPMAP_NEAREST,[ol]:t.NEAREST_MIPMAP_LINEAR,[Vn]:t.LINEAR,[Wc]:t.LINEAR_MIPMAP_NEAREST,[Rr]:t.LINEAR_MIPMAP_LINEAR},pe={[RM]:t.NEVER,[W_]:t.ALWAYS,[bM]:t.LESS,[G_]:t.LEQUAL,[CM]:t.EQUAL,[V_]:t.GEQUAL,[PM]:t.GREATER,[LM]:t.NOTEQUAL};function Qe(P,E){if(E.type===ki&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Vn||E.magFilter===Wc||E.magFilter===ol||E.magFilter===Rr||E.minFilter===Vn||E.minFilter===Wc||E.minFilter===ol||E.minFilter===Rr)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(P,t.TEXTURE_WRAP_S,xe[E.wrapS]),t.texParameteri(P,t.TEXTURE_WRAP_T,xe[E.wrapT]),(P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY)&&t.texParameteri(P,t.TEXTURE_WRAP_R,xe[E.wrapR]),t.texParameteri(P,t.TEXTURE_MAG_FILTER,rt[E.magFilter]),t.texParameteri(P,t.TEXTURE_MIN_FILTER,rt[E.minFilter]),E.compareFunction&&(t.texParameteri(P,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(P,t.TEXTURE_COMPARE_FUNC,pe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===fn||E.minFilter!==ol&&E.minFilter!==Rr||E.type===ki&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");t.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Fe(P,E){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",R),C(E));const ae=E.source;let se=v.get(ae);se===void 0&&(se={},v.set(ae,se));const K=J(E);if(K!==P.__cacheKey){se[K]===void 0&&(se[K]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,X=!0),se[K].usedTimes++;const ne=se[P.__cacheKey];ne!==void 0&&(se[P.__cacheKey].usedTimes--,ne.usedTimes===0&&N(E)),P.__cacheKey=K,P.__webglTexture=se[K].texture}return X}function ze(P,E,X){return Math.floor(Math.floor(P/X)/E)}function dt(P,E,X,ae){const K=P.updateRanges;if(K.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,E.width,E.height,X,ae,E.data);else{K.sort((D,re)=>D.start-re.start);let ne=0;for(let D=1;D<K.length;D++){const re=K[ne],te=K[D],U=re.start+re.count,q=ze(te.start,E.width,4),j=ze(re.start,E.width,4);te.start<=U+1&&q===j&&ze(te.start+te.count-1,E.width,4)===q?re.count=Math.max(re.count,te.start+te.count-re.start):(++ne,K[ne]=te)}K.length=ne+1;const Y=n.getParameter(t.UNPACK_ROW_LENGTH),ie=n.getParameter(t.UNPACK_SKIP_PIXELS),me=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,E.width);for(let D=0,re=K.length;D<re;D++){const te=K[D],U=Math.floor(te.start/4),q=Math.ceil(te.count/4),j=U%E.width,le=Math.floor(U/E.width),ve=q,ue=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,j),n.pixelStorei(t.UNPACK_SKIP_ROWS,le),n.texSubImage2D(t.TEXTURE_2D,0,j,le,ve,ue,X,ae,E.data)}P.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,Y),n.pixelStorei(t.UNPACK_SKIP_PIXELS,ie),n.pixelStorei(t.UNPACK_SKIP_ROWS,me)}}function mt(P,E,X){let ae=t.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ae=t.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ae=t.TEXTURE_3D);const se=Fe(P,E),K=E.source;n.bindTexture(ae,P.__webglTexture,t.TEXTURE0+X);const ne=i.get(K);if(K.version!==ne.__version||se===!0){if(n.activeTexture(t.TEXTURE0+X),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const ue=ut.getPrimaries(ut.workingColorSpace),be=E.colorSpace===wr?null:ut.getPrimaries(E.colorSpace),Ge=E.colorSpace===wr||ue===be?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}n.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment);let ie=h(E.image,!1,r.maxTextureSize);ie=Te(E,ie);const me=s.convert(E.format,E.colorSpace),D=s.convert(E.type);let re=T(E.internalFormat,me,D,E.normalized,E.colorSpace,E.isVideoTexture);Qe(ae,E);let te;const U=E.mipmaps,q=E.isVideoTexture!==!0,j=ne.__version===void 0||se===!0,le=K.dataReady,ve=y(E,ie);if(E.isDepthTexture)re=m(E.format===br,E.type),j&&(q?n.texStorage2D(t.TEXTURE_2D,1,re,ie.width,ie.height):n.texImage2D(t.TEXTURE_2D,0,re,ie.width,ie.height,0,me,D,null));else if(E.isDataTexture)if(U.length>0){q&&j&&n.texStorage2D(t.TEXTURE_2D,ve,re,U[0].width,U[0].height);for(let ue=0,be=U.length;ue<be;ue++)te=U[ue],q?le&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,te.width,te.height,me,D,te.data):n.texImage2D(t.TEXTURE_2D,ue,re,te.width,te.height,0,me,D,te.data);E.generateMipmaps=!1}else q?(j&&n.texStorage2D(t.TEXTURE_2D,ve,re,ie.width,ie.height),le&&dt(E,ie,me,D)):n.texImage2D(t.TEXTURE_2D,0,re,ie.width,ie.height,0,me,D,ie.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){q&&j&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ve,re,U[0].width,U[0].height,ie.depth);for(let ue=0,be=U.length;ue<be;ue++)if(te=U[ue],E.format!==zi)if(me!==null)if(q){if(le)if(E.layerUpdates.size>0){const Ge=w0(te.width,te.height,E.format,E.type);for(const Se of E.layerUpdates){const Ve=te.data.subarray(Se*Ge/te.data.BYTES_PER_ELEMENT,(Se+1)*Ge/te.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,Se,te.width,te.height,1,me,Ve)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,0,te.width,te.height,ie.depth,me,te.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ue,re,te.width,te.height,ie.depth,0,te.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?le&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,0,te.width,te.height,ie.depth,me,D,te.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ue,re,te.width,te.height,ie.depth,0,me,D,te.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{q&&j&&n.texStorage2D(t.TEXTURE_2D,ve,re,U[0].width,U[0].height);for(let ue=0,be=U.length;ue<be;ue++)te=U[ue],E.format!==zi?me!==null?q?le&&n.compressedTexSubImage2D(t.TEXTURE_2D,ue,0,0,te.width,te.height,me,te.data):n.compressedTexImage2D(t.TEXTURE_2D,ue,re,te.width,te.height,0,te.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?le&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,te.width,te.height,me,D,te.data):n.texImage2D(t.TEXTURE_2D,ue,re,te.width,te.height,0,me,D,te.data)}else if(E.isDataArrayTexture)if(q){if(j&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ve,re,ie.width,ie.height,ie.depth),le)if(E.layerUpdates.size>0){const ue=w0(ie.width,ie.height,E.format,E.type);for(const be of E.layerUpdates){const Ge=ie.data.subarray(be*ue/ie.data.BYTES_PER_ELEMENT,(be+1)*ue/ie.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,be,ie.width,ie.height,1,me,D,Ge)}E.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,me,D,ie.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,re,ie.width,ie.height,ie.depth,0,me,D,ie.data);else if(E.isData3DTexture)q?(j&&n.texStorage3D(t.TEXTURE_3D,ve,re,ie.width,ie.height,ie.depth),le&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,me,D,ie.data)):n.texImage3D(t.TEXTURE_3D,0,re,ie.width,ie.height,ie.depth,0,me,D,ie.data);else if(E.isFramebufferTexture){if(j)if(q)n.texStorage2D(t.TEXTURE_2D,ve,re,ie.width,ie.height);else{let ue=ie.width,be=ie.height;for(let Ge=0;Ge<ve;Ge++)n.texImage2D(t.TEXTURE_2D,Ge,re,ue,be,0,me,D,null),ue>>=1,be>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in t){const ue=t.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),ie.parentNode!==ue){ue.appendChild(ie),g.add(E),ue.onpaint=be=>{const Ge=be.changedElements;for(const Se of g)Ge.includes(Se.image)&&(Se.needsUpdate=!0)},ue.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,ie);else{const Ge=t.RGBA,Se=t.RGBA,Ve=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Ge,Se,Ve,ie)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(U.length>0){if(q&&j){const ue=Be(U[0]);n.texStorage2D(t.TEXTURE_2D,ve,re,ue.width,ue.height)}for(let ue=0,be=U.length;ue<be;ue++)te=U[ue],q?le&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,me,D,te):n.texImage2D(t.TEXTURE_2D,ue,re,me,D,te);E.generateMipmaps=!1}else if(q){if(j){const ue=Be(ie);n.texStorage2D(t.TEXTURE_2D,ve,re,ue.width,ue.height)}le&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,me,D,ie)}else n.texImage2D(t.TEXTURE_2D,0,re,me,D,ie);x(E)&&E.mipmapsAutoUpdate===!0&&S(ae),ne.__version=K.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function qe(P,E,X){if(E.image.length!==6)return;const ae=Fe(P,E),se=E.source;n.bindTexture(t.TEXTURE_CUBE_MAP,P.__webglTexture,t.TEXTURE0+X);const K=i.get(se);if(se.version!==K.__version||ae===!0){n.activeTexture(t.TEXTURE0+X);const ne=ut.getPrimaries(ut.workingColorSpace),Y=E.colorSpace===wr?null:ut.getPrimaries(E.colorSpace),ie=E.colorSpace===wr||ne===Y?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);const me=E.isCompressedTexture||E.image[0].isCompressedTexture,D=E.image[0]&&E.image[0].isDataTexture,re=[];for(let Se=0;Se<6;Se++)!me&&!D?re[Se]=h(E.image[Se],!0,r.maxCubemapSize):re[Se]=D?E.image[Se].image:E.image[Se],re[Se]=Te(E,re[Se]);const te=re[0],U=s.convert(E.format,E.colorSpace),q=s.convert(E.type);let j=T(E.internalFormat,U,q,E.normalized,E.colorSpace);const le=E.isVideoTexture!==!0,ve=K.__version===void 0||ae===!0,ue=se.dataReady;let be=y(E,te);Qe(t.TEXTURE_CUBE_MAP,E);let Ge;if(E.isDepthTexture){if(j=m(E.format===br,E.type),ve)if(le)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,j,te.width,te.height);else for(let Se=0;Se<6;Se++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,j,te.width,te.height,0,U,q,null)}else if(me){le&&ve&&n.texStorage2D(t.TEXTURE_CUBE_MAP,be,j,te.width,te.height);for(let Se=0;Se<6;Se++){Ge=re[Se].mipmaps;for(let Ve=0;Ve<Ge.length;Ve++){const it=Ge[Ve];E.format!==zi?U!==null?le?ue&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ve,0,0,it.width,it.height,U,it.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ve,j,it.width,it.height,0,it.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ve,0,0,it.width,it.height,U,q,it.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ve,j,it.width,it.height,0,U,q,it.data)}}}else{if(Ge=E.mipmaps,le&&ve){Ge.length>0&&be++;const Se=Be(re[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,be,j,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(D){le?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,re[Se].width,re[Se].height,U,q,re[Se].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,j,re[Se].width,re[Se].height,0,U,q,re[Se].data);for(let Ve=0;Ve<Ge.length;Ve++){const kt=Ge[Ve].image[Se].image;le?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ve+1,0,0,kt.width,kt.height,U,q,kt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ve+1,j,kt.width,kt.height,0,U,q,kt.data)}}else{le?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,U,q,re[Se]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,j,U,q,re[Se]);for(let Ve=0;Ve<Ge.length;Ve++){const it=Ge[Ve];le?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ve+1,0,0,U,q,it.image[Se]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ve+1,j,U,q,it.image[Se])}}}x(E)&&E.mipmapsAutoUpdate===!0&&S(t.TEXTURE_CUBE_MAP),K.__version=se.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function je(P,E,X,ae,se,K){const ne=s.convert(X.format,X.colorSpace),Y=s.convert(X.type),ie=T(X.internalFormat,ne,Y,X.normalized,X.colorSpace),me=i.get(E),D=i.get(X);if(D.__renderTarget=E,!me.__hasExternalTextures){const re=Math.max(1,E.width>>K),te=Math.max(1,E.height>>K);se===t.TEXTURE_3D||se===t.TEXTURE_2D_ARRAY?n.texImage3D(se,K,ie,re,te,E.depth,0,ne,Y,null):n.texImage2D(se,K,ie,re,te,0,ne,Y,null)}n.bindFramebuffer(t.FRAMEBUFFER,P),Me(E)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ae,se,D.__webglTexture,0,Ke(E)):(se===t.TEXTURE_2D||se>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ae,se,D.__webglTexture,K),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Lt(P,E,X){if(t.bindRenderbuffer(t.RENDERBUFFER,P),E.depthBuffer){const ae=E.depthTexture,se=ae&&ae.isDepthTexture?ae.type:null,K=m(E.stencilBuffer,se),ne=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;Me(E)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ke(E),K,E.width,E.height):X?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ke(E),K,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,K,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ne,t.RENDERBUFFER,P)}else{const ae=E.textures;for(let se=0;se<ae.length;se++){const K=ae[se],ne=s.convert(K.format,K.colorSpace),Y=s.convert(K.type),ie=T(K.internalFormat,ne,Y,K.normalized,K.colorSpace);Me(E)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ke(E),ie,E.width,E.height):X?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ke(E),ie,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,ie,E.width,E.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function st(P,E,X){const ae=E.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const se=i.get(E.depthTexture);se.__renderTarget=E;const K=ae?E.depthTexture.image[0]:E.depthTexture.image;(!se.__webglTexture||K.width!==E.width||K.height!==E.height)&&(K.width=E.width,K.height=E.height,E.depthTexture.needsUpdate=!0),ae?he(E.depthTexture,0):de(E.depthTexture,0);const ne=se.__webglTexture,Y=Ke(E),ie=ae?t.TEXTURE_CUBE_MAP_POSITIVE_X+X:t.TEXTURE_2D,me=E.depthTexture.format===br?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(E.depthTexture.format===zr)Me(E)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,me,ie,ne,0,Y):t.framebufferTexture2D(t.FRAMEBUFFER,me,ie,ne,0);else if(E.depthTexture.format===br)Me(E)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,me,ie,ne,0,Y):t.framebufferTexture2D(t.FRAMEBUFFER,me,ie,ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function At(P){const E=i.get(P),X=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const ae=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ae){const se=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ae.removeEventListener("dispose",se)};ae.addEventListener("dispose",se),E.__depthDisposeCallback=se}E.__boundDepthTexture=ae}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(X)for(let ae=0;ae<6;ae++)st(E.__webglFramebuffer[ae],P,ae);else P.texture.mipmaps.length>0?st(E.__webglFramebuffer[0],P,0):st(E.__webglFramebuffer,P,0);else if(X){E.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[ae]),E.__webglDepthbuffer[ae]===void 0)E.__webglDepthbuffer[ae]=t.createRenderbuffer(),Lt(E.__webglDepthbuffer[ae],P,!1);else{const se=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer[ae];t.bindRenderbuffer(t.RENDERBUFFER,K),t.framebufferRenderbuffer(t.FRAMEBUFFER,se,t.RENDERBUFFER,K)}}else if(P.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=t.createRenderbuffer(),Lt(E.__webglDepthbuffer,P,!1);else{const se=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,K),t.framebufferRenderbuffer(t.FRAMEBUFFER,se,t.RENDERBUFFER,K)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Mt(P,E,X){const ae=i.get(P);E!==void 0&&je(ae.__webglFramebuffer,P,P.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),X!==void 0&&At(P)}function Rt(P){const E=P.texture,X=i.get(P),ae=i.get(E);P.addEventListener("dispose",L),C(P);const se=P.textures,K=P.isWebGLCubeRenderTarget===!0,ne=se.length>1;if(ne||(ae.__webglTexture===void 0&&(ae.__webglTexture=t.createTexture()),ae.__version=E.version,a.memory.textures++),K){X.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(E.mipmaps.length>0){X.__webglFramebuffer[Y]=[];for(let ie=0;ie<E.mipmaps.length;ie++)X.__webglFramebuffer[Y][ie]=t.createFramebuffer()}else X.__webglFramebuffer[Y]=t.createFramebuffer()}else{if(E.mipmaps.length>0){X.__webglFramebuffer=[];for(let Y=0;Y<E.mipmaps.length;Y++)X.__webglFramebuffer[Y]=t.createFramebuffer()}else X.__webglFramebuffer=t.createFramebuffer();if(ne)for(let Y=0,ie=se.length;Y<ie;Y++){const me=i.get(se[Y]);me.__webglTexture===void 0&&(me.__webglTexture=t.createTexture(),a.memory.textures++)}if(P.samples>0&&Me(P)===!1){X.__webglMultisampledFramebuffer=t.createFramebuffer(),X.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Y=0;Y<se.length;Y++){const ie=se[Y];X.__webglColorRenderbuffer[Y]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,X.__webglColorRenderbuffer[Y]);const me=s.convert(ie.format,ie.colorSpace),D=s.convert(ie.type),re=T(ie.internalFormat,me,D,ie.normalized,ie.colorSpace,P.isXRRenderTarget===!0),te=Ke(P);t.renderbufferStorageMultisample(t.RENDERBUFFER,te,re,P.width,P.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Y,t.RENDERBUFFER,X.__webglColorRenderbuffer[Y])}t.bindRenderbuffer(t.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=t.createRenderbuffer(),Lt(X.__webglDepthRenderbuffer,P,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(K){n.bindTexture(t.TEXTURE_CUBE_MAP,ae.__webglTexture),Qe(t.TEXTURE_CUBE_MAP,E);for(let Y=0;Y<6;Y++)if(E.mipmaps.length>0)for(let ie=0;ie<E.mipmaps.length;ie++)je(X.__webglFramebuffer[Y][ie],P,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ie);else je(X.__webglFramebuffer[Y],P,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);x(E)?S(t.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),n.unbindTexture()}else if(ne){for(let Y=0,ie=se.length;Y<ie;Y++){const me=se[Y],D=i.get(me);let re=t.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(re=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(re,D.__webglTexture),Qe(re,me),je(X.__webglFramebuffer,P,me,t.COLOR_ATTACHMENT0+Y,re,0),x(me)&&S(re)}n.unbindTexture()}else{let Y=t.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Y=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(Y,ae.__webglTexture),Qe(Y,E),E.mipmaps.length>0)for(let ie=0;ie<E.mipmaps.length;ie++)je(X.__webglFramebuffer[ie],P,E,t.COLOR_ATTACHMENT0,Y,ie);else je(X.__webglFramebuffer,P,E,t.COLOR_ATTACHMENT0,Y,0);x(E)?S(Y):E.mipmaps.length>0&&t.texParameteri(Y,t.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),n.unbindTexture()}P.depthBuffer&&At(P)}function H(P){const E=P.textures;for(let X=0,ae=E.length;X<ae;X++){const se=E[X];if(x(se)&&se.mipmapsAutoUpdate===!0){const K=w(P),ne=i.get(se).__webglTexture;n.bindTexture(K,ne),S(K),n.unbindTexture()}}}const et=[];function We(P){if(P.samples>0){if(Me(P)===!1){const E=P.textures,X=P.width,ae=P.height;let se=t.COLOR_BUFFER_BIT;const K=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ne=i.get(P),Y=E.length>1;if(Y)for(let me=0;me<E.length;me++)n.bindFramebuffer(t.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ne.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ne.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let me=0;me<E.length;me++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(se|=t.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(se|=t.STENCIL_BUFFER_BIT)),Y){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ne.__webglColorRenderbuffer[me]);const D=i.get(E[me]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,D,0)}t.blitFramebuffer(0,0,X,ae,0,0,X,ae,se,t.NEAREST),l===!0&&(et.length=0,et.push(t.COLOR_ATTACHMENT0+me),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&et.push(K),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,et))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Y)for(let me=0;me<E.length;me++){n.bindFramebuffer(t.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.RENDERBUFFER,ne.__webglColorRenderbuffer[me]);const D=i.get(E[me]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ne.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.TEXTURE_2D,D,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const E=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[E])}}}function Ke(P){return Math.min(r.maxSamples,P.samples)}function Me(P){const E=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Je(P){const E=a.render.frame;d.get(P)!==E&&(d.set(P,E),P.update())}function Te(P,E){const X=P.colorSpace,ae=P.format,se=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==Ou&&X!==wr&&(ut.getTransfer(X)===xt?(ae!==zi||se!==ei)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",X)),E}function Be(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=ye,this.resetTextureUnits=G,this.getTextureUnits=B,this.setTextureUnits=ce,this.setTexture2D=de,this.setTexture2DArray=ge,this.setTexture3D=fe,this.setTextureCube=he,this.rebindTextures=Mt,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=je,this.useMultisampledRTT=Me,this.dispose=W}function nR(t,e){function n(i,r=wr){let s;const a=ut.getTransfer(r);if(i===ei)return t.UNSIGNED_BYTE;if(i===_p)return t.UNSIGNED_SHORT_4_4_4_4;if(i===xp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===O_)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===k_)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===U_)return t.BYTE;if(i===F_)return t.SHORT;if(i===Po)return t.UNSIGNED_SHORT;if(i===vp)return t.INT;if(i===Gi)return t.UNSIGNED_INT;if(i===ki)return t.FLOAT;if(i===Fn)return t.HALF_FLOAT;if(i===z_)return t.ALPHA;if(i===B_)return t.RGB;if(i===zi)return t.RGBA;if(i===zr)return t.DEPTH_COMPONENT;if(i===br)return t.DEPTH_STENCIL;if(i===H_)return t.RED;if(i===Sp)return t.RED_INTEGER;if(i===ds)return t.RG;if(i===yp)return t.RG_INTEGER;if(i===Mp)return t.RGBA_INTEGER;if(i===nu||i===iu||i===ru||i===su)if(a===xt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===nu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===iu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ru)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===su)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===nu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===iu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ru)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===su)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Cd||i===Pd||i===Ld||i===Id)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Cd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ld)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Id)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Dd||i===Nd||i===Ud||i===Fd||i===Od||i===Uu||i===kd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Dd||i===Nd)return a===xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ud)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Fd)return s.COMPRESSED_R11_EAC;if(i===Od)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Uu)return s.COMPRESSED_RG11_EAC;if(i===kd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===zd||i===Bd||i===Hd||i===Gd||i===Vd||i===Wd||i===Xd||i===qd||i===Yd||i===$d||i===Kd||i===Zd||i===Qd||i===Jd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===zd)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bd)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hd)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gd)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vd)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wd)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xd)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qd)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Yd)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$d)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kd)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zd)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qd)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jd)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===jd||i===eh||i===th)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===jd)return a===xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===eh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===th)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nh||i===ih||i===Fu||i===rh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===nh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ih)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ha?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const iR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rR=`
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

}`;class sR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new sx(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new An({vertexShader:iR,fragmentShader:rR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ct(new dc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class aR extends ms{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,u=null,d=null,g=null,f=null,v=null,_=null;const M=typeof XRWebGLBinding<"u",p=new sR,c={},h=n.getContextAttributes();let x=null,S=null;const w=[],T=[],m=new ke;let y=null,C=null;const b=new jn;b.viewport=new Ut;const R=new jn;R.viewport=new Ut;const L=[b,R],F=new g1;let I=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let de=w[J];return de===void 0&&(de=new jc,w[J]=de),de.getTargetRaySpace()},this.getControllerGrip=function(J){let de=w[J];return de===void 0&&(de=new jc,w[J]=de),de.getGripSpace()},this.getHand=function(J){let de=w[J];return de===void 0&&(de=new jc,w[J]=de),de.getHandSpace()};function $(J){const de=T.indexOf(J.inputSource);if(de===-1)return;const ge=w[de];ge!==void 0&&(ge.update(J.inputSource,J.frame,u||a),ge.dispatchEvent({type:J.type,data:J.inputSource}))}function N(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",k);for(let J=0;J<w.length;J++){const de=T[J];de!==null&&(T[J]=null,w[J].disconnect(de))}I=null,W=null,p.reset();for(const J in c)delete c[J];if(e.setRenderTarget(x),v=null,f=null,g=null,r=null,S=null,ye.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(m.width,m.height,!1),C!==null){const J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(J){u=J},this.getBaseLayer=function(){return f!==null?f:v},this.getBinding=function(){return g===null&&M&&(g=new XRWebGLBinding(r,n)),g},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",N),r.addEventListener("inputsourceschange",k),h.xrCompatible!==!0&&await n.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(m),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,fe=null,he=null;h.depth&&(he=h.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ge=h.stencil?br:zr,fe=h.stencil?ha:Gi);const xe={colorFormat:n.RGBA8,depthFormat:he,scaleFactor:s};g=this.getBinding(),f=g.createProjectionLayer(xe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new On(f.textureWidth,f.textureHeight,{format:zi,type:ei,depthTexture:new pa(f.textureWidth,f.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:h.stencil,colorSpace:e.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const ge={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:s};v=new XRWebGLLayer(r,n,ge),r.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),S=new On(v.framebufferWidth,v.framebufferHeight,{format:zi,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:h.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await r.requestReferenceSpace(o),ye.setContext(r),ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function k(J){for(let de=0;de<J.removed.length;de++){const ge=J.removed[de],fe=T.indexOf(ge);fe>=0&&(T[fe]=null,w[fe].disconnect(ge))}for(let de=0;de<J.added.length;de++){const ge=J.added[de];let fe=T.indexOf(ge);if(fe===-1){for(let xe=0;xe<w.length;xe++)if(xe>=T.length){T.push(ge),fe=xe;break}else if(T[xe]===null){T[xe]=ge,fe=xe;break}if(fe===-1)break}const he=w[fe];he&&he.connect(ge)}}function V(J,de){de===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(de.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let de=J.near,ge=J.far;p.texture!==null&&(p.depthNear>0&&(de=p.depthNear),p.depthFar>0&&(ge=p.depthFar)),F.near=R.near=b.near=de,F.far=R.far=b.far=ge,(I!==F.near||W!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),I=F.near,W=F.far),F.layers.mask=J.layers.mask|6,b.layers.mask=F.layers.mask&-5,R.layers.mask=F.layers.mask&-3;const fe=J.parent,he=F.cameras;V(F,fe);for(let xe=0;xe<he.length;xe++)V(he[xe],fe);F.projectionMatrix.copy(b.projectionMatrix),F.projectionMatrixInverse.copy(b.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),G(J,F,fe)};function G(J,de,ge){ge===null?J.matrix.copy(de.matrixWorld):(J.matrix.copy(ge.matrixWorld),J.matrix.invert(),J.matrix.multiply(de.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(de.projectionMatrix),J.projectionMatrixInverse.copy(de.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ah*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&v===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(J){return c[J]};let B=null;function ce(J,de){if(d=de.getViewerPose(u||a),_=de,d!==null){const ge=d.views;v!==null&&(e.setRenderTargetFramebuffer(S,v.framebuffer),e.setRenderTarget(S));let fe=!1;ge.length!==F.cameras.length&&(F.cameras.length=0,fe=!0);for(let pe=0;pe<ge.length;pe++){const Qe=ge[pe];let Fe=null;if(v!==null)Fe=v.getViewport(Qe);else{const dt=g.getViewSubImage(f,Qe);Fe=dt.viewport,pe===0&&(e.setRenderTargetTextures(S,dt.colorTexture,dt.depthStencilTexture),e.setRenderTarget(S))}let ze=L[pe];ze===void 0&&(ze=new jn,ze.layers.enable(pe),ze.viewport=new Ut,L[pe]=ze),ze.matrix.fromArray(Qe.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Qe.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),pe===0&&(F.matrix.copy(ze.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),fe===!0&&F.cameras.push(ze)}const he=r.enabledFeatures;if(he&&he.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){g=i.getBinding();const pe=g.getDepthInformation(ge[0]);pe&&pe.isValid&&pe.texture&&p.init(pe,r.renderState)}if(he&&he.includes("camera-access")&&M){e.state.unbindTexture(),g=i.getBinding();for(let pe=0;pe<ge.length;pe++){const Qe=ge[pe].camera;if(Qe){let Fe=c[Qe];Fe||(Fe=new sx,c[Qe]=Fe);const ze=g.getCameraImage(Qe);Fe.sourceTexture=ze}}}}for(let ge=0;ge<w.length;ge++){const fe=T[ge],he=w[ge];fe!==null&&he!==void 0&&he.update(fe,de,u||a)}B&&B(J,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),_=null}const ye=new fx;ye.setAnimationLoop(ce),this.setAnimationLoop=function(J){B=J},this.dispose=function(){}}}const oR=new Pt,yx=new $e;yx.set(-1,0,0,0,1,0,0,0,1);function lR(t,e){function n(p,c){p.matrixAutoUpdate===!0&&p.updateMatrix(),c.value.copy(p.matrix)}function i(p,c){c.color.getRGB(p.fogColor.value,ax(t)),c.isFog?(p.fogNear.value=c.near,p.fogFar.value=c.far):c.isFogExp2&&(p.fogDensity.value=c.density)}function r(p,c,h,x,S){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?s(p,c):c.isMeshLambertMaterial?(s(p,c),c.envMap&&(p.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(s(p,c),g(p,c)):c.isMeshPhongMaterial?(s(p,c),d(p,c),c.envMap&&(p.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(s(p,c),f(p,c),c.isMeshPhysicalMaterial&&v(p,c,S)):c.isMeshMatcapMaterial?(s(p,c),_(p,c)):c.isMeshDepthMaterial?s(p,c):c.isMeshDistanceMaterial?(s(p,c),M(p,c)):c.isMeshNormalMaterial?s(p,c):c.isLineBasicMaterial?(a(p,c),c.isLineDashedMaterial&&o(p,c)):c.isPointsMaterial?l(p,c,h,x):c.isSpriteMaterial?u(p,c):c.isShadowMaterial?(p.color.value.copy(c.color),p.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function s(p,c){p.opacity.value=c.opacity,c.color&&p.diffuse.value.copy(c.color),c.emissive&&p.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(p.map.value=c.map,n(c.map,p.mapTransform)),c.alphaMap&&(p.alphaMap.value=c.alphaMap,n(c.alphaMap,p.alphaMapTransform)),c.bumpMap&&(p.bumpMap.value=c.bumpMap,n(c.bumpMap,p.bumpMapTransform),p.bumpScale.value=c.bumpScale,c.side===Rn&&(p.bumpScale.value*=-1)),c.normalMap&&(p.normalMap.value=c.normalMap,n(c.normalMap,p.normalMapTransform),p.normalScale.value.copy(c.normalScale),c.side===Rn&&p.normalScale.value.negate()),c.displacementMap&&(p.displacementMap.value=c.displacementMap,n(c.displacementMap,p.displacementMapTransform),p.displacementScale.value=c.displacementScale,p.displacementBias.value=c.displacementBias),c.emissiveMap&&(p.emissiveMap.value=c.emissiveMap,n(c.emissiveMap,p.emissiveMapTransform)),c.specularMap&&(p.specularMap.value=c.specularMap,n(c.specularMap,p.specularMapTransform)),c.alphaTest>0&&(p.alphaTest.value=c.alphaTest);const h=e.get(c),x=h.envMap,S=h.envMapRotation;x&&(p.envMap.value=x,p.envMapRotation.value.setFromMatrix4(oR.makeRotationFromEuler(S)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(yx),p.reflectivity.value=c.reflectivity,p.ior.value=c.ior,p.refractionRatio.value=c.refractionRatio),c.lightMap&&(p.lightMap.value=c.lightMap,p.lightMapIntensity.value=c.lightMapIntensity,n(c.lightMap,p.lightMapTransform)),c.aoMap&&(p.aoMap.value=c.aoMap,p.aoMapIntensity.value=c.aoMapIntensity,n(c.aoMap,p.aoMapTransform))}function a(p,c){p.diffuse.value.copy(c.color),p.opacity.value=c.opacity,c.map&&(p.map.value=c.map,n(c.map,p.mapTransform))}function o(p,c){p.dashSize.value=c.dashSize,p.totalSize.value=c.dashSize+c.gapSize,p.scale.value=c.scale}function l(p,c,h,x){p.diffuse.value.copy(c.color),p.opacity.value=c.opacity,p.size.value=c.size*h,p.scale.value=x*.5,c.map&&(p.map.value=c.map,n(c.map,p.uvTransform)),c.alphaMap&&(p.alphaMap.value=c.alphaMap,n(c.alphaMap,p.alphaMapTransform)),c.alphaTest>0&&(p.alphaTest.value=c.alphaTest)}function u(p,c){p.diffuse.value.copy(c.color),p.opacity.value=c.opacity,p.rotation.value=c.rotation,c.map&&(p.map.value=c.map,n(c.map,p.mapTransform)),c.alphaMap&&(p.alphaMap.value=c.alphaMap,n(c.alphaMap,p.alphaMapTransform)),c.alphaTest>0&&(p.alphaTest.value=c.alphaTest)}function d(p,c){p.specular.value.copy(c.specular),p.shininess.value=Math.max(c.shininess,1e-4)}function g(p,c){c.gradientMap&&(p.gradientMap.value=c.gradientMap)}function f(p,c){p.metalness.value=c.metalness,c.metalnessMap&&(p.metalnessMap.value=c.metalnessMap,n(c.metalnessMap,p.metalnessMapTransform)),p.roughness.value=c.roughness,c.roughnessMap&&(p.roughnessMap.value=c.roughnessMap,n(c.roughnessMap,p.roughnessMapTransform)),c.envMap&&(p.envMapIntensity.value=c.envMapIntensity)}function v(p,c,h){p.ior.value=c.ior,c.diffuseRoughness>0&&(p.diffuseRoughness.value=c.diffuseRoughness,c.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=c.diffuseRoughnessMap,n(c.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),c.sheen>0&&(p.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),p.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(p.sheenColorMap.value=c.sheenColorMap,n(c.sheenColorMap,p.sheenColorMapTransform)),c.sheenRoughnessMap&&(p.sheenRoughnessMap.value=c.sheenRoughnessMap,n(c.sheenRoughnessMap,p.sheenRoughnessMapTransform))),c.clearcoat>0&&(p.clearcoat.value=c.clearcoat,p.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(p.clearcoatMap.value=c.clearcoatMap,n(c.clearcoatMap,p.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,n(c.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(p.clearcoatNormalMap.value=c.clearcoatNormalMap,n(c.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===Rn&&p.clearcoatNormalScale.value.negate())),c.dispersion>0&&(p.dispersion.value=c.dispersion),c.retroreflectivity>0&&(p.retroreflectivity.value=c.retroreflectivity),c.iridescence>0&&(p.iridescence.value=c.iridescence,p.iridescenceIOR.value=c.iridescenceIOR,p.iridescenceThicknessMinimum.value=c.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=c.iridescenceThicknessMaximum,c.iridescenceMap&&(p.iridescenceMap.value=c.iridescenceMap,n(c.iridescenceMap,p.iridescenceMapTransform)),c.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=c.iridescenceThicknessMap,n(c.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),c.transmission>0&&(p.transmission.value=c.transmission,p.transmissionSamplerMap.value=h.texture,p.transmissionSamplerSize.value.set(h.width,h.height),c.transmissionMap&&(p.transmissionMap.value=c.transmissionMap,n(c.transmissionMap,p.transmissionMapTransform)),p.thickness.value=c.thickness,c.thicknessMap&&(p.thicknessMap.value=c.thicknessMap,n(c.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=c.attenuationDistance,p.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(p.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(p.anisotropyMap.value=c.anisotropyMap,n(c.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=c.specularIntensity,p.specularColor.value.copy(c.specularColor),c.specularColorMap&&(p.specularColorMap.value=c.specularColorMap,n(c.specularColorMap,p.specularColorMapTransform)),c.specularIntensityMap&&(p.specularIntensityMap.value=c.specularIntensityMap,n(c.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,c){c.matcap&&(p.matcap.value=c.matcap)}function M(p,c){const h=e.get(c).light;p.referencePosition.value.setFromMatrixPosition(h.matrixWorld),p.nearDistance.value=h.shadow.camera.near,p.farDistance.value=h.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function uR(t,e,n,i){let r={},s={};function a(h,x){const S=x.program;i.uniformBlockBinding(h,S,r[h.id])}function o(h,x){let S=r[h.id];S===void 0&&(_(h),S=l(h),r[h.id]=S,h.addEventListener("dispose",p));const w=x.program;i.updateUBOMapping(h,w);const T=e.render.frame;s[h.id]!==T&&(u(h),s[h.id]=T)}function l(h){const x=t.createBuffer(),S=h.__size,w=h.usage;return t.bindBuffer(t.UNIFORM_BUFFER,x),t.bufferData(t.UNIFORM_BUFFER,S,w),t.bindBuffer(t.UNIFORM_BUFFER,null),x}function u(h){const x=r[h.id],S=h.uniforms,w=h.__cache;t.bindBuffer(t.UNIFORM_BUFFER,x);for(let T=0,m=S.length;T<m;T++){const y=S[T];if(Array.isArray(y))for(let C=0,b=y.length;C<b;C++)d(y[C],T,C,w);else d(y,T,0,w)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function d(h,x,S,w){if(f(h,x,S,w)===!0){const T=h.__offset,m=h.value;if(Array.isArray(m)){let y=0;for(let C=0;C<m.length;C++){const b=m[C],R=M(b,!0);g(b,h.__data,y),y+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else g(m,h.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,T,h.__data)}}function g(h,x,S){typeof h=="number"||typeof h=="boolean"?x[S]=h:h.isMatrix3?(x[S]=h.elements[0],x[S+1]=h.elements[1],x[S+2]=h.elements[2],x[S+3]=0,x[S+4]=h.elements[3],x[S+5]=h.elements[4],x[S+6]=h.elements[5],x[S+7]=0,x[S+8]=h.elements[6],x[S+9]=h.elements[7],x[S+10]=h.elements[8],x[S+11]=0):ArrayBuffer.isView(h)?x.set(h.subarray(0,x.length-S),S):h.toArray(x,S)}function f(h,x,S,w){const T=h.value,m=x+"_"+S;if(Array.isArray(T)){w[m]===void 0&&(w[m]=[]);const y=w[m];let C=!1;for(let b=0;b<T.length;b++)v(T[b],y,b)===!0&&(C=!0);return C}return v(T,w,m)}function v(h,x,S){if(x[S]===void 0)return typeof h=="number"||typeof h=="boolean"?x[S]=h:ArrayBuffer.isView(h)?x[S]=h.slice():x[S]=h.clone(),!0;{const w=x[S];if(typeof h=="number"||typeof h=="boolean"){if(w!==h)return x[S]=h,!0}else{if(ArrayBuffer.isView(h))return!0;if(w.equals(h)===!1)return w.copy(h),!0}}return!1}function _(h){const x=h.uniforms;let S=0;const w=16;for(let m=0,y=x.length;m<y;m++){const C=Array.isArray(x[m])?x[m]:[x[m]];for(let b=0,R=C.length;b<R;b++){const L=C[b],F=Array.isArray(L.value)?L.value:[L.value],I=Array.isArray(x[m])||Array.isArray(L.value);let W=S;for(let N=0,k=F.length;N<k;N++){const V=F[N],G=M(V,I),B=S%w,ce=B%G.boundary,ye=B+ce;S+=ce,ye!==0&&w-ye<G.storage&&(S+=w-ye),N===0&&(W=S),S+=G.storage}const $=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new $((S-W)/Float32Array.BYTES_PER_ELEMENT),L.__offset=W}}const T=S%w;return T>0&&(S+=w-T),h.__size=S,h.__cache={},this}function M(h,x){const S={boundary:0,storage:0};return typeof h=="number"||typeof h=="boolean"?(S.boundary=4,S.storage=4):h.isVector2?(S.boundary=8,S.storage=8):h.isVector3||h.isColor?(S.boundary=16,S.storage=12):h.isVector4?(S.boundary=16,S.storage=16):h.isMatrix3?(S.boundary=16,S.storage=48):h.isMatrix4?(S.boundary=16,S.storage=64):h.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(h)?(S.boundary=16,S.storage=h.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",h),x===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(h){const x=h.target;x.removeEventListener("dispose",p),t.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function c(){for(const h in r)t.deleteBuffer(r[h]);r={},s={}}return{bind:a,update:o,dispose:c}}const cR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Li=null;function fR(){return Li===null&&(Li=new s1(cR,16,16,ds,Fn),Li.name="DFG_LUT",Li.minFilter=Vn,Li.magFilter=Vn,Li.wrapS=ji,Li.wrapT=ji,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}class dR{constructor(e={}){const{canvas:n=DM(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:f=!1,outputBufferType:v=ei}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;const M=v,p=new Set([Mp,yp,Sp]),c=new Set([ei,Gi,Po,ha,_p,xp]),h=new Uint32Array(4),x=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let w=null,T=null;const m=[],y=[];let C=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=tr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let R=!1,L=null,F=null,I=null,W=null;this._outputColorSpace=Jn;let $=0,N=0,k=null,V=-1,G=null;const B=new Ut,ce=new Ut;let ye=null;const J=new Xe(0);let de=0,ge=n.width,fe=n.height,he=1,xe=null,rt=null;const pe=new Ut(0,0,ge,fe),Qe=new Ut(0,0,ge,fe);let Fe=!1;const ze=new Do,dt=new wp;let mt=!1,qe=!1;const je=new Pt,Lt=new z,st=new Ut,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Mt=!1;function Rt(){return k===null?he:1}let H=i;function et(A,O){return n.getContext(A,O)}let We,Ke,Me,Je,Te,Be,P,E,X,ae,se,K,ne,Y,ie,me,D,re,te,U,q,j,le;try{const A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:g};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${cp}`),n.addEventListener("webglcontextlost",be,!1),n.addEventListener("webglcontextrestored",Ge,!1),n.addEventListener("webglcontextcreationerror",Se,!1),H===null){const O="webgl2";if(H=et(O,A),H===null)throw et(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ve()}catch(A){throw n.removeEventListener("webglcontextlost",be,!1),n.removeEventListener("webglcontextrestored",Ge,!1),n.removeEventListener("webglcontextcreationerror",Se,!1),gt("WebGLRenderer: "+A.message),A}function ve(){We=new mT(H),We.init(),q=new nR(H,We),Ke=new rT(H,We,e,q),Me=new eR(H,We),Ke.reversedDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),F=H.createFramebuffer(),I=H.createFramebuffer(),W=H.createFramebuffer(),Je=new _T(H),Te=new BA,Be=new tR(H,We,Me,Te,Ke,q,Je),P=new pT(b),E=new S1(H),j=new nT(H,E),X=new gT(H,E,Je,j),ae=new ST(H,X,E,j,Je),re=new xT(H,Ke,Be),ie=new sT(Te),se=new zA(b,P,We,Ke,j,ie),K=new lR(b,Te),ne=new GA,Y=new $A(We),D=new tT(b,P,Me,ae,_,l),me=new jA(b,ae,Ke),le=new uR(H,Je,Ke,Me),te=new iT(H,We,Je),U=new vT(H,We,Je),Je.programs=se.programs,b.capabilities=Ke,b.extensions=We,b.properties=Te,b.renderLists=ne,b.shadowMap=me,b.state=Me,b.info=Je}M!==ei&&(C=new MT(M,n.width,n.height,o,r,s));const ue=new aR(b,H);this.xr=ue,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const A=We.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=We.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(A){A!==void 0&&(he=A,this.setSize(ge,fe,!1))},this.getSize=function(A){return A.set(ge,fe)},this.setSize=function(A,O,ee=!0){if(ue.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=A,fe=O,n.width=Math.floor(A*he),n.height=Math.floor(O*he),ee===!0&&(n.style.width=A+"px",n.style.height=O+"px"),C!==null&&C.setSize(n.width,n.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(ge*he,fe*he).floor()},this.setDrawingBufferSize=function(A,O,ee){ge=A,fe=O,he=ee,n.width=Math.floor(A*ee),n.height=Math.floor(O*ee),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(M===ei){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(B)},this.getViewport=function(A){return A.copy(pe)},this.setViewport=function(A,O,ee,Z){A.isVector4?pe.set(A.x,A.y,A.z,A.w):pe.set(A,O,ee,Z),Me.viewport(B.copy(pe).multiplyScalar(Rt()).round())},this.getScissor=function(A){return A.copy(Qe)},this.setScissor=function(A,O,ee,Z){A.isVector4?Qe.set(A.x,A.y,A.z,A.w):Qe.set(A,O,ee,Z),Me.scissor(ce.copy(Qe).multiplyScalar(Rt()).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(A){Me.setScissorTest(Fe=A)},this.setOpaqueSort=function(A){xe=A},this.setTransparentSort=function(A){rt=A},this.getClearColor=function(A){return A.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,ee=!0){let Z=0;if(A){let Q=!1;if(k!==null){const Ae=k.texture.format;Q=p.has(Ae)}if(Q){const Ae=k.texture.type,De=c.has(Ae),we=D.getClearColor(),Pe=D.getClearAlpha(),Oe=we.r,Ze=we.g,ot=we.b;De?(h[0]=Oe,h[1]=Ze,h[2]=ot,h[3]=Pe,H.clearBufferuiv(H.COLOR,0,h)):(x[0]=Oe,x[1]=Ze,x[2]=ot,x[3]=Pe,H.clearBufferiv(H.COLOR,0,x))}else Z|=H.COLOR_BUFFER_BIT}O&&(Z|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(Z|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&H.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){n.removeEventListener("webglcontextlost",be,!1),n.removeEventListener("webglcontextrestored",Ge,!1),n.removeEventListener("webglcontextcreationerror",Se,!1),D.dispose(),ne.dispose(),Y.dispose(),Be.dispose(),Te.dispose(),P.dispose(),ae.dispose(),X.dispose(),j.dispose(),le.dispose(),se.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Ee),ue.removeEventListener("sessionend",Ie),tt.stop()};function be(A){A.preventDefault(),Bu("WebGLRenderer: Context Lost."),R=!0}function Ge(){Bu("WebGLRenderer: Context Restored."),R=!1;const A=Je.autoReset,O=me.enabled,ee=me.autoUpdate,Z=me.needsUpdate,Q=me.type;ve(),Je.autoReset=A,me.enabled=O,me.autoUpdate=ee,me.needsUpdate=Z,me.type=Q}function Se(A){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ve(A){const O=A.target;O.removeEventListener("dispose",Ve),it(O)}function it(A){kt(A),Te.remove(A)}function kt(A){const O=Te.get(A).programs;O!==void 0&&(O.forEach(function(ee){se.releaseProgram(ee)}),A.isShaderMaterial&&se.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,ee,Z,Q,Ae){O===null&&(O=At);const De=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,we=pn(A,O,ee,Z,Q);Me.setMaterial(Z,De);let Pe=ee.index,Oe=1;if(Z.wireframe===!0){if(Pe=X.getWireframeAttribute(ee),Pe===void 0)return;Oe=2}const Ze=ee.drawRange,ot=ee.attributes.position;let Ne=Ze.start*Oe,lt=(Ze.start+Ze.count)*Oe;Ae!==null&&(Ne=Math.max(Ne,Ae.start*Oe),lt=Math.min(lt,(Ae.start+Ae.count)*Oe)),Pe!==null?(Ne=Math.max(Ne,0),lt=Math.min(lt,Pe.count)):ot!=null&&(Ne=Math.max(Ne,0),lt=Math.min(lt,ot.count));const Wt=lt-Ne;if(Wt<0||Wt===1/0)return;j.setup(Q,Z,we,ee,Pe);let wt,Et=te;if(Pe!==null&&(wt=E.get(Pe),Et=U,Et.setIndex(wt)),Q.isMesh)Z.wireframe===!0?(Me.setLineWidth(Z.wireframeLinewidth*Rt()),Et.setMode(H.LINES)):Et.setMode(H.TRIANGLES);else if(Q.isLine){let mn=Z.linewidth;mn===void 0&&(mn=1),Me.setLineWidth(mn*Rt()),Q.isLineSegments?Et.setMode(H.LINES):Q.isLineLoop?Et.setMode(H.LINE_LOOP):Et.setMode(H.LINE_STRIP)}else Q.isPoints?Et.setMode(H.POINTS):Q.isSprite&&Et.setMode(H.TRIANGLES);if(Q.isBatchedMesh)if(We.get("WEBGL_multi_draw"))Et.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const mn=Q._multiDrawStarts,Ue=Q._multiDrawCounts,Pn=Q._multiDrawCount,vt=Pe?E.get(Pe).bytesPerElement:1,qr=Te.get(Z).currentProgram.getUniforms();for(let gn=0;gn<Pn;gn++)qr.setValue(H,"_gl_DrawID",gn),Et.render(mn[gn]/vt,Ue[gn])}else if(Q.isInstancedMesh)Et.renderInstances(Ne,Wt,Q.count);else if(ee.isInstancedBufferGeometry){const mn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ue=Math.min(ee.instanceCount,mn);Et.renderInstances(Ne,Wt,Ue)}else Et.render(Ne,Wt)};function on(A,O,ee,Z){L!==null&&A.isNodeMaterial&&L.setObject(Z,A),mt===!0&&ie.setState(A,ee,!1),A.transparent===!0&&A.side===Fi&&A.forceSinglePass===!1?(A.side=Rn,A.needsUpdate=!0,xs(A,O,Z),A.side=or,A.needsUpdate=!0,xs(A,O,Z),A.side=Fi):xs(A,O,Z)}this.compile=function(A,O,ee=null){ee===null&&(ee=A),L!==null&&L.renderStart(A,O,ee),T=Y.get(ee),T.init(O),y.push(T),ee.traverseVisible(function(Q){Q.isLight&&Q.layers.test(O.layers)&&(T.pushLight(Q),Q.castShadow&&T.pushShadow(Q))}),A!==ee&&A.traverseVisible(function(Q){Q.isLight&&Q.layers.test(O.layers)&&(T.pushLight(Q),Q.castShadow&&T.pushShadow(Q))}),T.setupLights(),L!==null&&L.updateLights(T.state.lightsArray),qe=this.localClippingEnabled,mt=ie.init(this.clippingPlanes,qe),mt===!0&&ie.setGlobalState(this.clippingPlanes,O),L!==null&&me.render(T.state.shadowsArray,ee,O);const Z=new Set;return A.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Ae=Q.material;if(Ae)if(Array.isArray(Ae))for(let De=0;De<Ae.length;De++){const we=Ae[De];on(we,ee,O,Q),Z.add(we)}else on(Ae,ee,O,Q),Z.add(Ae)}),T=y.pop(),L!==null&&L.renderEnd(),Z},this.compileAsync=function(A,O,ee=null){const Z=this.compile(A,O,ee);return new Promise(Q=>{function Ae(){if(Z.forEach(function(De){const Pe=Te.get(De).currentProgram;(Pe===void 0||Pe.isReady())&&Z.delete(De)}),Z.size===0){Q(A);return}setTimeout(Ae,10)}We.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let ai=null;function oe(A){ai&&ai(A)}function Ee(){tt.stop()}function Ie(){tt.start()}const tt=new fx;tt.setAnimationLoop(oe),typeof self<"u"&&tt.setContext(self),this.setAnimationLoop=function(A){ai=A,ue.setAnimationLoop(A),A===null?tt.stop():tt.start()},ue.addEventListener("sessionstart",Ee),ue.addEventListener("sessionend",Ie),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;L!==null&&L.renderStart(A,O);const ee=ue.enabled===!0&&ue.isPresenting===!0,Z=C!==null&&(k===null||ee)&&C.begin(b,k);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(O),O=ue.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,O,k),T=Y.get(A,y.length),T.init(O),T.state.textureUnits=Be.getTextureUnits(),y.push(T),je.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?dt.setFromArrayCamera(O):ze.setFromProjectionMatrix(je,Ti,O.reversedDepth),qe=this.localClippingEnabled,mt=ie.init(this.clippingPlanes,qe),w=ne.get(A,m.length),w.init(),m.push(w),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){const De=b.xr.getDepthSensingMesh();De!==null&&_t(De,O,-1/0,b.sortObjects)}_t(A,O,0,b.sortObjects),w.finish(),L!==null&&L.updateLights(T.state.lightsArray),b.sortObjects===!0&&w.sort(xe,rt),Mt=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Mt&&D.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),mt===!0&&ie.beginShadows();const Q=T.state.shadowsArray;if(me.render(Q,A,O),mt===!0&&ie.endShadows(),(Z&&C.hasRenderPass())===!1){const De=w.opaque,we=w.transmissive;if(T.setupLights(),O.isArrayCamera){const Pe=O.cameras;if(we.length>0)for(let Oe=0,Ze=Pe.length;Oe<Ze;Oe++){const ot=Pe[Oe];wa(De,we,A,ot)}Mt&&D.render(A);for(let Oe=0,Ze=Pe.length;Oe<Ze;Oe++){const ot=Pe[Oe];Gt(w,A,ot,ot.viewport)}}else we.length>0&&wa(De,we,A,O),Mt&&D.render(A),Gt(w,A,O)}k!==null&&N===0&&(Be.updateMultisampleRenderTarget(k),Be.updateRenderTargetMipmap(k)),Z&&C.end(b),A.isScene===!0&&A.onAfterRender(b,A,O),j.resetDefaultState(),V=-1,G=null,y.pop(),y.length>0?(T=y[y.length-1],Be.setTextureUnits(T.state.textureUnits),mt===!0&&ie.setGlobalState(b.clippingPlanes,T.state.camera)):T=null,m.pop(),m.length>0?w=m[m.length-1]:w=null,L!==null&&L.renderEnd()};function _t(A,O,ee,Z){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)ee=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){const De=O.isArrayCamera?dt:ze;if(!A.frustumCulled||A.intersectsFrustum(De)){Z&&st.setFromMatrixPosition(A.matrixWorld).applyMatrix4(je);const we=ae.update(A),Pe=A.material;Pe.visible&&w.push(A,we,Pe,ee,st.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){const De=O.isArrayCamera?dt:ze;if(!A.frustumCulled||A.intersectsFrustum(De)){const we=ae.update(A),Pe=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),st.copy(A.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),st.copy(we.boundingSphere.center)),st.applyMatrix4(A.matrixWorld).applyMatrix4(je)),Array.isArray(Pe)){const Oe=we.groups;for(let Ze=0,ot=Oe.length;Ze<ot;Ze++){const Ne=Oe[Ze],lt=Pe[Ne.materialIndex];lt&&lt.visible&&w.push(A,we,lt,ee,st.z,Ne,O)}}else Pe.visible&&w.push(A,we,Pe,ee,st.z,null,O)}}}const Ae=A.children;for(let De=0,we=Ae.length;De<we;De++)_t(Ae[De],O,ee,Z)}function Gt(A,O,ee,Z){const{opaque:Q,transmissive:Ae,transparent:De}=A;T.setupLightsView(ee),mt===!0&&ie.setGlobalState(b.clippingPlanes,ee),Z&&Me.viewport(B.copy(Z)),Q.length>0&&ur(Q,O,ee),Ae.length>0&&ur(Ae,O,ee),De.length>0&&ur(De,O,ee),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function wa(A,O,ee,Z){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[Z.id]===void 0){const Ne=We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[Z.id]=new On(1,1,{generateMipmaps:!0,type:Ne?Fn:ei,minFilter:Rr,samples:Math.max(4,Ke.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}const Ae=T.state.transmissionRenderTarget[Z.id],De=Z.viewport||B;Ae.setSize(De.z*b.transmissionResolutionScale,De.w*b.transmissionResolutionScale);const we=b.getRenderTarget(),Pe=b.getActiveCubeFace(),Oe=b.getActiveMipmapLevel();b.setRenderTarget(Ae),b.getClearColor(J),de=b.getClearAlpha(),de<1&&b.setClearColor(16777215,.5),b.clear(),Mt&&D.render(ee);const Ze=b.toneMapping;b.toneMapping=tr;const ot=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),T.setupLightsView(Z),mt===!0&&ie.setGlobalState(b.clippingPlanes,Z),ur(A,ee,Z),Be.updateMultisampleRenderTarget(Ae),Be.updateRenderTargetMipmap(Ae),We.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let lt=0,Wt=O.length;lt<Wt;lt++){const wt=O[lt],{object:Et,geometry:mn,material:Ue,group:Pn}=wt;if(Ue.side===Fi&&Et.layers.test(Z.layers)){const vt=Ue.side;Ue.side=Rn,Ue.needsUpdate=!0,_s(Et,ee,Z,mn,Ue,Pn),Ue.side=vt,Ue.needsUpdate=!0,Ne=!0}}Ne===!0&&(Be.updateMultisampleRenderTarget(Ae),Be.updateRenderTargetMipmap(Ae))}b.setRenderTarget(we,Pe,Oe),b.setClearColor(J,de),ot!==void 0&&(Z.viewport=ot),b.toneMapping=Ze}function ur(A,O,ee){const Z=O.isScene===!0?O.overrideMaterial:null;for(let Q=0,Ae=A.length;Q<Ae;Q++){const De=A[Q],{object:we,geometry:Pe,group:Oe}=De;let Ze=De.material;Ze.allowOverride===!0&&Z!==null&&(Ze=Z),we.layers.test(ee.layers)&&_s(we,O,ee,Pe,Ze,Oe)}}function _s(A,O,ee,Z,Q,Ae){L!==null&&Q.isNodeMaterial&&L.setObject(A,Q),A.onBeforeRender(b,O,ee,Z,Q,Ae),A.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Q.onBeforeRender(b,O,ee,Z,A,Ae),Q.transparent===!0&&Q.side===Fi&&Q.forceSinglePass===!1?(Q.side=Rn,Q.needsUpdate=!0,b.renderBufferDirect(ee,O,Z,Q,A,Ae),Q.side=or,Q.needsUpdate=!0,b.renderBufferDirect(ee,O,Z,Q,A,Ae),Q.side=Fi):b.renderBufferDirect(ee,O,Z,Q,A,Ae),A.onAfterRender(b,O,ee,Z,Q,Ae)}function Xr(A){let O=0;for(const ee of A)ee.texture!==null&&O++;return O}function xs(A,O,ee){O.isScene!==!0&&(O=At);const Z=Te.get(A),Q=T.state.lights,Ae=T.state.shadowsArray,De=Q.state.version,we=se.getParameters(A,Q.state,Ae,O,ee,T.state.lightProbeGridArray),Pe=se.getProgramCacheKey(we);let Oe=Z.programs;Z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,Z.fog=O.fog;const Ze=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Z.envMap=P.get(A.envMap||Z.environment,Ze),Z.envMapRotation=Z.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Oe===void 0&&(A.addEventListener("dispose",Ve),Oe=new Map,Z.programs=Oe,Z.programVariants=new Map);let ot=Oe.get(Pe);if(ot!==void 0){if(Z.currentProgram===ot&&Z.lightsStateVersion===De)return $n(A,we),ot}else we.uniforms=se.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,ee,we),A.onBeforeCompile(we,b),ot=se.acquireProgram(we,Pe),Oe.set(Pe,ot),Z.uniforms=we.uniforms;const Ne=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ne.clippingPlanes=ie.uniform),$n(A,we),Z.needsLights=ln(A),Z.lightsStateVersion=De,Z.needsLights&&(Ne.ambientLightColor.value=Q.state.ambient,Ne.lightProbe.value=Q.state.probe,Ne.sunLights.value=Q.state.sun,Ne.sunLightShadows.value=Q.state.sunShadow,Ne.directionalLights.value=Q.state.directional,Ne.directionalLightShadows.value=Q.state.directionalShadow,Ne.spotLights.value=Q.state.spot,Ne.spotLightShadows.value=Q.state.spotShadow,Ne.rectAreaLights.value=Q.state.rectArea,Ne.ltc_1.value=Q.state.rectAreaLTC1,Ne.ltc_2.value=Q.state.rectAreaLTC2,Ne.pointLights.value=Q.state.point,Ne.pointLightShadows.value=Q.state.pointShadow,Ne.hemisphereLights.value=Q.state.hemi,Ne.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ne.sunShadowCascade.value=Q.state.sunShadowCascade,Ne.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ne.spotLightMatrix.value=Q.state.spotLightMatrix,Ne.spotLightMap.value=Q.state.spotLightMap,Ne.pointShadowMatrix.value=Q.state.pointShadowMatrix),Z.numLightProbeGrids=Xr(T.state.lightProbeGridArray),Z.currentProgram=ot,Z.uniformsList=null,ot}function Ta(A,O,ee,Z,Q){const Ae=Te.get(A),De=Ae.currentProgram.id+","+Z+","+Q;let we=Ae.programVariants.get(De);return we===void 0?(we=xs(A,O,ee),Ae.programVariants.set(De,we)):(Ae.currentProgram=we,Ae.uniformsList=null,Ae.outputColorSpace=Z,Ae.toneMapping=Q),we}function cr(A){if(A.uniformsList===null){const O=A.currentProgram.getUniforms();A.uniformsList=lu.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function $n(A,O){const ee=Te.get(A);ee.outputColorSpace=O.outputColorSpace,ee.batching=O.batching,ee.batchingColor=O.batchingColor,ee.instancing=O.instancing,ee.instancingColor=O.instancingColor,ee.instancingMorph=O.instancingMorph,ee.skinning=O.skinning,ee.morphTargets=O.morphTargets,ee.morphNormals=O.morphNormals,ee.morphColors=O.morphColors,ee.morphTargetsCount=O.morphTargetsCount,ee.numClippingPlanes=O.numClippingPlanes,ee.numIntersection=O.numClipIntersection,ee.vertexAlphas=O.vertexAlphas,ee.vertexTangents=O.vertexTangents,ee.toneMapping=O.toneMapping}function pn(A,O,ee,Z,Q){O.isScene!==!0&&(O=At),Be.resetTextureUnits();const Ae=O.fog,De=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?O.environment:null,we=k===null?b.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ut.workingColorSpace,Pe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Oe=P.get(Z.envMap||De,Pe),Ze=Z.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,ot=!!ee.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ne=!!ee.morphAttributes.position,lt=!!ee.morphAttributes.normal,Wt=!!ee.morphAttributes.color;let wt=tr;Z.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(wt=b.toneMapping);const Et=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,mn=Et!==void 0?Et.length:0,Ue=Te.get(Z),Pn=T.state.lights;if(mt===!0&&(qe===!0||A!==G)){const Dt=A===G&&Z.id===V;ie.setState(Z,A,Dt)}let vt=!1,qr=!1;Z.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==Pn.state.version||Q.isBatchedMesh&&Ue.batching===!1||!Q.isBatchedMesh&&Ue.batching===!0||Q.isBatchedMesh&&Ue.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ue.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ue.instancing===!1||!Q.isInstancedMesh&&Ue.instancing===!0||Q.isSkinnedMesh&&Ue.skinning===!1||!Q.isSkinnedMesh&&Ue.skinning===!0||Q.isInstancedMesh&&Ue.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ue.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ue.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ue.instancingMorph===!1&&Q.morphTexture!==null||Ue.envMap!==Oe||Z.fog===!0&&Ue.fog!==Ae||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ie.numPlanes||Ue.numIntersection!==ie.numIntersection)||Ue.vertexAlphas!==Ze||Ue.vertexTangents!==ot||Ue.morphTargets!==Ne||Ue.morphNormals!==lt||Ue.morphColors!==Wt||Ue.morphTargetsCount!==mn||Ue.numLightProbeGrids!==Xr(T.state.lightProbeGridArray)?vt=!0:(Ue.outputColorSpace!==we||Ue.toneMapping!==wt)&&(qr=!0):(vt=!0,Ue.__version=Z.version);let gn=Ue.currentProgram;(vt===!0||qr===!0)&&(gn=qr===!0?Ta(Z,O,Q,we,wt):xs(Z,O,Q),L&&Z.isNodeMaterial&&L.onUpdateProgram(Z,gn,Ue));let Vo=!1,fr=!1,Yr=!1;const ht=gn.getUniforms(),un=Ue.uniforms;if(Me.useProgram(gn.program)&&(Vo=!0,fr=!0,Yr=!0),Z.id!==V&&(V=Z.id,fr=!0),Vo||G!==A){Me.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ht.setValue(H,"projectionMatrix",A.projectionMatrix),ht.setValue(H,"viewMatrix",A.matrixWorldInverse);const tn=ht.map.cameraPosition;tn!==void 0&&tn.setValue(H,Lt.setFromMatrixPosition(A.matrixWorld)),Ke.logarithmicDepthBuffer&&ht.setValue(H,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ht.setValue(H,"isOrthographic",A.isOrthographicCamera===!0),G!==A&&(G=A,fr=!0,Yr=!0)}if(Ue.needsLights&&(Pn.state.sunShadowMap.length>0&&ht.setValue(H,"sunShadowMap",Pn.state.sunShadowMap,Be),Pn.state.directionalShadowMap.length>0&&ht.setValue(H,"directionalShadowMap",Pn.state.directionalShadowMap,Be),Pn.state.spotShadowMap.length>0&&ht.setValue(H,"spotShadowMap",Pn.state.spotShadowMap,Be),Pn.state.pointShadowMap.length>0&&ht.setValue(H,"pointShadowMap",Pn.state.pointShadowMap,Be)),Q.isSkinnedMesh){ht.setOptional(H,Q,"bindMatrix"),ht.setOptional(H,Q,"bindMatrixInverse");const Dt=Q.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),ht.setValue(H,"boneTexture",Dt.boneTexture,Be))}Q.isBatchedMesh&&(ht.setOptional(H,Q,"batchingTexture"),ht.setValue(H,"batchingTexture",Q._matricesTexture,Be),ht.setOptional(H,Q,"batchingIdTexture"),ht.setValue(H,"batchingIdTexture",Q._indirectTexture,Be),ht.setOptional(H,Q,"batchingColorTexture"),Q._colorsTexture!==null&&ht.setValue(H,"batchingColorTexture",Q._colorsTexture,Be));const gi=ee.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&re.update(Q,ee,gn),(fr||Ue.receiveShadow!==Q.receiveShadow)&&(Ue.receiveShadow=Q.receiveShadow,ht.setValue(H,"receiveShadow",Q.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&O.environment!==null&&(un.envMapIntensity.value=O.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=fR()),fr){if(ht.setValue(H,"toneMappingExposure",b.toneMappingExposure),Ue.needsLights&&He(un,Yr),Ae&&Z.fog===!0&&K.refreshFogUniforms(un,Ae),K.refreshMaterialUniforms(un,Z,he,fe,T.state.transmissionRenderTarget[A.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){const Dt=S;let tn=0;for(const Vi of T.state.lightProbeGridArray)Vi.texture!==null&&(Dt.textures[tn]=Vi.texture,Dt.min[tn]=Vi.boundingBox.min,Dt.max[tn]=Vi.boundingBox.max,Dt.resolution[tn]=Vi.resolution,tn++);for(const Vi in Dt)Dt[Vi].length=tn;un.probesSH.value=Dt.textures,un.probesMin.value=Dt.min,un.probesMax.value=Dt.max,un.probesResolution.value=Dt.resolution}lu.upload(H,cr(Ue),un,Be)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(lu.upload(H,cr(Ue),un,Be),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ht.setValue(H,"center",Q.center),ht.setValue(H,"modelViewMatrix",Q.modelViewMatrix),ht.setValue(H,"normalMatrix",Q.normalMatrix),ht.setValue(H,"modelMatrix",Q.matrixWorld),Z.uniformsGroups!==void 0){const Dt=Z.uniformsGroups;for(let tn=0,Vi=Dt.length;tn<Vi;tn++){const Op=Dt[tn];le.update(Op,gn),le.bind(Op,gn)}}return gn}function He(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function ln(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(A,O,ee){const Z=Te.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Te.get(A.texture).__webglTexture=O,Te.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ee,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){const ee=Te.get(A);ee.__webglFramebuffer=O,ee.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,ee=0){k=A,$=O,N=ee;let Z=null,Q=!1,Ae=!1;if(A){const we=Te.get(A);if(we.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(H.FRAMEBUFFER,we.__webglFramebuffer),B.copy(A.viewport),ce.copy(A.scissor),ye=A.scissorTest,Me.viewport(B),Me.scissor(ce),Me.setScissorTest(ye),V=-1;return}else if(we.__webglFramebuffer===void 0)Be.setupRenderTarget(A);else if(we.__hasExternalTextures)Be.rebindTextures(A,Te.get(A.texture).__webglTexture,Te.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ze=A.depthTexture;if(we.__boundDepthTexture!==Ze){if(Ze!==null&&Te.has(Ze)&&(A.width!==Ze.image.width||A.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(A)}}const Pe=A.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Ae=!0);const Oe=Te.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Oe[O])?Z=Oe[O][ee]:Z=Oe[O],Q=!0):A.samples>0&&Be.useMultisampledRTT(A)===!1?Z=Te.get(A).__webglMultisampledFramebuffer:Array.isArray(Oe)?Z=Oe[ee]:Z=Oe,B.copy(A.viewport),ce.copy(A.scissor),ye=A.scissorTest}else B.copy(pe).multiplyScalar(he).floor(),ce.copy(Qe).multiplyScalar(he).floor(),ye=Fe;if(ee!==0&&(Z=F),Me.bindFramebuffer(H.FRAMEBUFFER,Z)&&Me.drawBuffers(A,Z),Me.viewport(B),Me.scissor(ce),Me.setScissorTest(ye),Q){const we=Te.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+O,we.__webglTexture,ee)}else if(Ae){const we=O;for(let Pe=0;Pe<A.textures.length;Pe++){const Oe=Te.get(A.textures[Pe]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Pe,Oe.__webglTexture,ee,we)}}else if(A!==null&&ee!==0){const we=Te.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,we.__webglTexture,ee)}V=-1};function Vt(A){const O=Te.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=Ke.textureFormatReadable(A.format),O.__typeReadable=Ke.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,ee,Z,Q,Ae,De,we=0){if(!(A&&A.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(Pe=Pe[De],Array.isArray(Pe)&&(Pe=Pe[0])),Pe){Me.bindFramebuffer(H.FRAMEBUFFER,Pe);try{const Oe=A.textures[we],Ze=Oe.format,ot=Oe.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+we);const Ne=Vt(Oe);if(Ne.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-Z&&ee>=0&&ee<=A.height-Q&&H.readPixels(O,ee,Z,Q,q.convert(Ze),q.convert(ot),Ae)}finally{const Oe=k!==null?Te.get(k).__webglFramebuffer:null;Me.bindFramebuffer(H.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(A,O,ee,Z,Q,Ae,De,we=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(Pe=Pe[De],Array.isArray(Pe)&&(Pe=Pe[0])),Pe)if(O>=0&&O<=A.width-Z&&ee>=0&&ee<=A.height-Q){Me.bindFramebuffer(H.FRAMEBUFFER,Pe);const Oe=A.textures[we],Ze=Oe.format,ot=Oe.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+we);const Ne=Vt(Oe);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const lt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,lt),H.bufferData(H.PIXEL_PACK_BUFFER,Ae.byteLength,H.STREAM_READ),H.readPixels(O,ee,Z,Q,q.convert(Ze),q.convert(ot),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);const Wt=k!==null?Te.get(k).__webglFramebuffer:null;Me.bindFramebuffer(H.FRAMEBUFFER,Wt);const wt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await NM(H,wt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,lt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ae),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(lt),H.deleteSync(wt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,ee=0){const Z=Math.pow(2,-ee),Q=Math.floor(A.image.width*Z),Ae=Math.floor(A.image.height*Z),De=O!==null?O.x:0,we=O!==null?O.y:0;Be.setTexture2D(A,0),H.copyTexSubImage2D(H.TEXTURE_2D,ee,0,0,De,we,Q,Ae),Me.unbindTexture()},this.copyTextureToTexture=function(A,O,ee=null,Z=null,Q=0,Ae=0){let De,we,Pe,Oe,Ze,ot,Ne,lt,Wt;const wt=A.isCompressedTexture?A.mipmaps[Ae]:A.image;if(ee!==null)De=ee.max.x-ee.min.x,we=ee.max.y-ee.min.y,Pe=ee.isBox3?ee.max.z-ee.min.z:1,Oe=ee.min.x,Ze=ee.min.y,ot=ee.isBox3?ee.min.z:0;else{const ht=Math.pow(2,-Q);De=Math.floor(wt.width*ht),we=Math.floor(wt.height*ht),A.isDataArrayTexture?Pe=wt.depth:A.isData3DTexture?Pe=Math.floor(wt.depth*ht):Pe=1,Oe=0,Ze=0,ot=0}Z!==null?(Ne=Z.x,lt=Z.y,Wt=Z.z):(Ne=0,lt=0,Wt=0);const Et=q.convert(O.format),mn=q.convert(O.type);let Ue;O.isData3DTexture?(Be.setTexture3D(O,0),Ue=H.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Be.setTexture2DArray(O,0),Ue=H.TEXTURE_2D_ARRAY):(Be.setTexture2D(O,0),Ue=H.TEXTURE_2D),Me.activeTexture(H.TEXTURE0),Me.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,O.flipY),Me.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Me.pixelStorei(H.UNPACK_ALIGNMENT,O.unpackAlignment);const Pn=Me.getParameter(H.UNPACK_ROW_LENGTH),vt=Me.getParameter(H.UNPACK_IMAGE_HEIGHT),qr=Me.getParameter(H.UNPACK_SKIP_PIXELS),gn=Me.getParameter(H.UNPACK_SKIP_ROWS),Vo=Me.getParameter(H.UNPACK_SKIP_IMAGES);Me.pixelStorei(H.UNPACK_ROW_LENGTH,wt.width),Me.pixelStorei(H.UNPACK_IMAGE_HEIGHT,wt.height),Me.pixelStorei(H.UNPACK_SKIP_PIXELS,Oe),Me.pixelStorei(H.UNPACK_SKIP_ROWS,Ze),Me.pixelStorei(H.UNPACK_SKIP_IMAGES,ot);const fr=A.isDataArrayTexture||A.isData3DTexture,Yr=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){const ht=Te.get(A),un=Te.get(O),gi=Te.get(ht.__renderTarget),Dt=Te.get(un.__renderTarget);Me.bindFramebuffer(H.READ_FRAMEBUFFER,gi.__webglFramebuffer),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let tn=0;tn<Pe;tn++)fr&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Te.get(A).__webglTexture,Q,ot+tn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Te.get(O).__webglTexture,Ae,Wt+tn)),H.blitFramebuffer(Oe,Ze,Oe+De,Ze+we,Ne,lt,Ne+De,lt+we,H.DEPTH_BUFFER_BIT,H.NEAREST);Me.bindFramebuffer(H.READ_FRAMEBUFFER,null),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Q!==0||A.isRenderTargetTexture||Te.has(A)){const ht=Te.get(A),un=Te.get(O);Me.bindFramebuffer(H.READ_FRAMEBUFFER,I),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,W);for(let gi=0;gi<Pe;gi++)fr?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ht.__webglTexture,Q,ot+gi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ht.__webglTexture,Q),Yr?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,un.__webglTexture,Ae,Wt+gi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,un.__webglTexture,Ae),Q!==0?H.blitFramebuffer(Oe,Ze,Oe+De,Ze+we,Ne,lt,Ne+De,lt+we,H.COLOR_BUFFER_BIT,H.NEAREST):Yr?H.copyTexSubImage3D(Ue,Ae,Ne,lt,Wt+gi,Oe,Ze,De,we):H.copyTexSubImage2D(Ue,Ae,Ne,lt,Oe,Ze,De,we);Me.bindFramebuffer(H.READ_FRAMEBUFFER,null),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Yr?A.isDataTexture||A.isData3DTexture?H.texSubImage3D(Ue,Ae,Ne,lt,Wt,De,we,Pe,Et,mn,wt.data):O.isCompressedArrayTexture?H.compressedTexSubImage3D(Ue,Ae,Ne,lt,Wt,De,we,Pe,Et,wt.data):H.texSubImage3D(Ue,Ae,Ne,lt,Wt,De,we,Pe,Et,mn,wt):A.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ae,Ne,lt,De,we,Et,mn,wt.data):A.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ae,Ne,lt,wt.width,wt.height,Et,wt.data):H.texSubImage2D(H.TEXTURE_2D,Ae,Ne,lt,De,we,Et,mn,wt);Me.pixelStorei(H.UNPACK_ROW_LENGTH,Pn),Me.pixelStorei(H.UNPACK_IMAGE_HEIGHT,vt),Me.pixelStorei(H.UNPACK_SKIP_PIXELS,qr),Me.pixelStorei(H.UNPACK_SKIP_ROWS,gn),Me.pixelStorei(H.UNPACK_SKIP_IMAGES,Vo),Ae===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&H.generateMipmap(Ue),Me.unbindTexture()},this.initRenderTarget=function(A){Te.get(A).__webglFramebuffer===void 0&&Be.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Be.setTextureCube(A,0):A.isData3DTexture?Be.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Be.setTexture2DArray(A,0):Be.setTexture2D(A,0),Me.unbindTexture()},this.resetState=function(){$=0,N=0,k=null,Me.reset(),j.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),n.unpackColorSpace=ut._getUnpackColorSpace()}}const uu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ea{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const hR=new bp(-1,1,1,-1,0,1);class pR extends Jt{constructor(){super(),this.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new yt([0,2,0,0,2,0],2))}}const mR=new pR;class Pp{constructor(e){this._mesh=new ct(mR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,hR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class gR extends Ea{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof An?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=No.clone(e.uniforms),this.material=new An({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Pp(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class q0 extends Ea{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class vR extends Ea{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class _R{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new ke);this._width=i.width,this._height=i.height,n=new On(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fn}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new gR(uu),this.copyPass.material.blending=as,this.timer=new v1}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}q0!==void 0&&(a instanceof q0?i=!0:a instanceof vR&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new ke);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class xR extends Ea{constructor(e,n,i=null,r=null,s=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Xe}render(e,n,i){const r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}}const SR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class va extends Ea{constructor(e,n=1,i,r){super(),this.strength=n,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new ke(e.x,e.y):new ke(256,256),this.clearColor=new Xe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new On(s,a,{type:Fn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const g=new On(s,a,{type:Fn,depthBuffer:!1});g.texture.name="UnrealBloomPass.h"+d,g.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(g);const f=new On(s,a,{type:Fn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),a=Math.round(a/2)}const o=SR;this.highPassUniforms=No.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new An({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new ke(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=No.clone(uu.uniforms),this.blendMaterial=new An({uniforms:this.copyUniforms,vertexShader:uu.vertexShader,fragmentShader:uu.fragmentShader,premultipliedAlpha:!0,blending:En,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Xe,this._oldClearAlpha=1,this._basic=new Io,this._fsQuad=new Pp(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new ke(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,n,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=va.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=va.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const n=[],i=e/3;for(let a=0;a<e;a++)n.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const r=[],s=[];for(let a=1;a<e;a+=2){const o=n[a],l=a+1<e?n[a+1]:0,u=o+l;r.push((a*o+(a+1)*l)/u),s.push(u)}return new An({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new ke(.5,.5)},direction:{value:new ke(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new An({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}va.BlurDirectionX=new ke(1,0);va.BlurDirectionY=new ke(0,1);const Nl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class yR extends Ea{constructor(){super(),this.isOutputPass=!0,this.uniforms=No.clone(Nl.uniforms),this.material=new ox({name:Nl.name,uniforms:this.uniforms,vertexShader:Nl.vertexShader,fragmentShader:Nl.fragmentShader}),this._fsQuad=new Pp(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)===xt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===fp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===dp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===hp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===lc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===mp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===gp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===pp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const MR=110,qt=t=>MR*Math.pow(2,t/12),xf=[[0,7,14,19],[-4,3,10,15],[-2,5,12,17],[-5,2,9,14]];function ER(t){const{ctx:e,out:n}=t.audio,i=e.createGain();i.connect(n);const s=e.createBuffer(2,Math.floor(e.sampleRate*3),e.sampleRate);for(let G=0;G<2;G+=1){const B=s.getChannelData(G);for(let ce=0;ce<B.length;ce+=1)B[ce]=(Math.random()*2-1)*Math.pow(1-ce/B.length,3)}const a=e.createConvolver();a.buffer=s;const o=e.createGain();o.gain.value=.35,a.connect(o).connect(n);const l=e.createGain();l.connect(a);const u=e.createBuffer(1,e.sampleRate*2,e.sampleRate),d=u.getChannelData(0);for(let G=0;G<d.length;G+=1)d[G]=Math.random()*2-1;const g=()=>{const G=e.createBufferSource();return G.buffer=u,G.loop=!0,G.start(),G},f=e.createBiquadFilter();f.type="lowpass",f.frequency.value=180;const v=e.createGain();v.gain.value=.05;for(const G of[55,55.4,82.5]){const B=e.createOscillator();B.type="sawtooth",B.frequency.value=G,B.connect(f),B.start()}f.connect(v).connect(i);const _=e.createGain();_.gain.value=0;const M=e.createOscillator();M.type="sine",M.frequency.value=46;const p=e.createOscillator();p.frequency.value=2.2;const c=e.createGain();c.gain.value=0,p.connect(c).connect(_.gain),M.connect(_).connect(i),M.start(),p.start();const h=e.createBiquadFilter();h.type="bandpass",h.frequency.value=900,h.Q.value=.5;const x=e.createGain();x.gain.value=.02,g().connect(h).connect(x).connect(i),x.connect(l);const S=e.createBiquadFilter();S.type="lowpass",S.frequency.value=240;const w=e.createGain();w.gain.value=0,g().connect(S).connect(w).connect(i);const T=e.createBiquadFilter();T.type="lowpass",T.frequency.value=500;const m=e.createGain();m.gain.value=0,g().connect(T).connect(m).connect(i);const y=e.createOscillator();y.type="square",y.frequency.value=70;const C=e.createBiquadFilter();C.type="bandpass",C.frequency.value=600,C.Q.value=6;const b=e.createGain();b.gain.value=0,y.connect(C).connect(b).connect(i),y.start();const R=e.createGain();R.gain.value=.045;const L=e.createBiquadFilter();L.type="lowpass",L.frequency.value=900,L.connect(R),R.connect(i),R.connect(l);const F=[];for(let G=0;G<4;G+=1){const B=e.createOscillator();B.type=G%2===0?"triangle":"sine",B.frequency.value=qt(xf[0][G]),B.detune.value=(G-1.5)*4,B.connect(L),B.start(),F.push(B)}let I=0,W=0;const $=(G,B,ce,ye,J=e.currentTime)=>{G.gain.setValueAtTime(1e-4,J),G.gain.exponentialRampToValueAtTime(B,J+ce),G.gain.exponentialRampToValueAtTime(1e-4,J+ce+ye)},N=(G,B,ce,ye,J,de,ge=e.currentTime,fe=!0)=>{const he=e.createOscillator();he.type=G,he.frequency.setValueAtTime(B,ge),he.frequency.exponentialRampToValueAtTime(Math.max(20,ce),ge+J+de);const xe=e.createGain();$(xe,ye,J,de,ge),he.connect(xe).connect(i),fe&&xe.connect(l),he.start(ge),he.stop(ge+J+de+.05)},k=(G,B,ce,ye,J,de,ge=1,fe=e.currentTime)=>{const he=e.createBufferSource();he.buffer=u;const xe=e.createBiquadFilter();xe.type=G,xe.Q.value=ge,xe.frequency.setValueAtTime(B,fe),xe.frequency.exponentialRampToValueAtTime(Math.max(20,ce),fe+J+de);const rt=e.createGain();$(rt,ye,J,de,fe),he.connect(xe).connect(rt).connect(i),rt.connect(l),he.start(fe,Math.random()),he.stop(fe+J+de+.05)};let V=0;return{play(G){const B=e.currentTime;switch(G){case"fire":N("sawtooth",1400,260,.08,.005,.18),k("highpass",3e3,1500,.05,.005,.12);break;case"latch":k("bandpass",1800,900,.3,.003,.12,4),N("triangle",420,380,.15,.003,.3),N("sine",630,600,.08,.003,.4);break;case"miss":N("square",300,200,.04,.005,.12,B,!1);break;case"release":N("triangle",500,700,.08,.005,.12);break;case"sling":k("bandpass",400,2400,.3,.05,.4,1.5),N("sawtooth",120,260,.06,.03,.35);break;case"burn":k("lowpass",1600,120,.5,.02,1.4),N("sine",120,40,.35,.01,1),N("triangle",qt(19),qt(19),.06,.02,1.2,B+.15),N("triangle",qt(26),qt(26),.05,.02,1.2,B+.28);break;case"impact":k("lowpass",2e3,60,.9,.005,1.8),N("sine",90,28,.6,.005,1.4),N("square",220,60,.08,.005,.6);break;case"bump":k("bandpass",700,300,.25,.003,.25,2),N("sine",160,90,.18,.003,.25);break;case"snap":k("highpass",5e3,2e3,.4,.001,.08),N("sawtooth",900,60,.12,.002,.5);break;case"alarm":if(V>0)break;V=1.2,N("square",880,880,.05,.01,.15,B,!1),N("square",660,660,.05,.01,.15,B+.2,!1);break;case"front":N("sawtooth",110,104,.12,.3,1.6),N("sawtooth",165,156,.08,.3,1.6),k("bandpass",300,1200,.2,.6,1.2,1);break;case"boost":k("lowpass",3e3,300,.35,.01,.7),N("sine",80,160,.2,.02,.5);break;case"vent":k("highpass",2500,5e3,.12,.02,.6);break;case"refuel":N("sine",qt(24),qt(24),.05,.01,.3,B,!0),N("sine",qt(31),qt(31),.04,.01,.3,B+.08);break;case"zap":N("square",2400,180,.07,.002,.35,B,!1),k("highpass",6e3,3e3,.25,.002,.3,3),N("sawtooth",60,50,.1,.01,.4);break;case"blast":k("lowpass",4e3,80,.9,.004,1.6),N("sine",140,30,.55,.004,1.1),N("sawtooth",1800,90,.08,.004,.7);break;case"whip":k("bandpass",900,5200,.45,.02,.3,3),N("sawtooth",220,880,.09,.02,.3),N("triangle",qt(31),qt(31),.06,.01,.5,B+.12);break;case"flare":k("bandpass",300,3e3,.5,.05,.9,1.2),N("sawtooth",70,420,.16,.05,.8),N("sine",qt(24),qt(36),.1,.02,.9);break;case"charged":[0,4,7,12].forEach((ce,ye)=>N("triangle",qt(ce+24),qt(ce+24),.06,.01,.4,B+ye*.07));break;case"surge":N("sawtooth",55,52,.18,.6,2.6),N("sawtooth",82.5,78,.12,.6,2.6),N("square",110,98,.05,.8,2.2),k("bandpass",200,2400,.3,1,1.8,1);break;case"mine":N("sine",1320,1320,.05,.005,.1,B,!1),N("sine",1320,1320,.05,.005,.1,B+.16,!1),N("sine",1760,1760,.05,.005,.18,B+.32,!1);break;case"empty":N("square",150,120,.05,.01,.2,B,!1);break;case"win":[0,7,12,16,19,24].forEach((ce,ye)=>N("triangle",qt(ce+12),qt(ce+12),.12,.02,1.4,B+ye*.14));break;case"lose":[12,8,5,0,-5].forEach((ce,ye)=>N("sawtooth",qt(ce),qt(ce)*.98,.07,.04,1,B+ye*.22)),k("lowpass",800,60,.6,.01,2.5);break}},update(G,B){const ce=e.currentTime,ye=(de,ge,fe=.08)=>{de.setTargetAtTime(ge,ce,fe)};V=Math.max(0,V-G),ye(m.gain,B.thrust*(B.boost?.32:.14)),ye(T.frequency,300+B.thrust*(B.boost?2200:900));const J=Math.max(0,B.tension-.35);ye(b.gain,Math.min(.09,J*.12),.05),ye(y.frequency,55+B.tension*90+Math.random()*12,.03),ye(C.frequency,400+B.tension*1200,.05),ye(x.gain,.015+B.storm*.06,.5),ye(h.frequency,600+B.storm*1400,.5),ye(w.gain,B.furnace*.12,.2),ye(_.gain,B.danger*.12,.2),ye(c.gain,B.danger*.1,.2),ye(v.gain,.045+B.danger*.03,.4),ye(L.frequency,700+B.storm*900,1),W-=G,W<=0&&(W=7,I=(I+1)%xf.length,F.forEach((de,ge)=>de.frequency.setTargetAtTime(qt(xf[I][ge]),ce,1.2)))}}}function Go(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function Ii(t,e){const n=Go(t),i=new Float32Array(e*e);for(let s=0;s<i.length;s+=1)i[s]=n();const r=(s,a)=>i[(a%e+e)%e*e+(s%e+e)%e];return(s,a)=>{const o=s*e,l=a*e,u=Math.floor(o),d=Math.floor(l),g=o-u,f=l-d,v=g*g*(3-2*g),_=f*f*(3-2*f),M=r(u,d)+(r(u+1,d)-r(u,d))*v,p=r(u,d+1)+(r(u+1,d+1)-r(u,d+1))*v;return M+(p-M)*_}}function Sf(t,e,n){let i=0,r=.5,s=0;for(const a of t)i+=a(e,n)*r,s+=r,r*=.5;return i/s}function wn(t,e=!0,n=!1){const i=new o1(t);return e&&(i.colorSpace=Jn),n&&(i.wrapS=i.wrapT=Nu),i.anisotropy=4,i.needsUpdate=!0,i}function wR(t){const e=t.quality==="low"?512:1024,n=e/2,i=[Ii(11,6),Ii(12,12),Ii(13,24),Ii(14,48),Ii(15,96)],r=[Ii(21,8),Ii(22,16),Ii(23,32),Ii(24,64)],s=t.canvas2d(e,n),a=t.canvas2d(e,n),o=t.canvas2d(e,n),l=s.getContext("2d"),u=a.getContext("2d"),d=o.getContext("2d");if(!l||!u||!d)return{surface:wn(s),clouds:wn(a),night:wn(o)};const g=l.createImageData(e,n),f=u.createImageData(e,n),v=d.createImageData(e,n),_=Ii(31,128);for(let M=0;M<n;M+=1){const p=M/n,c=Math.abs(p-.5)*2;for(let h=0;h<e;h+=1){const x=h/e,S=(M*e+h)*4,w=Sf(i,x,p)-.08*c;let T,m,y;if(w<.5){const R=Math.max(0,Math.min(1,(.5-w)*5));T=10+(1-R)*30,m=42+(1-R)*70,y=96+(1-R)*70}else{const R=Math.min(1,(w-.5)*4),L=Math.max(0,1-c*2.2)*Sf(i,x+.37,p);T=52+R*70+L*120,m=92+R*40+L*60,y=44+R*30+L*20,v.data[S]=255,v.data[S+1]=190,v.data[S+2]=110;const F=_(x,p);v.data[S+3]=F>.62&&c<.75?Math.min(255,(F-.62)*900):0}if(c>.82){const R=Math.min(1,(c-.82)*9);T+=(235-T)*R,m+=(242-m)*R,y+=(250-y)*R}g.data[S]=T,g.data[S+1]=m,g.data[S+2]=y,g.data[S+3]=255;const C=Sf(r,x,p*1+0),b=Math.max(0,Math.min(1,(C-.47)*3.2));f.data[S]=255,f.data[S+1]=255,f.data[S+2]=255,f.data[S+3]=b*235}}return l.putImageData(g,0,0),u.putImageData(f,0,0),d.putImageData(v,0,0),{surface:wn(s),clouds:wn(a),night:wn(o)}}function Mx(t,e){const i=t.canvas2d(256,256),r=i.getContext("2d");if(!r)return wn(i);const s=Go(e);r.fillStyle="#b9bcc2",r.fillRect(0,0,256,256);const a=4;for(let o=0;o<a;o+=1){let l=0;for(;l<256;){const u=40+Math.floor(s()*60),d=170+Math.floor(s()*50);r.fillStyle=`rgb(${d}, ${d+2}, ${d+6})`,r.fillRect(l+1,o*64+1,u-2,62),r.fillStyle="rgba(40, 44, 52, 0.55)";for(let g=6;g<u-4;g+=10)r.fillRect(l+g,o*64+4,2,2),r.fillRect(l+g,o*64+58,2,2);l+=u}}for(let o=0;o<900;o+=1)r.fillStyle=`rgba(${s()<.5?"30, 32, 36":"255, 255, 255"}, ${(s()*.06).toFixed(3)})`,r.fillRect(s()*256,s()*256,1+s()*6,1+s()*2);return wn(i,!0,!0)}function Ex(t){const i=t.canvas2d(256,128),r=i.getContext("2d");if(!r)return wn(i);r.fillStyle="#c9ccd2",r.fillRect(0,0,256,128);for(let s=0;s<4;s+=1)for(let a=0;a<8;a+=1){const o=r.createLinearGradient(a*32,s*32,a*32+32,s*32+32);o.addColorStop(0,"#16305e"),o.addColorStop(1,"#0b1a3a"),r.fillStyle=o,r.fillRect(a*32+2,s*32+2,28,28),r.fillStyle="rgba(140, 180, 255, 0.18)",r.fillRect(a*32+2,s*32+15,28,1),r.fillRect(a*32+15,s*32+2,1,28)}return wn(i,!0,!0)}function Y0(t,e){const i=t.canvas2d(128,128),r=i.getContext("2d");if(!r)return wn(i);const s=Go(e);r.fillStyle="#8d8a86",r.fillRect(0,0,128,128);for(let a=0;a<70;a+=1){const o=s()<.5;r.fillStyle=o?`rgba(30, 22, 18, ${(.15+s()*.35).toFixed(2)})`:`rgba(${150+s()*60}, ${90+s()*40}, 50, ${(.1+s()*.25).toFixed(2)})`,r.beginPath(),r.ellipse(s()*128,s()*128,3+s()*18,2+s()*10,s()*Math.PI,0,Math.PI*2),r.fill()}r.strokeStyle="rgba(20, 20, 24, 0.5)",r.lineWidth=1.5;for(let a=0;a<6;a+=1)r.beginPath(),r.moveTo(0,s()*128),r.lineTo(128,s()*128),r.stroke();return wn(i,!0,!0)}function wx(t){const n=t.canvas2d(128,128),i=n.getContext("2d");if(!i)return wn(n);i.fillStyle="#16161a",i.fillRect(0,0,128,128),i.fillStyle="#f2b51c";for(let r=-128;r<128*2;r+=32)i.beginPath(),i.moveTo(r,0),i.lineTo(r+16,0),i.lineTo(r+16+128,128),i.lineTo(r+128,128),i.closePath(),i.fill();return wn(n,!0,!0)}function Lp(t){const n=t.canvas2d(128,128),i=n.getContext("2d");if(!i)return wn(n);const r=i.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.25,"rgba(255, 255, 255, 0.55)"),r.addColorStop(.6,"rgba(255, 255, 255, 0.12)"),r.addColorStop(1,"rgba(255, 255, 255, 0)"),i.fillStyle=r,i.fillRect(0,0,128,128),wn(n)}const Qs=7.5,rn=new z(48,6,18),TR=5.2,Qa=26,dh=120,hh=135,AR=`
varying vec3 vNormal;
varying vec3 vView;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`,RR=`
uniform vec3 uColor;
uniform float uPower;
uniform float uStrength;
varying vec3 vNormal;
varying vec3 vView;
void main() {
  float f = pow(1.0 - abs(dot(vNormal, vView)), uPower);
  gl_FragColor = vec4(uColor * f * uStrength, f * uStrength);
}`;function Ul(t,e,n,i){const r={value:n};return{material:new An({vertexShader:AR,fragmentShader:RR,uniforms:{uColor:{value:new Xe(t)},uPower:{value:e},uStrength:r},transparent:!0,blending:En,depthWrite:!1,side:i}),strength:r}}function bR(t,e){const n=Go(7),i=Lp(t);e.background=new Xe(131850);const r=new Vu(16773852,3.2);r.position.set(-60,70,40),r.castShadow=t.quality!=="low";const s=t.quality==="high"?2048:1024;r.shadow.mapSize.set(s,s);const a=r.shadow.camera;a.left=-45,a.right=45,a.top=45,a.bottom=-45,a.near=1,a.far=260,r.shadow.bias=-4e-4,r.shadow.normalBias=.05,e.add(r),e.add(r.target),e.add(new lx(2765912,4159672,1.6)),e.add(new m1(5265512,.6));const o=new Vu(10274047,.9);o.position.set(40,-30,-60),e.add(o);const l=t.quality==="low"?1500:3500,u=new Float32Array(l*3),d=new Float32Array(l*3);for(let K=0;K<l;K+=1){const ne=n()*2-1,Y=n()*Math.PI*2,ie=Math.sqrt(1-ne*ne);u[K*3]=Math.cos(Y)*ie*2400,u[K*3+1]=ne*2400,u[K*3+2]=Math.sin(Y)*ie*2400;const me=n(),D=.4+n()*.6;d[K*3]=D*(.8+me*.2),d[K*3+1]=D*.85,d[K*3+2]=D*(1-me*.25)}const g=new Jt;g.setAttribute("position",new Yn(u,3)),g.setAttribute("color",new Yn(d,3));const f=new uh(g,new oh({size:1.6,sizeAttenuation:!1,vertexColors:!0,depthWrite:!1}));e.add(f);const v=new wi(new Oi({map:i,color:16773328,blending:En,depthWrite:!1,transparent:!0}));v.position.copy(r.position).normalize().multiplyScalar(2e3),v.scale.setScalar(420),e.add(v);const _=wR(t),M=new Hn;M.position.set(0,-1385,-200);const p=1300,c=t.quality==="low"?64:128,h=new ct(new li(p,c,c/2),new Kt({map:_.surface,roughness:.85,metalness:0,emissiveMap:_.night,emissive:new Xe(16760960),emissiveIntensity:.6}));M.add(h);const x=new ct(new li(p*1.006,c,c/2),new Kt({map:_.clouds,transparent:!0,depthWrite:!1,roughness:1}));M.add(x);const S=Ul(5217791,2.6,1.4,Rn),w=new ct(new li(p*1.05,c,c/2),S.material);M.add(w);const T=Ul(7320831,3.5,.9,or);M.add(new ct(new li(p*1.008,c,c/2),T.material)),M.rotation.z=.25,e.add(M);const m=Mx(t,3);m.repeat.set(2,1);const y=new Kt({map:m,color:15132910,metalness:.55,roughness:.45}),C=new Kt({map:m,color:7172992,metalness:.7,roughness:.5}),b=new Kt({map:Ex(t),metalness:.4,roughness:.3,emissive:new Xe(661552),emissiveIntensity:.4}),R=new Kt({color:14198336,metalness:.9,roughness:.35}),L=new Hn,F=K=>(K.castShadow=!0,K.receiveShadow=!0,K),I=F(new ct(new Tn(2.2,2.2,12,24,1),y));I.rotation.x=Math.PI/2,L.add(I);for(const K of[-6.6,6.6]){const ne=F(new ct(new li(2.2,20,12,0,Math.PI*2,0,Math.PI/2),C));ne.rotation.x=K>0?Math.PI/2:-Math.PI/2,ne.position.z=K>0?6:-6,L.add(ne)}const W=new Hn,$=F(new ct(new ma(7,.9,14,64),y));W.add($);for(let K=0;K<6;K+=1){const ne=F(new ct(new Tn(.3,.3,6,8),C)),Y=K/6*Math.PI*2;ne.position.set(Math.cos(Y)*3.8,Math.sin(Y)*3.8,0),ne.rotation.z=Y-Math.PI/2,W.add(ne)}const N=new Io({color:16767392});for(let K=0;K<24;K+=1){const ne=K/24*Math.PI*2,Y=new ct(new Zt(.5,.25,.1),N);Y.position.set(Math.cos(ne)*7,Math.sin(ne)*7,.92),Y.rotation.z=ne+Math.PI/2,W.add(Y)}L.add(W);const k=F(new ct(new Zt(34,.5,.5),C));k.position.z=-3,L.add(k);const V=[];for(const K of[-1,1])for(const ne of[9,14]){const Y=F(new ct(new Zt(4.2,.08,9),b));Y.position.set(K*ne,0,-3),V.push(Y),L.add(Y)}const G=F(new ct(new Tn(.12,.12,8,6),R));G.position.set(0,5.5,-5),L.add(G);const B=F(new ct(new li(1.4,16,8,0,Math.PI*2,0,Math.PI/3),y));B.position.set(0,9.4,-5),B.rotation.x=Math.PI,L.add(B);const ce=new Oi({map:i,color:6750106,blending:En,depthWrite:!1,transparent:!0}),ye=[];for(const K of[[17,0,-3],[-17,0,-3],[0,0,7.4],[0,10,-5]]){const ne=new wi(ce);ne.position.set(K[0],K[1],K[2]),ne.scale.setScalar(1.6),ye.push(ne),L.add(ne)}const J=Ul(8377599,2.2,0,or),de=new ct(new li(Qs+1.5,40,24),J.material);L.add(de);const ge=new Gu(16726560,0,30,1.6);ge.position.set(0,3,4),L.add(ge),e.add(L);const fe=new Hn;fe.position.copy(rn);const he={value:0},xe=new An({uniforms:{uTime:he},vertexShader:`varying vec3 vPos; varying vec3 vNormal; varying vec3 vView;
      void main(){ vPos = position; vec4 mv = modelViewMatrix * vec4(position,1.0); vNormal = normalize(normalMatrix*normal); vView = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`,fragmentShader:`uniform float uTime; varying vec3 vPos; varying vec3 vNormal; varying vec3 vView;
      float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,37.719)))*43758.5453); }
      float n(vec3 p){ vec3 i=floor(p); vec3 f=fract(p); f=f*f*(3.0-2.0*f);
        return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
                   mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
      void main(){ vec3 p = vPos*0.9 + vec3(0.0, uTime*0.6, uTime*0.3);
        float v = n(p)*0.55 + n(p*2.1)*0.3 + n(p*4.3)*0.15;
        float edge = pow(1.0-abs(dot(vNormal,vView)), 2.0);
        vec3 c = mix(vec3(1.6,0.35,0.05), vec3(3.2,2.0,0.7), v) + edge*vec3(2.0,0.6,0.1);
        gl_FragColor = vec4(c,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),rt=new ct(new Bo(3.2,4),xe);fe.add(rt);const pe=new Hn,Qe=wx(t);Qe.repeat.set(8,1);const Fe=new Kt({map:Qe,metalness:.5,roughness:.5}),ze=[];for(let K=0;K<3;K+=1){const ne=F(new ct(new ma(5.2+K*.4,.28,8,48),K===0?Fe:C));ne.rotation.set(K*1.1,K*.7,0),ze.push(ne),pe.add(ne)}fe.add(pe);for(let K=0;K<4;K+=1){const ne=F(new ct(new Zt(.15,6,2.5),C)),Y=K/4*Math.PI*2+Math.PI/4;ne.position.set(Math.cos(Y)*7.4,0,Math.sin(Y)*7.4),ne.rotation.y=-Y,fe.add(ne)}const dt=new Gu(16742954,160,90,1.5);fe.add(dt);const mt=new wi(new Oi({map:i,color:16747066,blending:En,depthWrite:!1,transparent:!0,opacity:.8}));mt.scale.setScalar(22),fe.add(mt);const qe=Ul(16738848,3,.25,Rn);fe.add(new ct(new li(Qa,40,24),qe.material)),e.add(fe);const je=new Oi({map:i,color:8257434,blending:En,depthWrite:!1,transparent:!0}),Lt=[];for(let K=0;K<16;K+=1)for(const ne of[-1,1]){const Y=new wi(je);Y.position.set(ne*6,-2,-20-K*22),Y.scale.setScalar(1.8),Lt.push(Y),e.add(Y)}const st=new Hn,At=F(new ct(new Tn(2.4,3,14,16),y));At.rotation.x=Math.PI/2,st.add(At);const Mt=F(new ct(new fc(2.4,4,16),C));Mt.rotation.x=Math.PI/2,Mt.position.z=9,st.add(Mt);for(const K of[-1,1]){const ne=F(new ct(new Zt(3,2.2,8),C));ne.position.set(K*3.8,0,-1),st.add(ne)}const Rt=new wi(new Oi({map:i,color:9095423,blending:En,depthWrite:!1,transparent:!0}));Rt.position.z=-8,Rt.scale.setScalar(7),st.add(Rt),e.add(st);let H=0;const et=t.quality==="low"?500:1400,We=new Float32Array(et*3),Ke=new Float32Array(et);for(let K=0;K<et;K+=1)We[K*3]=(n()-.5)*420,We[K*3+1]=(n()-.5)*140,We[K*3+2]=dh+30+n()*300,Ke[K]=n();const Me=new Jt,Je=new Yn(We,3).setUsage(au);Me.setAttribute("position",Je);const Te=new oh({size:1.3,color:13153434,transparent:!0,opacity:.35,depthWrite:!1,map:i,blending:En}),Be=new uh(Me,Te);Be.frustumCulled=!1,e.add(Be);let P=0,E=0,X=0,ae=0;return{station:L,sun:r,setSupply(K){H=K},stationHit(K){E=1,X=K},furnaceFlare(){ae=1},setStorm(K){P=K},reset(){E=0,X=0,ae=0,H=0,P=0},update(K,ne,Y){r.target.position.copy(Y),r.position.copy(Y).add(new z(-60,70,40)),M.rotation.y+=K*.004,x.rotation.y+=K*.0015,W.rotation.z+=K*.12;for(const D of V)D.rotation.x=Math.sin(ne*.1)*.15;const ie=Math.sin(ne*3)>.6?1:.3;ce.color.setHex(X===0?6750106:X===1?16760896:16728112);for(const D of ye)D.scale.setScalar(1.2+ie*(X>1?1.6:.8));E=Math.max(0,E-K*1.2),J.strength.value=E*(t.reducedMotion?.8:2.4)+.06,ge.intensity=X*(8+Math.sin(ne*9)*4)+E*80,he.value=ne,ze[0].rotation.y+=K*.6,ze[1].rotation.x+=K*.45,ze[2].rotation.z+=K*.3,ae=Math.max(0,ae-K*1.5),dt.intensity=140+Math.sin(ne*7)*15+ae*500,mt.scale.setScalar(20+ae*14+Math.sin(ne*2)*1.2),rt.scale.setScalar(1+ae*.18),qe.strength.value=.18+Math.sin(ne*1.4)*.05+ae*.4;for(let D=0;D<Lt.length;D+=1){const re=Math.floor(D/2),te=((ne*6-(15-re))%16+16)%16<2;Lt[D].scale.setScalar(te?3.2:1.2)}const me=H*H*(3-2*H);st.position.set(0,4+Math.sin(ne*.4)*.4,-380+me*345),Rt.scale.setScalar(6+Math.sin(ne*20)*.6+H*4);for(let D=0;D<et;D+=1)We[D*3+2]-=K*(4+Ke[D]*6)*(.6+P),We[D*3+2]<dh&&(We[D*3+2]+=300);Je.needsUpdate=!0,Te.opacity=.25+P*.5,v.material.opacity=.9}}}const ph=17,CR={scrap:1,panel:1.6,hulk:4.2,tank:1.3,mine:1.2},$0={scrap:1.1,panel:1.9,hulk:2.8,tank:1.4,mine:1.6};function K0(t,e,n){const i=new Bo(e,n),r=i.attributes.position,s=new Map;for(let a=0;a<r.count;a+=1){const o=`${r.getX(a).toFixed(3)},${r.getY(a).toFixed(3)},${r.getZ(a).toFixed(3)}`;let l=s.get(o);l===void 0&&(l=.65+t()*.55,s.set(o,l)),r.setXYZ(a,r.getX(a)*l,r.getY(a)*l*.8,r.getZ(a)*l)}return i.computeVertexNormals(),i}function PR(t,e,n){const i=Go(42),r=Lp(t),s=new Kt({map:Y0(t,5),metalness:.6,roughness:.6,flatShading:!0}),a=new Kt({map:Y0(t,8),color:11577500,metalness:.7,roughness:.5,flatShading:!0}),o=new Kt({map:Ex(t),metalness:.4,roughness:.35,side:Fi}),l=new Kt({color:15262938,metalness:.3,roughness:.5}),u=new Kt({color:16734751,emissive:new Xe(16726544),emissiveIntensity:.6,metalness:.3,roughness:.5}),d=new Kt({color:2764602,metalness:.85,roughness:.35,flatShading:!0}),g=new Kt({color:16732120,emissive:new Xe(16726736),emissiveIntensity:1.6,metalness:.2,roughness:.4});let f=0;const v=new Map,_=m=>{const y=new Hn,C=(b,R,L,F,I,W=0,$=0,N=0)=>{const k=new ct(b,R);k.position.set(L,F,I),k.rotation.set(W,$,N),k.castShadow=!0,k.receiveShadow=!0,y.add(k)};if(m==="scrap")C(K0(i,.9,1),i()<.5?s:a,0,0,0),C(new Zt(.2,.2,1.6+i()),a,.4,.3,0,.4,i(),.2);else if(m==="panel")C(new Zt(3.2,.08,1.6),o,0,0,0,0,0,.15),C(new Zt(1.8,.08,1.6),o,-2.2,.35,.1,0,.2,-.5),C(new Zt(4.4,.18,.18),a,-.5,-.1,-.85);else if(m==="hulk")C(new Tn(1.5,1.6,4.6,14,1,!0),s,0,0,0,0,0,Math.PI/2),C(new Tn(1,1.5,1.4,14,1,!0),a,2.9,0,0,0,0,Math.PI/2),C(K0(i,1.4,1),a,-2.3,.2,0),C(new ma(1.6,.18,6,18),a,-.8,0,0,0,Math.PI/2,0),C(new Zt(1.2,.1,2.4),o,.6,1.6,0,.3,0,.2);else if(m==="mine"){C(new Bo(1.05,1),d,0,0,0),C(new ma(1.12,.12,6,24),g,0,0,0,Math.PI/2,0,0),C(new li(.42,12,8),g,0,0,0);const b=new fc(.16,.75,6).translate(0,1.3,0),R=[[0,0,0],[Math.PI,0,0],[Math.PI/2,0,0],[-Math.PI/2,0,0],[0,0,Math.PI/2],[0,0,-Math.PI/2],[.8,.8,0],[-.8,2.2,.6]];for(const[L,F,I]of R)C(b,a,0,0,0,L,F,I)}else C(new Tp(.9,1.4,6,14),l,0,0,0,0,0,Math.PI/2),C(new Tn(.92,.92,.4,14),u,0,0,0,0,0,Math.PI/2),C(new Tn(.2,.3,.5,8),a,1.6,0,0,0,0,Math.PI/2);return y},M=["scrap","panel","hulk","tank","mine"];for(const m of M)v.set(m,[_(m),_(m),_(m)]);const p=[],c=new z,h=new z,x=new Wr,S=m=>{m.alive=!1,e.remove(m.mesh)},w=(m,y,C)=>{if(m.alive){S(m);for(const b of p){if(!b.alive)continue;c.copy(b.pos).sub(m.pos);const R=c.length();R>ph||(R>.001?c.multiplyScalar(1/R):c.set(0,1,0),b.vel.addScaledVector(c,(18*(1-R/ph)+4)/b.mass),b.handled=!0,b.kind==="mine"&&b.fuse<0&&(b.fuse=.22+Math.random()*.1))}n.burst(m.pos.x,m.pos.y,m.pos.z,140,20,.9,1.3,2.4,.6,2.2),n.burst(m.pos.x,m.pos.y,m.pos.z,50,7,1.6,2.6,1.6,1.2,2.4),C.mineBlast(m,y)}};return{pieces:p,get alive(){return p.length},spawn(m,y,C){const b=v.get(m);if(!b)return;const R=b[Math.floor(i()*b.length)].clone(),L=new Oi({map:r,color:16742954,blending:En,depthWrite:!1,transparent:!0,opacity:0}),F=new wi(L);F.scale.setScalar($0[m]*(m==="mine"?4.5:3.2)),m==="mine"&&L.color.setHex(16728272),R.add(F),R.position.copy(y),R.rotation.set(i()*6,i()*6,i()*6),e.add(R),p.push({kind:m,mesh:R,heat:F,heatMaterial:L,pos:y.clone(),vel:C.clone(),axis:new z(i()-.5,i()-.5,i()-.5).normalize(),spin:m==="panel"?1.4+i():m==="hulk"?.25+i()*.2:.5+i()*1.2,mass:CR[m],radius:$0[m],alive:!0,held:!1,handled:!1,slung:-1,slungFrom:0,ventIn:2+i()*3,warned:!1,whip:!1,fuse:-1})},target(m,y,C){let b=null,R=1/0;for(const L of p){c.copy(L.pos).sub(m);const F=c.dot(y);if(F<2||F>C+L.radius)continue;const I=Math.sqrt(Math.max(0,c.lengthSq()-F*F)),W=L.radius+1.2+F*.2;if(I>W)continue;const $=I/W+F/C*.5;$<R&&(R=$,b=L)}return b},update(m,y,C){f+=m,g.emissiveIntensity=1.4+Math.sin(f*7)*.9;for(const R of p){if(!R.alive)continue;if(R.kind==="mine"){if(R.fuse>=0&&(R.fuse-=m,R.fuse<=0)){w(R,"chain",C);continue}c.copy(y.pos).sub(R.pos);const I=c.length();I<36&&I>.001&&(R.vel.addScaledVector(c,2.6*m/I),R.vel.length()>7.5&&R.vel.setLength(7.5))}if(R.kind==="tank"&&(R.ventIn-=m,R.ventIn<=0)){R.ventIn=2.2+Math.random()*2.5,h.set(Math.random()-.5,(Math.random()-.5)*.5,Math.random()-.5).normalize(),R.vel.addScaledVector(h,R.held?3:2.4);for(let I=0;I<26;I+=1)n.emit({x:R.pos.x,y:R.pos.y,z:R.pos.z,vx:-h.x*(6+Math.random()*6)+(Math.random()-.5)*2,vy:-h.y*(6+Math.random()*6)+(Math.random()-.5)*2,vz:-h.z*(6+Math.random()*6)+(Math.random()-.5)*2,life:.6+Math.random()*.5,size:.9,r:.9,g:.95,b:1,drag:1.5});C.vented(R)}h.copy(rn).sub(R.pos);const L=h.length();if(L<Qa){const I=9*(1-L/Qa)+1.5;R.vel.addScaledVector(h.multiplyScalar(1/Math.max(L,.001)),I*m),R.heatMaterial.opacity=Math.min(1,(1-L/Qa)*1.5),Math.random()<m*20*(1-L/Qa)&&n.emit({x:R.pos.x,y:R.pos.y,z:R.pos.z,vx:(Math.random()-.5)*2,vy:(Math.random()-.5)*2,vz:(Math.random()-.5)*2,life:.8,size:.6,r:2.2,g:.8,b:.2,drag:.5})}else R.heatMaterial.opacity=0;if(R.kind==="mine"&&(R.heatMaterial.opacity=.4+.3*Math.sin(f*7)),L<TR+R.radius*.3){if(R.kind==="mine"){w(R,"furnace",C);continue}C.burned(R),S(R);continue}R.pos.addScaledVector(R.vel,m),R.slung>=0&&(R.slung+=m),x.setFromAxisAngle(R.axis,R.spin*m),R.mesh.quaternion.premultiply(x),R.mesh.position.copy(R.pos);const F=R.pos.length();if(F<Qs+R.radius*.6){C.stationHit(R),S(R);continue}if(!R.held){c.copy(R.pos).sub(y.pos);const I=c.length(),W=R.radius+y.radius;if(I<W&&I>.001&&R.kind==="mine"){w(R,"tug",C);continue}if(I<W&&I>.001){c.multiplyScalar(1/I);const $=h.copy(y.vel).sub(R.vel).dot(c);if($>0){const N=R.mass+y.mass,k=1.6*$/N;R.vel.addScaledVector(c,k*y.mass),y.vel.addScaledVector(c,-k*R.mass),R.handled=!0,C.bump(R,$)}R.pos.addScaledVector(c,W-I)}}(F>hh+50||R.pos.z<-90)&&(R.handled&&C.flungClear(R),S(R))}for(let R=0;R<p.length;R+=1){const L=p[R];if(L.alive)for(let F=R+1;F<p.length&&L.alive;F+=1){const I=p[F];if(!I.alive)continue;c.copy(I.pos).sub(L.pos);const W=c.length(),$=L.radius+I.radius;if(W>=$||W<.001)continue;c.multiplyScalar(1/W);const N=h.copy(L.vel).sub(I.vel).dot(c);if(L.kind==="mine"!=(I.kind==="mine")){const k=L.kind==="mine"?L:I;if((L.kind==="mine"?I:L).slung>=0||N>4){w(k,"debris",C);continue}}if(N>0){const k=1.5*N/(L.mass+I.mass);L.vel.addScaledVector(c,-k*I.mass),I.vel.addScaledVector(c,k*L.mass)}L.pos.addScaledVector(c,-($-W)*.5),I.pos.addScaledVector(c,($-W)*.5)}}let b=0;for(let R=0;R<p.length;R+=1)p[R].alive&&(p[b++]=p[R]);p.length=b},drift(m){for(const y of p)x.setFromAxisAngle(y.axis,y.spin*m),y.mesh.quaternion.premultiply(x)},destroy(m){S(m)},clear(){for(const m of p)e.remove(m.mesh);p.length=0}}}function yf(t,e,n){return t?{l:t.left,t:t.top,r:t.right,b:t.bottom}:{l:e,t:n,r:e,b:n}}let Z0=null,Fl=null;function Tx(t){if(Fl&&t===Z0)return Fl;const{width:e,height:n,inset:i,free:r}=t,s=e-i.right,a=yf(t.objective,i.left,i.top),o=yf(t.pause,s,i.top),l=yf(t.actions,s,n-i.bottom);let u=s;for(const g of[t.pause,t.counters])g&&g.top+g.bottom<n&&g.left>a.r&&(u=Math.min(u,g.left));const d=t.shape==="upright";return Z0=t,Fl={shape:d?"upright":t.shape==="short"?"side":"wide",touch:t.touch,objective:a,pause:o,buttons:l,clear:{l:r.left+(d?12:20),t:r.top+8,r:r.right-(r.right<s?8:12),b:r.bottom-8},slot:{l:a.r+8,t:i.top+8,r:u-8,b:Math.max(i.top+8,r.top)},tight:!d&&t.shape==="short"&&r.bottom-r.top<150},Fl}function LR(t,e){const n=e.free,i=Tx(e);t.beginPath(),t.rect(n.left,n.top,n.right-n.left,n.bottom-n.top),i.slot.r>i.slot.l&&t.rect(i.slot.l,e.inset.top,i.slot.r-i.slot.l,n.top-e.inset.top),t.clip()}const IR={furnace:"rgba(255, 150, 70, 0.95)",station:"rgba(130, 230, 170, 0.9)",threat:"rgba(255, 80, 60, 0.95)",target:"rgba(120, 225, 255, 0.95)",held:"rgba(255, 220, 120, 0.95)",debris:"rgba(225, 232, 245, 0.45)",mine:"rgba(255, 90, 220, 0.95)",zap:"rgba(255, 90, 220, 0.95)"},DR="600 13px system-ui, -apple-system, Segoe UI, sans-serif",Os=new z;function NR(t){const e=t.getContext("2d");e&&e.clearRect(0,0,t.width,t.height)}function UR(t,e,n){const i=t.getContext("2d");if(!i)return;const r=t.width,s=t.height;i.clearRect(0,0,r,s);const a=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.4,r/2,s/2,Math.hypot(r,s)*.58);a.addColorStop(0,"rgba(0, 0, 0, 0)"),a.addColorStop(1,"rgba(0, 0, 0, 0.45)"),i.fillStyle=a,i.fillRect(0,0,r,s);const o=n.hull<.5?n.reducedMotion?.12:.1+.08*Math.sin(n.time*4):0,l=Math.min(.7,o+(n.reducedMotion?0:n.hit*.55));if(l>.01){const _=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.3,r/2,s/2,Math.hypot(r,s)*.56);_.addColorStop(0,"rgba(200, 30, 20, 0)"),_.addColorStop(1,`rgba(200, 30, 20, ${l.toFixed(3)})`),i.fillStyle=_,i.fillRect(0,0,r,s)}if(!n.reducedMotion&&n.flash>.01&&(i.fillStyle=`rgba(255, 200, 150, ${(n.flash*.22).toFixed(3)})`,i.fillRect(0,0,r,s)),n.surge>.01){const _=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.35,r/2,s/2,Math.hypot(r,s)*.6);_.addColorStop(0,"rgba(150, 40, 200, 0)"),_.addColorStop(1,`rgba(150, 40, 200, ${(n.surge*(n.reducedMotion?.2:.16+.06*Math.sin(n.time*2))).toFixed(3)})`),i.fillStyle=_,i.fillRect(0,0,r,s)}const d=Tx(e).clear;i.save(),LR(i,e),i.font=DR,i.textBaseline="middle",i.lineWidth=2;const g=r/2,f=s/2;if(n.tension>=0){i.strokeStyle="rgba(255, 255, 255, 0.18)",i.beginPath(),i.arc(g,f,34,Math.PI*.75,Math.PI*2.25),i.stroke();const M=Math.min(1.25,n.tension),p=M<.7?"rgba(120, 225, 255, 0.95)":M<1?"rgba(255, 210, 90, 0.95)":"rgba(255, 80, 60, 0.95)";i.strokeStyle=p,i.lineWidth=4,i.beginPath(),i.arc(g,f,34,Math.PI*.75,Math.PI*.75+Math.PI*1.5*Math.min(1,M)),i.stroke(),n.strain>.02&&(i.strokeStyle="rgba(255, 80, 60, 0.9)",i.lineWidth=3,i.beginPath(),i.arc(g,f,41,Math.PI*.75,Math.PI*.75+Math.PI*1.5*Math.min(1,n.strain)),i.stroke()),i.lineWidth=2}if(n.charge>=1){const _=f+52,M=n.reducedMotion?1:.7+.3*Math.sin(n.time*6);i.globalAlpha=M,i.fillStyle="rgba(255, 150, 70, 0.95)",i.beginPath(),i.moveTo(g,_-6),i.lineTo(g+6,_),i.lineTo(g,_+6),i.lineTo(g-6,_),i.closePath(),i.fill(),i.globalAlpha=1}const v=22;for(const _ of n.markers){Os.copy(_.pos).project(n.camera);const M=Os.z>1;let p=(Os.x*.5+.5)*r,c=(-Os.y*.5+.5)*s;M&&(p=r-p,c=s-c);const h=!M&&p>d.l+v&&p<d.r-v&&c>d.t+v&&c<d.b-v,x=IR[_.kind],w=(_.kind==="threat"||_.kind==="mine"||_.kind==="zap")&&!n.reducedMotion?.75+.25*Math.sin(n.time*10):1;if(i.strokeStyle=x,i.fillStyle=x,i.globalAlpha=w,h){Os.copy(_.pos);const T=Os.distanceTo(n.camera.position),m=Math.max(_.kind==="debris"?7:12,Math.min(90,_.size/Math.max(T,1)*(s/(2*Math.tan(n.camera.fov*Math.PI/360)))));if(_.kind==="furnace"||_.kind==="station")i.beginPath(),i.moveTo(p,c-9),i.lineTo(p+7,c),i.lineTo(p,c+9),i.lineTo(p-7,c),i.closePath(),i.stroke();else if(_.kind==="mine"||_.kind==="zap")i.beginPath(),i.arc(p,c,m,0,Math.PI*2),i.stroke(),i.beginPath(),i.moveTo(p-m*.6,c-m*.6),i.lineTo(p+m*.6,c+m*.6),i.moveTo(p+m*.6,c-m*.6),i.lineTo(p-m*.6,c+m*.6),i.stroke();else{const y=m*.35,C=[[-1,-1],[1,-1],[1,1],[-1,1]];for(const[b,R]of C)i.beginPath(),i.moveTo(p+b*m,c+R*m-R*y),i.lineTo(p+b*m,c+R*m),i.lineTo(p+b*m-b*y,c+R*m),i.stroke()}if(_.label){i.textAlign="center";const y=_.kind==="furnace"||_.kind==="station"?c+22:c+m+14;i.fillStyle="rgba(4, 8, 16, 0.55)";const C=i.measureText(_.label).width+10;i.fillRect(p-C/2,y-9,C,18),i.fillStyle=x,i.fillText(_.label,p,y)}}else if(_.kind!=="target"&&_.kind!=="held"&&_.kind!=="debris"&&_.kind!=="zap"){const T=p-g,m=c-f,y=Math.hypot(T,m)||1,C=T/y,b=m/y,R=C>0?(d.r-v-g)/C:C<0?(d.l+v-g)/C:1/0,L=b>0?(d.b-v-f)/b:b<0?(d.t+v-f)/b:1/0,F=Math.max(0,Math.min(R,L)),I=g+C*F,W=f+b*F;if(i.save(),i.translate(I,W),i.rotate(Math.atan2(b,C)),i.beginPath(),i.moveTo(10,0),i.lineTo(-6,-8),i.lineTo(-2,0),i.lineTo(-6,8),i.closePath(),i.fill(),i.restore(),_.kind!=="threat"&&_.kind!=="mine"&&_.label){i.textAlign=C>.3?"right":C<-.3?"left":"center";const $=I-C*18,N=W-b*18+(Math.abs(b)<.5,0);i.fillText(_.label,$,N)}}i.globalAlpha=1}i.restore()}const FR=`
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vColor = aColor;
  gl_PointSize = min(aSize * uScale / max(0.1, -mv.z), uScale * 0.022);
  gl_Position = projectionMatrix * mv;
}`,OR=`
varying vec4 vColor;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Ga=13;function kR(t){let e=0;const n=new Float32Array(t*Ga),i=new Float32Array(t*3),r=new Float32Array(t*4),s=new Float32Array(t),a=new Jt,o=new Yn(i,3).setUsage(au),l=new Yn(r,4).setUsage(au),u=new Yn(s,1).setUsage(au);a.setAttribute("position",o),a.setAttribute("aColor",l),a.setAttribute("aSize",u);const d={value:600},g=new An({vertexShader:FR,fragmentShader:OR,uniforms:{uScale:d},blending:En,depthWrite:!1,transparent:!0}),f=new uh(a,g);f.frustumCulled=!1,f.renderOrder=5,a.setDrawRange(0,0);const v=_=>{if(e>=t)return;const M=e*Ga;n[M]=_.x,n[M+1]=_.y,n[M+2]=_.z,n[M+3]=_.vx,n[M+4]=_.vy,n[M+5]=_.vz,n[M+6]=_.life,n[M+7]=_.life,n[M+8]=_.size,n[M+9]=_.r,n[M+10]=_.g,n[M+11]=_.b,n[M+12]=_.drag??0,e+=1};return{points:f,emit:v,burst(_,M,p,c,h,x,S,w,T,m){for(let y=0;y<c;y+=1){const C=Math.random()*Math.PI*2,b=Math.random()*2-1,R=Math.sqrt(1-b*b),L=h*(.3+Math.random()*.7);v({x:_,y:M,z:p,vx:Math.cos(C)*R*L,vy:b*L,vz:Math.sin(C)*R*L,life:x*(.5+Math.random()*.5),size:S*(.6+Math.random()*.8),r:w,g:T,b:m,drag:1.2})}},clear(){e=0,a.setDrawRange(0,0)},update(_,M,p){let c=0;for(;c<e;){const h=c*Ga;if(n[h+6]-=_,n[h+6]<=0){e-=1;const T=e*Ga;if(T!==h)for(let m=0;m<Ga;m+=1)n[h+m]=n[T+m];continue}const x=Math.max(0,1-n[h+12]*_);n[h+3]*=x,n[h+4]*=x,n[h+5]*=x,n[h]+=n[h+3]*_,n[h+1]+=n[h+4]*_,n[h+2]+=n[h+5]*_;const S=n[h+6]/n[h+7],w=Math.min(1,S*2.5)*Math.min(1,(1-S)*10);i[c*3]=n[h],i[c*3+1]=n[h+1],i[c*3+2]=n[h+2],r[c*4]=n[h+9],r[c*4+1]=n[h+10],r[c*4+2]=n[h+11],r[c*4+3]=w,s[c]=n[h+8]*(.5+.5*S),c+=1}a.setDrawRange(0,e),o.needsUpdate=!0,l.needsUpdate=!0,u.needsUpdate=!0,d.value=M/(2*Math.tan(p*Math.PI/360))}}}const Q0=55,zR=55,J0=26,BR=.75;function HR(t){let e={pace:1,mineGap:38,cap:18},n=!1,i=0,r=0,s=Q0,a=0,o=0,l=0,u=!1;const d=new z,g=new z,f=()=>{const M=Math.random();return i>85&&M<.16?"tank":i>45&&M<.34?"hulk":i>15&&M<.6?"panel":"scrap"},v=(M,p,c=0)=>{d.set(c+(Math.random()-.5)*p*2,(Math.random()-.5)*40,dh+Math.random()*20),g.set((Math.random()-.5)*6,(Math.random()-.5)*4,(Math.random()-.5)*6).sub(d).normalize();const h=M==="hulk"?2:M==="panel"?3:M==="tank"?2.8:M==="mine"?2.4:3.6;g.multiplyScalar(h*(.9+Math.random()*.2)*e.pace*(1+o*.3)),t.spawn(M,d,g)},_=(M,p)=>{const c=(Math.random()-.5)*60;for(let h=0;h<M;h+=1)v(h===0&&l>1?"hulk":f(),14,c);for(let h=0;h<p;h+=1)v("mine",18,c)};return{get level(){return o},get stage(){return 1+l},get surging(){return u},get armed(){return n},get time(){return i},reset(M){e=M,n=!1,i=0,r=0,s=Q0,a=M.mineAt,o=0,l=0,u=!1},arm(){n=!0},update(M,p){if(!n)return null;i+=M,o=u?1:Math.min(.85,Math.max(i/280,p*.9));let c=null;return r-=M,r<=0&&(r=(u?2.2:Math.max(2.8,6.5-i*.016))/e.pace,t.alive<(u?e.cap+6:e.cap)&&v(f(),70)),a-=M,a<=0&&(a=Math.max(12,e.mineGap-i*.06)*(u?.6:1),v("mine",60),c="mine"),!u&&p>=BR?(u=!0,l+=1,s=J0,_(5,2),"surge"):(s-=M,s<=0?(s=u?J0:zR,l+=1,_(Math.min(6,2+l),u?2:l>=3?1:0),"front"):c)}}}function GR(t){const e=new Hn,n=Lp(t),i=Mx(t,9),r=new Kt({map:i,color:15790837,metalness:.5,roughness:.4}),s=new Kt({map:wx(t),metalness:.4,roughness:.5}),a=new Kt({color:2764342,metalness:.8,roughness:.35}),o=new Kt({color:10479359,emissive:new Xe(2788552),emissiveIntensity:.9,metalness:.2,roughness:.1}),l=(C,b,R,L,F)=>{const I=new ct(C,b);return I.position.set(R,L,F),I.castShadow=!0,I.receiveShadow=!0,e.add(I),I};l(new Zt(1.8,1.2,2.6),r,0,0,0),l(new Zt(1.9,.25,2.7),s,0,-.7,0),l(new li(.62,16,10,0,Math.PI*2,0,Math.PI/2),o,0,.6,-.5).scale.set(1,.8,1.2);const d=l(new Tn(.45,.7,.9,16,1,!0),a,0,0,1.7);d.rotation.x=Math.PI/2;const g=[new z(-1.2,.5,.6),new z(1.2,.5,.6),new z(-1.2,-.5,.6),new z(1.2,-.5,.6)];for(const C of g)l(new Zt(.5,.4,1),a,C.x,C.y,C.z),l(new Tn(.06,.06,.9,6),r,C.x*.75,C.y,C.z);l(new Tn(.28,.35,.6,12),a,0,-.1,-1.55).rotation.x=Math.PI/2;const f=new Bt;f.position.set(0,-.1,-2.1),e.add(f);const v=[];for(let C=0;C<3;C+=1){const b=new ct(new Zt(.12,.12,.7),s),R=new Bt;R.position.set(0,-.1,-1.8),R.rotation.z=C/3*Math.PI*2;const L=new Bt;L.position.y=.25,b.position.z=-.3,L.add(b),R.add(L),e.add(R),v.push(L)}const _=new Oi({map:n,color:8374527,blending:En,depthWrite:!1,transparent:!0,opacity:.7}),M=new wi(_);M.position.set(0,0,2.4),e.add(M);const p=new wi(_);p.position.set(0,0,3.4),e.add(p);const c=[];for(const C of g){const b=new wi(_);b.position.set(C.x,C.y,C.z+.75),e.add(b),c.push(b)}const h=new Oi({map:n,color:16728128,blending:En,depthWrite:!1,transparent:!0}),x=new Oi({map:n,color:4259696,blending:En,depthWrite:!1,transparent:!0}),S=new wi(h);S.position.set(-1,.65,-1.2),e.add(S);const w=new wi(x);w.position.set(1,.65,-1.2),e.add(w);const T=new Gu(10475775,6,14,1.5);T.position.set(0,1.4,0),e.add(T);let m=1,y=0;return{group:e,claw:f,update(C,b,R,L,F,I){m+=((F?0:1)-m)*Math.min(1,C*10);for(const k of v)k.rotation.x=-.2-m*.55;const W=I?R*.15:R;y+=(W-y)*Math.min(1,C*12);const $=.85+Math.sin(b*47)*.1+Math.sin(b*31)*.05;_.color.setHex(L?16765562:8374527),M.scale.setScalar((.35+y*(L?1.5:.8))*$),p.scale.setScalar((.15+y*(L?1.1:.5))*$),p.position.z=2.8+y*(L?1.4:.6);for(const k of c)k.scale.setScalar((.1+y*.3)*$);const N=Math.sin(b*4)>.7?1.1:.35;S.scale.setScalar(N),w.scale.setScalar(N)}}}const j0=15,VR=26,WR=.9,eg=.07,tg=34,ng=2,Ol=40,XR=14,qR=4,ig=32,YR=22,rg=.04,_r=3,sg=16,ag=new z(0,4,30),og=.72,$R=1.55,lg=3,KR=80,ZR=45,ug={calm:{name:"Calm",pace:.8,quota:20,charge:.2,storm:{pace:.8,mineAt:110,mineGap:50,cap:14}},standard:{name:"Rough",pace:1,quota:24,charge:.15,storm:{pace:1,mineAt:75,mineGap:38,cap:18}},severe:{name:"Wild",pace:1.25,quota:30,charge:.13,storm:{pace:1.25,mineAt:45,mineGap:26,cap:22}}},QR=t=>t==="calm"?"calm":t==="severe"||t==="hard"?"severe":"standard",kl=new z(0,1,0);function JR(t){const e=new J_,n=new jn(62,16/9,.1,5e3);t.renderer.toneMappingExposure=1,t.renderer.shadowMap.enabled=t.quality!=="low";const i=bR(t,e),r=kR(t.quality==="low"?900:2400);e.add(r.points);const s=PR(t,e,r),a=HR(s),o=ER(t),l=GR(t);e.add(l.group);const u=new Io({color:9430015}),d=new ct(new Tn(.07,.07,1,6,1).translate(0,.5,0),u);d.visible=!1,e.add(d);const g=new Gu(16752736,0,70,1.6);e.add(g);let f=0;const v=(oe,Ee,Ie)=>{g.position.copy(oe),g.color.setHex(Ee),f=Math.max(f*.5,Ie)},_=new Tn(.45,.45,1,8,1,!0).translate(0,.5,0),M=[];for(let oe=0;oe<lg;oe+=1){const Ee=new Io({color:new Xe(3,1.5,.5),transparent:!0,opacity:0,blending:En,depthWrite:!1}),Ie=new ct(_,Ee);Ie.visible=!1,e.add(Ie),M.push({mesh:Ie,material:Ee,life:0})}const p={pos:ag.clone(),vel:new z,radius:1.6,mass:ng},c=new z,h=new z,x=new z,S=new z,w=new z,T=new z,m=new z,y=new z,C=new ke,b=new Wr;let R=0,L=-.08,F=0,I=0,W=0,$=0,N="over",k=!1,V=1,G=25,B=ug.standard,ce="standard",ye=0,J=0,de=0,ge=0,fe=0,he=0,xe=1,rt=0,pe=null,Qe=10,Fe=0,ze=0,dt=0,mt=0,qe=0,je=0,Lt=0,st=0,At=!1,Mt=!1,Rt=-10,H=!1,et=null,We="grab",Ke=null,Me=0,Je=0,Te=0,Be=0,P=0,E=0,X=0,ae=!1,se=!1,K=!1,ne=-10,Y=0,ie="keyboard";const me=(oe,Ee)=>oe.device==="touch"?Ee==="grab"?"tap Grapple":Ee==="sling"?"tap Sling":Ee==="reel"?"hold Reel":"tap Boost":oe.device==="gamepad"?Ee==="grab"?"pull the right trigger":Ee==="sling"?"pull the left trigger":Ee==="reel"?"hold A":"press B":Ee==="grab"?"click or press F":Ee==="sling"?"right-click or press G":Ee==="reel"?"hold Space":"press Shift",D=()=>ie==="touch"?"tap Flare":ie==="gamepad"?"press X":"press E",re=()=>ce==="standard"?"best":ce==="severe"?"bestHard":"bestCalm",te=oe=>`${Math.floor(oe/60)}:${String(Math.floor(oe%60)).padStart(2,"0")}`,U=()=>{pe&&(pe.held=!1,pe.slung=0,pe.slungFrom=pe.pos.distanceTo(rn),pe=null,ze=0,Fe=0)},q=()=>{c.set(-Math.sin(R),0,-Math.cos(R)),w.copy(p.pos).addScaledVector(c,20).add(new z(0,1,0)),T.set(Math.cos(R),0,-Math.sin(R)).multiplyScalar(.35),s.spawn("scrap",w,T),Ke=s.pieces[s.pieces.length-1]??null},j=oe=>{Je>=1||(Je=Math.min(1,Je+oe),Je>=1&&(o.play("charged"),i.furnaceFlare(),X===0?t.hud.say(`Furnace flare ready. ${D()} to burn up to three threats near the station.`,5):t.hud.say(`Flare ready: ${D()}.`,2.5)))},le=()=>{if(Je<1){o.play("empty"),ye-ne>6&&(ne=ye,t.hud.say(`Flare ${Math.round(Je*100)}% charged. Burn debris to fill it.`,2.5));return}const oe=[];for(const Ie of s.pieces){if(Ie.held||!Ie.alive)continue;const tt=Ie.pos.length(),_t=Ie.pos.distanceTo(p.pos),Gt=Ie.vel.dot(Ie.pos)<0;tt<KR&&(Gt||Ie.kind==="mine")?oe.push({p:Ie,d:tt}):Ie.kind==="mine"&&_t<40&&oe.push({p:Ie,d:_t+20})}if(oe.length===0){o.play("miss"),t.hud.say("Nothing near the station to flare. The charge is kept.",2.5);return}oe.sort((Ie,tt)=>Ie.d-tt.d),Je=0,X+=1,Te=1,ve(.35),o.play("flare"),i.furnaceFlare(),v(rn,16752720,900),r.burst(rn.x,rn.y,rn.z,120,18,1.2,1.8,3,1.4,.5);let Ee=0;for(const{p:Ie}of oe){if(Ee>=lg)break;const tt=M[Ee];T.copy(Ie.pos).sub(rn);const _t=T.length();tt.mesh.position.copy(rn),tt.mesh.quaternion.setFromUnitVectors(kl,T.normalize()),tt.mesh.scale.set(1,_t,1),tt.life=1,tt.mesh.visible=!0,r.burst(Ie.pos.x,Ie.pos.y,Ie.pos.z,70,12,.9,1.3,3,1.3,.4),Ie.kind==="mine"&&(E+=1),de+=Math.round(40*B.pace),s.destroy(Ie),Ee+=1}t.hud.say(Ee===1?"Flare! One threat vaporised.":`Flare! ${Ee} threats vaporised.`,2.2)},ve=oe=>{t.reducedMotion||($=Math.max($,oe))},ue={stationHit(oe){if(pe===oe&&(pe=null,Fe=0,ze=0),r.burst(oe.pos.x,oe.pos.y,oe.pos.z,120,16,1.6,1.4,2.6,1.2,.4),r.burst(oe.pos.x,oe.pos.y,oe.pos.z,40,6,3,2.4,.4,.4,.45),o.play("impact"),N!=="play")return;oe===Ke&&(Ke=null),fe+=1,he=1,i.stationHit(fe),ve(.9);const Ee=_r-fe;Ee>0&&t.hud.say(`${oe.kind==="mine"?"A mine reached the station.":"The station is hit."} ${Ee===1?"One more and it is lost.":`It can take ${Ee} more.`}`,4)},burned(oe){if(pe===oe&&(pe=null,Fe=0,ze=0),i.furnaceFlare(),r.burst(rn.x,rn.y,rn.z,90,14,1.4,1.6,2.8,1.1,.3),o.play("burn"),N!=="play")return;je+=1;const Ee=Math.min(1-xe,.1*oe.mass+.04);xe+=Ee;let Ie=Math.round(100*oe.mass*V),tt="";if(oe.slung>=0&&oe.slungFrom>20&&(Ie+=Math.round(80*V),tt="Long throw! "),oe.whip&&(Ie=Math.round(Ie*1.6),tt=`Whip ${tt===""?"throw":"long throw"}! `),de+=Ie,j(B.charge*oe.mass*(oe.whip?1.5:1)),We!=="done"){We="done",Ke=null,a.arm(),t.hud.say("Burned, and the tug took on fuel. The storm is here: keep its debris off the station.",5);return}const _t=G-je;_t<=0?(N="outro",Lt=0,ge=1,o.play("win"),t.hud.say("The lane is clear. The supply ship is coming in.",5)):t.hud.say(`${tt}Burned. ${_t} to go.`,2.2)},flungClear(oe){N==="play"&&(de+=Math.round(15*oe.mass*V))},vented(oe){oe.pos.distanceTo(p.pos)<45&&o.play("vent")},mineBlast(oe,Ee){o.play("blast"),v(oe.pos,16732376,1200),oe.pos.distanceTo(n.position)<90&&(Te=Math.max(Te,.8)),ve(Math.max(.15,.9-oe.pos.distanceTo(p.pos)/60)),(oe.pos.distanceTo(p.pos)<ph+2||Ee==="tug")&&(w.copy(p.pos).sub(oe.pos),w.lengthSq()<.01&&w.set(0,1,0),p.vel.addScaledVector(w.normalize(),16),xe=Math.max(0,xe-(Ee==="tug"?.2:.08)),pe&&(U(),o.play("snap")),dt=Math.max(dt,1),he=Math.max(he,.5)),N==="play"&&(Ee==="tug"?t.hud.say("Ion blast! It drained fuel. Throw debris into mines instead of touching them.",4):(E+=1,de+=Math.round(150*V),t.hud.say(Ee==="chain"?"Chain blast! Another mine went up.":Ee==="furnace"?"The furnace swallowed a mine.":"Mine cleared!",2.2)))},bump(oe,Ee){o.play("bump"),ve(Math.min(.5,Ee*.05)),xe=Math.max(0,xe-Math.min(.04,Ee*.004*oe.mass)),r.burst((oe.pos.x+p.pos.x)/2,(oe.pos.y+p.pos.y)/2,(oe.pos.z+p.pos.z)/2,18,6,.5,.4,2.4,1.8,1)}},be=(oe,Ee)=>{c.set(-Math.sin(R)*Math.cos(L),Math.sin(L),-Math.cos(R)*Math.cos(L)),m.copy(p.pos).addScaledVector(c,-11).addScaledVector(kl,3.4);const Ie=m.length();Ie<Qs+3&&m.multiplyScalar((Qs+3)/Math.max(Ie,.001)),Ee?n.position.copy(m):n.position.lerp(m,1-Math.exp(-oe*9)),y.copy(p.pos).addScaledVector(c,14).addScaledVector(kl,1.2),$>.001&&(n.position.x+=(Math.random()-.5)*$,n.position.y+=(Math.random()-.5)*$,$*=Math.max(0,1-oe*6)),n.lookAt(y)},Ge=(oe,Ee)=>{J+=oe;let Ie=R-F;for(;Ie>Math.PI;)Ie-=Math.PI*2;for(;Ie<-Math.PI;)Ie+=Math.PI*2;if(F+=Ie*Math.min(1,oe*7),I+=(L-I)*Math.min(1,oe*7),W+=(-Ie*1.2-W)*Math.min(1,oe*5),l.group.position.copy(p.pos),l.group.rotation.set(I,F,W,"YXZ"),l.update(oe,J,st,Ee,pe!==null,xe<=0),l.group.updateMatrixWorld(!0),l.claw.getWorldPosition(S),st>.05&&xe>0){w.set(0,0,2.6).applyQuaternion(l.group.quaternion).add(p.pos),T.set(0,0,1).applyQuaternion(l.group.quaternion);const _t=Ee?4:1+Math.floor(st*2);for(let Gt=0;Gt<_t;Gt+=1)r.emit({x:w.x,y:w.y,z:w.z,vx:T.x*14+p.vel.x+(Math.random()-.5)*2,vy:T.y*14+p.vel.y+(Math.random()-.5)*2,vz:T.z*14+p.vel.z+(Math.random()-.5)*2,life:.35+Math.random()*.2,size:Ee?.45:.25,r:Ee?1.4:.35,g:Ee?.9:.7,b:Ee?.4:1.3,drag:2})}mt=Math.min(1,mt+oe*9);let tt=null;if(pe?tt=pe.pos:qe>0&&(qe-=oe,w.copy(S).addScaledVector(x,Ol*Math.sin(Math.min(1,qe/.35)*Math.PI)),tt=w),tt){T.copy(tt).sub(S);const _t=T.length()*(pe?mt:1);d.visible=_t>.1,d.position.copy(S),b.setFromUnitVectors(kl,T.normalize()),d.quaternion.copy(b),d.scale.set(1+Fe*.6,_t,1+Fe*.6);const Gt=Math.min(1,Fe);u.color.setRGB(.55+Gt*1.6,.9-Gt*.5,1-Gt*.8)}else d.visible=!1;he=Math.max(0,he-oe*1.5),f*=Math.exp(-oe*5),g.intensity=f<1?0:f,i.update(oe,J,p.pos),t.renderer.getDrawingBufferSize(C),r.update(oe,C.y,n.fov)};let Se=null;const Ve=new ke;let it="";const kt=oe=>{if(t.quality==="low"){oe.render(e,n);return}if(oe.getDrawingBufferSize(Ve),!Se){const Ie=new On(Ve.x,Ve.y,{type:Fn,samples:t.quality==="high"?4:0});Se=new _R(oe,Ie),Se.addPass(new xR(e,n)),Se.addPass(new va(new ke(Ve.x/2,Ve.y/2),.6,.6,.85)),Se.addPass(new yR)}const Ee=`${Ve.x}x${Ve.y}`;Ee!==it&&(it=Ee,Se.setSize(Ve.x,Ve.y)),Se.render()},on=oe=>{N="over",U(),t.hud.crosshair(!1);const Ee=Number(t.store.get(re()))||0;t.store.set(re(),Math.max(Ee,Math.floor(de)));const Ie=[{label:"Time",value:te(ye)},{label:"Debris burned",value:`${je} of ${G}`},{label:"Station hits",value:`${fe} of ${_r}`},{label:"Whip throws",value:String(P)},{label:"Mines cleared",value:String(E)},{label:"Flares fired",value:String(X)}];oe?t.end({won:!0,title:"Lane clear",reason:"The furnace ate the storm and the supply ship docked safely.",results:Ie}):t.end({won:!1,title:"Station lost",reason:`Three hits broke the station with ${G-je} pieces still between it and the supply ship (${B.name} storm).`,results:Ie})},ai={scene:e,camera:n,render:kt,start(oe){ce=QR(oe.difficulty),B=ug[ce],V=B.pace,G=B.quota,p.pos.copy(ag),p.vel.set(0,0,0),R=Math.PI,L=-.08,F=Math.PI,I=0,W=0,$=0,ye=0,de=0,ge=0,fe=0,he=0,xe=1,rt=0,pe=null,Qe=10,Fe=0,ze=0,dt=0,mt=0,qe=0,je=0,Lt=0,st=0,At=!1,Mt=!1,Rt=-10,H=!1,et=null,We="grab",Me=0,Je=0,Te=0,Be=0,P=0,E=0,X=0,ae=!1,se=!1,K=!1,ne=-10,Y=0;for(const Ie of M)Ie.life=0,Ie.mesh.visible=!1;f=0,N="play",k=!0,s.clear(),r.clear(),i.reset(),a.reset(B.storm),t.hud.crosshair(!0),be(0,!0),q();const Ee=Number(t.store.get(re()))||0;t.hud.say(`A piece of scrap is drifting in ahead. Put the crosshair on it.${Ee>0?` Best on ${B.name}: ${Ee}.`:""}`,6)},update(oe,Ee){ye+=oe,dt=Math.max(0,dt-oe),ie=Ee.device,Te=Math.max(0,Te-oe*2.2),We!=="done"&&(Me+=oe,Ke&&!Ke.alive&&(Ke=null),!Ke&&pe===null&&(q(),We="grab"),Me>ZR&&!a.armed&&(a.arm(),t.hud.say("The storm will not wait. Debris is coming in.",3))),R-=Ee.look.x,L=Math.max(-1.2,Math.min(1.2,L+Ee.look.y)),c.set(-Math.sin(R)*Math.cos(L),Math.sin(L),-Math.cos(R)*Math.cos(L)),h.set(Math.cos(R),0,-Math.sin(R));const Ie=Ee.move.x,tt=Ee.move.y,_t=Math.min(1,Math.hypot(Ie,tt)),Gt=pe?pe.mass:0;st=_t;let wa=j0;xe<=0?(wa*=.2,!Mt&&_t>.2&&(Mt=!0,o.play("empty"),t.hud.say("Out of fuel. Burn debris or drift back to the station to refuel.",4))):xe=Math.max(0,xe-_t*.0085*(1+Gt*.12)*oe),xe>.1&&(Mt=!1),w.set(0,0,0).addScaledVector(c,tt).addScaledVector(h,Ie),w.lengthSq()>1&&w.normalize(),p.vel.addScaledVector(w,wa*oe),Ee.pressed("dash")&&(xe>=eg&&rt<=0?(xe-=eg,rt=WR,p.vel.addScaledVector(c,8),o.play("boost"),ve(.25)):o.play("empty"));const ur=rt>0;ur&&(rt-=oe,p.vel.addScaledVector(c,VR*oe),st=1),p.vel.multiplyScalar(Math.exp(-.45*oe)),p.vel.length()>tg&&p.vel.setLength(tg);const _s=p.pos.length();if(_s<sg&&N==="play"?xe<1&&(xe=Math.min(1,xe+.05*oe),At||(At=!0,o.play("refuel"),t.hud.say("Topping up fuel at the station.",2.5))):_s>sg+6&&(At=!1),n.getWorldDirection(x),et=pe?null:s.target(n.position,x,Ol+12),et&&et.pos.distanceTo(p.pos)>Ol&&(et=null),Ee.pressed("primary"))if(pe)U(),o.play("release");else if(dt>0)o.play("miss");else if(et&&et.kind==="mine"){const He=et;o.play("fire"),o.play("zap"),qe=.35,dt=1.2,xe=Math.max(0,xe-.06),ve(.3),he=Math.max(he,.3),r.burst(He.pos.x,He.pos.y,He.pos.z,40,10,.4,.5,2.4,.5,2.2),r.burst(S.x,S.y,S.z,20,6,.3,.4,2.4,.5,2.2),ae||(ae=!0,t.hud.say("The mine shorted the tether. Clear mines by slinging debris into them.",4.5))}else et?(pe=et,Y+=1,We==="grab"&&pe===Ke&&(We="deliver"),pe.held=!0,pe.handled=!0,pe.slung=-1,Qe=Math.max(5,Math.min(16,pe.pos.distanceTo(S))),mt=0,ze=0,o.play("fire"),o.play("latch"),r.burst(pe.pos.x,pe.pos.y,pe.pos.z,20,5,.4,.4,.8,1.8,2.4),H?!K&&Y>=3&&(K=!0,t.hud.say("Sling while the tension ring is yellow for a whip throw: faster and worth more, but push it red and the tether snaps.",6)):(H=!0,t.hud.say(`Latched. Tow it to the orange furnace marker, or aim at the furnace and ${me(Ee,"sling")} to throw it.`,6))):(o.play("fire"),qe=.35);if(pe&&Ee.pressed("secondary")){const He=pe;T.copy(rn).sub(He.pos).normalize(),T.dot(x)>.96&&x.lerp(T,.6).normalize();const ln=xe<rg,Vt=!ln&&Fe>=og;xe=Math.max(0,xe-rg);const A=YR/Math.sqrt(He.mass)*(ln?.4:1)*(Vt?$R:1);He.vel.multiplyScalar(.3).addScaledVector(x,A).addScaledVector(p.vel,.3),p.vel.addScaledVector(x,-2.5*Math.sqrt(He.mass)*(Vt?1.6:1)),He.whip=Vt,U(),Vt?(P+=1,o.play("whip"),v(S,16765056,500),ve(.45),Te=Math.max(Te,.35),r.burst(S.x,S.y,S.z,60,16,.5,.8,2.6,2,.6),r.burst(He.pos.x,He.pos.y,He.pos.z,30,10,.5,.7,2.6,2,.6),t.hud.say("Whip throw!",1.4)):(o.play("sling"),ve(.2),r.burst(S.x,S.y,S.z,24,8,.35,.5,.8,1.8,2.4))}else!pe&&Ee.pressed("secondary")&&o.play("miss");if(pe){Ee.held("jump")&&(Qe=Math.max(4,Qe-8*oe)),T.copy(pe.pos).sub(S);const He=T.length();let ln=0;if(He>Qe&&He>.001){T.multiplyScalar(1/He),w.copy(pe.vel).sub(p.vel);const Vt=w.dot(T);ln=Math.max(0,XR*(He-Qe)+qR*Vt),pe.vel.addScaledVector(T,-ln/pe.mass*oe),p.vel.addScaledVector(T,ln/ng*oe)}if(Fe+=(ln/ig-Fe)*Math.min(1,oe*12),Fe>1?ze+=((Fe-1)*2.2+.5)*oe:Fe<.85&&(ze=Math.max(0,ze-.4*oe)),ze>=1){const Vt=pe;U(),dt=1.5,o.play("snap"),ve(.4),r.burst(Vt.pos.x,Vt.pos.y,Vt.pos.z,30,9,.5,.4,2.4,1.2,.5),t.hud.say(Vt.kind==="hulk"?"The tether snapped. Hulks are heavy: pull gently and do not boost.":"The tether snapped. Ease off the thrust when the ring turns red.",4)}}else Fe=0;p.pos.addScaledVector(p.vel,oe);const Xr=p.pos.length();if(Xr<Qs+p.radius){w.copy(p.pos).normalize(),p.pos.copy(w).multiplyScalar(Qs+p.radius);const He=p.vel.dot(w);He<0&&(p.vel.addScaledVector(w,-He*1.5),He<-4&&(o.play("bump"),ve(.3)))}if(w.copy(p.pos).sub(rn),w.length()<7){w.normalize(),p.pos.copy(rn).addScaledVector(w,7);const He=p.vel.dot(w);He<0&&p.vel.addScaledVector(w,-He*1.5)}Xr>hh&&p.vel.addScaledVector(p.pos,-(Xr-hh)*.6*oe/Xr),Ee.pressed("use")&&le();const Ta=N==="play"?a.update(oe,ge):null;Ta==="front"?(o.play("front"),t.hud.say("Storm front! A cluster of debris is coming in.",4)):Ta==="surge"?(o.play("surge"),o.play("front"),ve(.5),Te=Math.max(Te,.5),t.hud.say(`The heart of the storm! Mines and hulks inbound. Hold the line: ${G-je} to go.`,5)):Ta==="mine"&&(o.play("mine"),se||(se=!0,t.hud.say(`Ion mine inbound (pink ring). Do not grapple it: sling debris into it, lure it into the furnace or ${D()} to flare it.`,7))),Be+=((a.surging&&N==="play"?1:0)-Be)*Math.min(1,oe*1.5),i.setStorm(Math.max(a.level,Be)),s.update(oe,p,ue);let cr=0;const $n=[];for(const He of s.pieces){if(He.held)continue;const ln=He.pos.length(),Vt=He.vel.dot(He.pos)<0;if(He.kind==="mine"){He!==et&&(He.pos.distanceTo(p.pos)<90||Vt&&ln<60)&&$n.push({pos:He.pos,kind:"mine",label:"",size:He.radius}),!He.warned&&Vt&&ln<48&&(He.warned=!0,o.play("alarm")),Vt&&ln<48&&(cr=Math.max(cr,1-ln/48));continue}!(Vt&&ln<48)&&He!==et&&He.pos.distanceTo(p.pos)<150&&$n.push({pos:He.pos,kind:"debris",label:"",size:He.radius}),Vt&&ln<48&&(cr=Math.max(cr,1-ln/48),$n.push({pos:He.pos,kind:"threat",label:"",size:He.radius}),He.warned||(He.warned=!0,o.play("alarm"),ye-Rt>8&&N==="play"&&(Rt=ye,t.hud.say("Debris closing on the station!",2.5))))}$n.push({pos:rn,kind:"furnace",label:`Furnace ${Math.round(p.pos.distanceTo(rn))} m`,size:4}),_s>30&&$n.push({pos:i.station.position,kind:"station",label:"Station",size:8}),et&&et.kind==="mine"?$n.push({pos:et.pos,kind:"zap",label:"Mine: shorts tether",size:et.radius}):et&&$n.push({pos:et.pos,kind:"target",label:"Grapple",size:et.radius}),Ke&&We==="grab"&&et!==Ke&&$n.push({pos:Ke.pos,kind:"held",label:"Grapple this",size:Ke.radius}),pe&&$n.push({pos:pe.pos,kind:"held",label:"",size:pe.radius}),ge=Math.max(ge,Math.min(1,je/G)),i.setSupply(N==="outro"?.6+Math.min(1,Lt/5)*.4:ge*.6),be(oe,!1),Ge(oe,ur),o.update(oe,{thrust:st*(xe>0?1:.2),boost:ur,tension:pe?Fe:0,storm:a.level,danger:cr,furnace:Math.max(0,1-p.pos.distanceTo(rn)/40)});for(const He of M)He.life<=0||(He.life=Math.max(0,He.life-oe*1.8),He.material.opacity=He.life,He.mesh.scale.x=He.mesh.scale.z=.4+He.life*1.6,He.life<=0&&(He.mesh.visible=!1));const pn=t.hud;N==="outro"?pn.objective("The supply ship is docking"):We==="grab"?pn.objective(`Aim at the marked scrap and ${me(Ee,"grab")} to grapple it`):We==="deliver"?pn.objective(pe?`Tow it into the furnace glow, or aim at the furnace and ${me(Ee,"sling")}`:"Grapple the scrap again and take it to the furnace"):a.surging?pn.objective(`Heart of the storm: burn ${G-je} more to clear the lane`):pn.objective(`Burn debris in the furnace to clear the lane: ${je} of ${G}`),pn.meter("hull","Station hull",1-fe/_r),pn.meter("fuel",xe<=0?"Fuel empty":"Fuel",xe),pn.meter("flare",Je>=1?"Flare ready":"Flare charge",Je),pn.meter("tether",pe?Fe>=og&&Fe<1?"Tether: whip":Fe>=1?"Tether: snapping":"Tether":"Tether",pe?Math.min(1,Fe):null),pn.counter("burned","Burned",`${je} / ${G}`),pn.counter("storm","Storm",a.armed?a.surging?"Heart":`Front ${a.stage}`:"Gathering"),pn.counter("score","Score",String(Math.floor(de))),UR(pn.canvas,pn.layout(),{camera:n,markers:$n,tension:pe?Fe:-1,strain:ze,hit:he,hull:1-fe/_r,charge:Je,flash:Te,surge:Be,reducedMotion:t.reducedMotion,time:J}),N==="outro"?(Lt+=oe,Lt>=5&&(de+=Math.round((500*(1-fe/_r)+300+Math.max(0,480-ye)*2)*V),on(!0))):N==="play"&&fe>=_r&&(o.play("lose"),r.burst(0,0,0,200,22,2.5,2,2.6,1,.3),on(!1))},idle(oe){k?R+=oe*.03:R+=oe*.06,st=0,p.vel.multiplyScalar(Math.exp(-2*oe)),p.pos.addScaledVector(p.vel,oe),be(oe,!1),s.drift(oe),Ge(oe,!1),o.update(oe,{thrust:0,boost:!1,tension:0,storm:a.level*.5,danger:0,furnace:0}),NR(t.hud.canvas)},snapshot(){return{score:Math.max(0,Math.floor(de)),progress:ge,health:Math.max(0,1-fe/_r),stats:{fuel:Math.round(xe*100)/100,tugSpeed:Math.round(p.vel.length()*10)/10,maxThrust:j0,grappleRange:Ol,tetherLimit:ig,towedMass:pe?pe.mass:0,stationHitsLeft:_r-fe,debrisQuota:G,flareCharge:Math.round(Je*100)/100,minesCleared:E,whipThrows:P,stormLevel:Math.round(a.level*100)/100}}}};return R=.6,L=-.12,p.pos.set(4,4,20),be(0,!0),ai}const jR={title:"TOW",tagline:"Grapple the junk. Feed the furnace. Save the station.",briefing:"A debris storm is drifting into the station's orbit. Fly the tug, grapple the tumbling junk and sling it into the furnace satellite; every burn refuels you and charges the furnace flare. Burn enough to clear the lane for the supply ship; three hits and the station is lost.",theme:{accent:"#ff9a3c",ink:"#eef3fa",surface:"#070b16"},actions:{primary:"Grapple",secondary:"Sling",jump:"Reel in",dash:"Boost",use:"Flare"},options:[{id:"difficulty",label:"Storm",choices:[{id:"standard",label:"Rough"},{id:"calm",label:"Calm"},{id:"severe",label:"Wild"}]}],setup:JR},e2=["primary","secondary","jump","dash","use"],cg=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],fg={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},zl={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},t2={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Mf=56,n2=.16;class i2{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,a=r.clientY-this.stickOrigin.y,o=Math.hypot(s,a)||1,l=Math.min(o,Mf);this.stickVector={x:s/o*(l/Mf),y:-a/o*(l/Mf)};const u=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/o*l,dy:a/o*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var f,v;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,a=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const o=new Set(this.touchHeld);for(const _ of n)zl[_]&&o.add(zl[_]);for(const _ of this.tapped)zl[_]&&o.add(zl[_]);this.tapped.clear(),this.mouseButtons.has(0)&&o.add("primary"),this.mouseButtons.has(2)&&o.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const _ of l){if(!_||!_.connected)continue;const M=w=>Math.abs(_.axes[w]??0)>n2?_.axes[w]:0,p=M(0),c=M(1),h=M(2),x=M(3);let S=p!==0||c!==0||h!==0||x!==0;i+=p,r-=c,s+=h*2.6*e,a-=x*1.8*e;for(const[w,T]of Object.entries(t2))(f=_.buttons[Number(w)])!=null&&f.pressed&&(o.add(T),S=!0);(v=_.buttons[9])!=null&&v.pressed&&(u=!0),S&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const d=Math.hypot(i,r);d>1&&(i/=d,r/=d);const g=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*g,y:a*g*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=o}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const r2=[],Ef={items:r2},dg=Ef==null?void 0:Ef.items,Ip=(Array.isArray(dg)?dg:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),s2=new Set(Ip.map(t=>t.id)),hg=Ip.some(t=>t.kind==="coin"),Bl={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},a2={low:1,medium:1.5,high:2},o2={low:1e6,medium:16e5,high:16e5},mh=new Set,In=t=>(t&&mh.size<4e3&&mh.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...mh],writable:!1,configurable:!1});function Re(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function l2(t,e){var te;await Kx();let n={...Bl},i={},r=0;try{const U=JSON.parse(vn.loadSaved()||"{}");if(U&&typeof U=="object"){const q=U.settings||{};n={volume:typeof q.volume=="number"?Math.min(1,Math.max(0,q.volume)):Bl.volume,sensitivity:typeof q.sensitivity=="number"?Math.min(3,Math.max(.2,q.sensitivity)):Bl.sensitivity,invertY:q.invertY===!0,quality:["low","medium","high"].includes(q.quality)?q.quality:Bl.quality,reducedMotion:typeof q.reducedMotion=="boolean"?q.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},U.store&&typeof U.store=="object"&&(i=U.store),typeof U.best=="number"&&Number.isFinite(U.best)&&(r=Math.max(0,Math.floor(U.best)))}}catch{}const s=()=>vn.save(JSON.stringify({settings:n,store:i,best:r})),a=new URLSearchParams(window.location.search),o=a.has("preview"),l=a.has("still"),u=Re("canvas",{id:"toki-view",tabindex:0}),d=Re("canvas",{id:"toki-hud-canvas"}),g=Re("div",{class:"toki-objective"}),f=Re("div",{class:"toki-meters"}),v=Re("div",{class:"toki-counters"}),_=Re("div",{class:"toki-say",role:"status"}),M=Re("div",{class:"toki-crosshair",hidden:!0}),p=Re("div",{class:"toki-say-room"},[_]),c=Re("div",{id:"toki-hud"},[g,f,v,p,M]),h=Re("div",{class:"toki-safe"}),x=Re("div",{class:"toki-stick",hidden:!0},[Re("div",{class:"toki-knob"})]),S=Re("div",{class:"toki-touch-buttons",hidden:!0}),w=Re("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Mt()}),T=Re("div",{id:"toki-screen",hidden:!0}),m=Re("div",{id:"toki-shell"},[u,d,c,x,S,w,T,h]);m.style.setProperty("--accent",t.theme.accent),m.style.setProperty("--ink",t.theme.ink),m.style.setProperty("--surface",t.theme.surface),e.replaceChildren(m),document.title=t.title;const y=new dR({canvas:u,antialias:n.quality!=="low",powerPreference:"high-performance"});y.shadowMap.enabled=n.quality!=="low",y.shadowMap.type=P_,y.toneMapping=lc,y.info.autoReset=!1;let C=1,b=0,R=!1;const L=()=>{const U=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),q=Math.sqrt(o2[n.quality]/U),j=Math.min(window.devicePixelRatio||1,a2[n.quality],q)*C;Math.abs(j-y.getPixelRatio())>.01&&y.setPixelRatio(j)};L();const F=new AudioContext,I=F.createGain(),W=F.createAnalyser();W.fftSize=512,I.gain.value=n.volume,I.connect(W),W.connect(F.destination);const $=new Float32Array(W.fftSize);let N=0;const k=new Map,V=new Map;let G=0,B=null,ce=!1;const ye=[],J=()=>{const U=m.getBoundingClientRect(),q=e.clientWidth||1,j=e.clientHeight||1,le=_t=>{const Gt=_t.getBoundingClientRect();return Gt.width<1||Gt.height<1?null:Object.freeze({left:Math.floor(Gt.left-U.left),top:Math.floor(Gt.top-U.top),right:Math.ceil(Gt.right-U.left),bottom:Math.ceil(Gt.bottom-U.top)})},ve=window.getComputedStyle(h),ue=_t=>Math.max(0,Math.round(parseFloat(_t)||0)),be=Object.freeze({top:ue(ve.paddingTop),right:ue(ve.paddingRight),bottom:ue(ve.paddingBottom),left:ue(ve.paddingLeft)}),Ge=window.getComputedStyle(m).getPropertyValue("--toki-shape").trim(),Se=le(g),Ve=le(f),it=le(v),kt=le(p),on=le(S),ai=le(w);let oe=be.left,Ee=be.top,Ie=q-be.right,tt=j-be.bottom;for(const _t of[Se,ai,it,Ve,kt])_t&&(_t.top+_t.bottom<j?Ee=Math.max(Ee,_t.bottom):tt=Math.min(tt,_t.top));return on&&on.top<tt&&on.bottom>Ee&&((on.left-oe)*(tt-Ee)>=(Ie-oe)*(on.top-Ee)?Ie=Math.min(Ie,on.left):tt=on.top),Ie=Math.max(oe,Ie),tt=Math.max(Ee,tt),Object.freeze({width:q,height:j,shape:Ge==="upright"||Ge==="short"?Ge:"wide",touch:!w.hidden,inset:be,objective:Se,meters:Ve,counters:it,say:kt,actions:on,pause:ai,free:Object.freeze({left:oe,top:Ee,right:Ie,bottom:tt})})},de={layout(){return B??(B=J())},onLayout(U){typeof U=="function"&&ye.length<8&&ye.push(U)},objective(U){g.textContent!==U&&(B=null),g.textContent=In(U),g.hidden=!U},meter(U,q,j){let le=k.get(U);if(j===null){le==null||le.row.remove(),k.delete(U),B=null;return}if(!le){B=null;const ve=Re("div",{class:"toki-meter-fill"}),ue=Re("div",{class:"toki-meter"},[Re("span",{text:In(q)}),Re("div",{class:"toki-meter-track"},[ve])]);f.append(ue),le={row:ue,fill:ve},k.set(U,le)}le.fill.style.width=`${Math.round(Math.min(1,Math.max(0,j))*100)}%`},counter(U,q,j){let le=V.get(U);if(j===null){le==null||le.row.remove(),V.delete(U),B=null;return}if(!le){B=null;const ve=Re("strong"),ue=Re("div",{class:"toki-counter"},[Re("span",{text:In(q)}),ve]);v.append(ue),le={row:ue,value:ve},V.set(U,le)}le.value.textContent!==j&&((le.value.textContent||"").length!==j.length&&(B=null),le.value.textContent=In(j))},say(U,q=4){_.textContent=In(U),_.hidden=!U,B=null,window.clearTimeout(G),U&&(G=window.setTimeout(()=>{_.hidden=!0,B=null},q*1e3))},crosshair(U){M.hidden=!U},canvas:d},ge=()=>{var U;de.objective("");for(const q of[...k.keys()])de.meter(q,"",null);for(const q of[...V.keys()])de.counter(q,"",null);de.say(""),de.crosshair(!1),(U=d.getContext("2d"))==null||U.clearRect(0,0,d.width,d.height)};let fe=o?"preview":"title",he=!1,xe={title:"",reason:"",results:[],newBest:!1};const rt=(U,q)=>typeof U=="string"||typeof U=="number"?String(U).replace(/\s+/g," ").trim().slice(0,q):"",pe={renderer:y,audio:{ctx:F,out:I},hud:de,owns:U=>s2.has(U)&&vn.owns(U),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(U,q){const j=document.createElement("canvas");return j.width=Math.max(1,Math.min(4096,Math.floor(U))),j.height=Math.max(1,Math.min(4096,Math.floor(q))),j},end(U){if(fe!=="playing")return;fe="ended",he=!!(U!=null&&U.won),Fe.releaseAll(),mt();const q=Math.max(0,Math.floor(qe.snapshot().score||0)),j=(Array.isArray(U==null?void 0:U.results)?U.results:[]).slice(0,6).map(ve=>({label:rt(ve==null?void 0:ve.label,24),value:rt(ve==null?void 0:ve.value,24)})).filter(ve=>ve.label&&ve.value),le=q>r;le&&(r=q,s()),xe={title:rt(U==null?void 0:U.title,40),reason:rt(U==null?void 0:U.reason,160),results:j,newBest:le},vn.gameOver(q,he),ae("ended")},store:{get:U=>i[U],set(U,q){U.length>32||Object.keys(i).length>=16&&!(U in i)||(i[U]=typeof q=="string"?q.slice(0,120):q,s())}}};if(o){const U=(a.get("preview")||"").split(",").filter(Boolean);vn.setOwnedForPreview(U),c.hidden=!0;const q=new J_;q.background=new Xe(1645345),q.add(new lx(14673663,2105898,1.1));const j=new Vu(16777215,2.4);j.position.set(3,5,4),j.castShadow=!0,q.add(j);const le=new Vu(10467327,1.2);le.position.set(-4,2,-3),q.add(le);const ve=new ct(new Ap(1.6,48),new Kt({color:2369070,roughness:.9}));ve.rotation.x=-Math.PI/2,ve.receiveShadow=!0,q.add(ve);const ue=t.preview?t.preview(pe,U):new Hn,be=new ya().setFromObject(ue),Ge=be.getSize(new z),Se=be.getCenter(new z),Ve=1.5/Math.max(Ge.x,Ge.y,Ge.z,.001),it=new Hn;ue.position.sub(Se),it.add(ue),it.scale.setScalar(Ve),it.position.y=Ge.y*Ve/2+.02,q.add(it);const kt=new jn(38,1,.1,50);kt.position.set(2.1,1.5,2.6),kt.lookAt(0,.7,0);const on=()=>{const Ee=e.clientWidth||1,Ie=e.clientHeight||1;y.setSize(Ee,Ie,!1),kt.aspect=Ee/Ie,kt.updateProjectionMatrix()};new ResizeObserver(on).observe(e),on();let ai=0;const oe=Ee=>{l||(it.rotation.y=Ee*6e-4),y.info.reset(),y.render(q,kt),ai+=1,vn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:ai,runSeconds:0,fps:0,triangles:y.info.render.triangles,drawCalls:y.info.render.calls,shadows:!0,audioPeak:0,camera:[kt.position.x,kt.position.y,kt.position.z],yaw:0,pitch:0,device:"keyboard"}),ai===3&&vn.ready(),window.requestAnimationFrame(oe)};window.requestAnimationFrame(oe);return}const Qe=e2.filter(U=>typeof t.actions[U]=="string"),Fe=new i2({surface:u,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{fe==="playing"?Mt():fe==="paused"&&We==="pause"&&Rt()},onTouch:()=>{Ke=!0,Me()},onStick:U=>{x.hidden=!U,U&&(x.style.left=`${U.x}px`,x.style.top=`${U.y}px`,x.firstElementChild.style.transform=`translate(${U.dx}px, ${U.dy}px)`)}});for(const U of Qe){const q=Re("button",{type:"button",class:`toki-touch toki-touch-${U}`,text:In(t.actions[U])}),j=le=>ve=>{ve.preventDefault(),Fe.setTouchAction(U,le)};q.addEventListener("pointerdown",j(!0));for(const le of["pointerup","pointercancel","pointerleave"])q.addEventListener(le,j(!1));S.append(q)}let ze=!1;const dt=()=>{var U;if(Fe.device==="keyboard")try{const q=u.requestPointerLock();(U=q==null?void 0:q.catch)==null||U.call(q,()=>{})}catch{}},mt=()=>{document.pointerLockElement&&document.exitPointerLock(),ze=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?ze=!0:ze&&fe==="playing"&&(ze=!1,Mt())}),document.addEventListener("visibilitychange",()=>{document.hidden&&fe==="playing"&&Mt()}),u.addEventListener("pointerdown",U=>{window.focus(),fe==="playing"&&U.pointerType==="mouse"&&dt()});const qe=t.setup(pe),je={};for(const U of t.options||[])je[U.id]=((te=U.choices[0])==null?void 0:te.id)??"";let Lt=0,st=0;const At=()=>{ge(),Fe.releaseAll(),qe.start({...je}),Lt=0,st=0,N=0,fe="playing",ae(null),F.resume(),vn.gameplayStart(),dt(),R=!1,b=0},Mt=()=>{fe==="playing"&&(fe="paused",Fe.releaseAll(),mt(),F.suspend(),ae("pause"))},Rt=()=>{fe==="paused"&&(fe="playing",ae(null),F.resume(),dt())},H=()=>{ge(),fe="title",F.resume(),ae("title")};vn.onPause(()=>Mt()),vn.onContinue(()=>{fe!=="ended"||he||!hg||!qe.resume||(Fe.releaseAll(),qe.resume(),fe="playing",ae(null),F.resume())}),window.addEventListener("keydown",U=>{U.code!=="Enter"||U.repeat||We!=="title"&&We!=="ended"&&We!=="pause"||(U.preventDefault(),We==="pause"?Rt():At())});const et=U=>{var q;U&&(window.parent===window||(q=navigator.userActivation)!=null&&q.hasBeenActive)&&U.focus({preventScroll:!0})};let We=null,Ke=!1;function Me(){const U=Ke&&We===null;S.hidden===U&&(B=null,ce=!0),S.hidden=!U,w.hidden=!U}let Je="title";const Te=(U,q,j,le=!1)=>Re("button",{id:U,type:"button",class:le?"toki-button toki-primary":"toki-button",text:q,onclick:j}),Be=(U,q,j,le)=>Re("div",{class:"toki-field"},[Re("span",{class:"toki-label",text:U}),Re("div",{class:"toki-segmented",role:"group","aria-label":U},q.map(ve=>Re("button",{type:"button",class:"toki-segment","aria-pressed":String(j()===ve.id),text:ve.label,onclick:()=>{le(ve.id),ae(We)}})))]),P=(U,q,j,le,ve,ue)=>{const be=Re("input",{type:"range",min:q,max:j,step:le,value:ve,"aria-label":U,oninput:()=>{ue(Number(be.value)),s()}});return Re("label",{class:"toki-field"},[Re("span",{class:"toki-label",text:U}),be])},E=(U,q,j)=>{const le=Re("input",{type:"checkbox","aria-label":U,oninput:()=>{j(le.checked),s()}});return le.checked=q,Re("label",{class:"toki-field toki-toggle"},[Re("span",{class:"toki-label",text:U}),le])},X=()=>Ip.length>0&&vn.hasStore()?Te("toki-store","Store",()=>vn.openStore()):null;function ae(U){if(We=U,Me(),T.hidden=U===null,T.dataset.screen=U??"",c.hidden=fe!=="playing"&&fe!=="paused",B=null,U===null){T.replaceChildren(),et(u);return}let q;if(U==="title")q=Re("div",{class:"toki-panel toki-title"},[Re("h1",{text:In(t.title)}),Re("p",{class:"toki-tagline",text:In(t.tagline)}),Re("p",{class:"toki-briefing",text:In(t.briefing)}),...(t.options||[]).map(j=>Be(In(j.label),j.choices.map(le=>({id:le.id,label:In(le.label)})),()=>je[j.id],le=>{je[j.id]=le})),Re("div",{class:"toki-row"},[Te("toki-play","Play",At,!0),X(),Te("toki-settings","Settings",()=>{Je="title",ae("settings")}),Te("toki-controls","Controls",()=>{Je="title",ae("controls")})])]);else if(U==="pause")q=Re("div",{class:"toki-panel"},[Re("h2",{text:"Paused"}),Re("div",{class:"toki-column"},[Te("toki-resume","Resume",Rt,!0),X(),Te("toki-settings","Settings",()=>{Je="pause",ae("settings")}),Te("toki-controls","Controls",()=>{Je="pause",ae("controls")}),Te("toki-restart","Restart",At),Te("toki-title","Quit to title",H)])]);else if(U==="ended"){const j=Math.max(0,Math.floor(qe.snapshot().score||0)),le=ve=>ve.toLocaleString("en-US");q=Re("div",{class:`toki-panel toki-ended ${he?"toki-won":"toki-lost"}`},[Re("p",{class:"toki-tagline",text:he?"Run complete":"Run over"}),Re("h2",{text:In(xe.title)||(he?"You made it":"Not this time")}),xe.reason?Re("p",{class:"toki-briefing",text:In(xe.reason)}):null,Re("div",{class:"toki-scoreline"},[Re("div",{class:"toki-score"},[Re("span",{class:"toki-label",text:"Score"}),Re("strong",{text:le(j)})]),Re("div",{class:"toki-score toki-best"},[Re("span",{class:"toki-label",text:xe.newBest?"New best":"Best"}),Re("strong",{text:le(Math.max(r,j))})])]),xe.results.length?Re("dl",{class:"toki-results"},xe.results.flatMap(ve=>[Re("dt",{text:In(ve.label)}),Re("dd",{text:In(ve.value)})])):null,Re("div",{class:"toki-row"},[Te("toki-again","Play again",At,!0),!he&&hg&&qe.resume&&vn.hasContinue()?Te("toki-continue","Continue",()=>vn.offerContinue()):null,X(),Te("toki-title","Title",H)])])}else if(U==="settings")q=Re("div",{class:"toki-panel"},[Re("h2",{text:"Settings"}),P("Volume",0,1,.05,n.volume,j=>{n.volume=j,I.gain.value=j}),P("Look sensitivity",.2,3,.1,n.sensitivity,j=>{n.sensitivity=j}),E("Invert look up and down",n.invertY,j=>{n.invertY=j}),Be("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,j=>{n.quality=j,y.shadowMap.enabled=j!=="low",C=1,R=!1,b=0,L(),s()}),E("Reduce motion",n.reducedMotion,j=>{n.reducedMotion=j}),Re("div",{class:"toki-row"},[Te("toki-back","Back",()=>ae(Je),!0)])]);else{const j=[["Move",cg[0][1],"Left stick"],["Look",cg[1][1],"Right stick"],...Qe.map(le=>[t.actions[le],fg[le].keyboard,fg[le].controller]),["Pause","Esc or P","Start"]];q=Re("div",{class:"toki-panel"},[Re("h2",{text:"Controls"}),Re("table",{class:"toki-table"},[Re("thead",{},[Re("tr",{},[Re("th",{text:""}),Re("th",{text:"Keyboard and mouse"}),Re("th",{text:"Controller"})])]),Re("tbody",{},j.map(([le,ve,ue])=>Re("tr",{},[Re("th",{text:le}),Re("td",{text:ve}),Re("td",{text:ue})])))]),Re("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Re("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Re("div",{class:"toki-row"},[Te("toki-back","Back",()=>ae(Je),!0)])])}T.replaceChildren(q),T.scrollTop=0,et(q.querySelector(".toki-primary"))}const se=()=>{var j;const U=e.clientWidth||1,q=e.clientHeight||1;L(),y.setSize(U,q,!1),qe.camera.aspect=U/q,qe.camera.updateProjectionMatrix(),d.width=U,d.height=q,B=null,ce=!0,(j=qe.resize)==null||j.call(qe,U,q)};new ResizeObserver(se).observe(e),se();const K=new z,ne=new z,Y=[];let ie=performance.now(),me=0,D=0;const re=U=>{var Se;const q=(U-ie)/1e3;ie=U;const j=Math.min(Math.max(q,0),1/20);if(D+=1,ce){ce=!1;const Ve=de.layout();for(const it of ye)it(Ve)}fe==="playing"?(Fe.beginFrame(j),qe.update(j,Fe),Lt+=1,st+=j):(fe==="title"||fe==="ended")&&((Se=qe.idle)==null||Se.call(qe,j)),y.info.reset(),qe.render?qe.render(y):y.render(qe.scene,qe.camera);const le=q>.25;fe!=="paused"&&!le&&(Y.push(q),Y.length>90&&Y.shift());const ve=Y.reduce((Ve,it)=>Ve+it,0)/Math.max(1,Y.length),ue=ve>0?1/ve:0;if(D%6===0&&F.state==="running"){W.getFloatTimeDomainData($);let Ve=0;for(let it=0;it<$.length;it+=1)Ve+=$[it]*$[it];N=Math.max(N,Math.sqrt(Ve/$.length))}if(le)me=0;else if(fe!=="paused"&&Y.length>=45&&!R){if(b>0)ue<b*1.1&&(R=!0,C=1,L(),Y.length=0),b=0,me=0;else if(me=ue<50?me+q:0,me>1.5&&C>.5){const Ve=C===1;Ve&&(b=ue),C=Math.max(.5,C*(Ve?.7:.85)),L(),me=0,Y.length=0}}const be=qe.snapshot();qe.camera.getWorldPosition(ne),qe.camera.getWorldDirection(K);const Ge={phase:fe,score:Math.max(0,Math.floor(be.score||0)),progress:Math.min(1,Math.max(0,be.progress||0)),health:Math.min(1,Math.max(0,be.health??1)),stats:be.stats||{},tick:Lt,runSeconds:st,fps:ue,triangles:y.info.render.triangles,drawCalls:y.info.render.calls,shadows:y.shadowMap.enabled,audioPeak:N,camera:[ne.x,ne.y,ne.z],yaw:Math.atan2(K.x,K.z),pitch:Math.asin(Math.max(-1,Math.min(1,K.y))),device:Fe.device};vn.report(Ge),D===2&&vn.ready(),window.requestAnimationFrame(re)};ae("title"),window.requestAnimationFrame(re)}function u2(){const t=Ja.useRef(null),e=Ja.useRef(!1);return Ja.useEffect(()=>{e.current||!t.current||(e.current=!0,l2(jR,t.current))},[]),Tg.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}C_(document.getElementById("root")).render(Tg.jsx(u2,{}));
