(()=>{var d0=Object.create;var Jl=Object.defineProperty;var f0=Object.getOwnPropertyDescriptor;var p0=Object.getOwnPropertyNames;var m0=Object.getPrototypeOf,g0=Object.prototype.hasOwnProperty;var v0=s=>{throw TypeError(s)};var x0=(s,t)=>()=>{try{return t||s((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},Ko=(s,t)=>{for(var e in t)Jl(s,e,{get:t[e],enumerable:!0})},y0=(s,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of p0(t))!g0.call(s,n)&&n!==e&&Jl(s,n,{get:()=>t[n],enumerable:!(i=f0(t,n))||i.enumerable});return s};var ef=(s,t,e)=>(e=s!=null?d0(m0(s)):{},y0(t||!s||!s.__esModule?Jl(e,"default",{value:s,enumerable:!0}):e,s));var Mr=(s,t,e)=>t.has(s)?v0("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(s):t.set(s,e);var Td=x0((Fw,bd)=>{"use strict";var it={};it.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};it.localCName=it.generateIdentifier();it.splitLines=function(s){return s.trim().split(`
`).map(t=>t.trim())};it.splitSections=function(s){return s.split(`
m=`).map((e,i)=>(i>0?"m="+e:e).trim()+`\r
`)};it.getDescription=function(s){let t=it.splitSections(s);return t&&t[0]};it.getMediaSections=function(s){let t=it.splitSections(s);return t.shift(),t};it.matchPrefix=function(s,t){return it.splitLines(s).filter(e=>e.indexOf(t)===0)};it.parseCandidate=function(s){let t;s.indexOf("a=candidate:")===0?t=s.substring(12).split(" "):t=s.substring(10).split(" ");let e={foundation:t[0],component:{1:"rtp",2:"rtcp"}[t[1]]||t[1],protocol:t[2].toLowerCase(),priority:parseInt(t[3],10),ip:t[4],address:t[4],port:parseInt(t[5],10),type:t[7]};for(let i=8;i<t.length;i+=2)switch(t[i]){case"raddr":e.relatedAddress=t[i+1];break;case"rport":e.relatedPort=parseInt(t[i+1],10);break;case"tcptype":e.tcpType=t[i+1];break;case"ufrag":e.ufrag=t[i+1],e.usernameFragment=t[i+1];break;default:e[t[i]]===void 0&&(e[t[i]]=t[i+1]);break}return e};it.writeCandidate=function(s){let t=[];t.push(s.foundation);let e=s.component;e==="rtp"?t.push(1):e==="rtcp"?t.push(2):t.push(e),t.push(s.protocol.toUpperCase()),t.push(s.priority),t.push(s.address||s.ip),t.push(s.port);let i=s.type;return t.push("typ"),t.push(i),i!=="host"&&s.relatedAddress&&s.relatedPort!==void 0&&(t.push("raddr"),t.push(s.relatedAddress),t.push("rport"),t.push(s.relatedPort)),s.tcpType&&s.protocol.toLowerCase()==="tcp"&&(t.push("tcptype"),t.push(s.tcpType)),(s.usernameFragment||s.ufrag)&&(t.push("ufrag"),t.push(s.usernameFragment||s.ufrag)),"candidate:"+t.join(" ")};it.parseIceOptions=function(s){return s.substring(14).split(" ")};it.parseRtpMap=function(s){let t=s.substring(9).split(" "),e={payloadType:parseInt(t.shift(),10)};return t=t[0].split("/"),e.name=t[0],e.clockRate=parseInt(t[1],10),e.channels=t.length===3?parseInt(t[2],10):1,e.numChannels=e.channels,e};it.writeRtpMap=function(s){let t=s.payloadType;s.preferredPayloadType!==void 0&&(t=s.preferredPayloadType);let e=s.channels||s.numChannels||1;return"a=rtpmap:"+t+" "+s.name+"/"+s.clockRate+(e!==1?"/"+e:"")+`\r
`};it.parseExtmap=function(s){let t=s.substring(9).split(" ");return{id:parseInt(t[0],10),direction:t[0].indexOf("/")>0?t[0].split("/")[1]:"sendrecv",uri:t[1],attributes:t.slice(2).join(" ")}};it.writeExtmap=function(s){return"a=extmap:"+(s.id||s.preferredId)+(s.direction&&s.direction!=="sendrecv"?"/"+s.direction:"")+" "+s.uri+(s.attributes?" "+s.attributes:"")+`\r
`};it.parseFmtp=function(s){let t={},e=s.substring(s.indexOf(" ")+1).split(";");for(let i=0;i<e.length;i++){let[n,...r]=e[i].trim().split("=");t[n.trim()]=r.length?r.join("="):void 0}return t};it.writeFmtp=function(s){let t="",e=s.payloadType;if(s.preferredPayloadType!==void 0&&(e=s.preferredPayloadType),s.parameters&&Object.keys(s.parameters).length){let i=[];Object.keys(s.parameters).forEach(n=>{s.parameters[n]!==void 0?i.push(n+"="+s.parameters[n]):i.push(n)}),t+="a=fmtp:"+e+" "+i.join(";")+`\r
`}return t};it.parseRtcpFb=function(s){let t=s.substring(s.indexOf(" ")+1).split(" ");return{type:t.shift(),parameter:t.join(" ")}};it.writeRtcpFb=function(s){let t="",e=s.payloadType;return s.preferredPayloadType!==void 0&&(e=s.preferredPayloadType),s.rtcpFeedback&&s.rtcpFeedback.length&&s.rtcpFeedback.forEach(i=>{t+="a=rtcp-fb:"+e+" "+i.type+(i.parameter&&i.parameter.length?" "+i.parameter:"")+`\r
`}),t};it.parseSsrcMedia=function(s){let t=s.indexOf(" "),e={ssrc:parseInt(s.substring(7,t),10)},i=s.indexOf(":",t);return i>-1?(e.attribute=s.substring(t+1,i),e.value=s.substring(i+1)):e.attribute=s.substring(t+1),e};it.parseSsrcGroup=function(s){let t=s.substring(13).split(" ");return{semantics:t.shift(),ssrcs:t.map(e=>parseInt(e,10))}};it.getMid=function(s){let t=it.matchPrefix(s,"a=mid:")[0];if(t)return t.substring(6)};it.parseFingerprint=function(s){let t=s.substring(14).split(" ");return{algorithm:t[0].toLowerCase(),value:t[1].toUpperCase()}};it.getDtlsParameters=function(s,t){return{role:"auto",fingerprints:it.matchPrefix(s+t,"a=fingerprint:").map(it.parseFingerprint)}};it.writeDtlsParameters=function(s,t){let e="a=setup:"+t+`\r
`;return s.fingerprints.forEach(i=>{e+="a=fingerprint:"+i.algorithm+" "+i.value+`\r
`}),e};it.parseCryptoLine=function(s){let t=s.substring(9).split(" ");return{tag:parseInt(t[0],10),cryptoSuite:t[1],keyParams:t[2],sessionParams:t.slice(3)}};it.writeCryptoLine=function(s){return"a=crypto:"+s.tag+" "+s.cryptoSuite+" "+(typeof s.keyParams=="object"?it.writeCryptoKeyParams(s.keyParams):s.keyParams)+(s.sessionParams?" "+s.sessionParams.join(" "):"")+`\r
`};it.parseCryptoKeyParams=function(s){if(s.indexOf("inline:")!==0)return null;let t=s.substring(7).split("|");return{keyMethod:"inline",keySalt:t[0],lifeTime:t[1],mkiValue:t[2]?t[2].split(":")[0]:void 0,mkiLength:t[2]?t[2].split(":")[1]:void 0}};it.writeCryptoKeyParams=function(s){return s.keyMethod+":"+s.keySalt+(s.lifeTime?"|"+s.lifeTime:"")+(s.mkiValue&&s.mkiLength?"|"+s.mkiValue+":"+s.mkiLength:"")};it.getCryptoParameters=function(s,t){return it.matchPrefix(s+t,"a=crypto:").map(it.parseCryptoLine)};it.getIceParameters=function(s,t){let e=it.matchPrefix(s+t,"a=ice-ufrag:")[0],i=it.matchPrefix(s+t,"a=ice-pwd:")[0];return e&&i?{usernameFragment:e.substring(12),password:i.substring(10)}:null};it.writeIceParameters=function(s){let t="a=ice-ufrag:"+s.usernameFragment+`\r
a=ice-pwd:`+s.password+`\r
`;return s.iceLite&&(t+=`a=ice-lite\r
`),t};it.parseRtpParameters=function(s){let t={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=it.splitLines(s)[0].split(" ");t.profile=i[2];for(let r=3;r<i.length;r++){let o=i[r],a=it.matchPrefix(s,"a=rtpmap:"+o+" ")[0];if(a){let c=it.parseRtpMap(a),l=it.matchPrefix(s,"a=fmtp:"+o+" ");switch(c.parameters=l.length?it.parseFmtp(l[0]):{},c.rtcpFeedback=it.matchPrefix(s,"a=rtcp-fb:"+o+" ").map(it.parseRtcpFb),t.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":t.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}it.matchPrefix(s,"a=extmap:").forEach(r=>{t.headerExtensions.push(it.parseExtmap(r))});let n=it.matchPrefix(s,"a=rtcp-fb:* ").map(it.parseRtcpFb);return t.codecs.forEach(r=>{n.forEach(o=>{r.rtcpFeedback.find(c=>c.type===o.type&&c.parameter===o.parameter)||r.rtcpFeedback.push(o)})}),t};it.writeRtpDescription=function(s,t){let e="";e+="m="+s+" ",e+=t.codecs.length>0?"9":"0",e+=" "+(t.profile||"UDP/TLS/RTP/SAVPF")+" ",e+=t.codecs.map(n=>n.preferredPayloadType!==void 0?n.preferredPayloadType:n.payloadType).join(" ")+`\r
`,e+=`c=IN IP4 0.0.0.0\r
`,e+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,t.codecs.forEach(n=>{e+=it.writeRtpMap(n),e+=it.writeFmtp(n),e+=it.writeRtcpFb(n)});let i=0;return t.codecs.forEach(n=>{n.maxptime>i&&(i=n.maxptime)}),i>0&&(e+="a=maxptime:"+i+`\r
`),t.headerExtensions&&t.headerExtensions.forEach(n=>{e+=it.writeExtmap(n)}),e};it.parseRtpEncodingParameters=function(s){let t=[],e=it.parseRtpParameters(s),i=e.fecMechanisms.indexOf("RED")!==-1,n=e.fecMechanisms.indexOf("ULPFEC")!==-1,r=it.matchPrefix(s,"a=ssrc:").map(h=>it.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),o=r.length>0&&r[0].ssrc,a,c=it.matchPrefix(s,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(d=>parseInt(d,10)));c.length>0&&c[0].length>1&&c[0][0]===o&&(a=c[0][1]),e.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let u={ssrc:o,codecPayloadType:parseInt(h.parameters.apt,10)};o&&a&&(u.rtx={ssrc:a}),t.push(u),i&&(u=JSON.parse(JSON.stringify(u)),u.fec={ssrc:o,mechanism:n?"red+ulpfec":"red"},t.push(u))}}),t.length===0&&o&&t.push({ssrc:o});let l=it.matchPrefix(s,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,t.forEach(h=>{h.maxBitrate=l})),t};it.parseRtcpParameters=function(s){let t={},e=it.matchPrefix(s,"a=ssrc:").map(r=>it.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];e&&(t.cname=e.value,t.ssrc=e.ssrc);let i=it.matchPrefix(s,"a=rtcp-rsize");t.reducedSize=i.length>0,t.compound=i.length===0;let n=it.matchPrefix(s,"a=rtcp-mux");return t.mux=n.length>0,t};it.writeRtcpParameters=function(s){let t="";return s.reducedSize&&(t+=`a=rtcp-rsize\r
`),s.mux&&(t+=`a=rtcp-mux\r
`),s.ssrc!==void 0&&s.cname&&(t+="a=ssrc:"+s.ssrc+" cname:"+s.cname+`\r
`),t};it.parseMsid=function(s){let t,e=it.matchPrefix(s,"a=msid:");if(e.length===1)return t=e[0].substring(7).split(" "),{stream:t[0],track:t[1]};let i=it.matchPrefix(s,"a=ssrc:").map(n=>it.parseSsrcMedia(n)).filter(n=>n.attribute==="msid");if(i.length>0)return t=i[0].value.split(" "),{stream:t[0],track:t[1]}};it.parseSctpDescription=function(s){let t=it.parseMLine(s),e=it.matchPrefix(s,"a=max-message-size:"),i;e.length>0&&(i=parseInt(e[0].substring(19),10)),isNaN(i)&&(i=65536);let n=it.matchPrefix(s,"a=sctp-port:");if(n.length>0)return{port:parseInt(n[0].substring(12),10),protocol:t.fmt,maxMessageSize:i};let r=it.matchPrefix(s,"a=sctpmap:");if(r.length>0){let o=r[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:i}}};it.writeSctpDescription=function(s,t){let e=[];return s.protocol!=="DTLS/SCTP"?e=["m="+s.kind+" 9 "+s.protocol+" "+t.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+t.port+`\r
`]:e=["m="+s.kind+" 9 "+s.protocol+" "+t.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+t.port+" "+t.protocol+` 65535\r
`],t.maxMessageSize!==void 0&&e.push("a=max-message-size:"+t.maxMessageSize+`\r
`),e.join("")};it.generateSessionId=function(){return Math.random().toString().substr(2,22)};it.writeSessionBoilerplate=function(s,t,e){let i,n=t!==void 0?t:2;return s?i=s:i=it.generateSessionId(),`v=0\r
o=`+(e||"thisisadapterortc")+" "+i+" "+n+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};it.getDirection=function(s,t){let e=it.splitLines(s);for(let i=0;i<e.length;i++)switch(e[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return e[i].substring(2);default:}return t?it.getDirection(t):"sendrecv"};it.getKind=function(s){return it.splitLines(s)[0].split(" ")[0].substring(2)};it.isRejected=function(s){return s.split(" ",2)[1]==="0"};it.parseMLine=function(s){let e=it.splitLines(s)[0].substring(2).split(" ");return{kind:e[0],port:parseInt(e[1],10),protocol:e[2],fmt:e.slice(3).join(" ")}};it.parseOLine=function(s){let e=it.matchPrefix(s,"o=")[0].substring(2).split(" ");return{username:e[0],sessionId:e[1],sessionVersion:parseInt(e[2],10),netType:e[3],addressType:e[4],address:e[5]}};it.isValidSDP=function(s){if(typeof s!="string"||s.length===0)return!1;let t=it.splitLines(s);for(let e=0;e<t.length;e++)if(t[e].length<2||t[e].charAt(1)!=="=")return!1;return!0};typeof bd=="object"&&(bd.exports=it)});var Lf=0,Ch=1,Df=2;var jr=1,Nf=2,er=3,Xn=0,je=1,Te=2,_n=0,Yn=1,Se=2,Rh=3,Ph=4,Ff=5;var gs=100,Of=101,Uf=102,kf=103,Bf=104,zf=200,Vf=201,Hf=202,Gf=203,Ih=204,Lh=205,Wf=206,qf=207,Xf=208,Yf=209,$f=210,Kf=211,jf=212,Zf=213,Jf=214,Aa=0,Ca=1,Ra=2,Ws=3,Pa=4,Ia=5,La=6,Da=7,Dh=0,Qf=1,tp=2,Di=0,Zr=1,Jr=2,Qr=3,to=4,eo=5,io=6,no=7;var Nh=300,vs=301,ir=302,rc=303,oc=304,Na=1e3,Ki=1001,Fa=1002,He=1003,ep=1004;var so=1005;var ui=1006,ac=1007;var Sn=1008;var wi=1009,Fh=1010,Oh=1011,nr=1012,cc=1013,Wi=1014,Ni=1015,De=1016,lc=1017,hc=1018,xs=1020,Uh=35902,kh=35899,Bh=1021,zh=1022,qi=1023,vn=1026,Mn=1027,uc=1028,dc=1029,$n=1030,fc=1031;var pc=1033,ro=33776,oo=33777,ao=33778,co=33779,mc=35840,gc=35841,vc=35842,xc=35843,yc=36196,_c=37492,Sc=37496,Mc=37488,bc=37489,lo=37490,Tc=37491,Ec=37808,wc=37809,Ac=37810,Cc=37811,Rc=37812,Pc=37813,Ic=37814,Lc=37815,Dc=37816,Nc=37817,Fc=37818,Oc=37819,Uc=37820,kc=37821,Bc=36492,zc=36494,Vc=36495,Hc=36283,Gc=36284,ho=36285,Wc=36286;var Ir=2300,Oa=2301,Ta=2302,Sh=2303,Mh=2400,bh=2401,Th=2402;var ip=3200;var Vh=0,np=1,bn="",hi="srgb",Lr="srgb-linear",Dr="linear",re="srgb";var Ea=7680;var sp=519,rp=512,op=513,ap=514,Hh=515,cp=516,lp=517,Gh=518,Wh=519,hp=35044,Tn=35048;var qh="300 es",Ii=2e3,Nr=2001;function _0(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function S0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Fr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function up(){let s=Fr("canvas");return s.style.display="block",s}var nf={},qs=null;function Xh(...s){let t="THREE."+s.shift();qs?qs("log",t,...s):console.log(t,...s)}function dp(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Nt(...s){s=dp(s);let t="THREE."+s.shift();if(qs)qs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Vt(...s){s=dp(s);let t="THREE."+s.shift();if(qs)qs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Pr(...s){let t=s.join(" ");t in nf||(nf[t]=!0,Nt(...s))}function fp(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var pp={[Aa]:Aa,[Ra]:La,[Pa]:Pa,[Ws]:Ia,[Ca]:Ca,[La]:Ra,[Da]:Da,[Ia]:Ws},ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wa=Math.PI/180,Ua=180/Math.PI;function uo(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qe[s&255]+Qe[s>>8&255]+Qe[s>>16&255]+Qe[s>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]).toLowerCase()}function ee(s,t,e){return Math.max(t,Math.min(e,s))}function M0(s,t){return(s%t+t)%t}function Ql(s,t,e){return(1-e)*s+e*t}function mp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Yh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function b0(s,t){if(t.constructor===Float32Array)return s;let e=Yh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function T0(s,t){if(t.constructor===Float32Array)return s;let e=Yh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Jh=class Jh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jh.prototype.isVector2=!0;var Dt=Jh,Ke=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let c=i[n+0],l=i[n+1],h=i[n+2],u=i[n+3],d=r[o+0],f=r[o+1],m=r[o+2],v=r[o+3];if(u!==v||c!==d||l!==f||h!==m){let p=c*d+l*f+h*m+u*v;p<0&&(d=-d,f=-f,m=-m,v=-v,p=-p);let g=1-a;if(p<.9995){let x=Math.acos(p),S=Math.sin(x);g=Math.sin(g*x)/S,a=Math.sin(a*x)/S,c=c*g+d*a,l=l*g+f*a,h=h*g+m*a,u=u*g+v*a}else{c=c*g+d*a,l=l*g+f*a,h=h*g+m*a,u=u*g+v*a;let x=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=x,l*=x,h*=x,u*=x}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],c=i[n+1],l=i[n+2],h=i[n+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*f-l*d,t[e+1]=c*m+h*d+l*u-a*f,t[e+2]=l*m+h*f+a*d-c*u,t[e+3]=h*m-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(n/2),u=a(r/2),d=c(i/2),f=c(n/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-n)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-l)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-n)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+n*l-r*c,this._y=n*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-n*a,this._w=o*h-i*a-n*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Qh=class Qh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*n-a*i),h=2*(a*e-r*n),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=n+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=n*c-r*a,this.y=r*o-i*c,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return th.copy(this).projectOnVector(t),this.sub(th)}reflect(t){return this.sub(th.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Qh.prototype.isVector3=!0;var L=Qh,th=new L,sf=new Ke,tu=class tu{constructor(t,e,i,n,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,c,l)}set(t,e,i,n,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],v=n[0],p=n[3],g=n[6],x=n[1],S=n[4],_=n[7],w=n[2],E=n[5],y=n[8];return r[0]=o*v+a*x+c*w,r[3]=o*p+a*S+c*E,r[6]=o*g+a*_+c*y,r[1]=l*v+h*x+u*w,r[4]=l*p+h*S+u*E,r[7]=l*g+h*_+u*y,r[2]=d*v+f*x+m*w,r[5]=d*p+f*S+m*E,r[8]=d*g+f*_+m*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+n*r*l-n*o*c}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=e*u+i*d+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=u*v,t[1]=(n*l-h*i)*v,t[2]=(a*i-n*o)*v,t[3]=d*v,t[4]=(h*e-n*c)*v,t[5]=(n*r-a*e)*v,t[6]=f*v,t[7]=(i*c-l*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-n*l,n*c,-n*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Pr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(eh.makeScale(t,e)),this}rotate(t){return Pr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(eh.makeRotation(-t)),this}translate(t,e){return Pr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(eh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};tu.prototype.isMatrix3=!0;var Bt=tu,eh=new Bt,rf=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),of=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function E0(){let s={enabled:!0,workingColorSpace:Lr,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===re&&(n.r=gn(n.r),n.g=gn(n.g),n.b=gn(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===re&&(n.r=Gs(n.r),n.g=Gs(n.g),n.b=Gs(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===bn?Dr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Lr]:{primaries:t,whitePoint:i,transfer:Dr,toXYZ:rf,fromXYZ:of,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hi},outputColorSpaceConfig:{drawingBufferColorSpace:hi}},[hi]:{primaries:t,whitePoint:i,transfer:re,toXYZ:rf,fromXYZ:of,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hi}}}),s}var Kt=E0();function gn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Gs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Rs,ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Rs===void 0&&(Rs=Fr("canvas")),Rs.width=t.width,Rs.height=t.height;let n=Rs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Rs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=gn(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gn(e[i]/255)*255):e[i]=gn(e[i]);return{data:e,width:t.width,height:t.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},w0=0,Xs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=uo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(ih(n[o].image)):r.push(ih(n[o]))}else r=ih(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function ih(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ka.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}var A0=0,nh=new L,gi=class s extends ji{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Ki,n=Ki,r=ui,o=Sn,a=qi,c=wi,l=s.DEFAULT_ANISOTROPY,h=bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=uo(),this.name="",this.source=new Xs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nh).x}get height(){return this.source.getSize(nh).y}get depth(){return this.source.getSize(nh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Nt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Na:t.x=t.x-Math.floor(t.x);break;case Ki:t.x=t.x<0?0:1;break;case Fa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Na:t.y=t.y-Math.floor(t.y);break;case Ki:t.y=t.y<0?0:1;break;case Fa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gi.DEFAULT_IMAGE=null;gi.DEFAULT_MAPPING=Nh;gi.DEFAULT_ANISOTROPY=1;var eu=class eu{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],v=c[2],p=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+p)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,_=(f+1)/2,w=(g+1)/2,E=(h+d)/4,y=(u+v)/4,M=(m+p)/4;return S>_&&S>w?S<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(S),n=E/i,r=y/i):_>w?_<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(_),i=E/n,r=M/n):w<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(w),i=y/r,n=M/r),this.set(i,n,r,e),this}let x=Math.sqrt((p-m)*(p-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(p-m)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};eu.prototype.isVector4=!0;var te=eu,Ba=class extends ji{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new te(0,0,t,e),this.scissorTest=!1,this.viewport=new te(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new gi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ui,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Xs(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ae=class extends Ba{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Or=class extends gi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=He,this.minFilter=He,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var za=class extends gi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=He,this.minFilter=He,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var sc=class sc{constructor(t,e,i,n,r,o,a,c,l,h,u,d,f,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,c,l,h,u,d,f,m,v,p)}set(t,e,i,n,r,o,a,c,l,h,u,d,f,m,v,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Ps.setFromMatrixColumn(t,0).length(),r=1/Ps.setFromMatrixColumn(t,1).length(),o=1/Ps.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=m+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,m=l*h,v=l*u;e[0]=d+v*a,e[4]=m*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=v+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,m=l*h,v=l*u;e[0]=d-v*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,v=a*u;e[0]=c*h,e[4]=m*l-f,e[8]=d*l+v,e[1]=c*u,e[5]=v*l+d,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,m=a*c,v=a*l;e[0]=c*h,e[4]=v-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+m,e[10]=d-v*u}else if(t.order==="XZY"){let d=o*c,f=o*l,m=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(C0,t,R0)}lookAt(t,e,i){let n=this.elements;return bi.subVectors(t,e),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),Nn.crossVectors(i,bi),Nn.lengthSq()===0&&(Math.abs(i.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),Nn.crossVectors(i,bi)),Nn.normalize(),jo.crossVectors(bi,Nn),n[0]=Nn.x,n[4]=jo.x,n[8]=bi.x,n[1]=Nn.y,n[5]=jo.y,n[9]=bi.y,n[2]=Nn.z,n[6]=jo.z,n[10]=bi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],v=i[6],p=i[10],g=i[14],x=i[3],S=i[7],_=i[11],w=i[15],E=n[0],y=n[4],M=n[8],P=n[12],A=n[1],I=n[5],F=n[9],U=n[13],R=n[2],z=n[6],V=n[10],B=n[14],et=n[3],q=n[7],J=n[11],tt=n[15];return r[0]=o*E+a*A+c*R+l*et,r[4]=o*y+a*I+c*z+l*q,r[8]=o*M+a*F+c*V+l*J,r[12]=o*P+a*U+c*B+l*tt,r[1]=h*E+u*A+d*R+f*et,r[5]=h*y+u*I+d*z+f*q,r[9]=h*M+u*F+d*V+f*J,r[13]=h*P+u*U+d*B+f*tt,r[2]=m*E+v*A+p*R+g*et,r[6]=m*y+v*I+p*z+g*q,r[10]=m*M+v*F+p*V+g*J,r[14]=m*P+v*U+p*B+g*tt,r[3]=x*E+S*A+_*R+w*et,r[7]=x*y+S*I+_*z+w*q,r[11]=x*M+S*F+_*V+w*J,r[15]=x*P+S*U+_*B+w*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],v=t[7],p=t[11],g=t[15],x=c*f-l*d,S=a*f-l*u,_=a*d-c*u,w=o*f-l*h,E=o*d-c*h,y=o*u-a*h;return e*(v*x-p*S+g*_)-i*(m*x-p*w+g*E)+n*(m*S-v*w+g*y)-r*(m*_-v*E+p*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-i*(r*h-a*c)+n*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],v=t[13],p=t[14],g=t[15],x=e*a-i*o,S=e*c-n*o,_=e*l-r*o,w=i*c-n*a,E=i*l-r*a,y=n*l-r*c,M=h*v-u*m,P=h*p-d*m,A=h*g-f*m,I=u*p-d*v,F=u*g-f*v,U=d*g-f*p,R=x*U-S*F+_*I+w*A-E*P+y*M;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/R;return t[0]=(a*U-c*F+l*I)*z,t[1]=(n*F-i*U-r*I)*z,t[2]=(v*y-p*E+g*w)*z,t[3]=(d*E-u*y-f*w)*z,t[4]=(c*A-o*U-l*P)*z,t[5]=(e*U-n*A+r*P)*z,t[6]=(p*_-m*y-g*S)*z,t[7]=(h*y-d*_+f*S)*z,t[8]=(o*F-a*A+l*M)*z,t[9]=(i*A-e*F-r*M)*z,t[10]=(m*E-v*_+g*x)*z,t[11]=(u*_-h*E-f*x)*z,t[12]=(a*P-o*I-c*M)*z,t[13]=(e*I-i*P+n*M)*z,t[14]=(v*S-m*w-p*x)*z,t[15]=(h*w-u*S+d*x)*z,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-n*c,l*c+n*a,0,l*a+n*c,h*a+i,h*c-n*o,0,l*c-n*a,h*c+n*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,v=o*h,p=o*u,g=a*u,x=c*l,S=c*h,_=c*u,w=i.x,E=i.y,y=i.z;return n[0]=(1-(v+g))*w,n[1]=(f+_)*w,n[2]=(m-S)*w,n[3]=0,n[4]=(f-_)*E,n[5]=(1-(d+g))*E,n[6]=(p+x)*E,n[7]=0,n[8]=(m+S)*y,n[9]=(p-x)*y,n[10]=(1-(d+v))*y,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Ps.set(n[0],n[1],n[2]).length(),a=Ps.set(n[4],n[5],n[6]).length(),c=Ps.set(n[8],n[9],n[10]).length();r<0&&(o=-o),Bi.copy(this);let l=1/o,h=1/a,u=1/c;return Bi.elements[0]*=l,Bi.elements[1]*=l,Bi.elements[2]*=l,Bi.elements[4]*=h,Bi.elements[5]*=h,Bi.elements[6]*=h,Bi.elements[8]*=u,Bi.elements[9]*=u,Bi.elements[10]*=u,e.setFromRotationMatrix(Bi),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,n,r,o,a=Ii,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),m,v;if(c)m=r/(o-r),v=o*r/(o-r);else if(a===Ii)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Nr)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Ii,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),m,v;if(c)m=1/(o-r),v=o/(o-r);else if(a===Ii)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===Nr)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};sc.prototype.isMatrix4=!0;var jt=sc,Ps=new L,Bi=new jt,C0=new L(0,0,0),R0=new L(1,1,1),Nn=new L,jo=new L,bi=new L,af=new jt,cf=new Ke,Li=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],c=n[1],l=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return af.makeRotationFromQuaternion(t),this.setFromRotationMatrix(af,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cf.setFromEuler(this),this.setFromQuaternion(cf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";var Ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},P0=0,lf=new L,Is=new Ke,hn=new jt,Zo=new L,br=new L,I0=new L,L0=new Ke,hf=new L(1,0,0),uf=new L(0,1,0),df=new L(0,0,1),ff={type:"added"},D0={type:"removed"},Ls={type:"childadded",child:null},sh={type:"childremoved",child:null},vi=class s extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=uo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new Li,i=new Ke,n=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new jt},normalMatrix:{value:new Bt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.multiply(Is),this}rotateOnWorldAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.premultiply(Is),this}rotateX(t){return this.rotateOnAxis(hf,t)}rotateY(t){return this.rotateOnAxis(uf,t)}rotateZ(t){return this.rotateOnAxis(df,t)}translateOnAxis(t,e){return lf.copy(t).applyQuaternion(this.quaternion),this.position.add(lf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hf,t)}translateY(t){return this.translateOnAxis(uf,t)}translateZ(t){return this.translateOnAxis(df,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Zo.copy(t):Zo.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(br,Zo,this.up):hn.lookAt(Zo,br,this.up),this.quaternion.setFromRotationMatrix(hn),n&&(hn.extractRotation(n.matrixWorld),Is.setFromRotationMatrix(hn),this.quaternion.premultiply(Is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ff),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(D0),sh.child=t,this.dispatchEvent(sh),sh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ff),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,t,I0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,L0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];n.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};vi.DEFAULT_UP=new L(0,1,0);vi.DEFAULT_MATRIX_AUTO_UPDATE=!0;vi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ve=class extends vi{constructor(){super(),this.isGroup=!0,this.type="Group"}},N0={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,i),g=this._getHandJoint(l,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(N0)))}return a!==null&&(a.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ve;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},gp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Jo={h:0,s:0,l:0};function rh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var st=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Kt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Kt.workingColorSpace){if(t=M0(t,1),e=ee(e,0,1),i=ee(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=rh(o,r,t+1/3),this.g=rh(o,r,t),this.b=rh(o,r,t-1/3)}return Kt.colorSpaceToWorking(this,n),this}setStyle(t,e=hi){function i(r){r!==void 0&&parseFloat(r)<1&&Nt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Nt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hi){let i=gp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gn(t.r),this.g=gn(t.g),this.b=gn(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hi){return Kt.workingToColorSpace(ti.copy(this),t),Math.round(ee(ti.r*255,0,255))*65536+Math.round(ee(ti.g*255,0,255))*256+Math.round(ee(ti.b*255,0,255))}getHexString(t=hi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(ti.copy(this),e);let i=ti.r,n=ti.g,r=ti.b,o=Math.max(i,n,r),a=Math.min(i,n,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(n-r)/u+(n<r?6:0);break;case n:c=(r-i)/u+2;break;case r:c=(i-n)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(ti.copy(this),e),t.r=ti.r,t.g=ti.g,t.b=ti.b,t}getStyle(t=hi){Kt.workingToColorSpace(ti.copy(this),t);let e=ti.r,i=ti.g,n=ti.b;return t!==hi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Fn),this.setHSL(Fn.h+t,Fn.s+e,Fn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Fn),t.getHSL(Jo);let i=Ql(Fn.h,Jo.h,e),n=Ql(Fn.s,Jo.s,e),r=Ql(Fn.l,Jo.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ti=new st;st.NAMES=gp;var kr=class extends vi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},zi=new L,un=new L,oh=new L,dn=new L,Ds=new L,Ns=new L,pf=new L,ah=new L,ch=new L,lh=new L,hh=new te,uh=new te,dh=new te,mn=class s{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),zi.subVectors(t,e),n.cross(zi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){zi.subVectors(n,e),un.subVectors(i,e),oh.subVectors(t,e);let o=zi.dot(zi),a=zi.dot(un),c=zi.dot(oh),l=un.dot(un),h=un.dot(oh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,dn)===null?!1:dn.x>=0&&dn.y>=0&&dn.x+dn.y<=1}static getInterpolation(t,e,i,n,r,o,a,c){return this.getBarycoord(t,e,i,n,dn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,dn.x),c.addScaledVector(o,dn.y),c.addScaledVector(a,dn.z),c)}static getInterpolatedAttribute(t,e,i,n,r,o){return hh.setScalar(0),uh.setScalar(0),dh.setScalar(0),hh.fromBufferAttribute(t,e),uh.fromBufferAttribute(t,i),dh.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(hh,r.x),o.addScaledVector(uh,r.y),o.addScaledVector(dh,r.z),o}static isFrontFacing(t,e,i,n){return zi.subVectors(i,e),un.subVectors(t,e),zi.cross(un).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zi.subVectors(this.c,this.b),un.subVectors(this.a,this.b),zi.cross(un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;Ds.subVectors(n,i),Ns.subVectors(r,i),ah.subVectors(t,i);let c=Ds.dot(ah),l=Ns.dot(ah);if(c<=0&&l<=0)return e.copy(i);ch.subVectors(t,n);let h=Ds.dot(ch),u=Ns.dot(ch);if(h>=0&&u<=h)return e.copy(n);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(i).addScaledVector(Ds,o);lh.subVectors(t,r);let f=Ds.dot(lh),m=Ns.dot(lh);if(m>=0&&f<=m)return e.copy(r);let v=f*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(i).addScaledVector(Ns,a);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return pf.subVectors(r,n),a=(u-h)/(u-h+(f-m)),e.copy(n).addScaledVector(pf,a);let g=1/(p+v+d);return o=v*g,a=d*g,e.copy(i).addScaledVector(Ds,o).addScaledVector(Ns,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zi=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Vi):Vi.fromBufferAttribute(r,o),Vi.applyMatrix4(t.matrixWorld),this.expandByPoint(Vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qo.copy(i.boundingBox)),Qo.applyMatrix4(t.matrixWorld),this.union(Qo)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vi),Vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Tr),ta.subVectors(this.max,Tr),Fs.subVectors(t.a,Tr),Os.subVectors(t.b,Tr),Us.subVectors(t.c,Tr),On.subVectors(Os,Fs),Un.subVectors(Us,Os),rs.subVectors(Fs,Us);let e=[0,-On.z,On.y,0,-Un.z,Un.y,0,-rs.z,rs.y,On.z,0,-On.x,Un.z,0,-Un.x,rs.z,0,-rs.x,-On.y,On.x,0,-Un.y,Un.x,0,-rs.y,rs.x,0];return!fh(e,Fs,Os,Us,ta)||(e=[1,0,0,0,1,0,0,0,1],!fh(e,Fs,Os,Us,ta))?!1:(ea.crossVectors(On,Un),e=[ea.x,ea.y,ea.z],fh(e,Fs,Os,Us,ta))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fn=[new L,new L,new L,new L,new L,new L,new L,new L],Vi=new L,Qo=new Zi,Fs=new L,Os=new L,Us=new L,On=new L,Un=new L,rs=new L,Tr=new L,ta=new L,ea=new L,os=new L;function fh(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){os.fromArray(s,r);let a=n.x*Math.abs(os.x)+n.y*Math.abs(os.y)+n.z*Math.abs(os.z),c=t.dot(os),l=e.dot(os),h=i.dot(os);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ie=new L,ia=new Dt,F0=0,ge=class extends ji{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:F0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=hp,this.updateRanges=[],this.gpuType=Ni,this.version=0,this._normalizationScale=t!==void 0?Yh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ia.fromBufferAttribute(this,e),ia.applyMatrix3(t),this.setXY(e,ia.x,ia.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):b0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):T0(t,this.array)}};var Br=class extends ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ls=class extends ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var kt=class extends ge{constructor(t,e,i){super(new Float32Array(t),e,i)}},O0=new Zi,Er=new L,ph=new L,Ji=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):O0.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Er.subVectors(t,this.center);let e=Er.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Er,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ph.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Er.copy(t.center).add(ph)),this.expandByPoint(Er.copy(t.center).sub(ph))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},U0=0,Pi=new jt,mh=new vi,ks=new L,Ti=new Zi,wr=new Zi,ze=new L,ie=class s extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=uo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_0(t)?ls:Br)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Bt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pi.makeRotationFromQuaternion(t),this.applyMatrix4(Pi),this}rotateX(t){return Pi.makeRotationX(t),this.applyMatrix4(Pi),this}rotateY(t){return Pi.makeRotationY(t),this.applyMatrix4(Pi),this}rotateZ(t){return Pi.makeRotationZ(t),this.applyMatrix4(Pi),this}translate(t,e,i){return Pi.makeTranslation(t,e,i),this.applyMatrix4(Pi),this}scale(t,e,i){return Pi.makeScale(t,e,i),this.applyMatrix4(Pi),this}lookAt(t){return mh.lookAt(t),mh.updateMatrix(),this.applyMatrix4(mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new kt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Ti.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,Ti.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(Ti.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];wr.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(Ti.min,wr.min),Ti.expandByPoint(ze),ze.addVectors(Ti.max,wr.max),Ti.expandByPoint(ze)):(Ti.expandByPoint(wr.min),Ti.expandByPoint(wr.max))}Ti.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)ze.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(ze));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ze.fromBufferAttribute(a,l),c&&(ks.fromBufferAttribute(t,l),ze.add(ks)),n=Math.max(n,i.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ge(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new L,c[P]=new L;let h=new L,u=new L,d=new L,f=new Dt,m=new Dt,v=new Dt,p=new L,g=new L;function x(P,A,I){l[P]=l[A]=l[I]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,I),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,A),v.fromBufferAttribute(r,I),u.sub(h),d.sub(h),m.sub(f),v.sub(f);let F=1/(m.x*v.y-v.x*m.y);isFinite(F)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(F),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(F),a[P].add(p),a[A].add(p),a[I].add(p),c[P].add(g),c[A].add(g),c[I].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,A=S.length;P<A;++P){let I=S[P],F=I.start,U=I.count;for(let R=F,z=F+U;R<z;R+=3)x(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let _=new L,w=new L,E=new L,y=new L;function M(P){E.fromBufferAttribute(n,P),y.copy(E);let A=a[P];_.copy(A),_.sub(E.multiplyScalar(E.dot(A))).normalize(),w.crossVectors(y,A);let F=w.dot(c[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,F)}for(let P=0,A=i.count;P<A;++P)l[P]&&M(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);n.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let g=0;g<h;g++)d[m++]=l[f++]}return new ge(d,h,u)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let c=n[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let n={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(n[c]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var gh=new L,k0=new L,B0=new Bt,Hi=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=gh.subVectors(i,e).cross(k0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(gh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||B0.getNormalMatrix(t),n=this.coplanarPoint(gh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},z0=0,xn=class extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=uo(),this.name="",this.type="Material",this.blending=Yn,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ih,this.blendDst=Lh,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ea,this.stencilZFail=Ea,this.stencilZPass=Ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Nt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Nt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new st().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Hi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Dt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var pn=new L,vh=new L,na=new L,sa=new L,$s=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pn.copy(this.origin).addScaledVector(this.direction,e),pn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){vh.copy(t).add(e).multiplyScalar(.5),na.copy(e).sub(t).normalize(),sa.copy(this.origin).sub(vh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(na),a=sa.dot(this.direction),c=-sa.dot(na),l=sa.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(vh).addScaledVector(na,d),f}intersectSphere(t,e){if(t.radius<0)return null;pn.subVectors(t.center,this.origin);let i=pn.dot(this.direction),n=pn.dot(pn)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,n=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,n=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||a>n)||((a>i||i!==i)&&(i=a),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,pn)!==null}intersectTriangle(t,e,i,n,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,m=e.x-o.x,v=e.y-o.y,p=e.z-o.z,g=i.x-o.x,x=i.y-o.y,S=i.z-o.z,_=Math.abs(c),w=Math.abs(l),E=Math.abs(h),y,M,P,A,I,F,U,R,z,V,B,et;if(_>=w&&_>=E?(P=c,F=u,z=m,et=g,c>=0?(y=l,M=h,A=d,I=f,U=v,R=p,V=x,B=S):(y=h,M=l,A=f,I=d,U=p,R=v,V=S,B=x)):w>=E?(P=l,F=d,z=v,et=x,l>=0?(y=h,M=c,A=f,I=u,U=p,R=m,V=S,B=g):(y=c,M=h,A=u,I=f,U=m,R=p,V=g,B=S)):(P=h,F=f,z=p,et=S,h>=0?(y=c,M=l,A=u,I=d,U=m,R=v,V=g,B=x):(y=l,M=c,A=d,I=u,U=v,R=m,V=x,B=g)),P===0)return null;let q=y/P,J=M/P,tt=1/P,_t=A-q*F,Ut=I-J*F,$=U-q*z,at=R-J*z,St=V-q*et,Rt=B-J*et,gt=St*at-Rt*$,wt=_t*Rt-Ut*St,ye=$*Ut-at*_t;if(n){if(gt<0||wt<0||ye<0)return null}else if((gt<0||wt<0||ye<0)&&(gt>0||wt>0||ye>0))return null;let Lt=gt+wt+ye;if(Lt===0)return null;let se=tt*(gt*F+wt*z+ye*et);return(Lt>0?se<0:se>0)?null:this.at(se/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qi=class extends xn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},mf=new jt,as=new $s,ra=new Ji,gf=new L,oa=new L,aa=new L,ca=new L,xh=new L,la=new L,vf=new L,ha=new L,Zt=class extends vi{constructor(t=new ie,e=new Qi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){la.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(xh.fromBufferAttribute(u,t),o?la.addScaledVector(xh,h):la.addScaledVector(xh.sub(e),h))}e.add(la)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ra.copy(i.boundingSphere),ra.applyMatrix4(r),as.copy(t.ray).recast(t.near),!(ra.containsPoint(as.origin)===!1&&(as.intersectSphere(ra,gf)===null||as.origin.distanceToSquared(gf)>(t.far-t.near)**2))&&(mf.copy(r).invert(),as.copy(t.ray).applyMatrix4(mf),!(i.boundingBox!==null&&as.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){let p=d[m],g=o[p.materialIndex],x=Math.max(p.start,f.start),S=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=x,w=S;_<w;_+=3){let E=a.getX(_),y=a.getX(_+1),M=a.getX(_+2);n=ua(this,g,t,i,l,h,u,E,y,M),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){let x=a.getX(p),S=a.getX(p+1),_=a.getX(p+2);n=ua(this,o,t,i,l,h,u,x,S,_),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){let p=d[m],g=o[p.materialIndex],x=Math.max(p.start,f.start),S=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let _=x,w=S;_<w;_+=3){let E=_,y=_+1,M=_+2;n=ua(this,g,t,i,l,h,u,E,y,M),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){let x=p,S=p+1,_=p+2;n=ua(this,o,t,i,l,h,u,x,S,_),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};function V0(s,t,e,i,n,r,o,a){let c;if(t.side===je?c=i.intersectTriangle(o,r,n,!0,a):c=i.intersectTriangle(n,r,o,t.side===Xn,a),c===null)return null;ha.copy(a),ha.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(ha);return l<e.near||l>e.far?null:{distance:l,point:ha.clone(),object:s}}function ua(s,t,e,i,n,r,o,a,c,l){s.getVertexPosition(a,oa),s.getVertexPosition(c,aa),s.getVertexPosition(l,ca);let h=V0(s,t,e,i,oa,aa,ca,vf);if(h){let u=new L;mn.getBarycoord(vf,oa,aa,ca,u),n&&(h.uv=mn.getInterpolatedAttribute(n,a,c,l,u,new Dt)),r&&(h.uv1=mn.getInterpolatedAttribute(r,a,c,l,u,new Dt)),o&&(h.normal=mn.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new L,materialIndex:0};mn.getNormal(oa,aa,ca,d.normal),h.face=d,h.barycoord=u}return h}var zr=class extends gi{constructor(t=null,e=1,i=1,n,r,o,a,c,l=He,h=He,u,d){super(null,o,a,c,l,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bn=class extends ge{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Bs=new jt,xf=new jt,da=[],yf=new Zi,H0=new jt,Ar=new Zt,Cr=new Ji,hs=class extends Zt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,H0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Bs),yf.copy(t.boundingBox).applyMatrix4(Bs),this.boundingBox.union(yf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Bs),Cr.copy(t.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(Cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Ar.geometry=this.geometry,Ar.material=this.material,Ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cr.copy(this.boundingSphere),Cr.applyMatrix4(i),t.ray.intersectsSphere(Cr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Bs),xf.multiplyMatrices(i,Bs),Ar.matrixWorld=xf,Ar.raycast(t,da);for(let o=0,a=da.length;o<a;o++){let c=da[o];c.instanceId=r,c.object=this,e.push(c)}da.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Bn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new zr(new Float32Array(n*this.count),n,this.count,uc,Ni));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=n*t;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cs=new Ji,G0=new Dt(.5,.5),fa=new L,us=class{constructor(t=new Hi,e=new Hi,i=new Hi,n=new Hi,r=new Hi,o=new Hi){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ii,i=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],v=r[9],p=r[10],g=r[11],x=r[12],S=r[13],_=r[14],w=r[15];if(n[0].setComponents(l-o,f-h,g-m,w-x).normalize(),n[1].setComponents(l+o,f+h,g+m,w+x).normalize(),n[2].setComponents(l+a,f+u,g+v,w+S).normalize(),n[3].setComponents(l-a,f-u,g-v,w-S).normalize(),i)n[4].setComponents(c,d,p,_).normalize(),n[5].setComponents(l-c,f-d,g-p,w-_).normalize();else if(n[4].setComponents(l-c,f-d,g-p,w-_).normalize(),e===Ii)n[5].setComponents(l+c,f+d,g+p,w+_).normalize();else if(e===Nr)n[5].setComponents(c,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(t){cs.center.set(0,0,0);let e=G0.distanceTo(t.center);return cs.radius=.7071067811865476+e,cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(fa.x=n.normal.x>0?t.max.x:t.min.x,fa.y=n.normal.y>0?t.max.y:t.min.y,fa.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(fa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_f=new jt,Va=class s{constructor(){this.coordinateSystem=Ii,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];_f.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new us),i[n].setFromProjectionMatrix(_f,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new us),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Ks=class extends xn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ha=new L,Ga=new L,Sf=new jt,Rr=new $s,pa=new Ji,yh=new L,Mf=new L,js=class extends vi{constructor(t=new ie,e=new Ks){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)Ha.fromBufferAttribute(e,n-1),Ga.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Ha.distanceTo(Ga);t.setAttribute("lineDistance",new kt(i,1))}else Nt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pa.copy(i.boundingSphere),pa.applyMatrix4(n),pa.radius+=r,t.ray.intersectsSphere(pa)===!1)return;Sf.copy(n).invert(),Rr.copy(t.ray).applyMatrix4(Sf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=f,p=m-1;v<p;v+=l){let g=h.getX(v),x=h.getX(v+1),S=ma(this,t,Rr,c,g,x,v);S&&e.push(S)}if(this.isLineLoop){let v=h.getX(m-1),p=h.getX(f),g=ma(this,t,Rr,c,v,p,m-1);g&&e.push(g)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let v=f,p=m-1;v<p;v+=l){let g=ma(this,t,Rr,c,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){let v=ma(this,t,Rr,c,m-1,f,m-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ma(s,t,e,i,n,r,o){let a=s.geometry.attributes.position;if(Ha.fromBufferAttribute(a,n),Ga.fromBufferAttribute(a,r),e.distanceSqToSegment(Ha,Ga,yh,Mf)>i)return;yh.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(yh);if(!(l<t.near||l>t.far))return{distance:l,point:Mf.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var bf=new L,Tf=new L,zn=class extends js{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)bf.fromBufferAttribute(e,n),Tf.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+bf.distanceTo(Tf);t.setAttribute("lineDistance",new kt(i,1))}else Nt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Wa=class extends xn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ef=new jt,Eh=new $s,ga=new Ji,va=new L,ds=class extends vi{constructor(t=new ie,e=new Wa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ga.copy(i.boundingSphere),ga.applyMatrix4(n),ga.radius+=r,t.ray.intersectsSphere(ga)===!1)return;Ef.copy(n).invert(),Eh.copy(t.ray).applyMatrix4(Ef);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,v=f;m<v;m++){let p=l.getX(m);va.fromBufferAttribute(u,p),wf(va,p,c,n,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,v=f;m<v;m++)va.fromBufferAttribute(u,m),wf(va,m,c,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wf(s,t,e,i,n,r,o){let a=Eh.distanceSqToPoint(s);if(a<e){let c=new L;Eh.closestPointToPoint(s,c),c.applyMatrix4(i);let l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Vr=class extends gi{constructor(t=[],e=vs,i,n,r,o,a,c,l,h){super(t,e,i,n,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var yn=class extends gi{constructor(t,e,i=Wi,n,r,o,a=He,c=He,l,h=vn,u=1){if(h!==vn&&h!==Mn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Hr=class extends yn{constructor(t,e=Wi,i=vs,n,r,o=He,a=He,c,l=vn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Gr=class extends gi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ge=class s extends ie{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,n,o,2),m("x","z","y",1,-1,t,i,-e,n,o,3),m("x","y","z",1,-1,t,e,i,n,r,4),m("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2));function m(v,p,g,x,S,_,w,E,y,M,P){let A=_/y,I=w/M,F=_/2,U=w/2,R=E/2,z=y+1,V=M+1,B=0,et=0,q=new L;for(let J=0;J<V;J++){let tt=J*I-U;for(let _t=0;_t<z;_t++){let Ut=_t*A-F;q[v]=Ut*x,q[p]=tt*S,q[g]=R,l.push(q.x,q.y,q.z),q[v]=0,q[p]=0,q[g]=E>0?1:-1,h.push(q.x,q.y,q.z),u.push(_t/y),u.push(1-J/M),B+=1}}for(let J=0;J<M;J++)for(let tt=0;tt<y;tt++){let _t=d+tt+z*J,Ut=d+tt+z*(J+1),$=d+(tt+1)+z*(J+1),at=d+(tt+1)+z*J;c.push(_t,Ut,at),c.push(Ut,$,at),et+=6}a.addGroup(f,et,P),f+=et,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Vn=class s extends ie{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,v=[],p=i/2,g=0;x(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(d,3)),this.setAttribute("uv",new kt(f,2));function x(){let _=new L,w=new L,E=0,y=(e-t)/i;for(let M=0;M<=r;M++){let P=[],A=M/r,I=A*(e-t)+t;for(let F=0;F<=n;F++){let U=F/n,R=U*c+a,z=Math.sin(R),V=Math.cos(R);w.x=I*z,w.y=-A*i+p,w.z=I*V,u.push(w.x,w.y,w.z),_.set(z,y,V).normalize(),d.push(_.x,_.y,_.z),f.push(U,1-A),P.push(m++)}v.push(P)}for(let M=0;M<n;M++)for(let P=0;P<r;P++){let A=v[P][M],I=v[P+1][M],F=v[P+1][M+1],U=v[P][M+1];(t>0||P!==0)&&(h.push(A,I,U),E+=3),(e>0||P!==r-1)&&(h.push(I,F,U),E+=3)}l.addGroup(g,E,0),g+=E}function S(_){let w=m,E=new Dt,y=new L,M=0,P=_===!0?t:e,A=_===!0?1:-1;for(let F=1;F<=n;F++)u.push(0,p*A,0),d.push(0,A,0),f.push(.5,.5),m++;let I=m;for(let F=0;F<=n;F++){let R=F/n*c+a,z=Math.cos(R),V=Math.sin(R);y.x=P*V,y.y=p*A,y.z=P*z,u.push(y.x,y.y,y.z),d.push(0,A,0),E.x=z*.5+.5,E.y=V*.5*A+.5,f.push(E.x,E.y),m++}for(let F=0;F<n;F++){let U=w+F,R=I+F;_===!0?h.push(R,R+1,U):h.push(R+1,R,U),M+=3}l.addGroup(g,M,_===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Hn=class s extends Vn{constructor(t=1,e=1,i=32,n=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zs=class s extends ie{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],o=[];a(n),l(i),h(),this.setAttribute("position",new kt(r,3)),this.setAttribute("normal",new kt(r.slice(),3)),this.setAttribute("uv",new kt(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let S=new L,_=new L,w=new L;for(let E=0;E<e.length;E+=3)f(e[E+0],S),f(e[E+1],_),f(e[E+2],w),c(S,_,w,x)}function c(x,S,_,w){let E=w+1,y=[];for(let M=0;M<=E;M++){y[M]=[];let P=x.clone().lerp(_,M/E),A=S.clone().lerp(_,M/E),I=E-M;for(let F=0;F<=I;F++)F===0&&M===E?y[M][F]=P:y[M][F]=P.clone().lerp(A,F/I)}for(let M=0;M<E;M++)for(let P=0;P<2*(E-M)-1;P++){let A=Math.floor(P/2);P%2===0?(d(y[M][A+1]),d(y[M+1][A]),d(y[M][A])):(d(y[M][A+1]),d(y[M+1][A+1]),d(y[M+1][A]))}}function l(x){let S=new L;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(x),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function h(){let x=new L;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];let _=p(x)/2/Math.PI+.5,w=g(x)/Math.PI+.5;o.push(_,1-w)}m(),u()}function u(){for(let x=0;x<o.length;x+=6){let S=o[x+0],_=o[x+2],w=o[x+4],E=Math.max(S,_,w),y=Math.min(S,_,w);E>.9&&y<.1&&(S<.2&&(o[x+0]+=1),_<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,S){let _=x*3;S.x=t[_+0],S.y=t[_+1],S.z=t[_+2]}function m(){let x=new L,S=new L,_=new L,w=new L,E=new Dt,y=new Dt,M=new Dt;for(let P=0,A=0;P<r.length;P+=9,A+=6){x.set(r[P+0],r[P+1],r[P+2]),S.set(r[P+3],r[P+4],r[P+5]),_.set(r[P+6],r[P+7],r[P+8]),E.set(o[A+0],o[A+1]),y.set(o[A+2],o[A+3]),M.set(o[A+4],o[A+5]),w.copy(x).add(S).add(_).divideScalar(3);let I=p(w);v(E,A+0,x,I),v(y,A+2,S,I),v(M,A+4,_,I)}}function v(x,S,_,w){w<0&&x.x===1&&(o[S]=x.x-1),_.x===0&&_.z===0&&(o[S]=w/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},Wr=class s extends Zs{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},xa=new L,ya=new L,_h=new L,_a=new mn,qr=class extends ie{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let n=Math.pow(10,4),r=Math.cos(wa*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:v,b:p,c:g}=_a;if(v.fromBufferAttribute(a,l[0]),p.fromBufferAttribute(a,l[1]),g.fromBufferAttribute(a,l[2]),_a.getNormal(_h),u[0]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,u[1]=`${Math.round(p.x*n)},${Math.round(p.y*n)},${Math.round(p.z*n)}`,u[2]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let x=0;x<3;x++){let S=(x+1)%3,_=u[x],w=u[S],E=_a[h[x]],y=_a[h[S]],M=`${_}_${w}`,P=`${w}_${_}`,A=d.get(P);A?(_h.dot(A.normal)<=r&&(f.push(E.x,E.y,E.z),f.push(y.x,y.y,y.z)),d.set(P,null)):d.has(M)||d.set(M,{index0:l[x],index1:l[S],normal:_h.clone()})}}for(let m of d.values())if(m){let{index0:v,index1:p}=m;xa.fromBufferAttribute(a,v),ya.fromBufferAttribute(a,p),f.push(xa.x,xa.y,xa.z),f.push(ya.x,ya.y,ya.z)}this.setAttribute("position",new kt(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var Gi=class s extends Zs{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var fs=class s extends Zs{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},tn=class s extends ie{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(n),l=a+1,h=c+1,u=t/a,d=e/c,f=[],m=[],v=[],p=[];for(let g=0;g<h;g++){let x=g*d-o;for(let S=0;S<l;S++){let _=S*u-r;m.push(_,-x,0),v.push(0,0,1),p.push(S/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let x=0;x<a;x++){let S=x+l*g,_=x+l*(g+1),w=x+1+l*(g+1),E=x+1+l*g;f.push(S,_,E),f.push(_,w,E)}this.setIndex(f),this.setAttribute("position",new kt(m,3)),this.setAttribute("normal",new kt(v,3)),this.setAttribute("uv",new kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Xr=class s extends ie{constructor(t=.5,e=1,i=32,n=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/n,f=new L,m=new Dt;for(let v=0;v<=n;v++){for(let p=0;p<=i;p++){let g=r+p/i*o;f.x=u*Math.cos(g),f.y=u*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let v=0;v<n;v++){let p=v*(i+1);for(let g=0;g<i;g++){let x=g+p,S=x,_=x+i+1,w=x+i+2,E=x+1;a.push(S,_,E),a.push(_,w,E)}}this.setIndex(a),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(l,3)),this.setAttribute("uv",new kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ps=class s extends ie{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new L,d=new L,f=[],m=[],v=[],p=[];for(let g=0;g<=i;g++){let x=[],S=g/i,_=o+S*a,w=t*Math.cos(_),E=Math.sqrt(t*t-w*w),y=0;g===0&&o===0?y=.5/e:g===i&&c===Math.PI&&(y=-.5/e);for(let M=0;M<=e;M++){let P=M/e,A=n+P*r;u.x=-E*Math.cos(A),u.y=w,u.z=E*Math.sin(A),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(P+y,1-S),x.push(l++)}h.push(x)}for(let g=0;g<i;g++)for(let x=0;x<e;x++){let S=h[g][x+1],_=h[g][x],w=h[g+1][x],E=h[g+1][x+1];(g!==0||o>0)&&f.push(S,_,E),(g!==i-1||c<Math.PI)&&f.push(_,w,E)}this.setIndex(f),this.setAttribute("position",new kt(m,3)),this.setAttribute("normal",new kt(v,3)),this.setAttribute("uv",new kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ms=class s extends ie{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),n=Math.floor(n);let c=[],l=[],h=[],u=[],d=new L,f=new L,m=new L;for(let v=0;v<=i;v++){let p=o+v/i*a;for(let g=0;g<=n;g++){let x=g/n*r;f.x=(t+e*Math.cos(p))*Math.cos(x),f.y=(t+e*Math.cos(p))*Math.sin(x),f.z=e*Math.sin(p),l.push(f.x,f.y,f.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(g/n),u.push(v/i)}}for(let v=1;v<=i;v++)for(let p=1;p<=n;p++){let g=(n+1)*v+p-1,x=(n+1)*(v-1)+p-1,S=(n+1)*(v-1)+p,_=(n+1)*v+p;c.push(g,x,_),c.push(x,S,_)}this.setIndex(c),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ys(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Af(n))n.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Af(n[0])){let r=[];for(let o=0,a=n.length;o<a;o++)r[o]=n[o].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function ii(s){let t={};for(let e=0;e<s.length;e++){let i=ys(s[e]);for(let n in i)t[n]=i[n]}return t}function Af(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function W0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function $h(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var Xi={clone:ys,merge:ii},q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,X0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ht=class extends xn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=q0,this.fragmentShader=X0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ys(t.uniforms),this.uniformsGroups=W0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new st().setHex(n.value);break;case"v2":this.uniforms[i].value=new Dt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new L().fromArray(n.value);break;case"v4":this.uniforms[i].value=new te().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Bt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new jt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Js=class extends Ht{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var qa=class extends xn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xa=class extends xn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function zs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Sa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Gn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ya=class extends Gn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mh,endingEnd:Mh}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],c=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case bh:r=t,a=2*e-i;break;case Th:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case bh:o=t,c=2*i-e;break;case Th:o=1,c=i+n[1]-n[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-e)/(n-e),v=m*m,p=v*m,g=-d*p+2*d*v-d*m,x=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*m+1,S=(-1-f)*p+(1.5+f)*v+.5*m,_=f*p-f*v;for(let w=0;w!==a;++w)r[w]=g*o[h+w]+x*o[l+w]+S*o[c+w]+_*o[u+w];return r}},$a=class extends Gn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Ka=class extends Gn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},ja=class extends Gn{interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-e)/(n-e),v=1-m;for(let p=0;p!==a;++p)r[p]=o[l+p]*v+o[c+p]*m;return r}let d=a*2,f=t-1;for(let m=0;m!==a;++m){let v=o[l+m],p=o[c+m],g=f*d+m*2,x=u[g],S=u[g+1],_=t*d+m*2,w=h[_],E=h[_+1],y=$0(i,e,x,w,n);r[m]=vp(y,v,S,E,p)}return r}};function vp(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Y0(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function $0(s,t,e,i,n){let r=(s-t)/(n-t);for(let o=0;o<8;o++){let a=vp(r,t,e,i,n)-s;if(Math.abs(a)<1e-10)break;let c=Y0(r,t,e,i,n);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Ei=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zs(e,this.TimeBufferType),this.values=zs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:zs(t.times,Array),values:zs(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Sa(t.settings)&&(i.settings={inTangents:zs(t.settings.inTangents,Array),outTangents:zs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ja(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ir:e=this.InterpolantFactoryMethodDiscrete;break;case Oa:e=this.InterpolantFactoryMethodLinear;break;case Ta:e=this.InterpolantFactoryMethodSmooth;break;case Sh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Nt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ir;case this.InterpolantFactoryMethodLinear:return Oa;case this.InterpolantFactoryMethodSmooth:return Ta;case this.InterpolantFactoryMethodBezier:return Sh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Sa(this.settings)&&(Cf(this.settings.inTangents,t),Cf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Sa(this.settings)&&(Rf(this.settings.inTangents,t),Rf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Vt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Vt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Vt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Vt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(n!==void 0&&S0(n))for(let a=0,c=n.length;a!==c;++a){let l=n[a];if(isNaN(l)){Vt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ta,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(n)c=!0;else{let u=a*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let v=e[u+m];if(v!==e[d+m]||v!==e[f+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Sa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Cf(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Rf(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Ei.prototype.ValueTypeName="";Ei.prototype.TimeBufferType=Float32Array;Ei.prototype.ValueBufferType=Float32Array;Ei.prototype.DefaultInterpolation=Oa;var Wn=class extends Ei{constructor(t,e,i){super(t,e,i)}};Wn.prototype.ValueTypeName="bool";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=Ir;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends Ei{constructor(t,e,i,n){super(t,e,i,n)}};Za.prototype.ValueTypeName="color";var Ja=class extends Ei{constructor(t,e,i,n){super(t,e,i,n)}};Ja.prototype.ValueTypeName="number";var Qa=class extends Gn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(n-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ke.slerpFlat(r,0,o,l-a,o,l,c);return r}},Yr=class extends Ei{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}};Yr.prototype.ValueTypeName="quaternion";Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var qn=class extends Ei{constructor(t,e,i){super(t,e,i)}};qn.prototype.ValueTypeName="string";qn.prototype.ValueBufferType=Array;qn.prototype.DefaultInterpolation=Ir;qn.prototype.InterpolantFactoryMethodLinear=void 0;qn.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends Ei{constructor(t,e,i,n){super(t,e,i,n)}};tc.prototype.ValueTypeName="vector";var ec=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xp=new ec,ic=class{constructor(t){this.manager=t!==void 0?t:xp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ic.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ma=new L,ba=new Ke,$i=new L,$r=class extends vi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ma,ba,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,ba,$i.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ma,ba,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,ba,$i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},kn=new L,Pf=new Dt,If=new Dt,ei=class extends $r{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ua*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ua*2*Math.atan(Math.tan(wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(kn.x,kn.y).multiplyScalar(-t/kn.z),kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(kn.x,kn.y).multiplyScalar(-t/kn.z)}getViewSize(t,e){return this.getViewBounds(t,Pf,If),e.subVectors(If,Pf)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wa*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*n/c,e-=o.offsetY*i/l,n*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Qs=class extends $r{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Vs=-90,Hs=1,tr=class extends vi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ei(Vs,Hs,t,e);n.layers=this.layers,this.add(n);let r=new ei(Vs,Hs,t,e);r.layers=this.layers,this.add(r);let o=new ei(Vs,Hs,t,e);o.layers=this.layers,this.add(o);let a=new ei(Vs,Hs,t,e);a.layers=this.layers,this.add(a);let c=new ei(Vs,Hs,t,e);c.layers=this.layers,this.add(c);let l=new ei(Vs,Hs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Nr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},nc=class extends ei{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Kr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=K0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function K0(){this._document.hidden===!1&&this.reset()}var Kh="\\[\\]\\.:\\/",j0=new RegExp("["+Kh+"]","g"),jh="[^"+Kh+"]",Z0="[^"+Kh.replace("\\.","")+"]",J0=/((?:WC+[\/:])*)/.source.replace("WC",jh),Q0=/(WCOD+)?/.source.replace("WCOD",Z0),tg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jh),eg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jh),ig=new RegExp("^"+J0+Q0+tg+eg+"$"),ng=["material","materials","bones","map"],wh=class{constructor(t,e,i){let n=i||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},xe=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(j0,"")}static parseTrackName(t){let e=ig.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);ng.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[n];if(o===void 0){let l=e.nodeName;Vt("PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=wh;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BS=new Float32Array(1);var iu=class iu{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};iu.prototype.isMatrix2=!0;var Ah=iu;function Zh(s,t,e,i){let n=sg(i);switch(e){case Bh:return s*t;case uc:return s*t/n.components*n.byteLength;case dc:return s*t/n.components*n.byteLength;case $n:return s*t*2/n.components*n.byteLength;case fc:return s*t*2/n.components*n.byteLength;case zh:return s*t*3/n.components*n.byteLength;case qi:return s*t*4/n.components*n.byteLength;case pc:return s*t*4/n.components*n.byteLength;case ro:case oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ao:case co:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case gc:case xc:return Math.max(s,16)*Math.max(t,8)/4;case mc:case vc:return Math.max(s,8)*Math.max(t,8)/2;case yc:case _c:case Mc:case bc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Sc:case lo:case Tc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case kc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Bc:case zc:case Vc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Hc:case Gc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ho:case Wc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sg(s){switch(s){case wi:case Fh:return{byteLength:1,components:1};case nr:case Oh:case De:return{byteLength:2,components:1};case lc:case hc:return{byteLength:2,components:4};case Wi:case cc:case Ni:return{byteLength:4,components:1};case Uh:case kh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function zp(){let s=null,t=!1,e=null,i=null;function n(r,o){i=s.requestAnimationFrame(n),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function og(s){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],v=u[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let v=u[f];s.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:n,remove:r,update:o}}var ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cg=`#ifdef USE_ALPHAHASH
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
#endif`,lg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ug=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fg=`#ifdef USE_AOMAP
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
#endif`,pg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mg=`#ifdef USE_BATCHING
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
#endif`,gg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_g=`#ifdef USE_IRIDESCENCE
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
#endif`,Sg=`#ifdef USE_BUMPMAP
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
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pg=`#define PI 3.141592653589793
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
} // validated`,Ig=`vec3 transformedNormal = objectNormal;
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
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Og="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kg=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yg=`#ifdef USE_GRADIENTMAP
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
}`,$g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ev=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nv=`PhysicalMaterial material;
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
#endif`,sv=`uniform sampler2D dfgLUT;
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
}`,rv=`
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
#endif`,ov=`#if defined( RE_IndirectDiffuse )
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
#endif`,av=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gv=`#if defined( USE_POINTS_UV )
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
#endif`,vv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_v=`#if defined( USE_MORPHCOLORS )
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
#endif`,Sv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mv=`#ifdef USE_MORPHTARGETS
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
#endif`,bv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ev=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rv=`#ifdef USE_NORMALMAP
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
#endif`,Pv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Iv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ov=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Uv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qv=`float getShadowMask() {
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
}`,Xv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yv=`#ifdef USE_SKINNING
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
#endif`,$v=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kv=`#ifdef USE_SKINNING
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
#endif`,jv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tx=`#ifdef USE_TRANSMISSION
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
#endif`,ex=`#ifdef USE_TRANSMISSION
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ox=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ax=`uniform sampler2D t2D;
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`uniform float backgroundBlurriness;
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
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dx=`#include <common>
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
}`,fx=`#if DEPTH_PACKING == 3200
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
}`,px=`#define DISTANCE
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
}`,mx=`#define DISTANCE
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
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`uniform float scale;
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
}`,yx=`uniform vec3 diffuse;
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
}`,_x=`#include <common>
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
}`,Sx=`uniform vec3 diffuse;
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
}`,Mx=`#define LAMBERT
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
}`,bx=`#define LAMBERT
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
}`,Tx=`#define MATCAP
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
}`,Ex=`#define MATCAP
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
}`,wx=`#define NORMAL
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
}`,Ax=`#define NORMAL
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
}`,Cx=`#define PHONG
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
}`,Rx=`#define PHONG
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
}`,Px=`#define STANDARD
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
}`,Ix=`#define STANDARD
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
}`,Lx=`#define TOON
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
}`,Dx=`#define TOON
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
}`,Nx=`uniform float size;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Ox=`#include <common>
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
}`,Ux=`uniform vec3 color;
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
}`,kx=`uniform float rotation;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:ag,alphahash_pars_fragment:cg,alphamap_fragment:lg,alphamap_pars_fragment:hg,alphatest_fragment:ug,alphatest_pars_fragment:dg,aomap_fragment:fg,aomap_pars_fragment:pg,batching_pars_vertex:mg,batching_vertex:gg,begin_vertex:vg,beginnormal_vertex:xg,bsdfs:yg,iridescence_fragment:_g,bumpmap_pars_fragment:Sg,clipping_planes_fragment:Mg,clipping_planes_pars_fragment:bg,clipping_planes_pars_vertex:Tg,clipping_planes_vertex:Eg,color_fragment:wg,color_pars_fragment:Ag,color_pars_vertex:Cg,color_vertex:Rg,common:Pg,defaultnormal_vertex:Ig,displacementmap_pars_vertex:Lg,displacementmap_vertex:Dg,emissivemap_fragment:Ng,emissivemap_pars_fragment:Fg,colorspace_fragment:Og,colorspace_pars_fragment:Ug,envmap_fragment:kg,envmap_common_pars_fragment:Bg,envmap_pars_fragment:zg,envmap_pars_vertex:Vg,envmap_physical_pars_fragment:Jg,envmap_vertex:Hg,fog_vertex:Gg,fog_pars_vertex:Wg,fog_fragment:qg,fog_pars_fragment:Xg,gradientmap_pars_fragment:Yg,lightmap_pars_fragment:$g,lights_lambert_fragment:Kg,lights_lambert_pars_fragment:jg,lights_pars_begin:Zg,lights_toon_fragment:Qg,lights_toon_pars_fragment:tv,lights_phong_fragment:ev,lights_phong_pars_fragment:iv,lights_physical_fragment:nv,lights_physical_pars_fragment:sv,lights_fragment_begin:rv,lights_fragment_maps:ov,lights_fragment_end:av,lightprobes_pars_fragment:cv,logdepthbuf_fragment:lv,logdepthbuf_pars_fragment:hv,logdepthbuf_pars_vertex:uv,logdepthbuf_vertex:dv,map_fragment:fv,map_pars_fragment:pv,map_particle_fragment:mv,map_particle_pars_fragment:gv,metalnessmap_fragment:vv,metalnessmap_pars_fragment:xv,morphinstance_vertex:yv,morphcolor_vertex:_v,morphnormal_vertex:Sv,morphtarget_pars_vertex:Mv,morphtarget_vertex:bv,normal_fragment_begin:Tv,normal_fragment_maps:Ev,normal_pars_fragment:wv,normal_pars_vertex:Av,normal_vertex:Cv,normalmap_pars_fragment:Rv,clearcoat_normal_fragment_begin:Pv,clearcoat_normal_fragment_maps:Iv,clearcoat_pars_fragment:Lv,iridescence_pars_fragment:Dv,opaque_fragment:Nv,packing:Fv,premultiplied_alpha_fragment:Ov,project_vertex:Uv,dithering_fragment:kv,dithering_pars_fragment:Bv,roughnessmap_fragment:zv,roughnessmap_pars_fragment:Vv,shadowmap_pars_fragment:Hv,shadowmap_pars_vertex:Gv,shadowmap_vertex:Wv,shadowmask_pars_fragment:qv,skinbase_vertex:Xv,skinning_pars_vertex:Yv,skinning_vertex:$v,skinnormal_vertex:Kv,specularmap_fragment:jv,specularmap_pars_fragment:Zv,tonemapping_fragment:Jv,tonemapping_pars_fragment:Qv,transmission_fragment:tx,transmission_pars_fragment:ex,uv_pars_fragment:ix,uv_pars_vertex:nx,uv_vertex:sx,worldpos_vertex:rx,background_vert:ox,background_frag:ax,backgroundCube_vert:cx,backgroundCube_frag:lx,cube_vert:hx,cube_frag:ux,depth_vert:dx,depth_frag:fx,distance_vert:px,distance_frag:mx,equirect_vert:gx,equirect_frag:vx,linedashed_vert:xx,linedashed_frag:yx,meshbasic_vert:_x,meshbasic_frag:Sx,meshlambert_vert:Mx,meshlambert_frag:bx,meshmatcap_vert:Tx,meshmatcap_frag:Ex,meshnormal_vert:wx,meshnormal_frag:Ax,meshphong_vert:Cx,meshphong_frag:Rx,meshphysical_vert:Px,meshphysical_frag:Ix,meshtoon_vert:Lx,meshtoon_frag:Dx,points_vert:Nx,points_frag:Fx,shadow_vert:Ox,shadow_frag:Ux,sprite_vert:kx,sprite_frag:Bx},xt={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},nn={basic:{uniforms:ii([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:ii([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new st(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:ii([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:ii([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:ii([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new st(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:ii([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:ii([xt.points,xt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:ii([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:ii([xt.common,xt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:ii([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:ii([xt.sprite,xt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:ii([xt.common,xt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:ii([xt.lights,xt.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};nn.physical={uniforms:ii([nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var qc={r:0,b:0,g:0},zx=new jt,Vp=new Bt;Vp.set(-1,0,0,0,1,0,0,0,1);function Vx(s,t,e,i,n,r){let o=new st(0),a=n===!0?0:1,c,l,h=null,u=0,d=null;function f(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){let _=x.backgroundBlurriness>0;S=t.get(S,_)}return S}function m(x){let S=!1,_=f(x);_===null?p(o,a):_&&_.isColor&&(p(_,1),S=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(x,S){let _=f(S);_&&_.isCubeTexture?(l===void 0&&(l=new Zt(new Ge(1,1,1),new Ht({name:"BackgroundCubeMaterial",uniforms:ys(nn.backgroundCube.uniforms),vertexShader:nn.backgroundCube.vertexShader,fragmentShader:nn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(zx.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Vp),l.material.toneMapped=Kt.getTransfer(_.colorSpace)!==re,(h!==_||u!==_.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Zt(new tn(2,2),new Ht({name:"BackgroundMaterial",uniforms:ys(nn.background.uniforms),vertexShader:nn.background.vertexShader,fragmentShader:nn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(_.colorSpace)!==re,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,S){x.getRGB(qc,$h(s)),e.buffers.color.setClear(qc.r,qc.g,qc.b,S,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,S=1){o.set(x),a=S,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,p(o,a)},render:m,addToRenderList:v,dispose:g}}function Hx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,o=!1;function a(I,F,U,R,z){let V=!1,B=u(I,R,U,F);r!==B&&(r=B,l(r.object)),V=f(I,R,U,z),V&&m(I,R,U,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,_(I,F,U,R),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return s.createVertexArray()}function l(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function u(I,F,U,R){let z=R.wireframe===!0,V=i[F.id];V===void 0&&(V={},i[F.id]=V);let B=I.isInstancedMesh===!0?I.id:0,et=V[B];et===void 0&&(et={},V[B]=et);let q=et[U.id];q===void 0&&(q={},et[U.id]=q);let J=q[z];return J===void 0&&(J=d(c()),q[z]=J),J}function d(I){let F=[],U=[],R=[];for(let z=0;z<e;z++)F[z]=0,U[z]=0,R[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:U,attributeDivisors:R,object:I,attributes:{},index:null}}function f(I,F,U,R){let z=r.attributes,V=F.attributes,B=0,et=U.getAttributes();for(let q in et)if(et[q].location>=0){let tt=z[q],_t=V[q];if(_t===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(_t=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(_t=I.instanceColor)),tt===void 0||tt.attribute!==_t||_t&&tt.data!==_t.data)return!0;B++}return r.attributesNum!==B||r.index!==R}function m(I,F,U,R){let z={},V=F.attributes,B=0,et=U.getAttributes();for(let q in et)if(et[q].location>=0){let tt=V[q];tt===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(tt=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(tt=I.instanceColor));let _t={};_t.attribute=tt,tt&&tt.data&&(_t.data=tt.data),z[q]=_t,B++}r.attributes=z,r.attributesNum=B,r.index=R}function v(){let I=r.newAttributes;for(let F=0,U=I.length;F<U;F++)I[F]=0}function p(I){g(I,0)}function g(I,F){let U=r.newAttributes,R=r.enabledAttributes,z=r.attributeDivisors;U[I]=1,R[I]===0&&(s.enableVertexAttribArray(I),R[I]=1),z[I]!==F&&(s.vertexAttribDivisor(I,F),z[I]=F)}function x(){let I=r.newAttributes,F=r.enabledAttributes;for(let U=0,R=F.length;U<R;U++)F[U]!==I[U]&&(s.disableVertexAttribArray(U),F[U]=0)}function S(I,F,U,R,z,V,B){B===!0?s.vertexAttribIPointer(I,F,U,z,V):s.vertexAttribPointer(I,F,U,R,z,V)}function _(I,F,U,R){v();let z=R.attributes,V=U.getAttributes(),B=F.defaultAttributeValues;for(let et in V){let q=V[et];if(q.location>=0){let J=z[et];if(J===void 0&&(et==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),et==="instanceColor"&&I.instanceColor&&(J=I.instanceColor)),J!==void 0){let tt=J.normalized,_t=J.itemSize,Ut=t.get(J);if(Ut===void 0)continue;let $=Ut.buffer,at=Ut.type,St=Ut.bytesPerElement,Rt=at===s.INT||at===s.UNSIGNED_INT||J.gpuType===cc;if(J.isInterleavedBufferAttribute){let gt=J.data,wt=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,ye=J.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Lt=0;Lt<q.locationSize;Lt++)g(q.location+Lt,gt.meshPerAttribute);I.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Lt=0;Lt<q.locationSize;Lt++)p(q.location+Lt);s.bindBuffer(s.ARRAY_BUFFER,$);for(let Lt=0;Lt<q.locationSize;Lt++)S(q.location+Lt,_t/q.locationSize,at,tt,wt*St,(ye+_t/q.locationSize*Lt)*St,Rt)}else{if(J.isInstancedBufferAttribute){for(let gt=0;gt<q.locationSize;gt++)g(q.location+gt,J.meshPerAttribute);I.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let gt=0;gt<q.locationSize;gt++)p(q.location+gt);s.bindBuffer(s.ARRAY_BUFFER,$);for(let gt=0;gt<q.locationSize;gt++)S(q.location+gt,_t/q.locationSize,at,tt,_t*St,_t/q.locationSize*gt*St,Rt)}}else if(B!==void 0){let tt=B[et];if(tt!==void 0)switch(tt.length){case 2:s.vertexAttrib2fv(q.location,tt);break;case 3:s.vertexAttrib3fv(q.location,tt);break;case 4:s.vertexAttrib4fv(q.location,tt);break;default:s.vertexAttrib1fv(q.location,tt)}}}}x()}function w(){P();for(let I in i){let F=i[I];for(let U in F){let R=F[U];for(let z in R){let V=R[z];for(let B in V)h(V[B].object),delete V[B];delete R[z]}}delete i[I]}}function E(I){if(i[I.id]===void 0)return;let F=i[I.id];for(let U in F){let R=F[U];for(let z in R){let V=R[z];for(let B in V)h(V[B].object),delete V[B];delete R[z]}}delete i[I.id]}function y(I){for(let F in i){let U=i[F];for(let R in U){let z=U[R];if(z[I.id]===void 0)continue;let V=z[I.id];for(let B in V)h(V[B].object),delete V[B];delete z[I.id]}}}function M(I){for(let F in i){let U=i[F],R=I.isInstancedMesh===!0?I.id:0,z=U[R];if(z!==void 0){for(let V in z){let B=z[V];for(let et in B)h(B[et].object),delete B[et];delete z[V]}delete U[R],Object.keys(U).length===0&&delete i[F]}}}function P(){A(),o=!0,r!==n&&(r=n,l(r.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:P,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function Gx(s,t,e){let i;function n(c){i=c}function r(c,l){s.drawArrays(i,c,l),e.update(l,i,1)}function o(c,l,h){h!==0&&(s.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Wx(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(y){return!(y!==qi&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let M=y===De&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==wi&&y!==Ni&&!M&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Nt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:_,maxSamples:w,samples:E}}function qx(s){let t=this,e=null,i=0,n=!1,r=!1,o=new Hi,a=new Bt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,g=s.get(u);if(!n||m===null||m.length===0||r&&!p)r?h(null):l();else{let x=r?0:i,S=x*4,_=g.clippingState||null;c.value=_,_=h(m,d,S,f);for(let w=0;w!==S;++w)_[w]=e[w];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,m){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=c.value,m!==!0||p===null){let g=f+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let S=0,_=f;S!==v;++S,_+=4)o.copy(u[S]).applyMatrix4(x,a),o.normal.toArray(p,_),p[_+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var mo=class extends Ae{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Vr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ge(5,5,5),r=new Ht({name:"CubemapFromEquirect",uniforms:ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:je,blending:_n});r.uniforms.tEquirect.value=e;let o=new Zt(n,r),a=e.minFilter;return e.minFilter===Sn&&(e.minFilter=ui),new tr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},yp=256,Xx=3,Yx=20,Hp=256,Gp=16,$x=3,Kx=new L,jx=new st,Yc=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new tr(1,10,null),this._boxMesh=new Zt(new Ge(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:o=256,position:a=Kx}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(jx));let p=new tr(i,n,h);return p.position.copy(a),p.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=m,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(yp,mp(t))}_fromTexture(t,e){t.mapping===vs||t.mapping===ir?this._setSize(t.image.length===0?yp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=_p(t,!1,!1),i=Math.log2(t)-Xx;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=_p(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===vs||t.mapping===ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Zx(),this._integrationMaterial=Jx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Gp);for(let o=0;o<=i;o++){let a=s.lodToRoughness(o,i);if(o>i-$x)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Hp*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Qx());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function _p(s,t,e){return new mo(s,{minFilter:Sn,generateMipmaps:t,type:De,colorSpace:Lr,depthBuffer:e})}function go(s,t,e){return new Ht({name:s,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:je,blending:_n,depthTest:!1,depthWrite:!1})}function Zx(){return go("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hp}u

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
	`)}function Jx(){return go("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gp}},`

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
	`)}function Qx(){return go("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Yx}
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
	`)}function Sp(){return go("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Mp(){return go("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ty(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===rc||f===oc)if(t.has(d)){let m=t.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let v=new mo(m.height);return v.fromEquirectangularTexture(s,d),t.set(d,v),d.addEventListener("dispose",l),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===rc||f===oc,v=f===vs||f===ir;if(m||v){let p=e.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Yc(s)),p=m?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let x=d.image;return m&&x&&x.height>0||v&&x&&c(x)?(i===null&&(i=new Yc(s)),p=m?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,f){return f===rc?d.mapping=vs:f===oc&&(d.mapping=ir),d}function c(d){let f=0,m=6;for(let v=0;v<m;v++)d[v]!==void 0&&f++;return f===m}function l(d){let f=d.target;f.removeEventListener("dispose",l);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function ey(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Pr("WebGLRenderer: "+i+" extension not supported."),n}}}function iy(s,t,e,i){let n={},r=new WeakMap,o=new FinalizationRegistry(m=>delete n[m]);function a(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete n[m.id],o.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,v){return n[v.id]!==void 0||(v.addEventListener("dispose",a),n[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(m){let v=m.attributes;for(let p in v)t.update(v[p],s.ARRAY_BUFFER)}function u(m){let v=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let x=v!==null?v.array.length:p.array.length/3-1,S=p.count>=65535?ls:Br,_=new S(Math.ceil(x/3)*6,1),w=_.array;if(v!==null){let y=v.array;g=v.version;for(let M=0,P=0;M<x;M+=3){let A=y[M+0],I=y[M+1],F=y[M+2];w[P++]=A,w[P++]=I,w[P++]=I,w[P++]=F,w[P++]=F,w[P++]=A}}else{g=p.version;for(let y=0,M=0;y<x;y+=3){let P=y+0,A=y+1,I=y+2;w[M++]=P,w[M++]=A,w[M++]=A,w[M++]=I,w[M++]=I,w[M++]=P}}_.version=g;let E=r.get(m);E&&t.remove(E),r.set(m,_)}function d(m){let v=r.get(m);if(v){let p=m.index;p!==null&&v.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in n){let v=n[m].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function ny(s,t,e){let i;function n(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){s.drawElements(i,d,r,u*o),e.update(d,i,1)}function l(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*o,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let v=0;for(let p=0;p<f;p++)v+=d[p];e.update(v,i,1)}this.setMode=n,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function sy(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Vt("WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function ry(s,t,e){let i=new WeakMap,n=new te;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let P=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],S=0;f===!0&&(S=1),m===!0&&(S=2),v===!0&&(S=3);let _=a.attributes.position.count*S,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let E=new Float32Array(_*w*4*u),y=new Or(E,_,w,u);y.type=Ni,y.needsUpdate=!0;let M=S*4;for(let A=0;A<u;A++){let I=p[A],F=g[A],U=x[A],R=_*w*4*A;for(let z=0;z<I.count;z++){let V=z*M;f===!0&&(n.fromBufferAttribute(I,z),E[R+V+0]=n.x,E[R+V+1]=n.y,E[R+V+2]=n.z,E[R+V+3]=0),m===!0&&(n.fromBufferAttribute(F,z),E[R+V+4]=n.x,E[R+V+5]=n.y,E[R+V+6]=n.z,E[R+V+7]=0),v===!0&&(n.fromBufferAttribute(U,z),E[R+V+8]=n.x,E[R+V+9]=n.y,E[R+V+10]=n.z,E[R+V+11]=U.itemSize===4?n.w:1)}}d={count:u,texture:y,size:new Dt(_,w)},i.set(a,d),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function oy(s,t,e,i,n){let r=new WeakMap;function o(l){let h=n.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var ay={[Zr]:"LINEAR_TONE_MAPPING",[Jr]:"REINHARD_TONE_MAPPING",[Qr]:"CINEON_TONE_MAPPING",[to]:"ACES_FILMIC_TONE_MAPPING",[io]:"AGX_TONE_MAPPING",[no]:"NEUTRAL_TONE_MAPPING",[eo]:"CUSTOM_TONE_MAPPING"};function cy(s,t,e,i,n,r){let o=new Ae(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new ie;h.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new kt([0,2,0,0,2,0],2));let u=new Js({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Zt(h,u),f=new Qs(-1,1,1,-1,0,1),m=null,v=null,p=!1,g,x=null,S=[],_=!1;this.setSize=function(w,E){o.setSize(w,E),a!==null&&a.setSize(w,E),c!==null&&c.setSize(w,E);for(let y=0;y<S.length;y++){let M=S[y];M.setSize&&M.setSize(w,E)}},this.setEffects=function(w){S=w,_=S.length>0&&S[0].isRenderPass===!0;let E=o.width,y=o.height;S.length>0&&a===null&&(a=new Ae(E,y,{type:De,depthBuffer:!1,stencilBuffer:!1}),c=new Ae(E,y,{type:De,depthBuffer:!1,stencilBuffer:!1}));let M=n===!0&&S.some(P=>P.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&l===null&&(l=new yn(E,y),r===!0&&(l.format=Mn,l.type=xs)),o.dispose(),o.depthTexture=M?l:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let P=0;P<S.length;P++){let A=S[P];A.setSize&&A.setSize(E,y),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(w,E){if(p||w.toneMapping===Di&&S.length===0)return!1;if(x=E,E!==null){let y=E.width,M=E.height;(o.width!==y||o.height!==M)&&this.setSize(y,M)}return _===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=Di,!0},this.hasRenderPass=function(){return _},this.end=function(w,E){w.toneMapping=g,p=!0;let y=o,M=a;for(let P=0;P<S.length;P++){let A=S[P];A.enabled!==!1&&(A.render(w,M,y,E),A.needsSwap!==!1&&(y=M,M=M===a?c:a))}if(m!==w.outputColorSpace||v!==w.toneMapping){m=w.outputColorSpace,v=w.toneMapping,u.defines={},Kt.getTransfer(m)===re&&(u.defines.SRGB_TRANSFER="");let P=ay[v];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,w.setRenderTarget(x),w.render(d,f),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Wp=new gi,qp=new yn(1,1),Xp=new Hr(1),Yp=new Or,$p=new za,Kp=new Vr,bp=[],Tp=[],Ep=new Float32Array(16),wp=new Float32Array(9),Ap=new Float32Array(4);function rr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=bp[n];if(r===void 0&&(r=new Float32Array(n),bp[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ne(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Fe(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Kc(s,t){let e=Tp[t];e===void 0&&(e=new Int32Array(t),Tp[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function ly(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function hy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2fv(this.addr,t),Fe(e,t)}}function uy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;s.uniform3fv(this.addr,t),Fe(e,t)}}function dy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4fv(this.addr,t),Fe(e,t)}}function fy(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,i))return;Ap.set(i),s.uniformMatrix2fv(this.addr,!1,Ap),Fe(e,i)}}function py(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,i))return;wp.set(i),s.uniformMatrix3fv(this.addr,!1,wp),Fe(e,i)}}function my(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,i))return;Ep.set(i),s.uniformMatrix4fv(this.addr,!1,Ep),Fe(e,i)}}function gy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function vy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2iv(this.addr,t),Fe(e,t)}}function xy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;s.uniform3iv(this.addr,t),Fe(e,t)}}function yy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4iv(this.addr,t),Fe(e,t)}}function _y(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Sy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2uiv(this.addr,t),Fe(e,t)}}function My(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;s.uniform3uiv(this.addr,t),Fe(e,t)}}function by(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4uiv(this.addr,t),Fe(e,t)}}function jc(s){return s.version===0&&(s.compareFunction=Wh,s.needsUpdate=!0),s}function Ty(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=jc(qp):r=Wp,e.setTexture2D(t||r,n)}function Ey(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||$p,n)}function wy(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=jc(Xp):r=Kp,e.setTextureCube(t||r,n)}function Ay(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Yp,n)}function Cy(s){switch(s){case 5126:return ly;case 35664:return hy;case 35665:return uy;case 35666:return dy;case 35674:return fy;case 35675:return py;case 35676:return my;case 5124:case 35670:return gy;case 35667:case 35671:return vy;case 35668:case 35672:return xy;case 35669:case 35673:return yy;case 5125:return _y;case 36294:return Sy;case 36295:return My;case 36296:return by;case 35678:case 36198:case 36298:case 36306:case 35682:return Ty;case 35679:case 36299:case 36307:return Ey;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return Ay}}function Ry(s,t){s.uniform1fv(this.addr,t)}function Py(s,t){let e=rr(t,this.size,2);s.uniform2fv(this.addr,e)}function Iy(s,t){let e=rr(t,this.size,3);s.uniform3fv(this.addr,e)}function Ly(s,t){let e=rr(t,this.size,4);s.uniform4fv(this.addr,e)}function Dy(s,t){let e=rr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Ny(s,t){let e=rr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Fy(s,t){let e=rr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Oy(s,t){s.uniform1iv(this.addr,t)}function Uy(s,t){s.uniform2iv(this.addr,t)}function ky(s,t){s.uniform3iv(this.addr,t)}function By(s,t){s.uniform4iv(this.addr,t)}function zy(s,t){s.uniform1uiv(this.addr,t)}function Vy(s,t){s.uniform2uiv(this.addr,t)}function Hy(s,t){s.uniform3uiv(this.addr,t)}function Gy(s,t){s.uniform4uiv(this.addr,t)}function Wy(s,t,e){let i=this.cache,n=t.length,r=Kc(e,n);Ne(i,r)||(s.uniform1iv(this.addr,r),Fe(i,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=jc(qp):o=Wp;for(let a=0;a!==n;++a)e.setTexture2D(t[a]||o,r[a])}function qy(s,t,e){let i=this.cache,n=t.length,r=Kc(e,n);Ne(i,r)||(s.uniform1iv(this.addr,r),Fe(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||$p,r[o])}function Xy(s,t,e){let i=this.cache,n=t.length,r=Kc(e,n);Ne(i,r)||(s.uniform1iv(this.addr,r),Fe(i,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=jc(Xp):o=Kp;for(let a=0;a!==n;++a)e.setTextureCube(t[a]||o,r[a])}function Yy(s,t,e){let i=this.cache,n=t.length,r=Kc(e,n);Ne(i,r)||(s.uniform1iv(this.addr,r),Fe(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Yp,r[o])}function $y(s){switch(s){case 5126:return Ry;case 35664:return Py;case 35665:return Iy;case 35666:return Ly;case 35674:return Dy;case 35675:return Ny;case 35676:return Fy;case 5124:case 35670:return Oy;case 35667:case 35671:return Uy;case 35668:case 35672:return ky;case 35669:case 35673:return By;case 5125:return zy;case 36294:return Vy;case 36295:return Hy;case 36296:return Gy;case 35678:case 36198:case 36298:case 36306:case 35682:return Wy;case 35679:case 36299:case 36307:return qy;case 35680:case 36300:case 36308:case 36293:return Xy;case 36289:case 36303:case 36311:case 36292:return Yy}}var ru=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Cy(e.type)}},ou=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$y(e.type)}},au=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},nu=/(\w+)(\])?(\[|\.)?/g;function Cp(s,t){s.seq.push(t),s.map[t.id]=t}function Ky(s,t,e){let i=s.name,n=i.length;for(nu.lastIndex=0;;){let r=nu.exec(i),o=nu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===n){Cp(e,l===void 0?new ru(a,s,t):new ou(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new au(a),Cp(e,u)),e=u}}}var sr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Ky(a,c,this)}let n=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(o):r.push(o);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function Rp(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var jy=37297,Zy=0;function Jy(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Pp=new Bt;function Qy(s){Kt._getMatrix(Pp,Kt.workingColorSpace,s);let t=`mat3( ${Pp.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(s)){case Dr:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ip(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Jy(s.getShaderSource(t),a)}else return r}function t_(s,t){let e=Qy(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var e_={[Zr]:"Linear",[Jr]:"Reinhard",[Qr]:"Cineon",[to]:"ACESFilmic",[io]:"AgX",[no]:"Neutral",[eo]:"Custom"};function i_(s,t){let e=e_[t];return e===void 0?(Nt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xc=new L;function n_(){Kt.getLuminanceCoefficients(Xc);let s=Xc.x.toFixed(4),t=Xc.y.toFixed(4),e=Xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function r_(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function o_(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function po(s){return s!==""}function Lp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Dp(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var a_=/^[ \t]*#include +<([\w\d./]+)>/gm;function cu(s){return s.replace(a_,c_)}function c_(s,t){let e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return cu(e)}var l_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Np(s){return s.replace(l_,h_)}function h_(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Fp(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var u_={[jr]:"SHADOWMAP_TYPE_PCF",[er]:"SHADOWMAP_TYPE_VSM"};function d_(s){return u_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var f_={[ir]:"ENVMAP_MODE_REFRACTION"};function p_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":f_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var m_={[Dh]:"ENVMAP_BLENDING_MULTIPLY",[Qf]:"ENVMAP_BLENDING_MIX",[tp]:"ENVMAP_BLENDING_ADD"};function g_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":m_[s.combine]||"ENVMAP_BLENDING_NONE"}function v_(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=d_(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=p_(e),u=g_(e),d=s_(e),f=r_(r),m=n.createProgram(),v,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(po).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(po).join(`
`),p.length>0&&(p+=`
`)):(v=[Fp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),p=[Fp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Di?i_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,t_("linearToOutputTexel",e.outputColorSpace),n_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(po).join(`
`)),o=cu(o),o=Lp(o,e),o=Dp(o,e),a=cu(a),a=Lp(a,e),a=Dp(a,e),o=Np(o),a=Np(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=g+v+o,S=g+p+a,_=Rp(n,n.VERTEX_SHADER,x),w=Rp(n,n.FRAGMENT_SHADER,S);n.attachShader(m,_),n.attachShader(m,w),e.index0AttributeName!==void 0?n.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function E(A){if(s.debug.checkShaderErrors){let I=n.getProgramInfoLog(m)||"",F=n.getShaderInfoLog(_)||"",U=n.getShaderInfoLog(w)||"",R=I.trim(),z=F.trim(),V=U.trim(),B=!0,et=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,m,_,w);else{let q=Ip(n,_,"vertex"),J=Ip(n,w,"fragment");Vt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+R+`
`+q+`
`+J)}else R!==""?Nt("WebGLProgram: Program Info Log:",R):(z===""||V==="")&&(et=!1);et&&(A.diagnostics={runnable:B,programLog:R,vertexShader:{log:z,prefix:v},fragmentShader:{log:V,prefix:p}})}n.deleteShader(_),n.deleteShader(w),y=new sr(n,m),M=o_(n,m)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=n.getProgramParameter(m,jy)),P},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=w,this}var x_=0,lu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new hu(t),e.set(t,i)),i}},hu=class{constructor(t){this.id=x_++,this.code=t,this.usedTimes=0}};function y_(s){return s===$n||s===lo||s===ho}function __(s,t,e,i,n,r){let o=new Ur,a=new lu,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,M,P,A,I,F){let U=A.fog,R=I.geometry,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,B=t.get(y.envMap||z,V),et=d[y.type],q=i.precision;y.precision!==null&&(q=i.getMaxPrecision(y.precision),q!==y.precision&&Nt("WebGLProgram.getParameters:",y.precision,"not supported, using",q,"instead."));let J=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,tt=J!==void 0?J.length:0,_t=0;R.morphAttributes.position!==void 0&&(_t=1),R.morphAttributes.normal!==void 0&&(_t=2),R.morphAttributes.color!==void 0&&(_t=3);let Ut,$,at,St;if(et){let vt=nn[et];Ut=vt.vertexShader,$=vt.fragmentShader}else{Ut=y.vertexShader,$=y.fragmentShader;let vt=a.getVertexShaderStage(y),he=a.getFragmentShaderStage(y);a.update(y,vt,he),at=vt.id,St=he.id}let Rt=s.getRenderTarget(),gt=s.state.buffers.depth.getReversed(),wt=I.isInstancedMesh===!0,ye=I.isBatchedMesh===!0,Lt=!!y.map,se=!!y.matcap,ce=!!B,Yt=ce&&B.isPMREMTexture===!0,Ce=!!y.aoMap,be=!!y.lightMap,Ye=!!y.bumpMap&&y.wireframe===!1,ue=!!y.normalMap,Ri=!!y.displacementMap,Re=!!y.emissiveMap,fi=!!y.metalnessMap,pi=!!y.roughnessMap,ci=y.anisotropy>0,k=y.clearcoat>0,mi=y.diffuseRoughness>0,fe=y.dispersion>0,pe=y.retroreflectivity>0,mt=y.iridescence>0,we=y.sheen>0,It=y.transmission>0,zt=ci&&!!y.anisotropyMap,C=k&&!!y.clearcoatMap,b=k&&!!y.clearcoatNormalMap,G=k&&!!y.clearcoatRoughnessMap,nt=mi&&!!y.diffuseRoughnessMap,Q=mt&&!!y.iridescenceMap,ct=mt&&!!y.iridescenceThicknessMap,ft=we&&!!y.sheenColorMap,K=we&&!!y.sheenRoughnessMap,j=!!y.specularMap,ht=!!y.specularColorMap,N=!!y.specularIntensityMap,Z=It&&!!y.transmissionMap,Y=It&&!!y.thicknessMap,ut=!!y.gradientMap,ot=!!y.alphaMap,lt=y.alphaTest>0,Ct=!!y.alphaHash,qt=!!y.extensions,rt=Di;y.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(rt=s.toneMapping);let Pt=Yt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Wt={shaderID:et,shaderType:y.type,shaderName:y.name,vertexShader:Ut,fragmentShader:$,defines:y.defines,customVertexShaderID:at,customFragmentShaderID:St,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:q,batching:ye,batchingColor:ye&&I._colorsTexture!==null,instancing:wt,instancingColor:wt&&I.instanceColor!==null,instancingMorph:wt&&I.morphTexture!==null,outputColorSpace:Rt===null?s.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Lt,matcap:se,envMap:ce,envMapMode:ce&&B.mapping,envMapPMREM:Yt,envMapMaxLod:Yt?Pt.length-1:null,envMapSize:Yt?Pt[0].width:null,aoMap:Ce,lightMap:be,bumpMap:Ye,normalMap:ue,displacementMap:Ri,emissiveMap:Re,normalMapObjectSpace:ue&&y.normalMapType===np,normalMapTangentSpace:ue&&y.normalMapType===Vh,packedNormalMap:ue&&y.normalMapType===Vh&&y_(y.normalMap.format),metalnessMap:fi,roughnessMap:pi,anisotropy:ci,anisotropyMap:zt,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:G,diffuseRoughness:mi,diffuseRoughnessMap:nt,dispersion:fe,retroreflection:pe,iridescence:mt,iridescenceMap:Q,iridescenceThicknessMap:ct,sheen:we,sheenColorMap:ft,sheenRoughnessMap:K,specularMap:j,specularColorMap:ht,specularIntensityMap:N,transmission:It,transmissionMap:Z,thicknessMap:Y,gradientMap:ut,opaque:y.transparent===!1&&y.blending===Yn&&y.alphaToCoverage===!1,alphaMap:ot,alphaTest:lt,alphaHash:Ct,combine:y.combine,mapUv:Lt&&f(y.map.channel),aoMapUv:Ce&&f(y.aoMap.channel),lightMapUv:be&&f(y.lightMap.channel),bumpMapUv:Ye&&f(y.bumpMap.channel),normalMapUv:ue&&f(y.normalMap.channel),displacementMapUv:Ri&&f(y.displacementMap.channel),emissiveMapUv:Re&&f(y.emissiveMap.channel),metalnessMapUv:fi&&f(y.metalnessMap.channel),roughnessMapUv:pi&&f(y.roughnessMap.channel),anisotropyMapUv:zt&&f(y.anisotropyMap.channel),clearcoatMapUv:C&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(y.sheenRoughnessMap.channel),specularMapUv:j&&f(y.specularMap.channel),specularColorMapUv:ht&&f(y.specularColorMap.channel),specularIntensityMapUv:N&&f(y.specularIntensityMap.channel),transmissionMapUv:Z&&f(y.transmissionMap.channel),thicknessMapUv:Y&&f(y.thicknessMap.channel),alphaMapUv:ot&&f(y.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(ue||ci),vertexNormals:!!R.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!R.attributes.uv&&(Lt||ot),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||R.attributes.normal===void 0&&ue===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:gt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:_t,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:F.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:rt,decodeVideoTexture:Lt&&y.map.isVideoTexture===!0&&Kt.getTransfer(y.map.colorSpace)===re,decodeVideoTextureEmissive:Re&&y.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(y.emissiveMap.colorSpace)===re,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Te,flipSided:y.side===je,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:qt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&y.extensions.multiDraw===!0||ye)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Wt.vertexUv1s=c.has(1),Wt.vertexUv2s=c.has(2),Wt.vertexUv3s=c.has(3),c.clear(),Wt}function v(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)M.push(P),M.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(p(M,y),g(M,y),M.push(s.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function p(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function g(y,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function x(y){let M=d[y.type],P;if(M){let A=nn[M];P=Xi.clone(A.uniforms)}else P=y.uniforms;return P}function S(y,M){let P=h.get(M);return P!==void 0?++P.usedTimes:(P=new v_(s,M,y,n),l.push(P),h.set(M,P)),P}function _(y){if(--y.usedTimes===0){let M=l.indexOf(y);l[M]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){a.remove(y)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:x,acquireProgram:S,releaseProgram:_,releaseShaderCache:w,programs:l,dispose:E}}function S_(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function M_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Op(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Up(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,v,p,g){let x=s[t];return x===void 0?(x={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:g},s[t]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=m,x.materialVariant=o(d),x.groupOrder=v,x.renderOrder=d.renderOrder,x.z=p,x.group=g),t++,x}function c(d,f,m,v,p,g,x){x.reversedDepth===!0&&(p=-p);let S=a(d,f,m,v,p,g);m.transmission>0?i.push(S):m.transparent===!0?n.push(S):e.push(S)}function l(d,f,m,v,p,g){let x=a(d,f,m,v,p,g);m.transmission>0?i.unshift(x):m.transparent===!0?n.unshift(x):e.unshift(x)}function h(d,f){e.length>1&&e.sort(d||M_),i.length>1&&i.sort(f||Op),n.length>1&&n.sort(f||Op)}function u(){for(let d=t,f=s.length;d<f;d++){let m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:c,unshift:l,finish:u,sort:h}}function b_(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new Up,s.set(i,[o])):n>=r.length?(o=new Up,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function T_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new st};break;case"SpotLight":e={position:new L,direction:new L,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new st,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new st,groundColor:new st};break;case"RectAreaLight":e={color:new st,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function E_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var w_=0;function A_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function C_(s){let t=new T_,e=E_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);let n=new L,r=new jt,o=new jt;function a(l){let h=0,u=0,d=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let f=0,m=0,v=0,p=0,g=0,x=0,S=0,_=0,w=0,E=0,y=0,M=0,P=0,A=0;l.sort(A_);for(let F=0,U=l.length;F<U;F++){let R=l[F],z=R.color,V=R.intensity,B=R.distance,et=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===$n?et=R.shadow.map.texture:et=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=z.r*V,u+=z.g*V,d+=z.b*V;else if(R.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(R.sh.coefficients[q],V);A++}else if(R.isSunLight){let q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let J=R.shadow,tt=e.get(R);tt.shadowIntensity=J.intensity,tt.shadowBias=J.bias,tt.shadowNormalBias=J.normalBias,tt.shadowRadius=J.radius,tt.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[m]=tt,i.sunShadowMap[m]=et;let _t=J.getViewportCount();for(let Ut=0;Ut<_t;Ut++)i.sunShadowMatrix[v+Ut]=J.getMatrix(Ut),i.sunShadowCascade[v+Ut]=J._cascadeData[Ut];v+=_t,m++}i.sun[f]=q,f++}else if(R.isDirectionalLight){let q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let J=R.shadow,tt=e.get(R);tt.shadowIntensity=J.intensity,tt.shadowBias=J.bias,tt.shadowNormalBias=J.normalBias,tt.shadowRadius=J.radius,tt.shadowMapSize=J.mapSize,i.directionalShadow[p]=tt,i.directionalShadowMap[p]=et,i.directionalShadowMatrix[p]=R.shadow.matrix,w++}i.directional[p]=q,p++}else if(R.isSpotLight){let q=t.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(z).multiplyScalar(V),q.distance=B,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,i.spot[x]=q;let J=R.shadow;if(R.map&&(i.spotLightMap[M]=R.map,M++,J.updateMatrices(R),R.castShadow&&P++),i.spotLightMatrix[x]=J.matrix,R.castShadow){let tt=e.get(R);tt.shadowIntensity=J.intensity,tt.shadowBias=J.bias,tt.shadowNormalBias=J.normalBias,tt.shadowRadius=J.radius,tt.shadowMapSize=J.mapSize,i.spotShadow[x]=tt,i.spotShadowMap[x]=et,y++}x++}else if(R.isRectAreaLight){let q=t.get(R);q.color.copy(z).multiplyScalar(V),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),i.rectArea[S]=q,S++}else if(R.isPointLight){let q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){let J=R.shadow,tt=e.get(R);tt.shadowIntensity=J.intensity,tt.shadowBias=J.bias,tt.shadowNormalBias=J.normalBias,tt.shadowRadius=J.radius,tt.shadowMapSize=J.mapSize,tt.shadowCameraNear=J.camera.near,tt.shadowCameraFar=J.camera.far,i.pointShadow[g]=tt,i.pointShadowMap[g]=et,i.pointShadowMatrix[g]=R.shadow.matrix,E++}i.point[g]=q,g++}else if(R.isHemisphereLight){let q=t.get(R);q.skyColor.copy(R.color).multiplyScalar(V),q.groundColor.copy(R.groundColor).multiplyScalar(V),i.hemi[_]=q,_++}}S>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let I=i.hash;(I.sunLength!==f||I.directionalLength!==p||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==S||I.hemiLength!==_||I.numSunShadows!==m||I.numDirectionalShadows!==w||I.numPointShadows!==E||I.numSpotShadows!==y||I.numSpotMaps!==M||I.numLightProbes!==A)&&(i.sun.length=f,i.directional.length=p,i.spot.length=x,i.rectArea.length=S,i.point.length=g,i.hemi.length=_,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+M-P,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=A,I.sunLength=f,I.directionalLength=p,I.pointLength=g,I.spotLength=x,I.rectAreaLength=S,I.hemiLength=_,I.numSunShadows=m,I.numDirectionalShadows=w,I.numPointShadows=E,I.numSpotShadows=y,I.numSpotMaps=M,I.numLightProbes=A,i.version=w_++)}function c(l,h){let u=0,d=0,f=0,m=0,v=0,p=0,g=h.matrixWorldInverse;for(let x=0,S=l.length;x<S;x++){let _=l[x];if(_.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),d++}else if(_.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),m++}else if(_.isRectAreaLight){let w=i.rectArea[v];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let w=i.hemi[p];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:a,setupView:c,state:i}}function kp(s){let t=new C_(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function o(u){u.isLightProbeGrid?n.push(u):e.push(u)}function a(u){i.push(u)}function c(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function R_(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new kp(s),t.set(n,[a])):r>=o.length?(a=new kp(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var P_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I_=`uniform sampler2D shadow_pass;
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
}`,L_=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],D_=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Bp=new jt,fo=new L,su=new L;function N_(s,t,e){let i=new us,n=new Dt,r=new Dt,o=new te,a=new qa,c=new Xa,l={},h=e.maxTextureSize,u={[Xn]:je,[je]:Xn,[Te]:Te},d=new Ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:P_,fragmentShader:I_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new ie;m.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Zt(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jr;let g=this.type;this.render=function(E,y,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Nf&&(Nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=jr);let P=s.getRenderTarget(),A=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),F=s.state;F.setBlending(_n),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let U=g!==this.type;U&&y.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(z=>z.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,z=E.length;R<z;R++){let V=E[R],B=V.shadow;if(B===void 0){Nt("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);let et=B.getFrameExtents();n.multiply(et),r.copy(B.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/et.x),n.x=r.x*et.x,B.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/et.y),n.y=r.y*et.y,B.mapSize.y=r.y));let q=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=q,B.map===null||U===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===er){if(V.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Ae(n.x,n.y,{format:$n,type:De,minFilter:ui,magFilter:ui,generateMipmaps:!1}),B.map.texture.name=V.name+".shadowMap",B.map.depthTexture=new yn(n.x,n.y,Ni),B.map.depthTexture.name=V.name+".shadowMapDepth",B.map.depthTexture.format=vn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=He,B.map.depthTexture.magFilter=He}else V.isPointLight?(B.map=new mo(n.x),B.map.depthTexture=new Hr(n.x,Wi)):(B.map=new Ae(n.x,n.y),B.map.depthTexture=new yn(n.x,n.y,Wi)),B.map.depthTexture.name=V.name+".shadowMap",B.map.depthTexture.format=vn,this.type===jr?(B.map.depthTexture.compareFunction=q?Gh:Hh,B.map.depthTexture.minFilter=ui,B.map.depthTexture.magFilter=ui):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=He,B.map.depthTexture.magFilter=He);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==n.x||B.map.height!==n.y)&&B.map.setSize(n.x,n.y);let J=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();V.isPointLight!==!0&&B.updateMatrices(V,M);let tt=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:M.layers;for(let _t=0;_t<J;_t++){let Ut=B.getCamera(_t);if(V.isPointLight){let $=B.camera,at=B.matrix,St=V.distance||$.far;St!==$.far&&($.far=St,$.updateProjectionMatrix()),fo.setFromMatrixPosition(V.matrixWorld),$.position.copy(fo),su.copy($.position),su.add(L_[_t]),$.up.copy(D_[_t]),$.lookAt(su),$.updateMatrixWorld(),at.makeTranslation(-fo.x,-fo.y,-fo.z),Bp.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Bp,$.coordinateSystem,$.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,_t),s.clear();else{_t===0&&(s.setRenderTarget(B.map),s.clear());let $=B.getViewport(_t);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),F.viewport(o)}i=B.getFrustum(_t),_(y,M,Ut,V,tt,this.type)}B.isPointLightShadow!==!0&&this.type===er&&x(B,M),B.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(P,A,I)};function x(E,y){let M=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Ae(n.x,n.y,{format:$n,type:De}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(y,null,M,d,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(y,null,M,f,v,null)}function S(E,y,M,P){let A=null,I=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)A=I;else if(A=M.isPointLight===!0?c:a,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let F=A.uuid,U=y.uuid,R=l[F];R===void 0&&(R={},l[F]=R);let z=R[U];z===void 0&&(z=A.clone(),R[U]=z,y.addEventListener("dispose",w)),A=z}if(A.visible=y.visible,A.wireframe=y.wireframe,P===er?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:u[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let F=s.properties.get(A);F.light=M}return A}function _(E,y,M,P,A,I){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===er)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let R=t.update(E),z=E.material;if(Array.isArray(z)){let V=R.groups;for(let B=0,et=V.length;B<et;B++){let q=V[B],J=z[q.materialIndex];if(J&&J.visible){let tt=S(E,J,P,I);E.onBeforeShadow(s,E,y,M,R,tt,q),s.renderBufferDirect(M,null,R,tt,E,q),E.onAfterShadow(s,E,y,M,R,tt,q)}}}else if(z.visible){let V=S(E,z,P,I);E.onBeforeShadow(s,E,y,M,R,V,null),s.renderBufferDirect(M,null,R,V,E,null),E.onAfterShadow(s,E,y,M,R,V,null)}}let U=E.children;for(let R=0,z=U.length;R<z;R++)_(U[R],y,M,P,A,I)}function w(E){E.target.removeEventListener("dispose",w);for(let M in l){let P=l[M],A=E.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function F_(s,t){function e(){let N=!1,Z=new te,Y=null,ut=new te(0,0,0,0);return{setMask:function(ot){Y!==ot&&!N&&(s.colorMask(ot,ot,ot,ot),Y=ot)},setLocked:function(ot){N=ot},setClear:function(ot,lt,Ct,qt,rt){rt===!0&&(ot*=qt,lt*=qt,Ct*=qt),Z.set(ot,lt,Ct,qt),ut.equals(Z)===!1&&(s.clearColor(ot,lt,Ct,qt),ut.copy(Z))},reset:function(){N=!1,Y=null,ut.set(-1,0,0,0)}}}function i(){let N=!1,Z=!1,Y=null,ut=null,ot=null;return{setReversed:function(lt){if(Z!==lt){let Ct=t.get("EXT_clip_control");lt?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),Z=lt;let qt=ot;ot=null,this.setClear(qt)}},getReversed:function(){return Z},setTest:function(lt){lt?gt(s.DEPTH_TEST):wt(s.DEPTH_TEST)},setMask:function(lt){Y!==lt&&!N&&(s.depthMask(lt),Y=lt)},setFunc:function(lt){if(Z&&(lt=pp[lt]),ut!==lt){switch(lt){case Aa:s.depthFunc(s.NEVER);break;case Ca:s.depthFunc(s.ALWAYS);break;case Ra:s.depthFunc(s.LESS);break;case Ws:s.depthFunc(s.LEQUAL);break;case Pa:s.depthFunc(s.EQUAL);break;case Ia:s.depthFunc(s.GEQUAL);break;case La:s.depthFunc(s.GREATER);break;case Da:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ut=lt}},setLocked:function(lt){N=lt},setClear:function(lt){ot!==lt&&(ot=lt,Z&&(lt=1-lt),s.clearDepth(lt))},reset:function(){N=!1,Y=null,ut=null,ot=null,Z=!1}}}function n(){let N=!1,Z=null,Y=null,ut=null,ot=null,lt=null,Ct=null,qt=null,rt=null;return{setTest:function(Pt){N||(Pt?gt(s.STENCIL_TEST):wt(s.STENCIL_TEST))},setMask:function(Pt){Z!==Pt&&!N&&(s.stencilMask(Pt),Z=Pt)},setFunc:function(Pt,Wt,vt){(Y!==Pt||ut!==Wt||ot!==vt)&&(s.stencilFunc(Pt,Wt,vt),Y=Pt,ut=Wt,ot=vt)},setOp:function(Pt,Wt,vt){(lt!==Pt||Ct!==Wt||qt!==vt)&&(s.stencilOp(Pt,Wt,vt),lt=Pt,Ct=Wt,qt=vt)},setLocked:function(Pt){N=Pt},setClear:function(Pt){rt!==Pt&&(s.clearStencil(Pt),rt=Pt)},reset:function(){N=!1,Z=null,Y=null,ut=null,ot=null,lt=null,Ct=null,qt=null,rt=null}}}let r=new e,o=new i,a=new n,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],v=null,p=!1,g=null,x=null,S=null,_=null,w=null,E=null,y=null,M=new st(0,0,0),P=0,A=!1,I=null,F=null,U=null,R=null,z=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,et=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(q)[1]),B=et>=1):q.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),B=et>=2);let J=null,tt={},_t=s.getParameter(s.SCISSOR_BOX),Ut=s.getParameter(s.VIEWPORT),$=new te().fromArray(_t),at=new te().fromArray(Ut);function St(N,Z,Y,ut){let ot=new Uint8Array(4),lt=s.createTexture();s.bindTexture(N,lt),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ct=0;Ct<Y;Ct++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(Z,0,s.RGBA,1,1,ut,0,s.RGBA,s.UNSIGNED_BYTE,ot):s.texImage2D(Z+Ct,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ot);return lt}let Rt={};Rt[s.TEXTURE_2D]=St(s.TEXTURE_2D,s.TEXTURE_2D,1),Rt[s.TEXTURE_CUBE_MAP]=St(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[s.TEXTURE_2D_ARRAY]=St(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Rt[s.TEXTURE_3D]=St(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),gt(s.DEPTH_TEST),o.setFunc(Ws),Ye(!1),ue(Ch),gt(s.CULL_FACE),Ce(_n);function gt(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function wt(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function ye(N,Z){return d[N]!==Z?(s.bindFramebuffer(N,Z),d[N]=Z,N===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=Z),N===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=Z),!0):!1}function Lt(N,Z){let Y=m,ut=!1;if(N){Y=f.get(Z),Y===void 0&&(Y=[],f.set(Z,Y));let ot=N.textures;if(Y.length!==ot.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let lt=0,Ct=ot.length;lt<Ct;lt++)Y[lt]=s.COLOR_ATTACHMENT0+lt;Y.length=ot.length,ut=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,ut=!0);ut&&s.drawBuffers(Y)}function se(N){return v!==N?(s.useProgram(N),v=N,!0):!1}let ce={[gs]:s.FUNC_ADD,[Of]:s.FUNC_SUBTRACT,[Uf]:s.FUNC_REVERSE_SUBTRACT};ce[kf]=s.MIN,ce[Bf]=s.MAX;let Yt={[zf]:s.ZERO,[Vf]:s.ONE,[Hf]:s.SRC_COLOR,[Ih]:s.SRC_ALPHA,[$f]:s.SRC_ALPHA_SATURATE,[Xf]:s.DST_COLOR,[Wf]:s.DST_ALPHA,[Gf]:s.ONE_MINUS_SRC_COLOR,[Lh]:s.ONE_MINUS_SRC_ALPHA,[Yf]:s.ONE_MINUS_DST_COLOR,[qf]:s.ONE_MINUS_DST_ALPHA,[Kf]:s.CONSTANT_COLOR,[jf]:s.ONE_MINUS_CONSTANT_COLOR,[Zf]:s.CONSTANT_ALPHA,[Jf]:s.ONE_MINUS_CONSTANT_ALPHA};function Ce(N,Z,Y,ut,ot,lt,Ct,qt,rt,Pt){if(N===_n){p===!0&&(wt(s.BLEND),p=!1);return}if(p===!1&&(gt(s.BLEND),p=!0),N!==Ff){if(N!==g||Pt!==A){if((x!==gs||w!==gs)&&(s.blendEquation(s.FUNC_ADD),x=gs,w=gs),Pt)switch(N){case Yn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Se:s.blendFunc(s.ONE,s.ONE);break;case Rh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ph:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Vt("WebGLState: Invalid blending: ",N);break}else switch(N){case Yn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Se:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Rh:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ph:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",N);break}S=null,_=null,E=null,y=null,M.set(0,0,0),P=0,g=N,A=Pt}return}ot=ot||Z,lt=lt||Y,Ct=Ct||ut,(Z!==x||ot!==w)&&(s.blendEquationSeparate(ce[Z],ce[ot]),x=Z,w=ot),(Y!==S||ut!==_||lt!==E||Ct!==y)&&(s.blendFuncSeparate(Yt[Y],Yt[ut],Yt[lt],Yt[Ct]),S=Y,_=ut,E=lt,y=Ct),(qt.equals(M)===!1||rt!==P)&&(s.blendColor(qt.r,qt.g,qt.b,rt),M.copy(qt),P=rt),g=N,A=!1}function be(N,Z){N.side===Te?wt(s.CULL_FACE):gt(s.CULL_FACE);let Y=N.side===je;Z&&(Y=!Y),Ye(Y),N.blending===Yn&&N.transparent===!1?Ce(_n):Ce(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let ut=N.stencilWrite;a.setTest(ut),ut&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Re(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?gt(s.SAMPLE_ALPHA_TO_COVERAGE):wt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(N){I!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),I=N)}function ue(N){N!==Lf?(gt(s.CULL_FACE),N!==F&&(N===Ch?s.cullFace(s.BACK):N===Df?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):wt(s.CULL_FACE),F=N}function Ri(N){N!==U&&(B&&s.lineWidth(N),U=N)}function Re(N,Z,Y){N?(gt(s.POLYGON_OFFSET_FILL),(R!==Z||z!==Y)&&(R=Z,z=Y,o.getReversed()&&(Z=-Z,Y=-Y),s.polygonOffset(Z,Y))):wt(s.POLYGON_OFFSET_FILL)}function fi(N){N?gt(s.SCISSOR_TEST):wt(s.SCISSOR_TEST)}function pi(N){N===void 0&&(N=s.TEXTURE0+V-1),J!==N&&(s.activeTexture(N),J=N)}function ci(N,Z,Y){Y===void 0&&(J===null?Y=s.TEXTURE0+V-1:Y=J);let ut=tt[Y];ut===void 0&&(ut={type:void 0,texture:void 0},tt[Y]=ut),(ut.type!==N||ut.texture!==Z)&&(J!==Y&&(s.activeTexture(Y),J=Y),s.bindTexture(N,Z||Rt[N]),ut.type=N,ut.texture=Z)}function k(){let N=tt[J];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function mi(){try{s.compressedTexImage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function fe(){try{s.compressedTexImage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function pe(){try{s.texSubImage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function mt(){try{s.texSubImage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function we(){try{s.compressedTexSubImage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function It(){try{s.compressedTexSubImage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function zt(){try{s.texStorage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function C(){try{s.texStorage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function b(){try{s.texImage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function G(){try{s.texImage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function nt(N){return u[N]!==void 0?u[N]:s.getParameter(N)}function Q(N,Z){u[N]!==Z&&(s.pixelStorei(N,Z),u[N]=Z)}function ct(N){$.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),$.copy(N))}function ft(N){at.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),at.copy(N))}function K(N,Z){let Y=l.get(Z);Y===void 0&&(Y=new WeakMap,l.set(Z,Y));let ut=Y.get(N);ut===void 0&&(ut=s.getUniformBlockIndex(Z,N.name),s.uniformBlockBinding(Z,ut,ut),Y.set(N,ut))}function j(N,Z,Y){let ot=l.get(Z).get(N);c[ot]!==Y&&(s.bindBufferBase(s.UNIFORM_BUFFER,ot,Y),c[ot]=Y)}function ht(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},J=null,tt={},d={},c={},f=new WeakMap,m=[],v=null,p=!1,g=null,x=null,S=null,_=null,w=null,E=null,y=null,M=new st(0,0,0),P=0,A=!1,I=null,F=null,U=null,R=null,z=null,$.set(0,0,s.canvas.width,s.canvas.height),at.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:gt,disable:wt,bindFramebuffer:ye,drawBuffers:Lt,useProgram:se,setBlending:Ce,setMaterial:be,setFlipSided:Ye,setCullFace:ue,setLineWidth:Ri,setPolygonOffset:Re,setScissorTest:fi,activeTexture:pi,bindTexture:ci,unbindTexture:k,compressedTexImage2D:mi,compressedTexImage3D:fe,texImage2D:b,texImage3D:G,pixelStorei:Q,getParameter:nt,updateUBOMapping:K,uniformBlockBinding:j,texStorage2D:zt,texStorage3D:C,texSubImage2D:pe,texSubImage3D:mt,compressedTexSubImage2D:we,compressedTexSubImage3D:It,scissor:ct,viewport:ft,reset:ht}}function O_(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Dt,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,v=new FinalizationRegistry(C=>m.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return p?new OffscreenCanvas(C,b):Fr("canvas")}function x(C,b,G){let nt=1,Q=zt(C);if((Q.width>G||Q.height>G)&&(nt=G/Math.max(Q.width,Q.height)),nt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ct=Math.floor(nt*Q.width),ft=Math.floor(nt*Q.height);d===void 0&&(d=g(ct,ft));let K=b?g(ct,ft):d;return K.width=ct,K.height=ft,K.getContext("2d").drawImage(C,0,0,ct,ft),Nt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ct+"x"+ft+")."),K}else return"data"in C&&Nt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function S(C){return C.generateMipmaps}function _(C){s.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(C,b,G,nt,Q,ct=!1){if(C!==null){if(s[C]!==void 0)return s[C];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ft;nt&&(ft=t.get("EXT_texture_norm16"),ft||Nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=b;if(b===s.RED&&(G===s.FLOAT&&(K=s.R32F),G===s.HALF_FLOAT&&(K=s.R16F),G===s.UNSIGNED_BYTE&&(K=s.R8),G===s.UNSIGNED_SHORT&&ft&&(K=ft.R16_EXT),G===s.SHORT&&ft&&(K=ft.R16_SNORM_EXT)),b===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.R8UI),G===s.UNSIGNED_SHORT&&(K=s.R16UI),G===s.UNSIGNED_INT&&(K=s.R32UI),G===s.BYTE&&(K=s.R8I),G===s.SHORT&&(K=s.R16I),G===s.INT&&(K=s.R32I)),b===s.RG&&(G===s.FLOAT&&(K=s.RG32F),G===s.HALF_FLOAT&&(K=s.RG16F),G===s.UNSIGNED_BYTE&&(K=s.RG8),G===s.UNSIGNED_SHORT&&ft&&(K=ft.RG16_EXT),G===s.SHORT&&ft&&(K=ft.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.RG8UI),G===s.UNSIGNED_SHORT&&(K=s.RG16UI),G===s.UNSIGNED_INT&&(K=s.RG32UI),G===s.BYTE&&(K=s.RG8I),G===s.SHORT&&(K=s.RG16I),G===s.INT&&(K=s.RG32I)),b===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.RGB8UI),G===s.UNSIGNED_SHORT&&(K=s.RGB16UI),G===s.UNSIGNED_INT&&(K=s.RGB32UI),G===s.BYTE&&(K=s.RGB8I),G===s.SHORT&&(K=s.RGB16I),G===s.INT&&(K=s.RGB32I)),b===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),G===s.UNSIGNED_INT&&(K=s.RGBA32UI),G===s.BYTE&&(K=s.RGBA8I),G===s.SHORT&&(K=s.RGBA16I),G===s.INT&&(K=s.RGBA32I)),b===s.RGB&&(G===s.UNSIGNED_SHORT&&ft&&(K=ft.RGB16_EXT),G===s.SHORT&&ft&&(K=ft.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),b===s.RGBA){let j=ct?Dr:Kt.getTransfer(Q);G===s.FLOAT&&(K=s.RGBA32F),G===s.HALF_FLOAT&&(K=s.RGBA16F),G===s.UNSIGNED_BYTE&&(K=j===re?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&ft&&(K=ft.RGBA16_EXT),G===s.SHORT&&ft&&(K=ft.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function y(C,b){let G;return C?b===null||b===Wi||b===xs?G=s.DEPTH24_STENCIL8:b===Ni?G=s.DEPTH32F_STENCIL8:b===nr&&(G=s.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Wi||b===xs?G=s.DEPTH_COMPONENT24:b===Ni?G=s.DEPTH_COMPONENT32F:b===nr&&(G=s.DEPTH_COMPONENT16),G}function M(C,b){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==He&&C.minFilter!==ui?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function P(C){let b=new WeakRef(C);i.get(C).__ref=b,m.add(b),v.register(C,b,b)}function A(C){let b=i.get(C).__ref;b!==void 0&&(m.delete(b),v.unregister(b))}function I(C){U(C.target)}function F(C){R(C.target)}function U(C){C.removeEventListener("dispose",I),A(C),V(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function R(C){C.removeEventListener("dispose",F),A(C),et(C)}function z(){for(let C of m){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?R(b):U(b))}m.clear(),u.clear()}function V(C){let b=i.get(C);if(b.__webglInit===void 0)return;let G=C.source,nt=f.get(G);if(nt){let Q=nt[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&B(C),Object.keys(nt).length===0&&f.delete(G)}i.remove(C)}function B(C){let b=i.get(C);s.deleteTexture(b.__webglTexture);let G=C.source,nt=f.get(G);delete nt[b.__cacheKey],o.memory.textures--}function et(C){let b=i.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&U(G),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let ct=0;ct<b.__webglFramebuffer[Q].length;ct++)s.deleteFramebuffer(b.__webglFramebuffer[Q][ct]);else s.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)s.deleteFramebuffer(b.__webglFramebuffer[Q]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let nt=C.textures;for(let Q=0,ct=nt.length;Q<ct;Q++){let ft=i.get(nt[Q]);ft.__webglTexture&&(s.deleteTexture(ft.__webglTexture),o.memory.textures--),i.remove(nt[Q])}i.remove(C)}let q=0;function J(){q=0}function tt(){return q}function _t(C){q=C}function Ut(){let C=q;return C>=n.maxTextures&&Nt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+n.maxTextures),q+=1,C}function $(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function at(C,b){let G=i.get(C);if(C.isVideoTexture&&we(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let nt=C.image;if(nt===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{be(G,C,b);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+b)}function St(C,b){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){be(G,C,b);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+b)}function Rt(C,b){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){be(G,C,b);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+b)}function gt(C,b){let G=i.get(C);if(C.version>0&&G.__version!==C.version){Ye(G,C,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+b)}let wt={[Na]:s.REPEAT,[Ki]:s.CLAMP_TO_EDGE,[Fa]:s.MIRRORED_REPEAT},ye={[He]:s.NEAREST,[ep]:s.NEAREST_MIPMAP_NEAREST,[so]:s.NEAREST_MIPMAP_LINEAR,[ui]:s.LINEAR,[ac]:s.LINEAR_MIPMAP_NEAREST,[Sn]:s.LINEAR_MIPMAP_LINEAR},Lt={[rp]:s.NEVER,[Wh]:s.ALWAYS,[op]:s.LESS,[Hh]:s.LEQUAL,[ap]:s.EQUAL,[Gh]:s.GEQUAL,[cp]:s.GREATER,[lp]:s.NOTEQUAL};function se(C,b){if(b.type===Ni&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ui||b.magFilter===ac||b.magFilter===so||b.magFilter===Sn||b.minFilter===ui||b.minFilter===ac||b.minFilter===so||b.minFilter===Sn)&&Nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,wt[b.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,wt[b.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,wt[b.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,ye[b.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,ye[b.minFilter]),b.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Lt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===He||b.minFilter!==so&&b.minFilter!==Sn||b.type===Ni&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,n.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ce(C,b){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",I),P(b));let nt=b.source,Q=f.get(nt);Q===void 0&&(Q={},f.set(nt,Q));let ct=$(b);if(ct!==C.__cacheKey){Q[ct]===void 0&&(Q[ct]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),Q[ct].usedTimes++;let ft=Q[C.__cacheKey];ft!==void 0&&(Q[C.__cacheKey].usedTimes--,ft.usedTimes===0&&B(b)),C.__cacheKey=ct,C.__webglTexture=Q[ct].texture}return G}function Yt(C,b,G){return Math.floor(Math.floor(C/G)/b)}function Ce(C,b,G,nt){let ct=C.updateRanges;if(ct.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,G,nt,b.data);else{ct.sort((N,Z)=>N.start-Z.start);let ft=0;for(let N=1;N<ct.length;N++){let Z=ct[ft],Y=ct[N],ut=Z.start+Z.count,ot=Yt(Y.start,b.width,4),lt=Yt(Z.start,b.width,4);Y.start<=ut+1&&ot===lt&&Yt(Y.start+Y.count-1,b.width,4)===ot?Z.count=Math.max(Z.count,Y.start+Y.count-Z.start):(++ft,ct[ft]=Y)}ct.length=ft+1;let K=e.getParameter(s.UNPACK_ROW_LENGTH),j=e.getParameter(s.UNPACK_SKIP_PIXELS),ht=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let N=0,Z=ct.length;N<Z;N++){let Y=ct[N],ut=Math.floor(Y.start/4),ot=Math.ceil(Y.count/4),lt=ut%b.width,Ct=Math.floor(ut/b.width),qt=ot,rt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(s.TEXTURE_2D,0,lt,Ct,qt,rt,G,nt,b.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,K),e.pixelStorei(s.UNPACK_SKIP_PIXELS,j),e.pixelStorei(s.UNPACK_SKIP_ROWS,ht)}}function be(C,b,G){let nt=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(nt=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(nt=s.TEXTURE_3D);let Q=ce(C,b),ct=b.source;e.bindTexture(nt,C.__webglTexture,s.TEXTURE0+G);let ft=i.get(ct);if(ct.version!==ft.__version||Q===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let rt=Kt.getPrimaries(Kt.workingColorSpace),Pt=b.colorSpace===bn?null:Kt.getPrimaries(b.colorSpace),Wt=b.colorSpace===bn||rt===Pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let j=x(b.image,!1,n.maxTextureSize);j=It(b,j);let ht=r.convert(b.format,b.colorSpace),N=r.convert(b.type),Z=E(b.internalFormat,ht,N,b.normalized,b.colorSpace,b.isVideoTexture);se(nt,b);let Y,ut=b.mipmaps,ot=b.isVideoTexture!==!0,lt=ft.__version===void 0||Q===!0,Ct=ct.dataReady,qt=M(b,j);if(b.isDepthTexture)Z=y(b.format===Mn,b.type),lt&&(ot?e.texStorage2D(s.TEXTURE_2D,1,Z,j.width,j.height):e.texImage2D(s.TEXTURE_2D,0,Z,j.width,j.height,0,ht,N,null));else if(b.isDataTexture)if(ut.length>0){ot&&lt&&e.texStorage2D(s.TEXTURE_2D,qt,Z,ut[0].width,ut[0].height);for(let rt=0,Pt=ut.length;rt<Pt;rt++)Y=ut[rt],ot?Ct&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,Y.width,Y.height,ht,N,Y.data):e.texImage2D(s.TEXTURE_2D,rt,Z,Y.width,Y.height,0,ht,N,Y.data);b.generateMipmaps=!1}else ot?(lt&&e.texStorage2D(s.TEXTURE_2D,qt,Z,j.width,j.height),Ct&&Ce(b,j,ht,N)):e.texImage2D(s.TEXTURE_2D,0,Z,j.width,j.height,0,ht,N,j.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ot&&lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,qt,Z,ut[0].width,ut[0].height,j.depth);for(let rt=0,Pt=ut.length;rt<Pt;rt++)if(Y=ut[rt],b.format!==qi)if(ht!==null)if(ot){if(Ct)if(b.layerUpdates.size>0){let Wt=Zh(Y.width,Y.height,b.format,b.type);for(let vt of b.layerUpdates){let he=Y.data.subarray(vt*Wt/Y.data.BYTES_PER_ELEMENT,(vt+1)*Wt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,vt,Y.width,Y.height,1,ht,he)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,Y.width,Y.height,j.depth,ht,Y.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,rt,Z,Y.width,Y.height,j.depth,0,Y.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Ct&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,Y.width,Y.height,j.depth,ht,N,Y.data):e.texImage3D(s.TEXTURE_2D_ARRAY,rt,Z,Y.width,Y.height,j.depth,0,ht,N,Y.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ot&&lt&&e.texStorage2D(s.TEXTURE_2D,qt,Z,ut[0].width,ut[0].height);for(let rt=0,Pt=ut.length;rt<Pt;rt++)Y=ut[rt],b.format!==qi?ht!==null?ot?Ct&&e.compressedTexSubImage2D(s.TEXTURE_2D,rt,0,0,Y.width,Y.height,ht,Y.data):e.compressedTexImage2D(s.TEXTURE_2D,rt,Z,Y.width,Y.height,0,Y.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Ct&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,Y.width,Y.height,ht,N,Y.data):e.texImage2D(s.TEXTURE_2D,rt,Z,Y.width,Y.height,0,ht,N,Y.data)}else if(b.isDataArrayTexture)if(ot){if(lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,qt,Z,j.width,j.height,j.depth),Ct)if(b.layerUpdates.size>0){let rt=Zh(j.width,j.height,b.format,b.type);for(let Pt of b.layerUpdates){let Wt=j.data.subarray(Pt*rt/j.data.BYTES_PER_ELEMENT,(Pt+1)*rt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Pt,j.width,j.height,1,ht,N,Wt)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ht,N,j.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Z,j.width,j.height,j.depth,0,ht,N,j.data);else if(b.isData3DTexture)ot?(lt&&e.texStorage3D(s.TEXTURE_3D,qt,Z,j.width,j.height,j.depth),Ct&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ht,N,j.data)):e.texImage3D(s.TEXTURE_3D,0,Z,j.width,j.height,j.depth,0,ht,N,j.data);else if(b.isFramebufferTexture){if(lt)if(ot)e.texStorage2D(s.TEXTURE_2D,qt,Z,j.width,j.height);else{let rt=j.width,Pt=j.height;for(let Wt=0;Wt<qt;Wt++)e.texImage2D(s.TEXTURE_2D,Wt,Z,rt,Pt,0,ht,N,null),rt>>=1,Pt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in s){let rt=s.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),j.parentNode!==rt){rt.appendChild(j),u.add(b),rt.onpaint=Pt=>{let Wt=Pt.changedElements;for(let vt of u)Wt.includes(vt.image)&&(vt.needsUpdate=!0)},rt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,j);else{let Wt=s.RGBA,vt=s.RGBA,he=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Wt,vt,he,j)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ut.length>0){if(ot&&lt){let rt=zt(ut[0]);e.texStorage2D(s.TEXTURE_2D,qt,Z,rt.width,rt.height)}for(let rt=0,Pt=ut.length;rt<Pt;rt++)Y=ut[rt],ot?Ct&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,ht,N,Y):e.texImage2D(s.TEXTURE_2D,rt,Z,ht,N,Y);b.generateMipmaps=!1}else if(ot){if(lt){let rt=zt(j);e.texStorage2D(s.TEXTURE_2D,qt,Z,rt.width,rt.height)}Ct&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ht,N,j)}else e.texImage2D(s.TEXTURE_2D,0,Z,ht,N,j);S(b)&&b.mipmapsAutoUpdate===!0&&_(nt),ft.__version=ct.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Ye(C,b,G){if(b.image.length!==6)return;let nt=ce(C,b),Q=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+G);let ct=i.get(Q);if(Q.version!==ct.__version||nt===!0){e.activeTexture(s.TEXTURE0+G);let ft=Kt.getPrimaries(Kt.workingColorSpace),K=b.colorSpace===bn?null:Kt.getPrimaries(b.colorSpace),j=b.colorSpace===bn||ft===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ht=b.isCompressedTexture||b.image[0].isCompressedTexture,N=b.image[0]&&b.image[0].isDataTexture,Z=[];for(let vt=0;vt<6;vt++)!ht&&!N?Z[vt]=x(b.image[vt],!0,n.maxCubemapSize):Z[vt]=N?b.image[vt].image:b.image[vt],Z[vt]=It(b,Z[vt]);let Y=Z[0],ut=r.convert(b.format,b.colorSpace),ot=r.convert(b.type),lt=E(b.internalFormat,ut,ot,b.normalized,b.colorSpace),Ct=b.isVideoTexture!==!0,qt=ct.__version===void 0||nt===!0,rt=Q.dataReady,Pt=M(b,Y);se(s.TEXTURE_CUBE_MAP,b);let Wt;if(b.isDepthTexture){if(lt=y(b.format===Mn,b.type),qt)if(Ct)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,lt,Y.width,Y.height);else for(let vt=0;vt<6;vt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,lt,Y.width,Y.height,0,ut,ot,null)}else if(ht){Ct&&qt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Pt,lt,Y.width,Y.height);for(let vt=0;vt<6;vt++){Wt=Z[vt].mipmaps;for(let he=0;he<Wt.length;he++){let ke=Wt[he];b.format!==qi?ut!==null?Ct?rt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,he,0,0,ke.width,ke.height,ut,ke.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,he,lt,ke.width,ke.height,0,ke.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,he,0,0,ke.width,ke.height,ut,ot,ke.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,he,lt,ke.width,ke.height,0,ut,ot,ke.data)}}}else{if(Wt=b.mipmaps,Ct&&qt){Wt.length>0&&Pt++;let vt=zt(Z[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Pt,lt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(N){Ct?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Z[vt].width,Z[vt].height,ut,ot,Z[vt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,lt,Z[vt].width,Z[vt].height,0,ut,ot,Z[vt].data);for(let he=0;he<Wt.length;he++){let Ln=Wt[he].image[vt].image;Ct?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,he+1,0,0,Ln.width,Ln.height,ut,ot,Ln.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,he+1,lt,Ln.width,Ln.height,0,ut,ot,Ln.data)}}else{Ct?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ut,ot,Z[vt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,lt,ut,ot,Z[vt]);for(let he=0;he<Wt.length;he++){let ke=Wt[he];Ct?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,he+1,0,0,ut,ot,ke.image[vt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,he+1,lt,ut,ot,ke.image[vt])}}}S(b)&&b.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),ct.__version=Q.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ue(C,b,G,nt,Q,ct){let ft=r.convert(G.format,G.colorSpace),K=r.convert(G.type),j=E(G.internalFormat,ft,K,G.normalized,G.colorSpace),ht=i.get(b),N=i.get(G);if(N.__renderTarget=b,!ht.__hasExternalTextures){let Z=Math.max(1,b.width>>ct),Y=Math.max(1,b.height>>ct);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,ct,j,Z,Y,b.depth,0,ft,K,null):e.texImage2D(Q,ct,j,Z,Y,0,ft,K,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),mt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,Q,N.__webglTexture,0,pe(b)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,nt,Q,N.__webglTexture,ct),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ri(C,b,G){if(s.bindRenderbuffer(s.RENDERBUFFER,C),b.depthBuffer){let nt=b.depthTexture,Q=nt&&nt.isDepthTexture?nt.type:null,ct=y(b.stencilBuffer,Q),ft=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;mt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pe(b),ct,b.width,b.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,pe(b),ct,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,ct,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,C)}else{let nt=b.textures;for(let Q=0;Q<nt.length;Q++){let ct=nt[Q],ft=r.convert(ct.format,ct.colorSpace),K=r.convert(ct.type),j=E(ct.internalFormat,ft,K,ct.normalized,ct.colorSpace);mt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pe(b),j,b.width,b.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,pe(b),j,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,j,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Re(C,b,G){let nt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(b.depthTexture);Q.__renderTarget=b;let ct=nt?b.depthTexture.image[0]:b.depthTexture.image;(!Q.__webglTexture||ct.width!==b.width||ct.height!==b.height)&&(ct.width=b.width,ct.height=b.height,b.depthTexture.needsUpdate=!0),nt?gt(b.depthTexture,0):at(b.depthTexture,0);let ft=Q.__webglTexture,K=pe(b),j=nt?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,ht=b.depthTexture.format===Mn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===vn)mt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,j,ft,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,ht,j,ft,0);else if(b.depthTexture.format===Mn)mt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,j,ft,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,ht,j,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fi(C){let b=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let nt=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),nt){let Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,nt.removeEventListener("dispose",Q)};nt.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=nt}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(G)for(let nt=0;nt<6;nt++)Re(b.__webglFramebuffer[nt],C,nt);else C.texture.mipmaps.length>0?Re(b.__webglFramebuffer[0],C,0):Re(b.__webglFramebuffer,C,0);else if(G){b.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[nt]),b.__webglDepthbuffer[nt]===void 0)b.__webglDepthbuffer[nt]=s.createRenderbuffer(),Ri(b.__webglDepthbuffer[nt],C,!1);else{let Q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=b.__webglDepthbuffer[nt];s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ct)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),Ri(b.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ct)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function pi(C,b,G){let nt=i.get(C);b!==void 0&&ue(nt.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&fi(C)}function ci(C){let b=C.texture,G=i.get(C),nt=i.get(b);C.addEventListener("dispose",F),P(C);let Q=C.textures,ct=C.isWebGLCubeRenderTarget===!0,ft=Q.length>1;if(ft||(nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture()),nt.__version=b.version,o.memory.textures++),ct){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(b.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let j=0;j<b.mipmaps.length;j++)G.__webglFramebuffer[K][j]=s.createFramebuffer()}else G.__webglFramebuffer[K]=s.createFramebuffer()}else{if(b.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<b.mipmaps.length;K++)G.__webglFramebuffer[K]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(ft)for(let K=0,j=Q.length;K<j;K++){let ht=i.get(Q[K]);ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&mt(C)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){let j=Q[K];G.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[K]);let ht=r.convert(j.format,j.colorSpace),N=r.convert(j.type),Z=E(j.internalFormat,ht,N,j.normalized,j.colorSpace,C.isXRRenderTarget===!0),Y=pe(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,Z,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,G.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),Ri(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ct){e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture),se(s.TEXTURE_CUBE_MAP,b);for(let K=0;K<6;K++)if(b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)ue(G.__webglFramebuffer[K][j],C,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else ue(G.__webglFramebuffer[K],C,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);S(b)?_(s.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let K=0,j=Q.length;K<j;K++){let ht=Q[K],N=i.get(ht),Z=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Z,N.__webglTexture),se(Z,ht),ue(G.__webglFramebuffer,C,ht,s.COLOR_ATTACHMENT0+K,Z,0),S(ht)&&_(Z)}e.unbindTexture()}else{let K=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,nt.__webglTexture),se(K,b),b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)ue(G.__webglFramebuffer[j],C,b,s.COLOR_ATTACHMENT0,K,j);else ue(G.__webglFramebuffer,C,b,s.COLOR_ATTACHMENT0,K,0);S(b)?_(K):b.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&fi(C)}function k(C){let b=C.textures;for(let G=0,nt=b.length;G<nt;G++){let Q=b[G];if(S(Q)&&Q.mipmapsAutoUpdate===!0){let ct=w(C),ft=i.get(Q).__webglTexture;e.bindTexture(ct,ft),_(ct),e.unbindTexture()}}}let mi=[];function fe(C){if(C.samples>0){if(mt(C)===!1){let b=C.textures,G=C.width,nt=C.height,Q=s.COLOR_BUFFER_BIT,ct=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=i.get(C),K=b.length>1;if(K)for(let ht=0;ht<b.length;ht++)e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ht=0;ht<b.length;ht++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let N=i.get(b[ht]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,N,0)}s.blitFramebuffer(0,0,G,nt,0,0,G,nt,Q,s.NEAREST),c===!0&&(mi.length=0,mi.push(s.COLOR_ATTACHMENT0+ht),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&mi.push(ct),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,mi))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let ht=0;ht<b.length;ht++){e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let N=i.get(b[ht]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,N,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let b=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function pe(C){return Math.min(n.maxSamples,C.samples)}function mt(C){let b=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function we(C){let b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function It(C,b){let G=C.colorSpace,nt=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Lr&&G!==bn&&(Kt.getTransfer(G)===re?(nt!==qi||Q!==wi)&&Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",G)),b}function zt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Ut,this.resetTextureUnits=J,this.getTextureUnits=tt,this.setTextureUnits=_t,this.setTexture2D=at,this.setTexture2DArray=St,this.setTexture3D=Rt,this.setTextureCube=gt,this.rebindTextures=pi,this.setupRenderTarget=ci,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=fi,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=mt,this.dispose=z}function U_(s,t){function e(i,n=bn){let r,o=Kt.getTransfer(n);if(i===wi)return s.UNSIGNED_BYTE;if(i===lc)return s.UNSIGNED_SHORT_4_4_4_4;if(i===hc)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Uh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===kh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fh)return s.BYTE;if(i===Oh)return s.SHORT;if(i===nr)return s.UNSIGNED_SHORT;if(i===cc)return s.INT;if(i===Wi)return s.UNSIGNED_INT;if(i===Ni)return s.FLOAT;if(i===De)return s.HALF_FLOAT;if(i===Bh)return s.ALPHA;if(i===zh)return s.RGB;if(i===qi)return s.RGBA;if(i===vn)return s.DEPTH_COMPONENT;if(i===Mn)return s.DEPTH_STENCIL;if(i===uc)return s.RED;if(i===dc)return s.RED_INTEGER;if(i===$n)return s.RG;if(i===fc)return s.RG_INTEGER;if(i===pc)return s.RGBA_INTEGER;if(i===ro||i===oo||i===ao||i===co)if(o===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===mc||i===gc||i===vc||i===xc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yc||i===_c||i===Sc||i===Mc||i===bc||i===lo||i===Tc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===yc||i===_c)return o===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Sc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Mc)return r.COMPRESSED_R11_EAC;if(i===bc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===lo)return r.COMPRESSED_RG11_EAC;if(i===Tc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ec||i===wc||i===Ac||i===Cc||i===Rc||i===Pc||i===Ic||i===Lc||i===Dc||i===Nc||i===Fc||i===Oc||i===Uc||i===kc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ec)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ac)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ic)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Oc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Uc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bc||i===zc||i===Vc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Bc)return o===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hc||i===Gc||i===ho||i===Wc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Hc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var k_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B_=`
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

}`,uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Gr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ht({vertexShader:k_,fragmentShader:B_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new tn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},du=class extends ji{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,v=typeof XRWebGLBinding<"u",p=new uu,g={},x=e.getContextAttributes(),S=null,_=null,w=[],E=[],y=new Dt,M=null,P=null,A=new ei;A.viewport=new te;let I=new ei;I.viewport=new te;let F=[A,I],U=new nc,R=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let at=w[$];return at===void 0&&(at=new Ys,w[$]=at),at.getTargetRaySpace()},this.getControllerGrip=function($){let at=w[$];return at===void 0&&(at=new Ys,w[$]=at),at.getGripSpace()},this.getHand=function($){let at=w[$];return at===void 0&&(at=new Ys,w[$]=at),at.getHandSpace()};function V($){let at=E.indexOf($.inputSource);if(at===-1)return;let St=w[at];St!==void 0&&(St.update($.inputSource,$.frame,l||o),St.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){n.removeEventListener("select",V),n.removeEventListener("selectstart",V),n.removeEventListener("selectend",V),n.removeEventListener("squeeze",V),n.removeEventListener("squeezestart",V),n.removeEventListener("squeezeend",V),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",et);for(let $=0;$<w.length;$++){let at=E[$];at!==null&&(E[$]=null,w[$].disconnect(at))}R=null,z=null,p.reset();for(let $ in g)delete g[$];if(t.setRenderTarget(S),f=null,d=null,u=null,n=null,_=null,Ut.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(y.width,y.height,!1),P!==null){let $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function($){if(n=$,n!==null){if(S=t.getRenderTarget(),n.addEventListener("select",V),n.addEventListener("selectstart",V),n.addEventListener("selectend",V),n.addEventListener("squeeze",V),n.addEventListener("squeezestart",V),n.addEventListener("squeezeend",V),n.addEventListener("end",B),n.addEventListener("inputsourceschange",et),x.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Rt=null,gt=null;x.depth&&(gt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=x.stencil?Mn:vn,Rt=x.stencil?xs:Wi);let wt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(wt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Ae(d.textureWidth,d.textureHeight,{format:qi,type:wi,depthTexture:new yn(d.textureWidth,d.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let St={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,St),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ae(f.framebufferWidth,f.framebufferHeight,{format:qi,type:wi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await n.requestReferenceSpace(a),Ut.setContext(n),Ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function et($){for(let at=0;at<$.removed.length;at++){let St=$.removed[at],Rt=E.indexOf(St);Rt>=0&&(E[Rt]=null,w[Rt].disconnect(St))}for(let at=0;at<$.added.length;at++){let St=$.added[at],Rt=E.indexOf(St);if(Rt===-1){for(let wt=0;wt<w.length;wt++)if(wt>=E.length){E.push(St),Rt=wt;break}else if(E[wt]===null){E[wt]=St,Rt=wt;break}if(Rt===-1)break}let gt=w[Rt];gt&&gt.connect(St)}}function q($,at){at===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(at.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(n===null)return;let at=$.near,St=$.far;p.texture!==null&&(p.depthNear>0&&(at=p.depthNear),p.depthFar>0&&(St=p.depthFar)),U.near=I.near=A.near=at,U.far=I.far=A.far=St,(R!==U.near||z!==U.far)&&(n.updateRenderState({depthNear:U.near,depthFar:U.far}),R=U.near,z=U.far),U.layers.mask=$.layers.mask|6,A.layers.mask=U.layers.mask&-5,I.layers.mask=U.layers.mask&-3;let Rt=$.parent,gt=U.cameras;q(U,Rt);for(let wt=0;wt<gt.length;wt++)q(gt[wt],Rt);U.projectionMatrix.copy(A.projectionMatrix),U.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),J($,U,Rt)};function J($,at,St){St===null?$.matrix.copy(at.matrixWorld):($.matrix.copy(St.matrixWorld),$.matrix.invert(),$.matrix.multiply(at.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(at.projectionMatrix),$.projectionMatrixInverse.copy(at.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ua*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function($){return g[$]};let tt=null;function _t($,at){if(h=at.getViewerPose(l||o),m=at,h!==null){let St=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Rt=!1;St.length!==U.cameras.length&&(U.cameras.length=0,Rt=!0);for(let Lt=0;Lt<St.length;Lt++){let se=St[Lt],ce=null;if(f!==null)ce=f.getViewport(se);else{let Ce=u.getViewSubImage(d,se);ce=Ce.viewport,Lt===0&&(t.setRenderTargetTextures(_,Ce.colorTexture,Ce.depthStencilTexture),t.setRenderTarget(_))}let Yt=F[Lt];Yt===void 0&&(Yt=new ei,Yt.layers.enable(Lt),Yt.viewport=new te,F[Lt]=Yt),Yt.matrix.fromArray(se.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(se.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(ce.x,ce.y,ce.width,ce.height),Lt===0&&(U.matrix.copy(Yt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Rt===!0&&U.cameras.push(Yt)}let gt=n.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let Lt=u.getDepthInformation(St[0]);Lt&&Lt.isValid&&Lt.texture&&p.init(Lt,n.renderState)}if(gt&&gt.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let Lt=0;Lt<St.length;Lt++){let se=St[Lt].camera;if(se){let ce=g[se];ce||(ce=new Gr,g[se]=ce);let Yt=u.getCameraImage(se);ce.sourceTexture=Yt}}}}for(let St=0;St<w.length;St++){let Rt=E[St],gt=w[St];Rt!==null&&gt!==void 0&&gt.update(Rt,at,l||o)}tt&&tt($,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),m=null}let Ut=new zp;Ut.setAnimationLoop(_t),this.setAnimationLoop=function($){tt=$},this.dispose=function(){}}},z_=new jt,jp=new Bt;jp.set(-1,0,0,0,1,0,0,0,1);function V_(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,$h(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function n(p,g,x,S,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,_)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,x,S):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===je&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===je&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let x=t.get(g),S=x.envMap,_=x.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(z_.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(jp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,x,S){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=S*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,x){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===je&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){let x=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function H_(s,t,e,i){let n={},r={};function o(x,S){let _=S.program;i.uniformBlockBinding(x,_,n[x.id])}function a(x,S){let _=n[x.id];_===void 0&&(m(x),_=c(x),n[x.id]=_,x.addEventListener("dispose",p));let w=S.program;i.updateUBOMapping(x,w);let E=t.render.frame;r[x.id]!==E&&(l(x),r[x.id]=E)}function c(x){let S=s.createBuffer(),_=x.__size,w=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,_,w),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function l(x){let S=n[x.id],_=x.uniforms,w=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let E=0,y=_.length;E<y;E++){let M=_[E];if(Array.isArray(M))for(let P=0,A=M.length;P<A;P++)h(M[P],E,P,w);else h(M,E,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(x,S,_,w){if(d(x,S,_,w)===!0){let E=x.__offset,y=x.value;if(Array.isArray(y)){let M=0;for(let P=0;P<y.length;P++){let A=y[P],I=v(A,!0);u(A,x.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,x.__data)}}function u(x,S,_){typeof x=="number"||typeof x=="boolean"?S[_]=x:x.isMatrix3?(S[_]=x.elements[0],S[_+1]=x.elements[1],S[_+2]=x.elements[2],S[_+3]=0,S[_+4]=x.elements[3],S[_+5]=x.elements[4],S[_+6]=x.elements[5],S[_+7]=0,S[_+8]=x.elements[6],S[_+9]=x.elements[7],S[_+10]=x.elements[8],S[_+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-_),_):x.toArray(S,_)}function d(x,S,_,w){let E=x.value,y=S+"_"+_;if(Array.isArray(E)){w[y]===void 0&&(w[y]=[]);let M=w[y],P=!1;for(let A=0;A<E.length;A++)f(E[A],M,A)===!0&&(P=!0);return P}return f(E,w,y)}function f(x,S,_){if(S[_]===void 0)return typeof x=="number"||typeof x=="boolean"?S[_]=x:ArrayBuffer.isView(x)?S[_]=x.slice():S[_]=x.clone(),!0;{let w=S[_];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return S[_]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function m(x){let S=x.uniforms,_=0,w=16;for(let y=0,M=S.length;y<M;y++){let P=Array.isArray(S[y])?S[y]:[S[y]];for(let A=0,I=P.length;A<I;A++){let F=P[A],U=Array.isArray(F.value)?F.value:[F.value],R=Array.isArray(S[y])||Array.isArray(F.value),z=_;for(let B=0,et=U.length;B<et;B++){let q=U[B],J=v(q,R),tt=_%w,_t=tt%J.boundary,Ut=tt+_t;_+=_t,Ut!==0&&w-Ut<J.storage&&(_+=w-Ut),B===0&&(z=_),_+=J.storage}let V=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new V((_-z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=z}}let E=_%w;return E>0&&(_+=w-E),x.__size=_,x.__cache={},this}function v(x,S){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=16,_.storage=48):x.isMatrix4?(_.boundary=16,_.storage=64):x.isTexture?Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(_.boundary=16,_.storage=x.byteLength):Nt("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(x){let S=x.target;S.removeEventListener("dispose",p),s.deleteBuffer(n[S.id]),delete n[S.id],delete r[S.id]}function g(){for(let x in n)s.deleteBuffer(n[x]);n={},r={}}return{bind:o,update:a,dispose:g}}var G_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),en=null;function W_(){return en===null&&(en=new zr(G_,16,16,$n,De),en.name="DFG_LUT",en.minFilter=ui,en.magFilter=ui,en.wrapS=Ki,en.wrapT=Ki,en.generateMipmaps=!1,en.needsUpdate=!0),en}var $c=class{constructor(t={}){let{canvas:e=up(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=wi}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let v=f,p=new Set([pc,fc,dc]),g=new Set([wi,Wi,nr,xs,lc,hc]),x=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},w=null,E=null,y=[],M=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,F=null,U=null,R=null,z=null;this._outputColorSpace=hi;let V=0,B=0,et=null,q=-1,J=null,tt=new te,_t=new te,Ut=null,$=new st(0),at=0,St=e.width,Rt=e.height,gt=1,wt=null,ye=null,Lt=new te(0,0,St,Rt),se=new te(0,0,St,Rt),ce=!1,Yt=new us,Ce=new Va,be=!1,Ye=!1,ue=new jt,Ri=new L,Re=new te,fi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pi=!1;function ci(){return et===null?gt:1}let k=i;function mi(T,O){return e.getContext(T,O)}let fe,pe,mt,we,It,zt,C,b,G,nt,Q,ct,ft,K,j,ht,N,Z,Y,ut,ot,lt,Ct;try{let T={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),k===null){let O="webgl2";if(k=mi(O,T),k===null)throw mi(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(T){throw e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Vt("WebGLRenderer: "+T.message),T}function qt(){fe=new ey(k),fe.init(),ot=new U_(k,fe),pe=new Wx(k,fe,t,ot),mt=new F_(k,fe),pe.reversedDepthBuffer&&d&&mt.buffers.depth.setReversed(!0),U=k.createFramebuffer(),R=k.createFramebuffer(),z=k.createFramebuffer(),we=new sy(k),It=new S_,zt=new O_(k,fe,mt,It,pe,ot,we),C=new ty(A),b=new og(k),lt=new Hx(k,b),G=new iy(k,b,we,lt),nt=new oy(k,G,b,lt,we),Z=new ry(k,pe,zt),j=new qx(It),Q=new __(A,C,fe,pe,lt,j),ct=new V_(A,It),ft=new b_,K=new R_(fe),N=new Vx(A,C,mt,nt,m,c),ht=new N_(A,nt,pe),Ct=new H_(k,we,pe,mt),Y=new Gx(k,fe,we),ut=new ny(k,fe,we),we.programs=Q.programs,A.capabilities=pe,A.extensions=fe,A.properties=It,A.renderLists=ft,A.shadowMap=ht,A.state=mt,A.info=we}v!==wi&&(P=new cy(v,e.width,e.height,a,n,r));let rt=new du(A,k);this.xr=rt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=fe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=fe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(T){T!==void 0&&(gt=T,this.setSize(St,Rt,!1))},this.getSize=function(T){return T.set(St,Rt)},this.setSize=function(T,O,X=!0){if(rt.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=T,Rt=O,e.width=Math.floor(T*gt),e.height=Math.floor(O*gt),X===!0&&(e.style.width=T+"px",e.style.height=O+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(St*gt,Rt*gt).floor()},this.setDrawingBufferSize=function(T,O,X){St=T,Rt=O,gt=X,e.width=Math.floor(T*X),e.height=Math.floor(O*X),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(v===wi){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(tt)},this.getViewport=function(T){return T.copy(Lt)},this.setViewport=function(T,O,X,H){T.isVector4?Lt.set(T.x,T.y,T.z,T.w):Lt.set(T,O,X,H),mt.viewport(tt.copy(Lt).multiplyScalar(ci()).round())},this.getScissor=function(T){return T.copy(se)},this.setScissor=function(T,O,X,H){T.isVector4?se.set(T.x,T.y,T.z,T.w):se.set(T,O,X,H),mt.scissor(_t.copy(se).multiplyScalar(ci()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(T){mt.setScissorTest(ce=T)},this.setOpaqueSort=function(T){wt=T},this.setTransparentSort=function(T){ye=T},this.getClearColor=function(T){return T.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,X=!0){let H=0;if(T){let W=!1;if(et!==null){let pt=et.texture.format;W=p.has(pt)}if(W){let pt=et.texture.type,Mt=g.has(pt),dt=N.getClearColor(),yt=N.getClearAlpha(),At=dt.r,Gt=dt.g,Jt=dt.b;Mt?(x[0]=At,x[1]=Gt,x[2]=Jt,x[3]=yt,k.clearBufferuiv(k.COLOR,0,x)):(S[0]=At,S[1]=Gt,S[2]=Jt,S[3]=yt,k.clearBufferiv(k.COLOR,0,S))}else H|=k.COLOR_BUFFER_BIT}O&&(H|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&k.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),F=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),N.dispose(),ft.dispose(),K.dispose(),zt.dispose(),It.dispose(),C.dispose(),nt.dispose(),G.dispose(),lt.dispose(),Ct.dispose(),Q.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",qd),rt.removeEventListener("sessionend",Xd),is.stop()};function Pt(T){T.preventDefault(),Xh("WebGLRenderer: Context Lost."),I=!0}function Wt(){Xh("WebGLRenderer: Context Restored."),I=!1;let T=we.autoReset,O=ht.enabled,X=ht.autoUpdate,H=ht.needsUpdate,W=ht.type;qt(),we.autoReset=T,ht.enabled=O,ht.autoUpdate=X,ht.needsUpdate=H,ht.type=W}function vt(T){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function he(T){let O=T.target;O.removeEventListener("dispose",he),ke(O)}function ke(T){Ln(T),It.remove(T)}function Ln(T){let O=It.get(T).programs;O!==void 0&&(O.forEach(function(X){Q.releaseProgram(X)}),T.isShaderMaterial&&Q.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,X,H,W,pt){O===null&&(O=fi);let Mt=W.isMesh&&W.matrixWorld.determinantAffine()<0,dt=l0(T,O,X,H,W);mt.setMaterial(H,Mt);let yt=X.index,At=1;if(H.wireframe===!0){if(yt=G.getWireframeAttribute(X),yt===void 0)return;At=2}let Gt=X.drawRange,Jt=X.attributes.position,bt=Gt.start*At,Qt=(Gt.start+Gt.count)*At;pt!==null&&(bt=Math.max(bt,pt.start*At),Qt=Math.min(Qt,(pt.start+pt.count)*At)),yt!==null?(bt=Math.max(bt,0),Qt=Math.min(Qt,yt.count)):Jt!=null&&(bt=Math.max(bt,0),Qt=Math.min(Qt,Jt.count));let Pe=Qt-bt;if(Pe<0||Pe===1/0)return;lt.setup(W,H,dt,X,yt);let me,de=Y;if(yt!==null&&(me=b.get(yt),de=ut,de.setIndex(me)),W.isMesh)H.wireframe===!0?(mt.setLineWidth(H.wireframeLinewidth*ci()),de.setMode(k.LINES)):de.setMode(k.TRIANGLES);else if(W.isLine){let Ze=H.linewidth;Ze===void 0&&(Ze=1),mt.setLineWidth(Ze*ci()),W.isLineSegments?de.setMode(k.LINES):W.isLineLoop?de.setMode(k.LINE_LOOP):de.setMode(k.LINE_STRIP)}else W.isPoints?de.setMode(k.POINTS):W.isSprite&&de.setMode(k.TRIANGLES);if(W.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))de.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ze=W._multiDrawStarts,Tt=W._multiDrawCounts,li=W._multiDrawCount,oe=yt?b.get(yt).bytesPerElement:1,ns=It.get(H).currentProgram.getUniforms();for(let Je=0;Je<li;Je++)ns.setValue(k,"_gl_DrawID",Je),de.render(Ze[Je]/oe,Tt[Je])}else if(W.isInstancedMesh)de.renderInstances(bt,Pe,W.count);else if(X.isInstancedBufferGeometry){let Ze=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Tt=Math.min(X.instanceCount,Ze);de.renderInstances(bt,Pe,Tt)}else de.render(bt,Pe)};function Wd(T,O,X,H){F!==null&&T.isNodeMaterial&&F.setObject(H,T),be===!0&&j.setState(T,X,!1),T.transparent===!0&&T.side===Te&&T.forceSinglePass===!1?(T.side=je,T.needsUpdate=!0,Sr(T,O,H),T.side=Xn,T.needsUpdate=!0,Sr(T,O,H),T.side=Te):Sr(T,O,H)}this.compile=function(T,O,X=null){X===null&&(X=T),F!==null&&F.renderStart(T,O,X),E=K.get(X),E.init(O),M.push(E),X.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),T!==X&&T.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),E.setupLights(),F!==null&&F.updateLights(E.state.lightsArray),Ye=this.localClippingEnabled,be=j.init(this.clippingPlanes,Ye),be===!0&&j.setGlobalState(this.clippingPlanes,O),F!==null&&ht.render(E.state.shadowsArray,X,O);let H=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let pt=W.material;if(pt)if(Array.isArray(pt))for(let Mt=0;Mt<pt.length;Mt++){let dt=pt[Mt];Wd(dt,X,O,W),H.add(dt)}else Wd(pt,X,O,W),H.add(pt)}),E=M.pop(),F!==null&&F.renderEnd(),H},this.compileAsync=function(T,O,X=null){let H=this.compile(T,O,X);return new Promise(W=>{function pt(){if(H.forEach(function(Mt){let yt=It.get(Mt).currentProgram;(yt===void 0||yt.isReady())&&H.delete(Mt)}),H.size===0){W(T);return}setTimeout(pt,10)}fe.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let jl=null;function a0(T){jl&&jl(T)}function qd(){is.stop()}function Xd(){is.start()}let is=new zp;is.setAnimationLoop(a0),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(T){jl=T,rt.setAnimationLoop(T),T===null?is.stop():is.start()},rt.addEventListener("sessionstart",qd),rt.addEventListener("sessionend",Xd),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(T,O);let X=rt.enabled===!0&&rt.isPresenting===!0,H=P!==null&&(et===null||X)&&P.begin(A,et);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(O),O=rt.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,O,et),E=K.get(T,M.length),E.init(O),E.state.textureUnits=zt.getTextureUnits(),M.push(E),ue.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Ce.setFromArrayCamera(O):Yt.setFromProjectionMatrix(ue,Ii,O.reversedDepth),Ye=this.localClippingEnabled,be=j.init(this.clippingPlanes,Ye),w=ft.get(T,y.length),w.init(),y.push(w),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Mt=A.xr.getDepthSensingMesh();Mt!==null&&Zl(Mt,O,-1/0,A.sortObjects)}Zl(T,O,0,A.sortObjects),w.finish(),F!==null&&F.updateLights(E.state.lightsArray),A.sortObjects===!0&&w.sort(wt,ye),pi=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,pi&&N.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),be===!0&&j.beginShadows();let W=E.state.shadowsArray;if(ht.render(W,T,O),be===!0&&j.endShadows(),(H&&P.hasRenderPass())===!1){let Mt=w.opaque,dt=w.transmissive;if(E.setupLights(),O.isArrayCamera){let yt=O.cameras;if(dt.length>0)for(let At=0,Gt=yt.length;At<Gt;At++){let Jt=yt[At];$d(Mt,dt,T,Jt)}pi&&N.render(T);for(let At=0,Gt=yt.length;At<Gt;At++){let Jt=yt[At];Yd(w,T,Jt,Jt.viewport)}}else dt.length>0&&$d(Mt,dt,T,O),pi&&N.render(T),Yd(w,T,O)}et!==null&&B===0&&(zt.updateMultisampleRenderTarget(et),zt.updateRenderTargetMipmap(et)),H&&P.end(A),T.isScene===!0&&T.onAfterRender(A,T,O),lt.resetDefaultState(),q=-1,J=null,M.pop(),M.length>0?(E=M[M.length-1],zt.setTextureUnits(E.state.textureUnits),be===!0&&j.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,F!==null&&F.renderEnd()};function Zl(T,O,X,H){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){let Mt=O.isArrayCamera?Ce:Yt;if(!T.frustumCulled||T.intersectsFrustum(Mt)){H&&Re.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ue);let dt=nt.update(T),yt=T.material;yt.visible&&w.push(T,dt,yt,X,Re.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let Mt=O.isArrayCamera?Ce:Yt;if(!T.frustumCulled||T.intersectsFrustum(Mt)){let dt=nt.update(T),yt=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Re.copy(T.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Re.copy(dt.boundingSphere.center)),Re.applyMatrix4(T.matrixWorld).applyMatrix4(ue)),Array.isArray(yt)){let At=dt.groups;for(let Gt=0,Jt=At.length;Gt<Jt;Gt++){let bt=At[Gt],Qt=yt[bt.materialIndex];Qt&&Qt.visible&&w.push(T,dt,Qt,X,Re.z,bt,O)}}else yt.visible&&w.push(T,dt,yt,X,Re.z,null,O)}}}let pt=T.children;for(let Mt=0,dt=pt.length;Mt<dt;Mt++)Zl(pt[Mt],O,X,H)}function Yd(T,O,X,H){let{opaque:W,transmissive:pt,transparent:Mt}=T;E.setupLightsView(X),be===!0&&j.setGlobalState(A.clippingPlanes,X),H&&mt.viewport(tt.copy(H)),W.length>0&&Yo(W,O,X),pt.length>0&&Yo(pt,O,X),Mt.length>0&&Yo(Mt,O,X),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function $d(T,O,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[H.id]===void 0){let bt=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[H.id]=new Ae(1,1,{generateMipmaps:!0,type:bt?De:wi,minFilter:Sn,samples:Math.max(4,pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}let pt=E.state.transmissionRenderTarget[H.id],Mt=H.viewport||tt;pt.setSize(Mt.z*A.transmissionResolutionScale,Mt.w*A.transmissionResolutionScale);let dt=A.getRenderTarget(),yt=A.getActiveCubeFace(),At=A.getActiveMipmapLevel();A.setRenderTarget(pt),A.getClearColor($),at=A.getClearAlpha(),at<1&&A.setClearColor(16777215,.5),A.clear(),pi&&N.render(X);let Gt=A.toneMapping;A.toneMapping=Di;let Jt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),E.setupLightsView(H),be===!0&&j.setGlobalState(A.clippingPlanes,H),Yo(T,X,H),zt.updateMultisampleRenderTarget(pt),zt.updateRenderTargetMipmap(pt),fe.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let Qt=0,Pe=O.length;Qt<Pe;Qt++){let me=O[Qt],{object:de,geometry:Ze,material:Tt,group:li}=me;if(Tt.side===Te&&de.layers.test(H.layers)){let oe=Tt.side;Tt.side=je,Tt.needsUpdate=!0,Kd(de,X,H,Ze,Tt,li),Tt.side=oe,Tt.needsUpdate=!0,bt=!0}}bt===!0&&(zt.updateMultisampleRenderTarget(pt),zt.updateRenderTargetMipmap(pt))}A.setRenderTarget(dt,yt,At),A.setClearColor($,at),Jt!==void 0&&(H.viewport=Jt),A.toneMapping=Gt}function Yo(T,O,X){let H=O.isScene===!0?O.overrideMaterial:null;for(let W=0,pt=T.length;W<pt;W++){let Mt=T[W],{object:dt,geometry:yt,group:At}=Mt,Gt=Mt.material;Gt.allowOverride===!0&&H!==null&&(Gt=H),dt.layers.test(X.layers)&&Kd(dt,O,X,yt,Gt,At)}}function Kd(T,O,X,H,W,pt){F!==null&&W.isNodeMaterial&&F.setObject(T,W),T.onBeforeRender(A,O,X,H,W,pt),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(A,O,X,H,T,pt),W.transparent===!0&&W.side===Te&&W.forceSinglePass===!1?(W.side=je,W.needsUpdate=!0,A.renderBufferDirect(X,O,H,W,T,pt),W.side=Xn,W.needsUpdate=!0,A.renderBufferDirect(X,O,H,W,T,pt),W.side=Te):A.renderBufferDirect(X,O,H,W,T,pt),T.onAfterRender(A,O,X,H,W,pt)}function jd(T){let O=0;for(let X of T)X.texture!==null&&O++;return O}function Sr(T,O,X){O.isScene!==!0&&(O=fi);let H=It.get(T),W=E.state.lights,pt=E.state.shadowsArray,Mt=W.state.version,dt=Q.getParameters(T,W.state,pt,O,X,E.state.lightProbeGridArray),yt=Q.getProgramCacheKey(dt),At=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,H.fog=O.fog;let Gt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=C.get(T.envMap||H.environment,Gt),H.envMapRotation=H.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,At===void 0&&(T.addEventListener("dispose",he),At=new Map,H.programs=At,H.programVariants=new Map);let Jt=At.get(yt);if(Jt!==void 0){if(H.currentProgram===Jt&&H.lightsStateVersion===Mt)return Jd(T,dt),Jt}else dt.uniforms=Q.getUniforms(T),F!==null&&T.isNodeMaterial&&F.build(T,X,dt),T.onBeforeCompile(dt,A),Jt=Q.acquireProgram(dt,yt),At.set(yt,Jt),H.uniforms=dt.uniforms;let bt=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(bt.clippingPlanes=j.uniform),Jd(T,dt),H.needsLights=u0(T),H.lightsStateVersion=Mt,H.needsLights&&(bt.ambientLightColor.value=W.state.ambient,bt.lightProbe.value=W.state.probe,bt.sunLights.value=W.state.sun,bt.sunLightShadows.value=W.state.sunShadow,bt.directionalLights.value=W.state.directional,bt.directionalLightShadows.value=W.state.directionalShadow,bt.spotLights.value=W.state.spot,bt.spotLightShadows.value=W.state.spotShadow,bt.rectAreaLights.value=W.state.rectArea,bt.ltc_1.value=W.state.rectAreaLTC1,bt.ltc_2.value=W.state.rectAreaLTC2,bt.pointLights.value=W.state.point,bt.pointLightShadows.value=W.state.pointShadow,bt.hemisphereLights.value=W.state.hemi,bt.sunShadowMatrix.value=W.state.sunShadowMatrix,bt.sunShadowCascade.value=W.state.sunShadowCascade,bt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,bt.spotLightMatrix.value=W.state.spotLightMatrix,bt.spotLightMap.value=W.state.spotLightMap,bt.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=jd(E.state.lightProbeGridArray),H.currentProgram=Jt,H.uniformsList=null,Jt}function c0(T,O,X,H,W){let pt=It.get(T),Mt=pt.currentProgram.id+","+H+","+W,dt=pt.programVariants.get(Mt);return dt===void 0?(dt=Sr(T,O,X),pt.programVariants.set(Mt,dt)):(pt.currentProgram=dt,pt.uniformsList=null,pt.outputColorSpace=H,pt.toneMapping=W),dt}function Zd(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=sr.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Jd(T,O){let X=It.get(T);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function l0(T,O,X,H,W){O.isScene!==!0&&(O=fi),zt.resetTextureUnits();let pt=O.fog,Mt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?O.environment:null,dt=et===null?A.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Kt.workingColorSpace,yt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,At=C.get(H.envMap||Mt,yt),Gt=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Jt=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),bt=!!X.morphAttributes.position,Qt=!!X.morphAttributes.normal,Pe=!!X.morphAttributes.color,me=Di;H.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(me=A.toneMapping);let de=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ze=de!==void 0?de.length:0,Tt=It.get(H),li=E.state.lights;if(be===!0&&(Ye===!0||T!==J)){let _e=T===J&&H.id===q;j.setState(H,T,_e)}let oe=!1,ns=!1;H.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==li.state.version||W.isBatchedMesh&&Tt.batching===!1||!W.isBatchedMesh&&Tt.batching===!0||W.isBatchedMesh&&Tt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Tt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Tt.instancing===!1||!W.isInstancedMesh&&Tt.instancing===!0||W.isSkinnedMesh&&Tt.skinning===!1||!W.isSkinnedMesh&&Tt.skinning===!0||W.isInstancedMesh&&Tt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Tt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Tt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Tt.instancingMorph===!1&&W.morphTexture!==null||Tt.envMap!==At||H.fog===!0&&Tt.fog!==pt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==j.numPlanes||Tt.numIntersection!==j.numIntersection)||Tt.vertexAlphas!==Gt||Tt.vertexTangents!==Jt||Tt.morphTargets!==bt||Tt.morphNormals!==Qt||Tt.morphColors!==Pe||Tt.morphTargetsCount!==Ze||Tt.numLightProbeGrids!==jd(E.state.lightProbeGridArray)?oe=!0:(Tt.outputColorSpace!==dt||Tt.toneMapping!==me)&&(ns=!0):(oe=!0,Tt.__version=H.version);let Je=Tt.currentProgram;(oe===!0||ns===!0)&&(Je=ns===!0?c0(H,O,W,dt,me):Sr(H,O,W),F&&H.isNodeMaterial&&F.onUpdateProgram(H,Je,Tt));let $o=!1,Dn=!1,ss=!1,ne=Je.getUniforms(),$e=Tt.uniforms;if(mt.useProgram(Je.program)&&($o=!0,Dn=!0,ss=!0),H.id!==q&&(q=H.id,Dn=!0),$o||J!==T){mt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ne.setValue(k,"projectionMatrix",T.projectionMatrix),ne.setValue(k,"viewMatrix",T.matrixWorldInverse);let Be=ne.map.cameraPosition;Be!==void 0&&Be.setValue(k,Ri.setFromMatrixPosition(T.matrixWorld)),pe.logarithmicDepthBuffer&&ne.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ne.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),J!==T&&(J=T,Dn=!0,ss=!0)}if(Tt.needsLights&&(li.state.sunShadowMap.length>0&&ne.setValue(k,"sunShadowMap",li.state.sunShadowMap,zt),li.state.directionalShadowMap.length>0&&ne.setValue(k,"directionalShadowMap",li.state.directionalShadowMap,zt),li.state.spotShadowMap.length>0&&ne.setValue(k,"spotShadowMap",li.state.spotShadowMap,zt),li.state.pointShadowMap.length>0&&ne.setValue(k,"pointShadowMap",li.state.pointShadowMap,zt)),W.isSkinnedMesh){ne.setOptional(k,W,"bindMatrix"),ne.setOptional(k,W,"bindMatrixInverse");let _e=W.skeleton;_e&&(_e.boneTexture===null&&_e.computeBoneTexture(),ne.setValue(k,"boneTexture",_e.boneTexture,zt))}W.isBatchedMesh&&(ne.setOptional(k,W,"batchingTexture"),ne.setValue(k,"batchingTexture",W._matricesTexture,zt),ne.setOptional(k,W,"batchingIdTexture"),ne.setValue(k,"batchingIdTexture",W._indirectTexture,zt),ne.setOptional(k,W,"batchingColorTexture"),W._colorsTexture!==null&&ne.setValue(k,"batchingColorTexture",W._colorsTexture,zt));let ki=X.morphAttributes;if((ki.position!==void 0||ki.normal!==void 0||ki.color!==void 0)&&Z.update(W,X,Je),(Dn||Tt.receiveShadow!==W.receiveShadow)&&(Tt.receiveShadow=W.receiveShadow,ne.setValue(k,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&O.environment!==null&&($e.envMapIntensity.value=O.environmentIntensity),$e.dfgLUT!==void 0&&($e.dfgLUT.value=W_()),Dn){if(ne.setValue(k,"toneMappingExposure",A.toneMappingExposure),Tt.needsLights&&h0($e,ss),pt&&H.fog===!0&&ct.refreshFogUniforms($e,pt),ct.refreshMaterialUniforms($e,H,gt,Rt,E.state.transmissionRenderTarget[T.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let _e=_,Be=0;for(let ln of E.state.lightProbeGridArray)ln.texture!==null&&(_e.textures[Be]=ln.texture,_e.min[Be]=ln.boundingBox.min,_e.max[Be]=ln.boundingBox.max,_e.resolution[Be]=ln.resolution,Be++);for(let ln in _e)_e[ln].length=Be;$e.probesSH.value=_e.textures,$e.probesMin.value=_e.min,$e.probesMax.value=_e.max,$e.probesResolution.value=_e.resolution}sr.upload(k,Zd(Tt),$e,zt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(sr.upload(k,Zd(Tt),$e,zt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ne.setValue(k,"center",W.center),ne.setValue(k,"modelViewMatrix",W.modelViewMatrix),ne.setValue(k,"normalMatrix",W.normalMatrix),ne.setValue(k,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let _e=H.uniformsGroups;for(let Be=0,ln=_e.length;Be<ln;Be++){let tf=_e[Be];Ct.update(tf,Je),Ct.bind(tf,Je)}}return Je}function h0(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function u0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(T,O,X){let H=It.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),It.get(T.texture).__webglTexture=O,It.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let X=It.get(T);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,X=0){et=T,V=O,B=X;let H=null,W=!1,pt=!1;if(T){let dt=It.get(T);if(dt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(k.FRAMEBUFFER,dt.__webglFramebuffer),tt.copy(T.viewport),_t.copy(T.scissor),Ut=T.scissorTest,mt.viewport(tt),mt.scissor(_t),mt.setScissorTest(Ut),q=-1;return}else if(dt.__webglFramebuffer===void 0)zt.setupRenderTarget(T);else if(dt.__hasExternalTextures)zt.rebindTextures(T,It.get(T.texture).__webglTexture,It.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Gt=T.depthTexture;if(dt.__boundDepthTexture!==Gt){if(Gt!==null&&It.has(Gt)&&(T.width!==Gt.image.width||T.height!==Gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(T)}}let yt=T.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(pt=!0);let At=It.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(At[O])?H=At[O][X]:H=At[O],W=!0):T.samples>0&&zt.useMultisampledRTT(T)===!1?H=It.get(T).__webglMultisampledFramebuffer:Array.isArray(At)?H=At[X]:H=At,tt.copy(T.viewport),_t.copy(T.scissor),Ut=T.scissorTest}else tt.copy(Lt).multiplyScalar(gt).floor(),_t.copy(se).multiplyScalar(gt).floor(),Ut=ce;if(X!==0&&(H=U),mt.bindFramebuffer(k.FRAMEBUFFER,H)&&mt.drawBuffers(T,H),mt.viewport(tt),mt.scissor(_t),mt.setScissorTest(Ut),W){let dt=It.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+O,dt.__webglTexture,X)}else if(pt){let dt=O;for(let yt=0;yt<T.textures.length;yt++){let At=It.get(T.textures[yt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+yt,At.__webglTexture,X,dt)}}else if(T!==null&&X!==0){let dt=It.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,dt.__webglTexture,X)}q=-1};function Qd(T){let O=It.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=pe.textureFormatReadable(T.format),O.__typeReadable=pe.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,X,H,W,pt,Mt,dt=0){if(!(T&&T.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=It.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Mt!==void 0&&(yt=yt[Mt],Array.isArray(yt)&&(yt=yt[0])),yt){mt.bindFramebuffer(k.FRAMEBUFFER,yt);try{let At=T.textures[dt],Gt=At.format,Jt=At.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+dt);let bt=Qd(At);if(bt.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-H&&X>=0&&X<=T.height-W&&k.readPixels(O,X,H,W,ot.convert(Gt),ot.convert(Jt),pt)}finally{let At=et!==null?It.get(et).__webglFramebuffer:null;mt.bindFramebuffer(k.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(T,O,X,H,W,pt,Mt,dt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=It.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Mt!==void 0&&(yt=yt[Mt],Array.isArray(yt)&&(yt=yt[0])),yt)if(O>=0&&O<=T.width-H&&X>=0&&X<=T.height-W){mt.bindFramebuffer(k.FRAMEBUFFER,yt);let At=T.textures[dt],Gt=At.format,Jt=At.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+dt);let bt=Qd(At);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Qt),k.bufferData(k.PIXEL_PACK_BUFFER,pt.byteLength,k.STREAM_READ),k.readPixels(O,X,H,W,ot.convert(Gt),ot.convert(Jt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Pe=et!==null?It.get(et).__webglFramebuffer:null;mt.bindFramebuffer(k.FRAMEBUFFER,Pe);let me=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await fp(k,me,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Qt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,pt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Qt),k.deleteSync(me),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,X=0){let H=Math.pow(2,-X),W=Math.floor(T.image.width*H),pt=Math.floor(T.image.height*H),Mt=O!==null?O.x:0,dt=O!==null?O.y:0;zt.setTexture2D(T,0),k.copyTexSubImage2D(k.TEXTURE_2D,X,0,0,Mt,dt,W,pt),mt.unbindTexture()},this.copyTextureToTexture=function(T,O,X=null,H=null,W=0,pt=0){let Mt,dt,yt,At,Gt,Jt,bt,Qt,Pe,me=T.isCompressedTexture?T.mipmaps[pt]:T.image;if(X!==null)Mt=X.max.x-X.min.x,dt=X.max.y-X.min.y,yt=X.isBox3?X.max.z-X.min.z:1,At=X.min.x,Gt=X.min.y,Jt=X.isBox3?X.min.z:0;else{let ne=Math.pow(2,-W);Mt=Math.floor(me.width*ne),dt=Math.floor(me.height*ne),T.isDataArrayTexture?yt=me.depth:T.isData3DTexture?yt=Math.floor(me.depth*ne):yt=1,At=0,Gt=0,Jt=0}H!==null?(bt=H.x,Qt=H.y,Pe=H.z):(bt=0,Qt=0,Pe=0);let de=ot.convert(O.format),Ze=ot.convert(O.type),Tt;O.isData3DTexture?(zt.setTexture3D(O,0),Tt=k.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(zt.setTexture2DArray(O,0),Tt=k.TEXTURE_2D_ARRAY):(zt.setTexture2D(O,0),Tt=k.TEXTURE_2D),mt.activeTexture(k.TEXTURE0),mt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),mt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),mt.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);let li=mt.getParameter(k.UNPACK_ROW_LENGTH),oe=mt.getParameter(k.UNPACK_IMAGE_HEIGHT),ns=mt.getParameter(k.UNPACK_SKIP_PIXELS),Je=mt.getParameter(k.UNPACK_SKIP_ROWS),$o=mt.getParameter(k.UNPACK_SKIP_IMAGES);mt.pixelStorei(k.UNPACK_ROW_LENGTH,me.width),mt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,me.height),mt.pixelStorei(k.UNPACK_SKIP_PIXELS,At),mt.pixelStorei(k.UNPACK_SKIP_ROWS,Gt),mt.pixelStorei(k.UNPACK_SKIP_IMAGES,Jt);let Dn=T.isDataArrayTexture||T.isData3DTexture,ss=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let ne=It.get(T),$e=It.get(O),ki=It.get(ne.__renderTarget),_e=It.get($e.__renderTarget);mt.bindFramebuffer(k.READ_FRAMEBUFFER,ki.__webglFramebuffer),mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Be=0;Be<yt;Be++)Dn&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,It.get(T).__webglTexture,W,Jt+Be),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,It.get(O).__webglTexture,pt,Pe+Be)),k.blitFramebuffer(At,Gt,At+Mt,Gt+dt,bt,Qt,bt+Mt,Qt+dt,k.DEPTH_BUFFER_BIT,k.NEAREST);mt.bindFramebuffer(k.READ_FRAMEBUFFER,null),mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||It.has(T)){let ne=It.get(T),$e=It.get(O);mt.bindFramebuffer(k.READ_FRAMEBUFFER,R),mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,z);for(let ki=0;ki<yt;ki++)Dn?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ne.__webglTexture,W,Jt+ki):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ne.__webglTexture,W),ss?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,$e.__webglTexture,pt,Pe+ki):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,$e.__webglTexture,pt),W!==0?k.blitFramebuffer(At,Gt,At+Mt,Gt+dt,bt,Qt,bt+Mt,Qt+dt,k.COLOR_BUFFER_BIT,k.NEAREST):ss?k.copyTexSubImage3D(Tt,pt,bt,Qt,Pe+ki,At,Gt,Mt,dt):k.copyTexSubImage2D(Tt,pt,bt,Qt,At,Gt,Mt,dt);mt.bindFramebuffer(k.READ_FRAMEBUFFER,null),mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ss?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(Tt,pt,bt,Qt,Pe,Mt,dt,yt,de,Ze,me.data):O.isCompressedArrayTexture?k.compressedTexSubImage3D(Tt,pt,bt,Qt,Pe,Mt,dt,yt,de,me.data):k.texSubImage3D(Tt,pt,bt,Qt,Pe,Mt,dt,yt,de,Ze,me):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,pt,bt,Qt,Mt,dt,de,Ze,me.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,pt,bt,Qt,me.width,me.height,de,me.data):k.texSubImage2D(k.TEXTURE_2D,pt,bt,Qt,Mt,dt,de,Ze,me);mt.pixelStorei(k.UNPACK_ROW_LENGTH,li),mt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,oe),mt.pixelStorei(k.UNPACK_SKIP_PIXELS,ns),mt.pixelStorei(k.UNPACK_SKIP_ROWS,Je),mt.pixelStorei(k.UNPACK_SKIP_IMAGES,$o),pt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&k.generateMipmap(Tt),mt.unbindTexture()},this.initRenderTarget=function(T){It.get(T).__webglFramebuffer===void 0&&zt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?zt.setTextureCube(T,0):T.isData3DTexture?zt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?zt.setTexture2DArray(T,0):zt.setTexture2D(T,0),mt.unbindTexture()},this.resetState=function(){V=0,B=0,et=null,mt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var or={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var xi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},q_=new Qs(-1,1,1,-1,0,1),fu=class extends ie{constructor(){super(),this.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new kt([0,2,0,0,2,0],2))}},X_=new fu,rn=class{constructor(t){this._mesh=new Zt(X_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,q_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Zc=class extends xi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ht?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Xi.clone(t.uniforms),this.material=new Ht({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new rn(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var vo=class extends xi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},Jc=class extends xi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Qc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new Dt);this._width=i.width,this._height=i.height,e=new Ae(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:De}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Zc(or),this.copyPass.material.blending=_n,this.timer=new Kr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}vo!==void 0&&(o instanceof vo?i=!0:o instanceof Jc&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Dt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Zp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new st(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ar=class s extends xi{constructor(t,e=1,i,n){super(),this.strength=e,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new Dt(t.x,t.y):new Dt(256,256),this.clearColor=new st(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ae(r,o,{type:De,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Ae(r,o,{type:De,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Ae(r,o,{type:De,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Zp;this.highPassUniforms=Xi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ht({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Dt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Xi.clone(or.uniforms),this.blendMaterial=new Ht({uniforms:this.copyUniforms,vertexShader:or.vertexShader,fragmentShader:or.fragmentShader,premultipliedAlpha:!0,blending:Se,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new st,this._oldClearAlpha=1,this._basic=new Qi,this._fsQuad=new rn(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new Dt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let n=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],c=o+1<t?e[o+1]:0,l=a+c;n.push((o*a+(o+1)*c)/l),r.push(l)}return new Ht({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new Dt(.5,.5)},direction:{value:new Dt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:n},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Ht({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ar.BlurDirectionX=new Dt(1,0);ar.BlurDirectionY=new Dt(0,1);var xo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var tl=class extends xi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Xi.clone(xo.uniforms),this.material=new Js({name:xo.name,uniforms:this.uniforms,vertexShader:xo.vertexShader,fragmentShader:xo.fragmentShader}),this._fsQuad=new rn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Kt.getTransfer(this._outputColorSpace)===re&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Zr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Jr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Qr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===to?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===io?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===no?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===eo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var pu={low:{pr:.7,bloom:!1,samples:0,bloomScale:.5,fx:.5,label:"LOW"},medium:{pr:1,bloom:!0,samples:0,bloomScale:.5,fx:.8,label:"MEDIUM"},high:{pr:1.5,bloom:!0,samples:4,bloomScale:.75,fx:1,label:"HIGH"},ultra:{pr:2,bloom:!0,samples:4,bloomScale:1,fx:1,label:"ULTRA"}},gu=class extends xi{constructor(t){super(),this.owner=t,this.needsSwap=!1}render(t,e,i){let n=this.owner,r=i,o=r.width,a=r.height;t.setRenderTarget(r),t.setClearColor(0,1),r.scissorTest=!1,r.viewport.set(0,0,o,a),t.setRenderTarget(r),t.clear(!0,!0,!1);for(let c of n.views){let l=Math.round(c.rect[0]*o),h=Math.round(c.rect[1]*a),u=Math.round(c.rect[2]*o),d=Math.round(c.rect[3]*a);r.viewport.set(l,h,u,d),r.scissor.set(l,h,u,d),r.scissorTest=!0,t.setRenderTarget(r),c.camera.aspect=u/Math.max(1,d),c.camera.updateProjectionMatrix(),c.before&&c.before(),t.render(n.scene,c.camera)}r.scissorTest=!1,r.viewport.set(0,0,o,a),r.scissor.set(0,0,o,a),t.setRenderTarget(r)}},mu={uniforms:{tDiffuse:{value:null},uCount:{value:1},uTime:{value:0},uRes:{value:new Dt(1,1)},uRect:{value:[new te(0,0,1,1),new te,new te,new te]},uFx:{value:[new te,new te,new te,new te]},uFx2:{value:[new te,new te,new te,new te]},uTint:{value:[new L(.2,1,.5),new L(.2,1,.5),new L(.2,1,.5),new L(.2,1,.5)]},uGrain:{value:1},uSat:{value:1.18}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform int uCount; uniform float uTime; uniform vec2 uRes; uniform float uGrain; uniform float uSat;
    uniform vec4 uRect[4]; uniform vec4 uFx[4]; uniform vec4 uFx2[4]; uniform vec3 uTint[4];
    varying vec2 vUv;
    float h1(float n) { return fract(sin(n) * 43758.5453); }
    float h2(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    // soft-clip the brightest channel and scale the others with it: keeps hue and saturation
    vec3 toneMap(vec3 c) {
      float m = max(max(c.r, c.g), c.b);
      if (m <= 0.7) return c;
      float t = 0.7 + 0.3 * (1.0 - exp(-(m - 0.7) / 0.3));
      return c * (t / m);
    }
    void main() {
      vec4 r = uRect[0]; vec4 fx = uFx[0]; vec4 fx2 = uFx2[0]; vec3 tint = uTint[0];
      for (int i = 1; i < 4; i++) {
        if (i < uCount) {
          vec4 q = uRect[i];
          if (vUv.x >= q.x && vUv.x <= q.x + q.z && vUv.y >= q.y && vUv.y <= q.y + q.w) { r = q; fx = uFx[i]; fx2 = uFx2[i]; tint = uTint[i]; }
        }
      }
      vec2 luv = (vUv - r.xy) / r.zw;
      vec2 c = luv - 0.5;
      float asp = (r.z * uRes.x) / max(1.0, r.w * uRes.y);
      vec2 ca = c * vec2(asp, 1.0);
      float dist = length(ca);
      // chromatic aberration (radial)
      float ab = fx.w * 0.006 * dist * dist * 4.0;
      vec2 dir = c * ab;
      vec2 lo = r.xy + vec2(0.5) / uRes, hi = r.xy + r.zw - vec2(0.5) / uRes;
      vec3 col;
      col.r = texture2D(tDiffuse, clamp(vUv + dir, lo, hi)).r;
      col.g = texture2D(tDiffuse, vUv).g;
      col.b = texture2D(tDiffuse, clamp(vUv - dir, lo, hi)).b;
      // speed lines
      if (fx.x > 0.01) {
        float ang = atan(ca.y, ca.x);
        float bins = 170.0;
        float id = floor(ang * bins / 6.2831853);
        float rnd = h1(id * 13.7 + 1.0);
        float streak = step(0.82, rnd) * smoothstep(0.38, 0.85, dist);
        float travel = fract(dist * 1.3 - uTime * (2.0 + rnd * 2.5) + rnd * 7.0);
        float seg = smoothstep(0.0, 0.05, travel) * (1.0 - smoothstep(0.1, 0.22, travel));
        float across = 1.0 - smoothstep(0.0, 0.2, abs(fract(ang * bins / 6.2831853) - 0.5));
        col += tint * streak * seg * across * fx.x * 0.45;
      }
      // slow motion: desaturate + violet
      if (fx2.x > 0.01) {
        float l = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(l) * vec3(0.85, 0.75, 1.25), fx2.x * 0.55);
      }
      // boost: warm edge glow
      col += vec3(1.0, 0.45, 0.08) * fx2.y * smoothstep(0.45, 0.95, dist) * 0.5;
      // vignette
      col *= mix(1.0, smoothstep(1.05, 0.3, dist), 0.6);
      // damage: red edges + desat
      if (fx.y > 0.01) {
        float l = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(l * 1.2, l * 0.25, l * 0.3), fx.y * 0.6);
        col += vec3(0.8, 0.0, 0.06) * fx.y * smoothstep(0.25, 0.85, dist);
      }
      col += (tint * 0.75 + 0.25) * fx.z;
      col *= 1.0 - fx2.z;
      col = toneMap(col);
      // a little extra saturation keeps the neon punchy
      float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = clamp(mix(vec3(lum), col, uSat), 0.0, 1.0);
      // grain
      col *= 1.0 + (h2(vUv * uRes + fract(uTime * 7.0) * 100.0) - 0.5) * 0.06 * uGrain;
      // separators
      if (uCount > 1) {
        vec2 px = luv * r.zw * uRes;
        vec2 sz = r.zw * uRes;
        float e = min(min(px.x, sz.x - px.x), min(px.y, sz.y - px.y));
        col = mix(vec3(0.0), col, smoothstep(1.0, 2.5, e));
      }
      gl_FragColor = vec4(max(col, 0.0), 1.0);
    }`},vu=class extends xi{constructor(){super(),this.uniforms=Xi.clone(mu.uniforms),this.material=new Ht({uniforms:this.uniforms,vertexShader:mu.vertexShader,fragmentShader:mu.fragmentShader,depthTest:!1,depthWrite:!1}),this.fsQuad=new rn(this.material)}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.uRes.value.set(i.width,i.height),t.setRenderTarget(this.renderToScreen?null:e),this.fsQuad.render(t)}},el=class{constructor(t){this.canvas=t,this.r=new $c({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1}),this.r.toneMapping=Di,this.r.toneMappingExposure=1,this.r.outputColorSpace=hi,this.r.autoClear=!1,this.scene=null,this.views=[],this.qualityName="high",this.q=pu.high,this.prScale=1,this.slowT=0,this.fastT=0,this.auto=!0,this.time=0,this.bloomStrength=.55,this.setup(),this.resize()}setup(){this.composer&&(this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose());let t=this.q,e=this.pixelRatio();this.r.setPixelRatio(e);let i=this.canvas.clientWidth||window.innerWidth,n=this.canvas.clientHeight||window.innerHeight,r=new Ae(Math.max(1,Math.floor(i*e)),Math.max(1,Math.floor(n*e)),{type:De,samples:t.samples});if(this.composer=new Qc(this.r,r),this.mvPass=new gu(this),this.composer.addPass(this.mvPass),this.bloom=null,t.bloom){this.bloom=new ar(new Dt(i*e,n*e),this.bloomStrength,0,1),this.bloom.compositeMaterial.uniforms.bloomFactors.value=[1,.8,.42,.12,.03];let o=this.bloom.setSize.bind(this.bloom),a=t.bloomScale;this.bloom.setSize=(c,l)=>o(Math.max(64,Math.round(c*a)),Math.max(64,Math.round(l*a))),this.composer.addPass(this.bloom)}this.finalPass=new vu,this.composer.addPass(this.finalPass),this.composer.addPass(new tl),this.composer.setPixelRatio(e),this.composer.setSize(i,n)}pixelRatio(){return Math.max(.5,Math.min(window.devicePixelRatio||1,this.q.pr)*this.prScale)}setQuality(t){pu[t]||(t="high"),this.qualityName=t,this.q=pu[t],this.prScale=1,this.setup()}resize(){let t=this.canvas.clientWidth||window.innerWidth,e=this.canvas.clientHeight||window.innerHeight;t===this.w&&e===this.h||(this.w=t,this.h=e,this.r.setSize(t,e,!1),this.composer.setPixelRatio(this.pixelRatio()),this.composer.setSize(t,e))}adapt(t){this.auto&&(t>1/45?(this.slowT+=t,this.fastT=0):t<1/58&&(this.fastT+=t,this.slowT=Math.max(0,this.slowT-t*.5)),this.slowT>2.5&&this.prScale>.55?(this.prScale=Math.max(.55,this.prScale-.15),this.slowT=0,this.composer.setPixelRatio(this.pixelRatio()),this.r.setPixelRatio(this.pixelRatio()),this.composer.setSize(this.w,this.h)):this.fastT>8&&this.prScale<1&&(this.prScale=Math.min(1,this.prScale+.1),this.fastT=0,this.composer.setPixelRatio(this.pixelRatio()),this.r.setPixelRatio(this.pixelRatio()),this.composer.setSize(this.w,this.h)))}render(t,e,i,n=1){this.resize(),this.time+=i,this.scene=t,this.views=e;let r=this.finalPass.uniforms;r.uCount.value=e.length,r.uTime.value=this.time,r.uGrain.value=this.q.fx,e.forEach((o,a)=>{r.uRect.value[a].set(o.rect[0],o.rect[1],o.rect[2],o.rect[3]);let c=o.fx||{};r.uFx.value[a].set(c.speed||0,c.damage||0,c.flash||0,c.aberr||0),r.uFx2.value[a].set(c.slow||0,c.boost||0,c.dim||0,0),c.tint&&r.uTint.value[a].set(c.tint.r,c.tint.g,c.tint.b)}),this.bloom&&(this.bloom.strength=this.bloomStrength*n),this.composer.render(i)}};function Jp(s,t){return s<=1?[[0,0,1,1]]:s===2?t<1.1?[[0,.5,1,.5],[0,0,1,.5]]:[[0,.5,1,.5],[0,0,1,.5]]:[[0,.5,.5,.5],[.5,.5,.5,.5],[0,0,.5,.5],[.5,0,.5,.5]]}var En=class{constructor(t){this.attrs=t,this.data={},this.idx=[],this.n=0,this.data.position=[];for(let e in t)this.data[e]=[]}v(t,e,i,n){this.data.position.push(t,e,i);for(let r in this.attrs){let o=n[r];if(this.attrs[r]===1)this.data[r].push(o);else for(let a=0;a<this.attrs[r];a++)this.data[r].push(o[a])}return this.n++}tri(t,e,i){this.idx.push(t,e,i)}quad(t,e,i,n){this.idx.push(t,e,i,t,i,n)}get empty(){return this.n===0}build(){let t=new ie;t.setAttribute("position",new kt(this.data.position,3));for(let e in this.attrs)t.setAttribute(e,new kt(this.data[e],this.attrs[e]));return t.setIndex(this.n>65535?new ls(this.idx,1):this.idx),t.computeBoundingSphere(),t}};function yo(s,t,e,i,n,r,o,a,c){let l=[[e,i,n,r,o,a],[[-e[0],-e[1],-e[2]],i,[-n[0],-n[1],-n[2]],r,o,a],[n,i,[-e[0],-e[1],-e[2]],a,o,r],[[-n[0],-n[1],-n[2]],i,e,a,o,r],[e,n,[-i[0],-i[1],-i[2]],r,a,o],[e,[-n[0],-n[1],-n[2]],i,r,a,o]];for(let[h,u,d,f,m,v]of l){let p=[t[0]+d[0]*v,t[1]+d[1]*v,t[2]+d[2]*v],g=[[-1,-1],[1,-1],[1,1],[-1,1]],x=[];for(let[S,_]of g){let w=p[0]+h[0]*f*S+u[0]*m*_,E=p[1]+h[1]*f*S+u[1]*m*_,y=p[2]+h[2]*f*S+u[2]*m*_;x.push(s.v(w,E,y,Object.assign({aFUV:[(S+1)*f,(_+1)*m],aFSize:[f*2,m*2]},c)))}s.quad(x[0],x[1],x[2],x[3])}}var Ft={uTime:{value:0},uFogColor:{value:new st(268046)},uFogDensity:{value:.0045},uFlash:{value:0},uPulse:{value:0}},cr=`
varying vec3 vViewPos;
`,lr=`
uniform vec3 uFogColor; uniform float uFogDensity; uniform float uFlash;
varying vec3 vViewPos;
vec3 applyFog(vec3 col) {
  float d = length(vViewPos);
  float f = 1.0 - exp(-uFogDensity * uFogDensity * d * d);
  return mix(col, uFogColor + uFlash * 0.35, clamp(f, 0.0, 1.0));
}
`;function Qp(){return new Ht({uniforms:{uTime:Ft.uTime,uFogColor:Ft.uFogColor,uFogDensity:Ft.uFogDensity,uFlash:Ft.uFlash,uPulse:Ft.uPulse},vertexShader:`
      attribute vec2 aUV; attribute vec3 aBase; attribute vec3 aLine; attribute float aKind;
      varying vec2 vUV; varying vec3 vBase; varying vec3 vLine; varying float vKind;
      ${cr}
      void main() {
        vUV = aUV; vBase = aBase; vLine = aLine; vKind = aKind;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewPos = mv.xyz;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform float uTime; uniform float uPulse;
      varying vec2 vUV; varying vec3 vBase; varying vec3 vLine; varying float vKind;
      ${lr}
      float gridLine(vec2 p, float w) {
        vec2 fw = max(fwidth(p), vec2(1e-4));
        vec2 g = abs(fract(p - 0.5) - 0.5) / fw;
        float l = min(g.x, g.y);
        float fade = 1.0 - smoothstep(0.25, 0.6, max(fw.x, fw.y));
        return (1.0 - min(l / w, 1.0)) * fade;
      }
      void main() {
        vec3 col = vBase;
        if (vKind < 0.5) {
          vec2 p = vUV / 2.0;
          float major = gridLine(p, 1.3);
          float minor = gridLine(vUV / 0.5, 0.8) * 0.18;
          vec2 cell = floor(p);
          float checker = mod(cell.x + cell.y, 2.0);
          col *= 1.0 + checker * 0.35;
          col += vLine * (major * (0.9 + uPulse * 0.35) + minor);
          // travelling scan glow
          float scan = smoothstep(0.0, 1.0, 1.0 - abs(fract(vUV.y * 0.02 - uTime * 0.15) - 0.5) * 8.0);
          col += vLine * scan * 0.08;
        } else if (vKind < 1.5) {
          float k = clamp(vUV.x, 0.0, 1.0);
          col = vBase * (0.9 - k * 0.6) + vLine * (0.22 * (1.0 - k));
        } else if (vKind < 2.5) {
          // boost pad: forward-running chevrons
          float c = fract((vUV.y + abs(vUV.x) * 0.9) * 0.6 - uTime * 2.4);
          float chev = smoothstep(0.45, 0.5, c) * (1.0 - smoothstep(0.75, 0.8, c));
          col = vBase * 0.5 + vec3(1.0, 0.55, 0.1) * (0.35 + chev * 2.6);
        } else if (vKind < 3.5) {
          // jump pad: concentric pulses
          float r = length(vUV * vec2(1.0, 0.7));
          float ring = smoothstep(0.35, 0.5, fract(r * 0.8 - uTime * 1.8)) * (1.0 - smoothstep(0.6, 0.75, fract(r * 0.8 - uTime * 1.8)));
          col = vBase * 0.6 + vec3(0.2, 0.9, 1.0) * (0.4 + ring * 2.4);
        } else if (vKind < 4.5) {
          // ramp: brighter grid + rising stripes
          float st = smoothstep(0.4, 0.5, fract(vUV.y * 0.8 - uTime * 1.2));
          col += vLine * (gridLine(vUV / 2.0, 1.4) + st * 0.5);
        } else {
          // finish line: checkers
          vec2 c = floor(vUV / 0.8);
          float ch = mod(c.x + c.y, 2.0);
          col = mix(vec3(0.02), vec3(2.2), ch);
        }
        col += uFlash * vLine * 0.6;
        gl_FragColor = vec4(applyFog(col), 1.0);
      }`})}function xu({additive:s=!1,intensity:t=2.4}={}){let e=s?{blending:Se,transparent:!0,depthWrite:!1}:{};return new Ht({...e,uniforms:{uFogColor:Ft.uFogColor,uFogDensity:Ft.uFogDensity,uFlash:Ft.uFlash,uPulse:Ft.uPulse,uIntensity:{value:t}},vertexShader:`
      attribute vec3 aCol; varying vec3 vCol;
      ${cr}
      void main() { vCol = aCol; vec4 mv = modelViewMatrix * vec4(position, 1.0); vViewPos = mv.xyz; gl_Position = projectionMatrix * mv; }`,fragmentShader:`
      uniform float uIntensity; uniform float uPulse; varying vec3 vCol;
      ${lr}
      void main() { vec3 c = vCol * (uIntensity + uPulse * 0.6); gl_FragColor = vec4(applyFog(c), 1.0); }`})}function tm(){return new Ht({uniforms:{uTime:Ft.uTime,uFogColor:Ft.uFogColor,uFogDensity:Ft.uFogDensity,uFlash:Ft.uFlash,uPulse:Ft.uPulse,uAlpha:{value:1}},vertexShader:`
      attribute vec2 aFUV; attribute vec2 aFSize; attribute vec3 aCore; attribute vec3 aEdge;
      varying vec2 vFUV; varying vec2 vFSize; varying vec3 vCore; varying vec3 vEdge;
      ${cr}
      void main() {
        vFUV = aFUV; vFSize = aFSize; vCore = aCore; vEdge = aEdge;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewPos = mv.xyz;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform float uTime; uniform float uPulse; uniform float uAlpha;
      varying vec2 vFUV; varying vec2 vFSize; varying vec3 vCore; varying vec3 vEdge;
      ${lr}
      void main() {
        vec2 d2 = min(vFUV, vFSize - vFUV);
        float d = min(d2.x, d2.y);
        float edge = 1.0 - smoothstep(0.05, 0.12, d);
        float inner = 1.0 - smoothstep(0.0, 0.5, d);
        float stripes = step(0.5, fract((vFUV.x + vFUV.y) * 1.3 - uTime * 0.6));
        vec3 col = vCore * (0.42 + stripes * 0.2 + inner * 0.38) * (0.93 + 0.1 * sin(uTime * 6.0));
        col += vEdge * edge * (2.2 + uPulse * 0.8);
        gl_FragColor = vec4(applyFog(col), uAlpha);
      }`})}function em(){return new Ht({uniforms:{uFogColor:Ft.uFogColor,uFogDensity:Ft.uFogDensity,uFlash:Ft.uFlash},vertexShader:`
      attribute vec3 aCol; varying vec3 vCol; varying vec3 vN;
      ${cr}
      void main() { vCol = aCol; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vViewPos = mv.xyz; gl_Position = projectionMatrix * mv; }`,fragmentShader:`
      varying vec3 vCol; varying vec3 vN;
      ${lr}
      void main() {
        float l = 0.55 + 0.45 * max(dot(vN, normalize(vec3(0.3, 0.8, 0.5))), 0.0);
        float rim = pow(1.0 - abs(dot(vN, normalize(-vViewPos))), 3.0);
        vec3 c = vCol * l + vCol * rim * 1.5;
        gl_FragColor = vec4(applyFog(c), 1.0);
      }`})}function im(s=1.6){return new Ht({uniforms:{uFogColor:Ft.uFogColor,uFogDensity:Ft.uFogDensity,uFlash:Ft.uFlash,uPulse:Ft.uPulse,uIntensity:{value:s}},vertexShader:`
      attribute vec3 aCol; varying vec3 vCol;
      ${cr}
      void main() { vCol = aCol; vec4 mv = modelViewMatrix * vec4(position, 1.0); vViewPos = mv.xyz; gl_Position = projectionMatrix * mv; }`,fragmentShader:`
      uniform float uIntensity; uniform float uPulse; varying vec3 vCol;
      ${lr}
      void main() { gl_FragColor = vec4(applyFog(vCol * (uIntensity + uPulse * 0.4)), 1.0); }`})}function nm(s){return new Ht({uniforms:{uTime:Ft.uTime,uColor:{value:new st(s)},uAlpha:{value:.5},uFogColor:Ft.uFogColor,uFogDensity:Ft.uFogDensity,uFlash:Ft.uFlash},vertexShader:`
      varying vec2 vUv; ${cr}
      void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vViewPos = mv.xyz; gl_Position = projectionMatrix * mv; }`,fragmentShader:`
      uniform float uTime; uniform vec3 uColor; uniform float uAlpha; varying vec2 vUv;
      ${lr}
      void main() {
        vec2 p = vUv - 0.5;
        float hex = abs(sin((p.x * 26.0 + sin(p.y * 20.0 + uTime) * 0.6)) * sin(p.y * 26.0 - uTime * 2.0));
        float edge = smoothstep(0.32, 0.5, max(abs(p.x), abs(p.y)));
        float scan = smoothstep(0.96, 1.0, sin(p.y * 40.0 - uTime * 6.0));
        float a = (0.035 + hex * 0.07 + edge * 0.45 + scan * 0.2) * uAlpha;
        gl_FragColor = vec4(applyFog(uColor * 1.4), a);
      }`,transparent:!0,depthWrite:!1,blending:Se,side:Te})}var GT=new L;function yi(s){let t=2166136261;s=String(s);for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619);return t^=t>>>13,t=Math.imul(t,1540483477),t^=t>>>15,t>>>0}var ni=class s{constructor(t){this.state=t>>>0||2654435769}next(){let t=this.state=this.state+1831565813|0;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+(e-t)*this.next()}int(t,e){return t+Math.floor(this.next()*(e-t+1))}chance(t){return this.next()<t}pick(t){return t[Math.floor(this.next()*t.length)]}sign(){return this.next()<.5?-1:1}weighted(t){let e=0;for(let n of t)e+=n[1];let i=this.next()*e;for(let n of t)if(i-=n[1],i<=0)return n[0];return t[t.length-1][0]}fork(t){return new s(yi(t+":"+this.state))}};function _s(){return Math.random()*4294967296>>>0}function sm(s=new Date){let t=`${s.getUTCFullYear()}-${s.getUTCMonth()+1}-${s.getUTCDate()}`;return{key:t,seed:yi("orbfall-daily-"+t)}}var _o="1.0.0",yu="orbfall-v1-";var le=(s,t,e)=>s<t?t:s>e?e:s,_i=(s,t,e)=>s+(t-s)*e;var Y_=s=>s<0?0:s>1?1:s,_u=(s,t,e)=>{let i=Y_((e-s)/(t-s));return i*i*(3-2*i)},si=(s,t,e,i)=>s+(t-s)*(1-Math.exp(-e*i));var Ss=Math.PI*2;function wn(s,t=0){let e=Math.floor(s),i=s-e,n=o=>{let a=Math.imul(o+t*374761393|0,668265263);return a=Math.imul(a^a>>>13,1274126177),((a^a>>>16)>>>0)/4294967296},r=i*i*(3-2*i);return _i(n(e),n(e+1),r)}var hr=[{name:"GENESIS GRID",feature:null,floor:"#03110a",grid:"#14b863",edge:"#3dff96",side:"#020a06",hazard:"#ff2424",hazardEdge:"#ff5a3a",accent:"#39ff88",sky:{top:"#000302",mid:"#010e08",horizon:"#08391f",bottom:"#000100"},fog:"#020d07",fogDensity:.004,sun:{color:"#4dff97",elev:.16,azim:.5,size:.045,glow:.5,stripes:0},stars:1,aurora:0,clouds:.16,cloudColor:"#0a2c1a",nebula:0,mountains:["#01120a","#032414"],mStyle:"jagged",decor:["pylon","cube","frame"],weather:[["clear",3],["drizzle",2],["data",2]],bloom:1,mods:{}},{name:"CYAN ABYSS",feature:"RAMPS \xB7 GAP JUMPS",floor:"#021018",grid:"#0f9fc0",edge:"#3ee8ff",side:"#010a10",hazard:"#ff2d6f",hazardEdge:"#ffa3c2",accent:"#3ee8ff",sky:{top:"#00030a",mid:"#021a33",horizon:"#0b5a7a",bottom:"#000308"},fog:"#05243c",fogDensity:.0048,sun:{color:"#5ae9ff",elev:.32,azim:-.6,size:.04,glow:.4,stripes:0},stars:.6,aurora:0,clouds:.55,cloudColor:"#0a3550",nebula:0,mountains:["#03182a","#082e46"],mStyle:"smooth",decor:["ring","orb","frame"],weather:[["rain",3],["drizzle",2],["clear",1]],bloom:1,mods:{}},{name:"SYNTH SUNSET",feature:"MOVING BLOCKS \xB7 TUNNELS",floor:"#11041a",grid:"#c41f99",edge:"#ff4fd8",side:"#0a0210",hazard:"#ffc400",hazardEdge:"#fff2a8",accent:"#ff4fd8",sky:{top:"#0a0220",mid:"#3a0a4f",horizon:"#ff6a3d",bottom:"#12031c"},fog:"#3a0f3f",fogDensity:.0036,sun:{color:"#ffb347",elev:.07,azim:0,size:.17,glow:1,stripes:1},stars:.5,aurora:0,clouds:.15,cloudColor:"#5a1a5a",nebula:0,mountains:["#1a0526","#2c0b3c"],mStyle:"jagged",decor:["pyramid","frame","pylon"],weather:[["clear",3],["meteors",1]],bloom:1.1,mods:{}},{name:"DUNE STORM",feature:"ROTATING SWEEPERS",floor:"#140b03",grid:"#c27612",edge:"#ffb03b",side:"#0c0602",hazard:"#ff2b2b",hazardEdge:"#ffb0a0",accent:"#ffb03b",sky:{top:"#2a1405",mid:"#6b3a12",horizon:"#d98a3c",bottom:"#1a0c03"},fog:"#6b4220",fogDensity:.0056,sun:{color:"#ffbb4a",elev:.26,azim:.9,size:.07,glow:.8,stripes:0},stars:0,aurora:0,clouds:.4,cloudColor:"#8a5a2a",nebula:0,mountains:["#3a1e08","#5a2f0e"],mStyle:"mesa",decor:["mesa","obelisk","frame"],weather:[["sand",3],["clear",1]],bloom:.9,mods:{}},{name:"CRYO PEAK",feature:"LASER GATES",floor:"#081420",grid:"#6aa8ff",edge:"#d0ecff",side:"#050c14",hazard:"#ff3355",hazardEdge:"#ffb3c0",accent:"#9fd8ff",sky:{top:"#01030d",mid:"#0a1a3a",horizon:"#3a6a9a",bottom:"#02040a"},fog:"#0e1d33",fogDensity:.0045,sun:{color:"#8ccaff",elev:.36,azim:-.3,size:.035,glow:.4,stripes:0},stars:1,aurora:1,clouds:.2,cloudColor:"#2a4060",nebula:0,mountains:["#0d1d33","#1f3a58"],mStyle:"peaks",decor:["crystal","spike","frame"],weather:[["snow",3],["blizzard",1],["clear",1]],bloom:1,mods:{}},{name:"MAGMA CORE",feature:"CRUSHERS \xB7 PILLAR FIELDS",floor:"#130403",grid:"#c42a0f",edge:"#ff5a1f",side:"#0b0202",hazard:"#ffd000",hazardEdge:"#fff3a0",accent:"#ff6a2a",sky:{top:"#050000",mid:"#2a0603",horizon:"#8a1f05",bottom:"#0a0100"},fog:"#3a0c04",fogDensity:.005,sun:{color:"#ff7a2d",elev:.05,azim:.3,size:.12,glow:1.2,stripes:0},stars:.2,aurora:0,clouds:.6,cloudColor:"#2a0a05",nebula:0,mountains:["#1a0402","#2e0903"],mStyle:"jagged",decor:["rock","pylon","spike"],weather:[["embers",3],["ash",2]],bloom:1.15,mods:{}},{name:"TOXIC BLOOM",feature:"ZIGZAG BRIDGES",floor:"#0a0614",grid:"#7b2bd9",edge:"#b8ff1f",side:"#06030c",hazard:"#ff2bd0",hazardEdge:"#ffaef0",accent:"#b8ff1f",sky:{top:"#020a02",mid:"#0d2a0a",horizon:"#5a8a12",bottom:"#020602"},fog:"#1d3a0c",fogDensity:.006,sun:{color:"#d4ff5a",elev:.2,azim:-.9,size:.05,glow:.6,stripes:0},stars:.3,aurora:.35,clouds:.5,cloudColor:"#2a4a10",nebula:0,mountains:["#0a1a05","#163410"],mStyle:"smooth",decor:["stalk","orb","ring"],weather:[["spores",3],["drizzle",1]],bloom:1.05,mods:{}},{name:"STORMFRONT",feature:"LOW VISIBILITY",floor:"#04070d",grid:"#2e5fe8",edge:"#8fd0ff",side:"#02040a",hazard:"#ff3a3a",hazardEdge:"#ffb0b0",accent:"#8fd0ff",sky:{top:"#020308",mid:"#0b1020",horizon:"#2a3550",bottom:"#010205"},fog:"#141b2c",fogDensity:.0068,sun:{color:"#ffffff",elev:.3,azim:0,size:0,glow:0,stripes:0},stars:0,aurora:0,clouds:1,cloudColor:"#1c2436",nebula:0,mountains:["#080b14","#12182c"],mStyle:"peaks",decor:["tower","pylon","frame"],weather:[["storm",4],["rain",1]],bloom:1,mods:{fogMul:1.5}},{name:"SOLAR CROWN",feature:"OVERCLOCK \xB7 +10% SPEED",floor:"#120d05",grid:"#c99a1a",edge:"#ffe08a",side:"#0a0703",hazard:"#ff2f6d",hazardEdge:"#ffb3cc",accent:"#ffd65a",sky:{top:"#1d3f78",mid:"#5a86bd",horizon:"#f2c98e",bottom:"#2a1a08"},fog:"#a88f6a",fogDensity:.0034,sun:{color:"#ffcf4a",elev:.42,azim:.4,size:.06,glow:1,stripes:0},stars:0,aurora:0,clouds:.75,cloudColor:"#fff4e0",nebula:0,mountains:["#4a3a2c","#6e5640"],mStyle:"mesa",decor:["obelisk","ring","frame"],weather:[["clear",3],["drizzle",1]],bloom:.8,mods:{speedMul:1.1}},{name:"NEBULA DRIFT",feature:"LOW GRAVITY",floor:"#07041a",grid:"#6a35ff",edge:"#ff6bf0",side:"#04020f",hazard:"#ff4040",hazardEdge:"#ffb0b0",accent:"#c08bff",sky:{top:"#02010a",mid:"#120830",horizon:"#3a1a5a",bottom:"#010005"},fog:"#120a2a",fogDensity:.003,sun:{color:"#ff9ad5",elev:.28,azim:-.5,size:.2,glow:.35,stripes:0,planet:1},stars:1,aurora:0,clouds:0,cloudColor:"#000000",nebula:1,mountains:["#000000","#000000"],mStyle:"none",decor:["asteroid","ring","crystal"],weather:[["meteors",3],["clear",1]],bloom:1.1,mods:{gravityMul:.62}},{name:"CHROME NOIR",feature:"NARROW WORLD",floor:"#08090c",grid:"#4f5a78",edge:"#b9c8ff",side:"#040507",hazard:"#ff1c3c",hazardEdge:"#ff9aa8",accent:"#a9bcff",sky:{top:"#000000",mid:"#0a0a0a",horizon:"#3a3a3a",bottom:"#000000"},fog:"#161616",fogDensity:.0045,sun:{color:"#9fb2ff",elev:.12,azim:.7,size:.03,glow:.3,stripes:0},stars:.4,aurora:0,clouds:.3,cloudColor:"#2a2a2a",nebula:0,mountains:["#0a0a0a","#151515"],mStyle:"peaks",decor:["monolith","cube","frame"],weather:[["ash",2],["rain",2],["clear",1]],bloom:.95,mods:{widthMul:.84}}],am=hr.length,$_=["CRIMSON","SILENT","FERAL","HOLLOW","PRISM","IRON","ASTRAL","VIOLET","OBSIDIAN","ELECTRIC","SHATTERED","RADIANT","PHANTOM","SOLAR","FROZEN","BURNING","QUANTUM","SUNKEN","SAVAGE","ETERNAL"],K_=["RIFT","EXPANSE","SPIRE","CANYON","CIRCUIT","VERGE","MAELSTROM","DOMINION","CASCADE","HORIZON","ABYSS","CITADEL","TEMPEST","FRONTIER","LABYRINTH","MERIDIAN","VORTEX","SANCTUM"],j_=[[{speedMul:1.08},"OVERCLOCK \xB7 +8% SPEED"],[{gravityMul:.7},"LOW GRAVITY"],[{widthMul:.86},"NARROW WORLD"],[{fogMul:1.45},"LOW VISIBILITY"],[{},"FULL HAZARD MIX"]],Z_=["clear","drizzle","rain","storm","snow","blizzard","sand","embers","spores","ash","data","meteors"];function Kn(s,t,e=1){let i=new st(s),n={};return i.getHSL(n),i.setHSL((n.h+t+1)%1,le(n.s*e,0,1),n.l),"#"+i.getHexString()}function J_(s){let t=new st(s),e={};t.getHSL(e);let i=e.h>.75||e.h<.1?.018:.012;return t.setHSL((e.h+i+1)%1,1,le(e.l+.06,.5,.6)),"#"+t.getHexString()}function Q_(s,t){let e=new ni(yi(`zone:${t}:${s}`)),i=hr[e.int(0,hr.length-1)],n=e.range(.12,.88),r=JSON.parse(JSON.stringify(i));for(let l of["floor","grid","edge","side","accent","fog","cloudColor"])r[l]=Kn(r[l],n);for(let l of["top","mid","horizon","bottom"])r.sky[l]=Kn(r.sky[l],n);r.mountains=r.mountains.map(l=>Kn(l,n)),r.sun.color=Kn(r.sun.color,n),r.hazard=Kn(r.edge,.5,1.2),r.hazardEdge=Kn(r.hazardEdge,n);let o=e.pick(j_);r.mods=Object.assign({},o[0]),r.feature=o[1],r.name=`${e.pick($_)} ${e.pick(K_)}`;let a=e.pick(Z_),c=e.pick(i.weather)[0];return r.weather=[[a,2],[c,2],["clear",1]],i.mStyle==="none"&&e.chance(.5)&&(r.mStyle="jagged",r.mountains=[Kn("#05061a",n),Kn("#0b0d2a",n)]),r.sun.azim=e.range(-1,1),r.procedural=!0,r}var So=new Map;function Ee(s,t=0){let e=s<hr.length?s:`${s}:${t}`,i=So.get(e);if(i)return i;i=s<hr.length?JSON.parse(JSON.stringify(hr[s])):Q_(s,t),i.index=s,i.tag="ZONE "+String(s+1).padStart(2,"0"),i.mods=i.mods||{};let n=o=>new st(o);i.hazardEdge=J_(i.hazard),i.c={floor:n(i.floor),grid:n(i.grid),edge:n(i.edge),side:n(i.side),hazard:n(i.hazard),hazardEdge:n(i.hazardEdge),accent:n(i.accent),top:n(i.sky.top),mid:n(i.sky.mid),horizon:n(i.sky.horizon),bottom:n(i.sky.bottom),fog:n(i.fog),sun:n(i.sun.color),cloud:n(i.cloudColor),m0:n(i.mountains[0]),m1:n(i.mountains[1])};let r=new ni(yi(`weather:${t}:${s}`));return i.weatherA=r.weighted(i.weather),i.weatherB=r.chance(.55)?r.weighted(i.weather):i.weatherA,So.set(e,i),So.size>64&&So.delete(So.keys().next().value),i}function Oe(s){return Math.max(0,Math.floor((s-30)/1e3))}function Ms(s){return 30+s*1e3}function cm(s){return le((s-30)/1e3-Oe(s),0,1)}function Su(s,t=40,e=15){let i=Oe(s),n=Ms(i+1),r=_u(n-t,n+e,s);if(r>0)return{a:i,b:i+1,t:r};let o=Ms(i);return i>0&&s<o+e?{a:i-1,b:i,t:_u(o-t,o+e,s)}:{a:i,b:i,t:0}}var rm=new st,om=new st;function We(s,t,e,i,n,r){let o=Su(t,n,r),a=Ee(o.a,e).c[s];if(o.t<=0||o.a===o.b)return i.copy(a);let c=Ee(o.b,e).c[s];return rm.copy(a),om.copy(c),i.copy(rm).lerp(om,o.t)}var jn=1,an=.2,tS=["px","py","pz","tx","ty","tz","rx","ry","rz","ux","uy","uz","pitch","yawRate","pitchRate","bank","yaw"],il=class{constructor(){this.cap=0,this.n=0,this.d={},this._grow(4096),this.yaw=0,this.pitch=an,this.yawRateCur=0,this.bankCur=0,this.x=0,this.y=0,this.z=0,this.controls=[],this.ci=0,this.ctl={yawRate:0,pitch:an,kYaw:.07,kPitch:.05},this._push(0)}_grow(t){for(let e of tS){let i=new Float64Array(t);this.d[e]&&i.set(this.d[e].subarray(0,this.n)),this.d[e]=i}this.cap=t}get end(){return(this.n-1)*jn}addControl(t,e){this.controls.push(Object.assign({s:t},e))}extendTo(t){for(;this.end<t;)this._step()}_step(){let t=this.end;for(;this.ci<this.controls.length&&this.controls[this.ci].s<=t+1e-6;){let c=this.controls[this.ci++];for(let l in c)l!=="s"&&(this.ctl[l]=c[l])}let e=this.ctl,i=this.pitch;this.yawRateCur+=(e.yawRate-this.yawRateCur)*e.kYaw,this.pitch+=(e.pitch-this.pitch)*e.kPitch;let n=le(this.yawRateCur*10,-.34,.34);this.bankCur+=(n-this.bankCur)*.08;let r=this.yaw+this.yawRateCur*jn*.5,o=(i+this.pitch)*.5,a=Math.cos(o);this.x+=-Math.sin(r)*a*jn,this.y+=-Math.sin(o)*jn,this.z+=-Math.cos(r)*a*jn,this.yaw+=this.yawRateCur*jn,this._push((this.pitch-i)/jn)}_push(t){this.n>=this.cap&&this._grow(this.cap*2);let e=this.n++,i=this.d,n=this.yaw,r=this.pitch,o=this.bankCur,a=Math.sin(n),c=Math.cos(n),l=Math.sin(r),h=Math.cos(r),u=Math.sin(o),d=Math.cos(o),f=c,m=-a,v=-a*l,p=h,g=-c*l;i.px[e]=this.x,i.py[e]=this.y,i.pz[e]=this.z,i.tx[e]=-a*h,i.ty[e]=-l,i.tz[e]=-c*h,i.rx[e]=f*d+v*u,i.ry[e]=p*u,i.rz[e]=m*d+g*u,i.ux[e]=v*d-f*u,i.uy[e]=p*d,i.uz[e]=g*d-m*u,i.pitch[e]=r,i.yawRate[e]=this.yawRateCur,i.pitchRate[e]=t,i.bank[e]=o,i.yaw[e]=n}frame(t,e){t>this.end&&this.extendTo(t+8);let i=t/jn;i<0&&(i=0);let n=this.n-1.000001;i>n&&(i=n);let r=i|0,o=i-r,a=r+1,c=this.d;return e.px=c.px[r]+(c.px[a]-c.px[r])*o,e.py=c.py[r]+(c.py[a]-c.py[r])*o,e.pz=c.pz[r]+(c.pz[a]-c.pz[r])*o,e.tx=c.tx[r]+(c.tx[a]-c.tx[r])*o,e.ty=c.ty[r]+(c.ty[a]-c.ty[r])*o,e.tz=c.tz[r]+(c.tz[a]-c.tz[r])*o,e.rx=c.rx[r]+(c.rx[a]-c.rx[r])*o,e.ry=c.ry[r]+(c.ry[a]-c.ry[r])*o,e.rz=c.rz[r]+(c.rz[a]-c.rz[r])*o,e.ux=c.ux[r]+(c.ux[a]-c.ux[r])*o,e.uy=c.uy[r]+(c.uy[a]-c.uy[r])*o,e.uz=c.uz[r]+(c.uz[a]-c.uz[r])*o,e.pitch=c.pitch[r]+(c.pitch[a]-c.pitch[r])*o,e.yawRate=c.yawRate[r]+(c.yawRate[a]-c.yawRate[r])*o,e.pitchRate=c.pitchRate[a],e.bank=c.bank[r]+(c.bank[a]-c.bank[r])*o,e.yaw=c.yaw[r]+(c.yaw[a]-c.yaw[r])*o,e}point(t,e,i,n,r=eS){return this.frame(t,r),n.x=r.px+r.rx*e+r.ux*i,n.y=r.py+r.ry*e+r.uy*i,n.z=r.pz+r.rz*e+r.uz*i,n}},eS={};function Fi(){return{px:0,py:0,pz:0,tx:0,ty:0,tz:-1,rx:1,ry:0,rz:0,ux:0,uy:1,uz:0,pitch:0,yawRate:0,pitchRate:0,bank:0,yaw:0}}var Mu=.42857142857142855;function ur(s,t,e,i,n,r,o){let a=Math.abs(s)-i,c=Math.abs(t)-n,l=(r+o)*.5,h=(o-r)*.5,u=Math.abs(e-l)-h,d=a>0?a:0,f=c>0?c:0,m=u>0?u:0,v=Math.sqrt(d*d+f*f+m*m),p=Math.max(a,c,u);return v+(p<0?p:0)}var lm=s=>s-Math.floor(s);function bu(s,t){return s.x+s.ax*Math.sin(s.om*t+s.ph)}function Tu(s,t){return s.ph+s.om*t}function hm(s,t){return lm((t+s.ph)/s.period)}function Eu(s,t){return hm(s,t)<s.duty}function um(s,t){let e=hm(s,t);return e<s.duty?0:(1-e)*s.period}function wu(s,t){let e=lm(t*s.f+s.ph);if(e<.1)return s.up*(1-e/.1);if(e<.42)return 0;let i=(e-.42)/.58;return s.up*i*i*(3-2*i)}function An(s,t,e,i,n){if(s.dead)return 1e9;switch(s.type){case"block":case"pillar":case"hurdle":return ur(t-s.s,e-s.x,i,s.l,s.w,s.y0,s.y1);case"mover":return ur(t-s.s,e-bu(s,n),i,s.l,s.w,s.y0,s.y1);case"sweeper":{let r=Tu(s,n),o=t-s.s,a=e-s.x,c=Math.cos(r),l=Math.sin(r),h=o*c+a*l,u=-o*l+a*c,d=ur(h,u,i,s.L,s.th,s.y0,s.y1),f=ur(o,a,i,.5,.5,0,s.y1+.35);return d<f?d:f}case"laser":return Eu(s,n)?ur(t-s.s,e-(s.x0+s.x1)*.5,i,.12,(s.x1-s.x0)*.5,s.y0,s.y1):1e9;case"crusher":{let r=wu(s,n);return ur(t-s.s,e-s.x,i,s.l,s.w,r,r+s.hgt)}}return 1e9}function Au(s){return(s.type==="hurdle"||s.type==="laser"||s.type==="sweeper"||s.type==="block")&&s.y1<=1.25}var iS=[["runway",0,.3],["scatter",0,1.4],["slalom",0,1],["gates",0,1.1],["narrow",0,.8],["drop",0,.5],["holes",0,.75],["split",0,.7],["ramp",1,.85],["launch",1,.5],["hurdles",1,.8,"jump"],["movers",2,1.1],["tunnel",2,.6],["sweeper",3,1],["lasers",4,.9],["crushers",5,.8],["pillars",5,.8],["zigzag",6,.6],["boostlane",0,.7,"pads"]],bs=class{constructor(t,e,i){this.g=t,this.name=e,this.s0=i,this.len=0,this.W=t.curW,this.tiles=[],this.hazards=[],this.pickups=[],this.bumpers=[],this.arches=[],this.keys=null,this.noTurn=!1,this.tunnel=!1,this.turnMul=1,this.aims=[]}tile(t,e,i,n,r=i,o=n,a={}){this.tiles.push({s0:this.s0+t,s1:this.s0+e,xa0:i,xa1:n,xb0:r,xb1:o,h0:a.h0||0,h1:a.h1||0,curve:a.curve||"lin",kind:a.kind||"floor",cap0:!!a.cap0,cap1:!!a.cap1,id:this.g.idc++})}floor(t,e,i=this.W,n){this.tile(t,e,-i/2,i/2,-i/2,i/2,n)}hz(t,e,i){let n=Object.assign({id:this.g.idc++,type:t,s:this.s0+e},i),r=.5;return t==="sweeper"?r=n.L+n.th+.6:t==="laser"?r=.2:r=n.l,n.sMin=n.s-r,n.sMax=n.s+r,this.hazards.push(n),n}block(t,e,i,n,r,o=0){return this.hz("block",t,{x:e,l:i,w:n,y0:o,y1:r})}pick(t,e,i,n=.9){let r=this.g.mode;t==="shard"&&!r.pickups||t==="time"&&!r.timer||this.pickups.push({type:t,s:this.s0+e,x:i,y:n,id:this.g.idc++,taken:!1})}line(t,e,i,n=3.2,r){for(let o=t;o<=e;o+=n)this.pick("shard",o,i(o),r?r(o):.9)}arch(t,e,i){this.arches.push(Object.assign({s:this.s0+t,kind:e},i))}},nl=class{constructor(t,e,i){this.track=t,this.mode=i,this.seed=e,this.rng=new ni(yi("track:"+e+":"+(i.ruleset||i.id))),this.s=0,this.idc=1,this.secIndex=0,this.recent=[],this.yawEst=0,this.curW=this.width(30),this.puCounter=0;let n=new bs(this,"start",0);n.len=68,n.floor(0,n.len),n.noTurn=!0,n.arch(28,"start"),this.emit(n)}diff(t){return le((t-30)/9e3+(this.mode.diffBase??.16)+(this.mode.diffOffset||0),0,1)}zone(t){return Ee(Oe(t),this.seed)}vExp(t){let e=this.mode.speed,i=Math.max(0,t-30),n=e.v0+(e.vMax-e.v0)*(1-Math.exp(-i/e.ramp))+(e.lin||0)*i;return Math.min(e.cap||1/0,n)*(this.zone(t).mods.speedMul||1)}width(t){let e=Oe(t);return Math.max(8,9.9-Math.min(e,8)*.24)*(this.mode.widthMul||1)*(this.zone(t).mods.widthMul||1)}latSpeed(t){return 8.5+t*.09}vPlan(t){return this.vExp(t)*1.15}gravity(t){return 24*(this.zone(t).mods.gravityMul||1)}dens(){return this.mode.density||1}nextMilestone(t){let e=t-30,i=[],n=Math.floor(e/1e3+1e-9)+1;if(i.push({s:30+n*1e3,kind:"zone",zone:n}),this.mode.checkpointEvery){let r=this.mode.checkpointEvery,o=Math.floor(e/r+1e-9)+1;o*r%1e3!==0&&i.push({s:30+o*r,kind:"checkpoint"})}return this.mode.finish&&e<this.mode.finish&&i.push({s:30+this.mode.finish,kind:"finish"}),i.sort((r,o)=>r.s-o.s),i[0]}next(){let t=this.nextMilestone(this.s+.001),e=30;if(t&&this.s>=t.s-e-.01){this.emit(this.milestone(t));return}if(this.mode.finish&&this.s>30+this.mode.finish){let r=new bs(this,"runway",this.s);this.runway(r,60),this.emit(r);return}let i=this.choosePattern(),n=new bs(this,i,this.s);if(this[i](n),t&&n.s0+n.len>t.s-e){let r=new bs(this,"runway",this.s);this.runway(r,t.s-e-this.s,!0),r.len>.05?this.emit(r):this.s=t.s-e;return}this.emit(n)}choosePattern(){let t=Oe(this.s)+(this.mode.zoneShift||0),e=[];for(let[i,n,r,o]of iS){if(n>t||o&&!this.mode[o])continue;let a=r;n===t&&t>0&&(a*=2.2),this.recent.includes(i)&&(a*=.25),this.mode.zen&&(i==="lasers"||i==="crushers")&&(a*=.4),e.push([i,a])}return this.rng.weighted(e)}emit(t){let e=this.rng,i=t.s0,n=t.s0+t.len,r=t.keys;if(!r){let c=this.vExp(i),l=this.diff(i),h=Math.min(.008+.024*l,55/(c*c))*t.turnMul,u=an+e.range(-.035,.06),d=e.next(),f=e.sign();if(Math.abs(this.yawEst)>.9&&e.chance(.7)&&(f=-Math.sign(this.yawEst)),t.noTurn||d<.3)r=[{a:0,yawRate:0,pitch:u,kYaw:.07,kPitch:.05}];else if(d<.72)r=[{a:0,yawRate:f*e.range(.35,1)*h,pitch:u,kYaw:.07,kPitch:.05}];else{let m=f*e.range(.4,1)*h;r=[{a:0,yawRate:m,pitch:u,kYaw:.07,kPitch:.05},{a:t.len*.5,yawRate:-m*e.range(.6,1.1)}]}}let o=this.lastYawRate||0;for(let c=0;c<r.length;c++){let l=r[c],h=Object.assign({},l);delete h.a,this.track.path.addControl(i+l.a,h),h.yawRate!==void 0&&(o=h.yawRate);let u=c+1<r.length?r[c+1].a:t.len;this.yawEst+=o*Math.max(0,u-l.a)}this.lastYawRate=o;for(let c of t.bumpers)c.s0+=i,c.s1+=i;let a={i:this.secIndex++,name:t.name,s0:i,s1:n,W:t.W,zone:Oe(i+.5),tiles:t.tiles,hazards:t.hazards,pickups:t.pickups,bumpers:t.bumpers,arches:t.arches,tunnel:t.tunnel,aims:t.aims};if(this.track.addSection(a),this.s=n,this.recent.push(t.name),this.recent.length>2&&this.recent.shift(),this.mode.powerups&&t.hazards.length&&this.s>180&&(this.puCounter+=t.len,this.puCounter>380)){this.puCounter=0;let c=e.weighted([["shield",3],["magnet",2],["overdrive",2],["slowmo",1.5]]);a.pickups.push({type:c,s:i+Math.min(t.len-4,8+e.next()*6),x:e.range(-1,1)*(t.W/2-1.6),y:1,id:this.idc++,taken:!1})}this.mode.timer&&t.hazards.length&&e.chance(.35)&&a.pickups.push({type:"time",s:i+t.len*e.range(.3,.8),x:e.range(-1,1)*(t.W/2-1.4),y:1,id:this.idc++,taken:!1})}milestone(t){let e=new bs(this,"gate",this.s),i=t.s-this.s,n=t.kind==="zone"?this.width(t.s+1):e.W;return e.floor(0,i,e.W),Math.abs(n-e.W)>.01?e.tile(i,i+12,-e.W/2,e.W/2,-n/2,n/2):e.floor(i,i+12,e.W),e.floor(i+12,i+32,n),e.len=i+32,e.noTurn=!0,e.arch(i,t.kind,{zone:t.zone}),t.kind==="finish"&&e.tiles.push({s0:t.s-2,s1:t.s+2,xa0:-e.W/2,xa1:e.W/2,xb0:-e.W/2,xb1:e.W/2,h0:.015,h1:.015,curve:"lin",kind:"finish",cap0:!1,cap1:!1,id:this.idc++}),this.curW=n,e}runway(t,e,i){let n=this.rng;if(t.len=e??n.range(35,70),t.floor(0,t.len),i){t.noTurn=t.len<25;return}if(this.mode.pickups&&n.chance(.6)&&t.len>20){let r=t.W*.28,o=n.range(0,6),a=n.range(.04,.08);t.line(8,t.len-6,c=>r*Math.sin(c*a+o))}n.chance(.3)&&t.arch(t.len*.5,"deco")}scatter(t){let e=this.rng,i=this.vPlan(t.s0),n=this.diff(t.s0),r=t.W/2,o=this.dens();t.len=e.range(70,125),t.floor(0,t.len);let a=Math.max(7,i*(.46-.1*n))/Math.sqrt(o),c=Math.max(10,i*.4);for(;c<t.len-5;){let l=e.range(.45,1),h=e.range(1.3,2.6);if(n>.12&&e.chance((.22+.2*n)*o)){let u=e.range(2.6,3.4),d=e.range(-r+u/2+.6,r-u/2-.6),f=(d-u/2+r)/2*e.range(.5,1),m=(r-d-u/2)/2*e.range(.5,1);f>.35&&t.block(c,d-u/2-f,l,f,h),m>.35&&t.block(c,d+u/2+m,l,m,h),t.pick("shard",c,d)}else{let u=e.range(.62,.95+.55*n),d=e.range(-r+u,r-u),f=d-u+r,m=r-d-u;Math.max(f,m)<2.5&&(d=f>m?-r+2.5+u:r-2.5-u),t.block(c,d,l,u,h),e.chance(.45)&&t.pick("shard",c,f>m?(-r+d-u)/2:(r+d+u)/2)}c+=a*e.range(.85,1.25)}}slalom(t){let e=this.rng,i=this.vPlan(t.s0),n=this.diff(t.s0),r=t.W,o=r/2,a=e.int(3,5+Math.floor(3*n)),c=Math.max(10,i*(.62-.12*n))/Math.sqrt(this.dens()),l=Math.min(.64,.5+.14*n),h=Math.max(10,i*.4);t.len=h+(a-1)*c+10,t.floor(0,t.len);let u=e.sign();for(let d=0;d<a;d++){let f=h+d*c,m=l*r;t.block(f,u*(o-m/2),e.range(.5,.9),m/2,e.range(1.4,2.4)),t.pick("shard",f,-u*m/2),u=-u}t.turnMul=.7}gates(t){let e=this.rng,i=this.vPlan(t.s0),n=this.diff(t.s0),r=t.W/2,o=e.int(2,3+Math.floor(2*n)),a=Math.max(2.6,4.4-1.8*n),c=Math.max(16,i*.7)/Math.sqrt(this.dens()),l=this.latSpeed(i)*.6*(c/i),h=Math.max(12,i*.45);t.len=h+(o-1)*c+10,t.floor(0,t.len);let u=r-a/2-.3,d=e.range(-1,1)*u;for(let f=0;f<o;f++){if(f>0){let g=e.range(-1,1)*l;Math.abs(g)<1.2&&(g=Math.sign(g||1)*Math.min(1.2,l)),d=le(d+g,-u,u)}let m=h+f*c,v=d-a/2,p=d+a/2;v>-r+.1&&t.block(m,(-r+v)/2,.45,(v+r)/2,2.6),p<r-.1&&t.block(m,(p+r)/2,.45,(r-p)/2,2.6),t.pick("shard",m,d)}t.turnMul=.6}narrow(t){let e=this.rng,i=this.vPlan(t.s0),n=this.diff(t.s0),r=t.W/2,o=Math.max(2.9,4.8-1.7*n),a=10,c=e.range(30,55+25*n);t.len=a*2+c;let l=r-o/2,h=e.range(-1,1)*l*.5;t.tile(0,a,-r,r,h-o/2,h+o/2,{cap1:!1});let u=e.int(1,3),d=c/u,f=Math.min(.1,this.latSpeed(i)*.45/i)*d,m=a;for(let v=0;v<u;v++){let p=le(h+e.range(-1,1)*f,-l,l);t.tile(m,m+d,h-o/2,h+o/2,p-o/2,p+o/2);let g=h,x=p,S=m;t.line(m+2,m+d-2,_=>g+(x-g)*((_-S)/d),3.5),h=p,m+=d}t.tile(m,t.len,h-o/2,h+o/2,-r,r),t.turnMul=.6}drop(t){let e=this.rng,i=this.diff(t.s0),n=t.W/2;t.len=e.range(80,115),t.floor(0,t.len);let r=e.range(.5,.68);if(t.keys=[{a:0,yawRate:0,pitch:r,kYaw:.1,kPitch:.07},{a:t.len*.5,pitch:an+e.range(-.02,.04),kPitch:.045}],t.line(t.len*.45,t.len-8,()=>0,3),i>.3){let o=t.len*.82,a=e.range(.7,1.2);t.block(o,e.sign()*(n-a-e.range(.2,1.5)),.6,a,1.8)}}holes(t){let e=this.rng,i=this.vPlan(t.s0),n=this.diff(t.s0),r=t.W,o=r/2,a=r>9.2?4:3,c=r/a,l=Math.max(5,i*.2),h=e.int(6,9+Math.floor(6*n)),u=8;t.floor(0,u,r,{cap1:!0});let d=Math.max(1,Math.ceil(c/(this.latSpeed(i)*.45*l/i))),f=e.int(0,a-1),m=0,v=0,p=.5-.25*n;for(let x=0;x<h;x++){let S=u+x*l,_=[f];m>0?(_.push(f+v),--m===0&&(f+=v)):x>0&&x<h-d-1&&e.chance(.4)&&(v=f===0?1:f===a-1?-1:e.sign(),m=d,_.push(f+v),--m===0&&(f+=v));for(let w=0;w<a;w++)!_.includes(w)&&!e.chance(p)||t.tile(S,S+l,-o+w*c,-o+(w+1)*c,-o+w*c,-o+(w+1)*c,{cap0:!0,cap1:!0});this.mode.pickups&&e.chance(.5)&&t.pick("shard",S+l/2,-o+(_[0]+.5)*c)}let g=u+h*l;t.floor(g,g+10,r,{cap0:!0}),t.len=g+10,t.turnMul=.5}ramp(t){let e=this.rng,i=this.vExp(t.s0),n=this.diff(t.s0),r=t.W,o=r/2;t.noTurn=!0;let a=Math.max(18,i*.5),c=8,l=e.range(.9,1.3),h=i*.78,u=2*l/c,d=h*u,f=this.gravity(t.s0)*Math.cos(an),m=(d+Math.sqrt(d*d+2*f*l))/f,v=le(h*m*.5,5,16),p=n>.3&&e.chance(.5),g=p?Math.max(3.4,r*e.range(.4,.6)):r,x=p?e.range(-1,1)*(o-g/2):0;t.floor(0,a,r,{cap1:p}),t.tile(a,a+c,x-g/2,x+g/2,x-g/2,x+g/2,{h0:0,h1:l,curve:"quad",kind:"ramp",cap1:!0});let S=i*1.18,_=S*u,w=(_+Math.sqrt(_*_+2*f*l))/f,E=a+c+v,y=Math.max(32,S*w-v+i*.6);if(t.floor(E,E+y,r,{cap0:!0}),t.len=E+y,this.mode.pickups){let M=i*u;for(let P=3;P<i*m*.9;P+=3.2){let A=P/i;t.pick("shard",a+c+P,x,l+M*A-.5*f*A*A+.6)}}}launch(t){let e=this.rng,i=this.vExp(t.s0),n=this.diff(t.s0),r=t.W,o=r/2;t.noTurn=!0;let a=Math.max(16,i*.45),c=3.2,l=Math.max(3.2,5.6-2*n),h=e.range(-1,1)*(o-l/2)*.7,u=a+c+1.5;t.floor(0,u,r,{cap1:!0}),t.tile(a,a+c,h-l/2,h+l/2,h-l/2,h+l/2,{kind:"jump",h0:.02,h1:.02}),t.aims.push({s0:t.s0+a-6,s1:t.s0+a+c-.4,x0:h-l/2,x1:h+l/2});let d=this.gravity(t.s0)*Math.cos(an),f=i*.8*(28/d),m=le(f*.55,10,30),v=Math.max(40,i*1.18*(28/d)-m+i*.6);if(t.floor(u+m,u+m+v,r,{cap0:!0}),t.len=u+m+v,this.mode.pickups)for(let p=3;p<f;p+=3.5){let g=p/i;t.pick("shard",a+c+p,h,14*g-.5*d*g*g+.8)}}split(t){let e=this.rng,i=this.vPlan(t.s0),n=this.diff(t.s0),r=t.W/2,o=8,a=e.range(40,70+20*n),c=8,l=8,h=e.range(1.4,2.4+.8*n),u=e.range(-1,1)*1.2;t.floor(0,o),t.tile(o,o+c,-r,u,-r,u-h/2),t.tile(o,o+c,u,r,u+h/2,r),t.tile(o+c,o+c+a,-r,u-h/2),t.tile(o+c,o+c+a,u+h/2,r);let d=o+c+a;t.tile(d,d+c,-r,u-h/2,-r,u),t.tile(d,d+c,u+h/2,r,u,r),t.floor(d+c,d+c+l),t.len=d+c+l;let f=[-r,u-h/2],m=[u+h/2,r];for(let v=o+c+Math.max(8,i*.3);v<d-6;v+=Math.max(12,i*.55)){let p=e.chance(.5)?f:m,g=p[1]-p[0],x=Math.min(g-2.1,e.range(.9,1.6));if(x<.5)continue;let S=e.chance(.5),_=p===f===S?p[1]-x/2:p[0]+x/2;t.block(v,_,e.range(.5,.8),x/2,e.range(1.3,2));let w=p===f?m:f;t.pick("shard",v,(w[0]+w[1])/2)}t.turnMul=.7}hurdles(t){let e=this.rng,i=this.vPlan(t.s0),n=t.W/2,r=.8/Math.sqrt(this.zone(t.s0).mods.gravityMul||1),o=e.int(2,4),a=Math.max(30,i*(r+.55)),c=Math.max(14,i*.6);t.len=c+(o-1)*a+Math.max(14,i*(r+.2)),t.floor(0,t.len);for(let l=0;l<o;l++){let h=c+l*a;t.hz("hurdle",h,{x:0,l:.35,w:n+.05,y0:0,y1:e.range(.6,.8)}),t.pick("shard",h,e.range(-1,1)*(n-1),2.3)}t.turnMul=.5}movers(t){let e=this.rng,i=this.vPlan(t.s0),n=this.diff(t.s0),r=t.W/2,o=e.int(2,4+Math.floor(2*n)),a=Math.max(16,i*.72)/Math.sqrt(this.dens()),c=Math.max(12,i*.45);t.len=c+(o-1)*a+12,t.floor(0,t.len);for(let l=0;l<o;l++){let h=c+l*a,u=Ss*e.range(.22,.42+.25*n),d=e.range(0,Ss),f=e.range(1.5,2.2);if(n>.3&&e.chance(.45)){let m=e.range(.72,.88),v=r-m-.25;t.hz("mover",h,{x:0,ax:v,om:u,ph:d,l:.8,w:m,y0:0,y1:f}),t.hz("mover",h,{x:0,ax:-v,om:u,ph:d,l:.8,w:m,y0:0,y1:f})}else{let m=e.range(.9,1.35);t.hz("mover",h,{x:0,ax:r-m-.25,om:u,ph:d,l:e.range(.6,1),w:m,y0:0,y1:f})}}t.turnMul=.6}tunnel(t){let e=this.rng,i=this.vPlan(t.s0),n=this.diff(t.s0),r=t.W/2;t.len=e.range(85,140),t.floor(0,t.len),t.tunnel=!0,t.bumpers.push({s0:0,s1:t.len,xl:-r,xr:r});let o=e.chance(.45)&&Oe(t.s0)+(this.mode.zoneShift||0)>=2,a=Math.max(14,i*.6)/Math.sqrt(this.dens());for(let c=Math.max(16,i*.5);c<t.len-10;c+=a*e.range(.9,1.2))if(o){let l=e.range(.9,1.2);t.hz("mover",c,{x:0,ax:r-l-.25,om:Ss*e.range(.25,.45+.2*n),ph:e.range(0,Ss),l:.7,w:l,y0:0,y1:1.8})}else{let l=e.range(.6,.9+.4*n);t.block(c,e.range(-r+l+.1,r-l-.1),e.range(.5,.9),l,e.range(1.4,2.4))}t.line(10,t.len-8,c=>Math.sin(c*.07)*(r-1.5),4),t.turnMul=.8}sweeper(t){let e=this.rng,i=this.vPlan(t.s0),n=this.diff(t.s0),r=t.W/2,o=e.int(1,2+Math.floor(2*n)),a=Math.max(24,i*.95)/Math.sqrt(this.dens()),c=Math.max(14,i*.5);t.len=c+(o-1)*a+16,t.floor(0,t.len);let l=r-1.75;for(let h=0;h<o;h++){let u=c+h*a;t.hz("sweeper",u,{x:0,L:l,th:.28,y0:0,y1:1.05,om:e.sign()*e.range(1.1,1.7+.9*n),ph:e.range(0,Ss)}),t.pick("shard",u,e.sign()*(r-.85))}t.turnMul=.5}lasers(t){let e=this.rng,i=this.vPlan(t.s0),n=this.diff(t.s0),r=t.W/2,o=e.int(2,3+Math.floor(2*n)),a=Math.max(22,i*.9)/Math.sqrt(this.dens()),c=Math.max(14,i*.5);t.len=c+(o-1)*a+14,t.floor(0,t.len);let l=Mu*8;for(let h=0;h<o;h++){let u=c+h*a,d=e.range(-1.6,1.6),f=this.idc++,m=(h*2+e.int(0,3))*Mu;t.hz("laser",u,{gate:f,x0:-r,x1:d,y0:0,y1:1.3,period:l,duty:.5,ph:m}),t.hz("laser",u,{gate:f,x0:d,x1:r,y0:0,y1:1.3,period:l,duty:.5,ph:m+l/2})}t.turnMul=.4}crushers(t){let e=this.rng,i=this.vPlan(t.s0),n=t.W/2,r=e.int(2,4),o=Math.max(18,i*.78)/Math.sqrt(this.dens()),a=Math.max(12,i*.45);t.len=a+(r-1)*o+12,t.floor(0,t.len);for(let c=0;c<r;c++){let l=a+c*o,h=2.8,u=e.range(-n+h/2,n-h/2),d=[[-n,u-h/2],[u+h/2,n]];for(let[f,m]of d){let v=m-f;v<1||t.hz("crusher",l,{x:(f+m)/2,l:1.1,w:v/2-.05,hgt:2.2,up:3.2,f:e.range(.35,.55),ph:e.next()})}t.pick("shard",l,u)}t.turnMul=.5}pillars(t){let e=this.rng,i=this.vPlan(t.s0),n=this.diff(t.s0),r=t.W/2;t.len=e.range(60,100),t.floor(0,t.len);let o=Math.max(10,i*.4),a=r-1.7,c=this.latSpeed(i)*.5/i,l=Math.min(.12,c/Math.max(.1,a)),h=e.range(0,Ss),u=f=>a*Math.sin(f*l+h),d=.55+.35*n;for(let f=o;f<t.len-6;f+=3.4)for(let m=-r+.6;m<=r-.6;m+=2.3){let v=m+e.range(-.5,.5),p=f+e.range(-.8,.8);Math.abs(v-u(p))<1.75||!e.chance(d)||t.hz("pillar",p,{x:le(v,-r+.35,r-.35),l:.32,w:.32,y0:0,y1:e.range(3.5,6)})}t.line(o,t.len-6,u,3),t.turnMul=.4}zigzag(t){let e=this.rng,i=this.vPlan(t.s0),n=t.W/2,r=e.range(14,20),o=e.int(4,6),a=Math.max(4.4,t.W*.55);t.len=r*o+12,t.tile(0,6,-n,n,-a/2,a/2),t.tile(6,t.len-6,-a/2,a/2),t.tile(t.len-6,t.len,-a/2,a/2,-n,n);let c=Math.min(.055,80/(i*i));t.keys=[];let l=an+e.range(-.02,.04);for(let h=0;h<o;h++)t.keys.push({a:6+h*r,yawRate:(h%2?-1:1)*c*(h===0?.6:1),kYaw:.22,pitch:l,kPitch:.05});t.keys.push({a:t.len-6,yawRate:0,kYaw:.12}),t.line(8,t.len-8,()=>0,3.5)}boostlane(t){let e=this.rng,i=t.W/2;t.len=e.range(60,90),t.floor(0,t.len);let n=e.int(2,3);for(let r=0;r<n;r++){let o=12+r*(t.len-22)/n,a=e.range(-1,1)*(i-1.6);t.tile(o,o+4,a-1.3,a+1.3,a-1.3,a+1.3,{kind:"boost",h0:.02,h1:.02}),t.line(o+6,o+16,()=>a,3.3)}}};var sl=class{constructor(t,e){this.seed=t>>>0,this.mode=e,this.path=new il,this.sections=[],this._li=0,this._g={h:0,slope:0,kind:"floor",tile:null},this.gen=new nl(this,this.seed,e),this.ensure(230)}addSection(t){this.sections.push(t)}ensure(t){for(;this.gen.s<t+90;)this.gen.next();let e=Math.min(t+45,this.gen.s);this.path.end<e&&this.path.extendTo(e)}frame(t,e=Fi()){return t>this.path.end-2&&this.ensure(t+2),this.path.frame(t,e)}point(t,e,i,n){return t>this.path.end-2&&this.ensure(t+2),this.path.point(t,e,i,n)}vExp(t){return this.gen.vExp(t)}zoneAt(t){return Oe(t)}sectionIndex(t){let e=this.sections;t>=this.gen.s&&this.ensure(t+5);let i=this._li;if(i>=e.length&&(i=e.length-1),e[i].s0<=t&&t<e[i].s1)return i;if(i+1<e.length&&e[i+1].s0<=t&&t<e[i+1].s1)return this._li=i+1;let n=0,r=e.length-1;for(;n<r;){let o=n+r+1>>1;e[o].s0<=t?n=o:r=o-1}return this._li=n,n}sectionAt(t){return t<0?this.sections[0]:this.sections[this.sectionIndex(t)]}groundAt(t,e){if(t<0)return null;let i=this.sectionAt(t),n=null,r=-1e9;for(let a=0;a<i.tiles.length;a++){let c=i.tiles[a];if(t<c.s0||t>=c.s1)continue;let l=(t-c.s0)/(c.s1-c.s0),h=c.xa0+(c.xb0-c.xa0)*l,u=c.xa1+(c.xb1-c.xa1)*l;if(e<h||e>u)continue;let d=Cu(c,l);d>r&&(r=d,n=c)}if(!n)return null;let o=this._g;return o.h=r,o.tile=n,o.kind=n.kind,o.slope=nS(n,(t-n.s0)/(n.s1-n.s0)),o}hasGround(t,e){return this.groundAt(t,e)!==null}extentAt(t){let e=this.sectionAt(t),i=1e9,n=-1e9;for(let r of e.tiles){if(t<r.s0||t>=r.s1)continue;let o=(t-r.s0)/(r.s1-r.s0);i=Math.min(i,r.xa0+(r.xb0-r.xa0)*o),n=Math.max(n,r.xa1+(r.xb1-r.xa1)*o)}return i>n?null:[i,n]}bumperAt(t){let e=this.sectionAt(t);for(let i of e.bumpers)if(t>=i.s0&&t<i.s1)return i;return null}forHazards(t,e,i){let n=this.sectionIndex(Math.max(0,t-40)),r=this.sections;for(;n<r.length&&r[n].s0<=e+40;n++){let o=r[n].hazards;for(let a=0;a<o.length;a++){let c=o[a];c.sMax>=t&&c.sMin<=e&&i(c)}}}forPickups(t,e,i){let n=this.sectionIndex(Math.max(0,t-2)),r=this.sections;for(;n<r.length&&r[n].s0<=e+2;n++){let o=r[n].pickups;for(let a=0;a<o.length;a++)o[a].s>=t&&o[a].s<=e&&i(o[a])}}blocked(t,e,i,n=.6,r=.5){let o=!1;return this.forHazards(t-2,t+2,a=>{!o&&An(a,t,e,r,i)<n&&(o=!0)}),o}safeSpot(t){for(let e=t;e<t+400;e+=2)for(let i of[0,-1.5,1.5,-3,3]){let n=!0;for(let r=-2;r<=26&&n;r+=2)this.groundAt(e+r,i)||(n=!1);if(n&&(this.forHazards(e-4,e+30,r=>{r.dead||(Math.abs((r.x??0)-i)<6||r.type==="laser"||r.type==="sweeper"||r.type==="hurdle")&&(n=!1)}),n))return{s:e,x:i}}return{s:t,x:0}}};function Cu(s,t){return s.h0===s.h1?s.h0:s.curve==="quad"?s.h0+(s.h1-s.h0)*t*t:s.h0+(s.h1-s.h0)*t}function nS(s,t){if(s.h0===s.h1)return 0;let e=s.s1-s.s0;return s.curve==="quad"?2*(s.h1-s.h0)*t/e:(s.h1-s.h0)/e}var rl=.7,ol=.13,sS={floor:0,boost:2,jump:3,ramp:4,finish:5},dm=Fi(),Ot=Fi(),To=new st,dr=new st,al=new st,fr=new st,fm={shield:"#3ee8ff",magnet:"#ff3b6b",overdrive:"#ff9a1f",slowmo:"#b07bff",time:"#39ff88"};function qe(s,t=1){return[s.r*t,s.g*t,s.b*t]}var ll=class{constructor(){this.mats={floor:Qp(),glow:xu({intensity:2.6}),hazard:tm(),solid:em(),line:im(1.4),soft:xu({intensity:1.2})},this.mats.floor.side=Te,this.mats.solid.side=Te,this.shardGeo=new fs(.34,0),this.shardGeo.scale(.8,1.35,.8),this.shardMat=new Ht({uniforms:{uTime:Ft.uTime},vertexShader:`
        attribute float aPhase; attribute vec3 aTint; uniform float uTime; varying float vShade; varying vec3 vTint;
        void main() {
          vTint = aTint;
          float a = uTime * 2.6 + aPhase;
          vec3 p = vec3(position.x * cos(a) - position.z * sin(a), position.y, position.x * sin(a) + position.z * cos(a));
          p.y += sin(uTime * 3.0 + aPhase) * 0.12;
          vShade = 0.6 + 0.4 * normalize(normal).y;
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.0);
        }`,fragmentShader:"varying float vShade; varying vec3 vTint; void main() { gl_FragColor = vec4(vTint * (1.6 + vShade), 1.0); }"}),this.decorCache=new Map,this.puGeos={ring:new ms(.75,.06,6,28),shield:new Gi(.42,0),magnet:new ms(.34,.11,6,12,Math.PI),overdrive:new Hn(.32,.8,4),slowmo:new fs(.42,0),time:new Vn(.38,.38,.12,12)},this.puMats={};for(let t in fm)this.puMats[t]=new Qi({color:new st(fm[t]).multiplyScalar(2.2)})}build(t,e){let i=t.seed,n=t.frame(e.s0,dm),r=n.px,o=n.py,a=n.pz,c=new Ve;c.position.set(r,o,a);let l={group:c,dyn:[],pickups:[],shards:null,sec:e},h=(p,g,x,S=dm)=>(t.frame(p,S),[S.px+S.rx*g+S.ux*x-r,S.py+S.ry*g+S.uy*x-o,S.pz+S.rz*g+S.uz*x-a]),u=new En({aUV:2,aBase:3,aLine:3,aKind:1}),d=new En({aCol:3}),f=Math.floor(e.s0/4)*4;for(let p of e.tiles){let g=p.s1-p.s0,x=Math.max(1,Math.ceil(g/1)),S=sS[p.kind]??0,_=S===2||S===3,w=(p.xa0+p.xa1)/2,E=(p.s0+p.s1)/2,y=-1,M=-1,P=-1,A=-1,I=null;for(let F=0;F<=x;F++){let U=F/x,R=p.s0+g*U,z=p.xa0+(p.xb0-p.xa0)*U,V=p.xa1+(p.xb1-p.xa1)*U,B=Cu(p,U);We("floor",R,i,To),We("grid",R,i,dr),p.kind==="ramp"&&dr.multiplyScalar(1.6);let et=qe(To),q=qe(dr),J=_?[z-w,R-E]:[z,R-f],tt=_?[V-w,R-E]:[V,R-f],_t=u.v(...h(R,z,B),{aUV:J,aBase:et,aLine:q,aKind:S}),Ut=u.v(...h(R,V,B),{aUV:tt,aBase:et,aLine:q,aKind:S}),$=qe(We("side",R,i,al)),at=u.v(...h(R,z,B),{aUV:[0,R],aBase:$,aLine:q,aKind:1}),St=u.v(...h(R,z,B-rl),{aUV:[1,R],aBase:$,aLine:q,aKind:1}),Rt=u.v(...h(R,V,B),{aUV:[0,R],aBase:$,aLine:q,aKind:1}),gt=u.v(...h(R,V,B-rl),{aUV:[1,R],aBase:$,aLine:q,aKind:1});F>0&&(u.quad(y,M,Ut,_t),u.quad(I.Lt,at,St,I.Lb),u.quad(I.Rt,I.Rb,gt,Rt));let wt=qe(_?p.kind==="boost"?fr.set("#ff9a2a"):fr.set("#3ee8ff"):We("edge",R,i,fr)),ye=d.v(...h(R,z,B+.012),{aCol:wt}),Lt=d.v(...h(R,z+ol,B+.012),{aCol:wt}),se=d.v(...h(R,V-ol,B+.012),{aCol:wt}),ce=d.v(...h(R,V,B+.012),{aCol:wt}),Yt=d.v(...h(R,z-.005,B-.02),{aCol:wt}),Ce=d.v(...h(R,z-.005,B-.16),{aCol:wt}),be=d.v(...h(R,V+.005,B-.02),{aCol:wt}),Ye=d.v(...h(R,V+.005,B-.16),{aCol:wt});if(F>0&&(d.quad(I.e1,I.e2,Lt,ye),d.quad(I.e3,I.e4,ce,se),d.quad(I.e5,Yt,Ce,I.e6),d.quad(I.e7,I.e8,Ye,be)),y=_t,M=Ut,I={Lt:at,Lb:St,Rt,Rb:gt,e1:ye,e2:Lt,e3:se,e4:ce,e5:Yt,e6:Ce,e7:be,e8:Ye},F===0&&p.cap0||F===x&&p.cap1){let ue=qe(We("side",R,i,al)),Ri=u.v(...h(R,z,B),{aUV:[0,R],aBase:ue,aLine:q,aKind:1}),Re=u.v(...h(R,V,B),{aUV:[0,R],aBase:ue,aLine:q,aKind:1}),fi=u.v(...h(R,V,B-rl),{aUV:[1,R],aBase:ue,aLine:q,aKind:1}),pi=u.v(...h(R,z,B-rl),{aUV:[1,R],aBase:ue,aLine:q,aKind:1});u.quad(Ri,Re,fi,pi);let ci=F===0?1:-1,k=d.v(...h(R,z,B+.013),{aCol:wt}),mi=d.v(...h(R,V,B+.013),{aCol:wt}),fe=d.v(...h(R+ci*ol,V,B+.013),{aCol:wt}),pe=d.v(...h(R+ci*ol,z,B+.013),{aCol:wt});d.quad(k,mi,fe,pe);let mt=d.v(...h(R,z,B-.02),{aCol:wt}),we=d.v(...h(R,V,B-.02),{aCol:wt}),It=d.v(...h(R,V,B-.16),{aCol:wt}),zt=d.v(...h(R,z,B-.16),{aCol:wt});d.quad(mt,we,It,zt)}}}if(e.tunnel)for(let p of e.bumpers){let g=Math.max(1,Math.ceil((p.s1-p.s0)/2)),x=null;for(let S=0;S<=g;S++){let _=p.s0+(p.s1-p.s0)*(S/g),w=qe(We("side",_,i,al),1.4),E=qe(We("grid",_,i,dr)),y=4.6,M=[u.v(...h(_,p.xl,0),{aUV:[1,_],aBase:w,aLine:E,aKind:1}),u.v(...h(_,p.xl,y),{aUV:[0,_],aBase:w,aLine:E,aKind:1}),u.v(...h(_,p.xr,y),{aUV:[0,_],aBase:w,aLine:E,aKind:1}),u.v(...h(_,p.xr,0),{aUV:[1,_],aBase:w,aLine:E,aKind:1})];x&&(u.quad(x[0],M[0],M[1],x[1]),u.quad(x[1],M[1],M[2],x[2]),u.quad(x[2],M[2],M[3],x[3])),x=M;let P=qe(We("edge",_,i,fr));if(S>0){let A=_-(p.s1-p.s0)/g;for(let[I,F,U]of[[p.xl+.02,.15,.3],[p.xr-.02,.15,.3],[p.xl+.02,3.6,3.75],[p.xr-.02,3.6,3.75]]){let R=d.v(...h(A,I,F),{aCol:P}),z=d.v(...h(_,I,F),{aCol:P}),V=d.v(...h(_,I,U),{aCol:P}),B=d.v(...h(A,I,U),{aCol:P});d.quad(R,z,V,B)}}if(S%4===0){let A=qe(We("accent",_,i,fr),.9),I=[[p.xl+.03,0],[p.xl+.03,y-.03],[p.xr-.03,y-.03],[p.xr-.03,0]];for(let F=0;F<3;F++){let[U,R]=I[F],[z,V]=I[F+1],B=d.v(...h(_,U,R),{aCol:A}),et=d.v(...h(_,z,V),{aCol:A}),q=d.v(...h(_+.25,z,V),{aCol:A}),J=d.v(...h(_+.25,U,R),{aCol:A});d.quad(B,et,q,J)}}}}if(!e.tunnel)for(let g=Math.ceil(e.s0/16)*16;g<e.s1;g+=16){let x=t.extentAt(g);if(!x)continue;let S=qe(We("edge",g,i,fr),.8);for(let _ of[x[0]-.9,x[1]+.9]){let w=d.v(...h(g,_-.05,-2.2),{aCol:S}),E=d.v(...h(g,_+.05,-2.2),{aCol:S}),y=d.v(...h(g,_+.05,1.3),{aCol:S}),M=d.v(...h(g,_-.05,1.3),{aCol:S});d.quad(w,E,y,M);let P=d.v(...h(g-.05,_,-2.2),{aCol:S}),A=d.v(...h(g+.05,_,-2.2),{aCol:S}),I=d.v(...h(g+.05,_,1.3),{aCol:S}),F=d.v(...h(g-.05,_,1.3),{aCol:S});d.quad(P,A,I,F)}}let m=new En({aFUV:2,aFSize:2,aCore:3,aEdge:3});for(let p of e.hazards){if(p.dead)continue;let g=qe(We("hazard",p.s,i,To)),x=qe(We("hazardEdge",p.s,i,dr));if(p.type==="block"||p.type==="pillar"||p.type==="hurdle"){t.frame(p.s,Ot);let S=(p.y0+p.y1)/2,_=[Ot.px+Ot.rx*p.x+Ot.ux*S-r,Ot.py+Ot.ry*p.x+Ot.uy*S-o,Ot.pz+Ot.rz*p.x+Ot.uz*S-a],w=[Ot.rx,Ot.ry,Ot.rz],E=[Ot.ux,Ot.uy,Ot.uz],y=[w[1]*E[2]-w[2]*E[1],w[2]*E[0]-w[0]*E[2],w[0]*E[1]-w[1]*E[0]];yo(m,_,w,E,y,p.w,(p.y1-p.y0)/2,p.l,{aCore:g,aEdge:x})}else{let S=this.dynamicHazard(t,p,g,x,r,o,a);for(let _ of S.objs)c.add(_);S.static&&c.add(S.static),l.dyn.push(S)}}for(let p of e.arches)this.arch(t,e,p,d,u,c,r,o,a,h);let v=e.pickups.filter(p=>p.type==="shard");if(v.length){let p=new hs(this.shardGeo,this.shardMat,v.length),g=new Float32Array(v.length),x=new Float32Array(v.length*3),S=new jt;v.forEach((_,w)=>{let E=h(_.s,_.x,_.y);S.makeTranslation(E[0],E[1],E[2]),p.setMatrixAt(w,_.taken?S.makeScale(0,0,0):S),g[w]=_.s*.7%6.28,We("accent",_.s,i,To).toArray(x,w*3),_._inst=w}),p.geometry=this.shardGeo.clone(),p.geometry.setAttribute("aPhase",new Bn(g,1)),p.geometry.setAttribute("aTint",new Bn(x,3)),p.frustumCulled=!1,c.add(p),l.shards={mesh:p,list:v}}for(let p of e.pickups){if(p.type==="shard"||p.taken)continue;let g=new Ve,x=new Zt(this.puGeos.ring,this.puMats[p.type]),S=new Zt(this.puGeos[p.type]||this.puGeos.shield,this.puMats[p.type]);g.add(x,S);let _=h(p.s,p.x,p.y+.3);g.position.set(_[0],_[1],_[2]),c.add(g),l.pickups.push({p,g,ring:x,icon:S})}if(this.decor(t,e,c,r,o,a),!u.empty){let p=new Zt(u.build(),this.mats.floor);p.frustumCulled=!0,c.add(p)}return d.empty||c.add(new Zt(d.build(),this.mats.glow)),m.empty||(l.hazMesh=new Zt(m.build(),this.mats.hazard),c.add(l.hazMesh)),l}rebuildHazards(t,e){let i=e.sec,n=t.seed;e.hazMesh&&(e.group.remove(e.hazMesh),e.hazMesh.geometry.dispose(),e.hazMesh=null);let r=e.group.position,o=new En({aFUV:2,aFSize:2,aCore:3,aEdge:3});for(let a of i.hazards){if(a.dead||!(a.type==="block"||a.type==="pillar"||a.type==="hurdle"))continue;let c=qe(We("hazard",a.s,n,To)),l=qe(We("hazardEdge",a.s,n,dr));t.frame(a.s,Ot);let h=(a.y0+a.y1)/2,u=[Ot.px+Ot.rx*a.x+Ot.ux*h-r.x,Ot.py+Ot.ry*a.x+Ot.uy*h-r.y,Ot.pz+Ot.rz*a.x+Ot.uz*h-r.z],d=[Ot.rx,Ot.ry,Ot.rz],f=[Ot.ux,Ot.uy,Ot.uz],m=[d[1]*f[2]-d[2]*f[1],d[2]*f[0]-d[0]*f[2],d[0]*f[1]-d[1]*f[0]];yo(o,u,d,f,m,a.w,(a.y1-a.y0)/2,a.l,{aCore:c,aEdge:l})}o.empty||(e.hazMesh=new Zt(o.build(),this.mats.hazard),e.group.add(e.hazMesh))}dynamicHazard(t,e,i,n,r,o,a){let c={hz:e,objs:[]},l=(h,u,d)=>{let f=new En({aFUV:2,aFSize:2,aCore:3,aEdge:3});yo(f,[0,0,0],[1,0,0],[0,1,0],[0,0,1],h,u,d,{aCore:i,aEdge:n});let m=new Zt(f.build(),this.mats.hazard);return m.matrixAutoUpdate=!1,m.frustumCulled=!1,m};if(e.type==="mover")c.objs.push(l(e.w,(e.y1-e.y0)/2,e.l));else if(e.type==="crusher")c.objs.push(l(e.w,e.hgt/2,e.l));else if(e.type==="sweeper")c.objs.push(l(e.L,(e.y1-e.y0)/2,e.th)),c.objs.push(l(.5,(e.y1+.35)/2,.5));else if(e.type==="laser"){let h=e.x1-e.x0,u=new Ht({uniforms:{uI:{value:1},uColor:{value:new st().fromArray(n)},uTime:Ft.uTime},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform float uI; uniform vec3 uColor; uniform float uTime; varying vec2 vUv;
          void main(){ float core = 1.0 - abs(vUv.y - 0.5) * 2.0; core = pow(max(core,0.0), 1.5);
            float dash = uI < 0.3 ? step(0.5, fract(vUv.x * 30.0 - uTime * 4.0)) : 1.0;
            gl_FragColor = vec4(uColor * (0.5 + core * 3.0) * uI * dash, 1.0); }`,blending:Se,transparent:!0,depthWrite:!1,side:Te});u.userData.own=!0;let d=new Ve;for(let x=0;x<4;x++){let S=new Zt(new tn(h,.16),u);S.position.y=e.y0+.2+x*(e.y1-e.y0-.2)/3,S.rotation.x=x%2*Math.PI/2,d.add(S)}d.matrixAutoUpdate=!1,d.frustumCulled=!1,c.objs.push(d),c.laserMat=u;let f=new En({aFUV:2,aFSize:2,aCore:3,aEdge:3});t.frame(e.s,Ot);let m=[Ot.rx,Ot.ry,Ot.rz],v=[Ot.ux,Ot.uy,Ot.uz],p=[m[1]*v[2]-m[2]*v[1],m[2]*v[0]-m[0]*v[2],m[0]*v[1]-m[1]*v[0]];for(let x of[e.x0,e.x1]){let S=[Ot.px+Ot.rx*x+Ot.ux*.8-r,Ot.py+Ot.ry*x+Ot.uy*.8-o,Ot.pz+Ot.rz*x+Ot.uz*.8-a];yo(f,S,m,v,p,.12,.8,.12,{aCore:i,aEdge:n})}let g=new Zt(f.build(),this.mats.hazard);c.static=g}return c}updateDynamic(t,e,i,n){let r=e.hz;for(let f of e.objs)f.visible=!r.dead;if(r.dead)return;let o=t.frame(r.s,Ot),a=[o.rx,o.ry,o.rz],c=[o.ux,o.uy,o.uz],l=[o.tx,o.ty,o.tz],h=e.objs[0].matrix,u=(f,m,v,p,g,x,S)=>f.set(m[0],v[0],p[0],g-n.x,m[1],v[1],p[1],x-n.y,m[2],v[2],p[2],S-n.z,0,0,0,1),d=(f,m)=>[f[1]*m[2]-f[2]*m[1],f[2]*m[0]-f[0]*m[2],f[0]*m[1]-f[1]*m[0]];if(r.type==="mover"){let f=bu(r,i),m=(r.y0+r.y1)/2;u(h,a,c,d(a,c),o.px+a[0]*f+c[0]*m,o.py+a[1]*f+c[1]*m,o.pz+a[2]*f+c[2]*m)}else if(r.type==="crusher"){let f=wu(r,i)+r.hgt/2;u(h,a,c,d(a,c),o.px+a[0]*r.x+c[0]*f,o.py+a[1]*r.x+c[1]*f,o.pz+a[2]*r.x+c[2]*f)}else if(r.type==="sweeper"){let f=Tu(r,i),m=Math.cos(f),v=Math.sin(f),p=[l[0]*m+a[0]*v,l[1]*m+a[1]*v,l[2]*m+a[2]*v],g=(r.y0+r.y1)/2,x=o.px+a[0]*r.x,S=o.py+a[1]*r.x,_=o.pz+a[2]*r.x;u(h,p,c,d(p,c),x+c[0]*g,S+c[1]*g,_+c[2]*g);let w=(r.y1+.35)/2;u(e.objs[1].matrix,a,c,d(a,c),x+c[0]*w,S+c[1]*w,_+c[2]*w)}else if(r.type==="laser"){let f=(r.x0+r.x1)/2;u(h,a,c,d(a,c),o.px+a[0]*f,o.py+a[1]*f,o.pz+a[2]*f);let m=Eu(r,i),v=um(r,i);e.laserMat.uniforms.uI.value=m?1:v>0&&v<.4?Math.sin(i*60)>0?.55:.15:.12}}arch(t,e,i,n,r,o,a,c,l,h){let u=t.seed,d=i.s,f=t.extentAt(d)||[-5,5],m=Math.max(-f[0],f[1])+1.4,v=Ee(i.kind==="zone"?i.zone:Oe(d),u),p;i.kind==="zone"?p=v.c.accent.clone():i.kind==="checkpoint"?p=new st("#39ff88"):i.kind==="finish"?p=new st("#ffffff"):i.kind==="start"?p=v.c.accent.clone():p=We("grid",d,u,new st);let g=i.kind==="deco"?6.5:8.5,x=i.kind==="deco"?.12:i.kind==="start"?.2:.28,S=qe(p,i.kind==="deco"?.8:i.kind==="start"?.5:i.kind==="finish"?.8:1.05),_=[[-m,-1.5],[-m,g],[m,g],[m,-1.5]];for(let M=0;M<3;M++){let[P,A]=_[M],[I,F]=_[M+1],U=F-A,R=-(I-P),z=Math.hypot(U,R),V=U/z*x,B=R/z*x;for(let et of[-x,x]){let q=n.v(...h(d+et,P-V,A-B),{aCol:S}),J=n.v(...h(d+et,I-V,F-B),{aCol:S}),tt=n.v(...h(d+et,I+V,F+B),{aCol:S}),_t=n.v(...h(d+et,P+V,A+B),{aCol:S});n.quad(q,J,tt,_t),n.quad(q,_t,tt,J)}}if(i.kind==="deco")return;let w=qe(We("side",d,u,al),2.2),E=qe(p,.4),y=(M,P,A,I)=>{let F=[[M,A],[P,A],[P,I],[M,I]],U=[];for(let R of[-.6,.6])for(let[z,V]of F)U.push(r.v(...h(d+R,z,V),{aUV:[.3,d],aBase:w,aLine:E,aKind:1}));r.quad(U[0],U[1],U[2],U[3]),r.quad(U[4],U[5],U[6],U[7]),r.quad(U[0],U[1],U[5],U[4]),r.quad(U[1],U[2],U[6],U[5]),r.quad(U[2],U[3],U[7],U[6]),r.quad(U[3],U[0],U[4],U[7])};if(y(-m-1,-m-.3,-3,g+1),y(m+.3,m+1,-3,g+1),y(-m-1,m+1,g+.3,g+1.3),i.kind==="zone"||i.kind==="finish"||i.kind==="start"){let M=nm(p);M.userData.own=!0,M.uniforms.uAlpha.value=i.kind==="zone"?.55:i.kind==="start"?.16:.25;let P=new Zt(new tn(m*2,g+1.5),M),A=t.frame(d,Ot),I=(g-1.5)/2;P.position.set(A.px+A.ux*I-a,A.py+A.uy*I-c,A.pz+A.uz*I-l);let F=new L(A.rx,A.ry,A.rz),U=new L(A.ux,A.uy,A.uz),R=new L().crossVectors(F,U);P.quaternion.setFromRotationMatrix(new jt().makeBasis(F,U,R)),P.renderOrder=5,o.add(P)}}decor(t,e,i,n,r,o){let a=new ni(yi(`decor:${t.seed}:${e.i}`)),c=Ee(Oe(e.s0+1),t.seed),l=c.decor,h=e.s1-e.s0,u=Math.round(h/13);if(!u)return;let d={pos:[],nrm:[],col:[]},f={pos:[],col:[]},m=new jt,v=new Ke,p=new Li,g=new L,x=new L,S=new L,_=new Bt,w=c.c.floor.clone().multiplyScalar(2.6).add(c.c.side),E=c.c.grid.clone().lerp(c.c.edge,.4);for(let y=0;y<u;y++){let M=a.pick(l),P=e.s0+a.next()*h,A=t.frame(P,Ot),I=a.sign(),F=36+Math.pow(a.next(),1.3)*170,U=Math.cos(A.yaw),R=-Math.sin(A.yaw),z=["pylon","obelisk","tower","spike","monolith","stalk","mesa","pyramid"].includes(M),V=1+F*.022,B=(M==="ring"||M==="frame"?a.range(3,7):a.range(1.4,3.6))*V,et=z?-a.range(26,60)-F*.08:a.range(-46,22)-F*.06;x.set(A.px+U*I*F-n,A.py+et-r,A.pz+R*I*F-o),z?p.set(0,a.next()*6.28,0):p.set(a.next()*6.28,a.next()*6.28,a.next()*6.28),v.setFromEuler(p),g.set(B,z?B*a.range(1.2,3.2):B,B),m.compose(x,v,g),_.getNormalMatrix(m);let q=this.decorGeo(M),J=q.solid.attributes.position,tt=q.solid.attributes.normal,_t=w.clone().multiplyScalar(a.range(.7,1.3));for(let at=0;at<J.count;at++)S.fromBufferAttribute(J,at).applyMatrix4(m),d.pos.push(S.x,S.y,S.z),S.fromBufferAttribute(tt,at).applyMatrix3(_).normalize(),d.nrm.push(S.x,S.y,S.z),d.col.push(_t.r,_t.g,_t.b);let Ut=q.edges.attributes.position,$=a.range(.5,1.1);for(let at=0;at<Ut.count;at++)S.fromBufferAttribute(Ut,at).applyMatrix4(m),f.pos.push(S.x,S.y,S.z),f.col.push(E.r*$,E.g*$,E.b*$)}if(d.pos.length){let y=new ie;y.setAttribute("position",new kt(d.pos,3)),y.setAttribute("normal",new kt(d.nrm,3)),y.setAttribute("aCol",new kt(d.col,3)),i.add(new Zt(y,this.mats.solid))}if(f.pos.length){let y=new ie;y.setAttribute("position",new kt(f.pos,3)),y.setAttribute("aCol",new kt(f.col,3)),i.add(new zn(y,this.mats.line))}}decorGeo(t){let e=this.decorCache.get(t);if(e)return e;let i;switch(t){case"pylon":i=new Ge(.6,6,.6);break;case"cube":i=new Ge(2,2,2);break;case"frame":{let r=[[0,1,2.2,.12],[0,-1,2.2,.12],[1,0,.12,2.2],[-1,0,.12,2.2]].map(([o,a,c,l])=>new Ge(c,l,.12).translate(o,a,0));i=cl(r);break}case"ring":i=new ms(1,.05,4,32);break;case"orb":i=new Gi(1.2,1);break;case"pyramid":i=new Hn(2.2,3,4);break;case"mesa":i=new Vn(2.2,3,2.4,6);break;case"obelisk":i=cl([new Ge(.9,6,.9).translate(0,3,0),new Hn(.64,1.2,4).rotateY(Math.PI/4).translate(0,6.6,0)]);break;case"crystal":i=new fs(1.2,0).scale(.6,1.8,.6);break;case"spike":i=new Hn(.8,5,3);break;case"rock":i=new Wr(1.4,0).scale(1.3,.8,1);break;case"stalk":i=cl([new Vn(.12,.2,5,5).translate(0,2.5,0),new Gi(.8,0).translate(0,5.4,0)]);break;case"tower":i=cl([new Ge(1.2,8,1.2).translate(0,4,0),new Ge(1.8,.3,1.8).translate(0,6,0),new Ge(1.8,.3,1.8).translate(0,3,0)]);break;case"asteroid":{i=new Gi(1.4,1);let r=i.attributes.position;for(let o=0;o<r.count;o++){let a=.8+(Math.sin(o*12.9898)*43758.5453%1+1)%1*.4;r.setXYZ(o,r.getX(o)*a,r.getY(o)*a,r.getZ(o)*a)}i.computeVertexNormals();break}case"monolith":i=new Ge(1.2,7,.4);break;default:i=new Ge(1,1,1)}let n=i.index?i.toNonIndexed():i;return n.computeVertexNormals(),e={solid:n,edges:new qr(i,20)},this.decorCache.set(t,e),e}};function cl(s){let t=[];for(let i of s){let r=(i.index?i.toNonIndexed():i).attributes.position;for(let o=0;o<r.count;o++)t.push(r.getX(o),r.getY(o),r.getZ(o))}let e=new ie;return e.setAttribute("position",new kt(t,3)),e}var rS=`
float hash(vec3 p) { p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.13)); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vnoise(vec3 x) {
  vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * vnoise(p); p *= 2.03; a *= 0.5; } return v; }
`,hl=class{constructor(t){let e=this.u={uTop:{value:new st},uMid:{value:new st},uHorizon:{value:new st},uBottom:{value:new st},uSunColor:{value:new st},uSunDir:{value:new L(0,.2,-1)},uCloudColor:{value:new st},uSunSize:{value:.05},uSunGlow:{value:.5},uStripes:{value:0},uPlanet:{value:0},uStars:{value:1},uAurora:{value:0},uClouds:{value:0},uNebula:{value:0},uFlash:Ft.uFlash,uTime:Ft.uTime};this.mat=new Ht({uniforms:e,side:je,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vDir; void main() { vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }",fragmentShader:`
        uniform vec3 uTop, uMid, uHorizon, uBottom, uSunColor, uSunDir, uCloudColor;
        uniform float uSunSize, uSunGlow, uStripes, uPlanet, uStars, uAurora, uClouds, uNebula, uFlash, uTime;
        varying vec3 vDir;
        ${rS}
        void main() {
          vec3 d = normalize(vDir);
          float y = d.y;
          vec3 col = y > 0.0 ? mix(mix(uHorizon, uMid, smoothstep(0.0, 0.22, y)), uTop, smoothstep(0.2, 0.85, y)) : mix(uHorizon, uBottom, smoothstep(0.0, -0.25, y));
          col += uHorizon * 0.35 * exp(-abs(y) * 16.0);
          if (uStars > 0.01 && y > -0.05) {
            vec3 p = d * 230.0; vec3 i = floor(p); vec3 f = fract(p) - 0.5;
            float h = hash(i);
            if (h > 0.962) {
              vec3 o = vec3(hash(i + 1.3), hash(i + 2.7), hash(i + 4.1)) - 0.5;
              float dist = length(f - o * 0.6);
              float tw = 0.55 + 0.45 * sin(uTime * (1.5 + h * 7.0) + h * 40.0);
              col += vec3(0.85, 0.9, 1.0) * smoothstep(0.14, 0.0, dist) * tw * uStars * smoothstep(-0.05, 0.25, y) * (h - 0.962) * 30.0;
            }
          }
          if (uNebula > 0.01) {
            float n = fbm(d * 2.6 + vec3(0.0, uTime * 0.006, 0.0));
            float n2 = fbm(d * 5.5 + 7.0);
            col += mix(vec3(0.75, 0.1, 0.9), vec3(0.05, 0.45, 1.0), n2) * pow(n, 3.0) * 3.0 * uNebula * smoothstep(-0.3, 0.3, y);
          }
          if (uAurora > 0.01 && y > 0.0) {
            float a = 0.0;
            for (int k = 0; k < 3; k++) {
              float fk = float(k);
              vec2 q = d.xz / (y + 0.25) * (0.55 + fk * 0.17);
              float band = sin(q.x * 2.0 + fbm(vec3(q * 1.4, uTime * 0.04 + fk)) * 6.5 + uTime * 0.12);
              a += smoothstep(0.82, 1.0, band) * (1.0 - fk * 0.25);
            }
            a *= smoothstep(0.04, 0.3, y) * (1.0 - smoothstep(0.55, 0.95, y));
            col += mix(vec3(0.1, 1.0, 0.55), vec3(0.65, 0.2, 1.0), smoothstep(0.15, 0.6, y)) * a * uAurora;
          }
          vec3 sdir = normalize(uSunDir);
          float sd = dot(d, sdir);
          if (uSunSize > 0.001) {
            float ang = acos(clamp(sd, -1.0, 1.0));
            float disc = 1.0 - smoothstep(uSunSize * 0.96, uSunSize, ang);
            if (uStripes > 0.5) {
              float yy = (d.y - sdir.y) / uSunSize;
              float stripe = step(0.0, sin(yy * 24.0 + uTime * 1.2));
              disc *= mix(1.0, stripe, smoothstep(0.15, -0.7, yy));
              vec3 sc = mix(uSunColor * 1.15, vec3(1.1, 0.12, 0.5), smoothstep(0.7, -0.9, yy));
              col = mix(col, sc, disc);
            } else if (uPlanet > 0.5) {
              vec3 n = normalize(d - sdir * sd);
              float band = fbm(vec3((d.y - sdir.y) / uSunSize * 3.0, 0.0, 1.0) + d * 4.0);
              float light = clamp(0.25 + dot(n, normalize(vec3(-0.6, 0.6, 0.3))) * 0.9, 0.05, 1.0);
              col = mix(col, uSunColor * (0.35 + band * 0.9) * light, disc);
              float ringD = abs(ang - uSunSize * 1.55) / uSunSize;
              float ringMask = step(abs(d.y - sdir.y) / uSunSize, 0.28) * (1.0 - step(ang, uSunSize));
              col += uSunColor * smoothstep(0.12, 0.0, ringD) * 0.6 * ringMask;
            } else {
              col = mix(col, uSunColor * 1.2, disc);
            }
            col += uSunColor * pow(max(sd, 0.0), 26.0 / max(uSunGlow, 0.05)) * uSunGlow * 0.3;
          }
          if (uClouds > 0.01) {
            vec2 q = d.xz / (abs(y) + 0.12);
            float c = fbm(vec3(q * 0.55 + vec2(uTime * 0.008, 0.0), uTime * 0.015));
            float cov = smoothstep(1.0 - uClouds * 0.7, 1.0 - uClouds * 0.7 + 0.32, c);
            float fade = smoothstep(-0.02, 0.1, y) * (1.0 - smoothstep(0.6, 0.95, y));
            col = mix(col, uCloudColor * (0.65 + 0.7 * c) + uFlash * 0.7, cov * fade * 0.85);
          }
          col += uFlash * vec3(0.35, 0.42, 0.6) * (0.4 + 0.6 * smoothstep(-0.1, 0.5, y));
          gl_FragColor = vec4(col, 1.0);
        }`}),this.mesh=new Zt(new ps(1900,48,24),this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1e3,t.add(this.mesh),this.mountains=new Ru(t)}apply(t){let e=this.u;e.uTop.value.copy(t.top),e.uMid.value.copy(t.mid),e.uHorizon.value.copy(t.horizon),e.uBottom.value.copy(t.bottom),e.uSunColor.value.copy(t.sun),e.uSunDir.value.copy(t.sunDir),e.uCloudColor.value.copy(t.cloud),e.uSunSize.value=t.sunSize,e.uSunGlow.value=t.sunGlow,e.uStripes.value=t.stripes,e.uPlanet.value=t.planet,e.uStars.value=t.stars,e.uAurora.value=t.aurora,e.uClouds.value=t.clouds,e.uNebula.value=t.nebula,this.mountains.apply(t)}follow(t){this.mesh.position.copy(t.position),this.mountains.follow(t)}},pm={jagged:s=>Math.pow(wn(s*.09,3),1.6)*210+wn(s*.5,9)*40+20,smooth:s=>wn(s*.04,5)*150+wn(s*.15,2)*30+15,mesa:s=>Math.round((wn(s*.05,7)*150+10)/45)*45+wn(s*.6,4)*6,peaks:s=>Math.pow(wn(s*.12,11),3)*330+wn(s*.7,1)*25+10,none:()=>-80},Ru=class{constructor(t){this.layers=[],this.style=null;for(let[e,i,n]of[[1700,1,0],[1250,.55,1]]){let o=[],a=[],c=[];for(let f=0;f<=240;f++){let m=f/240*Math.PI*2,v=Math.cos(m)*e,p=Math.sin(m)*e;if(o.push(v,0,p,v,0,p),a.push(0,1),f<240){let g=f*2;c.push(g,g+2,g+1,g+1,g+2,g+3)}}let l=new ie;l.setAttribute("position",new kt(o,3)),l.setAttribute("aV",new kt(a,1)),l.setAttribute("aH0",new kt(new Float32Array(a.length),1)),l.setAttribute("aH1",new kt(new Float32Array(a.length),1)),l.setIndex(c);let h={uMorph:{value:1},uTopCol:{value:new st},uBotCol:{value:new st},uRim:{value:new st},uScale:{value:i},uFlash:Ft.uFlash,uAlpha:{value:1}},u=new Ht({uniforms:h,depthWrite:!1,transparent:!0,side:Te,vertexShader:`
          attribute float aV; attribute float aH0; attribute float aH1; uniform float uMorph; uniform float uScale;
          varying float vV; varying float vTop; varying float vY;
          void main() {
            float h = mix(aH0, aH1, uMorph) * uScale;
            vec3 p = position; p.y = aV > 0.5 ? h - 60.0 : -700.0;
            vV = aV; vY = p.y; vTop = h - 60.0;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
          }`,fragmentShader:`
          uniform vec3 uTopCol; uniform vec3 uBotCol; uniform vec3 uRim; uniform float uFlash; uniform float uAlpha;
          varying float vV; varying float vTop; varying float vY;
          void main() {
            float k = smoothstep(0.0, 1.0, vV);
            vec3 c = mix(uBotCol, uTopCol, pow(k, 3.0));
            float rim = exp(-(1.0 - vV) * 90.0);
            c += uRim * rim * 1.6 + uFlash * 0.2;
            gl_FragColor = vec4(c, uAlpha);
          }`}),d=new Zt(l,u);d.frustumCulled=!1,d.renderOrder=-900+n,t.add(d),this.layers.push({mesh:d,g:l,u:h,R:e})}this.morphT=1}setStyle(t,e){if(t===this.style)return;this.style=t;let i=pm[t]||pm.jagged;for(let n of this.layers){let r=n.g.attributes.aH0,o=n.g.attributes.aH1,a=n.u.uMorph.value;for(let l=0;l<r.count;l++)r.array[l]=r.array[l]+(o.array[l]-r.array[l])*a;let c=n.R*.01;for(let l=0;l<o.count;l+=2){let h=l/2,u=i(h+c*7);o.array[l]=u,o.array[l+1]=u}r.needsUpdate=!0,o.needsUpdate=!0,n.u.uMorph.value=e?1:0}}apply(t){this.style||this.setStyle(t.mStyle,!0);let[e,i]=[this.layers[1],this.layers[0]];i.u.uTopCol.value.copy(t.m1),i.u.uBotCol.value.copy(t.horizon).lerp(t.m0,.5),e.u.uTopCol.value.copy(t.m0),e.u.uBotCol.value.copy(t.m0).lerp(t.fog,.3),i.u.uRim.value.copy(t.grid).multiplyScalar(.55),e.u.uRim.value.copy(t.edge).multiplyScalar(.35);for(let n of this.layers)n.u.uAlpha.value=t.mAlpha}update(t){for(let e of this.layers)e.u.uMorph.value<1&&(e.u.uMorph.value=Math.min(1,e.u.uMorph.value+t*.4))}follow(t){for(let e of this.layers)e.mesh.position.set(t.position.x,t.position.y,t.position.z)}};var $t={x:45,yLo:-22,yHi:32,z:45},Eo=class{constructor(t,e,i,n,r){this.n=t,this.fall=i,this.len=n,this.w=0,this.color=new st(e),this.p=new Float32Array(t*3);for(let c=0;c<t;c++)this.respawn(c,!0);let o=new Float32Array(t*6),a=new Float32Array(t*2);for(let c=0;c<t;c++)a[c*2]=1,a[c*2+1]=0;this.geo=new ie,this.geo.setAttribute("position",new ge(o,3)),this.geo.setAttribute("aA",new ge(a,1)),this.mat=new Ht({uniforms:{uColor:{value:this.color},uOpacity:{value:0}},vertexShader:"attribute float aA; varying float vA; void main(){ vA = aA; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 uColor; uniform float uOpacity; varying float vA; void main(){ gl_FragColor = vec4(uColor * vA * uOpacity, 1.0); }",blending:Se,transparent:!0,depthWrite:!1}),this.obj=new zn(this.geo,this.mat),this.obj.frustumCulled=!1,this.width=r}respawn(t,e){let i=this.p;i[t*3]=(Math.random()*2-1)*$t.x,i[t*3+1]=e?$t.yLo+Math.random()*($t.yHi-$t.yLo):$t.yHi-Math.random()*4,i[t*3+2]=(Math.random()*2-1)*$t.z}update(t,e,i){if(this.obj.visible=this.w>.01,!this.obj.visible)return;let n=Math.floor(this.n*Math.min(1,this.w));this.geo.setDrawRange(0,n*2),this.mat.uniforms.uOpacity.value=.14+this.w*.22;let r=i-e.x,o=-this.fall-e.y,a=-e.z,c=Math.hypot(r,o,a)||1,l=Math.min(4.5,Math.max(this.len,c*.035)),h=r/c*l,u=o/c*l,d=a/c*l,f=this.p,m=this.geo.attributes.position.array;for(let v=0;v<n;v++){let p=f[v*3]+r*t,g=f[v*3+1]+o*t,x=f[v*3+2]+a*t;g<$t.yLo?g+=$t.yHi-$t.yLo:g>$t.yHi&&(g-=$t.yHi-$t.yLo),p<-$t.x?p+=2*$t.x:p>$t.x&&(p-=2*$t.x),x<-$t.z?x+=2*$t.z:x>$t.z&&(x-=2*$t.z),f[v*3]=p,f[v*3+1]=g,f[v*3+2]=x,m[v*6]=p,m[v*6+1]=g,m[v*6+2]=x,m[v*6+3]=p-h,m[v*6+4]=g-u,m[v*6+5]=x-d}this.geo.attributes.position.needsUpdate=!0}},Zn=class{constructor(t,e,i,n,r){this.n=t,this.kind=n,this.w=0,this.p=new Float32Array(t*3),this.ph=new Float32Array(t);for(let o=0;o<t;o++)this.p[o*3]=(Math.random()*2-1)*$t.x,this.p[o*3+1]=$t.yLo+Math.random()*($t.yHi-$t.yLo),this.p[o*3+2]=(Math.random()*2-1)*$t.z,this.ph[o]=Math.random()*100;this.geo=new ie,this.geo.setAttribute("position",new ge(new Float32Array(t*3),3)),this.geo.setAttribute("aPh",new ge(this.ph,1)),this.mat=new Ht({uniforms:{uColor:{value:new st(e)},uSize:{value:i},uOpacity:{value:0},uTime:Ft.uTime,uScale:{value:600}},vertexShader:`attribute float aPh; uniform float uSize; uniform float uTime; uniform float uScale; varying float vF;
        void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv;
          vF = 0.6 + 0.4 * sin(uTime * 3.0 + aPh * 7.0);
          gl_PointSize = clamp(uSize * uScale / max(-mv.z, 0.8), 1.0, 9.0); }`,fragmentShader:`uniform vec3 uColor; uniform float uOpacity; varying float vF;
        void main(){ vec2 c = gl_PointCoord - 0.5; float d = length(c); if (d > 0.5) discard; float a = smoothstep(0.5, 0.1, d);
          gl_FragColor = vec4(uColor * vF, a * uOpacity); }`,transparent:!0,depthWrite:!1,blending:r?Se:Yn}),this.obj=new ds(this.geo,this.mat),this.obj.frustumCulled=!1}update(t,e,i,n){if(this.obj.visible=this.w>.01,!this.obj.visible)return;let r=Math.floor(this.n*Math.min(1,this.w));this.geo.setDrawRange(0,r),this.mat.uniforms.uOpacity.value=Math.min(.75,.15+this.w*.5);let o=this.p,a=this.geo.attributes.position.array,c=this.kind,l=-3,h=i,u=1.2;c==="ash"?(l=-1.4,u=.8):c==="embers"?(l=2.2,u=1.6):c==="spores"?(l=.35,u=1):c==="sand"?(l=-.6,h=i+26,u=2):c==="blizzard"&&(l=-7,h=i+14,u=3);for(let d=0;d<r;d++){let f=this.ph[d],m=o[d*3]+(h+Math.sin(n*1.3+f)*u-e.x)*t,v=o[d*3+1]+(l+Math.cos(n*.9+f)*u*.3-e.y)*t,p=o[d*3+2]+(Math.cos(n*1.1+f*1.7)*u-e.z)*t;v<$t.yLo?v+=$t.yHi-$t.yLo:v>$t.yHi&&(v-=$t.yHi-$t.yLo),m<-$t.x?m+=2*$t.x:m>$t.x&&(m-=2*$t.x),p<-$t.z?p+=2*$t.z:p>$t.z&&(p-=2*$t.z),o[d*3]=m,o[d*3+1]=v,o[d*3+2]=p,a[d*3]=m,a[d*3+1]=v,a[d*3+2]=p}this.geo.attributes.position.needsUpdate=!0}},Pu=class{constructor(t){this.list=[],this.w=0,this.timer=1;let e=new Ht({uniforms:{uO:{value:1}},vertexShader:"attribute float aT; varying float vT; void main(){ vT = aT; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform float uO; varying float vT; void main(){ gl_FragColor = vec4(vec3(1.0, 0.85, 0.7) * pow(vT, 2.0) * 3.0 * uO, 1.0); }",blending:Se,transparent:!0,depthWrite:!1});for(let i=0;i<6;i++){let n=new ie;n.setAttribute("position",new ge(new Float32Array(6),3)),n.setAttribute("aT",new ge(new Float32Array([1,0]),1));let r=new zn(n,e.clone());r.frustumCulled=!1,r.visible=!1,t.add(r),this.list.push({m:r,life:0,p:new L,v:new L})}}update(t){if(this.timer-=t,this.w>.05&&this.timer<=0){this.timer=(.4+Math.random()*1.6)/this.w;let e=this.list.find(i=>i.life<=0);if(e){let i=Math.random()*Math.PI*2,n=.25+Math.random()*.5;e.p.set(Math.cos(i)*900,300+n*500,Math.sin(i)*900),e.v.set(-Math.cos(i+.6)*700,-260-Math.random()*200,-Math.sin(i+.6)*700),e.life=.9+Math.random()*.8,e.max=e.life}}for(let e of this.list){if(e.life<=0){e.m.visible=!1;continue}e.life-=t,e.p.addScaledVector(e.v,t);let i=e.m.geometry.attributes.position.array;i[0]=e.p.x,i[1]=e.p.y,i[2]=e.p.z,i[3]=e.p.x-e.v.x*.18,i[4]=e.p.y-e.v.y*.18,i[5]=e.p.z-e.v.z*.18,e.m.geometry.attributes.position.needsUpdate=!0,e.m.material.uniforms.uO.value=Math.sin(e.life/e.max*Math.PI),e.m.visible=!0}}},mm={clear:{},drizzle:{rain:.35},rain:{rain:.8},storm:{rain:1,storm:1},snow:{snow:.75},blizzard:{blizzard:1,snow:.4},sand:{sand:1},embers:{embers:1,ash:.25},spores:{spores:1},ash:{ash:.9},data:{data:.8},meteors:{meteors:1}},ul=class{constructor(t,e={}){this.hooks=e,this.group=new Ve,t.add(this.group),this.sys={rain:new Eo(2200,"#a9c8ff",38,.9),data:new Eo(900,"#39ff88",13,1.6),snow:new Zn(2200,"#9fb4d0",.1,"snow",!1),blizzard:new Zn(2600,"#a8b8d0",.085,"blizzard",!1),ash:new Zn(1600,"#4a4a4a",.08,"ash",!1),embers:new Zn(1300,"#ff7a2a",.07,"embers",!0),spores:new Zn(1100,"#c8ff5a",.07,"spores",!0),sand:new Zn(2600,"#9a6a3a",.06,"sand",!1)};for(let i in this.sys)this.group.add(this.sys[i].obj);this.skyGroup=new Ve,t.add(this.skyGroup),this.meteors=new Pu(this.skyGroup),this.rainBase=this.sys.rain.color.clone(),this.target={},this.storm=0,this.flash=0,this.flashSeq=[],this.lightTimer=3,this.bolt=this.makeBolt(),this.skyGroup.add(this.bolt),this.reducedFlash=!1}makeBolt(){let t=new ie;t.setAttribute("position",new ge(new Float32Array(120),3));let e=new js(t,new Ks({color:new st(3,3.2,4),transparent:!0,blending:Se,depthWrite:!1}));return e.frustumCulled=!1,e.visible=!1,e}strike(){let t=Math.random()*Math.PI*2,e=700+Math.random()*300,i=this.bolt.geometry.attributes.position.array,n=Math.cos(t)*e,r=520,o=Math.sin(t)*e;for(let c=0;c<40;c++)i[c*3]=n,i[c*3+1]=r,i[c*3+2]=o,n+=(Math.random()-.5)*50,o+=(Math.random()-.5)*50,r-=14+Math.random()*6;this.bolt.geometry.attributes.position.needsUpdate=!0;let a=this.reducedFlash?.3:1;this.flashSeq=[[0,.9*a],[.06,.25*a],[.12,.75*a],[.2,.1*a],[.45,0]],this.flashT=0,this.bolt.visible=!0,this.hooks.thunder&&this.hooks.thunder(.25+Math.random()*1.1,.6+Math.random()*.4)}setTargets(t){this.target=t}update(t,e,i){for(let o in this.sys){let a=this.sys[o],c=this.target[o]||0;a.w+=(c-a.w)*Math.min(1,t*.8)}this.meteors.w+=((this.target.meteors||0)-this.meteors.w)*Math.min(1,t),this.storm+=((this.target.storm||0)-this.storm)*Math.min(1,t);let n=2+this.storm*6;for(let o in this.sys){let a=this.sys[o];a instanceof Eo?a.update(t,e,n):a.update(t,e,n,i)}this.meteors.update(t),this.storm>.4&&(this.lightTimer-=t,this.lightTimer<=0&&(this.lightTimer=2.5+Math.random()*5.5,this.strike()));let r=0;if(this.flashSeq.length){this.flashT+=t;let o=this.flashSeq;for(let a=0;a<o.length-1;a++)this.flashT>=o[a][0]&&this.flashT<o[a+1][0]&&(r=o[a][1]);this.flashT>o[o.length-1][0]&&(this.flashSeq=[],this.bolt.visible=!1)}this.flash=r}follow(t){this.group.position.copy(t.position),this.skyGroup.position.copy(t.position)}setDataColor(t){this.sys.data.color.copy(t)}setRainColor(t){this.sys.rain.color.copy(this.rainBase).lerp(t,.7)}};var Iu=new L,Lu=new st,oS=new st,gm=new jt,vm=new Ke,Du=new L,xm=new Li,dl=class{constructor(t,e=2400){this.scene=t,this.max=e,this.n=0,this.scale=1,this.pos=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.col=new Float32Array(e*3),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.size=new Float32Array(e),this.grav=new Float32Array(e),this.drag=new Float32Array(e);let i=this.geo=new ie;this.aPos=new ge(new Float32Array(e*3),3).setUsage(Tn),this.aCol=new ge(new Float32Array(e*3),3).setUsage(Tn),this.aSize=new ge(new Float32Array(e),1).setUsage(Tn),i.setAttribute("position",this.aPos),i.setAttribute("aCol",this.aCol),i.setAttribute("aSize",this.aSize),this.mat=new Ht({uniforms:{uScale:{value:600},uFogColor:Ft.uFogColor,uFogDensity:Ft.uFogDensity},vertexShader:`attribute vec3 aCol; attribute float aSize; uniform float uScale; varying vec3 vCol; varying float vFog;
        uniform float uFogDensity;
        void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv; vCol = aCol;
          float d = length(mv.xyz); vFog = exp(-uFogDensity * uFogDensity * d * d);
          gl_PointSize = clamp(aSize * uScale / max(-mv.z, 0.3), 1.0, 64.0); }`,fragmentShader:`varying vec3 vCol; varying float vFog;
        void main(){ vec2 c = gl_PointCoord - 0.5; float d = length(c); if (d > 0.5) discard;
          float a = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(vCol * a * a * 2.0 * vFog, 1.0); }`,blending:Se,transparent:!0,depthWrite:!1}),this.points=new ds(i,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=10,t.add(this.points),this.dMax=160;let n=new Ge(1,1,1);this.dMat=new Qi({color:16777215}),this.debris=new hs(n,this.dMat,this.dMax),this.debris.instanceMatrix.setUsage(Tn),this.debris.frustumCulled=!1,this.debris.count=0,this.debris.setColorAt(0,Lu.set(0)),t.add(this.debris),this.dl=[];for(let o=0;o<this.dMax;o++)this.dl.push({p:new L,v:new L,r:new L,w:new L,s:1,life:0,max:1,c:new st});this.dN=0,this.rings=[];let r=new Xr(.82,1,64,1);for(let o=0;o<10;o++){let a=new Ht({uniforms:{uColor:{value:new st},uA:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 uColor; uniform float uA; void main(){ gl_FragColor = vec4(uColor * uA, 1.0); }",blending:Se,transparent:!0,depthWrite:!1,side:Te}),c=new Zt(r,a);c.visible=!1,c.frustumCulled=!1,c.renderOrder=11,t.add(c),this.rings.push({m:c,life:0,max:1,r:1})}}spawn(t,e,i,n,r,o,a,c,l,h=18,u=1.2){if(this.n>=this.max)return;let d=this.n++,f=d*3;this.pos[f]=t,this.pos[f+1]=e,this.pos[f+2]=i,this.vel[f]=n,this.vel[f+1]=r,this.vel[f+2]=o,this.col[f]=a.r,this.col[f+1]=a.g,this.col[f+2]=a.b,this.life[d]=c,this.maxLife[d]=c,this.size[d]=l,this.grav[d]=h,this.drag[d]=u}burst(t,e,i={}){e=Math.round(e*this.scale);let n=Lu.copy(i.color||new st(1,1,1)),r=i.speed??8,o=i.life??.7,a=i.size??.18,c=i.up??0,l=i.dir,h=i.spread??1;for(let u=0;u<e;u++){let d=Math.random()*2-1,f=Math.random()*2-1,m=Math.random()*2-1,v=Math.hypot(d,f,m)||1;d/=v,f/=v,m/=v;let p=r*(.3+Math.random()*.7),g=d*p*h,x=f*p*h+c,S=m*p*h;l&&(g+=l.x,x+=l.y,S+=l.z);let _=.6+Math.random()*.8;this.spawn(t.x,t.y,t.z,g,x,S,oS.setRGB(n.r*_,n.g*_,n.b*_),o*(.5+Math.random()*.8),a*(.6+Math.random()*.8),i.grav??18,i.drag??1.2)}}ring(t,e,i,n=6,r=.5,o=1){let a=this.rings.find(c=>c.life<=0)||this.rings[0];a.m.position.copy(t),Iu.copy(e).normalize(),a.m.quaternion.setFromUnitVectors(new L(0,0,1),Iu),a.m.material.uniforms.uColor.value.copy(i).multiplyScalar(2.2*o),a.life=r,a.max=r,a.r=n,a.m.visible=!0}chunks(t,e,i,n=10,r=null,o=.35){i=Math.round(i*Math.max(.4,this.scale));for(let a=0;a<i;a++){let c=this.dl[this.dN%this.dMax];this.dN++,c.p.copy(t).add(Iu.set((Math.random()-.5)*1.2,(Math.random()-.5)*1.2,(Math.random()-.5)*1.2)),c.v.set((Math.random()-.5)*2,Math.random()*1.2,(Math.random()-.5)*2).normalize().multiplyScalar(n*(.4+Math.random()*.8)),r&&c.v.addScaledVector(r,.6),c.r.set(Math.random()*6,Math.random()*6,Math.random()*6),c.w.set((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14),c.s=o*(.5+Math.random()),c.life=c.max=1.2+Math.random()*1.2,c.c.copy(e).multiplyScalar(1.2+Math.random()*1.5)}}explode(t,e,i,n){let r=e.clone().multiplyScalar(1.3).lerp(new st(2,1.1,.25),.3);this.burst(t,90,{color:e,speed:18,life:.9,size:.3,dir:i?Du.copy(i).multiplyScalar(.25):null}),this.burst(t,40,{color:r,speed:9,life:.35,size:.4}),this.chunks(t,e,22,12,i),this.ring(t,n||new L(0,1,0),e,9,.55,1.4),this.ring(t,n||new L(0,1,0),r,4,.3,.8)}smash(t,e,i){this.burst(t,55,{color:e,speed:14,life:.7,size:.25,dir:i?Du.copy(i).multiplyScalar(.4):null}),this.chunks(t,e,14,9,i,.45)}pickup(t,e,i){this.burst(t,18,{color:e,speed:5,life:.45,size:.14,grav:0,drag:3}),this.ring(t,i,e,2.2,.3,.8)}update(t){let e=this.n,i=this.pos,n=this.vel;for(let l=0;l<e;l++){if(this.life[l]-=t,this.life[l]<=0){e--;let u=e;l!==u&&(i[l*3]=i[u*3],i[l*3+1]=i[u*3+1],i[l*3+2]=i[u*3+2],n[l*3]=n[u*3],n[l*3+1]=n[u*3+1],n[l*3+2]=n[u*3+2],this.col[l*3]=this.col[u*3],this.col[l*3+1]=this.col[u*3+1],this.col[l*3+2]=this.col[u*3+2],this.life[l]=this.life[u],this.maxLife[l]=this.maxLife[u],this.size[l]=this.size[u],this.grav[l]=this.grav[u],this.drag[l]=this.drag[u]),l--;continue}let h=Math.max(0,1-this.drag[l]*t);n[l*3]*=h,n[l*3+1]=n[l*3+1]*h-this.grav[l]*t,n[l*3+2]*=h,i[l*3]+=n[l*3]*t,i[l*3+1]+=n[l*3+1]*t,i[l*3+2]+=n[l*3+2]*t}this.n=e;let r=this.aPos.array,o=this.aCol.array,a=this.aSize.array;for(let l=0;l<e;l++){let h=this.life[l]/this.maxLife[l];r[l*3]=i[l*3],r[l*3+1]=i[l*3+1],r[l*3+2]=i[l*3+2];let u=h*h;o[l*3]=this.col[l*3]*u,o[l*3+1]=this.col[l*3+1]*u,o[l*3+2]=this.col[l*3+2]*u,a[l]=this.size[l]*(.4+.6*h)}this.geo.setDrawRange(0,e),this.aPos.needsUpdate=!0,this.aCol.needsUpdate=!0,this.aSize.needsUpdate=!0,this.points.visible=e>0;let c=0;for(let l of this.dl){if(l.life<=0)continue;l.life-=t,l.v.y-=22*t,l.p.addScaledVector(l.v,t),l.r.addScaledVector(l.w,t);let h=Math.max(0,l.life/l.max);xm.set(l.r.x,l.r.y,l.r.z),vm.setFromEuler(xm);let u=l.s*Math.min(1,h*2.5);gm.compose(l.p,vm,Du.set(u,u,u)),this.debris.setMatrixAt(c,gm),this.debris.setColorAt(c,Lu.copy(l.c).multiplyScalar(.4+h)),c++}this.debris.count=c,this.debris.instanceMatrix.needsUpdate=!0,this.debris.instanceColor&&(this.debris.instanceColor.needsUpdate=!0);for(let l of this.rings){if(l.life<=0){l.m.visible=!1;continue}l.life-=t;let h=1-Math.max(0,l.life)/l.max,u=1-Math.pow(1-h,3);l.m.scale.setScalar(.3+u*l.r),l.m.material.uniforms.uA.value=(1-h)*(1-h)}}clear(){this.n=0;for(let t of this.dl)t.life=0;for(let t of this.rings)t.life=0;this.update(0)}};var Sm=["floor","grid","edge","side","hazard","hazardEdge","accent","top","mid","horizon","bottom","fog","sun","cloud","m0","m1"];function wo(){let s={sunDir:new L,weather:{},zone:0,zoneB:0,t:0};for(let t of Sm)s[t]=new st;return s}function _m(s,t){return t<.5?s.weatherA:s.weatherB}var fl=class{constructor(){this.scene=new kr,this.meshes=new ll,this.sky=new hl(this.scene),this.weather=new ul(this.scene,{thunder:(t,e)=>this.onThunder&&this.onThunder(t,e)}),this.fx=new dl(this.scene),this.root=new Ve,this.scene.add(this.root),this.built=new Map,this.track=null,this.sharedGeos=new Set(Object.values(this.meshes.puGeos)),this.envs=[wo(),wo(),wo(),wo(),wo()],this.onThunder=null,this.flash=0}setTrack(t){for(let e of this.built.values())this.disposeSection(e);this.built.clear(),this.track=t,this.fx.clear()}disposeSection(t){this.root.remove(t.group),t.group.traverse(e=>{e.geometry&&!this.sharedGeos.has(e.geometry)&&e.geometry.dispose();let i=e.material;i&&i.userData&&i.userData.own&&i.dispose()}),t.disposed=!0}stream(t,e=2){let i=this.track;if(!i||!t.length)return;let n=1/0,r=-1/0;for(let h of t)n=Math.min(n,h),r=Math.max(r,h);let o=n-70,a=r+420;i.ensure(a);for(let[h,u]of this.built)(u.sec.s1<o-30||u.sec.s0>a+200)&&(this.disposeSection(u),this.built.delete(h));let c=[];for(let h of i.sections){if(h.s1<o||h.s0>a||this.built.has(h.i))continue;let u=1/0;for(let d of t)u=Math.min(u,h.s0>d?h.s0-d:h.s1<d?(d-h.s1)*2:0);c.push([u,h])}c.sort((h,u)=>h[0]-u[0]);let l=0;for(let[h,u]of c){if(h>170&&l>=e)break;let d=this.meshes.build(i,u);this.root.add(d.group),this.built.set(u.i,d),l++}}buildAll(t){this.stream(t,1e9)}update(t,e,i){let n=this.track;if(n){let r=1/0,o=-1/0;for(let a of i)r=Math.min(r,a),o=Math.max(o,a);for(let a of this.built.values())if(!(a.sec.s1<r-40||a.sec.s0>o+420)){for(let c of a.dyn)this.meshes.updateDynamic(n,c,e,a.group.position);for(let c of a.pickups){if(c.p.taken){c.g.visible=!1;continue}c.icon.rotation.y+=t*2.4,c.icon.rotation.x=Math.sin(e*2+c.p.s)*.4,c.ring.rotation.z+=t*1.2,c.ring.rotation.y=Math.sin(e*1.3+c.p.s)*.5}}}this.fx.update(t),this.sky.mountains.update(t)}pickupTaken(t){if(!this.track)return;let e=this.track.sectionAt(t.s),i=e&&this.built.get(e.i);if(i){t.type==="shard"&&i.shards&&t._inst!=null&&(i.shards.mesh.setMatrixAt(t._inst,new jt().makeScale(0,0,0)),i.shards.mesh.instanceMatrix.needsUpdate=!0);for(let n of i.pickups)n.p===t&&(n.g.visible=!1)}}hazardDestroyed(t){if(!this.track)return;let e=this.track.sectionAt(t.s),i=e&&this.built.get(e.i);if(i)if(t.type==="block"||t.type==="pillar"||t.type==="hurdle")this.meshes.rebuildHazards(this.track,i);else for(let n of i.dyn)n.hz===t&&n.static&&(n.static.visible=!1)}envAt(t,e){let i=this.track?this.track.seed:0,n=Su(t,70,25),r=Ee(n.a,i),o=Ee(n.b,i),a=n.t;for(let m of Sm)e[m].copy(r.c[m]).lerp(o.c[m],a);let c=r.fogDensity*(r.mods.fogMul||1),l=o.fogDensity*(o.mods.fogMul||1);e.fogDensity=_i(c,l,a);let h=_i(r.sun.elev,o.sun.elev,a),u=_i(r.sun.azim,o.sun.azim,a);e.sunDir.set(Math.sin(u)*Math.cos(h),Math.sin(h),-Math.cos(u)*Math.cos(h)).normalize(),e.sunSize=_i(r.sun.size,o.sun.size,a),e.sunGlow=_i(r.sun.glow,o.sun.glow,a),e.stripes=_i(r.sun.stripes||0,o.sun.stripes||0,a),e.planet=_i(r.sun.planet?1:0,o.sun.planet?1:0,a),e.stars=_i(r.stars,o.stars,a),e.aurora=_i(r.aurora,o.aurora,a),e.clouds=_i(r.clouds,o.clouds,a),e.nebula=_i(r.nebula,o.nebula,a),e.bloom=_i(r.bloom||1,o.bloom||1,a),e.mStyle=a<.5?r.mStyle:o.mStyle,e.mAlpha=1,e.zone=a<.5?n.a:n.b,e.zoneA=n.a,e.zoneB=n.b,e.t=a;let d=e.weather;for(let m in d)d[m]=0;let f=mm[a<.5?_m(r,cm(t)):_m(o,0)]||{};for(let m in f)d[m]=(d[m]||0)+f[m];return e}applyShared(t,e,i,n){this.sky.mountains.setStyle(t.mStyle,!1),this.weather.setTargets(t.weather),this.weather.setDataColor(t.grid),this.weather.setRainColor(t.edge),this.weather.update(i,e,n)}applyView(t,e){Ft.uFogColor.value.copy(t.fog),Ft.uFogDensity.value=t.fogDensity,this.sky.apply(t),this.sky.follow(e),this.weather.follow(e),Ft.uFlash.value=Math.max(this.weather.flash,this.flash)}};var cS=Math.sin(an),pl=class{constructor(t){this.track=t,this.f=Fi(),this.events=[],this.near=new Map,this.wp={x:0,y:0,z:0},this.wv={x:0,y:0,z:0},this.shield=0,this.overdrive=0,this.reset(0,0,10)}reset(t,e=0,i){this.s=t,this.x=e,this.h=0,this.vs=i??this.track.vExp(t),this.vx=0,this.vh=0,this.grounded=!0,this.state="roll",this.airTime=0,this.boostT=0,this.jumpCd=0,this.coyote=0,this.lastPad=0,this.ghostT=0,this.fallT=0,this.groundH=0,this.stuck=!1,this.near.clear(),this.events.length=0}emit(t,e){this.events.push(Object.assign({type:t},e))}gravity(){return 24*(Ee(Oe(this.s),this.track.seed).mods.gravityMul||1)}step(t,e,i,n){if(this.state==="fall")return this.stepFall(t);if(this.state!=="roll")return;let r=this.track,o=r.frame(this.s,this.f),a=this.gravity(),c=o.pitch,l=Math.cos(c),h=r.vExp(this.s)*(n.speedMul||1),u=(h-this.vs)*(this.vs>h?.7:.32)+a*(Math.sin(c)-cS)*.75;this.boostT>0&&(u+=22,this.boostT-=t),this.overdrive>0&&(u+=(h*1.25-this.vs)*.8),this.grounded||(u*=.6),this.vs=Math.max(this.stuck?0:6,Math.min(this.vs+u*t,h*1.7+25));let d=(8.5+this.vs*.09)*(n.sens||1),f=this.grounded?10:3.2;this.vx+=(e.steer*d-this.vx)*(1-Math.exp(-f*t));let m=o.yawRate*this.vs*this.vs*.4,v=-a*l*Math.sin(o.bank);this.vx+=(m+v)*t*(this.grounded?1:.5);let p=this.x;this.x+=this.vx*t;let g=this.s;this.s+=this.vs*t/Math.max(.6,1+o.yawRate*this.x);let x=r.bumperAt(this.s);x&&(this.x<x.xl+.5?(this.x=x.xl+.5,this.vx<-1.5&&this.emit("bump",{v:-this.vx}),this.vx=Math.abs(this.vx)*.45):this.x>x.xr-.5&&(this.x=x.xr-.5,this.vx>1.5&&this.emit("bump",{v:this.vx}),this.vx=-Math.abs(this.vx)*.45)),this.jumpCd-=t,this.coyote-=t;let S=r.groundAt(this.s,this.x);if(this.grounded)if(!S)this.grounded=!1,this.coyote=.12;else{let _=a*l-this.vs*this.vs*o.pitchRate;S.h<this.h-.15||_<0?(this.grounded=!1,this.coyote=.1):S.h>this.h+.4?(this.s=g,this.vs=Math.max(4,this.vs*.3),this.emit("bump",{v:10})):(this.h=S.h,this.vh=this.vs*S.slope,this.onTile(S,a))}if(n.canJump&&e.jump&&this.jumpCd<=0&&(this.grounded||this.coyote>0)&&(this.vh=Math.max(this.vh,0)+9.5*Math.sqrt(a/24),this.grounded=!1,this.coyote=0,this.jumpCd=.35,this.airTime=0,this.emit("jump")),!this.grounded){if(this.vh+=(-a*l+this.vs*this.vs*o.pitchRate)*t,this.h+=this.vh*t,this.airTime+=t,S=r.groundAt(this.s,this.x),S&&this.h<=S.h)if(this.h>=S.h-.35&&this.vh<=.5){let _=-this.vh;this.h=S.h,_>11?(this.vh=_*.16,this.emit("land",{impact:_,air:this.airTime,bounce:!0})):(this.vh=0,this.grounded=!0,(_>2||this.airTime>.25)&&this.emit("land",{impact:_,air:this.airTime}),this.airTime=0,this.onTile(S,a))}else this.h>S.h-1.3&&(g<S.tile.s0?(this.s=S.tile.s0-.02,this.vs=this.stuck?0:Math.min(this.vs*.2,4)):(this.x=p,this.vx=-this.vx*.3),this.stuck||this.emit("bump",{v:12,face:!0}),this.stuck=!0);if((!S||this.h<S.h-1.3)&&this.h<-1.4)return this.startFall()}if(this.groundH=S?S.h:null,this.ghostT>0)this.ghostT-=t;else{let _=null,w=this.h+.5;if(r.forHazards(this.s-3,this.s+3,E=>{if(E.dead||_)return;let y=An(E,this.s,this.x,w,i);if(y<.5*.82)_=E;else if(y<.5+1.1){let M=this.near.get(E);(M===void 0||y<M)&&this.near.set(E,y)}}),_)if(this.near.delete(_),this.overdrive>0)_.dead=!0,this.emit("smash",{hz:_});else if(this.shield>0)this.shield--,_.dead=!0,this.vs*=.85,this.ghostT=.6,this.emit("shield",{hz:_});else{this.state="dead",this.emit("crash",{hz:_});return}}for(let[_,w]of this.near)this.s>_.sMax+1.2&&(this.near.delete(_),!_.dead&&w<.5+.75&&this.emit("near",{d:w,side:Math.sign((_.x??0)-this.x)||1,hz:_}));if(n.collect){let _=n.magnet?7:1.35;r.forPickups(this.s-1.5,this.s+_+.5,w=>{if(w.taken)return;let E=w.s-this.s,y=w.x-this.x,M=w.y-(this.h+.5),P=w.type==="shard"?_:1.6;E*E+y*y+M*M<P*P&&(w.taken=!0,this.emit("pick",{pk:w}))})}}onTile(t,e){let i=t.tile;i.kind==="boost"&&this.lastPad!==i.id?(this.lastPad=i.id,this.boostT=.6,this.emit("boost")):i.kind==="jump"&&this.lastPad!==i.id&&(this.lastPad=i.id,this.vh=14*Math.sqrt(e/24),this.grounded=!1,this.airTime=0,this.emit("pad"))}startFall(){let t=this.track.frame(this.s,this.f),e=this.h+.5;this.wp.x=t.px+t.rx*this.x+t.ux*e,this.wp.y=t.py+t.ry*this.x+t.uy*e,this.wp.z=t.pz+t.rz*this.x+t.uz*e,this.wv.x=t.tx*this.vs+t.rx*this.vx+t.ux*this.vh,this.wv.y=t.ty*this.vs+t.ry*this.vx+t.uy*this.vh,this.wv.z=t.tz*this.vs+t.rz*this.vx+t.uz*this.vh,this.state="fall",this.fallT=0,this.emit("fall")}stepFall(t){this.fallT+=t,this.wv.y-=34*t;let e=Math.exp(-.25*t);this.wv.x*=e,this.wv.z*=e,this.wp.x+=this.wv.x*t,this.wp.y+=this.wv.y*t,this.wp.z+=this.wv.z*t}worldPos(t){return this.state==="fall"?(t.x=this.wp.x,t.y=this.wp.y,t.z=this.wp.z,t):this.track.point(this.s,this.x,this.h+.5,t)}};var ml={rookie:{id:"rookie",name:"ROOKIE",horizon:.75,interval:.16,noise:.22,mistake:.03,margin:.22},pro:{id:"pro",name:"PRO",horizon:1.05,interval:.09,noise:.1,mistake:.009,margin:.3},elite:{id:"elite",name:"ELITE",horizon:1.45,interval:.05,noise:.03,mistake:.0015,margin:.36},cine:{id:"cine",name:"CINE",horizon:1.5,interval:.05,noise:0,mistake:0,margin:.4}},Ue=29,Ao=-7,pr=.5,Cn=1e9,lS={mover:1,sweeper:1,laser:1,crusher:1},Co=class{constructor(t,e,i,{racing:n=!1}={}){this.body=t,this.skill=e,this.rng=i,this.racing=n,this.timer=0,this.targetX=t.x,this.mistakeT=0,this.mistakeDir=0,this.wantJump=!1,this.plan=[],this.rowDs=2}update(t,e,i){let n=this.body,r=this.skill,o={steer:0,jump:!1};if(n.state!=="roll")return o;if(this.timer-=t,this.timer<=0&&(this.timer=r.interval*(.8+this.rng.next()*.4),this.replan(e,i)),this.mistakeT>0)return this.mistakeT-=t,o.steer=this.mistakeDir,o;r.mistake&&this.rng.next()<r.mistake*t&&(this.mistakeT=.18+this.rng.next()*.2,this.mistakeDir=this.rng.sign());let a=n.f,c=8.5+n.vs*.09,l=a.yawRate*n.vs*n.vs*.4-n.gravity()*Math.cos(a.pitch)*Math.sin(a.bank),u=(le((this.targetX-n.x)*7,-c,c)-l/10)/c;return u+=(this.rng.next()-.5)*r.noise,o.steer=le(u,-1,1),this.wantJump&&(o.jump=!0,this.wantJump=!1),o}replan(t,e){let i=this.body,n=i.track,r=Math.max(8,i.vs),o=le(r*.06,1.5,4),a=Math.min(42,Math.ceil((r*this.skill.horizon+6)/o));this.rowDs=o;let c=8.5+r*.09,l=Math.max(1,Math.round(c*.72*(o/r)/pr)),h=.5+this.skill.margin,u=[];n.forHazards(i.s,i.s+a*o+3,x=>{x.dead||u.push(x)});let d=this._cost||(this._cost=new Float64Array(Ue*44)),f=this._best||(this._best=new Float64Array(Ue*44)),m=n.sectionAt(i.s);for(let x=0;x<a;x++){let S=i.s+(x+1)*o,_=t+(x+1)*o/r,w=n.frame(S,this._f||(this._f={})),E=!1,y=x*Ue;for(let M=0;M<Ue;M++){let P=Ao+M*pr,A=n.groundAt(S,P),I;if(!A)I=Cn;else{E=!0;let F=A.kind;!n.groundAt(S,P-.42)||!n.groundAt(S,P+.42)?I=Cn:(I=Math.abs(P)*.03,this.racing&&(I+=w.yawRate*P*6),F==="boost"&&(I-=3),F==="jump"&&(I-=4))}if(I<Cn)for(let F=0;F<u.length;F++){let U=u[F];if(U.sMax<S-o-1||U.sMin>S+o+1)continue;let R=Math.min(Math.max(U.s,S-o*.5),S+o*.5),z=_+(R-S)/r,V=An(U,R,P,.5,z);if(lS[U.type]&&(V=Math.min(V,An(U,R,P,.5,z-.1),An(U,R,P,.5,z+.1))),V<h){if(I=e&&Au(U)?I+30:Cn,I>=Cn)break}else V<h+1.4&&(I+=(h+1.4-V)*3)}d[y+M]=I}if(!E)for(let M=0;M<Ue;M++)d[y+M]=Math.abs(Ao+M*pr)*.03}for(let x of[m,n.sections[m.i+1],n.sections[m.i+2]])if(!(!x||!x.aims))for(let S of x.aims)for(let _=0;_<a;_++){let w=i.s+(_+1)*o;if(!(w<S.s0||w>S.s1))for(let E=0;E<Ue;E++){let y=Ao+E*pr;(y<S.x0+.3||y>S.x1-.3)&&(d[_*Ue+E]+=400)}}for(let x=0;x<Ue;x++)f[(a-1)*Ue+x]=d[(a-1)*Ue+x];for(let x=a-2;x>=0;x--)for(let S=0;S<Ue;S++){let _=d[x*Ue+S];if(_>=Cn){f[x*Ue+S]=Cn;continue}let w=Cn;for(let E=-l;E<=l;E++){let y=S+E;if(y<0||y>=Ue)continue;let M=f[(x+1)*Ue+y];M<w&&(w=M)}f[x*Ue+S]=_+w}let v=le(Math.round((i.x-Ao)/pr),0,Ue-1),p=this.plan;p.length=0;for(let x=0;x<a;x++){let S=v,_=Cn;for(let w=-l;w<=l;w++){let E=v+w;if(E<0||E>=Ue)continue;let y=f[x*Ue+E]+Math.abs(w)*.02;y<_&&(_=y,S=E)}v=S,p.push(Ao+v*pr)}let g=le(Math.round(r*.26/o),1,p.length)-1;if(this.targetX=p.length?p[g]:0,e&&i.grounded)for(let x=0;x<u.length&&!this.wantJump;x++){let S=u[x];if(!Au(S))continue;let _=S.s-i.s;_<r*.1||_>r*.24||An(S,S.s,i.x+i.vx*(_/r),.5,t+_/r)<.5+.4&&(this.wantJump=!0)}}};var Oi=["#39ff88","#ff3b6b","#3ee8ff","#ffb03b"],Ts=[{id:"core",name:"CORE",base:"#04140c",line:null,rim:null,pattern:0,unlock:null,desc:"Standard issue. Takes the colour of the zone."},{id:"volt",name:"VOLT",base:"#030c1c",line:"#3ee8ff",rim:"#9ff6ff",pattern:1,unlock:{stat:"bestDist",v:2e3,label:"Reach 2,000 m in any run"}},{id:"magma",name:"MAGMA",base:"#160300",line:"#ff5a1f",rim:"#ffb03b",pattern:2,unlock:{stat:"bestZone",v:6,label:"Reach Zone 06"}},{id:"toxin",name:"TOXIN",base:"#061000",line:"#b6ff2e",rim:"#eaff9a",pattern:2,unlock:{stat:"wins",v:3,label:"Win 3 races"}},{id:"void",name:"VOID",base:"#000000",line:"#ffffff",rim:"#ffffff",pattern:4,unlock:{stat:"nearTotal",v:150,label:"150 near misses (total)"}},{id:"aurum",name:"AURUM",base:"#140c00",line:"#ffd54a",rim:"#fff1b0",pattern:1,unlock:{stat:"bestRush",v:6e4,label:"Score 60,000 in Rush"}},{id:"glitch",name:"GLITCH",base:"#0a0010",line:"#ff2bd6",rim:"#2bffea",pattern:5,unlock:{stat:"dailies",v:3,label:"Play 3 Daily Runs"}},{id:"nebula",name:"NEBULA",base:"#05021a",line:"#9a6bff",rim:"#ff7ae0",pattern:6,unlock:{stat:"bestHardcore",v:3e3,label:"Reach 3,000 m in Hardcore"}},{id:"prism",name:"PRISM",base:"#06060c",line:"#ffffff",rim:"#ffffff",pattern:3,unlock:{stat:"bestZone",v:10,label:"Reach Zone 10"}},{id:"chrome",name:"CHROME",base:"#1c222c",line:"#d8e6ff",rim:"#ffffff",pattern:7,unlock:{stat:"runs",v:60,label:"Finish 60 runs"}}],Ou=s=>Ts.find(t=>t.id===s)||Ts[0],hS=`
  varying vec3 vObj; varying vec3 vN; varying vec3 vViewPos;
  void main() { vObj = position; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vViewPos = mv.xyz; gl_Position = projectionMatrix * mv; }`,uS=`
  uniform vec3 uBase, uLine, uRim; uniform float uPattern, uTime, uAlpha, uHot, uFogDensity, uFlash; uniform vec3 uFogColor;
  varying vec3 vObj; varying vec3 vN; varying vec3 vViewPos;
  float h3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float n3(vec3 x) { vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
  vec3 hsv(float h) { return clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0); }
  void main() {
    vec3 N = normalize(vN); vec3 V = normalize(-vViewPos);
    float fr = pow(1.0 - max(dot(N, V), 0.0), 2.4);
    vec3 p = normalize(vObj);
    float lat = asin(clamp(p.y, -1.0, 1.0)), lon = atan(p.z, p.x);
    float pat = 0.0; vec3 line = uLine;
    if (uPattern < 0.5) {
      pat = smoothstep(0.9, 0.97, abs(sin(lat * 5.0))) + smoothstep(0.93, 0.985, abs(sin(lon * 3.0)));
    } else if (uPattern < 1.5) {
      vec2 q = vec2(lon * 2.2, lat * 2.6);
      vec2 g = abs(fract(q + vec2(0.5 * floor(q.y), 0.0)) - 0.5);
      pat = smoothstep(0.42, 0.48, max(g.x, g.y));
    } else if (uPattern < 2.5) {
      float n = n3(p * 3.5 + vec3(0.0, uTime * 0.3, 0.0)) * 0.65 + n3(p * 8.0) * 0.35;
      pat = smoothstep(0.52, 0.62, n) * 1.4;
    } else if (uPattern < 3.5) {
      line = hsv(fract(lon / 6.2831 + lat * 0.2 + uTime * 0.15));
      pat = 0.55 + 0.6 * smoothstep(0.85, 0.97, abs(sin(lat * 6.0)));
    } else if (uPattern < 4.5) {
      pat = smoothstep(0.95, 0.99, abs(sin(lat * 10.0)));
    } else if (uPattern < 5.5) {
      float row = floor(lat * 12.0 + floor(uTime * 8.0) * 0.37);
      float gl = step(0.78, h3(vec3(row, floor(uTime * 10.0), 1.0)));
      pat = smoothstep(0.9, 0.97, abs(sin(lon * 4.0 + gl * 2.0))) + gl * 0.6;
      line = mix(uLine, uRim, step(0.5, h3(vec3(row, 3.0, floor(uTime * 6.0)))));
    } else if (uPattern < 6.5) {
      vec3 c = floor(p * 18.0);
      pat = step(0.93, h3(c)) * (0.6 + 0.4 * sin(uTime * 3.0 + h3(c + 2.0) * 20.0)) * 2.0 + n3(p * 2.5) * 0.3;
    } else {
      vec3 R = reflect(-V, N);
      pat = 0.25 + 0.75 * smoothstep(-0.2, 0.5, R.y) + smoothstep(0.97, 0.99, abs(sin(lat * 3.0)));
    }
    vec3 Ld = normalize(vec3(0.3, 0.9, 0.4));
    float l = 0.35 + 0.65 * max(dot(N, Ld), 0.0);
    float spec = pow(max(dot(reflect(-Ld, N), V), 0.0), 40.0);
    // crisp read: dark tinted body, saturated lines, thin coloured rim, small tinted highlight
    vec3 col = uBase * l + uRim * 0.07 * l + line * pat * 0.95 + uRim * fr * 0.85 + mix(vec3(1.0), uRim, 0.55) * spec * 0.32;
    col += uHot * vec3(1.6, 0.6, 0.15) * (0.4 + fr);
    float d = length(vViewPos); float f = 1.0 - exp(-uFogDensity * uFogDensity * d * d);
    col = mix(col, uFogColor + uFlash * 0.35, clamp(f, 0.0, 1.0));
    gl_FragColor = vec4(col, uAlpha);
  }`,dS=Fi(),Jn=new L,mr=new L,Mm=new Ke,gl=new L,vl=new L,Fu=34,xl=class{constructor(t,{skin:e="core",color:i=Oi[0],ghost:n=!1}={}){this.scene=t,this.group=new Ve,t.add(this.group),this.color=new st(i),this.ghost=n,this.u={uBase:{value:new st},uLine:{value:new st},uRim:{value:new st},uPattern:{value:0},uTime:Ft.uTime,uAlpha:{value:n?.45:1},uHot:{value:0},uFogColor:Ft.uFogColor,uFogDensity:Ft.uFogDensity,uFlash:Ft.uFlash},this.mat=new Ht({uniforms:this.u,vertexShader:hS,fragmentShader:uS,transparent:n,depthWrite:!n}),this.mesh=new Zt(new ps(.5,40,28),this.mat),this.group.add(this.mesh),this.setSkin(e),this.shieldMat=new Ht({uniforms:{uTime:Ft.uTime,uA:{value:0}},vertexShader:"varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vP = position; vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.0); vV = -mv.xyz; gl_Position = projectionMatrix*mv; }",fragmentShader:`uniform float uTime; uniform float uA; varying vec3 vN; varying vec3 vV; varying vec3 vP;
        void main(){ float fr = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.0);
          float hex = smoothstep(0.85, 1.0, abs(sin(vP.x * 14.0 + uTime * 2.0) * sin(vP.y * 14.0) * sin(vP.z * 14.0 - uTime)));
          gl_FragColor = vec4(vec3(0.25, 0.9, 1.0) * (fr * 1.8 + hex * 0.6) * uA, 1.0); }`,blending:Se,transparent:!0,depthWrite:!1}),this.shield=new Zt(new Gi(.5*1.55,3),this.shieldMat),this.shield.visible=!1,this.group.add(this.shield),this.auraMat=new Ht({uniforms:{uTime:Ft.uTime,uA:{value:0}},vertexShader:"varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vP = position; vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.0); vV = -mv.xyz; gl_Position = projectionMatrix*mv; }",fragmentShader:`uniform float uTime; uniform float uA; varying vec3 vN; varying vec3 vV; varying vec3 vP;
        void main(){ float fr = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 1.5);
          float fl = 0.5 + 0.5 * sin(vP.y * 9.0 - uTime * 18.0 + sin(vP.x * 7.0) * 2.0);
          gl_FragColor = vec4(vec3(1.0, 0.45, 0.08) * fr * (0.8 + fl) * 1.6 * uA, 1.0); }`,blending:Se,transparent:!0,depthWrite:!1}),this.aura=new Zt(new Gi(.5*1.35,3),this.auraMat),this.aura.visible=!1,this.group.add(this.aura),this.spotMat=new Ht({uniforms:{uColor:{value:this.color.clone()},uA:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:"uniform vec3 uColor; uniform float uA; varying vec2 vUv; void main(){ float d = length(vUv-0.5)*2.0; float a = pow(max(1.0-d,0.0), 2.2); gl_FragColor = vec4(uColor*a*uA*1.4, 1.0); }",blending:Se,transparent:!0,depthWrite:!1}),this.spot=new Zt(new tn(2.6,2.6),this.spotMat),this.spot.frustumCulled=!1,t.add(this.spot);let r=Fu;this.hist=[];for(let c=0;c<r;c++)this.hist.push({p:new L,r:new L,u:new L});this.histN=0,this.histT=0;let o=new ie;this.tPos=new Float32Array(r*4*3),this.tA=new Float32Array(r*4),o.setAttribute("position",new ge(this.tPos,3).setUsage(Tn)),o.setAttribute("aA",new ge(this.tA,1).setUsage(Tn));let a=[];for(let c=0;c<2;c++)for(let l=0;l<r-1;l++){let h=c*r*2+l*2;a.push(h,h+1,h+2,h+1,h+3,h+2)}o.setIndex(a),this.trailMat=new Ht({uniforms:{uColor:{value:this.color.clone()},uI:{value:1}},vertexShader:"attribute float aA; varying float vA; void main(){ vA = aA; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:"uniform vec3 uColor; uniform float uI; varying float vA; void main(){ gl_FragColor = vec4(uColor * vA * uI, 1.0); }",blending:Se,transparent:!0,depthWrite:!1,side:Te}),this.trail=new Zt(o,this.trailMat),this.trail.frustumCulled=!1,t.add(this.trail),this.rollQ=new Ke,this.lastPos=new L,this.hasLast=!1,this.visible=!0,this.pos=new L,this.vel=new L}setSkin(t,e){let i=Ou(t);this.skin=i,this.u.uBase.value.set(i.base),this.u.uPattern.value=i.pattern,i.line?this.u.uLine.value.set(i.line).multiplyScalar(1.3):this.u.uLine.value.copy(e||this.color).multiplyScalar(1.3),i.rim?this.u.uRim.value.set(i.rim):this.u.uRim.value.copy(e||this.color)}setZoneAccent(t){this.skin.line||(this.u.uLine.value.copy(t).multiplyScalar(1.3),this.u.uRim.value.copy(t))}setVisible(t){this.visible=t,this.group.visible=t,this.spot.visible=t,this.trail.visible=t}resetTrail(){this.histN=0,this.hasLast=!1}update(t,e,i){let n=this.visible&&e.state!=="dead";if(this.group.visible=n,!n){this.spot.visible=!1,this.trail.visible=!1;return}e.worldPos(Jn),this.pos.copy(Jn),this.hasLast&&t>0&&this.vel.subVectors(Jn,this.lastPos).divideScalar(t),this.group.position.copy(Jn);let r=i.frame(Math.max(0,e.s),dS);if(gl.set(r.ux,r.uy,r.uz),this.hasLast){vl.subVectors(Jn,this.lastPos),mr.crossVectors(gl,vl);let d=mr.length()/.5;d>1e-5&&d<3&&(mr.normalize(),Mm.setFromAxisAngle(mr,d),this.rollQ.premultiply(Mm),this.rollQ.normalize())}if(this.mesh.quaternion.copy(this.rollQ),this.lastPos.copy(Jn),this.hasLast=!0,this.shield.visible=e.shield>0||e.ghostT>0,this.shieldMat.uniforms.uA.value=e.ghostT>0?Math.sin(performance.now()*.05)>0?1:.2:.9,this.aura.visible=e.overdrive>0,this.auraMat.uniforms.uA.value=Math.min(1,e.overdrive*2),this.u.uHot.value=e.overdrive>0?.6:e.boostT>0?.35:0,e.state==="roll"){let d=i.groundAt(e.s,e.x);if(d){let m=1/(1+Math.max(0,e.h-d.h)*.45);i.point(e.s,e.x,d.h+.03,vl),this.spot.position.copy(vl),mr.set(r.tx,r.ty,r.tz);let v=new jt().makeBasis(new L(r.rx,r.ry,r.rz),mr.negate(),gl);this.spot.quaternion.setFromRotationMatrix(v),this.spot.scale.setScalar(.7+m*.5),this.spotMat.uniforms.uA.value=m*(this.ghost?.4:1),this.spot.visible=!0}else this.spot.visible=!1}else this.spot.visible=!1;this.trail.visible=!0,this.histT+=t;let o=this.hist;if(this.histN===0||this.histT>.008){this.histT=0;let d=o.pop();o.unshift(d),d.p.copy(Jn),d.r.set(r.rx,r.ry,r.rz),d.u.copy(gl),this.histN=Math.min(Fu,this.histN+1)}else o[0].p.copy(Jn);let a=this.histN,c=Fu,l=this.vel.length(),h=Math.min(1,Math.max(0,(l-12)/40))*(this.ghost?.5:1);this.trailMat.uniforms.uI.value=.08+h*.6+(e.boostT>0||e.overdrive>0?.7:0)+(e.grounded?0:.25);let u=.2+h*.18;for(let d=0;d<c;d++){let f=o[Math.min(d,a-1)],m=1-d/(c-1),v=.5*u*m,p=d<a?m*m*m:0;for(let g=0;g<2;g++){let x=g===0?f.r:f.u,S=g*c*2+d*2;this.tPos[S*3]=f.p.x-x.x*v,this.tPos[S*3+1]=f.p.y-x.y*v,this.tPos[S*3+2]=f.p.z-x.z*v,this.tPos[S*3+3]=f.p.x+x.x*v,this.tPos[S*3+4]=f.p.y+x.y*v,this.tPos[S*3+5]=f.p.z+x.z*v;let _=g===0?p*.45:p;this.tA[S]=_,this.tA[S+1]=_}}this.trail.geometry.attributes.position.needsUpdate=!0,this.trail.geometry.attributes.aA.needsUpdate=!0}dispose(){this.scene.remove(this.group,this.spot,this.trail),this.mesh.geometry.dispose(),this.mat.dispose(),this.shield.geometry.dispose(),this.shieldMat.dispose(),this.aura.geometry.dispose(),this.auraMat.dispose(),this.spot.geometry.dispose(),this.spotMat.dispose(),this.trail.geometry.dispose(),this.trailMat.dispose()}};var fS=Fi(),yl=Fi(),Qn=new L,Ui=new L,bm=new L,Tm=new L,Uu={chase:{back:6.4,up:2.55,look:9,fov:70},close:{back:4.6,up:1.75,look:7,fov:76},far:{back:9,up:3.8,look:12,fov:66}},_l=class{constructor(){this.cam=new ei(70,16/9,.1,3e3),this.preset=Uu.chase,this.pos=new L,this.look=new L,this.up=new L(0,1,0),this.vel=new L,this.h=0,this.x=0,this.fov=70,this.shake=0,this.kick=0,this.roll=0,this.init=!1,this.mode="follow",this.fallLook=new L,this.cine=!1,this.cineT=0}setPreset(t){this.preset=Uu[t]||Uu.chase}addShake(t){this.shake=Math.min(1.6,this.shake+t*(this.shakeScale??1))}addKick(t){this.kick=Math.min(14,this.kick+t)}snap(){this.init=!1}update(t,e,i,n=0,r=0){let o=this.preset,a=Tm.copy(this.cam.position),c=Math.max(0,e.vs);if(e.state==="fall"||e.state==="dead"){let h=e.wp;Ui.set(h.x,h.y,h.z),this.init||(this.look.copy(Ui),this.init=!0),this.look.x=si(this.look.x,Ui.x,6,t),this.look.y=si(this.look.y,Ui.y,6,t),this.look.z=si(this.look.z,Ui.z,6,t),this.pos.y+=t*1.5}else{let h=e.s,u=o.back+c*.028,d=o.up+c*.011,f=i.groundAt(h,e.x),m=f?f.h:this.h,v=Math.max(m,e.h*.55+m*.45);this.init||(this.h=v,this.x=e.x),this.h=si(this.h,v,e.grounded?9:3.2,t),this.x=si(this.x,e.x*.82,7,t);let p=Math.max(0,h-u);i.frame(p,fS),i.point(p,this.x,this.h+d,Qn),i.point(h+o.look+c*.06,e.x*.55,e.h*.6+.4,Ui),this.init||(this.pos.copy(Qn),this.look.copy(Ui),this.init=!0);let g=18;this.pos.x=si(this.pos.x,Qn.x,g,t),this.pos.y=si(this.pos.y,Qn.y,g*.7,t),this.pos.z=si(this.pos.z,Qn.z,g,t),this.look.x=si(this.look.x,Ui.x,14,t),this.look.y=si(this.look.y,Ui.y,10,t),this.look.z=si(this.look.z,Ui.z,14,t),i.frame(h,yl),bm.set(yl.ux,yl.uy,yl.uz).lerp(new L(0,1,0),.45).normalize(),this.up.lerp(bm,Math.min(1,t*6)),this.roll=si(this.roll,-n*.035,5,t)}let l=o.fov+le((c-20)*.32,0,28)+this.kick-r*6;if(this.fov=si(this.fov,l,4,t),this.kick=si(this.kick,0,3,t),this.cam.fov=this.fov,this.cam.position.copy(this.pos),this.shake>.001){let h=this.shake*this.shake*.35;this.cam.position.x+=(Math.random()-.5)*h,this.cam.position.y+=(Math.random()-.5)*h,this.cam.position.z+=(Math.random()-.5)*h,this.shake=si(this.shake,0,5,t)}this.cam.up.copy(this.up),this.cam.lookAt(this.look),this.roll&&this.cam.rotateZ(this.roll),this.cam.updateProjectionMatrix(),t>0&&this.vel.subVectors(this.cam.position,a).divideScalar(t),this.vel.lengthSq()>1e5&&this.vel.set(0,0,0)}},Ro=class{constructor(){this.cam=new ei(58,16/9,.1,3e3),this.t=0,this.shot=0,this.shotT=0,this.vel=new L,this.pos=new L}update(t,e,i){this.t+=t,this.shotT+=t,this.shotT>7&&(this.shotT=0,this.shot=(this.shot+1)%4);let n=e.s,r=Math.max(10,e.vs),o=Tm.copy(this.cam.position),a,c,l,h;switch(this.shot){case 0:a=7*Math.sin(this.t*.3),c=10,l=4.5,h=14;break;case 1:a=-13,c=-2,l=3.2,h=4;break;case 2:a=3,c=4,l=13,h=22;break;default:a=0,c=-16-this.shotT*.4,l=2.2,h=-2;break}i.point(Math.max(0,n-c),e.x+a,e.h+l,Qn),i.point(n+h,e.x*.5,e.h+.5,Ui),(this.shotT<t*1.5||this.pos.lengthSq()===0)&&this.pos.copy(Qn),this.pos.lerp(Qn,Math.min(1,t*3)),this.cam.position.copy(this.pos),this.cam.up.set(0,1,0),this.cam.lookAt(Ui),this.cam.fov=58+Math.min(14,r*.12),this.cam.updateProjectionMatrix(),t>0&&this.vel.subVectors(this.cam.position,o).divideScalar(t),this.vel.lengthSq()>1e5&&this.vel.set(0,0,0)}};var gr=140/60,pS=6,mS=1/120,Em={steer:0,jump:!1},Xe=new L,gS=new L,wm=new L,ku={shield:{name:"SHIELD",col:"#3ee8ff"},magnet:{name:"MAGNET",col:"#ff3b6b"},overdrive:{name:"OVERDRIVE",col:"#ff9a1f"},slowmo:{name:"SLOW-MO",col:"#b07bff"},time:{name:"+2 S",col:"#39ff88"}},Bu=class{constructor(t){this.track=t,this.s=0,this.x=0,this.h=0,this.vs=0,this.vx=0,this.vh=0,this.state="roll",this.grounded=!0,this.shield=0,this.ghostT=0,this.overdrive=0,this.boostT=0,this.wp={x:0,y:0,z:0},this.wv={x:0,y:0,z:0},this.fallT=0,this.events=[]}worldPos(t){return this.state==="fall"?(t.x=this.wp.x,t.y=this.wp.y,t.z=this.wp.z,t):this.track.point(this.s,this.x,this.h+.5,t)}gravity(){return 24}},zu=class{constructor(t,e,i){let n=t.track;this.idx=i,this.id=e.id??`r${i}`,this.name=e.name||`RACER ${i+1}`,this.kind=e.kind,this.color=e.color||Oi[i%4],this.skin=e.skin||"core",this.local=e.kind==="human",this.sim=e.kind==="human"||e.kind==="ai",this.body=this.sim?new pl(n):new Bu(n),this.input=e.input||null,this.sens=e.sens||1,this.ai=e.kind==="ai"?new Co(this.body,ml[e.skill]||ml.pro,new ni(yi(`ai:${t.seed}:${i}`)),{racing:!!t.mode.race}):null,this.skill=e.skill||null,this.ghost=e.ghost||null,this.score=0,this.maxS=0,this.combo=0,this.comboT=0,this.mult=1,this.best=0,this.nearN=0,this.shards=0,this.smashN=0,this.airBest=0,this.maxV=0,this.deaths=0,this.alive=!0,this.dead=!1,this.finished=!1,this.finishT=0,this.place=0,this.respawnT=0,this.deadT=0,this.magnetT=0,this.slowT=0,this.zone=0,this.riserZone=-1,this.timeLeft=t.mode.timer||0,this.cpNext=t.mode.checkpointEvery?30+t.mode.checkpointEvery:1/0,this.autopilot=null,this.rec=null,this.view=null,this.cam=null,this.status="",this.net=null}get dist(){return Math.max(0,this.maxS-30)}},Po=class{constructor(t,e){this.app=t,this.cfg=e,this.mode=e.mode,this.seed=e.seed>>>0,this.track=new sl(this.seed,this.mode),this.world=t.world,this.world.setTrack(this.track),this.feed=[],this.t=-pS/gr,this.state=e.attract?"run":"countdown",e.attract&&(this.t=0),this.lastCount=4,this.paused=!1,this.timeScale=1,this.deathSlowT=0,this.overT=-1,this.over=!1,this.result=null,this.finishCount=0,this.firstFinishT=-1,this.flash=0,this.racers=[],this.humans=[];let i=e.startS||10,n=[];(e.players||[]).forEach(c=>n.push(Object.assign({kind:"human"},c))),(e.remotes||[]).forEach(c=>n.push(Object.assign({kind:"remote"},c))),(e.bots||[]).forEach(c=>n.push(Object.assign({kind:"ai"},c))),e.ghost&&n.push({kind:"ghost",name:e.ghost.name||"GHOST",ghost:e.ghost,skin:e.ghost.skin||"core",color:"#ffffff"});let r=n.filter(c=>c.kind!=="ghost").length,o=r<=1?[0]:r===2?[-1.2,1.2]:r===3?[-2,0,2]:[-2.7,-.9,.9,2.7],a=0;n.forEach((c,l)=>{c.color||(c.color=Oi[(c.slot??l)%4]);let h=new zu(this,c,l),u=c.kind==="ghost"?0:o[(c.lane??a++)%o.length],d=this.mode.race?8:this.track.vExp(i);h.body.reset?h.body.reset(i,u,d):Object.assign(h.body,{s:i,x:u}),h.maxS=i,h.view=new xl(this.world.scene,{skin:h.skin,color:h.color,ghost:c.kind==="ghost"}),h.local&&(h.cam=new _l,h.cam.setPreset(e.camPreset||"chase"),h.cam.shakeScale=e.shake===!1?0:1,h.rec={s:[],x:[],h:[],st:[],next:0},this.humans.push(h)),r>1&&c.kind!=="ghost"&&(h.skinFixed=!0),this.racers.push(h)}),this.cine=e.attract||!this.humans.length?new Ro:null,this.spec=this.humans.length===3?new Ro:null,this.primary=this.humans[0]||this.racers[0],this.world.buildAll(this.racers.map(c=>c.body.s)),this.zoneShown=-1,e.attract||this.push({type:"zone",zone:Ee(0,this.seed),view:-1,first:!0})}push(t){this.feed.push(t)}audio(){return this.app.audio}sfx(t,e,i){let n=this.app.audio;if(!(!n||this.cfg.attract)){if(i&&!i.local){let r=this.primary&&this.primary.cam?this.primary.cam.cam:null;if(!r)return;i.body.worldPos(Xe);let o=Xe.distanceTo(r.position);if(o>70||t!=="crash"&&t!=="smash"&&t!=="land"&&t!=="jump"&&t!=="pad")return;e=Object.assign({},e,{big:Math.max(.15,1-o/70)*.7})}n.play(t,e)}}update(t){if(t=Math.min(t,.05),this.paused){this.syncMusic(0);return}let e=1;this.deathSlowT>0?(this.deathSlowT-=t,e=.3):this.humans.length===1&&this.humans[0].slowT>0&&(e=.62),this.timeScale+=(e-this.timeScale)*Math.min(1,t*10);let i=t*this.timeScale;if(this.state==="countdown"){this.t+=i;let r=Math.ceil(-this.t*gr/2-1e-6);if(r!==this.lastCount&&r>=1&&r<=3&&(this.lastCount=r,this.push({type:"count",n:r}),this.sfx("count",{n:r})),this.t>=0){this.state="run",this.push({type:"count",n:0}),this.sfx("count",{n:0});for(let o of this.racers)this.mode.race&&o.body.vs<9&&(o.body.vs=12)}}else if(this.state==="run"||this.state==="ending"){let r=Math.max(1,Math.ceil(i/mS)),o=i/r;for(let a=0;a<r;a++){let c=this.t+o*(a+1);for(let l of this.racers)this.stepRacer(l,o,c)}this.t+=i;for(let a of this.racers)this.frameRacer(a,i,t);this.checkEnd(t)}this.cfg.net&&this.cfg.net.update(this,t);for(let r of this.racers)r.kind==="ghost"?this.playGhost(r):r.kind==="remote"&&this.cfg.net&&this.cfg.net.applyRemote(this,r);for(let r of this.racers)r.view.update(t,r.body,this.track);for(let r of this.humans){let o=this.spectateTarget(r);r.cam.update(t,o.body,this.track,r.input&&!r.dead&&r.lastSteer||0,r.slowT>0?1:0)}this.cine&&this.cine.update(t,this.leader().body,this.track),this.spec&&this.spec.update(t,this.leader().body,this.track),this.flash=Math.max(0,this.flash-t*3),this.syncMusic(this.timeScale);let n=this.app.audio;if(n&&!this.cfg.attract){let r=this.primary;r&&r.local&&this.state!=="countdown"?n.beds_update({v:r.body.vs,grounded:r.body.grounded,alive:!r.dead&&r.body.state==="roll",overdrive:r.body.overdrive>0,boost:r.body.boostT>0}):n.silenceBeds()}}syncMusic(t){let e=this.app.audio;!e||!e.music||this.cfg.attract||(this.mode.music==="zen"?e.music.setClock(this.t*gr/2,t*gr/2):e.music.setClock(this.t*gr,t*gr))}leader(){let t=null;for(let e of this.racers)e.kind!=="ghost"&&(!t||e.alive&&!t.alive||e.alive===t.alive&&e.body.s>t.body.s)&&(t=e);return t||this.racers[0]}spectateTarget(t){if(!t.dead||this.mode.respawn||t.deadT<2.2)return t;let e=this.leader();return e.alive?e:t}stepRacer(t,e,i){if(!t.sim)return;let n=t.body;if(n.state==="roll"){let r=Em;t.ai?r=t.ai.update(e,i,this.mode.jump):t.autopilot?r=t.autopilot.update(e,i,this.mode.jump):t.input&&!t.dead&&(r=t.input.read(),t.lastSteer=r.steer),n.step(e,r,i,{canJump:this.mode.jump,collect:t.local&&this.mode.pickups&&!t.finished,magnet:t.magnetT>0,sens:t.sens})}else n.state==="fall"&&n.step(e,Em,i,{});if(n.events.length){for(let r of n.events)this.onEvent(t,r);n.events.length=0}}onEvent(t,e){let i=t.body,n=this.world.fx,r=!this.cfg.attract||!0;switch(e.type){case"jump":this.sfx("jump",{},t);break;case"pad":this.sfx("pad",{},t),r&&(i.worldPos(Xe),n.burst(Xe,18,{color:new st(.3,1.2,1.6),speed:6,life:.4,size:.15}));break;case"boost":this.sfx("boost",{},t),t.cam&&t.cam.addKick(8);break;case"land":this.sfx("land",{impact:e.impact},t),t.cam&&e.impact>7&&t.cam.addShake(Math.min(.6,e.impact/30)),e.impact>9&&(i.worldPos(Xe),n.burst(Xe,10,{color:new st(t.color),speed:5,life:.35,size:.12,grav:10})),t.local&&e.air>.9&&!e.bounce&&this.award(t,Math.round(e.air*40),`AIR ${e.air.toFixed(1)}s`,"#9ff6ff"),t.airBest=Math.max(t.airBest,e.air||0);break;case"bump":this.sfx("bump",{v:e.v},t),t.cam&&t.cam.addShake(.5);break;case"near":if(!t.local)break;t.nearN++;{let o=e.d<.5+.3;this.award(t,o?100:50,o?"RAZOR":"NEAR MISS",o?"#ff3bd4":"#ffffff"),this.sfx("near",{side:e.side,combo:t.combo}),t.cam&&t.cam.addKick(2)}break;case"pick":this.onPickup(t,e.pk);break;case"smash":t.smashN++,i.worldPos(Xe),n.smash(Xe,this.world.envs[0].hazard.clone().multiplyScalar(2),gS.set(0,0,0)),this.world.hazardDestroyed(e.hz),this.sfx("smash",{},t),t.local&&this.award(t,150,"SMASH","#ff9a1f"),t.cam&&t.cam.addShake(.4);break;case"shield":i.worldPos(Xe),n.smash(Xe,new st(.3,1.4,2),null),n.ring(Xe,this.upAt(i),new st(.3,1.2,1.6),5,.4),this.world.hazardDestroyed(e.hz),this.sfx("shield",{},t),t.local&&this.pop(t,"SHIELD BROKEN","#3ee8ff"),t.cam&&t.cam.addShake(.7);break;case"crash":this.onDeath(t,"crash",e);break;case"fall":this.sfx("fall",{},t),t.cam&&t.cam.addShake(.2),t.fallPending=!0;break}}upAt(t){let e=this.track.frame(Math.max(0,t.s),t.f||void 0);return wm.set(e.ux,e.uy,e.uz)}onPickup(t,e){this.world.pickupTaken(e);let i=t.body;i.worldPos(Xe);let n=new st(e.type==="shard"?this.world.envs[0].accent:ku[e.type].col);if(this.world.fx.pickup(Xe,n,this.upAt(i)),e.type==="shard"){t.shards++,this.award(t,10,null),this.sfx("shard",{combo:t.combo});return}switch(this.sfx("power",{type:e.type}),e.type){case"shield":i.shield=Math.min(2,i.shield+1);break;case"magnet":t.magnetT=8;break;case"overdrive":i.overdrive=5,this.sfx("overdrive"),t.cam&&t.cam.addKick(10);break;case"slowmo":t.slowT=5,this.sfx("slowmo");break;case"time":t.timeLeft+=2;break}this.pop(t,ku[e.type].name,ku[e.type].col,!0)}award(t,e,i,n){if(!t.local)return;this.mode.combo&&(t.combo++,t.comboT=2.6,t.mult=Math.min(8,1+Math.floor(t.combo/4)),t.combo%4===0&&t.combo>0&&this.sfx("combo",{level:t.mult}));let r=Math.round(e*(this.mode.combo?t.mult:1)*(this.mode.scoreMul||1));t.score+=r,i&&this.push({type:"pop",view:this.humans.indexOf(t),text:i,pts:r,color:n||"#fff"})}pop(t,e,i,n){t.local&&this.push({type:"pop",view:this.humans.indexOf(t),text:e,color:i,big:!!n})}onDeath(t,e){if(t.dead)return;let i=t.body,n=this.world.fx;if(t.dead=!0,t.deadT=0,t.deaths++,t.combo=0,t.mult=1,t.comboT=0,t.deathS=i.s,e==="crash"){i.worldPos(Xe);let r=new L,o=this.track.frame(Math.max(0,i.s));r.set(o.tx,o.ty,o.tz).multiplyScalar(i.vs*.6),n.explode(Xe,new st(t.color).multiplyScalar(1.6),r,wm.set(o.ux,o.uy,o.uz)),this.sfx("crash",{big:1},t),t.cam&&t.cam.addShake(1.4),t.local&&(this.flash=Math.max(this.flash,.5))}this.mode.respawn||this.cfg.attract?(t.respawnT=e==="crash"?1.1:.4,this.mode.timer&&t.local&&(t.timeLeft-=4,this.pop(t,"-4 S","#ff3b6b",!0))):(t.alive=!1,t.local&&this.humans.length===1?(this.deathSlowT=e==="crash"?.9:.4,this.app.audio&&this.app.audio.music&&this.app.audio.music.duck(!0),this.overT=e==="crash"?1.5:1):t.local&&this.pop(t,"ELIMINATED","#ff3b6b",!0),!t.local&&!this.cfg.attract&&this.push({type:"elim",name:t.name,color:t.color}))}respawn(t){let e=Math.max(30,(t.deathS||t.body.s)-25),i=this.track.safeSpot(e);t.body.reset(i.s,i.x,this.track.vExp(i.s)*.7),t.body.ghostT=1.5,t.dead=!1,t.fallPending=!1,t.view.resetTrail(),t.cam&&t.cam.snap()}frameRacer(t,e,i){let n=t.body;if(!t.sim)return;if(n.state==="fall"&&!t.dead&&n.fallT>(this.mode.respawn?.9:1)&&this.onDeath(t,"fall"),t.dead){t.deadT+=i,(this.mode.respawn||this.cfg.attract)&&t.respawnT>0&&(t.respawnT-=e,t.respawnT<=0&&this.respawn(t));return}if(n.overdrive>0&&(n.overdrive=Math.max(0,n.overdrive-e)),t.magnetT>0&&(t.magnetT-=e),t.slowT>0&&(t.slowT-=i),t.comboT>0&&(t.comboT-=e,t.comboT<=0&&(t.combo>=4&&t.local&&this.push({type:"pop",view:this.humans.indexOf(t),text:`COMBO x${t.mult} ENDED`,color:"#9aa",small:!0}),t.combo=0,t.mult=1)),t.maxV=Math.max(t.maxV,n.vs),n.s>t.maxS){let o=n.s-t.maxS;t.maxS=n.s,(t.local||this.mode.race)&&(t.score+=o*(this.mode.scoreMul||1))}let r=Oe(n.s);if(r>t.zone){t.zone=r;let o=Ee(r,this.seed);if(t.local){if(this.push({type:"zone",zone:o,view:this.humans.indexOf(t)}),this.sfx("gate",{big:1}),t===this.primary||t===this.leadHuman()){let a=this.app.audio&&this.app.audio.music;a&&(a.zone(r),a.setIntensity(Math.min(3,1+Math.floor((r+1)/2))))}if(n.worldPos(Xe),this.world.fx.ring(Xe,this.upAt(n),o.c.accent,14,.8,1.2),this.world.fx.burst(Xe,60,{color:o.c.accent.clone().multiplyScalar(1.5),speed:16,life:.8,size:.22,grav:0,drag:2}),this.flash=Math.max(this.flash,.35),t.cam&&t.cam.addKick(6),this.mode.timer){let a=Math.max(6,14-r);t.timeLeft+=a,this.pop(t,`+${a} S`,"#39ff88",!0)}}}if(t.local&&t===this.leadHuman()){let a=(Ms(t.zone+1)-n.s)/Math.max(5,n.vs);if(a<1.9&&a>.4&&t.riserZone!==t.zone+1){t.riserZone=t.zone+1,this.sfx("riser",{dur:a});let c=this.app.audio&&this.app.audio.music;c&&c.fill()}}if(this.mode.timer&&t.local){if(n.s>=t.cpNext&&(t.cpNext+=this.mode.checkpointEvery,(t.cpNext-this.mode.checkpointEvery-30)%1e3!==0)){let o=Math.max(5,11-t.zone);t.timeLeft+=o,this.pop(t,`CHECKPOINT +${o} S`,"#39ff88",!0),this.sfx("checkpoint")}if(t.timeLeft-=e,t.timeLeft<=0&&t.alive&&(t.timeLeft=0,t.alive=!1,t.dead=!0,t.status="TIME UP",this.pop(t,"TIME UP","#ff3b6b",!0),this.humans.length===1)){this.overT=1.2,this.deathSlowT=.6;let o=this.app.audio&&this.app.audio.music;o&&o.duck(!0)}}this.mode.finish&&!t.finished&&n.s>=30+this.mode.finish&&(t.finished=!0,t.finishT=this.t,t.place=++this.finishCount,this.firstFinishT<0&&(this.firstFinishT=this.t),t.local?(this.push({type:"finish",view:this.humans.indexOf(t),place:t.place,time:t.finishT}),this.sfx("finish"),t.autopilot=new Co(n,ml.cine,new ni(5),{racing:!1})):this.cfg.attract||this.push({type:"rivalFinish",name:t.name,color:t.color,place:t.place})),t.rec&&this.t>=t.rec.next&&(t.rec.next=this.t+.1,t.rec.s.push(Math.round(n.s*100)/100),t.rec.x.push(Math.round(n.x*100)/100),t.rec.h.push(Math.round(n.h*100)/100),t.rec.st.push(n.state==="roll"?0:1))}leadHuman(){let t=null;for(let e of this.humans)(!t||e.body.s>t.body.s)&&(t=e);return t}playGhost(t){let e=t.ghost,i=this.t/.1,n=e.s.length;if(!n||i<0){t.body.s=e.s[0]||10,t.body.x=e.x[0]||0,t.body.h=0;return}let r=Math.min(n-2,Math.floor(i)),o=le(i-r,0,1);if(i>=n-1||e.st[Math.min(n-1,Math.ceil(i))]){t.view.setVisible(!1),t.dead=!0;return}t.body.s=e.s[r]+(e.s[r+1]-e.s[r])*o,t.body.x=e.x[r]+(e.x[r+1]-e.x[r])*o,t.body.h=e.h[r]+(e.h[r+1]-e.h[r])*o,t.body.vs=(e.s[r+1]-e.s[r])/.1,t.maxS=Math.max(t.maxS,t.body.s)}checkEnd(t){if(this.over||this.cfg.attract)return;if(this.overT>0){this.overT-=t,this.overT<=0&&this.end();return}let e=this.humans;if(e.length)if(this.mode.race){let i=this.racers.filter(n=>n.kind!=="ghost");if(this.mode.survival){let n=i.filter(o=>o.alive);(!e.filter(o=>o.alive).length||n.length<=1&&i.length>1)&&(this.state="ending",this.overT=1.6,n.length===1&&(n[0].winner=!0))}else e.every(r=>r.finished)?(this.state="ending",this.overT=2.2):this.firstFinishT>=0&&this.t-this.firstFinishT>30&&(this.state="ending",this.overT=.5)}else e.every(i=>!i.alive)&&this.overT<0&&(this.overT=.8)}end(){if(this.over)return;this.over=!0,this.state="over";let t=this.racers.filter(e=>e.kind!=="ghost");if(this.mode.race){let e=t.filter(n=>n.finished).sort((n,r)=>n.finishT-r.finishT),i=t.filter(n=>!n.finished).sort((n,r)=>r.alive-n.alive||r.maxS-n.maxS);[...e,...i].forEach((n,r)=>{n.place=r+1})}else[...t].sort((e,i)=>i.score-e.score).forEach((e,i)=>{e.place=i+1});this.result={mode:this.mode,seed:this.seed,time:this.t,racers:t.map(e=>({name:e.name,color:e.color,kind:e.kind,local:e.local,skin:e.skin,place:e.place,score:Math.round(e.score),dist:Math.round(e.dist),zone:e.zone,near:e.nearN,shards:e.shards,smash:e.smashN,maxV:e.maxV,finished:e.finished,finishT:e.finishT,deaths:e.deaths,air:e.airBest,alive:e.alive,winner:!!e.winner,ghost:e.rec?{s:e.rec.s,x:e.rec.x,h:e.rec.h,st:e.rec.st,name:e.name,skin:e.skin,score:Math.round(e.score)}:null}))},this.push({type:"over",result:this.result})}views(){if(!this.humans.length)return[{cam:this.cine,s:this.leader().body.s,racer:this.leader()}];let t=this.humans.map(e=>({cam:e.cam,s:this.spectateTarget(e).body.s,racer:e}));return this.spec&&t.push({cam:this.spec,s:this.leader().body.s,racer:this.leader(),spectator:!0}),t}focus(){return this.racers.filter(t=>t.kind!=="ghost"||!t.dead).map(t=>t.body.s)}hud(t){let e=this.humans[t];if(!e)return null;let i=e.body,n=Ee(e.zone,this.seed),r=le((i.s-Ms(e.zone))/1e3,0,1),o=0,a=0,c=this.racers.filter(l=>l.kind!=="ghost");return c.length>1&&(a=c.length,o=[...c].sort((h,u)=>u.finished-h.finished||(h.finished&&u.finished?h.finishT-u.finishT:0)||u.alive-h.alive||u.body.s-h.body.s).indexOf(e)+1),{score:Math.floor(e.score),dist:Math.floor(e.dist),speed:Math.round(Math.max(0,i.vs)*3.6),zone:n,zoneP:r,mult:e.mult,combo:e.combo,comboT:e.comboT,shield:i.shield,magnet:Math.max(0,e.magnetT),overdrive:i.overdrive,slow:Math.max(0,e.slowT),time:this.mode.timer?Math.max(0,e.timeLeft):null,place:o,of:a,finished:e.finished,finishT:e.finishT,dead:e.dead,alive:e.alive,respawn:this.mode.respawn&&e.dead?Math.max(0,e.respawnT):0,progress:this.mode.finish?le((i.s-30)/this.mode.finish,0,1):null,raceT:Math.max(0,this.t),color:e.color,name:e.name}}standings(){return this.racers.filter(t=>t.kind!=="ghost").map(t=>({name:t.name,color:t.color,local:t.local,s:t.body.s,p:this.mode.finish?le((t.body.s-30)/this.mode.finish,0,1):0,alive:t.alive,finished:t.finished,finishT:t.finishT,dist:Math.max(0,t.maxS-30),kind:t.kind}))}setPaused(t){if(this.over||this.cfg.attract)return;this.paused=t;let e=this.app.audio&&this.app.audio.music;e&&e.duck(t,600),t&&this.app.audio&&this.app.audio.silenceBeds()}dispose(){for(let t of this.racers)t.view.dispose();this.app.audio&&this.app.audio.silenceBeds()}};var vr={endless:{id:"endless",name:"ENDLESS",short:"Classic. Steer only.",tag:"CLASSIC",icon:"endless",desc:"The pure descent. Steer, survive, push deeper through the zones. No jumping, no second chances.",jump:!1,pads:!1,pickups:!1,powerups:!1,respawn:!1,speed:{v0:27,vMax:70,ramp:3800,lin:.0018,cap:100},density:1,widthMul:1,zoneShift:0,diffOffset:0,scoreMul:1,music:"game"},rush:{id:"rush",name:"RUSH",short:"Jump, boost, combos.",tag:"ARCADE",icon:"rush",desc:"Jump, boost, grab shards and chain combos. Shields, magnets, overdrive and slow-mo on the track.",jump:!0,pads:!0,pickups:!0,powerups:!0,respawn:!1,combo:!0,speed:{v0:28,vMax:72,ramp:3600,lin:.0018,cap:100},density:1.05,widthMul:1,zoneShift:0,diffOffset:0,scoreMul:1,music:"game"},hardcore:{id:"hardcore",name:"HARDCORE",short:"Faster. Double score.",tag:"ONE HIT \xB7 x2 SCORE",icon:"hardcore",desc:"Faster, narrower, meaner. Every hazard type unlocks two zones early. Score counts double.",jump:!1,pads:!1,pickups:!1,powerups:!1,respawn:!1,speed:{v0:33,vMax:80,ramp:3e3,lin:.0022,cap:108},density:1.35,widthMul:.86,zoneShift:2,diffOffset:.25,scoreMul:2,music:"game"},timeattack:{id:"timeattack",name:"TIME ATTACK",short:"Race the clock.",tag:"BEAT THE CLOCK",icon:"time",desc:"The clock is your enemy. Gates every 500 m add time, crystals add seconds, crashes cost 4 s.",jump:!0,pads:!0,pickups:!0,powerups:!1,respawn:!0,timer:30,checkpointEvery:500,speed:{v0:28,vMax:70,ramp:3600,lin:.0016,cap:96},density:1,widthMul:1,zoneShift:0,diffOffset:.05,scoreMul:1,music:"game"},zen:{id:"zen",name:"ZEN",short:"No death. Just ride.",tag:"NO DEATH",icon:"zen",desc:"No pressure. Calm music, endless scenery, instant respawns. Explore every zone at your pace.",jump:!0,pads:!1,pickups:!1,powerups:!1,respawn:!0,zen:!0,speed:{v0:20,vMax:40,ramp:6e3,lin:6e-4,cap:52},density:.6,widthMul:1.08,zoneShift:0,diffOffset:0,diffBase:0,scoreMul:1,music:"zen"},daily:{id:"daily",name:"DAILY RUN",short:"One track a day.",tag:"SEEDED \xB7 GHOST",icon:"daily",desc:"One track per day, identical for everyone. Race the ghost of your best attempt.",jump:!1,pads:!1,pickups:!1,powerups:!1,respawn:!1,daily:!0,speed:{v0:27,vMax:70,ramp:3800,lin:.0018,cap:100},density:1.05,widthMul:1,zoneShift:0,diffOffset:.05,scoreMul:1,music:"game"}};function Sl(s="arcade",t=3e3){let e=s==="arcade",i=!t;return{id:i?"survival":"race",name:i?"SURVIVAL":"RACE",tag:(e?"ARCADE":"CLASSIC")+(i?" \xB7 ONE LIFE":` \xB7 ${t/1e3} KM`),icon:"race",race:!0,survival:i,ruleset:s,length:t,desc:i?"One life each. Last ball rolling wins.":"First across the finish line wins. Crashes respawn you.",jump:e,pads:e,pickups:!1,powerups:!1,respawn:!i,finish:i?0:t,speed:{v0:27,vMax:68,ramp:3200,lin:.0015,cap:90},density:1,widthMul:1.05,zoneShift:0,diffOffset:.05,scoreMul:1,music:"game"}}var Am=["endless","rush","hardcore","timeattack","zen","daily"];var Rm={solo:{left:["ArrowLeft","KeyA"],right:["ArrowRight","KeyD"],jump:["Space","ArrowUp","KeyW"],label:"ARROWS / A D \xB7 SPACE"},wasd:{left:["KeyA"],right:["KeyD"],jump:["KeyW"],label:"A D \xB7 W"},arrows:{left:["ArrowLeft"],right:["ArrowRight"],jump:["ArrowUp"],label:"\u2190 \u2192 \xB7 \u2191"},ijkl:{left:["KeyJ"],right:["KeyL"],jump:["KeyI"],label:"J L \xB7 I"},numpad:{left:["Numpad4"],right:["Numpad6"],jump:["Numpad8"],label:"NUM 4 6 \xB7 8"}},Pm=Rm;function Cm(){try{return navigator.getGamepads&&navigator.getGamepads()||[]}catch{return[]}}var Ml=class{constructor(){this.down=new Set,this.pressedQ=[],this.listeners=[],this.touch={left:!1,right:!1,jump:!1,active:!1,x:0},this.tilt={enabled:!1,gamma:0,zero:0},this.lastDevice="keyboard",this.padPrev=new Map,addEventListener("keydown",t=>{if(t.repeat){this.isGameKey(t.code)&&t.preventDefault();return}this.down.add(t.code),this.lastDevice="keyboard",this.emit({type:"key",code:t.code,device:"kb",e:t}),this.isGameKey(t.code)&&t.preventDefault()}),addEventListener("keyup",t=>{this.down.delete(t.code)}),addEventListener("blur",()=>{this.down.clear(),this.emit({type:"blur"})})}isGameKey(t){return t.startsWith("Arrow")||t==="Space"}on(t){return this.listeners.push(t),()=>{this.listeners=this.listeners.filter(e=>e!==t)}}emit(t){for(let e of[...this.listeners])e(t)}key(t){for(let e of t)if(this.down.has(e))return!0;return!1}poll(){let t=Cm();for(let e of t){if(!e)continue;let i=this.padPrev.get(e.index)||{},n={a:!!(e.buttons[0]&&e.buttons[0].pressed),b:!!(e.buttons[1]&&e.buttons[1].pressed),start:!!(e.buttons[9]&&e.buttons[9].pressed),up:e.buttons[12]&&e.buttons[12].pressed||e.axes[1]<-.6,down:e.buttons[13]&&e.buttons[13].pressed||e.axes[1]>.6,left:e.buttons[14]&&e.buttons[14].pressed||e.axes[0]<-.6,right:e.buttons[15]&&e.buttons[15].pressed||e.axes[0]>.6};for(let r in n)n[r]&&!i[r]&&(this.lastDevice="pad",this.emit({type:"pad",button:r,pad:e.index}));this.padPrev.set(e.index,n)}}padState(t){let e=Cm()[t]||null;if(!e)return null;let i=e.axes[0]||0;Math.abs(i)<.15?i=0:i=Math.sign(i)*(Math.abs(i)-.15)/.85,e.buttons[14]&&e.buttons[14].pressed&&(i=-1),e.buttons[15]&&e.buttons[15].pressed&&(i=1);let n=(e.buttons[7]?e.buttons[7].value:0)-(e.buttons[6]?e.buttons[6].value:0);Math.abs(n)>Math.abs(i)&&(i=n);let r=!!(e.buttons[0]&&e.buttons[0].pressed||e.buttons[5]&&e.buttons[5].pressed||e.buttons[4]&&e.buttons[4].pressed);return{steer:Math.max(-1,Math.min(1,i)),jump:r}}source(t){return new Vu(this,t)}bindTouch(t,e){if(e&&(e.addEventListener("touchstart",o=>{o.preventDefault(),this.touch.jump=!0},{passive:!1}),e.addEventListener("touchend",()=>{this.touch.jump=!1}),e.addEventListener("touchcancel",()=>{this.touch.jump=!1})),this.touch.jump=!1,this._touchEl===t)return;this._touchEl=t;let i=new Map,n=()=>{let o=!1,a=!1;for(let c of i.values())c.side<0?o=!0:a=!0;this.touch.left=o,this.touch.right=a};t.addEventListener("touchstart",o=>{this.touch.active=!0,this.lastDevice="touch";for(let a of o.changedTouches)i.set(a.identifier,{side:a.clientX<innerWidth/2?-1:1,y:a.clientY});n()},{passive:!0}),t.addEventListener("touchmove",o=>{for(let a of o.changedTouches){let c=i.get(a.identifier);c&&c.y-a.clientY>60&&(this.touch.jumpPulse=performance.now(),c.y=a.clientY)}},{passive:!0});let r=o=>{for(let a of o.changedTouches)i.delete(a.identifier);n()};t.addEventListener("touchend",r),t.addEventListener("touchcancel",r)}async enableTilt(){try{return typeof DeviceOrientationEvent<"u"&&DeviceOrientationEvent.requestPermission&&await DeviceOrientationEvent.requestPermission()!=="granted"?!1:(this.tiltBound||(this.tiltBound=!0,window.addEventListener("deviceorientation",t=>{t.gamma!=null&&(this.tilt.gamma=t.gamma,this.tilt.calib&&(this.tilt.zero=t.gamma,this.tilt.calib=!1))})),this.tilt.enabled=!0,this.tilt.calib=!0,!0)}catch{return!1}}disableTilt(){this.tilt.enabled=!1}recenterTilt(){this.tilt.enabled&&(this.tilt.calib=!0)}},Vu=class{constructor(t,e){this.input=t,this.device=e,this.smooth=0,this.out={steer:0,jump:!1},this.lastT=performance.now()}read(){let t=this.input,e=this.device,i=this.out,n=0,r=!1,o=!1;if(e.type==="kb"||e.type==="any"){let l=Rm[e.scheme||"solo"];t.key(l.left)&&(n-=1),t.key(l.right)&&(n+=1),t.key(l.jump)&&(r=!0)}if(e.type==="pad"||e.type==="any"){let l=e.type==="pad"?[e.index]:[0,1,2,3];for(let h of l){let u=t.padState(h);u&&(u.steer&&(n=u.steer,o=!0),r=r||u.jump)}}if((e.type==="touch"||e.type==="any")&&(t.touch.left&&(n-=1),t.touch.right&&(n+=1),(t.touch.jump||t.touch.jumpPulse&&performance.now()-t.touch.jumpPulse<120)&&(r=!0),t.tilt.enabled)){let l=(t.tilt.gamma-t.tilt.zero)/22;Math.abs(l)>.08&&(n=Math.max(-1,Math.min(1,l)),o=!0)}n=Math.max(-1,Math.min(1,n));let a=performance.now(),c=Math.min(.05,(a-this.lastT)/1e3);if(this.lastT=a,o)this.smooth=n;else{let l=n===0?30:22;this.smooth+=(n-this.smooth)*Math.min(1,c*l),Math.abs(this.smooth)<.02&&n===0&&(this.smooth=0)}return i.steer=this.smooth,i.jump=r,i}};var Im="orbfall.v1",Lm=()=>({settings:{master:.8,music:.7,sfx:.9,quality:"auto",camera:"chase",shake:!0,flashes:!0,speedFx:!0,sens:1,name:"",tilt:!1,showFps:!1},best:{},stats:{runs:0,totalDist:0,bestDist:0,bestZone:0,nearTotal:0,wins:0,dailies:0,bestRush:0,bestHardcore:0,shards:0,races:0},skin:"core",unlocked:["core"],daily:null,seenHelp:!1}),bl=class{constructor(){this.data=Lm();try{let t=localStorage.getItem(Im);if(t){let e=JSON.parse(t),i=Lm();this.data=Object.assign(i,e),this.data.settings=Object.assign(i.settings,e.settings||{}),this.data.stats=Object.assign(i.stats,e.stats||{})}}catch{}}get s(){return this.data.settings}write(){try{localStorage.setItem(Im,JSON.stringify(this.data))}catch{}}best(t){return this.data.best[t]||null}record(t,e,i={}){let n=this.data,r=n.stats;r.runs++,r.totalDist+=e.dist,r.bestDist=Math.max(r.bestDist,e.dist),r.bestZone=Math.max(r.bestZone,e.zone+1),r.nearTotal+=e.near||0,r.shards+=e.shards||0,i.win&&r.wins++,i.race&&r.races++,t==="rush"&&(r.bestRush=Math.max(r.bestRush,e.score)),t==="hardcore"&&(r.bestHardcore=Math.max(r.bestHardcore,e.dist)),t==="daily"&&r.dailies++;let o=!1;if(t){let c=n.best[t];(!c||e.score>c.score)&&(n.best[t]={score:e.score,dist:e.dist,zone:e.zone,date:Date.now()},o=!!c||e.score>0)}let a=[];for(let c of Ts)!c.unlock||n.unlocked.includes(c.id)||(r[c.unlock.stat]||0)>=c.unlock.v&&(n.unlocked.push(c.id),a.push(c));return this.write(),{newBest:o,unlocked:a}}dailyGhost(t){let e=this.data.daily;return e&&e.key===t?e:null}setDailyGhost(t,e,i){let n=this.data.daily;return n&&n.key===t&&n.score>=i?!1:(this.data.daily={key:t,score:i,ghost:e},this.write(),!0)}};var Yi=s=>440*Math.pow(2,(s-69)/12),Bm=[[[0,"m"],[8,"M"],[3,"M"],[10,"M"]],[[0,"m"],[5,"m"],[8,"M"],[7,"M"]],[[0,"m"],[10,"M"],[8,"M"],[10,"M"]],[[0,"m"],[3,"M"],[10,"M"],[5,"m"]],[[0,"m"],[8,"M"],[5,"m"],[7,"M"]],[[0,"m"],[7,"m"],[8,"M"],[3,"M"]]],Si=null,vS=[[0,1,2,3,2,1,0,1,0,1,2,3,2,3,2,1],[0,2,1,3,0,2,1,3,0,2,1,3,2,3,1,2],[0,1,2,0,1,2,0,1,2,0,1,2,3,2,1,0],[3,2,1,0,3,2,1,0,3,2,1,0,1,2,3,2],[0,3,1,3,2,3,1,3,0,3,1,3,2,3,4,3]],Dm=[0,3,-2,5,1,-4,7,2,-1,4,-3],xS=[0,3,5,7,10,12,15,17,19,22],zm=s=>s==="m"?[0,3,7,12,15]:[0,4,7,12,16],Ai=(s,t)=>(s%t+t)%t,Lo=class{constructor(t){this.e=t,this.ctx=t.ctx}env(t,e,i,n,r,o=.05){t.gain.setValueAtTime(0,e),t.gain.linearRampToValueAtTime(n,e+i),t.gain.setValueAtTime(n,e+Math.max(i,r-o)),t.gain.exponentialRampToValueAtTime(1e-4,e+r+o)}kick(t,e=1){let i=this.ctx,n=i.createOscillator(),r=i.createGain();n.type="sine",n.frequency.setValueAtTime(155,t),n.frequency.exponentialRampToValueAtTime(46,t+.11),r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(.95*e,t+.003),r.gain.exponentialRampToValueAtTime(1e-4,t+.36),n.connect(r),r.connect(this.e.drums),n.start(t),n.stop(t+.4),this.e.noise(t,.012,.25*e,{type:"highpass",f:2500,dest:this.e.drums}),this.e.noteKick(t)}pump(t,e,i=.62){let n=this.e.pump.gain;n.cancelScheduledValues(t),n.setValueAtTime(1-i,t),n.linearRampToValueAtTime(1,t+e*.55)}snare(t,e=1){this.e.noise(t,.17,.42*e,{type:"bandpass",f:1900,q:.8,dest:this.e.drums,verb:.18}),this.e.osc("triangle",200,t,.09,.3*e,{f1:150,dest:this.e.drums})}clap(t,e=1){for(let i=0;i<3;i++)this.e.noise(t+i*.011,.025,.32*e,{type:"bandpass",f:1400,q:1.6,dest:this.e.drums});this.e.noise(t+.033,.2,.3*e,{type:"bandpass",f:1300,q:1.2,dest:this.e.drums,verb:.35})}hat(t,e=1,i=!1){this.e.noise(t,i?.24:.045,(i?.15:.12)*e,{type:"highpass",f:i?6500:8e3,q:.8,dest:this.e.drums})}crash(t,e=1){this.e.noise(t,1.8,.24*e,{type:"highpass",f:4200,f1:3e3,q:.5,dest:this.e.drums,verb:.6})}perc(t,e=1,i=700){this.e.osc("sine",i,t,.12,.25*e,{f1:i*.55,dest:this.e.drums})}shaker(t,e=1){this.e.noise(t,.06,.06*e,{type:"bandpass",f:6e3,q:1.5,dest:this.e.drums})}bass(t,e,i,n=1,r=1){let o=this.ctx,a=Yi(e),c=o.createBiquadFilter(),l=o.createGain();c.type="lowpass",c.Q.value=6,c.frequency.setValueAtTime(260+1100*n*r,t),c.frequency.exponentialRampToValueAtTime(140,t+Math.max(.05,i));for(let d of[-8,8]){let f=o.createOscillator();f.type="sawtooth",f.frequency.value=a,f.detune.value=d,f.connect(c),f.start(t),f.stop(t+i+.08)}let h=o.createOscillator();h.type="sine",h.frequency.value=a/2;let u=o.createGain();u.gain.value=.7,h.connect(u),u.connect(l),h.start(t),h.stop(t+i+.08),c.connect(l),this.env(l,t,.004,.26*n,i,.04),l.connect(this.e.pump)}pad(t,e,i,n=1,r=1300){let o=this.ctx,a=o.createBiquadFilter(),c=o.createGain();a.type="lowpass",a.Q.value=1.5,a.frequency.setValueAtTime(r*.5,t),a.frequency.linearRampToValueAtTime(r,t+i*.5),a.frequency.linearRampToValueAtTime(r*.6,t+i);for(let h of e)for(let u of[-11,11]){let d=o.createOscillator();d.type="sawtooth",d.frequency.value=Yi(h),d.detune.value=u,d.connect(a),d.start(t),d.stop(t+i+.9)}a.connect(c),c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(.055*n,t+Math.min(.5,i*.3)),c.gain.setValueAtTime(.055*n,t+i),c.gain.exponentialRampToValueAtTime(1e-4,t+i+.8),c.connect(this.e.pump);let l=o.createGain();l.gain.value=.45,c.connect(l),l.connect(this.e.mVerbSend)}arp(t,e,i,n=1){let r=this.ctx,o=r.createGain(),a=r.createBiquadFilter();a.type="lowpass",a.frequency.value=2600,a.Q.value=2;let c=r.createOscillator();c.type="square",c.frequency.value=Yi(e);let l=r.createOscillator();l.type="triangle",l.frequency.value=Yi(e+12),c.connect(a),l.connect(a),a.connect(o),this.env(o,t,.003,.07*n,i*.8,.05),c.start(t),l.start(t),c.stop(t+i+.1),l.stop(t+i+.1),o.connect(this.e.pump);let h=r.createGain();h.gain.value=.5,o.connect(h),h.connect(this.e.delaySend)}lead(t,e,i,n=1){let r=this.ctx,o=r.createGain(),a=r.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(1800,t),a.frequency.linearRampToValueAtTime(3600,t+.08),a.Q.value=3;let c=r.createOscillator(),l=r.createGain();c.frequency.value=5.6,l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(9,t+.25),c.connect(l);for(let d of[-7,7]){let f=r.createOscillator();f.type="sawtooth",f.frequency.value=Yi(e),f.detune.value=d,l.connect(f.detune),f.connect(a),f.start(t),f.stop(t+i+.2)}c.start(t),c.stop(t+i+.2),a.connect(o),this.env(o,t,.01,.075*n,i,.12),o.connect(this.e.musicBus);let h=r.createGain();h.gain.value=.55,o.connect(h),h.connect(this.e.delaySend);let u=r.createGain();u.gain.value=.35,o.connect(u),u.connect(this.e.mVerbSend)}bell(t,e,i,n=1){let r=this.ctx,o=r.createOscillator(),a=r.createOscillator(),c=r.createGain(),l=r.createGain();o.frequency.value=Yi(e),a.frequency.value=Yi(e)*3.5,c.gain.setValueAtTime(Yi(e)*2.2,t),c.gain.exponentialRampToValueAtTime(1,t+i),a.connect(c),c.connect(o.frequency),o.connect(l),l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(.09*n,t+.005),l.gain.exponentialRampToValueAtTime(1e-4,t+i),o.start(t),a.start(t),o.stop(t+i+.05),a.stop(t+i+.05),l.connect(this.e.musicBus);let h=r.createGain();h.gain.value=.4,l.connect(h),h.connect(this.e.delaySend);let u=r.createGain();u.gain.value=.6,l.connect(u),u.connect(this.e.mVerbSend)}sub(t,e,i,n=1){let r=this.ctx,o=r.createOscillator(),a=r.createGain();o.type="sine",o.frequency.value=Yi(e),o.connect(a),this.env(a,t,.03,.22*n,i,.2),a.connect(this.e.pump),o.start(t),o.stop(t+i+.3)}saw(t,e,i,n=1,r=1){let o=this.ctx,a=Yi(e),c=o.createGain(),l=o.createBiquadFilter();l.type="lowpass",l.Q.value=.9;let h=Math.min(9e3,2200+2400*r+a*2);l.frequency.setValueAtTime(h*.35,t),l.frequency.exponentialRampToValueAtTime(h,t+.025),l.frequency.exponentialRampToValueAtTime(h*.55,t+Math.max(.08,i));let u=t+i+.3,d=null;if(i>.3){let S=o.createOscillator();S.frequency.value=5.2,d=o.createGain(),d.gain.setValueAtTime(0,t+.18),d.gain.linearRampToValueAtTime(14,t+.45),S.connect(d),S.start(t),S.stop(u)}let f=[-21,-12,-5,5,12,21],m=[-.75,-.45,-.15,.15,.45,.75];for(let S=0;S<f.length;S++){let _=o.createOscillator();if(_.type="sawtooth",_.frequency.value=a,_.detune.value=f[S],d&&d.connect(_.detune),o.createStereoPanner){let w=o.createStereoPanner();w.pan.value=m[S],_.connect(w),w.connect(l)}else _.connect(l);_.start(t),_.stop(u)}let v=o.createOscillator(),p=o.createGain();v.type="square",v.frequency.value=a/2,p.gain.value=.35,v.connect(p),p.connect(l),v.start(t),v.stop(u),l.connect(c),this.env(c,t,.006,.034*n,i,.16),c.connect(this.e.musicBus);let g=o.createGain();g.gain.value=.3,c.connect(g),g.connect(this.e.delaySend);let x=o.createGain();x.gain.value=.4,c.connect(x),x.connect(this.e.mVerbSend)}pluck(t,e,i,n=1,r=0){let o=this.ctx,a=Yi(e),c=o.createGain(),l=o.createBiquadFilter();l.type="lowpass",l.Q.value=5,l.frequency.setValueAtTime(Math.min(12e3,a*7),t),l.frequency.exponentialRampToValueAtTime(Math.max(300,a*1.1),t+.14);let h=o.createOscillator(),u=o.createOscillator();h.type="sawtooth",h.frequency.value=a,h.detune.value=-6,u.type="square",u.frequency.value=a,u.detune.value=6,h.connect(l),u.connect(l);let d=l;if(r&&o.createStereoPanner){let v=o.createStereoPanner();v.pan.value=r,l.connect(v),d=v}d.connect(c);let f=Math.max(.09,i*1.6);c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(.055*n,t+.003),c.gain.exponentialRampToValueAtTime(1e-4,t+f),h.start(t),u.start(t),h.stop(t+f+.05),u.stop(t+f+.05),c.connect(this.e.pump);let m=o.createGain();m.gain.value=.42,c.connect(m),m.connect(this.e.delaySend)}riser(t,e,i=1){let n=this.ctx,r=n.createBufferSource(),o=n.createBiquadFilter(),a=n.createGain();r.buffer=this.e.noiseBuf,r.loop=!0,o.type="bandpass",o.Q.value=2.5,o.frequency.setValueAtTime(350,t),o.frequency.exponentialRampToValueAtTime(7500,t+e),a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(.2*i,t+e),a.gain.linearRampToValueAtTime(0,t+e+.04),r.connect(o),o.connect(a),a.connect(this.e.musicBus);let c=n.createGain();c.gain.value=.5,a.connect(c),c.connect(this.e.mVerbSend),r.start(t),r.stop(t+e+.1);let l=n.createOscillator(),h=n.createBiquadFilter(),u=n.createGain();l.type="sawtooth",l.frequency.setValueAtTime(110,t),l.frequency.exponentialRampToValueAtTime(880,t+e),h.type="lowpass",h.frequency.setValueAtTime(400,t),h.frequency.exponentialRampToValueAtTime(5e3,t+e),u.gain.setValueAtTime(1e-4,t),u.gain.exponentialRampToValueAtTime(.03*i,t+e),u.gain.linearRampToValueAtTime(0,t+e+.03),l.connect(h),h.connect(u),u.connect(this.e.musicBus),l.start(t),l.stop(t+e+.05)}impact(t,e=1){let i=this.ctx,n=i.createOscillator(),r=i.createGain();n.type="sine",n.frequency.setValueAtTime(110,t),n.frequency.exponentialRampToValueAtTime(32,t+.7),r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(.7*e,t+.004),r.gain.exponentialRampToValueAtTime(1e-4,t+1.3),n.connect(r),r.connect(this.e.drums),n.start(t),n.stop(t+1.35),this.e.noise(t,.9,.3*e,{type:"lowpass",f:2400,f1:180,q:.7,dest:this.e.drums,verb:.7})}},yS=[0,2,3,5,7,8,10],Rn=s=>yS[Ai(s,7)]+12*Math.floor(s/7),Io=(s,t,e)=>{for(;s<t;)s+=12;for(;s>e;)s-=12;return s},Nm=[[0,5,2,6],[0,6,5,6],[0,3,5,6],[5,6,0,0],[0,5,3,6],[5,3,0,6]],Fm=[[0,4,3],[3,4,3],[6,5,2],[8,4,2],[10,2,2],[12,4,2],[14,7,2]],_S=[[0,7,3],[3,6,3],[6,4,4],[10,2,2],[12,4,4]],SS=[[0,7,2],[2,6,2],[4,4,2],[6,2,2],[8,1,2],[10,2,2],[12,4,4]],MS=[[0,9,6],[6,7,2],[8,6,4],[12,4,4]],bS=[[0,4,3],[3,5,3],[6,6,2],[8,7,8]],Om=[[0,2,4,7,4,2,0,2,0,2,4,7,9,7,4,2],[7,4,2,4,7,4,2,4,9,7,4,2,7,4,2,0],[0,4,7,4,2,4,7,9,0,4,7,4,2,4,9,7]],Um=[[Si,0,0,12,Si,0,0,0,Si,0,0,12,Si,0,7,12],[Si,0,12,0,Si,0,12,0,Si,0,12,0,Si,12,0,12],[Si,Si,0,0,Si,0,0,12,Si,Si,0,0,Si,0,12,7]],Hu=class{constructor(t,{seed:e=1,zone:i=0}={}){this.i=new Lo(t),this.bpm=140,this.seed=e,this.intensity=1,this.k0=0,this.pending=null,this.lastK=-1e9,this.fillFrom=1e9,this.fillUntil=-1e9,this.cfg=this.makeCfg(i)}makeCfg(t){let e=new ni(yi(`music:${this.seed}:${t}`));return{key:t<Dm.length?Dm[t]:e.int(-5,6),prog:Nm[t===0?0:e.int(0,Nm.length-1)],arp:Om[t===0?0:e.int(0,Om.length-1)],bass:Um[t===0?0:e.int(0,Um.length-1)],perc:e.int(0,2)}}setZone(t,e){let i=this.makeCfg(t);e?this.cfg=i:this.pending=i}fill(){this.fillFrom=this.lastK+1,this.fillUntil=this.lastK+40}chord(t,e,i){return[0,2,4].map(n=>Io(45+this.cfg.key+Rn(t+n),e,i)).sort((n,r)=>n-r)}countIn(t,e,i){let n=this.i,r=1/i,o=this.cfg.prog[0],a=45+this.cfg.key;t===-24&&(n.riser(e,r*6,.85),n.pad(e,this.chord(o,55,67),r*6,.9,900),n.sub(e,Io(a+Rn(o),36,47),r*6,.7)),t<-8&&Ai(t,4)===0&&(n.kick(e,.5+(t+24)*.015),n.pump(e,r,.4)),t>=-8&&n.snare(e,.2+(t+8)*.05),t>=-16&&Ai(t,2)===0&&n.hat(e,.35+(t+16)*.02)}step(t,e,i){if(this.lastK=t,t<0){this.countIn(t,e,i);return}let n=this.i,r=.25/i,o=1/i;this.pending&&Ai(t-this.k0,4)===0&&(this.cfg=this.pending,this.pending=null,this.k0=t,this.fillUntil=-1e9);let a=t-this.k0,c=Ai(a,16),l=Math.floor(a/16),h=this.cfg,u=this.intensity,d=Ai(l,24),f=d<8?"A":d<16?"B":d<20?"BRK":"A2",m=f==="BRK",v=Ai(l,8),p=h.prog[Math.floor(v/2)],g=45+h.key,x=t>=this.fillFrom&&t<this.fillUntil;a===0?(n.crash(e,1),n.impact(e,1)):c===0&&(d===0||d===8)?n.crash(e,.65):c===0&&d===20&&(n.crash(e,1),n.impact(e,.8)),!m&&c%4===0&&(n.kick(e,1),n.pump(e,o)),!m&&(c===4||c===12)&&(n.clap(e,.8),n.snare(e,.4)),m?(c%2===0&&n.shaker(e,.9),d===18&&c===0&&n.riser(e,o*8,1),d===19&&(c%4===0&&(n.kick(e,.75),n.pump(e,o,.4)),(c>=8||c%2===0)&&n.snare(e,.25+c*.045))):(c%4===2?n.hat(e,u>=2?.7:.62,u>=2):c%2===1&&n.hat(e,.32+(u>=3?.1:0)),u>=2&&[3,7,11,14].includes(c)&&n.perc(e,.42,h.perc===0?620:h.perc===1?880:440),u>=3&&n.shaker(e,c%2?.8:.5)),x?n.snare(e,Math.min(.95,.3+(t-this.fillFrom)*.04)):!m&&(d===7||d===23)&&c>=8&&c%2===0&&n.snare(e,.3+(c-8)*.07);let S=Io(g+Rn(p),36,47);if(m)c===0&&n.sub(e,S,o*4,.95);else{let P=h.bass[c];P!=null&&n.bass(e,S+P,r*.9,.8+(c%4===2?.15:0),u>=3?1.3:1)}c===0&&v%2===0&&n.pad(e,this.chord(p,55,67),o*8,m?1.35:u>=2?.95:.8,m?1600:u>=3?1900:1400);let _=Io(g+Rn(p),67,78);n.pluck(e,_+Rn(p+h.arp[c])-Rn(p),r,m?.85:.62,c%2?.35:-.35);let w=Io(g+Rn(p),64,75),E=P=>w+Rn(p+P)-Rn(p),y=v===7?SS:v%2===0?Fm:_S,M=null;if(f==="A"||f==="A2"?M=y:f==="B"?M=u>=2?v%2===0?MS:bS:y:v%2===0&&(M=Fm),M)for(let[P,A,I]of M){if(P!==c)continue;let F=I*r*.92;if(m){n.bell(e,E(A),Math.min(1.4,F*2.2),.75);continue}n.saw(e,E(A),F,1,u>=3?1.25:1),(u>=3||f==="A2")&&n.saw(e,E(A+2),F,.45,.8)}}},TS=[{step:0,t:2,len:3},{step:3,t:3,len:3},{step:6,t:4,len:2},{step:8,t:3,len:4},{step:12,t:2,len:4},{step:16,t:1,len:3},{step:19,t:2,len:3},{step:22,t:0,len:2},{step:24,t:1,len:8}],Gu=class{constructor(t){this.i=new Lo(t),this.bpm=96,this.r=new ni(77),this.motif=TS}step(t,e,i){let n=this.i,r=Ai(t,16),o=Math.floor(t/16),a=.25/i,c=1/i,l=Bm[0],h=Ai(o,32),u=l[Math.floor(Ai(o,8)/2)],d=45+u[0],f=zm(u[1]),m=h<4?0:h<12?1:h<28?2:1;if(r===0&&o%2===0&&n.pad(e,[d+12+f[0],d+12+f[1],d+12+f[2],d+24+f[1]],c*8,1.1,m>=2?1500:1e3),r===0&&o%2===0&&n.sub(e,d-12,c*8,.9),m>=1&&r%2===0&&n.arp(e,d+24+f[vS[2][r]%4],a*2,.55),m>=1&&(r===0||r===8||m>=2&&r===10)&&(n.kick(e,.7),n.pump(e,c,.45)),m>=1&&r%4===2&&n.hat(e,.4),m>=2&&(r===4||r===12)&&n.clap(e,.55),m>=2&&r%2===1&&n.hat(e,.22),m>=2&&h>=16){let v=Ai(t,32);for(let p of this.motif)p.step===v&&n.bell(e,d+24+f[p.t],Math.min(1.5,p.len*a*2),.9)}m>=1&&[0,3,6,10,12].includes(r)&&n.bass(e,d-12+(r===6?12:0),a*1.5,.5,.6)}},Wu=class{constructor(t,{seed:e=3}={}){this.i=new Lo(t),this.bpm=70,this.r=new ni(yi("zen"+e))}step(t,e,i){if(t<0)return;let n=this.i,r=Ai(t,16),o=Math.floor(t/16),a=1/i,l=Bm[3][Math.floor(Ai(o,8)/2)],h=45+l[0],u=zm(l[1]);r===0&&o%2===0&&n.pad(e,[h+12+u[0],h+12+u[2],h+24+u[1]],a*8,1.2,900),r===0&&n.sub(e,h-12,a*4,.7),r%2===0&&this.r.chance(.32)&&n.bell(e,h+24+xS[this.r.int(0,7)],2.2,.7),r%4===2&&n.shaker(e,.8),r===0&&o%4===0&&n.kick(e,.35)}},km={game:Hu,menu:Gu,zen:Wu},Tl=class{constructor(t){this.e=t,this.song=null,this.kind=null,this.anchor={pos:0,time:0,rate:0},this.next=null,this.free=!1}play(t,e={}){let i=this.e;if(!i.ready){this.pendingKind=[t,e];return}let n=i.now;this.kind===t&&t==="menu"&&this.song||(i.musicBus.gain.cancelScheduledValues(n),i.musicBus.gain.setTargetAtTime(0,n,.06),i.musicBus.gain.setTargetAtTime(1,n+.3,.05),this.kind=t,this.song=t&&km[t]?new km[t](i,e):null,this.song&&(i.delay.delayTime.setValueAtTime(.75*60/this.song.bpm,n),this.free=t==="menu"||e.free,this.free?(this.anchor={pos:0,time:n+.32,rate:this.song.bpm/60},this.next=0):(this.anchor={pos:0,time:n,rate:0},this.next=null),this.clearFilter()))}stop(){this.play(null)}setClock(t,e){if(!this.e.ready||!this.song||this.free)return;let i=this.e.now,n=this.anchor,r=n.pos+(i-n.time)*n.rate;(Math.abs(e-n.rate)>1e-6||Math.abs(r-t)>.08)&&(this.anchor={pos:t,time:i,rate:e},(this.next==null||Math.abs(r-t)>.5)&&(this.next=Math.ceil(t*4-1e-6)))}tick(){let t=this.e;if(!t.ready||!this.song)return;let e=this.anchor;if(e.rate<=0||this.next==null)return;let i=t.now,n=e.pos+(i-e.time)*e.rate,r=n+.13*e.rate,o=0;for(;this.next/4<r&&o++<64;){let a=this.next/4;if(a>=n-.02){let c=Math.max(i,e.time+(a-e.pos)/e.rate);try{this.song.step(this.next,c,e.rate)}catch{}}this.next++}}setIntensity(t){this.song&&"intensity"in this.song&&(this.song.intensity=t)}zone(t){this.song&&this.song.setZone&&this.song.setZone(t,!1)}fill(){this.song&&this.song.fill&&this.song.fill()}duck(t,e=320){if(!this.e.ready)return;let i=this.e.now,n=this.e.musicLP.frequency;n.cancelScheduledValues(i),n.setValueAtTime(n.value,i),n.exponentialRampToValueAtTime(t?e:2e4,i+(t?.6:.4))}clearFilter(){if(this.e.ready){let t=this.e.musicLP.frequency;t.cancelScheduledValues(this.e.now),t.setValueAtTime(2e4,this.e.now)}}};var ri=s=>440*Math.pow(2,(s-69)/12);function Vm(s,t,e){let i=Math.floor(s.sampleRate*t),n=s.createBuffer(2,i,s.sampleRate);for(let r=0;r<2;r++){let o=n.getChannelData(r);for(let a=0;a<i;a++)o[a]=(Math.random()*2-1)*Math.pow(1-a/i,e)}return n}function ES(s){let e=new Float32Array(1024);for(let i=0;i<1024;i++){let n=i/1023*2-1;e[i]=(1+s)*n/(1+s*Math.abs(n))}return e}var El=class{constructor(){this.ctx=null,this.ready=!1,this.vol={master:.8,music:.7,sfx:.9},this.pulse=0,this.kicks=[],this.lastHover=0}init(t){if(this.ctx)return this.ctx.state==="suspended"&&this.ctx.resume&&this.ctx.resume(),!0;let e=typeof window<"u"&&(window.AudioContext||window.webkitAudioContext);if(!t&&!e)return!1;let i;try{i=t||new e({latencyHint:"interactive"})}catch{return!1}this.ctx=i;let n=a=>{let c=i.createGain();return c.gain.value=a,c};this.out=n(this.vol.master),this.comp=i.createDynamicsCompressor(),this.comp.threshold.value=-9,this.comp.knee.value=5,this.comp.ratio.value=10,this.comp.attack.value=.003,this.comp.release.value=.14,this.out.connect(this.comp),this.comp.connect(i.destination),this.musicVol=n(this.vol.music),this.musicVol.connect(this.out),this.musicLP=i.createBiquadFilter(),this.musicLP.type="lowpass",this.musicLP.frequency.value=2e4,this.musicLP.Q.value=.8,this.musicLP.connect(this.musicVol),this.musicBus=n(1),this.musicBus.connect(this.musicLP),this.pump=n(1),this.pump.connect(this.musicBus),this.drums=n(1),this.drums.connect(this.musicBus),this.mVerb=i.createConvolver(),this.mVerb.buffer=Vm(i,2.6,2.4),this.mVerbSend=n(1),this.mVerbSend.connect(this.mVerb),this.mVerbOut=n(.32),this.mVerb.connect(this.mVerbOut),this.mVerbOut.connect(this.musicBus),this.delay=i.createDelay(2),this.delay.delayTime.value=.32,this.delayFb=n(.36),this.delayLP=i.createBiquadFilter(),this.delayLP.type="lowpass",this.delayLP.frequency.value=2600,this.delaySend=n(1),this.delaySend.connect(this.delay),this.delay.connect(this.delayLP),this.delayLP.connect(this.delayFb),this.delayFb.connect(this.delay),this.delayOut=n(.42),this.delayLP.connect(this.delayOut),this.delayOut.connect(this.pump),this.sfxVol=n(this.vol.sfx),this.sfxVol.connect(this.out),this.sVerb=i.createConvolver(),this.sVerb.buffer=Vm(i,1.4,3),this.sVerbSend=n(1),this.sVerbSend.connect(this.sVerb),this.sVerbOut=n(.4),this.sVerb.connect(this.sVerbOut),this.sVerbOut.connect(this.sfxVol);let r=i.sampleRate*2;this.noiseBuf=i.createBuffer(1,r,i.sampleRate);let o=this.noiseBuf.getChannelData(0);for(let a=0;a<r;a++)o[a]=Math.random()*2-1;this.dist=i.createWaveShaper(),this.dist.curve=ES(18),this.dist.oversample="2x",this.distOut=n(.5),this.dist.connect(this.distOut),this.distOut.connect(this.sfxVol),this.beds={};for(let[a,c,l,h]of[["roll","bandpass",220,1.2],["wind","bandpass",900,.6],["air","highpass",2500,.5]]){let u=i.createBufferSource();u.buffer=this.noiseBuf,u.loop=!0;let d=i.createBiquadFilter();d.type=c,d.frequency.value=l,d.Q.value=h;let f=n(0);u.connect(d),d.connect(f),f.connect(this.sfxVol),u.start(),this.beds[a]={src:u,flt:d,g:f}}return this.hum=i.createOscillator(),this.hum.type="sawtooth",this.hum.frequency.value=55,this.humF=i.createBiquadFilter(),this.humF.type="lowpass",this.humF.frequency.value=180,this.humG=n(0),this.hum.connect(this.humF),this.humF.connect(this.humG),this.humG.connect(this.sfxVol),this.hum.start(),this.music=new Tl(this),this.ready=!0,t||(this.timer=setInterval(()=>this.music.tick(),25),document.addEventListener("visibilitychange",()=>{document.hidden?this.ctx.suspend&&this.ctx.suspend():this.ctx.resume&&this.ctx.resume()})),!0}get now(){return this.ctx?this.ctx.currentTime:0}setVolumes(t){if(Object.assign(this.vol,t),!this.ready)return;let e=this.now;this.out.gain.setTargetAtTime(this.vol.master,e,.03),this.musicVol.gain.setTargetAtTime(this.vol.music,e,.03),this.sfxVol.gain.setTargetAtTime(this.vol.sfx,e,.03)}noteKick(t){this.kicks.push(t),this.kicks.length>8&&this.kicks.shift()}updatePulse(){if(!this.ready)return 0;let t=this.now,e=-1;for(let i of this.kicks)i<=t&&(e=Math.max(e,i));return this.pulse=e<0?0:Math.exp(-(t-e)*7),this.pulse}osc(t,e,i,n,r,{a:o=.005,dest:a=this.sfxVol,f1:c=null,curve:l="exp",detune:h=0,verb:u=0}={}){let d=this.ctx,f=d.createOscillator(),m=d.createGain();if(f.type=t,f.frequency.setValueAtTime(e,i),f.detune.value=h,c!=null&&(l==="exp"?f.frequency.exponentialRampToValueAtTime(Math.max(1,c),i+n):f.frequency.linearRampToValueAtTime(c,i+n)),m.gain.setValueAtTime(0,i),m.gain.linearRampToValueAtTime(r,i+o),m.gain.exponentialRampToValueAtTime(1e-4,i+n),f.connect(m),m.connect(a),u){let v=d.createGain();v.gain.value=u,m.connect(v),v.connect(a===this.sfxVol||a===this.dist?this.sVerbSend:this.mVerbSend)}return f.start(i),f.stop(i+n+.05),{o:f,g:m}}noise(t,e,i,{type:n="bandpass",f:r=1e3,f1:o=null,q:a=1,a:c=.004,dest:l=this.sfxVol,verb:h=0,pan:u=0}={}){let d=this.ctx,f=d.createBufferSource(),m=d.createBiquadFilter(),v=d.createGain();f.buffer=this.noiseBuf,m.type=n,m.frequency.setValueAtTime(r,t),m.Q.value=a,o!=null&&m.frequency.exponentialRampToValueAtTime(Math.max(20,o),t+e),v.gain.setValueAtTime(0,t),v.gain.linearRampToValueAtTime(i,t+c),v.gain.exponentialRampToValueAtTime(1e-4,t+e),f.connect(m),m.connect(v);let p=v;if(u&&d.createStereoPanner){let g=d.createStereoPanner();g.pan.value=u,v.connect(g),p=g}if(p.connect(l),h){let g=d.createGain();g.gain.value=h,p.connect(g),g.connect(l===this.sfxVol||l===this.dist?this.sVerbSend:this.mVerbSend)}return f.start(t,Math.random()*1.5),f.stop(t+e+.05),{src:f,flt:m,g:v}}play(t,e={}){if(!this.ready||this.ctx.state!=="running"&&!this.offline)return;let i=this.now+.004,n=this["sfx_"+t];n&&n.call(this,i,e)}sfx_jump(t){this.osc("sine",260,t,.16,.32,{f1:720}),this.osc("triangle",520,t,.1,.12,{f1:1300}),this.noise(t,.08,.12,{type:"highpass",f:3e3})}sfx_pad(t){this.osc("triangle",180,t,.45,.35,{f1:980}),this.osc("sine",360,t+.02,.4,.15,{f1:1960,verb:.3}),this.noise(t,.3,.12,{type:"bandpass",f:800,f1:5e3,q:2})}sfx_land(t,{impact:e=6}={}){let i=Math.min(1,e/16);this.osc("sine",140,t,.18,.25+i*.45,{f1:42}),this.noise(t,.12+i*.1,.12+i*.3,{type:"lowpass",f:900+i*1500,q:.7})}sfx_boost(t){this.osc("sawtooth",120,t,.5,.12,{f1:520}),this.noise(t,.55,.28,{type:"bandpass",f:400,f1:4e3,q:1.5}),this.osc("square",880,t+.03,.12,.05,{f1:1760})}sfx_bump(t,{v:e=10}={}){let i=Math.min(1,e/20);this.osc("sine",90,t,.22,.35+i*.35,{f1:40}),this.noise(t,.15,.25+i*.2,{type:"lowpass",f:1400,q:1}),this.osc("square",60,t,.08,.1,{f1:35,dest:this.dist})}sfx_crash(t,{big:e=1}={}){let i=this.noise(t,1.3,.9*e,{type:"lowpass",f:7e3,f1:160,q:.9,dest:this.dist,verb:.6});this.noise(t,.35,.6*e,{type:"bandpass",f:1800,f1:400,q:.8}),this.osc("sine",120,t,.9,.9*e,{f1:26}),this.osc("triangle",70,t,.4,.35*e,{f1:30,dest:this.dist}),this.osc("square",1240,t+.01,.6,.05,{f1:1180,verb:.8}),this.osc("square",1673,t+.01,.5,.035,{f1:1600,verb:.8});for(let n=0;n<7;n++)this.noise(t+.08+Math.random()*.6,.06,.08+Math.random()*.08,{type:"bandpass",f:2500+Math.random()*4e3,q:6,pan:Math.random()*1.6-.8});return i}sfx_smash(t){this.noise(t,.5,.6,{type:"lowpass",f:5e3,f1:300,dest:this.dist,verb:.3}),this.osc("sine",160,t,.35,.6,{f1:40});for(let e=0;e<4;e++)this.noise(t+.05+Math.random()*.25,.05,.1,{type:"bandpass",f:3e3+Math.random()*3e3,q:5})}sfx_shield(t){this.noise(t,.6,.35,{type:"highpass",f:2e3,f1:8e3,q:.7,verb:.5}),this.osc("sine",1600,t,.5,.2,{f1:300,verb:.5}),this.osc("triangle",2400,t,.3,.1,{f1:600})}sfx_near(t,{side:e=0,combo:i=1}={}){this.noise(t,.35,.32,{type:"bandpass",f:600,f1:3800,q:2.5,pan:e*.8,a:.05}),this.osc("sine",ri(84+Math.min(12,i)),t+.04,.12,.08)}sfx_shard(t,{combo:e=0}={}){let i=81+e%12;this.osc("sine",ri(i),t,.22,.16,{verb:.3}),this.osc("sine",ri(i+7),t+.045,.25,.12,{verb:.3}),this.osc("triangle",ri(i+12),t+.09,.2,.05)}sfx_power(t,{type:e}={}){let i={shield:72,magnet:74,overdrive:67,slowmo:64,time:76}[e]||72;[0,4,7,12,16].forEach((n,r)=>this.osc("sawtooth",ri(i+n),t+r*.035,.35,.06,{verb:.4})),this.noise(t,.5,.15,{type:"highpass",f:4e3,f1:9e3,q:.5,verb:.4})}sfx_overdrive(t){this.osc("sawtooth",55,t,1.2,.3,{f1:220,dest:this.dist}),this.noise(t,1,.3,{type:"bandpass",f:200,f1:3e3,q:1.2})}sfx_slowmo(t){this.osc("sine",600,t,1,.3,{f1:90,verb:.6}),this.noise(t,.9,.2,{type:"lowpass",f:3e3,f1:200,q:1})}sfx_fall(t){this.osc("sine",900,t,1.6,.22,{f1:90,curve:"exp",verb:.5}),this.noise(t,1.6,.25,{type:"bandpass",f:1200,f1:200,q:1.2})}sfx_gate(t,{big:e=1}={}){this.noise(t,1.8,.45*e,{type:"highpass",f:6e3,f1:2500,q:.4,verb:.9}),this.osc("sine",80,t,.8,.6*e,{f1:30}),this.noise(t,.6,.4,{type:"bandpass",f:300,f1:3e3,q:1}),[0,7,12,19].forEach((i,n)=>this.osc("triangle",ri(69+i),t+.02+n*.05,.9,.05,{verb:.8}))}sfx_checkpoint(t){this.osc("sine",ri(81),t,.25,.2,{verb:.4}),this.osc("sine",ri(88),t+.1,.4,.2,{verb:.4})}sfx_riser(t,{dur:e=2}={}){let i=this.noise(t,e+.1,1e-4,{type:"bandpass",f:300,f1:7e3,q:2.2});i.g.gain.cancelScheduledValues(t),i.g.gain.setValueAtTime(1e-4,t),i.g.gain.exponentialRampToValueAtTime(.28,t+e),i.g.gain.linearRampToValueAtTime(0,t+e+.08);let n=this.osc("sawtooth",110,t,e+.1,1e-4,{f1:880,dest:this.sfxVol});n.g.gain.cancelScheduledValues(t),n.g.gain.setValueAtTime(1e-4,t),n.g.gain.exponentialRampToValueAtTime(.06,t+e),n.g.gain.linearRampToValueAtTime(0,t+e+.08)}sfx_count(t,{n:e=3}={}){e>0?(this.osc("square",ri(69),t,.18,.12),this.osc("sine",ri(81),t,.2,.12)):(this.osc("square",ri(81),t,.5,.14,{verb:.4}),this.osc("sine",ri(93),t,.6,.12,{verb:.4}),this.noise(t,.4,.2,{type:"highpass",f:5e3}))}sfx_thunder(t,{vol:e=1}={}){this.noise(t,2.8,.55*e,{type:"lowpass",f:400,f1:60,q:.7,a:.08,verb:.6}),this.noise(t,.4,.3*e,{type:"lowpass",f:1800,f1:200,q:.5}),this.osc("sine",48,t,2,.35*e,{f1:30,a:.05})}sfx_combo(t,{level:e=1}={}){let i=72+Math.min(e,10)*2;this.osc("square",ri(i),t,.12,.07),this.osc("square",ri(i+12),t+.06,.16,.06,{verb:.3})}sfx_finish(t){[0,4,7,11,14,19].forEach((e,i)=>this.osc("sawtooth",ri(64+e),t+i*.07,1.2,.05,{verb:.7})),this.noise(t,1.5,.3,{type:"highpass",f:5e3,f1:3e3,verb:.8})}sfx_ui_hover(t){t-this.lastHover<.04||(this.lastHover=t,this.osc("sine",2100,t,.035,.05))}sfx_ui_select(t){this.osc("square",880,t,.06,.06),this.osc("square",1320,t+.05,.09,.06),this.noise(t,.05,.05,{type:"highpass",f:6e3})}sfx_ui_back(t){this.osc("square",660,t,.06,.05),this.osc("square",440,t+.05,.09,.05)}sfx_ui_toggle(t){this.osc("triangle",1500,t,.05,.07)}sfx_unlock(t){[0,7,12,16,19,24].forEach((e,i)=>this.osc("triangle",ri(72+e),t+i*.06,.6,.07,{verb:.7}))}beds_update(t){if(!this.ready)return;let e=this.now,i=this.beds,n=t?t.v:0,r=t&&t.grounded&&t.alive?Math.min(1,n/60):0;i.roll.g.gain.setTargetAtTime(r*.22,e,.05),i.roll.flt.frequency.setTargetAtTime(160+n*9,e,.05);let o=t&&t.alive?Math.min(1,(n/80)**2):0;i.wind.g.gain.setTargetAtTime(o*.18+(t&&!t.grounded&&t.alive?.05:0),e,.1),i.wind.flt.frequency.setTargetAtTime(500+n*18,e,.1),i.air.g.gain.setTargetAtTime(t&&!t.grounded&&t.alive?.06:0,e,.08),this.humG.gain.setTargetAtTime(t&&t.alive&&(t.overdrive||t.boost)?.06:0,e,.05),this.hum.frequency.setTargetAtTime(40+n*.8,e,.1)}silenceBeds(){this.ready&&this.beds_update(null)}};function D(s,t,...e){let i=document.createElement(s);if(t)for(let n in t){let r=t[n];r==null||r===!1||(n==="class"?i.className=r:n==="style"&&typeof r=="object"?Object.assign(i.style,r):n==="html"?i.innerHTML=r:n.startsWith("on")?i.addEventListener(n.slice(2),r):n.startsWith("--")?i.style.setProperty(n,r):i.setAttribute(n,r===!0?"":r))}for(let n of e.flat(1/0))n!=null&&n!==!1&&i.append(n.nodeType?n:document.createTextNode(String(n)));return i}var Me=s=>Math.floor(s).toLocaleString("en-US"),Do=s=>s+(s%10===1&&s%100!==11?"ST":s%10===2&&s%100!==12?"ND":s%10===3&&s%100!==13?"RD":"TH"),wl=s=>{s=Math.max(0,s);let t=Math.floor(s/60),e=s-t*60;return`${t}:${e<10?"0":""}${e.toFixed(2)}`};function Ci(s,t){t=String(t),s._t!==t&&(s._t=t,s.textContent=t)}var wS={endless:'<path d="M4 12c0-3 2-5 4.5-5S13 12 15.5 12 20 9 20 12s-2 5-4.5 5S11 12 8.5 12 4 15 4 12z"/>',rush:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',hardcore:'<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/><path d="M9 10l6 6M15 10l-6 6"/>',time:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',zen:'<path d="M12 21c5-3 8-7 8-11a8 8 0 0 0-16 0c0 4 3 8 8 11z"/><circle cx="12" cy="10" r="2"/>',daily:'<rect x="3" y="5" width="18" height="16"/><path d="M3 10h18M8 3v4M16 3v4"/>',race:'<path d="M5 21V4h11l-2 4 2 4H5"/>',play:'<path d="M7 4l13 8-13 8z"/>',versus:'<path d="M4 5l6 14M10 5 4 19M14 5h6l-6 14h6"/>',garage:'<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c3 3 3 13 0 16"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7M12 17h.01"/>',online:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',split:'<rect x="3" y="4" width="18" height="16"/><path d="M12 4v16M3 12h18"/>',bot:'<rect x="5" y="8" width="14" height="11"/><path d="M12 4v4M9 13h.01M15 13h.01"/>',back:'<path d="M15 5l-7 7 7 7"/>',exit:'<path d="M10 4H4v16h6M14 8l4 4-4 4M18 12H9"/>',retry:'<path d="M4 4v6h6"/><path d="M5 15a8 8 0 1 0 2-8L4 10"/>'};function Al(s){let t=document.createElementNS("http://www.w3.org/2000/svg","svg");return t.setAttribute("viewBox","0 0 24 24"),t.setAttribute("class","ic"),t.setAttribute("fill","none"),t.setAttribute("stroke","currentColor"),t.setAttribute("stroke-width","1.8"),t.setAttribute("stroke-linejoin","round"),t.setAttribute("stroke-linecap","round"),t.innerHTML=wS[s]||"",t}var Pn=new L,AS=".btn:not([disabled]), .card, .skin, .seg button, input, .code",Cl=class{constructor(t){this.app=t,this.root=D("div",{class:"of-root"}),this.bg=D("div",{class:"of-layer"},D("div",{class:"of-vignette"}),D("div",{class:"of-scan"})),this.hudLayer=D("div",{class:"of-layer"}),this.fxLayer=D("div",{class:"of-layer"}),this.scrLayer=D("div",{class:"of-layer"}),this.toasts=D("div",{class:"toasts"}),this.fps=D("div",{class:"fps of-hidden"}),this.root.append(this.bg,this.hudLayer,this.fxLayer,this.scrLayer,this.toasts,this.fps),document.body.append(this.root),this.cur=null,this.curName=null,this.stack=[],this.views=[],this.accent="#39ff88",this.sel={mode:"endless",rivals:0,skill:"pro",rules:"arcade",format:3e3,bots:3,botSkill:"pro",fill:0},this.joined=[],this.isTouch=matchMedia("(pointer: coarse)").matches,document.documentElement.classList.toggle("touchmode",this.isTouch),this.app.input.on(e=>this.onInput(e)),this.fpsT=0,this.fpsN=0}get save(){return this.app.save}sfx(t){this.app.audio.play(t)}show(t,e={}){let i=this["scr_"+t];if(!i)return;if(this.cur&&!e.keep){let r=this.cur;r.classList.remove("on"),setTimeout(()=>r.remove(),420)}e.push&&this.curName&&this.stack.push(this.curName);let n=D("div",{class:`screen s-${t}`});return i.call(this,n,e),this.scrLayer.append(n),this.cur=n,this.curName=t,requestAnimationFrame(()=>requestAnimationFrame(()=>n.classList.add("on"))),this.bg.classList.toggle("of-hidden",!!e.noBg),setTimeout(()=>{this.cur===n&&!e.noFocus&&this.focusFirst()},60),this.wireSounds(n),n}back(){if(this.curName==="lobby"){this.app.leaveRoom();return}let t=this.stack.pop();t&&(this.sfx("ui_back"),this.show(t))}hideScreens(){if(this.cur){let t=this.cur;t.classList.remove("on"),setTimeout(()=>t.remove(),420)}this.cur=null,this.curName=null,this.bg.classList.add("of-hidden")}wireSounds(t){t.querySelectorAll(".btn, .card, .skin, .seg button").forEach(e=>{e.addEventListener("mouseenter",()=>{this.sfx("ui_hover")}),e.addEventListener("focus",()=>{this.navFocus&&this.sfx("ui_hover")})})}focusFirst(){if(!this.cur)return;let t=this.cur.querySelector("[data-autofocus]")||this.cur.querySelector(".card.sel")||this.cur.querySelector(".btn.primary, .btn, .card");t&&!this.isTouch&&t.focus({preventScroll:!0})}btn(t,e,i={}){let n=D("button",{class:"btn"+(i.primary?" primary":"")+(i.small?" small":"")+(i.ghost?" ghost":""),disabled:i.disabled,"data-autofocus":i.autofocus},i.icon?Al(i.icon):null,D("span",null,t),i.key?D("span",{class:"k"},i.key):null);return n.addEventListener("click",()=>{n.disabled||(this.sfx(i.back?"ui_back":"ui_select"),e())}),n}seg(t,e,i,n){let r=D("div",{class:"seg"}),o=()=>{r.innerHTML="";for(let[a,c]of e){let l=D("button",{class:a===i?"on":""},c);l.addEventListener("click",()=>{i=a,this.sfx("ui_toggle"),n(a),o(),this.wireSounds(r),l.blur(),r.children[e.findIndex(h=>h[0]===a)].focus({preventScroll:!0})}),r.append(l)}};return o(),D("div",{class:"opt"},D("span",{class:"lb"},t),r)}slider(t,e,i,n,r,o){let a=D("input",{type:"range",min:i,max:n,step:r,value:e});return a.addEventListener("input",()=>o(+a.value)),D("div",{class:"opt"},D("span",{class:"lb"},t),a)}onInput(t){if(t.type==="blur"){this.app.session&&!this.app.session.over&&this.app.pause(!0);return}if(this.curName==="join"&&this.joinInput(t))return;let e=t.type==="key"?t.code:null,i=t.type==="pad"?t.button:null,n=document.activeElement&&document.activeElement.tagName==="INPUT"&&document.activeElement.type==="text";if(this.curName==="title"){(e||i)&&this.app.enter();return}if(this.app.session&&!this.cur){(e==="Escape"||e==="KeyP"||i==="start")&&this.app.pause(!0);return}if(!this.cur)return;if(this.curName==="results"){if((e==="KeyR"||e==="Enter"||e==="Space"||i==="a"||i==="start")&&(e==="Space"||e==="KeyR")){t.e&&t.e.preventDefault(),this.app.retry();return}if(e==="Escape"||i==="b"){this.app.toMenu();return}}if(this.curName==="pause"&&(e==="Escape"||e==="KeyP"||i==="start"||i==="b")){this.app.pause(!1);return}if(n){e==="Escape"&&document.activeElement.blur();return}let o=e==="ArrowUp"||i==="up"?"up":e==="ArrowDown"||i==="down"?"down":e==="ArrowLeft"||i==="left"?"left":e==="ArrowRight"||i==="right"?"right":null;if(o){this.move(o),t.e&&t.e.preventDefault();return}if(i==="a"||i==="start"){let a=document.activeElement;a&&this.cur.contains(a)?a.click():this.focusFirst();return}(e==="Escape"||e==="Backspace"||i==="b")&&this.back()}move(t){this.navFocus=!0;let e=[...this.cur.querySelectorAll(AS)].filter(l=>l.offsetParent!==null&&!l.disabled);if(!e.length)return;let i=document.activeElement;if(!e.includes(i)){e[0].focus();return}let n=i.getBoundingClientRect(),r=n.left+n.width/2,o=n.top+n.height/2,a=null,c=1/0;for(let l of e){if(l===i)continue;let h=l.getBoundingClientRect(),u=h.left+h.width/2,d=h.top+h.height/2,f=u-r,m=d-o,v=!1,p=0;t==="down"&&(v=m>4,p=m+Math.abs(f)*2.2),t==="up"&&(v=m<-4,p=-m+Math.abs(f)*2.2),t==="right"&&(v=f>4,p=f+Math.abs(m)*2.2),t==="left"&&(v=f<-4,p=-f+Math.abs(m)*2.2),v&&p<c&&(c=p,a=l)}a&&(a.focus(),a.scrollIntoView&&a.scrollIntoView({block:"nearest"})),setTimeout(()=>{this.navFocus=!1},0)}scr_title(t){t.append(D("div",{class:"center"},D("h1",{class:"logo glitch",html:'ORB<span class="o"></span>FALL'}),D("div",{class:"tagline"},"ENDLESS DESCENT"),D("div",{class:"press"},this.isTouch?"TAP TO START":"PRESS ANY KEY"),D("div",{class:"hint",style:{marginTop:"40px"}},"HEADPHONES RECOMMENDED"))),t.addEventListener("click",()=>this.app.enter())}scr_menu(t){let e=this.save.data.stats;t.append(D("div",{class:"side"},D("h1",{class:"logo",html:'ORB<span class="o"></span>FALL',style:{fontSize:"clamp(34px, 4.6vw, 62px)"}}),D("div",{class:"tagline"},"ENDLESS DESCENT"),this.btn("PLAY",()=>this.show("modes",{push:!0}),{icon:"play",primary:!0,key:"SOLO",autofocus:!0}),this.btn("VERSUS",()=>this.show("versus",{push:!0}),{icon:"versus",key:"AI \xB7 LOCAL \xB7 ONLINE"}),this.btn("GARAGE",()=>this.show("garage",{push:!0}),{icon:"garage",key:`${this.save.data.unlocked.length}/${Ts.length} SKINS`}),this.btn("SETTINGS",()=>this.show("settings",{push:!0}),{icon:"settings"}),this.btn("HOW TO PLAY",()=>this.show("help",{push:!0}),{icon:"help"})),D("div",{class:"foot"},D("b",null,"BEST "),Me(e.bestDist)," M  \xB7  ",D("b",null,"ZONE "),String(Math.max(1,e.bestZone)).padStart(2,"0"),"  \xB7  ",D("b",null,"RUNS "),Me(e.runs),`  \xB7  V${_o}`))}scr_modes(t){let e=D("div",{class:"panel wide modes"}),i=D("div",{class:"cards"}),n=()=>this.app.startSolo(this.sel.mode,{rivals:this.sel.rivals,skill:this.sel.skill});for(let a of Am){let c=vr[a],l=this.save.best(a),h=D("button",{class:"card","data-autofocus":this.sel.mode===a?!0:void 0},Al(c.icon),D("span",{class:"nm"},c.name),D("span",{class:"ds"},c.short),l?D("span",{class:"bs"},"BEST ",D("b",null,Me(l.dist)+" M")):null);h.addEventListener("click",()=>{this.sel.mode=a,this.sfx("ui_select"),n()}),i.append(h)}let r=this.seg("SKILL",[["rookie","ROOKIE"],["pro","PRO"],["elite","ELITE"]],this.sel.skill,a=>{this.sel.skill=a});r.classList.toggle("of-hidden",!this.sel.rivals);let o=this.seg("RIVALS",[[0,"OFF"],[1,"1"],[2,"2"],[3,"3"]],this.sel.rivals,a=>{this.sel.rivals=a,r.classList.toggle("of-hidden",!a)});e.append(D("div",{class:"eyebrow"},"SOLO"),D("h2",{class:"title"},"Choose your descent"),i,D("div",{class:"opts"},o,r),D("div",{class:"row foot-row"},this.btn("BACK",()=>this.back(),{icon:"back",back:!0,ghost:!0}),D("span",{class:"hint"},this.isTouch?"TAP A MODE TO PLAY":"PICK A MODE TO PLAY"))),t.append(e)}scr_versus(t){let e=D("div",{class:"panel wide",style:{width:"min(900px, 94vw)"}}),i=D("div",{class:"cards"}),n=(r,o,a,c,l)=>{let h=D("button",{class:"card"},D("div",{class:"row",style:{alignItems:"center",gap:"10px"}},Al(r),D("span",{class:"nm"},o)),D("div",{class:"tg"},a),D("div",{class:"ds"},c));h.addEventListener("click",()=>{this.sfx("ui_select"),l()}),i.append(h)};n("bot","VS AI","1-3 RIVALS","Race the machine. Three skill tiers, arcade or classic rules, sprint or survival.",()=>this.show("vsai",{push:!0})),n("split","SPLIT-SCREEN","2-4 PLAYERS \xB7 ONE SCREEN","Couch battles. Keyboard zones and gamepads. Fill empty seats with bots.",()=>{this.joined=[],this.show("join",{push:!0})}),n("online","ONLINE ROOM","2-4 PLAYERS \xB7 CODE","Create a private room, share the 5-letter code, race your friends anywhere.",()=>this.show("online",{push:!0})),e.append(D("div",{class:"eyebrow"},"VERSUS"),D("h2",{class:"title"},"Race together"),D("p",{class:"sub"},"Rivals ride the same track as ghosts: no collisions, pure line and nerve."),i,D("div",{class:"row"},this.btn("BACK",()=>this.back(),{icon:"back",back:!0,ghost:!0}))),t.append(e)}raceOpts(t=!0){let e=this.sel;return D("div",{class:"opts"},this.seg("RULES",[["arcade","ARCADE"],["classic","CLASSIC"]],e.rules,i=>{e.rules=i}),this.seg("FORMAT",[[2e3,"2 KM"],[3e3,"3 KM"],[5e3,"5 KM"],[0,"SURVIVAL"]],e.format,i=>{e.format=i}),t?this.seg("RIVALS",[[1,"1"],[2,"2"],[3,"3"]],e.bots,i=>{e.bots=i}):null,this.seg("SKILL",[["rookie","ROOKIE"],["pro","PRO"],["elite","ELITE"]],e.botSkill,i=>{e.botSkill=i}))}scr_vsai(t){let e=D("div",{class:"panel wide",style:{width:"min(860px, 94vw)"}});e.append(D("div",{class:"eyebrow"},"VERSUS \xB7 AI"),D("h2",{class:"title"},"Race setup"),D("p",{class:"sub"},"ARCADE adds jumping and pads. CLASSIC is steering only. SURVIVAL: one life, last ball rolling wins."),this.raceOpts(!0),D("div",{class:"row"},this.btn("BACK",()=>this.back(),{icon:"back",back:!0,ghost:!0}),this.btn("START RACE",()=>this.app.startVsAI({...this.sel}),{primary:!0,key:"ENTER",autofocus:!0}))),t.append(e)}scr_join(t){let e=D("div",{class:"panel wide",style:{width:"min(980px, 96vw)"}}),i=D("div",{class:"joins"});this.joinSlots=i;let n=this.btn("START",()=>this.startLocal(),{primary:!0,key:"ENTER"});this.joinStart=n,e.append(D("div",{class:"eyebrow"},"VERSUS \xB7 SPLIT-SCREEN"),D("h2",{class:"title"},"Press jump to join"),D("p",{class:"sub",html:"Keyboard: <kbd>W</kbd> (A/D) \xB7 <kbd>\u2191</kbd> (\u2190/\u2192) \xB7 <kbd>I</kbd> (J/L) \xB7 <kbd>NUM 8</kbd> (4/6) \u2014 Gamepads: <kbd>A</kbd>. Press again to leave."}),i,this.raceOpts(!1),this.seg("FILL WITH BOTS",[[0,"NONE"],[1,"1"],[2,"2"],[3,"3"]],this.sel.fill,r=>{this.sel.fill=r}),D("div",{class:"row",style:{marginTop:"12px"}},this.btn("BACK",()=>this.back(),{icon:"back",back:!0,ghost:!0}),n)),t.append(e),this.renderJoin()}renderJoin(){if(this.joinSlots){this.joinSlots.innerHTML="";for(let t=0;t<4;t++){let e=this.joined[t];this.joinSlots.append(e?D("div",{class:"join in","--c":Oi[t]},D("div",{class:"pn"},`P${t+1}`),D("div",null,e.label),D("div",{class:"dv"},"READY")):D("div",{class:"join"},D("div",{class:"pn",style:{color:"var(--dim)"}},`P${t+1}`),D("div",{class:"dv"},"PRESS JUMP")))}this.joinStart&&(this.joinStart.disabled=this.joined.length<1||this.joined.length+this.sel.fill<2)}}joinInput(t){let e=null;if(t.type==="key"){let n={KeyW:"wasd",ArrowUp:"arrows",KeyI:"ijkl",Numpad8:"numpad"};if(n[t.code]&&(e={type:"kb",scheme:n[t.code],label:Pm[n[t.code]].label,key:"kb:"+n[t.code]}),t.code==="Enter")return this.startLocal(),!0;if(t.code==="Escape")return this.back(),!0}else if(t.type==="pad")if(t.button==="a")e={type:"pad",index:t.pad,label:`GAMEPAD ${t.pad+1}`,key:"pad:"+t.pad};else return t.button==="start"?(this.startLocal(),!0):t.button==="b"?(this.back(),!0):!1;if(!e)return t.type==="pad";let i=this.joined.findIndex(n=>n.key===e.key);return i>=0?(this.joined.splice(i,1),this.sfx("ui_back")):this.joined.length<4&&(this.joined.push(e),this.sfx("ui_select")),this.renderJoin(),t.e&&t.e.preventDefault(),!0}startLocal(){this.joined.length>=1&&this.joined.length+this.sel.fill>=2&&this.app.startLocal(this.joined.slice(),{...this.sel})}scr_online(t,e={}){let i=D("div",{class:"panel wide",style:{width:"min(720px, 94vw)"}}),n=D("input",{class:"txt",maxlength:12,value:this.save.s.name||"",placeholder:"YOUR NAME"}),r=D("input",{class:"txt",maxlength:5,placeholder:"ROOM CODE",style:{letterSpacing:".5em"}}),o=D("div",{class:"err"},e.error||""),a=()=>(this.save.s.name=n.value.trim().toUpperCase().slice(0,12),this.save.write(),this.save.s.name||"PLAYER");i.append(D("div",{class:"eyebrow"},"VERSUS \xB7 ONLINE"),D("h2",{class:"title"},"Online room"),D("p",{class:"sub"},"Peer-to-peer. The host runs the bots and relays the race. Up to 4 players."),D("div",{class:"opt",style:{marginBottom:"8px"}},D("span",{class:"lb"},"NAME"),D("div",{style:{width:"60%"}},n)),D("div",{class:"row",style:{marginBottom:"14px"}},this.btn("CREATE ROOM",()=>{o.textContent="",this.app.createRoom(a())},{primary:!0,icon:"online"})),D("div",{class:"opt"},D("span",{class:"lb"},"JOIN"),D("div",{class:"row",style:{width:"70%"}},r,this.btn("JOIN",()=>{let c=r.value.trim().toUpperCase();if(c.length!==5){o.textContent="ENTER THE 5-LETTER CODE";return}o.textContent="",this.app.joinRoom(a(),c)},{small:!0}))),o,D("div",{class:"row"},this.btn("BACK",()=>this.back(),{icon:"back",back:!0,ghost:!0}))),r.addEventListener("keydown",c=>{c.code==="Enter"&&i.querySelectorAll(".btn")[1].click()}),t.append(i),this.onlineErr=o}scr_lobby(t,e={}){let i=e.state;this.lobbyEl=t;let n=D("div",{class:"panel wide",style:{width:"min(900px, 96vw)"}});t.append(n),this.renderLobby(n,i)}renderLobby(t,e){if(!e)return;t.innerHTML="";let i=e.players.find(o=>o.id===e.myId),n=D("div",{class:"slots"});for(let o=0;o<4;o++){let a=e.players[o];a?n.append(D("div",{class:"slot","--c":a.color},D("div",{class:"n",style:{color:a.color}},a.name),D("div",{class:"s"},Ou(a.skin).name+(a.host?" \xB7 HOST":"")),D("div",{class:"s"+(a.ready?" ok":"")},a.ready?"READY":"NOT READY"))):o<e.players.length+e.cfg.bots?n.append(D("div",{class:"slot","--c":Oi[o]},D("div",{class:"n",style:{color:Oi[o]}},"BOT"),D("div",{class:"s"},e.cfg.botSkill.toUpperCase()),D("div",{class:"s ok"},"READY"))):n.append(D("div",{class:"slot empty"},"OPEN"))}let r=D("div",{class:"code",tabindex:0,title:"Click to copy"},e.code||"\xB7\xB7\xB7\xB7\xB7");if(r.addEventListener("click",()=>{let o=()=>this.toast("COPY BLOCKED: SHARE THE CODE BY HAND","#ffb03b");try{navigator.clipboard.writeText(e.code).then(()=>this.toast("CODE COPIED"),o)}catch{o()}}),t.append(D("div",{class:"eyebrow"},e.isHost?"ONLINE \xB7 YOU ARE HOST":"ONLINE \xB7 ROOM"),D("h2",{class:"title"},"Lobby"),D("p",{class:"sub"},"Share this code with your friends:"),r,n),e.isHost){let o=e.cfg,a=this.app.room;t.append(D("div",{class:"opts"},this.seg("RULES",[["arcade","ARCADE"],["classic","CLASSIC"]],o.ruleset,l=>a.setCfg({ruleset:l})),this.seg("FORMAT",[[2e3,"2 KM"],[3e3,"3 KM"],[5e3,"5 KM"],[0,"SURVIVAL"]],o.length,l=>a.setCfg({length:l})),this.seg("BOTS",[[0,"0"],[1,"1"],[2,"2"],[3,"3"]],o.bots,l=>a.setCfg({bots:l})),this.seg("BOT SKILL",[["rookie","ROOKIE"],["pro","PRO"],["elite","ELITE"]],o.botSkill,l=>a.setCfg({botSkill:l}))));let c=this.app.room&&this.app.room.canStart();t.append(D("div",{class:"row"},this.btn("LEAVE",()=>this.app.leaveRoom(),{icon:"exit",back:!0,ghost:!0}),this.btn(c?"START RACE":"WAITING FOR PLAYERS",()=>this.app.hostStart(),{primary:!0,disabled:!c,autofocus:!0})))}else{let o=e.cfg;t.append(D("p",{class:"sub"},`${o.ruleset.toUpperCase()} RULES \xB7 ${o.length?o.length/1e3+" KM":"SURVIVAL"} \xB7 ${o.bots} BOTS`)),t.append(D("div",{class:"row"},this.btn("LEAVE",()=>this.app.leaveRoom(),{icon:"exit",back:!0,ghost:!0}),this.btn(i&&i.ready?"NOT READY":"READY",()=>this.app.room.setReady(!(i&&i.ready)),{primary:!(i&&i.ready),autofocus:!0})))}this.wireSounds(t)}lobby(t){if(this.curName==="lobby"&&this.lobbyEl){let e=this.lobbyEl.querySelector(".panel"),i=document.activeElement&&document.activeElement.textContent;this.renderLobby(e,t);let n=[...e.querySelectorAll(".btn, .seg button")].find(r=>r.textContent===i);n?n.focus({preventScroll:!0}):this.focusFirst()}else this.show("lobby",{state:t})}scr_garage(t){let e=this.save.data,i=e.stats,n=D("div",{class:"panel wide"}),r=D("div",{class:"skins"});for(let a of Ts){let c=e.unlocked.includes(a.id),l=a.line||this.accent,h=D("button",{class:"skin"+(c?"":" locked")+(e.skin===a.id?" sel":""),"--c":l,"--b":a.base},D("div",{class:"orb",style:a.pattern===3?{background:"conic-gradient(from 30deg, #ff3b6b, #ffb03b, #39ff88, #3ee8ff, #b07bff, #ff3b6b)"}:null}),D("div",{class:"nm"},a.name),D("div",{class:"rq"},c?a.desc||"Unlocked.":a.unlock.label));h.addEventListener("click",()=>{if(!c){this.sfx("ui_back");return}e.skin=a.id,this.save.write(),this.sfx("ui_select"),r.querySelectorAll(".skin").forEach(u=>u.classList.remove("sel")),h.classList.add("sel")}),r.append(h)}let o=(a,c)=>D("div",{class:"stat"},D("div",{class:"l"},a),D("div",{class:"v"},c));n.append(D("div",{class:"eyebrow"},"GARAGE"),D("h2",{class:"title"},"Skins"),D("p",{class:"sub"},"Unlock skins by pushing your limits. Rivals see what you ride."),r,D("div",{class:"stats"},o("RUNS",Me(i.runs)),o("TOTAL DISTANCE",Me(i.totalDist)+" M"),o("BEST DISTANCE",Me(i.bestDist)+" M"),o("BEST ZONE",String(Math.max(1,i.bestZone)).padStart(2,"0")),o("NEAR MISSES",Me(i.nearTotal)),o("RACE WINS",Me(i.wins)),o("SHARDS",Me(i.shards)),o("DAILY RUNS",Me(i.dailies))),D("div",{class:"row"},this.btn("BACK",()=>this.back(),{icon:"back",back:!0,ghost:!0}))),t.append(n)}scr_settings(t){let e=this.save.s,i=this.app,n=(a,c,l)=>{e[a]=c,this.save.write(),l&&l(),i.applySettings()},r=D("div",{class:"panel wide",style:{width:"min(940px, 96vw)"}}),o=D("input",{class:"txt",maxlength:12,value:e.name||"",placeholder:"PLAYER"});o.addEventListener("change",()=>n("name",o.value.trim().toUpperCase().slice(0,12))),r.append(D("div",{class:"eyebrow"},"SYSTEM"),D("h2",{class:"title"},"Settings"),D("div",{class:"opts"},this.slider("MASTER",e.master,0,1,.05,a=>n("master",a)),this.slider("MUSIC",e.music,0,1,.05,a=>n("music",a)),this.slider("EFFECTS",e.sfx,0,1,.05,a=>n("sfx",a)),this.slider("STEERING SENSITIVITY",e.sens,.7,1.3,.05,a=>n("sens",a)),this.seg("GRAPHICS",[["auto","AUTO"],["low","LOW"],["medium","MED"],["high","HIGH"],["ultra","ULTRA"]],e.quality,a=>n("quality",a)),this.seg("CAMERA",[["chase","CHASE"],["close","CLOSE"],["far","FAR"]],e.camera,a=>n("camera",a)),this.seg("SCREEN SHAKE",[[!0,"ON"],[!1,"OFF"]],e.shake,a=>n("shake",a)),this.seg("FLASHING FX",[[!0,"FULL"],[!1,"REDUCED"]],e.flashes,a=>n("flashes",a)),this.seg("SPEED FX",[[!0,"ON"],[!1,"OFF"]],e.speedFx,a=>n("speedFx",a)),this.seg("TILT STEERING",[[!0,"ON"],[!1,"OFF"]],e.tilt,a=>{n("tilt",a),a?i.input.enableTilt():i.input.disableTilt()}),this.seg("SHOW FPS",[[!0,"ON"],[!1,"OFF"]],e.showFps,a=>n("showFps",a)),D("div",{class:"opt"},D("span",{class:"lb"},"NAME"),D("div",{style:{width:"60%"}},o))),D("div",{class:"row"},this.btn("BACK",()=>this.back(),{icon:"back",back:!0,ghost:!0,autofocus:!0}))),t.append(r)}scr_help(t){let e=this.save.data.stats.bestZone,i=D("div",{class:"panel wide"}),n=D("div",{class:"zlist"});for(let r=0;r<am;r++){let o=Ee(r,0),a=r<Math.max(1,e);n.append(D("div",{class:a?"":"lock","--c":o.accent},`${String(r+1).padStart(2,"0")}  ${a?o.name:"??????"}`,D("span",null,a?o.feature||"THE CLASSIC GRID":"REACH IT TO REVEAL")))}n.append(D("div",{"--c":"#ffffff"},"12+  \u221E",D("span",null,"PROCEDURAL ZONES \xB7 FOREVER"))),i.append(D("div",{class:"eyebrow"},"FIELD MANUAL"),D("h2",{class:"title"},"How to play"),D("div",{class:"help"},D("div",{class:"h",html:"<b>STEER</b><kbd>\u2190</kbd><kbd>\u2192</kbd> or <kbd>A</kbd><kbd>D</kbd>, left stick / triggers, or hold the left / right half of the screen. Tilt steering is in Settings."}),D("div",{class:"h",html:"<b>JUMP</b><kbd>SPACE</kbd> <kbd>\u2191</kbd> <kbd>W</kbd>, gamepad <kbd>A</kbd>, the touch button or swipe up. Only in modes with jumping (Rush, Time Attack, Zen, Arcade races)."}),D("div",{class:"h",html:"<b>SURVIVE</b>Red is death. Gaps swallow you. Turns throw you outward, banking pulls you back. The inside line of a curve is faster."}),D("div",{class:"h",html:"<b>SCORE</b>Distance is score. Near misses, airtime, shards and smashes add bonus points; in Rush they chain into a multiplier up to x8."}),D("div",{class:"h",html:"<b>BEAT-SYNCED</b>Laser gates pulse on the beat of the soundtrack. Listen: they flicker one beat before they fire."}),D("div",{class:"h",html:'<b>POWER-UPS (RUSH)</b><span style="color:#3ee8ff">SHIELD</span> absorbs a hit \xB7 <span style="color:#ff3b6b">MAGNET</span> pulls shards \xB7 <span style="color:#ff9a1f">OVERDRIVE</span> smashes through hazards \xB7 <span style="color:#b07bff">SLOW-MO</span> bends time.'})),D("h2",{class:"title",style:{fontSize:"18px",marginTop:"18px"}},"Zones"),D("p",{class:"sub"},"Every 1,000 m: new palette, sky, weather, scenery and a new threat. After zone 11 the world keeps reinventing itself."),n,D("div",{class:"row",style:{marginTop:"16px"}},this.btn("BACK",()=>this.back(),{icon:"back",back:!0,ghost:!0,autofocus:!0}))),t.append(i)}scr_pause(t){let e=!!this.app.room;t.append(D("div",{class:"side"},D("div",{class:"eyebrow"},"PAUSED"),D("h2",{class:"title",style:{fontSize:"40px"}},"Hold up"),this.btn("RESUME",()=>this.app.pause(!1),{primary:!0,key:"ESC",autofocus:!0}),e?null:this.btn("RESTART",()=>this.app.retry(),{icon:"retry",key:"R"}),this.btn("SETTINGS",()=>this.show("settings",{push:!0}),{icon:"settings"}),this.btn(e?"LEAVE RACE":"QUIT TO MENU",()=>this.app.toMenu(),{icon:"exit"})))}scr_results(t,e){let i=e.result,n=e.info||{},r=i.racers.find(f=>f.local)||i.racers[0],o=!!i.mode.race,a=D("div",{class:"panel res"}),c,l;if(o){let f=r.place===1;c=i.mode.survival?r.winner?"LAST BALL ROLLING":"ELIMINATED":r.finished?"FINISHED":"DID NOT FINISH",l=f&&(r.finished||r.winner)?"VICTORY":Do(r.place)}else c=n.timeUp?"TIME UP":i.mode.zen?"SESSION COMPLETE":"RUN OVER",l=Me(r.score);a.append(D("div",{class:"eyebrow"},`${i.mode.name}${i.mode.tag?" \xB7 "+i.mode.tag:""}`),D("h2",{class:"title"},c),D("div",null,D("span",{class:"big",style:{color:o&&r.place===1?"var(--acc)":"#fff"}},l),n.newBest?D("span",{class:"badge"},"NEW BEST"):null));for(let f of n.unlocked||[])a.append(D("div",{class:"unlock"},D("span",{style:{color:f.line||"#fff"}},"\u25C6"),`SKIN UNLOCKED: ${f.name}`));let h=(f,m)=>D("div",{class:"stat"},D("div",{class:"l"},f),D("div",{class:"v"},m)),u=Ee(r.zone,i.seed);if(o){let f=D("table",{class:"table"});[...i.racers].sort((m,v)=>m.place-v.place).forEach(m=>{f.append(D("tr",{class:m.local?"me":""},D("td",{class:"p"},m.place),D("td",{class:"c","--c":m.color},D("i")),D("td",null,m.name+(m.kind==="ai"?" \xB7 BOT":"")),D("td",{class:"r"},m.finished?wl(m.finishT):i.mode.survival?m.alive||m.winner?"SURVIVED":Me(m.dist)+" M":m.alive===!1?"OUT":"DNF \xB7 "+Me(m.dist)+" M")))}),a.append(f),a.append(D("div",{class:"stats"},h("DISTANCE",Me(r.dist)+" M"),h("TOP SPEED",Math.round(r.maxV*3.6)+" KM/H"),h("CRASHES",r.deaths),h("ZONE",String(r.zone+1).padStart(2,"0"))))}else if(a.append(D("div",{class:"stats"},h("DISTANCE",Me(r.dist)+" M"),h("ZONE",`${String(r.zone+1).padStart(2,"0")} ${u.name}`),h("TOP SPEED",Math.round(r.maxV*3.6)+" KM/H"),h("NEAR MISSES",r.near),r.shards?h("SHARDS",r.shards):null,r.smash?h("SMASHED",r.smash):null,r.air>.5?h("BEST AIR",r.air.toFixed(1)+" S"):null,n.best?h("PERSONAL BEST",Me(n.best.score)):null)),i.racers.length>1){let f=D("table",{class:"table"});[...i.racers].sort((m,v)=>v.dist-m.dist).forEach((m,v)=>f.append(D("tr",{class:m.local?"me":""},D("td",{class:"p"},v+1),D("td",{class:"c","--c":m.color},D("i")),D("td",null,m.name),D("td",{class:"r"},Me(m.dist)+" M")))),a.append(f)}let d=!!this.app.room;a.append(D("div",{class:"row"},this.btn(d?"LEAVE ROOM":"MENU",()=>this.app.toMenu(),{icon:"exit",ghost:!0,key:"ESC"}),d?this.btn("BACK TO LOBBY",()=>this.app.backToLobby(),{primary:!0,autofocus:!0}):this.btn("RETRY",()=>this.app.retry(),{primary:!0,icon:"retry",key:"SPACE",autofocus:!0}))),t.append(a)}buildHud(t,e){this.hudLayer.innerHTML="",this.views=[];for(let i=0;i<t;i++){let n={};n.el=D("div",{class:"hudview"}),n.zt=D("div",{class:"zt"}),n.zn=D("div",{class:"zn"}),n.zbar=D("i"),n.tl=D("div",{class:"hud-tl"},n.zt,n.zn,D("div",{class:"zbar"},n.zbar)),n.score=D("div",{class:"score"}),n.scorel=D("div",{class:"scorel"},"SCORE"),n.mult=D("div",{class:"mult of-hidden"}),n.cbar=D("i"),n.cb=D("div",{class:"combobar of-hidden"},n.cbar),n.timer=D("div",{class:"timer of-hidden"}),n.tc=D("div",{class:"hud-tc"},n.timer,n.score,n.scorel,n.mult,n.cb),n.spd=D("div",{class:"spd"}),n.dst=D("div",{class:"dst"}),n.place=D("div",{class:"place of-hidden"}),n.board=D("div",{class:"board"}),n.tr=D("div",{class:"hud-tr"},n.place,n.spd,n.dst,n.board),n.bl=D("div",{class:"hud-bl"}),n.pops=D("div",{class:"pops"}),n.status=D("div",{class:"vstatus of-hidden"},D("div",{class:"a"}),D("div",{class:"b"})),n.strip=D("div",{class:"strip of-hidden"},D("div",{class:"fin"})),n.dots=[],n.tags=[],n.el.append(n.tl,n.tc,n.tr,n.bl,n.pops,n.status,n.strip),this.hudLayer.append(n.el),this.views.push(n)}if(this.count=D("div",{class:"count"}),this.banner=D("div",{class:"banner"}),this.hudLayer.append(this.count,this.banner),this.isTouch&&e&&e.humans.length===1){let i=e.mode.jump?D("div",{class:"jb"},"JUMP"):null,n=D("div",{class:"pausebtn"},"II");n.addEventListener("click",()=>this.app.pause(!0)),this.touchEl=D("div",{class:"touch"},D("div",{class:"tz"},"\u25C0"),D("div",{class:"tz r"},"\u25B6"),i,n),this.hudLayer.append(this.touchEl),this.app.input.bindTouch(this.app.canvas,i)}}clearHud(){this.hudLayer.innerHTML="",this.views=[]}onFeed(t,e){if(t.type==="count")this.count.innerHTML="",this.count.append(D("div",{class:t.n===0?"go":""},t.n===0?"GO":String(t.n)));else if(t.type==="zone"){let i=t.zone,n={clear:"CLEAR",drizzle:"DRIZZLE",rain:"RAIN",storm:"THUNDERSTORM",snow:"SNOW",blizzard:"BLIZZARD",sand:"SANDSTORM",embers:"EMBER FALL",spores:"SPORE DRIFT",ash:"ASH FALL",data:"DATA RAIN",meteors:"METEOR SHOWER"};if(!(e.humans.length>1?null:!0)&&t.view>0)return;this.banner.innerHTML="",this.banner.append(D("div",{class:"in"},D("div",{class:"z1"},i.tag),D("div",{class:"z2"},i.name),i.feature?D("div",{class:"z3"},(t.first?"":"NEW \xB7 ")+i.feature):null,D("div",{class:"z4"},`WEATHER \xB7 ${n[i.weatherA]||"CLEAR"}`)))}else if(t.type==="pop"){let i=this.views[Math.max(0,t.view)];if(!i)return;let n=D("div",{class:"pop"+(t.big?" big":"")+(t.small?" small":""),style:{color:t.color||"#fff"}},t.text,t.pts?D("span",null,"+"+Me(t.pts)):null);for(i.pops.prepend(n);i.pops.children.length>3;)i.pops.lastChild.remove();setTimeout(()=>n.remove(),1150)}else if(t.type==="elim")this.toast(`${t.name} ELIMINATED`,t.color);else if(t.type==="rivalFinish")this.toast(`${t.name} FINISHED`,t.color);else if(t.type==="finish"){let i=this.views[t.view];if(i){let n=D("div",{class:"pop big",style:{color:"var(--acc)"}},`FINISHED ${Do(t.place)}`);i.pops.prepend(n),setTimeout(()=>n.remove(),1200)}}}toast(t,e){let i=D("div",{class:"toast","--c":e||"var(--acc)"},t);this.toasts.append(i),setTimeout(()=>i.remove(),3300)}setAccent(t){t&&t!==this.accent&&(this.accent=t,document.documentElement.style.setProperty("--acc",t))}frame(t,e,i,n){if(this.save.s.showFps?(this.fps.classList.remove("of-hidden"),this.fpsT+=n,this.fpsN++,this.fpsT>.5&&(Ci(this.fps,`${Math.round(this.fpsN/this.fpsT)} FPS \xB7 ${this.app.renderer.prScale.toFixed(2)}x`),this.fpsT=0,this.fpsN=0)):this.fps.classList.add("of-hidden"),!t||t.cfg.attract)return;this.views.length!==e.length&&this.buildHud(e.length,t);let r=innerWidth,o=innerHeight,a=t.standings();e.forEach((c,l)=>{let h=this.views[l],u=i[l],d=u[0]*r,f=(1-u[1]-u[3])*o,m=u[2]*r,v=u[3]*o,p=`${d}|${f}|${m}|${v}`;if(h.key!==p&&(h.key=p,Object.assign(h.el.style,{left:d+"px",top:f+"px",width:m+"px",height:v+"px",fontSize:Math.min(1,Math.sqrt(m*v/(r*o))*1.15)*100+"%"})),c.spectator){h.tl.style.display=h.tc.style.display=h.tr.style.display="none",Ci(h.status.firstChild,"LEADER CAM"),h.status.classList.remove("of-hidden"),h.status.style.color="#fff",this.tags(t,h,c,u);return}let g=t.hud(l);if(!g)return;h.el.style.setProperty("--acc",g.zone.accent),Ci(h.zt,g.zone.tag),Ci(h.zn,g.zone.name),h.zbar.style.width=(g.zoneP*100).toFixed(1)+"%";let x=!!t.mode.race;if(Ci(h.score,x?g.finished?wl(g.finishT):wl(g.raceT):Me(g.score)),Ci(h.scorel,x?g.finished?"FINISH TIME":"TIME":"SCORE"),t.mode.combo&&g.mult>1){h.mult.classList.remove("of-hidden");let M="x"+g.mult;h.mult._t!==M&&(h.mult.classList.add("bump"),setTimeout(()=>h.mult.classList.remove("bump"),150)),Ci(h.mult,M),h.cb.classList.remove("of-hidden"),h.cbar.style.width=Math.min(100,g.comboT/2.6*100)+"%"}else h.mult.classList.add("of-hidden"),h.cb.classList.add("of-hidden");if(g.time!=null?(h.timer.classList.remove("of-hidden"),Ci(h.timer,g.time.toFixed(1)),h.timer.classList.toggle("low",g.time<5)):h.timer.classList.add("of-hidden"),h.spd._v!==g.speed){h.spd._v=g.speed,h.spd.innerHTML=`${g.speed}<small>KM/H</small>`;let M=Math.floor(g.speed/25);h.spd._tier!=null&&M>h.spd._tier&&!x&&(h.spd.classList.remove("up"),h.spd.offsetWidth,h.spd.classList.add("up")),(h.spd._tier==null||M>h.spd._tier||M<h.spd._tier-1)&&(h.spd._tier=M)}if(Ci(h.dst,x&&g.progress!=null?`${Me(g.dist)} / ${Me(t.mode.finish)} M`:`${Me(g.dist)} M`),g.of>1){h.place.classList.remove("of-hidden");let M=`${g.place}/${g.of}`;h.place._k!==M&&(h.place._k=M,h.place.innerHTML=`${g.place}<sup>${Do(g.place).slice(-2)}</sup><small> / ${g.of}</small>`)}else h.place.classList.add("of-hidden");let S=[];g.shield&&S.push(["SHIELD",g.shield>1?"x2":"","#3ee8ff"]),g.magnet>0&&S.push(["MAGNET",g.magnet.toFixed(1),"#ff3b6b"]),g.overdrive>0&&S.push(["OVERDRIVE",g.overdrive.toFixed(1),"#ff9a1f"]),g.slow>0&&S.push(["SLOW-MO",g.slow.toFixed(1),"#b07bff"]);let _=S.map(M=>M.join()).join("|");if(h.bl._k!==_){h.bl._k=_,h.bl.innerHTML="";for(let[M,P,A]of S)h.bl.append(D("div",{class:"pu","--c":A},D("b",null,M),P))}let w="",E="",y="#fff";if(g.finished&&t.humans.length>1?(w=`FINISHED ${Do(g.place)}`,E="WAITING FOR OTHERS",y="var(--acc)"):g.dead&&g.respawn>0?(w="RESPAWNING",E=g.respawn.toFixed(1)+" S"):!g.alive&&t.humans.length>1&&(w="ELIMINATED",E="SPECTATING THE LEADER",y="var(--hot)"),h.status.classList.toggle("of-hidden",!w),w&&(Ci(h.status.firstChild,w),Ci(h.status.lastChild,E),h.status.style.color=y),x&&t.mode.finish){for(h.strip.classList.remove("of-hidden");h.dots.length<a.length;){let M=D("div",{class:"dot"});h.strip.append(M),h.dots.push(M)}a.forEach((M,P)=>{let A=h.dots[P];A.style.setProperty("--c",M.color),A.style.left=(M.p*100).toFixed(2)+"%",A.classList.toggle("me",M.name===g.name&&M.local)})}else h.strip.classList.add("of-hidden");if(a.length>1&&l===0){let M=[...a].sort((A,I)=>I.finished-A.finished||(A.finished&&I.finished?A.finishT-I.finishT:0)||I.alive-A.alive||I.s-A.s),P=M.map(A=>A.name+A.alive+A.finished).join();h.board._k!==P&&(h.board._k=P,h.board.innerHTML="",M.forEach((A,I)=>h.board.append(D("div",{class:A.local?"me ":""},D("span",null,I+1),D("i",{"--c":A.color}),D("span",{class:A.alive?"":"out"},A.name)))))}else h.board.children.length&&a.length<=1&&(h.board.innerHTML="");this.tags(t,h,c,u)})}tags(t,e,i,n){let r=i.cam.cam,o=t.racers.filter(l=>l!==i.racer&&(l.kind!=="ghost"||!l.dead)&&l.body.state!=="dead");for(;e.tags.length<o.length;){let l=D("div",{class:"tag of-hidden"});e.el.append(l),e.tags.push(l)}let a=n[2]*innerWidth,c=n[3]*innerHeight;e.tags.forEach((l,h)=>{let u=o[h];if(!u){l.classList.add("of-hidden");return}u.body.worldPos(Pn);let d=Pn.distanceTo(r.position);Pn.y+=1,Pn.project(r);let f=Pn.z<1&&Math.abs(Pn.x)<1.05&&Math.abs(Pn.y)<1.05&&d<160;l.classList.toggle("of-hidden",!f),f&&(Ci(l,u.name),l.style.setProperty("--c",u.color),l.style.left=((Pn.x*.5+.5)*a).toFixed(1)+"px",l.style.top=((1-(Pn.y*.5+.5))*c).toFixed(1)+"px",l.style.opacity=Math.max(.35,1-d/160).toFixed(2))})}};var qu=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(t){this.flush(),this._parts.push(t)}append(t){this._pieces.push(t)}flush(){if(this._pieces.length>0){let t=new Uint8Array(this._pieces);this._parts.push(t),this._pieces=[]}}toArrayBuffer(){let t=[];for(let e of this._parts)t.push(e);return CS(t).buffer}};function CS(s){let t=0;for(let n of s)t+=n.byteLength;let e=new Uint8Array(t),i=0;for(let n of s){let r=new Uint8Array(n.buffer,n.byteOffset,n.byteLength);e.set(r,i),i+=n.byteLength}return e}function $u(s){return new Xu(s).unpack()}function Ku(s){let t=new Yu,e=t.pack(s);return e instanceof Promise?e.then(()=>t.getBuffer()):t.getBuffer()}var Xu=class{constructor(t){this.index=0,this.dataBuffer=t,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let t=this.unpack_uint8();if(t<128)return t;if((t^224)<32)return(t^224)-32;let e;if((e=t^160)<=15)return this.unpack_raw(e);if((e=t^176)<=15)return this.unpack_string(e);if((e=t^144)<=15)return this.unpack_array(e);if((e=t^128)<=15)return this.unpack_map(e);switch(t){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return e=this.unpack_uint16(),this.unpack_string(e);case 217:return e=this.unpack_uint32(),this.unpack_string(e);case 218:return e=this.unpack_uint16(),this.unpack_raw(e);case 219:return e=this.unpack_uint32(),this.unpack_raw(e);case 220:return e=this.unpack_uint16(),this.unpack_array(e);case 221:return e=this.unpack_uint32(),this.unpack_array(e);case 222:return e=this.unpack_uint16(),this.unpack_map(e);case 223:return e=this.unpack_uint32(),this.unpack_map(e)}}unpack_uint8(){let t=this.dataView[this.index]&255;return this.index++,t}unpack_uint16(){let t=this.read(2),e=(t[0]&255)*256+(t[1]&255);return this.index+=2,e}unpack_uint32(){let t=this.read(4),e=((t[0]*256+t[1])*256+t[2])*256+t[3];return this.index+=4,e}unpack_uint64(){let t=this.read(8),e=((((((t[0]*256+t[1])*256+t[2])*256+t[3])*256+t[4])*256+t[5])*256+t[6])*256+t[7];return this.index+=8,e}unpack_int8(){let t=this.unpack_uint8();return t<128?t:t-256}unpack_int16(){let t=this.unpack_uint16();return t<32768?t:t-65536}unpack_int32(){let t=this.unpack_uint32();return t<2**31?t:t-2**32}unpack_int64(){let t=this.unpack_uint64();return t<2**63?t:t-2**64}unpack_raw(t){if(this.length<this.index+t)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${t} ${this.length}`);let e=this.dataBuffer.slice(this.index,this.index+t);return this.index+=t,e}unpack_string(t){let e=this.read(t),i=0,n="",r,o;for(;i<t;)r=e[i],r<160?(o=r,i++):(r^192)<32?(o=(r&31)<<6|e[i+1]&63,i+=2):(r^224)<16?(o=(r&15)<<12|(e[i+1]&63)<<6|e[i+2]&63,i+=3):(o=(r&7)<<18|(e[i+1]&63)<<12|(e[i+2]&63)<<6|e[i+3]&63,i+=4),n+=String.fromCodePoint(o);return this.index+=t,n}unpack_array(t){let e=new Array(t);for(let i=0;i<t;i++)e[i]=this.unpack();return e}unpack_map(t){let e={};for(let i=0;i<t;i++){let n=this.unpack();e[n]=this.unpack()}return e}unpack_float(){let t=this.unpack_uint32(),e=t>>31,i=(t>>23&255)-127,n=t&8388607|8388608;return(e===0?1:-1)*n*2**(i-23)}unpack_double(){let t=this.unpack_uint32(),e=this.unpack_uint32(),i=t>>31,n=(t>>20&2047)-1023,o=(t&1048575|1048576)*2**(n-20)+e*2**(n-52);return(i===0?1:-1)*o}read(t){let e=this.index;if(e+t<=this.length)return this.dataView.subarray(e,e+t);throw new Error("BinaryPackFailure: read index out of range")}},Yu=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(t){if(typeof t=="string")this.pack_string(t);else if(typeof t=="number")Math.floor(t)===t?this.pack_integer(t):this.pack_double(t);else if(typeof t=="boolean")t===!0?this._bufferBuilder.append(195):t===!1&&this._bufferBuilder.append(194);else if(t===void 0)this._bufferBuilder.append(192);else if(typeof t=="object")if(t===null)this._bufferBuilder.append(192);else{let e=t.constructor;if(t instanceof Array){let i=this.pack_array(t);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(t instanceof ArrayBuffer)this.pack_bin(new Uint8Array(t));else if("BYTES_PER_ELEMENT"in t){let i=t;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(t instanceof Date)this.pack_string(t.toString());else{if(t instanceof Blob)return t.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(e==Object||e.toString().startsWith("class")){let i=this.pack_object(t);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${e.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof t}" not yet supported`);this._bufferBuilder.flush()}pack_bin(t){let e=t.length;if(e<=15)this.pack_uint8(160+e);else if(e<=65535)this._bufferBuilder.append(218),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(e);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_string(t){let e=this._textEncoder.encode(t),i=e.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_array(t){let e=t.length;if(e<=15)this.pack_uint8(144+e);else if(e<=65535)this._bufferBuilder.append(220),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(e);else throw new Error("Invalid length");let i=n=>{if(n<e){let r=this.pack(t[n]);return r instanceof Promise?r.then(()=>i(n+1)):i(n+1)}};return i(0)}pack_integer(t){if(t>=-32&&t<=127)this._bufferBuilder.append(t&255);else if(t>=0&&t<=255)this._bufferBuilder.append(204),this.pack_uint8(t);else if(t>=-128&&t<=127)this._bufferBuilder.append(208),this.pack_int8(t);else if(t>=0&&t<=65535)this._bufferBuilder.append(205),this.pack_uint16(t);else if(t>=-32768&&t<=32767)this._bufferBuilder.append(209),this.pack_int16(t);else if(t>=0&&t<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(t);else if(t>=-2147483648&&t<=2147483647)this._bufferBuilder.append(210),this.pack_int32(t);else if(t>=-9223372036854776e3&&t<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(t);else if(t>=0&&t<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(t);else throw new Error("Invalid integer")}pack_double(t){let e=0;t<0&&(e=1,t=-t);let i=Math.floor(Math.log(t)/Math.LN2),n=t/2**i-1,r=Math.floor(n*2**52),o=2**32,a=e<<31|i+1023<<20|r/o&1048575,c=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(t){let e=Object.keys(t),i=e.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let n=r=>{if(r<e.length){let o=e[r];if(t.hasOwnProperty(o)){this.pack(o);let a=this.pack(t[o]);if(a instanceof Promise)return a.then(()=>n(r+1))}return n(r+1)}};return n(0)}pack_uint8(t){this._bufferBuilder.append(t)}pack_uint16(t){this._bufferBuilder.append(t>>8),this._bufferBuilder.append(t&255)}pack_uint32(t){let e=t&4294967295;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_uint64(t){let e=t/4294967296,i=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(t){this._bufferBuilder.append(t&255)}pack_int16(t){this._bufferBuilder.append((t&65280)>>8),this._bufferBuilder.append(t&255)}pack_int32(t){this._bufferBuilder.append(t>>>24&255),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_int64(t){let e=Math.floor(t/4294967296),i=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new qu,this._textEncoder=new TextEncoder}};var Gm=!0,Wm=!0;function xr(s,t,e){let i=s.match(t);return i&&i.length>=e&&parseFloat(i[e],10)}function cn(s,t,e){if(!s.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){No("Unable to polyfill events");return}let n=s.RTCPeerConnection.prototype,r=n.addEventListener;n.addEventListener=function(a,c){if(a!==t)return r.apply(this,arguments);let l=h=>{let u=e(h);u&&(c.handleEvent?c.handleEvent(u):c(u))};return this._eventMap=this._eventMap||{},this._eventMap[t]||(this._eventMap[t]=new Map),this._eventMap[t].set(c,l),r.apply(this,[a,l])};let o=n.removeEventListener;n.removeEventListener=function(a,c){if(a!==t||!this._eventMap||!this._eventMap[t])return o.apply(this,arguments);if(!this._eventMap[t].has(c))return o.apply(this,arguments);let l=this._eventMap[t].get(c);return this._eventMap[t].delete(c),this._eventMap[t].size===0&&delete this._eventMap[t],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(n,"on"+t,{get(){return this["_on"+t]},set(a){this["_on"+t]&&(this.removeEventListener(t,this["_on"+t]),delete this["_on"+t]),a&&this.addEventListener(t,this["_on"+t]=a)},enumerable:!0,configurable:!0})}function qm(s){return typeof s!="boolean"?new Error("Argument type: "+typeof s+". Please use a boolean."):(Gm=s,s?"adapter.js logging disabled":"adapter.js logging enabled")}function Xm(s){return typeof s!="boolean"?new Error("Argument type: "+typeof s+". Please use a boolean."):(Wm=!s,"adapter.js deprecation warnings "+(s?"disabled":"enabled"))}function No(){if(typeof window=="object"){if(Gm)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function yr(s,t){Wm&&console.warn(s+" is deprecated, please use "+t+" instead.")}function Ym(s){let t={browser:null,version:null};if(typeof s>"u"||!s.navigator||!s.navigator.userAgent)return t.browser="Not a browser.",t;let{navigator:e}=s;if(e.userAgentData&&e.userAgentData.brands){let i=e.userAgentData.brands.find(n=>n.brand==="Chromium");if(i){let n=parseInt(i.version,10);if(n>=90)return{browser:"chrome",version:n}}}if(e.mozGetUserMedia)t.browser="firefox",t.version=parseInt(xr(e.userAgent,/Firefox\/(\d+)\./,1));else if(e.webkitGetUserMedia||s.isSecureContext===!1&&s.webkitRTCPeerConnection)t.browser="chrome",t.version=parseInt(xr(e.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(s.RTCPeerConnection&&e.userAgent.match(/AppleWebKit\/(\d+)\./))t.browser="safari",t.version=parseInt(xr(e.userAgent,/AppleWebKit\/(\d+)\./,1)),t.supportsUnifiedPlan=s.RTCRtpTransceiver&&"currentDirection"in s.RTCRtpTransceiver.prototype,t._safariVersion=xr(e.userAgent,/Version\/(\d+(\.?\d+))/,1);else return t.browser="Not a supported browser.",t;return t}function Hm(s){return Object.prototype.toString.call(s)==="[object Object]"}function Zu(s){return Hm(s)?Object.keys(s).reduce(function(t,e){let i=Hm(s[e]),n=i?Zu(s[e]):s[e],r=i&&!Object.keys(n).length;return n===void 0||r?t:Object.assign(t,{[e]:n})},{}):s}function ju(s,t,e){!t||e.has(t.id)||(e.set(t.id,t),Object.keys(t).forEach(i=>{i.endsWith("Id")?ju(s,s.get(t[i]),e):i.endsWith("Ids")&&t[i].forEach(n=>{ju(s,s.get(n),e)})}))}function Ju(s,t,e){let i=e?"outbound-rtp":"inbound-rtp",n=new Map;if(t===null)return n;let r=[];return s.forEach(o=>{o.type==="track"&&o.trackIdentifier===t.id&&r.push(o)}),r.forEach(o=>{s.forEach(a=>{a.type===i&&a.trackId===o.id&&ju(s,a,n)})}),n}var Il={};Ko(Il,{fixNegotiationNeeded:()=>sd,shimAddTrackRemoveTrack:()=>nd,shimAddTrackRemoveTrackWithNative:()=>Km,shimGetSendersWithDtmf:()=>ed,shimGetUserMedia:()=>Rl,shimMediaStream:()=>Qu,shimOnTrack:()=>td,shimPeerConnection:()=>Pl,shimSenderReceiverGetStats:()=>id});var $m=No;function Rl(s,t){if(t.version>=64)return;let e=s&&s.navigator;if(!e.mediaDevices)return;let i=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let h=typeof a[l]=="object"?a[l]:{ideal:a[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let u=function(d,f){return d?d+f.charAt(0).toUpperCase()+f.slice(1):f==="deviceId"?"sourceId":f};if(h.ideal!==void 0){c.optional=c.optional||[];let d={};typeof h.ideal=="number"?(d[u("min",l)]=h.ideal,c.optional.push(d),d={},d[u("max",l)]=h.ideal,c.optional.push(d)):(d[u("",l)]=h.ideal,c.optional.push(d))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[u("",l)]=h.exact):["min","max"].forEach(d=>{h[d]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[u(d,l)]=h[d])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},n=function(a,c){if(t.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let l=function(h,u,d){u in h&&!(d in h)&&(h[d]=h[u],delete h[u])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=i(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let h=t.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(e.mediaDevices.getSupportedConstraints&&e.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let u;if(l.exact==="environment"||l.ideal==="environment"?u=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(u=["front"]),u)return e.mediaDevices.enumerateDevices().then(d=>{d=d.filter(m=>m.kind==="videoinput");let f=d.find(m=>u.some(v=>m.label.toLowerCase().includes(v)));return!f&&d.length&&u.includes("back")&&(f=d[d.length-1]),f&&(a.video.deviceId=l.exact?{exact:f.deviceId}:{ideal:f.deviceId}),a.video=i(a.video),$m("chrome: "+JSON.stringify(a)),c(a)})}a.video=i(a.video)}return $m("chrome: "+JSON.stringify(a)),c(a)},r=function(a){return t.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){n(a,h=>{e.webkitGetUserMedia(h,c,u=>{l&&l(r(u))})})};if(e.getUserMedia=o.bind(e),e.mediaDevices.getUserMedia){let a=e.mediaDevices.getUserMedia.bind(e.mediaDevices);e.mediaDevices.getUserMedia=function(c){return n(c,l=>a(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function Qu(s){s.MediaStream=s.MediaStream||s.webkitMediaStream}function td(s,t){if(!(t.version>102))if(typeof s=="object"&&s.RTCPeerConnection&&!("ontrack"in s.RTCPeerConnection.prototype)){Object.defineProperty(s.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let e=s.RTCPeerConnection.prototype.setRemoteDescription;s.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=n=>{n.stream.addEventListener("addtrack",r=>{let o;s.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):o={track:r.track};let a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[n.stream],this.dispatchEvent(a)}),n.stream.getTracks().forEach(r=>{let o;s.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.id):o={track:r};let a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[n.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),e.apply(this,arguments)}}else cn(s,"track",e=>(e.transceiver||Object.defineProperty(e,"transceiver",{value:{receiver:e.receiver}}),e))}function ed(s){if(typeof s=="object"&&s.RTCPeerConnection&&!("getSenders"in s.RTCPeerConnection.prototype)&&"createDTMFSender"in s.RTCPeerConnection.prototype){let t=function(n,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=n.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:n}};if(!s.RTCPeerConnection.prototype.getSenders){s.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let n=s.RTCPeerConnection.prototype.addTrack;s.RTCPeerConnection.prototype.addTrack=function(a,c){let l=n.apply(this,arguments);return l||(l=t(this,a),this._senders.push(l)),l};let r=s.RTCPeerConnection.prototype.removeTrack;s.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);let c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}let e=s.RTCPeerConnection.prototype.addStream;s.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],e.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(t(this,o))})};let i=s.RTCPeerConnection.prototype.removeStream;s.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],i.apply(this,[r]),r.getTracks().forEach(o=>{let a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof s=="object"&&s.RTCPeerConnection&&"getSenders"in s.RTCPeerConnection.prototype&&"createDTMFSender"in s.RTCPeerConnection.prototype&&s.RTCRtpSender&&!("dtmf"in s.RTCRtpSender.prototype)){let t=s.RTCPeerConnection.prototype.getSenders;s.RTCPeerConnection.prototype.getSenders=function(){let i=t.apply(this,[]);return i.forEach(n=>n._pc=this),i},Object.defineProperty(s.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function id(s,t){if(t.version>=67||!(typeof s=="object"&&s.RTCPeerConnection&&s.RTCRtpSender&&s.RTCRtpReceiver))return;if(!("getStats"in s.RTCRtpSender.prototype)){let i=s.RTCPeerConnection.prototype.getSenders;i&&(s.RTCPeerConnection.prototype.getSenders=function(){let o=i.apply(this,[]);return o.forEach(a=>a._pc=this),o});let n=s.RTCPeerConnection.prototype.addTrack;n&&(s.RTCPeerConnection.prototype.addTrack=function(){let o=n.apply(this,arguments);return o._pc=this,o}),s.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>Ju(a,o.track,!0))}}if(!("getStats"in s.RTCRtpReceiver.prototype)){let i=s.RTCPeerConnection.prototype.getReceivers;i&&(s.RTCPeerConnection.prototype.getReceivers=function(){let r=i.apply(this,[]);return r.forEach(o=>o._pc=this),r}),cn(s,"track",n=>(n.receiver._pc=n.srcElement,n)),s.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(o=>Ju(o,r.track,!1))}}if(!("getStats"in s.RTCRtpSender.prototype&&"getStats"in s.RTCRtpReceiver.prototype))return;let e=s.RTCPeerConnection.prototype.getStats;s.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof s.MediaStreamTrack){let n=arguments[0],r,o,a;return this.getSenders().forEach(c=>{c.track===n&&(r?a=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===n&&(o?a=!0:o=c),c.track===n)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return e.apply(this,arguments)}}function Km(s){s.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let t=s.RTCPeerConnection.prototype.addTrack;s.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return t.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=t.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};let e=s.RTCPeerConnection.prototype.addStream;s.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(u=>u.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();e.apply(this,arguments);let c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};let i=s.RTCPeerConnection.prototype.removeStream;s.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],i.apply(this,arguments)};let n=s.RTCPeerConnection.prototype.removeTrack;s.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),n.apply(this,arguments)}}function nd(s,t){if(!s.RTCPeerConnection)return;if(s.RTCPeerConnection.prototype.addTrack&&t.version>=65)return Km(s);let e=s.RTCPeerConnection.prototype.getLocalStreams;s.RTCPeerConnection.prototype.getLocalStreams=function(){let h=e.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};let i=s.RTCPeerConnection.prototype.addStream;s.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(f=>f.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let u=new s.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}i.apply(this,[h])};let n=s.RTCPeerConnection.prototype.removeStream;s.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},n.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},s.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let d=[].slice.call(arguments,1);if(d.length!==1||!d[0].getTracks().find(v=>v===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(v=>v.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let m=this._streams[u.id];if(m)m.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let v=new s.MediaStream([h]);this._streams[u.id]=v,this._reverseStreams[v.id]=u,this.addStream(v)}return this.getSenders().find(v=>v.track===h)};function r(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{let f=l._reverseStreams[d],m=l._streams[f.id];u=u.replace(new RegExp(m.id,"g"),f.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function o(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{let f=l._reverseStreams[d],m=l._streams[f.id];u=u.replace(new RegExp(f.id,"g"),m.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(l){let h=s.RTCPeerConnection.prototype[l],u={[l](){let d=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[m=>{let v=r(this,m);d[0].apply(null,[v])},m=>{d[1]&&d[1].apply(null,m)},arguments[2]]):h.apply(this,arguments).then(m=>r(this,m))}};s.RTCPeerConnection.prototype[l]=u[l]});let a=s.RTCPeerConnection.prototype.setLocalDescription;s.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(s.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(s.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:r(this,l)}}),s.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let d;Object.keys(this._streams).forEach(f=>{this._streams[f].getTracks().find(v=>h.track===v)&&(d=this._streams[f])}),d&&(d.getTracks().length===1?this.removeStream(this._reverseStreams[d.id]):d.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Pl(s,t){!s.RTCPeerConnection&&s.webkitRTCPeerConnection&&(s.RTCPeerConnection=s.webkitRTCPeerConnection),s.RTCPeerConnection&&t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){let i=s.RTCPeerConnection.prototype[e],n={[e](){return arguments[0]=new(e==="addIceCandidate"?s.RTCIceCandidate:s.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};s.RTCPeerConnection.prototype[e]=n[e]})}function sd(s,t){t.version>102||cn(s,"negotiationneeded",e=>{let i=e.target;if(!((t.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return e})}var Nl={};Ko(Nl,{shimAddTransceiver:()=>ud,shimCreateAnswer:()=>pd,shimCreateOffer:()=>fd,shimGetDisplayMedia:()=>jm,shimGetParameters:()=>dd,shimGetStats:()=>od,shimGetUserMedia:()=>Ll,shimOnTrack:()=>rd,shimPeerConnection:()=>Dl,shimRTCDataChannel:()=>hd,shimReceiverGetStats:()=>cd,shimRemoveStream:()=>ld,shimSenderGetStats:()=>ad});function Ll(s,t){let e=s&&s.navigator;if(!e.mediaDevices)return;let i=s&&s.MediaStreamTrack;if(e.getUserMedia=function(n,r,o){yr("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),e.mediaDevices.getUserMedia(n).then(r,o)},!(t.version>55&&"autoGainControl"in e.mediaDevices.getSupportedConstraints())){let n=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},r=e.mediaDevices.getUserMedia.bind(e.mediaDevices);if(e.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),n(o.audio,"autoGainControl","mozAutoGainControl"),n(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},i&&i.prototype.getSettings){let o=i.prototype.getSettings;i.prototype.getSettings=function(){let a=o.apply(this,arguments);return n(a,"mozAutoGainControl","autoGainControl"),n(a,"mozNoiseSuppression","noiseSuppression"),a}}if(i&&i.prototype.applyConstraints){let o=i.prototype.applyConstraints;i.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),n(a,"autoGainControl","mozAutoGainControl"),n(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function jm(s,t){s.navigator.mediaDevices&&(s.navigator.mediaDevices&&"getDisplayMedia"in s.navigator.mediaDevices||(s.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let n=new DOMException("getDisplayMedia without video constraints is undefined");return n.name="NotFoundError",n.code=8,Promise.reject(n)}return i.video===!0?i.video={mediaSource:t}:i.video.mediaSource=t,s.navigator.mediaDevices.getUserMedia(i)}))}function rd(s){typeof s=="object"&&s.RTCTrackEvent&&"receiver"in s.RTCTrackEvent.prototype&&!("transceiver"in s.RTCTrackEvent.prototype)&&Object.defineProperty(s.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Dl(s,t){typeof s!="object"||!(s.RTCPeerConnection||s.mozRTCPeerConnection)||(!s.RTCPeerConnection&&s.mozRTCPeerConnection&&(s.RTCPeerConnection=s.mozRTCPeerConnection),t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){let i=s.RTCPeerConnection.prototype[e],n={[e](){return arguments[0]=new(e==="addIceCandidate"?s.RTCIceCandidate:s.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};s.RTCPeerConnection.prototype[e]=n[e]}))}function od(s,t){if(typeof s!="object"||!(s.RTCPeerConnection||s.mozRTCPeerConnection)||t.version>=151)return;let e={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=s.RTCPeerConnection.prototype.getStats;s.RTCPeerConnection.prototype.getStats=function(){let[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[r||null]).then(c=>{if(t.version<53&&!o)try{c.forEach(l=>{l.type=e[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,u)=>{c.set(u,Object.assign({},h,{type:e[h.type]||h.type}))})}return c}).then(o,a)}}function ad(s){if(!(typeof s=="object"&&s.RTCPeerConnection&&s.RTCRtpSender)||s.RTCRtpSender&&"getStats"in s.RTCRtpSender.prototype)return;let t=s.RTCPeerConnection.prototype.getSenders;t&&(s.RTCPeerConnection.prototype.getSenders=function(){let n=t.apply(this,[]);return n.forEach(r=>r._pc=this),n});let e=s.RTCPeerConnection.prototype.addTrack;e&&(s.RTCPeerConnection.prototype.addTrack=function(){let n=e.apply(this,arguments);return n._pc=this,n}),s.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function cd(s){if(!(typeof s=="object"&&s.RTCPeerConnection&&s.RTCRtpSender)||s.RTCRtpSender&&"getStats"in s.RTCRtpReceiver.prototype)return;let t=s.RTCPeerConnection.prototype.getReceivers;t&&(s.RTCPeerConnection.prototype.getReceivers=function(){let i=t.apply(this,[]);return i.forEach(n=>n._pc=this),i}),cn(s,"track",e=>(e.receiver._pc=e.srcElement,e)),s.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function ld(s){!s.RTCPeerConnection||"removeStream"in s.RTCPeerConnection.prototype||(s.RTCPeerConnection.prototype.removeStream=function(e){yr("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&e.getTracks().includes(i.track)&&this.removeTrack(i)})})}function hd(s){s.DataChannel&&!s.RTCDataChannel&&(s.RTCDataChannel=s.DataChannel)}function ud(s,t){if(!(typeof s=="object"&&s.RTCPeerConnection)||t.version>=110)return;let e=s.RTCPeerConnection.prototype.addTransceiver;e&&(s.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let n=arguments[1]&&arguments[1].sendEncodings;n===void 0&&(n=[]),n=[...n];let r=n.length>0;r&&n.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=e.apply(this,arguments);if(r){let{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=n,a.sendEncodings=n,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function dd(s,t){if(!(typeof s=="object"&&s.RTCRtpSender)||t.version>=110)return;let e=s.RTCRtpSender.prototype.getParameters;e&&(s.RTCRtpSender.prototype.getParameters=function(){let n=e.apply(this,arguments);return"encodings"in n||(n.encodings=[].concat(this.sendEncodings||[{}])),n})}function fd(s,t){if(!(typeof s=="object"&&s.RTCPeerConnection)||t.version>=110)return;let e=s.RTCPeerConnection.prototype.createOffer;s.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}function pd(s,t){if(!(typeof s=="object"&&s.RTCPeerConnection)||t.version>=110)return;let e=s.RTCPeerConnection.prototype.createAnswer;s.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}var Fl={};Ko(Fl,{shimAudioContext:()=>Md,shimCallbacksAPI:()=>vd,shimConstraints:()=>Zm,shimCreateOfferLegacy:()=>Sd,shimGetUserMedia:()=>xd,shimLocalStreamsAPI:()=>md,shimRTCIceServerUrls:()=>yd,shimRemoteStreamsAPI:()=>gd,shimTrackEventTransceiver:()=>_d});function md(s){if(!(typeof s!="object"||!s.RTCPeerConnection)){if("getLocalStreams"in s.RTCPeerConnection.prototype||(s.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in s.RTCPeerConnection.prototype)){let t=s.RTCPeerConnection.prototype.addTrack;s.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(n=>t.call(this,n,i)),i.getVideoTracks().forEach(n=>t.call(this,n,i))},s.RTCPeerConnection.prototype.addTrack=function(i,...n){return n&&n.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),t.apply(this,arguments)}}"removeStream"in s.RTCPeerConnection.prototype||(s.RTCPeerConnection.prototype.removeStream=function(e){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(e);if(i===-1)return;this._localStreams.splice(i,1);let n=e.getTracks();this.getSenders().forEach(r=>{n.includes(r.track)&&this.removeTrack(r)})})}}function gd(s){if(!(typeof s!="object"||!s.RTCPeerConnection)&&("getRemoteStreams"in s.RTCPeerConnection.prototype||(s.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in s.RTCPeerConnection.prototype))){Object.defineProperty(s.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(e){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=e),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(n=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(n))return;this._remoteStreams.push(n);let r=new Event("addstream");r.stream=n,this.dispatchEvent(r)})})}});let t=s.RTCPeerConnection.prototype.setRemoteDescription;s.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(n){n.streams.forEach(r=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(r)>=0)return;i._remoteStreams.push(r);let o=new Event("addstream");o.stream=r,i.dispatchEvent(o)})}),t.apply(i,arguments)}}}function vd(s){if(typeof s!="object"||!s.RTCPeerConnection)return;let t=s.RTCPeerConnection.prototype,e=t.createOffer,i=t.createAnswer,n=t.setLocalDescription,r=t.setRemoteDescription,o=t.addIceCandidate;t.createOffer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],d=e.apply(this,[u]);return h?(d.then(l,h),Promise.resolve()):d},t.createAnswer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],d=i.apply(this,[u]);return h?(d.then(l,h),Promise.resolve()):d};let a=function(c,l,h){let u=n.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u};t.setLocalDescription=a,a=function(c,l,h){let u=r.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},t.setRemoteDescription=a,a=function(c,l,h){let u=o.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},t.addIceCandidate=a}function xd(s){let t=s&&s.navigator;if(t.mediaDevices&&t.mediaDevices.getUserMedia){let e=t.mediaDevices,i=e.getUserMedia.bind(e);t.mediaDevices.getUserMedia=n=>i(Zm(n))}!t.getUserMedia&&t.mediaDevices&&t.mediaDevices.getUserMedia&&(t.getUserMedia=function(i,n,r){t.mediaDevices.getUserMedia(i).then(n,r)}.bind(t))}function Zm(s){return s&&s.video!==void 0?Object.assign({},s,{video:Zu(s.video)}):s}function yd(s){if(!s.RTCPeerConnection)return;let t=s.RTCPeerConnection;s.RTCPeerConnection=function(i,n){if(i&&i.iceServers){let r=[];for(let o=0;o<i.iceServers.length;o++){let a=i.iceServers[o];a.urls===void 0&&a.url?(yr("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(i.iceServers[o])}i.iceServers=r}return new t(i,n)},s.RTCPeerConnection.prototype=t.prototype,"generateCertificate"in t&&Object.defineProperty(s.RTCPeerConnection,"generateCertificate",{get(){return t.generateCertificate}})}function _d(s){typeof s=="object"&&s.RTCTrackEvent&&"receiver"in s.RTCTrackEvent.prototype&&!("transceiver"in s.RTCTrackEvent.prototype)&&Object.defineProperty(s.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Sd(s){let t=s.RTCPeerConnection.prototype.createOffer;s.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let n=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&n?n.direction==="sendrecv"?n.setDirection?n.setDirection("sendonly"):n.direction="sendonly":n.direction==="recvonly"&&(n.setDirection?n.setDirection("inactive"):n.direction="inactive"):i.offerToReceiveAudio===!0&&!n&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return t.apply(this,arguments)}}function Md(s){typeof s!="object"||s.AudioContext||(s.AudioContext=s.webkitAudioContext)}var Ed={};Ko(Ed,{removeExtmapAllowMixed:()=>kl,shimAddIceCandidateNullOrEmpty:()=>ko,shimConnectionState:()=>Ul,shimMaxMessageSize:()=>Oo,shimParameterlessSetLocalDescription:()=>Bo,shimRTCIceCandidate:()=>Fo,shimRTCIceCandidateRelayProtocol:()=>Ol,shimSendThrowTypeError:()=>Uo});var _r=ef(Td());function Fo(s){if(!s.RTCIceCandidate||s.RTCIceCandidate&&"foundation"in s.RTCIceCandidate.prototype)return;let t=s.RTCIceCandidate;s.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let n=new t(i),r=_r.default.parseCandidate(i.candidate);for(let o in r)o in n||Object.defineProperty(n,o,{value:r[o]});return n.toJSON=function(){return{candidate:n.candidate,sdpMid:n.sdpMid,sdpMLineIndex:n.sdpMLineIndex,usernameFragment:n.usernameFragment}},n}return new t(i)},s.RTCIceCandidate.prototype=t.prototype,cn(s,"icecandidate",e=>(e.candidate&&Object.defineProperty(e,"candidate",{value:new s.RTCIceCandidate(e.candidate),writable:"false"}),e))}function Ol(s){!s.RTCIceCandidate||s.RTCIceCandidate&&"relayProtocol"in s.RTCIceCandidate.prototype||cn(s,"icecandidate",t=>{if(t.candidate){let e=_r.default.parseCandidate(t.candidate.candidate);e.type==="relay"&&(t.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[e.priority>>24])}return t})}function Oo(s,t){if(!s.RTCPeerConnection||t.browser==="chrome"&&t.version>102||t.browser==="firefox"&&t.version>=113)return;"sctp"in s.RTCPeerConnection.prototype||Object.defineProperty(s.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let e=function(a){if(!a||!a.sdp)return!1;let c=_r.default.splitSections(a.sdp);return c.shift(),c.some(l=>{let h=_r.default.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},i=function(a){let c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},n=function(a){let c=65536;return t.browser==="firefox"&&(t.version<57?a===-1?c=16384:c=2147483637:t.version<60?c=t.version===57?65535:65536:c=2147483637),c},r=function(a,c){let l=65536;t.browser==="firefox"&&t.version===57&&(l=65535);let h=_r.default.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):t.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=s.RTCPeerConnection.prototype.setRemoteDescription;s.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,t.browser==="chrome"&&t.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(e(arguments[0])){let c=i(arguments[0]),l=n(c),h=r(arguments[0],c),u;l===0&&h===0?u=Number.POSITIVE_INFINITY:l===0||h===0?u=Math.max(l,h):u=Math.min(l,h);let d={};Object.defineProperty(d,"maxMessageSize",{get(){return u}}),this._sctp=d}return o.apply(this,arguments)}}function Uo(s,t){if(!(s.RTCPeerConnection&&"createDataChannel"in s.RTCPeerConnection.prototype)||t.browser==="chrome"&&t.version>=149||t.browser==="firefox"&&t.version>60)return;function e(n,r){let o=n.send;n.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(n.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(n,arguments)}}let i=s.RTCPeerConnection.prototype.createDataChannel;s.RTCPeerConnection.prototype.createDataChannel=function(){let r=i.apply(this,arguments);return e(r,this),r},cn(s,"datachannel",n=>(e(n.channel,n.target),n))}function Ul(s){if(!s.RTCPeerConnection||"connectionState"in s.RTCPeerConnection.prototype)return;let t=s.RTCPeerConnection.prototype;Object.defineProperty(t,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(t,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(e){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),e&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=e)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(e=>{let i=t[e];t[e]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=n=>{let r=n.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let o=new Event("connectionstatechange",n);r.dispatchEvent(o)}return n},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function kl(s,t){if(!s.RTCPeerConnection||t.browser==="chrome"&&t.version>=71||t.browser==="safari"&&t._safariVersion>=13.1)return;let e=s.RTCPeerConnection.prototype.setRemoteDescription;s.RTCPeerConnection.prototype.setRemoteDescription=function(n){if(n&&n.sdp&&n.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=n.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);s.RTCSessionDescription&&n instanceof s.RTCSessionDescription?arguments[0]=new s.RTCSessionDescription({type:n.type,sdp:r}):n.sdp=r}return e.apply(this,arguments)}}function ko(s,t){if(!(s.RTCPeerConnection&&s.RTCPeerConnection.prototype))return;let e=s.RTCPeerConnection.prototype.addIceCandidate;!e||e.length===0||(s.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(t.browser==="chrome"&&t.version<78||t.browser==="firefox"&&t.version<68||t.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():e.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Bo(s,t){if(!(s.RTCPeerConnection&&s.RTCPeerConnection.prototype))return;let e=s.RTCPeerConnection.prototype.setLocalDescription;!e||e.length===0||(s.RTCPeerConnection.prototype.setLocalDescription=function(){let n=arguments[0]||{};if(typeof n!="object"||n.type&&n.sdp)return e.apply(this,arguments);if(n={type:n.type,sdp:n.sdp},!n.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":n.type="offer";break;default:n.type="answer";break}return n.sdp||n.type!=="offer"&&n.type!=="answer"?e.apply(this,[n]):(n.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>e.apply(this,[o]))})}var RS=ef(Td());function Jm({window:s}={},t={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let e=No,i=Ym(s),n={browserDetails:i,commonShim:Ed,extractVersion:xr,disableLog:qm,disableWarnings:Xm,sdp:RS};switch(i.browser){case"chrome":if(!Il||!Pl||!t.shimChrome)return e("Chrome shim is not included in this adapter release."),n;if(i.version===null)return e("Chrome shim can not determine version, not shimming."),n;e("adapter.js shimming chrome."),n.browserShim=Il,ko(s,i),Bo(s,i),Rl(s,i),Qu(s,i),Pl(s,i),td(s,i),nd(s,i),ed(s,i),id(s,i),sd(s,i),Fo(s,i),Ol(s,i),Ul(s,i),Oo(s,i),Uo(s,i),kl(s,i);break;case"firefox":if(!Nl||!Dl||!t.shimFirefox)return e("Firefox shim is not included in this adapter release."),n;e("adapter.js shimming firefox."),n.browserShim=Nl,ko(s,i),Bo(s,i),Ll(s,i),Dl(s,i),od(s,i),rd(s,i),ld(s,i),ad(s,i),cd(s,i),hd(s,i),ud(s,i),dd(s,i),fd(s,i),pd(s,i),Fo(s,i),Ul(s,i),Oo(s,i),Uo(s,i);break;case"safari":if(!Fl||!t.shimSafari)return e("Safari shim is not included in this adapter release."),n;e("adapter.js shimming safari."),n.browserShim=Fl,ko(s,i),Bo(s,i),yd(s,i),Sd(s,i),vd(s,i),md(s,i),gd(s,i),_d(s,i),xd(s,i),Md(s,i),Fo(s,i),Ol(s,i),Oo(s,i),Uo(s,i),kl(s,i);break;default:e("Unsupported browser!");break}return n}var PS=Jm({window:typeof window>"u"?void 0:window}),wd=PS;function As(s,t,e,i){Object.defineProperty(s,t,{get:e,set:i,enumerable:!0,configurable:!0})}var zl=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=t=>{let e=[],i=t.byteLength,n=Math.ceil(i/this.chunkedMTU),r=0,o=0;for(;o<i;){let a=Math.min(i,o+this.chunkedMTU),c=t.slice(o,a),l={__peerData:this._dataCount,n:r,data:c,total:n};e.push(l),o=a,r++}return this._dataCount++,e}}};function IS(s){let t=0;for(let n of s)t+=n.byteLength;let e=new Uint8Array(t),i=0;for(let n of s)e.set(n,i),i+=n.byteLength;return e}var Ad=wd.default||wd,zo=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let s=this.getBrowser(),t=this.getVersion();return this.supportedBrowsers.includes(s)?s==="chrome"?t>=this.minChromeVersion:s==="firefox"?t>=this.minFirefoxVersion:s==="safari"?!this.isIOS&&t>=this.minSafariVersion:!1:!1}getBrowser(){return Ad.browserDetails.browser}getVersion(){return Ad.browserDetails.version||0}isUnifiedPlanSupported(){let s=this.getBrowser(),t=Ad.browserDetails.version||0;if(s==="chrome"&&t<this.minChromeVersion)return!1;if(s==="firefox"&&t>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let e,i=!1;try{e=new RTCPeerConnection,e.addTransceiver("audio"),i=!0}catch{}finally{e&&e.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},LS=s=>!s||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(s),t0=()=>Math.random().toString(36).slice(2),Qm={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},Cd=class extends zl{noop(){}blobToArrayBuffer(t,e){let i=new FileReader;return i.onload=function(n){n.target&&e(n.target.result)},i.readAsArrayBuffer(t),i}binaryStringToArrayBuffer(t){let e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i)&255;return e.buffer}isSecure(){return location.protocol==="https:"}constructor(...t){super(...t),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Qm,this.browser=zo.getBrowser(),this.browserVersion=zo.getVersion(),this.pack=Ku,this.unpack=$u,this.supports=(function(){let e={browser:zo.isBrowserSupported(),webRTC:zo.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!e.webRTC)return e;let i;try{i=new RTCPeerConnection(Qm),e.audioVideo=!0;let n;try{n=i.createDataChannel("_PEERJSTEST",{ordered:!0}),e.data=!0,e.reliable=!!n.ordered;try{n.binaryType="blob",e.binaryBlob=!zo.isIOS}catch{}}catch{}finally{n&&n.close()}}catch{}finally{i&&i.close()}return e})(),this.validateId=LS,this.randomToken=t0}},Mi=new Cd,DS="PeerJS: ";var Rd=class{get logLevel(){return this._logLevel}set logLevel(t){this._logLevel=t}log(...t){this._logLevel>=3&&this._print(3,...t)}warn(...t){this._logLevel>=2&&this._print(2,...t)}error(...t){this._logLevel>=1&&this._print(1,...t)}setLogFunction(t){this._print=t}_print(t,...e){let i=[DS,...e];for(let n in i)i[n]instanceof Error&&(i[n]="("+i[n].name+") "+i[n].message);t>=3?console.log(...i):t>=2?console.warn("WARNING",...i):t>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},Et=new Rd,zd={},NS=Object.prototype.hasOwnProperty,di="~";function Wo(){}Object.create&&(Wo.prototype=Object.create(null),new Wo().__proto__||(di=!1));function FS(s,t,e){this.fn=s,this.context=t,this.once=e||!1}function e0(s,t,e,i,n){if(typeof e!="function")throw new TypeError("The listener must be a function");var r=new FS(e,i||s,n),o=di?di+t:t;return s._events[o]?s._events[o].fn?s._events[o]=[s._events[o],r]:s._events[o].push(r):(s._events[o]=r,s._eventsCount++),s}function Bl(s,t){--s._eventsCount===0?s._events=new Wo:delete s._events[t]}function ai(){this._events=new Wo,this._eventsCount=0}ai.prototype.eventNames=function(){var t=[],e,i;if(this._eventsCount===0)return t;for(i in e=this._events)NS.call(e,i)&&t.push(di?i.slice(1):i);return Object.getOwnPropertySymbols?t.concat(Object.getOwnPropertySymbols(e)):t};ai.prototype.listeners=function(t){var e=di?di+t:t,i=this._events[e];if(!i)return[];if(i.fn)return[i.fn];for(var n=0,r=i.length,o=new Array(r);n<r;n++)o[n]=i[n].fn;return o};ai.prototype.listenerCount=function(t){var e=di?di+t:t,i=this._events[e];return i?i.fn?1:i.length:0};ai.prototype.emit=function(t,e,i,n,r,o){var a=di?di+t:t;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,h,u;if(c.fn){switch(c.once&&this.removeListener(t,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,e),!0;case 3:return c.fn.call(c.context,e,i),!0;case 4:return c.fn.call(c.context,e,i,n),!0;case 5:return c.fn.call(c.context,e,i,n,r),!0;case 6:return c.fn.call(c.context,e,i,n,r,o),!0}for(u=1,h=new Array(l-1);u<l;u++)h[u-1]=arguments[u];c.fn.apply(c.context,h)}else{var d=c.length,f;for(u=0;u<d;u++)switch(c[u].once&&this.removeListener(t,c[u].fn,void 0,!0),l){case 1:c[u].fn.call(c[u].context);break;case 2:c[u].fn.call(c[u].context,e);break;case 3:c[u].fn.call(c[u].context,e,i);break;case 4:c[u].fn.call(c[u].context,e,i,n);break;default:if(!h)for(f=1,h=new Array(l-1);f<l;f++)h[f-1]=arguments[f];c[u].fn.apply(c[u].context,h)}}return!0};ai.prototype.on=function(t,e,i){return e0(this,t,e,i,!1)};ai.prototype.once=function(t,e,i){return e0(this,t,e,i,!0)};ai.prototype.removeListener=function(t,e,i,n){var r=di?di+t:t;if(!this._events[r])return this;if(!e)return Bl(this,r),this;var o=this._events[r];if(o.fn)o.fn===e&&(!n||o.once)&&(!i||o.context===i)&&Bl(this,r);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==e||n&&!o[a].once||i&&o[a].context!==i)&&c.push(o[a]);c.length?this._events[r]=c.length===1?c[0]:c:Bl(this,r)}return this};ai.prototype.removeAllListeners=function(t){var e;return t?(e=di?di+t:t,this._events[e]&&Bl(this,e)):(this._events=new Wo,this._eventsCount=0),this};ai.prototype.off=ai.prototype.removeListener;ai.prototype.addListener=ai.prototype.on;ai.prefixed=di;ai.EventEmitter=ai;zd=ai;var Cs={};As(Cs,"ConnectionType",()=>es);As(Cs,"PeerErrorType",()=>Le);As(Cs,"BaseConnectionErrorType",()=>Pd);As(Cs,"DataConnectionErrorType",()=>Vd);As(Cs,"SerializationType",()=>Yl);As(Cs,"SocketEventType",()=>ts);As(Cs,"ServerMessageType",()=>oi);var es=(function(s){return s.Data="data",s.Media="media",s})({}),Le=(function(s){return s.BrowserIncompatible="browser-incompatible",s.Disconnected="disconnected",s.InvalidID="invalid-id",s.InvalidKey="invalid-key",s.Network="network",s.PeerUnavailable="peer-unavailable",s.SslUnavailable="ssl-unavailable",s.ServerError="server-error",s.SocketError="socket-error",s.SocketClosed="socket-closed",s.UnavailableID="unavailable-id",s.WebRTC="webrtc",s})({}),Pd=(function(s){return s.NegotiationFailed="negotiation-failed",s.ConnectionClosed="connection-closed",s})({}),Vd=(function(s){return s.NotOpenYet="not-open-yet",s.MessageToBig="message-too-big",s})({}),Yl=(function(s){return s.Binary="binary",s.BinaryUTF8="binary-utf8",s.JSON="json",s.None="raw",s})({}),ts=(function(s){return s.Message="message",s.Disconnected="disconnected",s.Error="error",s.Close="close",s})({}),oi=(function(s){return s.Heartbeat="HEARTBEAT",s.Candidate="CANDIDATE",s.Offer="OFFER",s.Answer="ANSWER",s.Open="OPEN",s.Error="ERROR",s.IdTaken="ID-TAKEN",s.InvalidKey="INVALID-KEY",s.Leave="LEAVE",s.Expire="EXPIRE",s})({}),i0="1.5.5",Id=class extends zd.EventEmitter{constructor(t,e,i,n,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=t?"wss://":"ws://";this._baseUrl=a+e+":"+i+n+"peerjs?key="+r}start(t,e){this._id=t;let i=`${this._baseUrl}&id=${t}&token=${e}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+i0),this._disconnected=!1,this._socket.onmessage=n=>{let r;try{r=JSON.parse(n.data),Et.log("Server message received:",r)}catch{Et.log("Invalid server message",n.data);return}this.emit(ts.Message,r)},this._socket.onclose=n=>{this._disconnected||(Et.log("Socket closed.",n),this._cleanup(),this._disconnected=!0,this.emit(ts.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Et.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Et.log("Cannot send heartbeat, because socket closed");return}let t=JSON.stringify({type:oi.Heartbeat});this._socket.send(t),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let t=[...this._messagesQueue];this._messagesQueue=[];for(let e of t)this.send(e)}send(t){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(t);return}if(!t.type){this.emit(ts.Error,"Invalid message");return}if(!this._wsOpen())return;let e=JSON.stringify(t);this._socket.send(e)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},Vl=class{constructor(t){this.connection=t}startConnection(t){let e=this._startPeerConnection();if(this.connection.peerConnection=e,this.connection.type===es.Media&&t._stream&&this._addTracksToConnection(t._stream,e),t.originator){let i=this.connection,n={ordered:!!t.reliable},r=e.createDataChannel(i.label,n);i._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",t.sdp)}_startPeerConnection(){Et.log("Creating RTCPeerConnection.");let t=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(t),t}_setupListeners(t){let e=this.connection.peer,i=this.connection.connectionId,n=this.connection.type,r=this.connection.provider;Et.log("Listening for ICE candidates."),t.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Et.log(`Received ICE candidates for ${e}:`,o.candidate),r.socket.send({type:oi.Candidate,payload:{candidate:o.candidate,type:n,connectionId:i},dst:e}))},t.oniceconnectionstatechange=()=>{switch(t.iceConnectionState){case"failed":Et.log("iceConnectionState is failed, closing connections to "+e),this.connection.emitError(Pd.NegotiationFailed,"Negotiation of connection to "+e+" failed."),this.connection.close();break;case"closed":Et.log("iceConnectionState is closed, closing connections to "+e),this.connection.emitError(Pd.ConnectionClosed,"Connection to "+e+" closed."),this.connection.close();break;case"disconnected":Et.log("iceConnectionState changed to disconnected on the connection with "+e);break;case"completed":t.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",t.iceConnectionState)},Et.log("Listening for data channel"),t.ondatachannel=o=>{Et.log("Received data channel");let a=o.channel;r.getConnection(e,i)._initializeDataChannel(a)},Et.log("Listening for remote stream"),t.ontrack=o=>{Et.log("Received remote stream");let a=o.streams[0],c=r.getConnection(e,i);if(c.type===es.Media){let l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){Et.log("Cleaning up PeerConnection to "+this.connection.peer);let t=this.connection.peerConnection;if(!t)return;this.connection.peerConnection=null,t.onicecandidate=t.oniceconnectionstatechange=t.ondatachannel=t.ontrack=()=>{};let e=t.signalingState!=="closed",i=!1,n=this.connection.dataChannel;n&&(i=!!n.readyState&&n.readyState!=="closed"),(e||i)&&t.close()}async _makeOffer(){let t=this.connection.peerConnection,e=this.connection.provider;try{let i=await t.createOffer(this.connection.options.constraints);Et.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await t.setLocalDescription(i),Et.log("Set localDescription:",i,`for:${this.connection.peer}`);let n={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===es.Data){let r=this.connection;n={...n,label:r.label,reliable:r.reliable,serialization:r.serialization}}e.socket.send({type:oi.Offer,payload:n,dst:this.connection.peer})}catch(n){n!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(e.emitError(Le.WebRTC,n),Et.log("Failed to setLocalDescription, ",n))}}catch(i){e.emitError(Le.WebRTC,i),Et.log("Failed to createOffer, ",i)}}async _makeAnswer(){let t=this.connection.peerConnection,e=this.connection.provider;try{let i=await t.createAnswer();Et.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await t.setLocalDescription(i),Et.log("Set localDescription:",i,`for:${this.connection.peer}`),e.socket.send({type:oi.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(n){e.emitError(Le.WebRTC,n),Et.log("Failed to setLocalDescription, ",n)}}catch(i){e.emitError(Le.WebRTC,i),Et.log("Failed to create answer, ",i)}}async handleSDP(t,e){e=new RTCSessionDescription(e);let i=this.connection.peerConnection,n=this.connection.provider;Et.log("Setting remote description",e);let r=this;try{await i.setRemoteDescription(e),Et.log(`Set remoteDescription:${t} for:${this.connection.peer}`),t==="OFFER"&&await r._makeAnswer()}catch(o){n.emitError(Le.WebRTC,o),Et.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(t){Et.log("handleCandidate:",t);try{await this.connection.peerConnection.addIceCandidate(t),Et.log(`Added ICE candidate for:${this.connection.peer}`)}catch(e){this.connection.provider.emitError(Le.WebRTC,e),Et.log("Failed to handleCandidate, ",e)}}_addTracksToConnection(t,e){if(Et.log(`add tracks from stream ${t.id} to peer connection`),!e.addTrack)return Et.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");t.getTracks().forEach(i=>{e.addTrack(i,t)})}_addStreamToMediaConnection(t,e){Et.log(`add stream ${t.id} to media connection ${e.connectionId}`),e.addStream(t)}},Hl=class extends zd.EventEmitter{emitError(t,e){Et.error("Error:",e),this.emit("error",new Ld(`${t}`,e))}},Ld=class extends Error{constructor(t,e){typeof e=="string"?super(e):(super(),Object.assign(this,e)),this.type=t}},Gl=class extends Hl{get open(){return this._open}constructor(t,e,i){super(),this.peer=t,this.provider=e,this.options=i,this._open=!1,this.metadata=i.metadata}},Od,Ho=class Ho extends Gl{get type(){return es.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(t,e,i){super(t,e,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||Ho.ID_PREFIX+Mi.randomToken(),this._negotiator=new Vl(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{Et.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Et.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(t){Et.log("Receiving stream",t),this._remoteStream=t,super.emit("stream",t)}handleMessage(t){let e=t.type,i=t.payload;switch(t.type){case oi.Answer:this._negotiator.handleSDP(e,i.sdp),this._open=!0;break;case oi.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:Et.warn(`Unrecognized message type:${e} from peer:${this.peer}`);break}}answer(t,e={}){if(this._localStream){Et.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=t,e&&e.sdpTransform&&(this.options.sdpTransform=e.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:t});let i=this.provider._getMessages(this.connectionId);for(let n of i)this.handleMessage(n);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};Od=new WeakMap,Mr(Ho,Od,Ho.ID_PREFIX="mc_");var Wl=Ho,Dd=class{constructor(t){this._options=t}_buildRequest(t){let e=this._options.secure?"https":"http",{host:i,port:n,path:r,key:o}=this._options,a=new URL(`${e}://${i}:${n}${r}${o}/${t}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",i0),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let t=await this._buildRequest("id");if(t.status!==200)throw new Error(`Error. Status:${t.status}`);return t.text()}catch(t){Et.error("Error retrieving ID",t);let e="";throw this._options.path==="/"&&this._options.host!==Mi.CLOUD_HOST&&(e=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+e)}}async listAllPeers(){try{let t=await this._buildRequest("peers");if(t.status!==200){if(t.status===401){let e="";throw this._options.host===Mi.CLOUD_HOST?e="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":e="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+e)}throw new Error(`Error. Status:${t.status}`)}return t.json()}catch(t){throw Et.error("Error retrieving list peers",t),new Error("Could not get list peers from the server."+t)}}},Ud,kd,ws=class ws extends Gl{get type(){return es.Data}constructor(t,e,i){super(t,e,i),this.connectionId=this.options.connectionId||ws.ID_PREFIX+t0(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new Vl(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{Et.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=e=>{Et.log(`DC#${this.connectionId} dc onmessage:`,e.data)},this.dataChannel.onclose=()=>{Et.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(t){if(t?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(t,e=!1){if(!this.open){this.emitError(Vd.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(t,e)}async handleMessage(t){let e=t.payload;switch(t.type){case oi.Answer:await this._negotiator.handleSDP(t.type,e.sdp);break;case oi.Candidate:await this._negotiator.handleCandidate(e.candidate);break;default:Et.warn("Unrecognized message type:",t.type,"from peer:",this.peer);break}}};Ud=new WeakMap,kd=new WeakMap,Mr(ws,Ud,ws.ID_PREFIX="dc_"),Mr(ws,kd,ws.MAX_BUFFERED_AMOUNT=8388608);var ql=ws,qo=class extends ql{get bufferSize(){return this._bufferSize}_initializeDataChannel(t){super._initializeDataChannel(t),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",e=>this._handleDataMessage(e))}_bufferedSend(t){(this._buffering||!this._trySend(t))&&(this._buffer.push(t),this._bufferSize=this._buffer.length)}_trySend(t){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>ql.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(t)}catch(e){return Et.error(`DC#:${this.connectionId} Error when sending:`,e),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let t=this._buffer[0];this._trySend(t)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(t){if(t?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...t){super(...t),this._buffer=[],this._bufferSize=0,this._buffering=!1}},Vo=class extends qo{close(t){super.close(t),this._chunkedData={}}constructor(t,e,i){super(t,e,i),this.chunker=new zl,this.serialization=Yl.Binary,this._chunkedData={}}_handleDataMessage({data:t}){let e=$u(t),i=e.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(e);return}this.emit("data",e)}_handleChunk(t){let e=t.__peerData,i=this._chunkedData[e]||{data:[],count:0,total:t.total};if(i.data[t.n]=new Uint8Array(t.data),i.count++,this._chunkedData[e]=i,i.total===i.count){delete this._chunkedData[e];let n=IS(i.data);this._handleDataMessage({data:n})}}_send(t,e){let i=Ku(t);if(i instanceof Promise)return this._send_blob(i);if(!e&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(t){let e=await t;if(e.byteLength>this.chunker.chunkedMTU){this._sendChunks(e);return}this._bufferedSend(e)}_sendChunks(t){let e=this.chunker.chunk(t);Et.log(`DC#${this.connectionId} Try to send ${e.length} chunks...`);for(let i of e)this.send(i,!0)}},Nd=class extends qo{_handleDataMessage({data:t}){super.emit("data",t)}_send(t,e){this._bufferedSend(t)}constructor(...t){super(...t),this.serialization=Yl.None}},Fd=class extends qo{_handleDataMessage({data:t}){let e=this.parse(this.decoder.decode(t)),i=e.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",e)}_send(t,e){let i=this.encoder.encode(this.stringify(t));if(i.byteLength>=Mi.chunkedMTU){this.emitError(Vd.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...t){super(...t),this.serialization=Yl.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var Bd,Go=class Go extends Hl{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let t=Object.create(null);for(let[e,i]of this._connections)t[e]=i;return t}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(t,e){super(),this._serializers={raw:Nd,json:Fd,binary:Vo,"binary-utf8":Vo,default:Vo},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(t&&t.constructor==Object?e=t:t&&(i=t.toString()),e={debug:0,host:Mi.CLOUD_HOST,port:Mi.CLOUD_PORT,path:"/",key:Go.DEFAULT_KEY,token:Mi.randomToken(),config:Mi.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...e},this._options=e,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==Mi.CLOUD_HOST?this._options.secure=Mi.isSecure():this._options.host==Mi.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Et.setLogFunction(this._options.logFunction),Et.logLevel=this._options.debug||0,this._api=new Dd(e),this._socket=this._createServerConnection(),!Mi.supports.audioVideo&&!Mi.supports.data){this._delayedAbort(Le.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!Mi.validateId(i)){this._delayedAbort(Le.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(n=>this._initialize(n)).catch(n=>this._abort(Le.ServerError,n))}_createServerConnection(){let t=new Id(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return t.on(ts.Message,e=>{this._handleMessage(e)}),t.on(ts.Error,e=>{this._abort(Le.SocketError,e)}),t.on(ts.Disconnected,()=>{this.disconnected||(this.emitError(Le.Network,"Lost connection to server."),this.disconnect())}),t.on(ts.Close,()=>{this.disconnected||this._abort(Le.SocketClosed,"Underlying socket is already closed.")}),t}_initialize(t){this._id=t,this.socket.start(t,this._options.token)}_handleMessage(t){let e=t.type,i=t.payload,n=t.src;switch(e){case oi.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case oi.Error:this._abort(Le.ServerError,i.msg);break;case oi.IdTaken:this._abort(Le.UnavailableID,`ID "${this.id}" is taken`);break;case oi.InvalidKey:this._abort(Le.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case oi.Leave:Et.log(`Received leave message from ${n}`),this._cleanupPeer(n),this._connections.delete(n);break;case oi.Expire:this.emitError(Le.PeerUnavailable,`Could not connect to peer ${n}`);break;case oi.Offer:{let r=i.connectionId,o=this.getConnection(n,r);if(o&&(o.close(),Et.warn(`Offer received for existing Connection ID:${r}`)),i.type===es.Media){let c=new Wl(n,this,{connectionId:r,_payload:i,metadata:i.metadata});o=c,this._addConnection(n,o),this.emit("call",c)}else if(i.type===es.Data){let c=new this._serializers[i.serialization](n,this,{connectionId:r,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});o=c,this._addConnection(n,o),this.emit("connection",c)}else{Et.warn(`Received malformed connection type:${i.type}`);return}let a=this._getMessages(r);for(let c of a)o.handleMessage(c);break}default:{if(!i){Et.warn(`You received a malformed message from ${n} of type ${e}`);return}let r=i.connectionId,o=this.getConnection(n,r);o&&o.peerConnection?o.handleMessage(t):r?this._storeMessage(r,t):Et.warn("You received an unrecognized message:",t);break}}}_storeMessage(t,e){this._lostMessages.has(t)||this._lostMessages.set(t,[]),this._lostMessages.get(t).push(e)}_getMessages(t){let e=this._lostMessages.get(t);return e?(this._lostMessages.delete(t),e):[]}connect(t,e={}){if(e={serialization:"default",...e},this.disconnected){Et.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Le.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[e.serialization](t,this,e);return this._addConnection(t,i),i}call(t,e,i={}){if(this.disconnected){Et.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Le.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!e){Et.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let n=new Wl(t,this,{...i,_stream:e});return this._addConnection(t,n),n}_addConnection(t,e){Et.log(`add connection ${e.type}:${e.connectionId} to peerId:${t}`),this._connections.has(t)||this._connections.set(t,[]),this._connections.get(t).push(e)}_removeConnection(t){let e=this._connections.get(t.peer);if(e){let i=e.indexOf(t);i!==-1&&e.splice(i,1)}this._lostMessages.delete(t.connectionId)}getConnection(t,e){let i=this._connections.get(t);if(!i)return null;for(let n of i)if(n.connectionId===e)return n;return null}_delayedAbort(t,e){setTimeout(()=>{this._abort(t,e)},0)}_abort(t,e){Et.error("Aborting!"),this.emitError(t,e),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Et.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let t of this._connections.keys())this._cleanupPeer(t),this._connections.delete(t);this.socket.removeAllListeners()}_cleanupPeer(t){let e=this._connections.get(t);if(e)for(let i of e)i.close()}disconnect(){if(this.disconnected)return;let t=this.id;Et.log(`Disconnect peer with ID:${t}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=t,this._id=null,this.emit("disconnected",t)}reconnect(){if(this.disconnected&&!this.destroyed)Et.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Et.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(t=e=>{}){this._api.listAllPeers().then(e=>t(e)).catch(e=>this._abort(Le.ServerError,e))}};Bd=new WeakMap,Mr(Go,Bd,Go.DEFAULT_KEY="peerjs");var Xl=Go;var n0="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",OS=()=>Array.from({length:5},()=>n0[Math.floor(Math.random()*n0.length)]).join(""),In=class{constructor(){this.h={}}on(t,e){return(this.h[t]=this.h[t]||[]).push(e),this}emit(t,...e){for(let i of this.h[t]||[])i(...e)}};function s0(s){return s==="network"||s==="server-error"||s==="socket-error"||s==="socket-closed"?"Cannot reach the matchmaking server.":s==="browser-incompatible"||s==="webrtc"?"Online play is blocked in this browser or page.":"Network error: "+s}var Hd=class extends In{make(t){try{return new Xl(t,{debug:0})}catch{return setTimeout(()=>this.emit("error","browser-incompatible"),0),null}}host(t){this.peer=this.make(yu+t),this.peer&&(this.peer.on("open",()=>this.emit("open")),this.peer.on("error",e=>this.emit("error",e&&e.type?e.type:String(e))),this.peer.on("connection",e=>{let i=new In;i.send=n=>{try{e.send(n)}catch{}},i.close=()=>e.close(),e.on("open",()=>this.emit("conn",i)),e.on("data",n=>i.emit("data",n)),e.on("close",()=>i.emit("close")),e.on("error",()=>i.emit("close"))}))}join(t){this.peer=this.make(void 0),this.peer&&(this.peer.on("error",e=>this.emit("error",e&&e.type?e.type:String(e))),this.peer.on("open",()=>{let e=this.peer.connect(yu+t,{reliable:!0,serialization:"json"}),i=new In;i.send=n=>{try{e.send(n)}catch{}},i.close=()=>e.close(),e.on("open",()=>this.emit("conn",i)),e.on("data",n=>i.emit("data",n)),e.on("close",()=>i.emit("close")),e.on("error",()=>i.emit("close"))}))}close(){try{this.peer&&this.peer.destroy()}catch{}}},Gd=class extends In{host(t){this.me="host",this.ch=new BroadcastChannel("orbfall-room-"+t),this.conns=new Map,this.ch.onmessage=({data:e})=>{if(e.to==="host"){if(e.k==="connect"){let i=new In,n=e.from;i.send=r=>this.ch.postMessage({k:"msg",from:"host",to:n,d:r}),i.close=()=>this.ch.postMessage({k:"close",from:"host",to:n}),this.conns.set(n,i),this.ch.postMessage({k:"accept",from:"host",to:n}),this.emit("conn",i)}else if(e.k==="msg"){let i=this.conns.get(e.from);i&&i.emit("data",e.d)}else if(e.k==="close"){let i=this.conns.get(e.from);i&&(i.emit("close"),this.conns.delete(e.from))}}},setTimeout(()=>this.emit("open"),30)}join(t){this.me="c"+Math.random().toString(36).slice(2,8),this.ch=new BroadcastChannel("orbfall-room-"+t);let e=new In;e.send=i=>this.ch.postMessage({k:"msg",from:this.me,to:"host",d:i}),e.close=()=>this.ch.postMessage({k:"close",from:this.me,to:"host"}),this.ch.onmessage=({data:i})=>{i.to===this.me&&(i.k==="accept"?this.emit("conn",e):i.k==="msg"?e.emit("data",i.d):i.k==="close"&&e.emit("close"))},this.ch.postMessage({k:"connect",from:this.me,to:"host"}),this.timer=setTimeout(()=>this.emit("error","peer-unavailable"),3e3),this.on("conn",()=>clearTimeout(this.timer))}close(){try{this.ch&&this.ch.close()}catch{}}},Xo=class extends In{constructor({name:t,skin:e,local:i=!1}){super(),this.name=t,this.skin=e,this.T=i?new Gd:new Hd,this.isHost=!1,this.code=null,this.myId=null,this.players=[],this.cfg={ruleset:"arcade",length:3e3,bots:0,botSkill:"pro"},this.inRace=!1,this.remote=new Map,this.sendT=0}host(){this.isHost=!0,this.code=OS(),this.myId="p0",this.players=[{id:"p0",name:this.name,skin:this.skin,color:Oi[0],ready:!0,host:!0,slot:0}],this.T.on("open",()=>{this.ready(),this.emit("lobby",this.lobbyState())}),this.T.on("error",t=>this.fail(t==="unavailable-id"?"Room code taken, try again.":s0(t))),this.watchdog(),this.T.on("conn",t=>{t.on("data",e=>this.hostMsg(t,e)),t.on("close",()=>this.dropConn(t))}),this.T.host(this.code)}join(t){this.isHost=!1,this.code=t.toUpperCase().trim(),this.T.on("error",e=>this.fail(e==="peer-unavailable"?"Room not found. Check the code.":s0(e))),this.watchdog(),this.T.on("conn",e=>{this.ready(),this.conn=e,e.on("data",i=>this.clientMsg(i)),e.on("close",()=>{this.emit("closed")}),e.send({t:"hello",name:this.name,skin:this.skin,v:_o})}),this.T.join(this.code)}watchdog(){clearTimeout(this.wd),this.wd=setTimeout(()=>this.fail("Cannot reach the matchmaking server."),15e3)}ready(){clearTimeout(this.wd),this.wd=0}fail(t){this.failed||(this.failed=!0,this.ready(),this.emit("error",t))}lobbyState(){return{code:this.code,isHost:this.isHost,myId:this.myId,players:this.players.map(t=>({id:t.id,name:t.name,skin:t.skin,color:t.color,ready:t.ready,host:!!t.host})),cfg:this.cfg}}broadcast(t,e){for(let i of this.players)i.conn&&i.conn!==e&&i.conn.send(t)}pushLobby(){let t=this.lobbyState();for(let e of this.players)e.conn&&e.conn.send({t:"lobby",st:Object.assign({},t,{myId:e.id,isHost:!1})});this.emit("lobby",t)}hostMsg(t,e){if(!e||typeof e!="object")return;let i=this.players.find(n=>n.conn===t);if(e.t==="hello"){if(this.inRace)return t.send({t:"reject",reason:"Race in progress. Try again in a moment."});if(this.players.length>=4-this.cfg.bots&&this.cfg.bots>0&&(this.cfg.bots=Math.max(0,4-this.players.length-1)),this.players.length>=4)return t.send({t:"reject",reason:"Room is full."});if(e.v!==_o)return t.send({t:"reject",reason:"Version mismatch. Refresh the page."});let n=new Set(this.players.map(o=>o.slot)),r=0;for(;n.has(r);)r++;i={id:"p"+r+Math.random().toString(36).slice(2,5),name:String(e.name||"PLAYER").slice(0,14).toUpperCase(),skin:String(e.skin||"core"),color:Oi[r],ready:!1,slot:r,conn:t},this.players.push(i),t.send({t:"welcome",id:i.id}),this.pushLobby();return}if(i){if(e.t==="ready")i.ready=!!e.ready,this.pushLobby();else if(e.t==="skin")i.skin=String(e.skin),this.pushLobby();else if(e.t==="st")this.remote.set(i.id,Object.assign(e,{at:performance.now()})),e.id=i.id,this.broadcast(e,t);else if(e.t==="chat"){let n={t:"chat",name:i.name,color:i.color,text:String(e.text).slice(0,40)};this.broadcast(n),this.emit("chat",n)}}}clientMsg(t){!t||typeof t!="object"||(t.t==="welcome"?this.myId=t.id:t.t==="reject"?this.emit("error",t.reason):t.t==="lobby"?(this.players=t.st.players,this.cfg=t.st.cfg,this.emit("lobby",Object.assign(t.st,{myId:this.myId,isHost:!1}))):t.t==="start"?(this.inRace=!0,this.remote.clear(),this.emit("start",t.cfg)):t.t==="st"?this.remote.set(t.id,Object.assign(t,{at:performance.now()})):t.t==="abort"?(this.inRace=!1,this.emit("abort")):t.t==="chat"&&this.emit("chat",t))}dropConn(t){let e=this.players.find(n=>n.conn===t);if(!e)return;this.players=this.players.filter(n=>n!==e);let i=this.remote.get(e.id)||{};this.remote.set(e.id,Object.assign(i,{left:!0})),this.pushLobby(),this.emit("left",e)}setReady(t){this.conn&&this.conn.send({t:"ready",ready:t})}setSkin(t){this.skin=t,this.isHost?(this.players[0].skin=t,this.pushLobby()):this.conn&&this.conn.send({t:"skin",skin:t})}setCfg(t){this.isHost&&(Object.assign(this.cfg,t),this.cfg.bots=Math.max(0,Math.min(4-this.players.length,this.cfg.bots)),this.pushLobby())}chat(t){if(this.isHost){let e={t:"chat",name:this.players[0].name,color:this.players[0].color,text:String(t).slice(0,40)};this.broadcast(e),this.emit("chat",e)}else this.conn&&this.conn.send({t:"chat",text:t})}canStart(){return this.isHost&&this.players.length>=1&&this.players.every(t=>t.ready)&&this.players.length+this.cfg.bots>=2}start(t){if(!this.isHost)return;let e=this.players.map(r=>({id:r.id,name:r.name,skin:r.skin,color:r.color,kind:"human",slot:r.slot})),i=["volt","magma","toxin","void","aurum"];for(let r=0;r<this.cfg.bots;r++){let o=e.length;e.push({id:"bot"+r,name:["NOVA","RAZE","KITE","ONYX"][r],skin:i[r%i.length],color:Oi[o%4],kind:"ai",skill:this.cfg.botSkill,slot:o})}let n={seed:t,ruleset:this.cfg.ruleset,length:this.cfg.length,roster:e};this.inRace=!0,this.remote.clear(),this.broadcast({t:"start",cfg:n}),this.emit("start",n)}endRace(){if(this.inRace=!1,this.isHost)for(let t of this.players)t.ready=!!t.host;this.isHost&&this.pushLobby()}close(){this.ready(),this.failed=!0;try{this.isHost&&this.broadcast({t:"abort"})}catch{}this.T.close()}packState(t){let e=t.body;return{t:"st",id:t.id,s:+e.s.toFixed(2),x:+e.x.toFixed(3),h:+e.h.toFixed(3),vs:+e.vs.toFixed(2),vx:+e.vx.toFixed(2),vh:+e.vh.toFixed(2),st:t.dead?2:e.state==="fall"?1:0,sh:e.shield,od:e.overdrive>0?1:0,bo:e.boostT>0?1:0,fin:t.finished?1:0,ft:+t.finishT.toFixed(3),al:t.alive?1:0,ms:+t.maxS.toFixed(1)}}update(t,e){if(this.sendT-=e,!(this.sendT>0)){this.sendT=1/15;for(let i of t.racers){if(!(i.local||this.isHost&&i.kind==="ai"))continue;let n=this.packState(i);this.isHost?this.broadcast(n):this.conn&&this.conn.send(n)}}}applyRemote(t,e){let i=this.remote.get(e.id),n=e.body;if(!i)return;if(i.left){e.leftShown||(e.leftShown=!0,e.alive=!1,e.dead=!0,e.view.setVisible(!1),t.push({type:"elim",name:e.name+" LEFT",color:e.color}));return}let r=Math.min(.25,(performance.now()-i.at)/1e3),o=e.dead;if(i.st===0){n.state!=="roll"&&(n.state="roll",e.view.resetTrail());let a=i.s+i.vs*r,c=i.x+(i.vx||0)*r*.5;Math.abs(a-n.s)>8?(n.s=a,n.x=c):(n.s+=(a-n.s)*.35,n.x+=(c-n.x)*.35),n.h+=(i.h-n.h)*.5,n.vs=i.vs,n.grounded=i.h<.05,e.dead=!1}else if(i.st===1&&n.state==="roll"){let a=t.track.frame(n.s);n.wp.x=a.px+a.rx*n.x+a.ux*(n.h+.5),n.wp.y=a.py+a.ry*n.x+a.uy*(n.h+.5),n.wp.z=a.pz+a.rz*n.x+a.uz*(n.h+.5),n.wv.x=a.tx*i.vs,n.wv.y=a.ty*i.vs,n.wv.z=a.tz*i.vs,n.state="fall",n.fallT=0}else if(i.st===2&&!o){if(e.dead=!0,n.state==="roll"){let a=n.worldPos({x:0,y:0,z:0});t.world.fx.explode(a,e.view.color.clone().multiplyScalar(1.6),null,null)}n.state="dead"}n.state==="fall"&&(n.fallT+=1/60,n.wv.y-=34/60,n.wp.x+=n.wv.x/60,n.wp.y+=n.wv.y/60,n.wp.z+=n.wv.z/60),n.shield=i.sh,n.overdrive=i.od?1:0,n.boostT=i.bo?.1:0,e.maxS=Math.max(e.maxS,i.ms||0),e.alive=!!i.al,i.fin&&!e.finished&&(e.finished=!0,e.finishT=i.ft,t.finishCount++,t.firstFinishT<0&&(t.firstFinishT=t.t),t.push({type:"rivalFinish",name:e.name,color:e.color}))}};var $l=["NOVA","RAZE","KITE","ONYX","VEGA","HEX"],r0=["volt","magma","toxin","void","aurum","glitch","nebula"],Kl=class{constructor(){let t=new URLSearchParams(location.search);this.params=t,this.netLocal=t.get("net")==="local",this.save=new bl,this.input=new Ml,this.audio=new El,this.canvas=document.createElement("canvas"),this.canvas.id="of-canvas",this.canvas.tabIndex=-1,document.body.prepend(this.canvas),this.renderer=new el(this.canvas),this.world=new fl,this.world.onThunder=(e,i)=>setTimeout(()=>this.audio.play("thunder",{vol:i}),e*1e3),this.ui=new Cl(this),this.session=null,this.attract=null,this.room=null,this.qApplied=null,this.applySettings(),this.startAttract(),this.ui.show("title",{noFocus:!0}),this.last=performance.now(),this.loopFn=e=>this.loop(e),requestAnimationFrame(this.loopFn),addEventListener("resize",()=>this.renderer.resize()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.session&&!this.session.over&&this.pause(!0)}),t.get("autostart")&&setTimeout(()=>this.autostart(t),100)}autostart(t){this.enter(!0);let e=t.get("autostart");e==="race"?this.startVsAI({rules:"arcade",format:2e3,bots:3,botSkill:"pro"}):e==="split"?this.startLocal([{type:"kb",scheme:"wasd",label:"A D W"},{type:"kb",scheme:"arrows",label:"ARROWS"}],{rules:"arcade",format:3e3,fill:+(t.get("fill")||0),botSkill:"pro"}):vr[e]&&this.startSolo(e,{rivals:+(t.get("rivals")||0),skill:"pro"})}enter(t){this.entered||(this.entered=!0,this.save.s.tilt&&this.input.enableTilt(),this.audio.init(),this.audio.setVolumes(this.volumes()),this.audio.music.play("menu"),t||this.ui.show("menu"))}volumes(){let t=this.save.s;return{master:t.master,music:t.music,sfx:t.sfx}}applySettings(){let t=this.save.s;this.audio.ready&&this.audio.setVolumes(this.volumes());let e=t.quality==="auto"?"high":t.quality;if(this.qApplied!==t.quality&&(this.qApplied=t.quality,this.renderer.setQuality(e),this.renderer.auto=t.quality==="auto",this.world.fx.scale=this.renderer.q.fx),this.world.weather.reducedFlash=!t.flashes,this.session)for(let i of this.session.humans)i.cam.setPreset(t.camera),i.cam.shakeScale=t.shake?1:0,i.sens=t.sens}startAttract(){this.attract&&(this.attract.dispose(),this.attract=null);let t=Math.floor(Math.random()*5),e=t===0?40:Ms(t)-160,i=this.save.data.unlocked;this.attract=new Po(this,{mode:vr.rush,seed:_s(),attract:!0,startS:e,bots:[{name:"CINE",skill:"cine",skin:i[Math.floor(Math.random()*i.length)]},{name:$l[0],skill:"elite",skin:"volt"},{name:$l[1],skill:"elite",skin:"magma"}]}),this.attractStart=e}endSession(){this.session&&(this.session.dispose(),this.session=null),this.ui.clearHud(),this.paused=!1}begin(t){this.endSession(),this.attract&&(this.attract.dispose(),this.attract=null);let e=this.save.s;this.input.recenterTilt(),t.camPreset=e.camera,t.shake=e.shake;for(let n of t.players||[])n.sens=e.sens;this.lastCfg=t,this.session=new Po(this,t),this.ui.hideScreens(),this.ui.buildHud(this.session.views().length,this.session);let i=this.audio.music;i&&(i.play(t.mode.music==="zen"?"zen":"game",{seed:t.seed}),i.setIntensity(1)),this.canvas.focus({preventScroll:!0})}playerName(){return(this.save.s.name||"YOU").toUpperCase()}makeBots(t,e,i=0){let n=[];for(let r=0;r<t;r++)n.push({name:$l[(r+i)%$l.length],skill:e,skin:r0[(r+i)%r0.length]});return n}startSolo(t,{rivals:e=0,skill:i="pro"}={}){let n=vr[t],r=_s(),o=null;if(n.daily){let a=sm(new Date);r=a.seed,this.dailyKey=a.key;let c=this.save.dailyGhost(a.key);c&&c.ghost&&(o=Object.assign({},c.ghost,{name:"YOUR BEST"}))}this.begin({mode:n,seed:r,players:[{name:this.playerName(),input:this.input.source({type:"any"}),skin:this.save.data.skin}],bots:this.makeBots(e,i),ghost:o}),this.soloArgs=[t,{rivals:e,skill:i}]}startVsAI(t){let e=Sl(t.rules,t.format);this.begin({mode:e,seed:_s(),players:[{name:this.playerName(),input:this.input.source({type:"any"}),skin:this.save.data.skin}],bots:this.makeBots(t.bots,t.botSkill)}),this.soloArgs=null,this.vsArgs=t}startLocal(t,e){let i=Sl(e.rules,e.format),n=this.save.data.unlocked,r=t.map((o,a)=>({name:`P${a+1}`,input:this.input.source(o),skin:a===0?this.save.data.skin:n[a*3%n.length],slot:a}));this.begin({mode:i,seed:_s(),players:r,bots:this.makeBots(Math.min(e.fill||0,4-r.length),e.botSkill,r.length)}),this.soloArgs=null,this.vsArgs=null}retry(){if(this.room)return;let t=this.lastCfg;if(!t)return;if(this.soloArgs)return this.startSolo(...this.soloArgs);let e=Object.assign({},t,{seed:_s()});for(let i of e.players)i.input=i.input;this.begin(e)}toMenu(){this.room&&(this.room.close(),this.room=null),this.endSession(),this.startAttract(),this.audio.music&&this.audio.music.play("menu"),this.ui.stack=[],this.ui.show("menu")}pause(t){let e=this.session;if(!(!e||e.over)){if(this.room&&t){this.ui.show("pause");return}e.setPaused(t),this.paused=t,t?(this.ui.stack=[],this.ui.show("pause")):(this.ui.hideScreens(),this.canvas.focus({preventScroll:!0}))}}onOver(t){let e=this.session,i=t.racers.find(r=>r.local),n={newBest:!1,unlocked:[]};if(i){let r=t.mode,o=r.race?null:r.id;e.humans.length===1&&(n=this.save.record(o,i,{win:r.race&&i.place===1&&(i.finished||i.winner),race:!!r.race}),n.best=o?this.save.best(o):null,r.daily&&i.ghost&&this.save.setDailyGhost(this.dailyKey,i.ghost,i.score)),n.timeUp=!!r.timer,n.unlocked&&n.unlocked.length&&setTimeout(()=>this.audio.play("unlock"),600)}this.room&&this.room.endRace(),setTimeout(()=>{this.audio.music&&this.session===e&&this.audio.music.play("menu")},900),this.ui.stack=[],this.ui.show("results",{result:t,info:n})}wireRoom(t){t.on("lobby",e=>{(!this.session||this.session.over)&&this.ui.lobby(e)}),t.on("error",e=>{let i=this.room;this.room=null,i&&i.close(),this.ui.stack=["menu","versus"],this.ui.show("online",{error:String(e).toUpperCase()})}),t.on("start",e=>this.startOnline(e)),t.on("closed",()=>{this.ui.toast("DISCONNECTED FROM HOST","#ff3b6b"),this.room=null,this.toMenu()}),t.on("abort",()=>{this.ui.toast("HOST CLOSED THE ROOM","#ff3b6b"),this.room=null,this.toMenu()}),t.on("chat",e=>this.ui.toast(`${e.name}: ${e.text}`,e.color)),t.on("left",e=>this.ui.toast(`${e.name} LEFT`,e.color))}createRoom(t){this.room&&this.room.close(),this.room=new Xo({name:t,skin:this.save.data.skin,local:this.netLocal}),this.wireRoom(this.room),this.room.host()}joinRoom(t,e){this.room&&this.room.close(),this.room=new Xo({name:t,skin:this.save.data.skin,local:this.netLocal}),this.wireRoom(this.room),this.room.join(e)}leaveRoom(){this.room&&(this.room.close(),this.room=null),this.ui.stack=["menu"],this.ui.show("versus")}hostStart(){this.room&&this.room.canStart()&&this.room.start(_s())}startOnline(t){let e=Sl(t.ruleset,t.length),i=[],n=[],r=[];t.roster.forEach((o,a)=>{let c={id:o.id,name:o.name,skin:o.skin,color:o.color,lane:a,slot:o.slot};o.id===this.room.myId?i.push(Object.assign(c,{input:this.input.source({type:"any"})})):o.kind==="ai"&&this.room.isHost?r.push(Object.assign(c,{skill:o.skill})):n.push(c)}),this.begin({mode:e,seed:t.seed,players:i,remotes:n,bots:r,net:this.room})}backToLobby(){this.endSession(),this.startAttract(),this.audio.music&&this.audio.music.play("menu"),this.room?(this.ui.stack=["menu","versus"],this.ui.show("lobby",{state:this.room.lobbyState()}),this.room.pushLobby&&this.room.isHost&&this.room.pushLobby()):this.toMenu()}viewFx(t,e){let i=this.save.s,n=e.racer,r=n.body,o=i.speedFx&&!t.paused?le((r.vs-32)/45,0,1):0,a=i.flashes?1:.3,c=this.session?this.ui.cur?.45:0:this.ui.curName&&this.ui.curName!=="title"?.12:0;return{speed:o,damage:n.local&&n.dead&&!t.mode.respawn?le(.75-n.deadT*.25,0,.75):n.local&&n.dead?.35:0,flash:t.flash*.16*a,aberr:.15+o*.6+(r.boostT>0||r.overdrive>0?.6:0),tint:Ee(Oe(Math.max(0,r.s)),t.seed).c.accent,slow:n.slowT>0?Math.min(1,n.slowT):0,boost:r.overdrive>0?.8:r.boostT>0?.45:0,dim:c}}loop(t){requestAnimationFrame(this.loopFn);let e=(t-this.last)/1e3;this.last=t,e=le(e,0,.1),this.input.poll(),!this.session&&this.attract&&this.attract.leader().body.s>this.attractStart+3400&&this.startAttract();let i=this.session||this.attract;if(!i)return;if(i.update(e),i.feed.length){let h=i.feed.splice(0);for(let u of h)u.type==="over"?this.onOver(u.result):i===this.session&&this.ui.onFeed(u,i)}let n=i.focus();this.world.stream(n,2);let r=i.paused?0:e*i.timeScale;this.world.update(r,i.t,n);let o=i.views(),a=Jp(o.length,innerWidth/Math.max(1,innerHeight)),c=this.world.envAt(o[0].s,this.world.envs[0]);this.world.applyShared(c,o[0].cam.vel,r,i.t),Ft.uTime.value+=r,Ft.uPulse.value=this.audio.updatePulse()*(this.save.s.flashes?1:.4),this.world.flash=i.flash*(this.save.s.flashes?.45:.15),this.ui.setAccent(Ee(c.zone,i.seed).accent);for(let h of i.racers)h.skinFixed||h.view.skin.line||h.view.setZoneAccent(c.accent);let l=o.map((h,u)=>({rect:a[u],camera:h.cam.cam,fx:this.viewFx(i,h),before:()=>this.world.applyView(u===0?c:this.world.envAt(h.s,this.world.envs[u]),h.cam.cam)}));this.renderer.render(this.world.scene,l,e,c.bloom),this.renderer.adapt(e),this.ui.frame(this.session,o,a,e)}};function US(){try{let s=document.createElement("canvas");return!!(s.getContext("webgl2")||s.getContext("webgl"))}catch{return!1}}function o0(){if(!US()){let s=document.createElement("div");s.className="nogl",s.innerHTML='<div><div style="font-family:Orbitron;font-weight:900;font-size:28px;letter-spacing:.2em;margin-bottom:12px">ORBFALL</div>This game needs WebGL. Enable hardware acceleration or try another browser.</div>',document.body.append(s);return}try{window.ORBFALL=new Kl}catch(s){console.error(s);let t=document.createElement("div");t.className="nogl",t.textContent="ORBFALL failed to start: "+(s&&s.message?s.message:s),document.body.append(t)}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",o0):o0();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
