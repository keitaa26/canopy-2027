var cu=Object.defineProperty;var hu=(i,e,t)=>e in i?cu(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var E=(i,e,t)=>hu(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();function Ir(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function j(i,e,t){return i+(e-i)*t}function J(i,e,t){return i<e?e:i>t?t:i}function w(i,e,t=Math.random){return i+(e-i)*t()}function bt(i,e,t=Math.random){return Math.floor(i+(e-i+1)*t())}function zt(i,e=Math.random){return i[Math.floor(e()*i.length)%i.length]}function Ee(i){const e=i.replace("#",""),t=parseInt(e,16);return{r:t>>16&255,g:t>>8&255,b:t&255}}const Po=[{id:"porcelain",label:"Porcelain",hex:"#ffe3d2"},{id:"peach",label:"Peach",hex:"#f8cfb4"},{id:"honey",label:"Warm Honey",hex:"#e5b185"},{id:"tan",label:"Tan",hex:"#c88c63"},{id:"espresso",label:"Deep Espresso",hex:"#8d5b3e"}],qn=[{id:"espresso",label:"Espresso",hex:"#3b2a26"},{id:"ocean",label:"Ocean Blue",hex:"#3a73b8"},{id:"amber",label:"Amber",hex:"#b87634"},{id:"emerald",label:"Emerald",hex:"#2f8a68"},{id:"violet",label:"Rose Violet",hex:"#8c56a8"}],Ro=[{id:"snow-white",label:"Snow White",hex:"#f0f3f8"},{id:"midnight",label:"Midnight Black",hex:"#212233"},{id:"chestnut",label:"Chestnut",hex:"#5c3828"},{id:"caramel",label:"Caramel",hex:"#a96c40"},{id:"silver",label:"Ash Silver",hex:"#b8bfd0"},{id:"sakura",label:"Sakura Pink",hex:"#f29ab4"},{id:"ocean",label:"Ocean Blue",hex:"#4a85c9"},{id:"lavender",label:"Lavender",hex:"#9b7ed9"}],rh=[{id:"curly",label:"Curly Fluffy",gender:"male"},{id:"comma",label:"Comma Hair",gender:"male"},{id:"undercut",label:"Undercut",gender:"male"},{id:"fringe",label:"Textured Fringe",gender:"male"},{id:"long",label:"Long Wave",gender:"female"},{id:"bob",label:"Sleek Bob",gender:"female"},{id:"ponytail",label:"High Ponytail",gender:"female"},{id:"fluffy-wave",label:"Fluffy Ahoge",gender:"female"}],Lo=[{id:"m-cobalt-street",name:"Cobalt Street",gender:"male",style:"cobalt-street",primary:"#1a4789",secondary:"#f1ece1",accent:"#5d82b0",trim:"#d9e3f2",pantsColor:"#203759",baggyPants:!0,shoePrimary:"#162a4d",shoeSecondary:"#f5f6fa"},{id:"m-charcoal-denim",name:"Charcoal Denim",gender:"male",style:"charcoal-denim",primary:"#272a30",secondary:"#f7f8fb",accent:"#c8cfd9",trim:"#3c404a",pantsColor:"#22252b",baggyPants:!0,shoePrimary:"#111318",shoeSecondary:"#2d313b"},{id:"m-noir-gala",name:"Slate Suit",gender:"male",style:"noir-gala",primary:"#676b74",secondary:"#14161c",accent:"#f8f9fb",trim:"#4a4e57",pantsColor:"#5f636c",baggyPants:!0,shoePrimary:"#f6f7fb",shoeSecondary:"#d8dde8"},{id:"m-hoodie",name:"Midnight Hoodie",gender:"male",style:"hoodie",primary:"#304368",secondary:"#1d2942",accent:"#ffd882",trim:"#cbd8f0"},{id:"m-varsity",name:"Varsity Jacket",gender:"male",style:"varsity",primary:"#b3384a",secondary:"#f2eadc",accent:"#ffd882",trim:"#2c3142"},{id:"m-sweater",name:"Cozy Knit",gender:"male",style:"sweater",primary:"#3e6e60",secondary:"#f0e6d2",accent:"#e5a365",trim:"#2b4d43"},{id:"m-puffer",name:"Night Puffer",gender:"male",style:"puffer",primary:"#464d68",secondary:"#262b3d",accent:"#5ce1ff",trim:"#181c29"},{id:"f-cobalt-street",name:"Cobalt Street",gender:"female",style:"cobalt-street",primary:"#1a4789",secondary:"#7fa6d8",accent:"#5d82b0",trim:"#d9e3f2",pantsColor:"#203759",baggyPants:!0,shoePrimary:"#162a4d",shoeSecondary:"#f5f6fa"},{id:"f-charcoal-denim",name:"Charcoal Denim",gender:"female",style:"charcoal-denim",primary:"#272a30",secondary:"#f8f9fc",accent:"#c8cfd9",trim:"#3c404a",pantsColor:"#22252b",baggyPants:!0,shoePrimary:"#f5f7fa",shoeSecondary:"#d8dde8"},{id:"f-noir-gala",name:"Noir Gala",gender:"female",style:"noir-gala",primary:"#14161d",secondary:"#1e202b",accent:"#e5c16c",trim:"#2b2e3b",pantsColor:"#14161d",baggyPants:!0,shoePrimary:"#101218",shoeSecondary:"#2d313d"},{id:"f-hoodie",name:"Pastel Hoodie",gender:"female",style:"hoodie",primary:"#e88ea8",secondary:"#b85a77",accent:"#fff2cf",trim:"#ffffff"},{id:"f-cardigan",name:"Cream Cardigan",gender:"female",style:"cardigan",primary:"#efe3cf",secondary:"#d99a9e",accent:"#ffd882",trim:"#8c6e63"},{id:"f-sailor",name:"Starry Sweater",gender:"female",style:"sailor",primary:"#385282",secondary:"#f7f3eb",accent:"#ff8da1",trim:"#ffd882"},{id:"f-coat",name:"Cozy Trench",gender:"female",style:"coat",primary:"#b58a6a",secondary:"#694934",accent:"#ffe2ad",trim:"#f5ebdc"}],oh=[{id:"none",label:"Polos",emoji:"✨"},{id:"beanie-goggles",label:"Goggle Beanie",emoji:"🥽"},{id:"star-beanie",label:"Star Beanie",emoji:"⚡"},{id:"gold-earrings",label:"Gold Earrings",emoji:"🌼"},{id:"beanie",label:"Beanie",emoji:"🧶"},{id:"headphones",label:"Headset",emoji:"🎧"},{id:"backpack",label:"Backpack",emoji:"🎒"},{id:"scarf",label:"Syal",emoji:"🧣"},{id:"cat-ears",label:"Cat Ears",emoji:"🐱"},{id:"star-clip",label:"Star Clip",emoji:"⭐"}],uu=["🎆","✨","❤️","🥳","👏"],lh="canopy-2027-avatar-profile-v1";function Cl(i){return rh.filter(e=>e.gender===i)}function Fr(i){return Lo.filter(e=>e.gender===i)}function du(i,e){const t=Lo.find(n=>n.id===i);return t||Fr(e)[0]}function ch(i="male",e=""){return{nickname:e.trim().slice(0,16),gender:i,skinTone:Po[0].hex,eyeColor:i==="male"?qn[1].hex:qn[0].hex,hairStyle:i==="male"?"comma":"long",hairColor:Ro[0].hex,outfitId:i==="male"?"m-cobalt-street":"f-cobalt-street",accessoryId:i==="male"?"beanie-goggles":"star-beanie"}}function fu(){try{const i=window.localStorage.getItem(lh);if(!i)return null;const e=JSON.parse(i);if(!e||typeof e!="object")return null;const t=e.gender==="female"?"female":"male",n=ch(t,typeof e.nickname=="string"?e.nickname:""),s=Po.some(c=>c.hex===e.skinTone)?e.skinTone:n.skinTone,a=qn.some(c=>c.hex===e.eyeColor)?e.eyeColor:n.eyeColor,r=Ro.some(c=>c.hex===e.hairColor)?e.hairColor:n.hairColor,l=rh.some(c=>c.id===e.hairStyle&&c.gender===t)?e.hairStyle:n.hairStyle,o=Lo.some(c=>c.id===e.outfitId&&c.gender===t)?e.outfitId:n.outfitId,h=oh.some(c=>c.id===e.accessoryId)?e.accessoryId:"none";return{nickname:n.nickname,gender:t,skinTone:s,eyeColor:a,hairStyle:l,hairColor:r,outfitId:o,accessoryId:h}}catch{return null}}function Al(i){try{window.localStorage.setItem(lh,JSON.stringify(i))}catch{}}function Ur(i){return i.toUpperCase().replace(/[^A-Z0-9-]/g,"").slice(0,12)}function hh(){const i="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let e="";for(let t=0;t<4;t++)e+=i[Math.floor(Math.random()*i.length)];return`NY27-${e}`}function pu(){return{roomId:"public",type:"public",code:"",label:"Publik"}}function Pl(i){const e=Ur(i)||hh();return{roomId:`priv-${e}`,type:"private",code:e,label:e}}const Ps="#261d22";function mu(i){const e=i.replace("#",""),t=parseInt(e.length===3?e.replace(/(.)/g,"$1$1"):e,16);return{r:Number.isFinite(t)?t>>16&255:40,g:Number.isFinite(t)?t>>8&255:34,b:Number.isFinite(t)?t&255:42}}function Fi(i,e,t,n=1){const s=Math.max(0,Math.min(255,Math.round(i))),a=Math.max(0,Math.min(255,Math.round(e))),r=Math.max(0,Math.min(255,Math.round(t)));return n>=.999?`rgb(${s},${a},${r})`:`rgba(${s},${a},${r},${n.toFixed(3)})`}function za(i){const{r:e,g:t,b:n}=mu(i),s=(.299*e+.587*t+.114*n)/255;if(s>.62)return{base:Fi(e,t,n),dark:Fi(e*.84,t*.82,n*.83),deepShadow:Fi(e*.67,t*.64,n*.66),midLight:Fi(Math.min(255,e+14),Math.min(255,t+14),Math.min(255,n+14)),shine:"rgba(255, 255, 255, 0.82)",rimHighlight:"rgba(255, 255, 255, 0.45)",isLight:!0};const r=s<.2?32:24;return{base:Fi(e,t,n),dark:Fi(e*.72,t*.7,n*.74),deepShadow:Fi(e*.48,t*.46,n*.5),midLight:Fi(e+r,t+r,n+r+4),shine:"rgba(255, 255, 255, 0.36)",rimHighlight:Fi(e+58,t+56,n+62,.48),isLight:!1}}function Do(i){switch(i){case"fluffy":return"curly";case"curtain":return"comma";case"spiky":return"undercut";case"messy":return"fringe";default:return i}}function uh(i){const e=Do(i);return e==="curly"||e==="comma"||e==="undercut"||e==="fringe"}function gu(i,e){i.fillStyle=e.dark,i.strokeStyle=Ps,i.lineWidth=1.9;for(const t of[-1,1])i.beginPath(),i.moveTo(t*20,-76),i.quadraticCurveTo(t*27,-71,t*22.5,-64.5),i.quadraticCurveTo(t*18,-64,t*16.5,-70),i.closePath(),i.fill(),i.stroke();i.beginPath(),i.arc(-26,-86,11.5,0,Math.PI*2),i.arc(-24,-99,12,0,Math.PI*2),i.arc(-11,-108,13.5,0,Math.PI*2),i.arc(8,-109,14,0,Math.PI*2),i.arc(23,-99,12.5,0,Math.PI*2),i.arc(27,-86,11.5,0,Math.PI*2),i.fill(),i.beginPath(),i.moveTo(-27,-79),i.bezierCurveTo(-39,-85,-39,-98,-28,-105),i.bezierCurveTo(-24,-118,-11,-121,-1,-118),i.bezierCurveTo(11,-123,25,-116,29,-104),i.bezierCurveTo(39,-97,38,-83,27,-78),i.quadraticCurveTo(0,-68,-27,-79),i.closePath(),i.fill(),i.stroke()}function vu(i,e){i.fillStyle=e.dark,i.strokeStyle=Ps,i.lineWidth=1.9;for(const t of[-1,1])i.beginPath(),i.moveTo(t*19,-77),i.quadraticCurveTo(t*24,-71,t*24.5,-63),i.quadraticCurveTo(t*19,-65,t*15,-70),i.closePath(),i.fill(),i.stroke();i.beginPath(),i.ellipse(0,-90,30.8,25.5,0,0,Math.PI*2),i.fill(),i.stroke()}function _u(i,e){i.fillStyle=e.dark,i.strokeStyle=Ps,i.lineWidth=1.8,i.beginPath(),i.ellipse(0,-93,26.2,22.8,0,0,Math.PI*2),i.fill(),i.stroke()}function Mu(i,e){i.fillStyle=e.dark,i.strokeStyle=Ps,i.lineWidth=1.85,i.beginPath(),i.ellipse(0,-92,29.2,24.5,0,0,Math.PI*2),i.fill(),i.stroke()}function yu(i,e,t){const n=Do(e),s=za(t);switch(n){case"curly":gu(i,s);break;case"comma":vu(i,s);break;case"undercut":_u(i,s);break;case"fringe":default:Mu(i,s);break}}function Lt(i,e,t,n){i.fillStyle=e,n(),i.fill(),i.strokeStyle=Ps,i.lineWidth=t,i.stroke()}function Su(i,e){i.fillStyle="rgba(150, 92, 84, 0.22)",i.beginPath(),i.moveTo(-22,-88),i.quadraticCurveTo(-11,-79,2,-82),i.quadraticCurveTo(14,-84,22,-90),i.lineTo(22,-97),i.lineTo(-22,-97),i.closePath(),i.fill();const t=i.createLinearGradient(0,-120,0,-78);t.addColorStop(0,e.midLight),t.addColorStop(.55,e.base),t.addColorStop(1,e.dark),Lt(i,t,1.8,()=>{i.beginPath(),i.moveTo(-25,-78),i.bezierCurveTo(-36,-81,-39,-91,-32,-98),i.bezierCurveTo(-36,-104,-27,-112,-16,-112),i.bezierCurveTo(-10,-122,6,-124,15,-115),i.bezierCurveTo(28,-116,34,-104,30,-96),i.bezierCurveTo(38,-89,36,-78,25,-77),i.quadraticCurveTo(19,-94,4,-95),i.quadraticCurveTo(-15,-95,-25,-78),i.closePath()}),Lt(i,e.dark,1.55,()=>{i.beginPath(),i.moveTo(-22,-82),i.bezierCurveTo(-33,-78,-40,-84,-36,-91),i.bezierCurveTo(-33,-86,-29,-87,-26,-91),i.closePath()}),Lt(i,e.dark,1.55,()=>{i.beginPath(),i.moveTo(22,-82),i.bezierCurveTo(33,-78,39,-86,34,-93),i.bezierCurveTo(32,-88,28,-88,25,-92),i.closePath()}),Lt(i,e.base,1.55,()=>{i.beginPath(),i.moveTo(-27,-91),i.bezierCurveTo(-34,-102,-22,-115,-8,-110),i.bezierCurveTo(-14,-104,-17,-96,-27,-91),i.closePath()}),Lt(i,e.base,1.55,()=>{i.beginPath(),i.moveTo(28,-92),i.bezierCurveTo(33,-104,21,-117,7,-112),i.bezierCurveTo(14,-105,19,-97,28,-92),i.closePath()}),Lt(i,e.midLight,1.6,()=>{i.beginPath(),i.moveTo(-12,-106),i.bezierCurveTo(-9,-122,11,-124,15,-108),i.bezierCurveTo(8,-100,-4,-100,-12,-106),i.closePath()}),Lt(i,e.base,1.6,()=>{i.beginPath(),i.moveTo(-24,-80),i.bezierCurveTo(-28,-92,-18,-103,-8,-98),i.bezierCurveTo(-13,-91,-18,-84,-24,-80),i.closePath()}),Lt(i,e.base,1.6,()=>{i.beginPath(),i.moveTo(24,-80),i.bezierCurveTo(27,-93,19,-102,11,-99),i.bezierCurveTo(15,-92,19,-85,24,-80),i.closePath()}),Lt(i,e.midLight,1.65,()=>{i.beginPath(),i.moveTo(4,-104),i.bezierCurveTo(13,-101,16,-90,6,-86),i.bezierCurveTo(0,-83,-9,-84,-13,-92),i.bezierCurveTo(-9,-89,-3,-90,1,-95),i.bezierCurveTo(-1,-100,-6,-102,4,-104),i.closePath()}),i.strokeStyle=e.deepShadow,i.lineWidth=1.15,i.beginPath(),i.moveTo(-20,-102),i.quadraticCurveTo(-12,-108,-4,-101),i.moveTo(6,-108),i.quadraticCurveTo(15,-106,20,-98),i.moveTo(-14,-95),i.quadraticCurveTo(-20,-89,-19,-82),i.moveTo(15,-95),i.quadraticCurveTo(21,-89,20,-82),i.moveTo(1,-98),i.quadraticCurveTo(8,-93,4,-87),i.stroke(),i.strokeStyle=e.shine,i.lineWidth=2,i.beginPath(),i.arc(-6,-109,8.5,Math.PI*1.15,Math.PI*1.65),i.stroke(),i.beginPath(),i.arc(10,-106,7,Math.PI*1.25,Math.PI*1.72),i.stroke(),i.lineWidth=1.5,i.beginPath(),i.arc(2,-93,5.5,Math.PI*.1,Math.PI*.65),i.stroke()}function bu(i,e){i.fillStyle="rgba(150, 92, 84, 0.2)",i.beginPath(),i.moveTo(-25,-80),i.quadraticCurveTo(-11,-82,-4,-96),i.quadraticCurveTo(0,-104,5,-96),i.quadraticCurveTo(13,-82,25,-80),i.lineTo(25,-98),i.lineTo(-25,-98),i.closePath(),i.fill();const t=i.createLinearGradient(0,-118,0,-76);t.addColorStop(0,e.midLight),t.addColorStop(.5,e.base),t.addColorStop(1,e.dark),Lt(i,t,1.85,()=>{i.beginPath(),i.moveTo(2,-114),i.bezierCurveTo(-15,-120,-31,-110,-30,-94),i.lineTo(-35.5,-88),i.quadraticCurveTo(-30,-86,-27,-75),i.quadraticCurveTo(-22,-79,-18,-86),i.quadraticCurveTo(-14,-80,-10,-77),i.quadraticCurveTo(-10,-86,-5,-94),i.quadraticCurveTo(-2,-103,2,-114),i.closePath()}),Lt(i,t,1.85,()=>{i.beginPath(),i.moveTo(1,-114),i.bezierCurveTo(16,-120,32,-109,30,-93),i.lineTo(35.5,-87),i.quadraticCurveTo(30,-85,27,-75),i.quadraticCurveTo(21,-78,16,-86),i.quadraticCurveTo(10,-89,5,-98),i.quadraticCurveTo(2,-105,1,-114),i.closePath()}),Lt(i,e.midLight,1.55,()=>{i.beginPath(),i.moveTo(0,-108),i.bezierCurveTo(-6,-102,-6,-90,-1,-83),i.bezierCurveTo(-7,-85,-11,-93,-8,-102),i.quadraticCurveTo(-4,-107,0,-108),i.closePath()}),Lt(i,e.base,1.35,()=>{i.beginPath(),i.moveTo(4,-109),i.quadraticCurveTo(10,-99,12,-88),i.quadraticCurveTo(7,-92,4,-99),i.closePath()}),i.strokeStyle=e.deepShadow,i.lineWidth=1.05,i.beginPath(),i.moveTo(-1,-113),i.quadraticCurveTo(-11,-102,-16,-86),i.moveTo(-8,-113),i.quadraticCurveTo(-21,-102,-25,-83),i.moveTo(4,-113),i.quadraticCurveTo(14,-101,19,-86),i.moveTo(12,-112),i.quadraticCurveTo(23,-100,26,-82),i.stroke(),i.strokeStyle=e.shine,i.lineWidth=2.6,i.beginPath(),i.arc(-11,-97,13.5,Math.PI*1.18,Math.PI*1.39),i.stroke(),i.beginPath(),i.arc(-11,-97,13.5,Math.PI*1.44,Math.PI*1.54),i.stroke(),i.beginPath(),i.arc(11,-97,13.5,Math.PI*1.46,Math.PI*1.69),i.stroke(),i.beginPath(),i.arc(11,-97,13.5,Math.PI*1.74,Math.PI*1.82),i.stroke()}function xu(i,e){const t=i.createLinearGradient(-23,-78,-23,-95);t.addColorStop(0,"rgba(30, 28, 34, 0)"),t.addColorStop(.55,e.dark),t.addColorStop(1,e.base),i.fillStyle=t,i.beginPath(),i.moveTo(-25.6,-78),i.lineTo(-26,-96),i.lineTo(-20.2,-97),i.lineTo(-22.5,-78),i.closePath(),i.fill();const n=i.createLinearGradient(23,-78,23,-95);n.addColorStop(0,"rgba(30, 28, 34, 0)"),n.addColorStop(.55,e.dark),n.addColorStop(1,e.base),i.fillStyle=n,i.beginPath(),i.moveTo(25.6,-78),i.lineTo(26,-96),i.lineTo(20.2,-97),i.lineTo(22.5,-78),i.closePath(),i.fill(),i.fillStyle="rgba(150, 92, 84, 0.16)",i.beginPath(),i.ellipse(0,-96,19,3.6,0,0,Math.PI*2),i.fill(),Lt(i,e.dark,1.55,()=>{i.beginPath(),i.moveTo(14,-97),i.quadraticCurveTo(21,-104,28,-99),i.quadraticCurveTo(29.5,-90,25.5,-81),i.quadraticCurveTo(23.5,-92,14,-97),i.closePath()});const s=i.createLinearGradient(-22,-120,18,-94);s.addColorStop(0,e.midLight),s.addColorStop(.55,e.base),s.addColorStop(1,e.dark),Lt(i,s,1.85,()=>{i.beginPath(),i.moveTo(-25.5,-82),i.quadraticCurveTo(-29.5,-96,-24,-106),i.lineTo(-28.5,-109),i.quadraticCurveTo(-20,-118,-7,-118),i.lineTo(-10,-122),i.quadraticCurveTo(5,-124,17,-115),i.quadraticCurveTo(24,-110,25,-100),i.lineTo(14,-96),i.quadraticCurveTo(1,-104,-16.5,-97),i.quadraticCurveTo(-22,-93,-25.5,-82),i.closePath()}),Lt(i,e.midLight,1.35,()=>{i.beginPath(),i.moveTo(-22,-100),i.bezierCurveTo(-12,-115,7,-117,19,-105),i.bezierCurveTo(6,-110,-9,-108,-22,-100),i.closePath()}),Lt(i,e.base,1.25,()=>{i.beginPath(),i.moveTo(-19,-96),i.bezierCurveTo(-9,-108,6,-108,15,-97),i.bezierCurveTo(4,-103,-8,-102,-19,-96),i.closePath()}),i.strokeStyle=e.deepShadow,i.lineWidth=1.05,i.beginPath(),i.moveTo(-20,-106),i.quadraticCurveTo(-3,-117,14,-110),i.moveTo(-15,-100),i.quadraticCurveTo(1,-110,16,-102),i.moveTo(-12,-113),i.quadraticCurveTo(2,-121,18,-113),i.moveTo(18,-97),i.quadraticCurveTo(24,-100,26,-92),i.stroke(),i.strokeStyle=e.shine,i.lineWidth=2.6,i.beginPath(),i.moveTo(-14,-110),i.quadraticCurveTo(-1,-117,11,-111),i.stroke()}function Tu(i,e){i.fillStyle="rgba(150, 92, 84, 0.2)",i.beginPath(),i.moveTo(-23,-84),i.quadraticCurveTo(0,-76,23,-84),i.lineTo(23,-95),i.lineTo(-23,-95),i.closePath(),i.fill();const t=i.createLinearGradient(0,-120,0,-79);t.addColorStop(0,e.midLight),t.addColorStop(.65,e.base),t.addColorStop(1,e.dark),Lt(i,t,1.85,()=>{i.beginPath(),i.moveTo(-25.5,-77),i.lineTo(-28.5,-83),i.quadraticCurveTo(-33.5,-90,-29.5,-98),i.lineTo(-32,-103),i.quadraticCurveTo(-24,-113,-13,-113),i.lineTo(-10,-120),i.quadraticCurveTo(-4,-115,0,-117),i.lineTo(7,-121),i.quadraticCurveTo(10,-116,15,-114),i.lineTo(21,-116),i.quadraticCurveTo(24,-110,27,-106),i.lineTo(31.5,-101),i.quadraticCurveTo(33.5,-92,28.5,-83),i.lineTo(25.5,-77),i.quadraticCurveTo(21,-83,18,-87),i.quadraticCurveTo(0,-82,-18,-87),i.quadraticCurveTo(-21,-83,-25.5,-77),i.closePath()});const n=[{x:-19,tipX:-20,tipY:-80,w:6.2,tone:e.dark},{x:-13,tipX:-14.5,tipY:-79,w:6.6,tone:e.base},{x:-6.5,tipX:-8,tipY:-77.5,w:7,tone:e.midLight},{x:0,tipX:1,tipY:-78,w:7.4,tone:e.midLight},{x:6.8,tipX:6,tipY:-77.5,w:7,tone:e.base},{x:13.5,tipX:15,tipY:-79.5,w:6.6,tone:e.base},{x:19.5,tipX:20.5,tipY:-80.5,w:6,tone:e.dark}];for(const s of n)Lt(i,s.tone,1.25,()=>{i.beginPath(),i.moveTo(s.x-s.w*.52,-96),i.quadraticCurveTo(s.x-s.w*.35,-85,s.tipX,s.tipY),i.quadraticCurveTo(s.x+s.w*.42,-85,s.x+s.w*.52,-96),i.closePath()});i.strokeStyle=e.deepShadow,i.lineWidth=1.05,i.beginPath(),i.moveTo(-2,-112),i.quadraticCurveTo(-12,-104,-18,-94),i.moveTo(0,-112),i.quadraticCurveTo(-3,-103,-5,-94),i.moveTo(2,-112),i.quadraticCurveTo(10,-104,15,-94),i.stroke(),i.fillStyle=e.isLight?"rgba(255, 255, 255, 0.92)":"rgba(255, 255, 255, 0.58)",i.beginPath(),i.ellipse(-13.5,-98,2.5,1.8,-.25,0,Math.PI*2),i.arc(-7.5,-99.5,1.35,0,Math.PI*2),i.ellipse(8.5,-99,2.5,1.8,.25,0,Math.PI*2),i.arc(14.5,-97.5,1.35,0,Math.PI*2),i.fill()}function wu(i,e,t){const n=Do(e),s=za(t);switch(n){case"curly":Su(i,s);break;case"comma":bu(i,s);break;case"undercut":xu(i,s);break;case"fringe":default:Tu(i,s);break}}const Nr="#261d22";function dh(i){switch(i){case"twintails":return"fluffy-wave";default:return i}}function si(i,e,t,n){i.fillStyle=e,n(),i.fill(),i.strokeStyle=Nr,i.lineWidth=t,i.stroke()}function Qn(i,e,t){i.fillStyle=e;for(const n of t)i.beginPath(),i.ellipse(n.x,n.y,n.rx,n.ry,n.rot,0,Math.PI*2),i.fill()}function Eu(i,e){const t=i.createLinearGradient(0,-118,0,-20);t.addColorStop(0,e.midLight),t.addColorStop(.28,e.base),t.addColorStop(.75,e.dark),t.addColorStop(1,e.deepShadow),si(i,t,2,()=>{i.beginPath(),i.moveTo(-30,-90),i.bezierCurveTo(-36,-68,-36,-48,-40,-34),i.quadraticCurveTo(-42,-25,-35,-24),i.quadraticCurveTo(-32,-30,-29,-23),i.quadraticCurveTo(-22,-20,-16,-25),i.quadraticCurveTo(0,-20,16,-25),i.quadraticCurveTo(22,-20,29,-23),i.quadraticCurveTo(32,-30,35,-24),i.quadraticCurveTo(42,-25,40,-34),i.bezierCurveTo(36,-48,36,-68,30,-90),i.bezierCurveTo(30,-110,16,-120,0,-120),i.bezierCurveTo(-16,-120,-30,-110,-30,-90),i.closePath()}),i.strokeStyle=e.deepShadow,i.lineWidth=1.25,i.beginPath(),i.moveTo(-29,-74),i.bezierCurveTo(-34,-56,-31,-40,-34,-27),i.moveTo(-22,-60),i.bezierCurveTo(-27,-46,-24,-34,-27,-25),i.moveTo(29,-74),i.bezierCurveTo(34,-56,31,-40,34,-27),i.moveTo(22,-60),i.bezierCurveTo(27,-46,24,-34,27,-25),i.stroke(),Qn(i,e.shine,[{x:-33,y:-42,rx:1.5,ry:3.6,rot:.14},{x:-34,y:-35,rx:1.2,ry:1.2,rot:0},{x:33,y:-45,rx:1.5,ry:3.4,rot:-.14},{x:34,y:-38,rx:1.2,ry:1.2,rot:0}])}function Cu(i,e){i.fillStyle="rgba(150, 92, 84, 0.17)",i.beginPath(),i.moveTo(-20,-94),i.quadraticCurveTo(-10,-101,0,-98),i.quadraticCurveTo(10,-101,20,-94),i.lineTo(20,-103),i.lineTo(-20,-103),i.closePath(),i.fill();const t=i.createLinearGradient(0,-120,0,-26);t.addColorStop(0,e.midLight),t.addColorStop(.32,e.base),t.addColorStop(.82,e.dark),t.addColorStop(1,e.deepShadow),si(i,t,1.95,()=>{i.beginPath(),i.moveTo(1,-116),i.bezierCurveTo(-18,-122,-33,-109,-32.5,-88),i.bezierCurveTo(-32.5,-72,-31,-59,-27,-46),i.quadraticCurveTo(-22,-52,-22.5,-66),i.bezierCurveTo(-23,-78,-22,-90,-14,-97),i.quadraticCurveTo(-6,-102,0,-100),i.quadraticCurveTo(-1,-108,1,-116),i.closePath()}),si(i,t,1.95,()=>{i.beginPath(),i.moveTo(0,-116),i.bezierCurveTo(18,-122,33,-109,32,-88),i.bezierCurveTo(32,-82,28,-81,22,-83),i.quadraticCurveTo(21,-92,14,-98),i.quadraticCurveTo(6,-102,0,-100),i.quadraticCurveTo(-1,-108,0,-116),i.closePath()}),i.strokeStyle=e.deepShadow,i.lineWidth=1.2,i.beginPath(),i.moveTo(0,-116),i.quadraticCurveTo(-1,-108,0,-100),i.moveTo(-18,-107),i.bezierCurveTo(-28,-92,-29,-74,-26,-53),i.moveTo(18,-107),i.quadraticCurveTo(25,-96,26,-84),i.stroke(),Qn(i,e.shine,[{x:-17,y:-103,rx:5.6,ry:2.3,rot:-.66},{x:-24,y:-93,rx:1.7,ry:1.6,rot:0},{x:-22,y:-88,rx:1.1,ry:1.1,rot:0},{x:16,y:-104,rx:4.8,ry:2.1,rot:.62},{x:23,y:-95,rx:1.6,ry:1.5,rot:0}])}function Au(i,e){const t=i.createLinearGradient(0,-118,0,-45);t.addColorStop(0,e.midLight),t.addColorStop(.35,e.base),t.addColorStop(.75,e.dark),t.addColorStop(1,e.deepShadow),si(i,t,2,()=>{i.beginPath(),i.moveTo(-30,-92),i.bezierCurveTo(-36,-74,-39,-56,-33,-47),i.quadraticCurveTo(-27,-43,-23,-48),i.quadraticCurveTo(-18,-42,-13,-48),i.quadraticCurveTo(0,-44,13,-48),i.quadraticCurveTo(18,-42,23,-48),i.quadraticCurveTo(27,-43,33,-47),i.bezierCurveTo(39,-56,36,-74,30,-92),i.bezierCurveTo(29,-112,16,-120,0,-120),i.bezierCurveTo(-16,-120,-29,-112,-30,-92),i.closePath()}),i.strokeStyle=e.deepShadow,i.lineWidth=1.2,i.beginPath(),i.moveTo(-29,-68),i.quadraticCurveTo(-32,-56,-27,-48),i.moveTo(29,-68),i.quadraticCurveTo(32,-56,27,-48),i.stroke()}function Pu(i,e){i.fillStyle="rgba(150, 92, 84, 0.17)",i.beginPath(),i.moveTo(-22,-86),i.quadraticCurveTo(-7,-94,3,-104),i.lineTo(19,-90),i.lineTo(4,-109),i.lineTo(-22,-97),i.closePath(),i.fill();const t=i.createLinearGradient(0,-119,0,-46);t.addColorStop(0,e.midLight),t.addColorStop(.38,e.base),t.addColorStop(1,e.dark),si(i,t,1.95,()=>{i.beginPath(),i.moveTo(3,-115),i.bezierCurveTo(-18,-121,-35,-106,-34.5,-82),i.bezierCurveTo(-34.5,-62,-32,-50,-23,-46),i.quadraticCurveTo(-18,-47,-18,-53),i.bezierCurveTo(-22,-62,-23,-76,-21,-87),i.bezierCurveTo(-13,-92,-1,-99,3,-115),i.closePath()}),si(i,t,1.95,()=>{i.beginPath(),i.moveTo(2,-115),i.bezierCurveTo(21,-120,35,-105,33.5,-86),i.quadraticCurveTo(29,-82,23,-83),i.quadraticCurveTo(21,-93,14,-99),i.quadraticCurveTo(6,-104,2,-115),i.closePath()}),i.strokeStyle=e.deepShadow,i.lineWidth=1.2,i.beginPath(),i.moveTo(3,-114),i.quadraticCurveTo(-1,-102,-15,-91),i.moveTo(-18,-106),i.bezierCurveTo(-29,-90,-30,-68,-23,-51),i.moveTo(19,-106),i.quadraticCurveTo(27,-96,26,-85),i.stroke(),Qn(i,e.shine,[{x:-17,y:-102,rx:4.8,ry:2.3,rot:-.62},{x:-24,y:-94,rx:1.5,ry:1.5,rot:0},{x:17,y:-103,rx:4.5,ry:2.1,rot:.56},{x:23,y:-96,rx:1.4,ry:1.4,rot:0}])}function Ru(i,e){const t=i.createLinearGradient(16,-128,46,-46);t.addColorStop(0,e.midLight),t.addColorStop(.32,e.base),t.addColorStop(.85,e.dark),t.addColorStop(1,e.deepShadow),si(i,t,2,()=>{i.beginPath(),i.moveTo(16,-109),i.bezierCurveTo(28,-134,47,-122,46,-88),i.bezierCurveTo(45,-70,42,-56,33,-46),i.quadraticCurveTo(34,-56,29,-59),i.quadraticCurveTo(28,-50,23,-47),i.quadraticCurveTo(26,-57,22,-61),i.quadraticCurveTo(20,-54,17,-51),i.bezierCurveTo(22,-70,24,-92,15,-102),i.closePath()}),i.fillStyle=e.deepShadow,i.strokeStyle=Nr,i.lineWidth=1.65,i.beginPath(),i.ellipse(19.5,-106.5,4.8,6.8,-.58,0,Math.PI*2),i.fill(),i.stroke(),i.strokeStyle=e.deepShadow,i.lineWidth=1.15,i.beginPath(),i.moveTo(24,-116),i.bezierCurveTo(38,-108,40,-78,32,-52),i.moveTo(22,-104),i.bezierCurveTo(32,-92,32,-72,24,-52),i.stroke(),Qn(i,e.shine,[{x:31,y:-116,rx:4.5,ry:2.1,rot:.42},{x:37,y:-110,rx:1.5,ry:1.4,rot:0}]),i.fillStyle=e.dark,i.strokeStyle=Nr,i.lineWidth=1.9,i.beginPath(),i.ellipse(0,-90,27.5,24,0,0,Math.PI*2),i.fill(),i.stroke()}function Lu(i,e){i.fillStyle="rgba(150, 92, 84, 0.2)",i.beginPath(),i.moveTo(-22,-82),i.quadraticCurveTo(0,-74,22,-82),i.lineTo(22,-97),i.lineTo(-22,-97),i.closePath(),i.fill();const t=i.createLinearGradient(0,-118,0,-61);t.addColorStop(0,e.midLight),t.addColorStop(.5,e.base),t.addColorStop(1,e.dark),si(i,t,1.95,()=>{i.beginPath(),i.moveTo(-23,-61),i.bezierCurveTo(-30,-76,-31,-114,0,-116),i.bezierCurveTo(31,-114,30,-76,23,-61),i.quadraticCurveTo(20,-71,21,-87),i.quadraticCurveTo(16,-90,12,-82),i.quadraticCurveTo(6,-84,4,-89),i.quadraticCurveTo(0,-74,-6,-88),i.quadraticCurveTo(-11,-81,-15,-80),i.quadraticCurveTo(-17,-86,-21,-88),i.quadraticCurveTo(-20,-71,-23,-61),i.closePath()}),si(i,e.midLight,1.35,()=>{i.beginPath(),i.moveTo(-7,-97),i.quadraticCurveTo(-3,-84,1,-74),i.quadraticCurveTo(3,-85,5,-97),i.closePath()}),i.strokeStyle=e.deepShadow,i.lineWidth=1.15,i.beginPath(),i.moveTo(-19,-104),i.quadraticCurveTo(-25,-86,-22,-68),i.moveTo(19,-104),i.quadraticCurveTo(25,-86,22,-68),i.stroke(),Qn(i,e.shine,[{x:-12,y:-102,rx:6.2,ry:2.5,rot:-.34},{x:9,y:-102,rx:5.2,ry:2.2,rot:.32},{x:17,y:-98,rx:1.8,ry:1.6,rot:0},{x:-21,y:-96,rx:1.4,ry:1.4,rot:0}])}function Du(i,e){const t=i.createLinearGradient(0,-116,0,-30);t.addColorStop(0,e.midLight),t.addColorStop(.45,e.base),t.addColorStop(.85,e.dark),t.addColorStop(1,e.deepShadow),si(i,t,2.2,()=>{i.beginPath(),i.moveTo(-29,-89),i.quadraticCurveTo(-36,-84,-43,-81),i.quadraticCurveTo(-36,-75,-34,-71),i.quadraticCurveTo(-39,-66,-42,-61),i.quadraticCurveTo(-36,-57,-34,-52),i.bezierCurveTo(-40,-44,-36,-32,-26,-34),i.quadraticCurveTo(-21,-29,-15,-35),i.quadraticCurveTo(0,-29,15,-35),i.quadraticCurveTo(21,-29,26,-34),i.bezierCurveTo(36,-32,40,-44,34,-52),i.quadraticCurveTo(36,-57,42,-61),i.quadraticCurveTo(39,-66,34,-71),i.quadraticCurveTo(36,-75,43,-81),i.quadraticCurveTo(36,-84,29,-89),i.bezierCurveTo(28,-112,15,-119,0,-119),i.bezierCurveTo(-15,-119,-28,-112,-29,-89),i.closePath()}),i.strokeStyle=e.deepShadow,i.lineWidth=1.3,i.beginPath(),i.moveTo(-28,-68),i.bezierCurveTo(-34,-54,-32,-43,-25,-37),i.moveTo(28,-68),i.bezierCurveTo(34,-54,32,-43,25,-37),i.stroke()}function Iu(i,e){si(i,e.midLight,2.15,()=>{i.beginPath(),i.moveTo(-3,-113),i.bezierCurveTo(-12,-130,8,-142,18,-126),i.quadraticCurveTo(17,-121,13,-122),i.bezierCurveTo(10,-132,1,-128,4.5,-113),i.closePath()}),i.strokeStyle=e.shine,i.lineWidth=1.9,i.beginPath(),i.moveTo(1,-126),i.quadraticCurveTo(7,-132,12,-127),i.stroke(),i.fillStyle="rgba(150, 92, 84, 0.19)",i.beginPath(),i.moveTo(-22,-84),i.quadraticCurveTo(0,-76,22,-84),i.lineTo(22,-97),i.lineTo(-22,-97),i.closePath(),i.fill();const t=i.createLinearGradient(0,-118,0,-63);t.addColorStop(0,e.midLight),t.addColorStop(.5,e.base),t.addColorStop(1,e.dark),si(i,t,2.1,()=>{i.beginPath(),i.moveTo(-23,-63),i.quadraticCurveTo(-32,-70,-32,-80),i.lineTo(-40,-84),i.quadraticCurveTo(-31,-92,-30,-101),i.bezierCurveTo(-28,-114,-14,-117,0,-116),i.bezierCurveTo(14,-117,28,-114,30,-101),i.quadraticCurveTo(31,-92,40,-84),i.lineTo(32,-80),i.quadraticCurveTo(32,-70,23,-63),i.quadraticCurveTo(20,-73,21,-84),i.quadraticCurveTo(14,-81,10,-88),i.quadraticCurveTo(8,-79,5,-77),i.quadraticCurveTo(2,-83,0,-90),i.quadraticCurveTo(-2,-83,-5,-77),i.quadraticCurveTo(-8,-79,-10,-88),i.quadraticCurveTo(-14,-81,-21,-84),i.quadraticCurveTo(-20,-73,-23,-63),i.closePath()}),si(i,e.midLight,1.45,()=>{i.beginPath(),i.moveTo(-4,-99),i.quadraticCurveTo(-5,-86,0,-77),i.quadraticCurveTo(5,-86,4,-99),i.closePath()}),i.strokeStyle=e.deepShadow,i.lineWidth=1.2,i.beginPath(),i.moveTo(-3,-113),i.quadraticCurveTo(-11,-102,-12,-87),i.moveTo(3,-113),i.quadraticCurveTo(11,-102,12,-87),i.stroke(),Qn(i,e.shine,[{x:-18,y:-99,rx:4.8,ry:2.9,rot:-.45},{x:-10,y:-103,rx:1.6,ry:1.6,rot:0},{x:18,y:-99,rx:4.8,ry:2.9,rot:.45},{x:10,y:-103,rx:1.6,ry:1.6,rot:0},{x:0,y:-91,rx:1.2,ry:2.8,rot:0}])}function Fu(i,e,t){const n=dh(e),s=za(t);switch(n){case"bob":Au(i,s);break;case"ponytail":Ru(i,s);break;case"fluffy-wave":Du(i,s);break;case"long":default:Eu(i,s);break}}function Uu(i,e,t){const n=dh(e),s=za(t);switch(n){case"bob":Pu(i,s);break;case"ponytail":Lu(i,s);break;case"fluffy-wave":Iu(i,s);break;case"long":default:Cu(i,s);break}}const Qe="#261d22";function Nu(i,e,t){const n=e<768||t>e,s=J(i/Math.max(1,e),0,1),a=Math.abs(s-.5)*2,r=n?.088:.118,l=n?.045:.068,o=Math.sin(s*Math.PI)*(n?.012:.018),h=r+Math.pow(a,2)*l+o;return t*(1-J(h,.075,.22))}function ht(i,e,t,n,s,a){const r=Math.min(a,n*.5,s*.5);i.beginPath(),i.moveTo(e+r,t),i.lineTo(e+n-r,t),i.quadraticCurveTo(e+n,t,e+n,t+r),i.lineTo(e+n,t+s-r),i.quadraticCurveTo(e+n,t+s,e+n-r,t+s),i.lineTo(e+r,t+s),i.quadraticCurveTo(e,t+s,e,t+s-r),i.lineTo(e,t+r),i.quadraticCurveTo(e,t,e+r,t),i.closePath()}function bi(i,e){const t=i.replace("#",""),n=parseInt(t,16),s=Math.max(0,Math.min(255,Math.round((n>>16&255)*e))),a=Math.max(0,Math.min(255,Math.round((n>>8&255)*e))),r=Math.max(0,Math.min(255,Math.round((n&255)*e)));return`rgb(${s},${a},${r})`}function Rl(i,e,t,n,s){i.fillStyle=n,i.beginPath(),i.moveTo(e-8,t-4),i.quadraticCurveTo(e-8.5,t-10,e-2,t-10.5),i.quadraticCurveTo(e+6,t-10.5,e+8.5,t-5),i.lineTo(e+8.5,t-3.5),i.lineTo(e-8,t-3.5),i.closePath(),i.fill(),i.fillStyle=s,i.beginPath(),i.ellipse(e+3.2,t-6.2,4.2,2.3,-.15,0,Math.PI*2),i.fill(),i.fillStyle="#f6f5f0",ht(i,e-8.6,t-4.2,17.6,4.4,2.2),i.fill(),i.strokeStyle=Qe,i.lineWidth=1.65,i.beginPath(),i.moveTo(e-8,t-4),i.quadraticCurveTo(e-8.5,t-10,e-2,t-10.5),i.quadraticCurveTo(e+6,t-10.5,e+8.5,t-5),i.lineTo(e+8.5,t-3.5),i.closePath(),i.stroke(),ht(i,e-8.6,t-4.2,17.6,4.4,2.2),i.stroke(),i.lineWidth=1.1,i.beginPath(),i.moveTo(e-2.5,t-8.6),i.lineTo(e+1.5,t-8.4),i.moveTo(e-1.5,t-6.8),i.lineTo(e+2.5,t-6.6),i.stroke()}function ku(i,e,t,n){const s=bi(e,.78),a=(r,l)=>{const o=r*8.5,h=-33,c=-6+l*.28;i.fillStyle=e,i.beginPath(),i.moveTo(o-8,h),i.quadraticCurveTo(o-10.5,h+14,o-9.2,c-4),i.quadraticCurveTo(o-10.2,c+1,o-6,c+1.2),i.lineTo(o+6,c+1.2),i.quadraticCurveTo(o+10.2,c+1,o+9.2,c-4),i.quadraticCurveTo(o+10.5,h+14,o+8,h),i.closePath(),i.fill(),i.fillStyle=s,i.beginPath(),i.moveTo(o-r*4.5,h+1),i.lineTo(o-r*8,h+1),i.quadraticCurveTo(o-r*9.5,h+14,o-r*8.2,c),i.lineTo(o-r*4.2,c),i.closePath(),i.fill(),i.strokeStyle=Qe,i.lineWidth=1.15,i.beginPath(),i.moveTo(o-6.5,c-5.5),i.quadraticCurveTo(o-1,c-3.5,o+4,c-5.2),i.moveTo(o-5,c-2.3),i.quadraticCurveTo(o,c-1,o+5.5,c-2.6),i.stroke(),n&&(i.fillStyle=bi(e,1.08),ht(i,o+r*3.5-3.5,h+10,7,8,2),i.fill(),i.strokeStyle=Qe,i.lineWidth=1.1,i.stroke(),i.beginPath(),i.moveTo(o+r*3.5-3.5,h+12.6),i.lineTo(o+r*3.5+3.5,h+12.6),i.stroke()),i.strokeStyle=Qe,i.lineWidth=1.85,i.beginPath(),i.moveTo(o-8,h),i.quadraticCurveTo(o-10.5,h+14,o-9.2,c-4),i.quadraticCurveTo(o-10.2,c+1,o-6,c+1.2),i.lineTo(o+6,c+1.2),i.quadraticCurveTo(o+10.2,c+1,o+9.2,c-4),i.quadraticCurveTo(o+10.5,h+14,o+8,h),i.stroke()};a(-1,t),a(1,-t),i.fillStyle=e,i.fillRect(-14.5,-35,29,6),i.strokeStyle=Qe,i.lineWidth=1.5,i.beginPath(),i.moveTo(0,-34),i.lineTo(0,-25),i.stroke()}function Ou(i,e,t,n){const r=t?14:16,l=e.style==="coat"?21:t?16.5:18.5;switch(i.fillStyle=e.style==="noir-gala"&&t?n:e.primary,i.beginPath(),i.moveTo(-r+3,-58),i.lineTo(r-3,-58),i.quadraticCurveTo(r+2,-54,l,-30),i.quadraticCurveTo(0,-30+3.5,-l,-30),i.quadraticCurveTo(-r-2,-54,-r+3,-58),i.closePath(),i.fill(),e.style){case"cobalt-street":{if(t)i.fillStyle=n,i.fillRect(-11,-58,22,6),i.fillStyle=e.secondary,ht(i,-14,-58+4.5,28,3.2,1.5),i.fill(),i.fillStyle="#163d78",i.fillRect(-6.5,-59,13,3.2),i.fillStyle=e.accent,i.beginPath(),i.moveTo(-2,-56),i.lineTo(2,-56),i.lineTo(3,-39),i.lineTo(0,-58+23.5),i.lineTo(-3,-39),i.closePath(),i.fill(),i.strokeStyle=e.trim,i.lineWidth=.9,i.beginPath(),i.moveTo(-2,-50),i.lineTo(2.2,-58+10.5),i.moveTo(-2.4,-44),i.lineTo(2.6,-58+16.5),i.stroke();else{i.fillStyle=e.secondary,i.fillRect(-6.5,-57,13,27),i.strokeStyle="rgba(130, 128, 120, 0.35)",i.lineWidth=.8,i.beginPath();for(let o=-3.2;o<=3.2;o+=3.2)i.moveTo(o,-57),i.lineTo(o,-31);for(let o=-53;o<-31;o+=5)i.moveTo(-6,o),i.lineTo(6,o);i.stroke(),i.fillStyle=bi(e.primary,.72),i.fillRect(-l+1,-30-4.5,l-7.5,4.5),i.fillRect(6.5,-30-4.5,l-7.5,4.5),i.fillStyle=bi(e.primary,1.15),i.beginPath(),i.moveTo(-6.5,-58),i.lineTo(-14,-55),i.lineTo(-8,-58+9.5),i.closePath(),i.fill(),i.strokeStyle=Qe,i.lineWidth=1.2,i.stroke(),i.beginPath(),i.moveTo(6.5,-58),i.lineTo(14,-55),i.lineTo(8,-58+9.5),i.closePath(),i.fill(),i.stroke(),i.fillStyle=e.accent,i.beginPath(),i.moveTo(-2.5,-56),i.lineTo(2.5,-56),i.lineTo(3.8,-37),i.lineTo(0,-58+25.5),i.lineTo(-3.8,-37),i.closePath(),i.fill(),i.strokeStyle=e.trim,i.lineWidth=1,i.beginPath(),i.moveTo(-2.2,-50),i.lineTo(2.6,-58+10.5),i.moveTo(-2.8,-44),i.lineTo(3,-58+16.5),i.stroke(),i.strokeStyle=Qe,i.lineWidth=1.1,i.strokeRect(-2,-56,4,2.5)}i.strokeStyle="#dde6f5",i.lineWidth=1.3,i.beginPath(),i.moveTo(-12.5,-31),i.quadraticCurveTo(-7,-30+9.5,-3.5,-29),i.stroke(),i.fillStyle="#ffffff",i.beginPath(),i.arc(-8.5,-23,2.2,0,Math.PI*2),i.fill(),i.strokeStyle=Qe,i.lineWidth=.8,i.stroke(),i.fillStyle="#132440",i.beginPath(),i.moveTo(6.5,-31),i.lineTo(16,-31),i.lineTo(13.5,-30+11.5),i.lineTo(8,-30+6.5),i.closePath(),i.fill(),i.strokeStyle=Qe,i.lineWidth=1.25,i.stroke();break}case"charcoal-denim":{if(t)i.fillStyle=e.secondary,i.fillRect(-7,-57,14,17),i.fillStyle=n,i.fillRect(-7,-40,14,4.5),i.fillStyle=e.pantsColor??"#22252b",i.fillRect(-l+1,-58+22.5,l*2-2,6),i.fillStyle=e.accent,i.beginPath(),i.arc(0,-58+25.2,1.35,0,Math.PI*2),i.fill(),i.strokeStyle="#dce4ef",i.lineWidth=.9,i.beginPath(),i.arc(0,-57,4.8,.2,Math.PI-.2),i.stroke();else{i.fillStyle=e.secondary,i.fillRect(-7,-57,14,27),i.strokeStyle=e.trim,i.lineWidth=1,i.strokeRect(8.5,-48,6,6),i.fillStyle=e.accent;for(let o=0;o<3;o++)i.beginPath(),i.arc(-8.5,-47+o*6,1.2,0,Math.PI*2),i.fill();i.strokeStyle="#dce4ef",i.lineWidth=1,i.beginPath(),i.arc(0,-57,4.5,.2,Math.PI-.2),i.stroke(),i.fillStyle="#e6ecf5",i.fillRect(-1.2,-58+5.5,2.4,3),i.strokeStyle="#d4dce8",i.lineWidth=1.2,i.beginPath(),i.moveTo(6.5,-31),i.quadraticCurveTo(11.5,-30+8.5,16,-30),i.stroke()}i.fillStyle=e.trim,i.strokeStyle=Qe,i.lineWidth=1.2;for(const o of[-1,1])i.beginPath(),i.moveTo(o*6.5,-58),i.lineTo(o*13.5,-58+3.2),i.lineTo(o*8,-58+8.5),i.closePath(),i.fill(),i.stroke();break}case"noir-gala":{if(t)i.fillStyle="#11131a",ht(i,-11,-58+10.5,22,9,2.5),i.fill(),i.fillStyle="rgba(20, 22, 30, 0.72)",i.beginPath(),i.moveTo(-5.5,-60),i.lineTo(5.5,-60),i.lineTo(14.5,-58+23.5),i.lineTo(-14.5,-58+23.5),i.closePath(),i.fill(),i.fillStyle="#12141c",ht(i,-7,-61,14,5,2.2),i.fill(),i.fillStyle=e.pantsColor??"#14161d",i.fillRect(-l+1,-36,l*2-2,7.5),i.fillStyle=e.accent,ht(i,-3.6,-58+22.8,7.2,3.8,1),i.fill();else{i.fillStyle=e.secondary,i.beginPath(),i.moveTo(-6,-58),i.lineTo(6,-58),i.lineTo(4.5,-30),i.lineTo(-4.5,-30),i.closePath(),i.fill(),ht(i,-6.5,-58-3.5,13,6.5,2.5),i.fill(),i.strokeStyle=Qe,i.lineWidth=1.3,i.stroke(),i.fillStyle=bi(e.primary,.86);for(const o of[-1,1])i.beginPath(),i.moveTo(o*6,-58),i.lineTo(o*13.5,-54),i.lineTo(o*5.5,-41),i.closePath(),i.fill(),i.stroke();i.fillStyle=e.accent,i.fillRect(6.5,-47,6,2.3),i.fillStyle=Qe,i.beginPath(),i.arc(0,-38,1.5,0,Math.PI*2),i.fill()}break}case"hoodie":{i.fillStyle="#9aa0a8",i.beginPath(),i.moveTo(-4.5,-58),i.lineTo(4.5,-58),i.lineTo(3.5,-50),i.lineTo(-3.5,-50),i.closePath(),i.fill(),i.fillStyle=bi(e.primary,.85),i.beginPath(),i.ellipse(0,-56,13.5,5.5,0,0,Math.PI*2),i.fill(),i.strokeStyle=Qe,i.lineWidth=1.4,i.stroke(),i.strokeStyle=Qe,i.lineWidth=1.25,i.beginPath(),i.moveTo(0,-53),i.lineTo(0,-30),i.stroke(),i.fillStyle=bi(e.primary,.82),ht(i,-11,-58+16.5,22,8.5,3.5),i.fill(),i.strokeStyle=Qe,i.lineWidth=1.1,i.stroke(),i.strokeStyle=e.trim,i.lineWidth=1.6,i.beginPath(),i.moveTo(-4.2,-54),i.lineTo(-4.8,-58+13.5),i.moveTo(4.2,-54),i.lineTo(4.8,-58+13.5),i.stroke();break}case"varsity":{i.fillStyle=e.secondary,ht(i,-6,-57,12,27,2),i.fill(),i.fillStyle=e.trim,i.fillRect(-l+1,-30-4.5,l*2-2,4.5),i.fillStyle=e.accent;for(let o=0;o<3;o++)i.beginPath(),i.arc(0,-51+o*7,1.4,0,Math.PI*2),i.fill();break}case"sweater":{i.fillStyle=e.secondary,i.fillRect(-l+2,-48,l*2-4,6),i.fillStyle=e.accent,i.fillRect(-l+2,-42,l*2-4,2.8),i.fillStyle=e.trim,ht(i,-8.5,-59,17,4.5,2),i.fill();break}case"puffer":{i.strokeStyle=Qe,i.lineWidth=1.25;for(let o=-58+7.5;o<-30;o+=7)i.beginPath(),i.moveTo(-l+3,o),i.lineTo(l-3,o),i.stroke();i.strokeStyle=e.accent,i.lineWidth=1.8,i.beginPath(),i.moveTo(0,-57),i.lineTo(0,-30),i.stroke();break}case"cardigan":{i.fillStyle=e.secondary,i.beginPath(),i.moveTo(-6,-58),i.lineTo(6,-58),i.lineTo(0,-46),i.closePath(),i.fill(),i.strokeStyle=Qe,i.lineWidth=1.2,i.beginPath(),i.moveTo(0,-46),i.lineTo(0,-30),i.stroke(),i.fillStyle=e.trim;for(let o=0;o<3;o++)i.beginPath(),i.arc(3.5,-44+o*5.2,1.4,0,Math.PI*2),i.fill();break}case"sailor":{i.fillStyle=e.secondary,i.beginPath(),i.moveTo(-13,-58),i.lineTo(13,-58),i.lineTo(9.5,-49),i.lineTo(0,-44),i.lineTo(-9.5,-49),i.closePath(),i.fill(),i.strokeStyle=Qe,i.lineWidth=1.2,i.stroke(),i.fillStyle=e.accent,i.beginPath(),i.moveTo(-5.5,-50),i.lineTo(0,-58+11.5),i.lineTo(5.5,-50),i.lineTo(4,-58+13.5),i.lineTo(0,-58+11.5),i.lineTo(-4,-58+13.5),i.closePath(),i.fill(),i.fillStyle=e.trim,i.beginPath(),i.arc(8.5,-58+20.5,1.8,0,Math.PI*2),i.fill();break}case"coat":{i.fillStyle="#383b42",i.fillRect(-6,-57,12,27),i.fillStyle=e.secondary,ht(i,-l+1,-58+13.5,l*2-2,4,2),i.fill(),i.fillStyle=e.accent,ht(i,-4,-45,8,5,1.5),i.fill(),i.fillStyle=e.trim,i.strokeStyle=Qe,i.lineWidth=1.2;for(const o of[-1,1])i.beginPath(),i.moveTo(o*6,-58),i.lineTo(o*13,-54),i.lineTo(o*6.5,-46),i.closePath(),i.fill(),i.stroke();break}}i.strokeStyle=Qe,i.lineWidth=1.9,i.beginPath(),i.moveTo(-r+3,-58),i.lineTo(r-3,-58),i.quadraticCurveTo(r+2,-54,l,-30),i.quadraticCurveTo(0,-30+3.5,-l,-30),i.quadraticCurveTo(-r-2,-54,-r+3,-58),i.closePath(),i.stroke()}function Bu(i,e,t){if(uh(e)){yu(i,e,t);return}Fu(i,e,t)}function zu(i,e,t){if(uh(e)){wu(i,e,t);return}Uu(i,e,t)}function Ll(i,e,t){switch(i.strokeStyle=Qe,i.lineWidth=1.85,e){case"beanie-goggles":{i.fillStyle="#203b66",i.beginPath(),i.arc(0,-97,26,Math.PI,Math.PI*2),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#182f54",ht(i,-27.5,-100,55,10,4.5),i.fill(),i.stroke(),i.fillStyle="#111827",i.strokeStyle="#d4dceb",i.lineWidth=1.6,ht(i,-16.5,-102,14.5,9,4),i.fill(),i.stroke(),ht(i,2,-102,14.5,9,4),i.fill(),i.stroke(),i.strokeStyle="rgba(255,255,255,0.55)",i.lineWidth=1.1,i.beginPath(),i.moveTo(-13,-99),i.lineTo(-7,-99),i.moveTo(5.5,-99),i.lineTo(11.5,-99),i.stroke();break}case"star-beanie":{i.fillStyle="#233e69",i.beginPath(),i.arc(0,-97,26,Math.PI,Math.PI*2),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#1b3154",ht(i,-27.5,-100,55,10,4.5),i.fill(),i.stroke(),i.save(),i.translate(-4,-108),i.fillStyle="#9bb6db",i.beginPath();for(let n=0;n<10;n++){const s=n%2===0?7.8:3.4,a=-Math.PI*.5+n/10*Math.PI*2;n===0?i.moveTo(Math.cos(a)*s,Math.sin(a)*s):i.lineTo(Math.cos(a)*s,Math.sin(a)*s)}i.closePath(),i.fill(),i.strokeStyle=Qe,i.lineWidth=1.1,i.stroke(),i.restore(),i.fillStyle="#d5cab8",i.fillRect(7,-98,9,4.5);break}case"gold-earrings":{for(const n of[-27,27]){const s=Math.sin(t*2.4+n)*1.1;i.fillStyle="#e8c166",i.beginPath(),i.arc(n+s,-72,4,0,Math.PI*2),i.fill(),i.strokeStyle=Qe,i.lineWidth=1.1,i.stroke(),i.fillStyle="#fff0b8",i.beginPath(),i.arc(n+s,-72,1.5,0,Math.PI*2),i.fill()}break}case"beanie":{i.fillStyle="#c84b5c",i.beginPath(),i.arc(0,-97,25.5,Math.PI,Math.PI*2),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#f5e9d4",ht(i,-27,-100,54,9.5,4.2),i.fill(),i.stroke(),i.fillStyle="#fff5e4",i.beginPath(),i.arc(0,-122,6.8,0,Math.PI*2),i.fill(),i.stroke();break}case"headphones":{i.strokeStyle="#efeae1",i.lineWidth=6.5,i.beginPath(),i.arc(0,-87,30.5,Math.PI*1.04,Math.PI*1.96),i.stroke(),i.strokeStyle=Qe,i.lineWidth=1.5,i.beginPath(),i.arc(0,-87,33.8,Math.PI*1.04,Math.PI*1.96),i.stroke(),i.beginPath(),i.arc(0,-87,27.2,Math.PI*1.04,Math.PI*1.96),i.stroke();for(const n of[-1,1])i.fillStyle="#d8d2c7",ht(i,n*29-5.5,-88,11,22,5.5),i.fill(),i.strokeStyle=Qe,i.lineWidth=1.7,i.stroke(),i.fillStyle="#f5f1e9",ht(i,n*32-4.5,-86,9,18,4.5),i.fill(),i.stroke();break}case"scarf":{i.fillStyle="#d9534f",ht(i,-15,-60,30,9.5,4.5),i.fill(),i.stroke();const n=Math.sin(t*3.1)*2.5;i.beginPath(),i.moveTo(5,-52),i.lineTo(13,-52),i.lineTo(15+n,-36),i.lineTo(7+n,-37),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#fff2d8",i.fillRect(6.5+n*.65,-42,7,2.2);break}case"cat-ears":{for(const n of[-1,1])i.fillStyle="#2a2b3d",i.beginPath(),i.moveTo(n*19,-104),i.lineTo(n*24,-124),i.lineTo(n*6,-112),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#ff9bb3",i.beginPath(),i.moveTo(n*17,-107),i.lineTo(n*20.5,-119),i.lineTo(n*9.5,-111),i.closePath(),i.fill();break}case"star-clip":{i.save(),i.translate(18,-93),i.rotate(.25+Math.sin(t*2.2)*.06),i.fillStyle="#ffe275",i.beginPath();for(let n=0;n<10;n++){const s=n%2===0?7.2:3.2,a=-Math.PI*.5+n/10*Math.PI*2;n===0?i.moveTo(Math.cos(a)*s,Math.sin(a)*s):i.lineTo(Math.cos(a)*s,Math.sin(a)*s)}i.closePath(),i.fill(),i.stroke(),i.restore();break}}}function Io(i,e,t,n,s,a,r,l={r:255,g:224,b:152},o=0){const h=s.gender==="female",c=du(s.outfitId,s.gender),u=s.eyeColor??qn[0].hex,d=s.nickname.length*1.13,f=Math.sin(r*2.6+d)*1.4,p=a.isMoving?Math.abs(Math.sin(r*14))*7:0,M=a.cheering?Math.abs(Math.sin(r*9.5+d))*6:0;if(i.save(),i.translate(e,t),i.scale(n,n),i.lineJoin="round",i.lineCap="round",i.fillStyle="rgba(0, 0, 0, 0.36)",i.beginPath(),i.ellipse(0,1,22,5.8,0,0,Math.PI*2),i.fill(),o>.04){const I=i.createRadialGradient(0,-60,10,0,-60,62);I.addColorStop(0,`rgba(${l.r},${l.g},${l.b},${J(o*.38,0,.42).toFixed(3)})`),I.addColorStop(1,`rgba(${l.r},${l.g},${l.b},0)`),i.fillStyle=I,i.beginPath(),i.arc(0,-60,62,0,Math.PI*2),i.fill()}i.translate(0,-p-M),a.facing<0&&i.scale(-1,1);const _=Math.sin(r*1.4+d)*.032-a.lookUpAmount*.055;i.save(),i.translate(0,f*.95),i.translate(0,-60),i.rotate(_),i.translate(0,60),Bu(i,s.hairStyle,s.hairColor),i.restore();const v=a.isMoving?Math.sin(r*14)*5.2:0,m=c.style==="hoodie"||c.style==="coat"||c.style==="puffer"||c.style==="charcoal-denim";ku(i,c.pantsColor??"#22242d",v,m);const y=c.shoePrimary??"#1b1d24",S=c.shoeSecondary??"#f5f4ef";Rl(i,-9.5,0+v*.25,y,S),Rl(i,9.5,0-v*.25,y,S),i.save(),i.translate(0,f*.65),s.accessoryId==="backpack"&&(i.fillStyle="#1f222a",ht(i,-23,-55,46,30,10),i.fill(),i.strokeStyle=Qe,i.lineWidth=1.9,i.stroke());const T=a.cheering?Math.sin(r*11+d)*.26-2.15:a.waving?Math.sin(r*8.5)*.34-1.9:Math.sin(r*2.6+d)*.08+.22,b=h&&c.style==="noir-gala",g=b?"rgba(20, 22, 30, 0.65)":c.style==="varsity"?c.secondary:c.primary,x=(I,R,U)=>{i.save(),i.translate(I*15,-52),i.rotate(R),b&&(i.fillStyle=s.skinTone,i.beginPath(),i.arc(0,1.5,4.4,0,Math.PI*2),i.fill()),i.fillStyle=g,ht(i,-4.8,b?4:0,9.6,b?13:17.5,4.6),i.fill(),i.strokeStyle=Qe,i.lineWidth=1.75,i.stroke(),i.fillStyle=bi(c.primary,.78),ht(i,-4.6,13.5,9.2,3.6,1.6),i.fill(),i.fillStyle=s.skinTone,i.beginPath(),i.arc(0,18.2,4.2,0,Math.PI*2),i.fill(),i.strokeStyle=Qe,i.lineWidth=1.5,i.stroke(),U&&(i.strokeStyle=c.style==="charcoal-denim"?"#d4b86a":"#2a2d3a",i.lineWidth=1.4,i.beginPath(),i.arc(-1,21.5,4,Math.PI,Math.PI*2),i.stroke(),i.fillStyle="#0e1016",ht(i,-6.5,21.5,11,8.5,2.5),i.fill(),i.strokeStyle=Qe,i.lineWidth=1.2,i.stroke(),i.fillStyle="#e5c16c",i.beginPath(),i.arc(-1,25.2,1.1,0,Math.PI*2),i.fill()),i.restore()};if(x(-1,a.cheering?-T:-.22-Math.sin(r*2.6+d)*.06,h&&(c.style==="charcoal-denim"||c.style==="noir-gala")&&!a.cheering),x(1,T,!1),Ou(i,c,h,s.skinTone),s.accessoryId==="backpack"){i.fillStyle="#2c303a",i.strokeStyle=Qe,i.lineWidth=1.3;for(const I of[-1,1])ht(i,I*10-2.6,-57,5.2,24,2.2),i.fill(),i.stroke()}s.accessoryId==="scarf"&&Ll(i,"scarf",r),i.fillStyle=s.skinTone,i.fillRect(-5.5,-63,11,7.5),i.fillStyle=bi(s.skinTone,.86),i.fillRect(-5.5,-63,11,3.2),i.strokeStyle=Qe,i.lineWidth=1.5,i.beginPath(),i.moveTo(-5.5,-63),i.lineTo(-5.5,-56.5),i.moveTo(5.5,-63),i.lineTo(5.5,-56.5),i.stroke(),i.save(),i.translate(0,f*.3),i.translate(0,-60),i.rotate(_),i.translate(0,60);for(const I of[-1,1])i.fillStyle=s.skinTone,i.beginPath(),i.ellipse(I*24.5,-77.5,4.6,5.8,I*.16,0,Math.PI*2),i.fill(),i.strokeStyle=Qe,i.lineWidth=1.65,i.stroke(),i.strokeStyle="rgba(170, 110, 100, 0.48)",i.lineWidth=1,i.beginPath(),i.arc(I*23.6,-77.5,2.2,I<0?.4:Math.PI-.4,I<0?Math.PI*1.2:Math.PI*1.6),i.stroke();i.fillStyle=s.skinTone,i.beginPath(),i.moveTo(0,-104),i.bezierCurveTo(22,-104,26.5,-90,25.5,-77),i.bezierCurveTo(24.5,-65,13,-60,0,-60),i.bezierCurveTo(-13,-60,-24.5,-65,-25.5,-77),i.bezierCurveTo(-26.5,-90,-22,-104,0,-104),i.closePath(),i.fill(),o>.08&&(i.strokeStyle=`rgba(${l.r},${l.g},${l.b},${J(o*.58,0,.6).toFixed(3)})`,i.lineWidth=2,i.beginPath(),i.arc(0,-82,24.5,Math.PI*1.15,Math.PI*1.85),i.stroke()),i.strokeStyle=Qe,i.lineWidth=1.9,i.beginPath(),i.moveTo(-25.2,-80),i.bezierCurveTo(-24.8,-65,-13,-60,0,-60),i.bezierCurveTo(13,-60,24.8,-65,25.2,-80),i.stroke();for(const I of[-1,1]){i.fillStyle="rgba(255, 132, 148, 0.36)",i.beginPath(),i.ellipse(I*14.5,-71.5,5.2,2.8,0,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(235, 108, 126, 0.55)",i.lineWidth=.9;for(let R=-1;R<=1;R++){const U=I*14.5+R*2.5;i.beginPath(),i.moveTo(U-.8,-70.5),i.lineTo(U+.8,-72.8),i.stroke()}}const C=(r*.72+d)%4.6>4.42,D=-78.5-a.lookUpAmount*1.5;if(C||a.cheering){i.strokeStyle=Qe,i.lineWidth=2.4;for(const I of[-1,1])i.beginPath(),a.cheering?i.arc(I*10.5,D+1.5,4.5,Math.PI*1.12,Math.PI*1.88):(i.moveTo(I*10.5-4.8,D+1.5),i.quadraticCurveTo(I*10.5,D+3.2,I*10.5+4.8,D+1.5)),i.stroke()}else for(const I of[-1,1]){const R=I*10.5;i.fillStyle="#ffffff",i.beginPath(),i.ellipse(R,D,5.6,5.9,0,0,Math.PI*2),i.fill();const U=i.createLinearGradient(0,D-4.8,0,D+5.2);U.addColorStop(0,bi(u,.58)),U.addColorStop(.55,u),U.addColorStop(1,bi(u,1.48)),i.fillStyle=U,i.beginPath(),i.ellipse(R+I*-.3,D+.3,4.2,4.9,0,0,Math.PI*2),i.fill(),i.fillStyle="#1b141a",i.beginPath(),i.ellipse(R+I*-.3,D+.1,2.1,2.6,0,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff",i.beginPath(),i.arc(R-1.6,D-1.9,1.7,0,Math.PI*2),i.fill(),i.beginPath(),i.arc(R+1.6,D+2.1,.9,0,Math.PI*2),i.fill(),i.strokeStyle=Qe,i.lineWidth=2.6,i.beginPath(),i.arc(R,D+.5,5.9,Math.PI*1.12,Math.PI*1.88),i.stroke(),h&&(i.lineWidth=1.55,i.beginPath(),i.moveTo(R+I*5.2,D-1.6),i.quadraticCurveTo(R+I*7.2,D-2.6,R+I*7.8,D-4),i.moveTo(R+I*4.2,D-3.9),i.quadraticCurveTo(R+I*5.6,D-5.2,R+I*6,D-6.3),i.stroke()),i.lineWidth=1.45,i.beginPath(),i.arc(R,D-6.8,5.5,Math.PI*1.24,Math.PI*1.76),i.stroke()}i.fillStyle="rgba(130, 82, 76, 0.38)",i.beginPath(),i.arc(0,-72.2,.9,0,Math.PI*2),i.fill(),a.cheering||a.lookUpAmount>.72?(i.fillStyle="#e07a8a",i.strokeStyle=Qe,i.lineWidth=1.3,i.beginPath(),i.ellipse(0,-66.8,3.6,4.1,0,0,Math.PI*2),i.fill(),i.stroke()):(i.strokeStyle=Qe,i.lineWidth=1.6,i.beginPath(),i.arc(0,-69,3.5,Math.PI*.16,Math.PI*.84),i.stroke()),zu(i,s.hairStyle,s.hairColor),s.accessoryId!=="none"&&s.accessoryId!=="scarf"&&s.accessoryId!=="backpack"&&Ll(i,s.accessoryId,r),i.restore(),i.restore(),i.restore()}class Gu{constructor(e){E(this,"canvas");E(this,"ctx");E(this,"width",1);E(this,"height",1);this.canvas=e;const t=e.getContext("2d");if(!t)throw new Error("Could not initialize 2D context for AvatarStageRenderer.");this.ctx=t}resize(e,t,n){this.width=Math.max(1,e),this.height=Math.max(1,t),this.canvas.width=Math.max(1,Math.round(this.width*n)),this.canvas.height=Math.max(1,Math.round(this.height*n)),this.ctx.setTransform(n,0,0,n,0,0)}getGroundThresholdY(){return this.height*.76}render(e,t,n,s,a,r=0,l=0,o=0,h=0){const c=this.ctx,u=this.width,d=this.height;if(c.clearRect(0,0,u,d),t.length===0)return;let f=255,p=224,M=152,_=0;if(a.length>0){let I=0,R=0,U=0,N=0;for(let H=0;H<a.length;H++){const B=a[H];I+=B.intensity,R+=B.color.r*B.intensity,U+=B.color.g*B.intensity,N+=B.color.b*B.intensity}I>.02&&(f=Math.round(R/I),p=Math.round(U/I),M=Math.round(N/I),_=J(I,0,1))}const v={r:f,g:p,b:M},m=u<768,y=t.length>8?J(8/t.length,.72,1):1,S=(m?.68:J(u/1380,.78,.98))*y,T=J(o,-1,1)*20,b=J(h,-1,1)*12,g=J(r,-6,6),x=J(l,-6,6),L=Date.now(),C=[...t].sort((I,R)=>I.id===n?1:R.id===n?-1:I.joinedAt-R.joinedAt),D=new Map;for(let I=0;I<C.length;I++){const R=C[I],U=J(R.posX,.06,.94)*u,N=Nu(U,u,d)+6,H=U+T+g,B=N+b+x;D.set(R.id,{x:H,y:B});const $=Math.abs(R.targetPosX-R.posX)>.004,W=R.reactionUntil>L&&R.reactionType==="cheer",K=R.reactionUntil>L&&R.reactionType==="wave";Io(c,H,B,S,R.profile,{isMoving:$,facing:R.facing,cheering:W,waving:K,lookUpAmount:J(_*.9+(W?.35:.15),.12,1)},e,v,_);const le=B-122*S,he=R.id===n,Ue=R.profile.nickname||(he?"Kamu":"Tamu");c.font=`${he?600:500} ${m?11:12}px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;const ue=c.measureText(he?`★ ${Ue}`:Ue).width+16,xe=m?20:22,Ie=H-ue*.5,z=le-xe;if(c.fillStyle=he?"rgba(30, 24, 12, 0.78)":"rgba(8, 14, 28, 0.68)",c.strokeStyle=he?"rgba(255, 222, 138, 0.72)":"rgba(255, 255, 255, 0.2)",c.lineWidth=1,ht(c,Ie,z,ue,xe,xe*.5),c.fill(),c.stroke(),c.fillStyle=he?"#ffeab0":"#f4efe6",c.textAlign="center",c.textBaseline="middle",c.fillText(he?`★ ${Ue}`:Ue,H,z+xe*.5+.5),R.speechUntil>L&&R.speechText){const ee=R.speechUntil-L,Te=ee<600?J(ee/600,0,1):1,we=R.speechText.length>34?`${R.speechText.slice(0,31)}…`:R.speechText;c.save(),c.globalAlpha=Te,c.font=`500 ${m?11:12}px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;const Fe=J(c.measureText(we).width+20,48,210),Xe=26,qe=J(H-Fe*.5,10,u-Fe-10),St=z-Xe-10;c.fillStyle="rgba(255, 250, 240, 0.94)",ht(c,qe,St,Fe,Xe,11),c.fill();const dt=J(H,qe+12,qe+Fe-12);c.beginPath(),c.moveTo(dt-5,St+Xe),c.lineTo(dt+5,St+Xe),c.lineTo(dt,St+Xe+6),c.closePath(),c.fill(),c.fillStyle="#1b1d2b",c.textAlign="center",c.textBaseline="middle",c.fillText(we,qe+Fe*.5,St+Xe*.5+.5,Fe-14),c.restore()}}for(let I=0;I<s.length;I++){const R=s[I],U=D.get(R.participantId);if(!U)continue;const N=R.age/R.life,H=N<.72?1:1-(N-.72)/.28,B=U.x+R.xOffset+Math.sin(N*Math.PI*3)*8,$=U.y-146*S-N*68;c.save(),c.globalAlpha=J(H,0,1),c.font=`${Math.round(22*(.9+.25*Math.sin(N*Math.PI)))}px "Apple Color Emoji", "Segoe UI Emoji", sans-serif`,c.textAlign="center",c.textBaseline="middle",c.fillText(R.emoji,B,$),c.restore()}}}class Hu{constructor(){E(this,"ctx",null);E(this,"compressor",null);E(this,"masterGain",null);E(this,"noiseBuffer",null);E(this,"muted",!1);E(this,"userExplicitlyMuted",!1);E(this,"unlocked",!1);E(this,"unlockListenersAttached",!1);E(this,"onStateChange",null);E(this,"lastLaunchMs",0);E(this,"lastBurstMs",0);E(this,"lastCrackleMs",0);E(this,"ambienceStarted",!1);E(this,"cricketTimer",2.8);E(this,"listenerPos",{x:0,y:3.2,z:18});E(this,"handleAutoUnlockGesture",()=>{var e;if(!this.ctx||this.muted||this.ctx.state==="running"){((e=this.ctx)==null?void 0:e.state)==="running"&&this.detachUnlockListeners();return}this.ctx.resume().then(()=>{var t;((t=this.ctx)==null?void 0:t.state)==="running"&&this.detachUnlockListeners(),this.notifyState()}).catch(()=>{this.notifyState()})})}setOnStateChange(e){this.onStateChange=e}notifyState(){var e;(e=this.onStateChange)==null||e.call(this,this.isActive())}attachUnlockListeners(){if(this.unlockListenersAttached)return;this.unlockListenersAttached=!0;const e={capture:!0,passive:!0};window.addEventListener("pointerdown",this.handleAutoUnlockGesture,e),window.addEventListener("touchstart",this.handleAutoUnlockGesture,e),window.addEventListener("keydown",this.handleAutoUnlockGesture,e),window.addEventListener("click",this.handleAutoUnlockGesture,e)}detachUnlockListeners(){this.unlockListenersAttached&&(this.unlockListenersAttached=!1,window.removeEventListener("pointerdown",this.handleAutoUnlockGesture,!0),window.removeEventListener("touchstart",this.handleAutoUnlockGesture,!0),window.removeEventListener("keydown",this.handleAutoUnlockGesture,!0),window.removeEventListener("click",this.handleAutoUnlockGesture,!0))}ensureContext(){if(this.ctx)return this.ctx;const e=window,t=window.AudioContext||e.webkitAudioContext;if(!t)return null;try{const n=new t,s=n.createDynamicsCompressor();s.threshold.setValueAtTime(-16,n.currentTime),s.knee.setValueAtTime(22,n.currentTime),s.ratio.setValueAtTime(8,n.currentTime),s.attack.setValueAtTime(.004,n.currentTime),s.release.setValueAtTime(.18,n.currentTime);const a=n.createGain();return a.gain.setValueAtTime(this.muted?0:.72,n.currentTime),s.connect(a),a.connect(n.destination),n.addEventListener("statechange",()=>{n.state==="running"&&(this.detachUnlockListeners(),this.startAmbience()),this.notifyState()}),this.ctx=n,this.compressor=s,this.masterGain=a,this.noiseBuffer=this.createNoiseBuffer(n,2),n}catch{return null}}createNoiseBuffer(e,t){const n=Math.max(1,Math.floor(e.sampleRate*t)),s=e.createBuffer(1,n,e.sampleRate),a=s.getChannelData(0);for(let r=0;r<n;r++)a[r]=Math.random()*2-1;return s}updateListener(e,t,n){var l,o;this.listenerPos.x=e.x,this.listenerPos.y=e.y,this.listenerPos.z=e.z;const s=this.ctx;if(!s)return;const a=s.listener,r=s.currentTime;try{if(a.positionX&&a.forwardX&&a.upX)a.positionX.setValueAtTime(e.x,r),a.positionY.setValueAtTime(e.y,r),a.positionZ.setValueAtTime(e.z,r),a.forwardX.setValueAtTime(t.x,r),a.forwardY.setValueAtTime(t.y,r),a.forwardZ.setValueAtTime(t.z,r),a.upX.setValueAtTime(n.x,r),a.upY.setValueAtTime(n.y,r),a.upZ.setValueAtTime(n.z,r);else{const h=a;(l=h.setPosition)==null||l.call(h,e.x,e.y,e.z),(o=h.setOrientation)==null||o.call(h,t.x,t.y,t.z,n.x,n.y,n.z)}}catch{}}connectSpatial(e,t,n){var p;const s=this.ctx,a=this.compressor;if(!s||!a)return 0;if(!n||typeof s.createPanner!="function")return this.connectWithPan(e,t),0;const r=n.x-this.listenerPos.x,l=n.y-this.listenerPos.y,o=n.z-this.listenerPos.z,h=Math.hypot(r,l,o),c=J((h-22)/98,0,1),u=j(14e3,2400,c),d=s.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(u,s.currentTime);const f=s.createPanner();f.panningModel="HRTF",f.distanceModel="inverse",f.refDistance=24,f.maxDistance=180,f.rolloffFactor=.8;try{if(f.positionX)f.positionX.setValueAtTime(n.x,s.currentTime),f.positionY.setValueAtTime(n.y,s.currentTime),f.positionZ.setValueAtTime(n.z,s.currentTime);else{const M=f;(p=M.setPosition)==null||p.call(M,n.x,n.y,n.z)}}catch{return this.connectWithPan(e,t),0}return e.connect(d),d.connect(f),f.connect(a),J(h/343,.04,.42)}connectWithPan(e,t){const n=this.ctx,s=this.compressor;if(!n||!s)return;const a=J((t-.5)*1.35,-.75,.75);if(typeof n.createStereoPanner=="function"){const r=n.createStereoPanner();r.pan.setValueAtTime(a,n.currentTime),e.connect(r),r.connect(s)}else e.connect(s)}tryAutoStart(){const e=this.ensureContext();return e?(this.unlocked=!0,this.applyMasterGain(),e.state==="running"?(this.notifyState(),this.isActive()):(e.resume().then(()=>{e.state==="running"&&this.detachUnlockListeners(),this.notifyState()}).catch(()=>{this.notifyState()}),this.attachUnlockListeners(),this.notifyState(),this.isActive())):!1}unlockFromGesture(){if(this.unlocked)return this.ctx&&this.ctx.state==="suspended"&&!this.muted&&this.ctx.resume().then(()=>this.notifyState()),this.isActive();const e=this.ensureContext();return e?(this.unlocked=!0,e.state==="suspended"&&e.resume().then(()=>this.notifyState()),this.userExplicitlyMuted||(this.muted=!1,this.applyMasterGain()),this.notifyState(),this.isActive()):!1}toggleMute(){const e=this.ensureContext();return e?(this.unlocked=!0,!this.muted&&e.state==="suspended"?(e.resume().then(()=>this.notifyState()),this.applyMasterGain(),this.notifyState(),this.isActive()):(e.state==="suspended"&&e.resume().then(()=>this.notifyState()),this.muted=!this.muted,this.userExplicitlyMuted=this.muted,this.applyMasterGain(),this.notifyState(),this.isActive())):!1}isActive(){return!this.muted&&this.ctx!==null&&this.ctx.state==="running"}applyMasterGain(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(e),this.masterGain.gain.setTargetAtTime(this.muted?0:.72,e,.035)}playLaunch(e,t,n){if(!this.isActive()||!this.ctx||!this.noiseBuffer)return;const s=performance.now();if(s-this.lastLaunchMs<90)return;this.lastLaunchMs=s;const a=this.ctx,r=a.currentTime,l=e==="mega"?.8:e==="large"?.62:e==="medium"?.48:.36,o=a.createBufferSource();o.buffer=this.noiseBuffer;const h=a.createBiquadFilter();h.type="bandpass",h.Q.setValueAtTime(e==="mega"?1.5:1.8,r),h.frequency.setValueAtTime(e==="mega"?260:340,r),h.frequency.exponentialRampToValueAtTime(e==="mega"?960:e==="large"?1150:1420,r+l);const c=a.createGain(),u=e==="mega"?.19:e==="large"?.14:e==="medium"?.1:.065;c.gain.setValueAtTime(1e-4,r),c.gain.exponentialRampToValueAtTime(u,r+.08),c.gain.exponentialRampToValueAtTime(1e-4,r+l),o.connect(h),h.connect(c),this.connectSpatial(c,t,n);const d=w(0,Math.max(.1,this.noiseBuffer.duration-l-.05));o.start(r,d,l+.02)}playBurst(e,t,n,s){if(!this.isActive()||!this.ctx||!this.noiseBuffer)return;const a=performance.now();if(a-this.lastBurstMs<65)return;this.lastBurstMs=a;const r=this.ctx,l=e==="mega"?.21:e==="large"?.18:e==="medium"?.125:.085,o=s?Math.hypot(s.x-this.listenerPos.x,s.y-this.listenerPos.y,s.z-this.listenerPos.z):0,h=s?J(o/343,.04,.42):l,c=r.currentTime+h,u=r.createOscillator();u.type="sine";const d=e==="mega"?94:e==="large"?116:e==="medium"?142:178,f=e==="mega"?24:e==="large"?30:e==="medium"?40:54,p=e==="mega"?.95:e==="large"?.62:e==="medium"?.44:.28;u.frequency.setValueAtTime(d,c),u.frequency.exponentialRampToValueAtTime(f,c+p);const M=r.createGain(),_=e==="mega"?.56:e==="large"?.42:e==="medium"?.28:.16;M.gain.setValueAtTime(1e-4,c),M.gain.exponentialRampToValueAtTime(_,c+.014),M.gain.exponentialRampToValueAtTime(1e-4,c+p),u.connect(M),this.connectSpatial(M,n,s),u.start(c),u.stop(c+p+.03);const v=e==="mega"?1.25:e==="large"?.85:e==="medium"?.56:.34,m=r.createBufferSource();m.buffer=this.noiseBuffer;const y=r.createBiquadFilter();y.type="lowpass",y.frequency.setValueAtTime(e==="mega"?840:e==="large"?920:1080,c),y.frequency.exponentialRampToValueAtTime(e==="mega"?140:175,c+v);const S=r.createGain(),T=e==="mega"?.38:e==="large"?.3:e==="medium"?.22:.14;S.gain.setValueAtTime(1e-4,c),S.gain.exponentialRampToValueAtTime(T,c+.012),S.gain.exponentialRampToValueAtTime(1e-4,c+v),m.connect(y),y.connect(S),this.connectSpatial(S,n,s);const b=w(0,Math.max(.1,this.noiseBuffer.duration-v-.05));m.start(c,b,v+.03),e==="mega"?this.scheduleCrackleCluster(c+.24,e,n,.85,s):(t==="willow"||t==="waterfall"||t==="text2027"||t==="customText"||t==="palm")&&this.scheduleCrackleCluster(c+.22,e,n,.55,s)}startAmbience(){if(!(this.ambienceStarted||!this.ctx||!this.noiseBuffer||!this.compressor)){this.ambienceStarted=!0;try{const e=this.ctx,t=e.createBufferSource();t.buffer=this.noiseBuffer,t.loop=!0;const n=e.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(280,e.currentTime),n.Q.setValueAtTime(.9,e.currentTime);const s=e.createGain();s.gain.setValueAtTime(.011,e.currentTime);const a=e.createOscillator();a.type="sine",a.frequency.setValueAtTime(.09,e.currentTime);const r=e.createGain();r.gain.setValueAtTime(.007,e.currentTime),a.connect(r),r.connect(s.gain),t.connect(n),n.connect(s),s.connect(this.compressor),t.start(),a.start()}catch{this.ambienceStarted=!1}}}updateAmbience(e){!this.isActive()||!this.ctx||(this.ambienceStarted||this.startAmbience(),this.cricketTimer-=e,this.cricketTimer<=0&&(this.cricketTimer=w(2.4,5.8),this.playDistantCricket()))}playDistantCricket(){const e=this.ctx;if(!e||!this.isActive())return;const t=e.currentTime+.02,n=bt(3,5),s=w(3950,4450),a=Math.random()>.5?w(.05,.25):w(.75,.95);for(let r=0;r<n;r++){const l=t+r*.058,o=e.createOscillator();o.type="sine",o.frequency.setValueAtTime(s,l);const h=e.createGain();h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(.007,l+.008),h.gain.exponentialRampToValueAtTime(1e-4,l+.044),o.connect(h),this.connectWithPan(h,a),o.start(l),o.stop(l+.05)}}playShimmerChime(){const e=this.ctx;if(!e||!this.isActive())return;const t=e.currentTime,n=[587.33,880,1174.66];for(let s=0;s<n.length;s++){const a=t+s*.06,r=e.createOscillator();r.type="sine",r.frequency.setValueAtTime(n[s],a);const l=e.createGain();l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(.045,a+.02),l.gain.exponentialRampToValueAtTime(1e-4,a+.65),r.connect(l),this.connectWithPan(l,.35+s*.15),r.start(a),r.stop(a+.7)}}playCrackle(e,t,n){if(!this.isActive()||!this.ctx||!this.noiseBuffer)return;const s=performance.now();s-this.lastCrackleMs<110||(this.lastCrackleMs=s,this.scheduleCrackleCluster(this.ctx.currentTime+.04,e,t,1,n))}scheduleCrackleCluster(e,t,n,s,a){if(!this.ctx||!this.noiseBuffer)return;const r=this.ctx,l=t==="mega"?bt(14,20):t==="large"?bt(10,14):bt(6,9);for(let o=0;o<l;o++){const h=e+w(0,.42),c=w(.018,.048),u=r.createBufferSource();u.buffer=this.noiseBuffer;const d=r.createBiquadFilter();d.type="highpass",d.frequency.setValueAtTime(w(2400,4400),h);const f=r.createGain(),p=w(.045,.095)*s;f.gain.setValueAtTime(1e-4,h),f.gain.exponentialRampToValueAtTime(p,h+.003),f.gain.exponentialRampToValueAtTime(1e-4,h+c),u.connect(d),d.connect(f),a?this.connectSpatial(f,n,{x:a.x+w(-3.5,3.5),y:a.y+w(-2.2,2.2),z:a.z+w(-2.5,2.5)}):this.connectWithPan(f,J(n+w(-.12,.12),0,1));const M=w(0,Math.max(.1,this.noiseBuffer.duration-c-.05));u.start(h,M,c+.01)}}}const Za=Ee("#fffdf5"),fi=[Ee("#ff4f6d"),Ee("#ff9b42"),Ee("#ffe55c"),Ee("#59f08a"),Ee("#3ce5ff"),Ee("#5f9cff"),Ee("#b66eff"),Ee("#ff62d6"),Ee("#ff7b6b"),Ee("#7dffcf")],an=[{id:"champagne-gold",name:"Champagne Gold & Ivory",primary:Ee("#ffd882"),secondary:Ee("#fff4d4"),accent:Ee("#ff9c38"),ember:Ee("#b85c1b")},{id:"imperial-crimson",name:"Imperial Crimson & Warm Amber",primary:Ee("#ff4257"),secondary:Ee("#ffba52"),accent:Ee("#ffe6a6"),ember:Ee("#991e2e")},{id:"electric-cyan",name:"Electric Cyan & Ice White",primary:Ee("#3be4ff"),secondary:Ee("#e0fbff"),accent:Ee("#5c8dff"),ember:Ee("#245f9c")},{id:"royal-violet",name:"Royal Violet & Neon Magenta",primary:Ee("#b56eff"),secondary:Ee("#ff5cd4"),accent:Ee("#f6dcff"),ember:Ee("#672d9c")},{id:"emerald-lime",name:"Emerald & Electric Lime",primary:Ee("#31e88d"),secondary:Ee("#caff6b"),accent:Ee("#ecffe0"),ember:Ee("#1a784c")},{id:"sunset-coral",name:"Sunset Coral & Rose Gold",primary:Ee("#ff755c"),secondary:Ee("#ffd1d9"),accent:Ee("#ffde8f"),ember:Ee("#9e3830")},{id:"sapphire-silver",name:"Sapphire Blue & Silver Spark",primary:Ee("#4f8cff"),secondary:Ee("#e6f1ff"),accent:Ee("#7ee8ff"),ember:Ee("#23418a")},{id:"solar-orange",name:"Solar Orange & Ruby Flame",primary:Ee("#ff8e30"),secondary:Ee("#ff4769"),accent:Ee("#fff09e"),ember:Ee("#9c3b14")},{id:"turquoise-aqua",name:"Turquoise & Aquamarine",primary:Ee("#24f0c4"),secondary:Ee("#8cffef"),accent:Ee("#45a8ff"),ember:Ee("#146e68")},{id:"hot-pink",name:"Hot Pink & Electric Orchid",primary:Ee("#ff4da6"),secondary:Ee("#d47dff"),accent:Ee("#ffe6f5"),ember:Ee("#8f1f5e")},{id:"lemon-chartreuse",name:"Lemon Gold & Chartreuse",primary:Ee("#ffe954"),secondary:Ee("#a6ff4d"),accent:Ee("#fffbe0"),ember:Ee("#8a7612")},{id:"rainbow-carnival",name:"Prism Rainbow Carnival",primary:Ee("#ff57a8"),secondary:Ee("#3ee6ff"),accent:Ee("#ffe55c"),ember:Ee("#8c3870")}],ui=an[0];let Ot=[],fh=-1;function Vu(){Ot=an.map((i,e)=>e);for(let i=Ot.length-1;i>0;i--){const e=Math.floor(Math.random()*(i+1)),t=Ot[i];Ot[i]=Ot[e],Ot[e]=t}if(Ot.length>1&&Ot[Ot.length-1]===fh){const i=Ot[0];Ot[0]=Ot[Ot.length-1],Ot[Ot.length-1]=i}}function wt(){Ot.length===0&&Vu();const i=Ot.pop()??0;return fh=i,an[i]}function Ss(i){const e=an.indexOf(i);if(e===-1)return wt();const t=3+Math.floor(Math.random()*(an.length-5));return an[(e+t)%an.length]}function Dl(i){if(i)return an.find(e=>e.id===i)}function Wu(i,e,t){if(e<.14){const c=e/.14,u=i.isCoreSpark?c*.65:c;t.r=j(Za.r,i.color.r,u),t.g=j(Za.g,i.color.g,u),t.b=j(Za.b,i.color.b,u);return}if(e<.72){if(i.hasColorShift&&e>.28){const c=Math.min(1,(e-.28)/.4);t.r=j(i.color.r,i.shiftColor.r,c),t.g=j(i.color.g,i.shiftColor.g,c),t.b=j(i.color.b,i.shiftColor.b,c)}else t.r=i.color.r,t.g=i.color.g,t.b=i.color.b;return}const l=i.hasColorShift?i.shiftColor:i.color,o=(e-.72)/(1-.72),h=o*o*i.holdColorFactor;t.r=j(l.r,i.ember.r,h),t.g=j(l.g,i.ember.g,h),t.b=j(l.b,i.ember.b,h)}const Aa={small:{minParticles:35,maxParticles:55,radiusScale:.55,peakAlpha:.8,minAltitude:.34,maxAltitude:.54,sizeScale:.86,lightRadiusScale:.72,lightIntensity:.54},medium:{minParticles:75,maxParticles:115,radiusScale:1,peakAlpha:.94,minAltitude:.2,maxAltitude:.44,sizeScale:1.02,lightRadiusScale:1.04,lightIntensity:.8},large:{minParticles:145,maxParticles:220,radiusScale:1.66,peakAlpha:1,minAltitude:.13,maxAltitude:.32,sizeScale:1.28,lightRadiusScale:1.54,lightIntensity:1},mega:{minParticles:250,maxParticles:340,radiusScale:2.32,peakAlpha:1,minAltitude:.15,maxAltitude:.3,sizeScale:1.48,lightRadiusScale:2.05,lightIntensity:1}};let An=null;function vs(i,e,t,n,s){const a=Array.from(e),r=a.map(h=>i.measureText(h).width),l=r.reduce((h,c)=>h+c,0)+Math.max(0,a.length-1)*s;let o=t-l*.5;i.textAlign="left";for(let h=0;h<a.length;h++)i.fillText(a[h],o,n),o+=r[h]+s}function Xu(){if(An)return An;const i=640,e=210,t=document.createElement("canvas");t.width=i,t.height=e;const n=t.getContext("2d");if(!n)return An=[],An;n.clearRect(0,0,i,e),n.fillStyle="#ffffff",n.textBaseline="middle",n.font='700 42px "Segoe UI", system-ui, -apple-system, Arial, sans-serif',vs(n,"HAPPY NEW YEAR",i/2,56,7),n.font='700 104px Georgia, "Times New Roman", serif',vs(n,"2027",i/2,148,8);const s=n.getImageData(0,0,i,e).data,a=[];let r=i,l=0,o=e,h=0;const c=4;for(let p=0;p<e;p+=c)for(let M=0;M<i;M+=c)s[(p*i+M)*4+3]>130&&(M<r&&(r=M),M>l&&(l=M),p<o&&(o=p),p>h&&(h=p),a.push({x:M,y:p,line:p<96?0:1}));const u=Math.max(1,l-r),d=(r+l)*.5,f=(o+h)*.5;return An=a.map(p=>({x:(p.x-d)/u,y:(p.y-f)/u,line:p.line})),An}const ss=new Map;function qu(i){const e=i.trim().toUpperCase().slice(0,18);if(!e)return[];const t=ss.get(e);if(t)return t;const n=640,s=180,a=document.createElement("canvas");a.width=n,a.height=s;const r=a.getContext("2d");if(!r)return[];r.clearRect(0,0,n,s),r.fillStyle="#ffffff",r.textBaseline="middle";let l=e,o="";if(e.length>10&&e.includes(" ")){const S=Math.floor(e.length/2),T=e.indexOf(" ",S-3),b=T!==-1?T:e.lastIndexOf(" ");b>0&&(l=e.slice(0,b).trim(),o=e.slice(b+1).trim())}if(o)r.font='700 56px Georgia, "Times New Roman", serif',vs(r,l,n/2,54,4),vs(r,o,n/2,126,4);else{const S=e.length<=6?98:e.length<=10?74:54;r.font=`700 ${S}px Georgia, "Times New Roman", serif`,vs(r,l,n/2,s/2,e.length<=8?6:3)}const h=r.getImageData(0,0,n,s).data,c=[];let u=n,d=0,f=s,p=0;const M=4;for(let S=0;S<s;S+=M)for(let T=0;T<n;T+=M)h[(S*n+T)*4+3]>130&&(T<u&&(u=T),T>d&&(d=T),S<f&&(f=S),S>p&&(p=S),c.push({x:T,y:S,line:o&&S>=90?1:0}));const _=Math.max(1,d-u),v=(u+d)*.5,m=(f+p)*.5,y=c.map(S=>({x:(S.x-v)/_,y:(S.y-m)/_,line:S.line}));if(ss.size>=12){const S=ss.keys().next().value;S!==void 0&&ss.delete(S)}return ss.set(e,y),y}function Is(i,e){i.r=e.r,i.g=e.g,i.b=e.b}function Bt(i,e,t,n,s,a,r,l,o){i.x=e,i.y=t,i.prevX=e,i.prevY=t,i.vx=n,i.vy=s,i.age=0,i.tier=a,Is(i.color,r),Is(i.ember,l),o?(Is(i.shiftColor,o),i.hasColorShift=!0):(Is(i.shiftColor,r),i.hasColorShift=!1),i.twinklePhase=Math.random()*Math.PI*2,i.twinkleSpeed=w(8,19),i.twinkleAmount=w(.14,.34),i.secondaryBurst=!1,i.splitTime=0,i.hasSplit=!1,i.palmTrail=!1,i.isCoreSpark=!1,i.emitTimer=0,i.holdColorFactor=1}function ci(i,e,t){const n=Math.floor((i/Math.max(1,e)*fi.length+t)%fi.length);return fi[n]}function Fs(i,e,t,n,s,a){const r=n==="mega"?38:n==="large"?22:n==="medium"?14:8,l=Aa[n];for(let o=0;o<r;o++){const h=i.spawn();if(!h)break;const c=w(0,Math.PI*2),u=a*w(.12,.42),d=o%2===0?s.secondary:s.accent;Bt(h,e,t,Math.cos(c)*u,Math.sin(c)*u,n,d,s.ember),h.drag=.912,h.gravity=38,h.life=n==="mega"?w(.45,.85):w(.32,.62),h.size=w(1.3,2.3)*l.sizeScale,h.alpha=l.peakAlpha*.95,h.trailLength=1.35,h.isCoreSpark=!0,h.twinkleAmount=.34}}function as(i,e,t,n,s){const a=bt(56,76),r=Math.random()>.42,l=n*.42,o=w(.46,.92),h=w(0,Math.PI),c=Math.cos(h),u=Math.sin(h);for(let d=0;d<a;d++){const f=i.spawn();if(!f)break;const p=d/a*Math.PI*2+w(-.04,.04);let M,_;if(r){const m=Math.cos(p)*l,y=Math.sin(p)*l*o;M=m*c-y*u,_=m*u+y*c}else{const m=Math.cbrt(w(.32,1));M=Math.cos(p)*l*m,_=Math.sin(p)*l*m}const v=d%3===0?s.secondary:s.primary;Bt(f,e,t,M,_,"mega",v,s.ember,s.accent),f.drag=.946,f.gravity=56,f.life=w(1.5,2.25),f.size=w(2.4,3.6),f.alpha=1,f.trailLength=2.2,f.isCoreSpark=!0,f.twinkleSpeed=w(18,28),f.twinkleAmount=.42,f.spin=(Math.random()>.5?1:-1)*w(.7,1.45)}}function Yu(i,e){const t=bt(4,6),n=w(0,Math.PI*2),s=w(75,128)*(e.tier==="mega"?1.2:1),a=Math.random()<.55,r=e.hasColorShift?e.shiftColor:zt(fi);for(let l=0;l<t;l++){const o=i.spawn();if(!o)break;const h=n+l/t*Math.PI*2+w(-.22,.22),c=s*w(.76,1.18),u=a&&l%2===0?r:e.color;Bt(o,e.x,e.y,e.vx*.28+Math.cos(h)*c,e.vy*.28+Math.sin(h)*c,e.tier,u,e.ember),o.drag=.942,o.gravity=88,o.life=w(.62,1.06),o.size=Math.max(1.25,e.size*.72),o.alpha=e.alpha*.95,o.trailLength=2.15,o.twinkleSpeed=w(18,28),o.twinkleAmount=.4}}function kr(i,e,t,n,s,a,r,l,o=!1,h){const c=Aa[n],u=bt(c.minParticles,c.maxParticles),d=w(175,224)*c.radiusScale*J(r/1280,.54,1.15),f=o||a.id==="rainbow-carnival",p=Ss(a),M=!f&&Math.random()<.42,_=Math.floor(Math.random()*fi.length),v=Math.random()<.35?(Math.random()>.5?1:-1)*w(.65,1.35):0;switch(s){case"peony":{Fs(i,e,t,n,a,d*.8);for(let m=0;m<u;m++){const y=i.spawn();if(!y)break;const S=m/u*Math.PI*2+w(-.08,.08),T=Math.cbrt(w(.2,1)),b=d*T*w(.92,1.08),g=f?ci(m,u,_):m%5===0?a.secondary:a.primary,x=M?m%2===0?p.primary:a.accent:void 0;Bt(y,e,t,Math.cos(S)*b,Math.sin(S)*b,n,g,a.ember,x),y.drag=w(.948,.962),y.gravity=w(50,74),y.life=(n==="mega"?1.38:1)*w(1.15,1.75),y.size=w(1.8,2.9)*c.sizeScale,y.alpha=c.peakAlpha,y.trailLength=n==="mega"?2:1.48,y.spin=v}n==="mega"&&as(i,e,t,d,p);break}case"chrysanthemum":{Fs(i,e,t,n,a,d*.72);for(let m=0;m<u;m++){const y=i.spawn();if(!y)break;const S=m/u*Math.PI*2+w(-.045,.045),T=m%3===0?w(.55,.78):w(.88,1.06),b=d*1.12*T,g=f?ci(m,u,_):m%4===0?a.accent:m%2===0?a.primary:a.secondary,x=M?p.primary:void 0;Bt(y,e,t,Math.cos(S)*b,Math.sin(S)*b,n,g,a.ember,x),y.drag=w(.94,.952),y.gravity=w(54,78),y.life=(n==="mega"?1.32:1)*w(1.45,2.15),y.size=w(1.7,2.8)*c.sizeScale,y.alpha=c.peakAlpha,y.trailLength=n==="mega"?w(3.1,3.8):w(2.7,3.25),y.twinkleSpeed=n==="mega"?w(20,32):w(10,20),y.twinkleAmount=n==="mega"?.46:.28,y.spin=v}n==="mega"&&as(i,e,t,d,p);break}case"willow":{const m=Math.round(u*.95);for(let y=0;y<m;y++){const S=i.spawn();if(!S)break;const T=y/m*Math.PI*2+w(-.07,.07),b=d*.76*Math.sqrt(w(.32,1.04)),g=f?ci(y,m,_):y%4===0?a.secondary:y%3===0?a.accent:a.primary,x=M?p.secondary:void 0;Bt(S,e,t,Math.cos(T)*b*.94,Math.sin(T)*b*.84-18,n,g,a.ember,x),S.drag=w(.956,.968),S.gravity=w(96,118),S.life=(n==="mega"?1.18:1)*w(2.4,3.4),S.size=w(1.6,2.55)*c.sizeScale,S.alpha=c.peakAlpha*.97,S.trailLength=w(3.5,4.4),S.twinkleSpeed=w(20,32),S.twinkleAmount=.45,S.holdColorFactor=.78}n==="mega"&&as(i,e,t,d*.85,p);break}case"ring":{const m=w(.38,.82),y=w(0,Math.PI),S=Math.cos(y),T=Math.sin(y),b=n!=="small"&&Math.random()>.25,g=n==="mega",x=g?Math.round(u*.48):b?Math.round(u*.6):u,L=g?Math.round(u*.3):b?u-x:0,C=g?u-x-L:0,D=(I,R,U,N,H,B)=>{for(let $=0;$<I;$++){const W=i.spawn();if(!W)break;const K=$/I*Math.PI*2+w(-.015,.015),le=Math.cos(K)*d*R,he=Math.sin(K)*d*R*m,Ue=le*S-he*T,Q=le*T+he*S,ue=H?ci($,I,B):U;Bt(W,e,t,Ue,Q,n,ue,N,M?p.primary:void 0),W.drag=.952,W.gravity=50,W.life=(n==="mega"?1.3:1)*w(1.28,1.9),W.size=w(1.9,2.8)*c.sizeScale,W.alpha=c.peakAlpha,W.trailLength=n==="mega"?2.4:1.95,W.spin=v}};D(x,1,a.primary,a.ember,f,_),L>0&&D(L,g?.64:.56,p.primary,p.ember,f,_+3),C>0&&D(C,.34,a.secondary,a.ember,!1,0);break}case"palm":{const m=n==="mega"?bt(9,12):n==="large"?bt(7,9):bt(6,8),y=-Math.PI*.5+w(-.22,.22);for(let T=0;T<m;T++){const b=i.spawn();if(!b)break;const g=T/m*Math.PI*2+w(-.1,.1),x=y+g,L=d*w(.95,1.24),C=f?ci(T,m,_):T%2===0?a.primary:a.secondary;Bt(b,e,t,Math.cos(x)*L,Math.sin(x)*L*.92-22,n,C,a.ember,M?p.primary:void 0),b.drag=.956,b.gravity=102,b.life=(n==="mega"?1.25:1)*w(1.55,2.2),b.size=w(3.1,4.4)*c.sizeScale,b.alpha=c.peakAlpha,b.trailLength=3.3,b.palmTrail=!0,b.isCoreSpark=!0,b.emitTimer=0}const S=Math.round(u*.3);for(let T=0;T<S;T++){const b=i.spawn();if(!b)break;const g=w(0,Math.PI*2),x=d*w(.24,.58),L=f?ci(T,S,_+4):T%2===0?p.primary:a.accent;Bt(b,e,t,Math.cos(g)*x,Math.sin(g)*x-10,n,L,a.ember),b.drag=.94,b.gravity=76,b.life=w(.95,1.5),b.size=w(1.4,2.2)*c.sizeScale,b.alpha=c.peakAlpha*.88,b.trailLength=2.05}n==="mega"&&Fs(i,e,t,n,p,d*.65);break}case"crossette":{const m=n==="mega"?bt(30,38):n==="large"?bt(22,28):n==="medium"?bt(16,22):bt(12,16),y=[a.primary,a.secondary,a.accent,p.primary];for(let S=0;S<m;S++){const T=i.spawn();if(!T)break;const b=S/m*Math.PI*2+w(-.14,.14),g=d*w(.82,1.12),x=f?ci(S,m,_):zt(y),L=M||Math.random()<.45?zt(fi):void 0;Bt(T,e,t,Math.cos(b)*g,Math.sin(b)*g,n,x,a.ember,L),T.drag=.955,T.gravity=72,T.life=w(1.25,1.72),T.size=w(2.8,3.8)*c.sizeScale,T.alpha=c.peakAlpha,T.trailLength=2.85,T.secondaryBurst=!0,T.splitTime=w(.42,.56),T.isCoreSpark=!0}n==="mega"&&as(i,e,t,d*.92,p);break}case"text2027":{const m=Xu();if(m.length===0){kr(i,e,t,n,"chrysanthemum",ui,r,l,!0);return}const y=r<640?J(r*.82,240,460):J(r*.62,300,740),S=.928,T=-60*Math.log(S),b=Math.min(m.length,r>=768?760:480),g=Math.max(1,Math.floor(m.length/b)),x={r:255,g:246,b:220},L={r:255,g:217,b:130};for(let C=0;C<m.length;C+=g){const D=m[C],I=i.spawn();if(!I)break;const R=D.x*y,U=D.y*y,N=D.line===1,H=N?C%5===0?ui.secondary:C%3===0?ui.accent:ui.primary:C%3===0?L:x;Bt(I,e,t,R*T+w(-1.4,1.4),U*T+w(-1.4,1.4),"large",H,ui.ember),I.drag=S,I.gravity=7.5,I.life=w(3.4,4.3),I.size=N?J(y/250,1.75,2.85):J(y/300,1.35,2.25),I.alpha=1,I.trailLength=.95,I.isCoreSpark=!0,I.twinkleSpeed=w(10,18),I.twinkleAmount=N?.34:.24,I.holdColorFactor=.55}break}case"heart":{const m=w(-.18,.18),y=Math.cos(m),S=Math.sin(m),T=.935,b=-60*Math.log(T),g=J(d*.62,62,225),x=n==="mega"?130:n==="large"?96:64,L=n==="mega"||n==="large"?2:1;for(let C=0;C<L;C++){const D=C===0?1:.62,I=C===0?x:Math.round(x*.58);for(let R=0;R<I;R++){const U=i.spawn();if(!U)break;const N=R/I*Math.PI*2,H=16*Math.pow(Math.sin(N),3),B=-(13*Math.cos(N)-5*Math.cos(2*N)-2*Math.cos(3*N)-Math.cos(4*N)),$=H/16*g*D,W=B/16*g*D,K=$*y-W*S,le=$*S+W*y,he=f?ci(R,I,_):C===0?a.primary:a.secondary;Bt(U,e,t,K*b+w(-5,5),le*b+w(-5,5),n,he,a.ember,M?p.primary:void 0),U.drag=T,U.gravity=28,U.life=w(1.85,2.55),U.size=w(1.9,2.8)*c.sizeScale,U.alpha=c.peakAlpha,U.trailLength=1.45,U.twinkleSpeed=w(14,24),U.twinkleAmount=.36,U.isCoreSpark=C===1}}n==="mega"&&Fs(i,e,t,n,p,d*.48);break}case"star":{const m=w(-.26,.26),y=J(d*.72,68,240),S=.936,T=-60*Math.log(S),b=5,g=[];for(let L=0;L<b*2;L++){const C=L%2===0?y:y*.42,D=-Math.PI*.5+m+L/(b*2)*Math.PI*2;g.push({x:Math.cos(D)*C,y:Math.sin(D)*C})}const x=n==="mega"?14:n==="large"?10:7;for(let L=0;L<g.length;L++){const C=g[L],D=g[(L+1)%g.length];for(let I=0;I<x;I++){const R=i.spawn();if(!R)break;const U=I/x,N=C.x+(D.x-C.x)*U,H=C.y+(D.y-C.y)*U,B=f?ci(L*x+I,g.length*x,_):I===0?a.secondary:a.primary;Bt(R,e,t,N*T+w(-4,4),H*T+w(-4,4),n,B,a.ember,M?p.primary:void 0),R.drag=S,R.gravity=32,R.life=w(1.75,2.45),R.size=w(1.9,2.8)*c.sizeScale,R.alpha=c.peakAlpha,R.trailLength=1.6,R.isCoreSpark=I===0,R.twinkleSpeed=w(16,26),R.twinkleAmount=.36}}n==="mega"&&as(i,e,t,d*.72,p);break}case"flower":{const m=bt(6,8),y=w(0,Math.PI*2),S=n==="mega"?210:n==="large"?150:96;for(let b=0;b<S;b++){const g=i.spawn();if(!g)break;const x=b/S*Math.PI*2,L=.44+.56*Math.abs(Math.cos(m/2*x)),C=d*1.04*L*w(.94,1.06),D=x+y,I=f?ci(b,S,_):L>.78?a.primary:a.secondary;Bt(g,e,t,Math.cos(D)*C,Math.sin(D)*C,n,I,a.ember,M?p.primary:void 0),g.drag=.946,g.gravity=52,g.life=w(1.55,2.25),g.size=w(1.85,2.75)*c.sizeScale,g.alpha=c.peakAlpha,g.trailLength=2.05,g.spin=v*.55,g.twinkleAmount=.32}const T=n==="mega"?42:24;for(let b=0;b<T;b++){const g=i.spawn();if(!g)break;const x=b/T*Math.PI*2+w(-.1,.1),L=d*w(.14,.32);Bt(g,e,t,Math.cos(x)*L,Math.sin(x)*L,n,b%2===0?ui.secondary:ui.primary,ui.ember),g.drag=.935,g.gravity=42,g.life=w(1.4,2),g.size=w(1.8,2.6)*c.sizeScale,g.alpha=1,g.trailLength=1.3,g.isCoreSpark=!0}break}case"waterfall":{const m=n==="mega"?190:n==="large"?140:88,y=d*(n==="mega"?1.08:1);for(let S=0;S<m;S++){const T=i.spawn();if(!T)break;const b=S/Math.max(1,m-1)-.5,g=b*2*y+w(-18,18),x=-Math.abs(Math.cos(b*Math.PI))*w(28,72)+w(-12,18),L=f?ci(S,m,_):S%3===0?ui.secondary:a.primary;Bt(T,e+b*24,t,g,x,n,L,a.ember,M?p.primary:void 0),T.drag=w(.958,.972),T.gravity=w(118,142),T.life=w(2.6,3.6),T.size=w(1.65,2.5)*c.sizeScale,T.alpha=c.peakAlpha,T.trailLength=w(3.6,4.6),T.twinkleSpeed=w(22,34),T.twinkleAmount=.48,T.holdColorFactor=.72}break}case"customText":{const m=qu(h??"2027");if(m.length===0){kr(i,e,t,"large","heart",a,r,l,!0);return}const y=r<640?J(r*.84,240,460):J(r*.62,300,740),S=.928,T=-60*Math.log(S),b=Math.min(m.length,r>=768?780:480),g=Math.max(1,Math.floor(m.length/b));for(let x=0;x<m.length;x+=g){const L=m[x],C=i.spawn();if(!C)break;const D=L.x*y,I=L.y*y,R=f?ci(x,m.length,_):x%3===0?ui.secondary:a.primary;Bt(C,e,t,D*T+w(-1.4,1.4),I*T+w(-1.4,1.4),"large",R,a.ember),C.drag=S,C.gravity=7.5,C.life=w(3.4,4.2),C.size=J(y/270,1.6,2.75),C.alpha=1,C.trailLength=.95,C.isCoreSpark=!0,C.twinkleSpeed=w(12,22),C.twinkleAmount=.34,C.holdColorFactor=.55}break}}}const Ja=3800,Il=3400,$u=1600;function Ku(){return{x:0,y:0,prevX:0,prevY:0,vx:0,vy:0,drag:.96,gravity:60,age:0,life:1,size:2,alpha:1,trailLength:1.5,color:{r:255,g:240,b:200},shiftColor:{r:255,g:240,b:200},hasColorShift:!1,ember:{r:160,g:80,b:30},twinklePhase:0,twinkleSpeed:10,twinkleAmount:.2,spin:0,secondaryBurst:!1,splitTime:0,hasSplit:!1,palmTrail:!1,isCoreSpark:!1,emitTimer:0,tier:"medium",holdColorFactor:1}}class Zu{constructor(){E(this,"particles");E(this,"activeCount",0);E(this,"maxActive",Il);this.particles=new Array(Ja);for(let e=0;e<Ja;e++)this.particles[e]=Ku()}setViewportWidth(e){this.maxActive=e>=768?Il:$u,this.activeCount>this.maxActive&&(this.activeCount=this.maxActive)}spawn(){if(this.activeCount>=this.maxActive||this.activeCount>=Ja)return null;const e=this.particles[this.activeCount++];return e.age=0,e.hasSplit=!1,e.secondaryBurst=!1,e.splitTime=0,e.palmTrail=!1,e.isCoreSpark=!1,e.hasColorShift=!1,e.spin=0,e.emitTimer=0,e.holdColorFactor=1,e}releaseAt(e){const t=this.activeCount-1;if(!(e<0||e>t)){if(e!==t){const n=this.particles[e];this.particles[e]=this.particles[t],this.particles[t]=n}this.activeCount=t}}clear(){this.activeCount=0}}const Fl=["peony","chrysanthemum","willow","ring","palm","crossette","heart","star","flower","waterfall"];class Ju{constructor(e,t={}){E(this,"canvas");E(this,"ctx");E(this,"pool",new Zu);E(this,"callbacks");E(this,"rockets",[]);E(this,"lights",[]);E(this,"flashes",[]);E(this,"shockwaves",[]);E(this,"smokePuffs",[]);E(this,"staggeredShots",[]);E(this,"scratchRgb",{r:255,g:255,b:255});E(this,"shake",{x:0,y:0});E(this,"width",1);E(this,"height",1);E(this,"idleSec",0);E(this,"crackleCooldown",0);E(this,"shakeMag",0);this.canvas=e;const n=e.getContext("2d");if(!n)throw new Error("Could not initialize 2D context for FireworkEngine.");this.ctx=n,this.callbacks=t}resize(e,t,n){this.width=Math.max(1,e),this.height=Math.max(1,t),this.canvas.width=Math.max(1,Math.round(this.width*n)),this.canvas.height=Math.max(1,Math.round(this.height*n)),this.ctx.setTransform(n,0,0,n,0,0),this.pool.setViewportWidth(this.width)}launch(e={}){var y,S;const t=e.tier??zt(["small","medium","medium","large","large","mega"]),n=e.shape??zt(Fl),s=e.palette??wt(),a=e.multiColor??(t==="mega"?Math.random()<.65:Math.random()<.38),r=Aa[t],l=this.width*(this.width<768?.14:.17),o=e.targetX!==void 0?J(e.targetX,24,this.width-24):n==="text2027"||n==="customText"?this.width*.5:w(l,this.width-l),h=e.targetY!==void 0?J(e.targetY,this.height*.09,this.height*.66):n==="text2027"||n==="customText"?this.height*.25:this.height*w(r.minAltitude,r.maxAltitude);if(e.instant){this.detonate(o,h,t,n,s,a,e.customText);return}const c=e.startX!==void 0?J(e.startX,16,this.width-16):J(o+w(-this.width*.09,this.width*.09),this.width*.08,this.width*.92),u=this.height*.87,d=t==="mega"?370:t==="large"?420:t==="medium"?450:480,f=Math.max(80,u-h),p=Math.sqrt(2*f/d),M=-d*p,_=(o-c)/p,v=n==="text2027"||n==="customText",m=!v&&Math.random()<.3;this.rockets.push({x:c,y:u,prevX:c,prevY:u,vx:_,vy:M,targetX:o,targetY:h,gravity:d,age:0,flightTime:p,wobbleAmp:v?10:m?w(48,76):w(14,34),wobbleFreq:m?w(16,22):w(7,11),wobblePhase:w(0,Math.PI*2),corkscrew:m,tier:t,shape:n,palette:s,multiColor:a,customText:e.customText,trailTimer:0}),this.idleSec=0,(S=(y=this.callbacks).onLaunch)==null||S.call(y,t,J(c/this.width,0,1))}detonate(e,t,n,s,a,r,l){var d,f;const o=Aa[n],h=s==="text2027"||s==="customText";kr(this.pool,e,t,n,s,a,this.width,this.height,r,l);const c=Math.max(this.width,this.height)*.42,u=n==="mega"?2.55:s==="willow"||s==="waterfall"||h?2.4:n==="large"?1.85:1.35;if(this.lights.push({x:e,y:t,color:{...a.primary},intensity:h?.92:o.lightIntensity,maxIntensity:h?.92:o.lightIntensity,radius:c*o.lightRadiusScale,age:0,life:u}),this.lights.length>10&&this.lights.shift(),this.flashes.push({x:e,y:t,radius:(n==="mega"?138:n==="large"?92:n==="medium"?58:38)*(h?1.15:1),color:{...a.secondary},age:0,life:n==="mega"?.34:n==="large"?.24:.16,alpha:n==="mega"?.62:n==="large"?.46:.34}),n==="mega"||n==="large"||h){const p=n==="mega"?Math.min(this.width,this.height)*.44:Math.min(this.width,this.height)*.26;this.shockwaves.push({x:e,y:t,radius:10,maxRadius:p,lineWidth:n==="mega"?3.4:2.1,color:{...a.secondary},age:0,life:n==="mega"?.72:.48,alpha:n==="mega"?.62:.42}),n==="mega"&&this.shockwaves.push({x:e,y:t,radius:4,maxRadius:p*.66,lineWidth:2.2,color:{...a.primary},age:-.09,life:.62,alpha:.5})}if(n==="mega"||n==="large"){const p=n==="mega"?4:2;for(let M=0;M<p;M++)this.smokePuffs.length>=16&&this.smokePuffs.shift(),this.smokePuffs.push({x:e+w(-28,28),y:t+w(-20,20),vx:w(6,18),vy:w(-12,-2),radius:n==="mega"?w(42,68):w(28,46),growRate:w(16,30),color:{...a.primary},age:0,life:w(2.4,3.6),alpha:n==="mega"?.14:.09})}n==="mega"?this.shakeMag=Math.max(this.shakeMag,5.8):h?this.shakeMag=Math.max(this.shakeMag,3):n==="large"&&(this.shakeMag=Math.max(this.shakeMag,2.6)),this.idleSec=0,(f=(d=this.callbacks).onBurst)==null||f.call(d,{x:e,y:t,tier:n,shape:s,palette:a},J(e/this.width,0,1))}launchFanSalvo(e=6,t=Math.random()>.5){const n=t?this.width*.16:this.width*.84,s=t?this.width*.84:this.width*.16,a=["peony","star","chrysanthemum","ring","heart"];for(let r=0;r<e;r++){const l=r/Math.max(1,e-1),o=Math.sin(l*Math.PI),h=Math.abs(l-.5)<.18;this.staggeredShots.push({delay:r*.11,options:{startX:this.width*.5+(l-.5)*this.width*.14,targetX:n+(s-n)*l,targetY:this.height*(.44-o*.18),tier:h?"large":"medium",shape:zt(a),palette:wt(),multiColor:h||Math.random()<.5}})}}launchSwipeBarrage(e){if(e.length===0)return;const t=Math.min(6,Math.max(4,e.length));for(let n=0;n<t;n++){const s=Math.floor(n/Math.max(1,t-1)*(e.length-1)),a=e[s];this.staggeredShots.push({delay:n*.085,options:{targetX:a.x,targetY:a.y,tier:n===t-1?"large":n%2===0?"medium":"small",shape:zt(Fl),palette:wt(),multiColor:Math.random()<.65}})}}spawnTapRipple(e,t){this.shockwaves.push({x:e,y:t,radius:4,maxRadius:56,lineWidth:1.5,color:{r:255,g:234,b:178},age:0,life:.42,alpha:.65}),this.idleSec=0}spawnCursorSparkle(e,t,n,s){const a=Math.random()>.45?2:1;for(let r=0;r<a;r++){const l=this.pool.spawn();if(!l)break;const o=zt(fi);l.x=e+w(-4,4),l.y=t+w(-4,4),l.prevX=l.x,l.prevY=l.y,l.vx=n*.12+w(-28,28),l.vy=s*.12+w(-32,16),l.drag=.92,l.gravity=52,l.age=0,l.life=w(.35,.65),l.size=w(1.2,2.1),l.alpha=.78,l.trailLength=1.45,l.color.r=o.r,l.color.g=o.g,l.color.b=o.b,l.shiftColor.r=255,l.shiftColor.g=248,l.shiftColor.b=210,l.hasColorShift=!0,l.ember.r=120,l.ember.g=90,l.ember.b=140,l.twinklePhase=Math.random()*Math.PI*2,l.twinkleSpeed=24,l.twinkleAmount=.45,l.isCoreSpark=!0,l.spin=0}this.idleSec=0}getCameraShake(){return this.shake}update(e){var n,s;this.crackleCooldown>0&&(this.crackleCooldown-=e);for(let a=this.staggeredShots.length-1;a>=0;a--){const r=this.staggeredShots[a];r.delay-=e,r.delay<=0&&(this.staggeredShots.splice(a,1),this.launch(r.options))}for(let a=this.rockets.length-1;a>=0;a--){const r=this.rockets[a];r.prevX=r.x,r.prevY=r.y,r.age+=e;const l=J(r.age/r.flightTime,0,1),o=Math.sin(l*Math.PI),h=Math.sin(r.age*r.wobbleFreq+r.wobblePhase)*r.wobbleAmp*o;if(r.x=r.prevX+r.vx*e+h*e*.45,r.vy+=r.gravity*e,r.y+=r.vy*e,l>.65){const u=(l-.65)/.35;r.x+=(r.targetX-r.x)*Math.min(1,e*(6+u*10))}r.trailTimer-=e;const c=r.tier==="mega"?.008:r.tier==="large"?.011:.018;for(;r.trailTimer<=0;){r.trailTimer+=c;const u=this.pool.spawn();if(!u)break;const d=r.tier==="mega"?30:r.tier==="large"?22:14;u.x=r.x+w(-1.5,1.5),u.y=r.y+w(-1.5,1.5),u.prevX=u.x,u.prevY=u.y,u.vx=w(-d,d),u.vy=r.vy*.12+w(16,42),u.drag=.92,u.gravity=92,u.age=0,u.life=r.tier==="mega"?w(.36,.62):r.tier==="large"?w(.28,.5):w(.18,.34),u.size=r.tier==="mega"?w(1.8,2.9):r.tier==="large"?w(1.5,2.3):w(1,1.6),u.alpha=r.tier==="mega"?.94:r.tier==="large"?.85:.62,u.trailLength=r.tier==="mega"?2.2:r.tier==="large"?1.8:1.3,u.color.r=255,u.color.g=216,u.color.b=148,u.shiftColor.r=u.color.r,u.shiftColor.g=u.color.g,u.shiftColor.b=u.color.b,u.hasColorShift=!1,u.ember.r=164,u.ember.g=78,u.ember.b=26,u.twinklePhase=Math.random()*Math.PI*2,u.twinkleSpeed=20,u.twinkleAmount=.25,u.isCoreSpark=!0}(r.age>=r.flightTime||r.vy>=0)&&(this.rockets.splice(a,1),this.detonate(r.targetX,r.targetY,r.tier,r.shape,r.palette,r.multiColor,r.customText))}const t=e*60;for(let a=this.pool.activeCount-1;a>=0;a--){const r=this.pool.particles[a];if(r.age+=e,r.age>=r.life){this.pool.releaseAt(a);continue}r.prevX=r.x,r.prevY=r.y;const l=Math.pow(r.drag,t);if(r.vx*=l,r.vy*=l,r.spin!==0){const o=1-r.age/r.life,h=r.spin*o*e,c=Math.cos(h),u=Math.sin(h),d=r.vx*c-r.vy*u,f=r.vx*u+r.vy*c;r.vx=d,r.vy=f}if(r.vy+=r.gravity*e,r.x+=r.vx*e,r.y+=r.vy*e,r.palmTrail&&r.age<r.life*.82&&(r.emitTimer-=e,r.emitTimer<=0)){r.emitTimer=.026;const o=this.pool.spawn();o&&(o.x=r.x,o.y=r.y,o.prevX=r.x,o.prevY=r.y,o.vx=r.vx*.14+w(-24,24),o.vy=r.vy*.14+w(-18,22),o.drag=.91,o.gravity=88,o.age=0,o.life=w(.32,.56),o.size=Math.max(.95,r.size*.44),o.alpha=r.alpha*.68,o.trailLength=1.6,o.color.r=r.color.r,o.color.g=r.color.g,o.color.b=r.color.b,o.shiftColor.r=r.shiftColor.r,o.shiftColor.g=r.shiftColor.g,o.shiftColor.b=r.shiftColor.b,o.hasColorShift=r.hasColorShift,o.ember.r=r.ember.r,o.ember.g=r.ember.g,o.ember.b=r.ember.b,o.twinklePhase=Math.random()*Math.PI*2,o.twinkleSpeed=24,o.twinkleAmount=.35)}r.secondaryBurst&&!r.hasSplit&&r.age>=r.life*r.splitTime&&(r.hasSplit=!0,Yu(this.pool,r),this.crackleCooldown<=0&&(this.crackleCooldown=.14,(s=(n=this.callbacks).onCrackle)==null||s.call(n,r.tier,J(r.x/this.width,0,1))),this.pool.releaseAt(a))}for(let a=this.lights.length-1;a>=0;a--){const r=this.lights[a];if(r.age+=e,r.age>=r.life){this.lights.splice(a,1);continue}const l=r.age/r.life;r.intensity=r.maxIntensity*Math.pow(1-l,1.85)}for(let a=this.flashes.length-1;a>=0;a--){const r=this.flashes[a];r.age+=e,r.age>=r.life&&this.flashes.splice(a,1)}for(let a=this.shockwaves.length-1;a>=0;a--){const r=this.shockwaves[a];if(r.age+=e,r.age<0)continue;if(r.age>=r.life){this.shockwaves.splice(a,1);continue}const l=r.age/r.life,o=1-(1-l)*(1-l)*(1-l);r.radius=r.maxRadius*o}for(let a=this.smokePuffs.length-1;a>=0;a--){const r=this.smokePuffs[a];if(r.age+=e,r.age>=r.life){this.smokePuffs.splice(a,1);continue}r.x+=r.vx*e,r.y+=r.vy*e,r.radius+=r.growRate*e}if(this.shakeMag>.05){this.shakeMag*=Math.exp(-10*e);const a=Math.random()*Math.PI*2;this.shake.x=Math.cos(a)*this.shakeMag,this.shake.y=Math.sin(a)*this.shakeMag}else this.shakeMag=0,this.shake.x=0,this.shake.y=0;this.rockets.length===0&&this.pool.activeCount===0&&this.flashes.length===0&&this.shockwaves.length===0&&this.smokePuffs.length===0?this.idleSec+=e:this.idleSec=0}render(e,t=0,n=0){const s=this.ctx;if(this.idleSec>.65)s.clearRect(0,0,this.width,this.height);else{const o=J(1-Math.pow(.83,e*60),.12,.28);s.save(),s.globalCompositeOperation="destination-out",s.fillStyle=`rgba(0,0,0,${o.toFixed(3)})`,s.fillRect(0,0,this.width,this.height),s.restore()}if(this.rockets.length===0&&this.pool.activeCount===0&&this.flashes.length===0&&this.shockwaves.length===0&&this.smokePuffs.length===0)return;s.save();const a=(this.shakeMag>.05?this.shake.x:0)+t*11,r=(this.shakeMag>.05?this.shake.y:0)+n*8;s.translate(a,r);for(let o=0;o<this.smokePuffs.length;o++){const h=this.smokePuffs[o],c=h.age/h.life,u=h.alpha*Math.sin(c*Math.PI);if(u<=.005)continue;const d=s.createRadialGradient(h.x,h.y,0,h.x,h.y,h.radius);d.addColorStop(0,`rgba(${h.color.r},${h.color.g},${h.color.b},${u.toFixed(3)})`),d.addColorStop(.55,`rgba(${h.color.r},${h.color.g},${h.color.b},${(u*.4).toFixed(3)})`),d.addColorStop(1,`rgba(${h.color.r},${h.color.g},${h.color.b},0)`),s.fillStyle=d,s.beginPath(),s.arc(h.x,h.y,h.radius,0,Math.PI*2),s.fill()}s.globalCompositeOperation="lighter",s.lineCap="round";for(let o=0;o<this.shockwaves.length;o++){const h=this.shockwaves[o];if(h.age<0)continue;const c=h.age/h.life,u=h.alpha*(1-c)*(1-c);u<=.01||(s.strokeStyle=`rgba(${h.color.r},${h.color.g},${h.color.b},${u.toFixed(3)})`,s.lineWidth=Math.max(.7,h.lineWidth*(1-c*.65)),s.beginPath(),s.arc(h.x,h.y,h.radius,0,Math.PI*2),s.stroke())}for(let o=0;o<this.flashes.length;o++){const h=this.flashes[o],c=h.age/h.life,u=h.alpha*(1-c)*(1-c),d=h.radius*(.55+.65*c),f=s.createRadialGradient(h.x,h.y,0,h.x,h.y,d);f.addColorStop(0,`rgba(255,253,245,${u.toFixed(3)})`),f.addColorStop(.45,`rgba(${h.color.r},${h.color.g},${h.color.b},${(u*.5).toFixed(3)})`),f.addColorStop(1,`rgba(${h.color.r},${h.color.g},${h.color.b},0)`),s.fillStyle=f,s.beginPath(),s.arc(h.x,h.y,d,0,Math.PI*2),s.fill()}for(let o=0;o<this.rockets.length;o++){const h=this.rockets[o],c=h.tier==="mega"?4.4:h.tier==="large"?3.2:h.tier==="medium"?2.4:1.8;s.strokeStyle="rgba(255, 224, 166, 0.85)",s.lineWidth=c*.9,s.beginPath(),s.moveTo(h.prevX,h.prevY),s.lineTo(h.x,h.y),s.stroke(),s.fillStyle="rgba(255, 253, 245, 0.95)",s.beginPath(),s.arc(h.x,h.y,c,0,Math.PI*2),s.fill()}const l=this.scratchRgb;for(let o=0;o<this.pool.activeCount;o++){const h=this.pool.particles[o],c=h.age/h.life;let u=h.alpha;if(c>.62){const T=(c-.62)/.38;u*=1-T*T}if(c>.25){const T=1-h.twinkleAmount+h.twinkleAmount*Math.sin(h.age*h.twinkleSpeed+h.twinklePhase);u*=T}if(u<=.015)continue;Wu(h,c,l);const d=Math.round(l.r),f=Math.round(l.g),p=Math.round(l.b),M=h.x-h.prevX,_=h.y-h.prevY,v=h.x-M*h.trailLength,m=h.y-_*h.trailLength;s.strokeStyle=`rgba(${d},${f},${p},${(u*.82).toFixed(3)})`,s.lineWidth=Math.max(.75,h.size*(1-c*.38)),s.beginPath(),s.moveTo(v,m),s.lineTo(h.x,h.y),s.stroke();const y=Math.min(1,u*1.12),S=Math.max(.65,h.size*.56*(1-c*.3));s.fillStyle=`rgba(${Math.min(255,d+32)},${Math.min(255,f+28)},${Math.min(255,p+24)},${y.toFixed(3)})`,s.beginPath(),s.arc(h.x,h.y,S,0,Math.PI*2),s.fill()}s.restore()}getLightSources(){return this.lights}getViewportSize(){return{width:this.width,height:this.height}}}const Qu=["peony","chrysanthemum","willow","ring","palm","crossette","heart","star","flower","waterfall"],ju=["chrysanthemum","crossette","palm","willow","ring","peony","heart","star","flower","waterfall"];class ed{constructor(e){E(this,"engine");E(this,"pace","normal");E(this,"phase","prelude");E(this,"phaseElapsed",0);E(this,"phaseDuration",12);E(this,"nextSpawnTimer",.25);E(this,"signatureStep",0);E(this,"finaleCrescendoFired",!1);E(this,"finaleFanFired",!1);E(this,"manualFinale",!1);E(this,"openerMegaFired",!1);E(this,"ambientLobbyMode",!0);E(this,"shapeDeck",[]);E(this,"lastShape",null);E(this,"queuedLaunches",[]);this.engine=e,this.enterPhase("prelude",12),this.nextSpawnTimer=.6}setAmbientLobbyMode(e){this.ambientLobbyMode=e}startOpeningShow(){this.ambientLobbyMode=!1,this.openerMegaFired=!1,this.queuedLaunches=[],this.enterPhase("signature2027",5.6)}setPace(e){this.pace=e}getPace(){return this.pace}getPhase(){return this.phase}triggerGrandFinale(){this.manualFinale=!0,this.queuedLaunches=[],this.enterPhase("finale",8.4)}paceScale(){return this.pace==="calm"?1.75:1}nextShape(){if(this.shapeDeck.length===0){this.shapeDeck=[...Qu];for(let t=this.shapeDeck.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1)),s=this.shapeDeck[t];this.shapeDeck[t]=this.shapeDeck[n],this.shapeDeck[n]=s}if(this.shapeDeck.length>1&&this.shapeDeck[this.shapeDeck.length-1]===this.lastShape){const t=this.shapeDeck[0];this.shapeDeck[0]=this.shapeDeck[this.shapeDeck.length-1],this.shapeDeck[this.shapeDeck.length-1]=t}}const e=this.shapeDeck.pop()??"peony";return this.lastShape=e,e}pickMixedTier(e){const t=Math.random();return t<e?"mega":t<e+.28?"large":t<e+.68?"medium":"small"}launchMixedWave(e,t,n){const s=this.paceScale(),a=Math.random();if(a<.16)return this.engine.launchFanSalvo(Math.random()>.45?6:5,Math.random()>.5),w(2.4,3.3)*s;if(a<.42){const c=this.pickMixedTier(e);return this.engine.launch({tier:c,shape:this.nextShape(),palette:wt(),multiColor:c==="mega"?Math.random()<.68:Math.random()<.42}),(c==="mega"?w(1.5,2.2):w(.72,1.35))*s}if(a<.62){const c=Math.random()>.45?3:2,u=["small","medium",this.pickMixedTier(e+.08)];for(let d=0;d<c;d++)this.queuedLaunches.push({delay:d*w(.18,.34),tier:u[d%u.length],shape:this.nextShape(),multiColor:Math.random()<.45});return w(1.6,2.45)*s}if(a<.84){const c=wt(),u=Ss(c),d=t*w(.19,.31),f=n*w(.22,.44),p=Math.random()>.62?"large":Math.random()>.3?"medium":"small";return this.engine.launch({targetX:t*.5-d,targetY:f+w(-24,24),tier:p,shape:this.nextShape(),palette:c,multiColor:Math.random()<.35}),this.engine.launch({targetX:t*.5+d,targetY:f+w(-24,24),tier:Math.random()>.72?"large":p,shape:Math.random()>.45?this.nextShape():this.lastShape??"ring",palette:u,multiColor:Math.random()<.35}),w(1.45,2.25)*s}const r=Math.random()>.5,l=Math.random()>.5?4:3,o=r?t*.18:t*.82,h=r?t*.74:t*.26;for(let c=0;c<l;c++){const u=c/Math.max(1,l-1),d=c===l-1;this.queuedLaunches.push({delay:c*.22,targetX:o+(h-o)*u,targetY:n*(d?w(.2,.29):w(.32,.52)),tier:d?Math.random()<.55?"mega":"large":c%2===0?"small":"medium",shape:this.nextShape(),multiColor:d?Math.random()<.7:Math.random()<.4})}return w(2.1,2.95)*s}enterPhase(e,t){switch(this.phase=e,this.phaseElapsed=0,this.signatureStep=0,this.finaleCrescendoFired=!1,this.finaleFanFired=!1,e){case"prelude":this.phaseDuration=t??w(11,14),this.nextSpawnTimer=.2;break;case"rhythm":this.phaseDuration=t??w(20,26),this.nextSpawnTimer=.45;break;case"signature2027":this.phaseDuration=t??9.2,this.nextSpawnTimer=1.4;break;case"finale":this.phaseDuration=t??w(10.5,13.5),this.nextSpawnTimer=.1;break;case"intermission":this.phaseDuration=t??2.6,this.nextSpawnTimer=99;break}}update(e){this.phaseElapsed+=e,this.nextSpawnTimer-=e;for(let s=this.queuedLaunches.length-1;s>=0;s--){const a=this.queuedLaunches[s];a.delay-=e,a.delay<=0&&(this.queuedLaunches.splice(s,1),this.engine.launch({targetX:a.targetX,targetY:a.targetY,tier:a.tier,shape:a.shape,palette:a.paletteIndexMode==="gold"?ui:wt(),multiColor:a.multiColor}))}const{width:t,height:n}=this.engine.getViewportSize();if(this.ambientLobbyMode){this.nextSpawnTimer<=0&&(this.engine.launch({tier:Math.random()>.4?"medium":"small",shape:zt(["peony","chrysanthemum","willow","ring"]),palette:wt(),multiColor:Math.random()<.35}),this.nextSpawnTimer=w(1.8,3));return}if(!this.openerMegaFired&&this.phase==="prelude"&&this.phaseElapsed>=1.4&&(this.openerMegaFired=!0,this.engine.launch({targetX:t*w(.38,.62),targetY:n*w(.22,.31),tier:"mega",shape:zt(["chrysanthemum","peony","crossette","ring"]),palette:wt(),multiColor:!0})),this.phase==="prelude"){this.nextSpawnTimer<=0&&(this.nextSpawnTimer=this.launchMixedWave(.16,t,n)),this.phaseElapsed>=this.phaseDuration&&this.enterPhase("rhythm");return}if(this.phase==="rhythm"){this.nextSpawnTimer<=0&&(this.nextSpawnTimer=this.launchMixedWave(.22,t,n)),this.phaseElapsed>=this.phaseDuration&&this.enterPhase("finale");return}if(this.phase==="signature2027"){if(this.signatureStep===0&&this.phaseElapsed>=.2)this.engine.launch({targetX:t*.5,targetY:n*.25,startX:t*.5,tier:"large",shape:"text2027",palette:ui,multiColor:!1}),this.signatureStep=1;else if(this.signatureStep===1&&this.phaseElapsed>=.55){const s=wt(),a=Math.random()>.5?"peony":"ring";this.engine.launch({targetX:t*.17,targetY:n*.42,tier:"small",shape:a,palette:s,multiColor:!1}),this.engine.launch({targetX:t*.83,targetY:n*.42,tier:"small",shape:a,palette:Ss(s),multiColor:!1}),this.signatureStep=2}this.phaseElapsed>=this.phaseDuration&&this.enterPhase("prelude");return}if(this.phase==="finale"){const s=this.phaseDuration-this.phaseElapsed;if(!this.finaleFanFired&&this.phaseElapsed>=this.phaseDuration*.42&&(this.finaleFanFired=!0,this.engine.launchFanSalvo(7,Math.random()>.5)),!this.finaleCrescendoFired&&s<=1.25)this.finaleCrescendoFired=!0,this.engine.launch({targetX:t*.25,targetY:n*.28,tier:"mega",shape:"willow",palette:wt(),multiColor:!0}),this.engine.launch({targetX:t*.5,targetY:n*.2,tier:"mega",shape:"chrysanthemum",palette:wt(),multiColor:!0}),this.engine.launch({targetX:t*.75,targetY:n*.28,tier:"mega",shape:"crossette",palette:wt(),multiColor:!0});else if(s>1.3&&this.nextSpawnTimer<=0){const a=Math.random()>.52?2:1;for(let l=0;l<a;l++){const o=zt(ju),h=Math.random(),c=h<.28?"mega":h<.72?"large":"medium";this.engine.launch({tier:c,shape:o,palette:wt(),multiColor:c==="mega"?Math.random()<.75:Math.random()<.55})}const r=this.manualFinale?1:this.pace==="calm"?1.4:1;this.nextSpawnTimer=w(.28,.54)*r}this.phaseElapsed>=this.phaseDuration&&(this.manualFinale=!1,this.enterPhase("intermission",2.6));return}this.phaseElapsed>=this.phaseDuration&&this.enterPhase("prelude")}}const Mt=42;function Qa(i,e,t,n,s){const a=1-s,r=a*a,l=s*s;return{x:r*a*i.x+3*r*s*e.x+3*a*l*t.x+l*s*n.x,y:r*a*i.y+3*r*s*e.y+3*a*l*t.y+l*s*n.y}}function ja(i,e,t,n,s){const a=1-s;return{x:3*a*a*(e.x-i.x)+6*a*s*(t.x-e.x)+3*s*s*(n.x-t.x),y:3*a*a*(e.y-i.y)+6*a*s*(t.y-e.y)+3*s*s*(n.y-t.y)}}class td{constructor(e){E(this,"canvas");E(this,"ctx");E(this,"backCanvas");E(this,"backCtx");E(this,"frontCanvas");E(this,"frontCtx");E(this,"litCanvas");E(this,"litCtx");E(this,"lightFieldCanvas");E(this,"lightFieldCtx");E(this,"width",1);E(this,"height",1);E(this,"fieldW",1);E(this,"fieldH",1);E(this,"fireflies",[]);E(this,"leaves",[]);this.canvas=e;const t=e.getContext("2d");if(!t)throw new Error("Could not initialize 2D context for CanopyRenderer.");this.ctx=t,this.backCanvas=document.createElement("canvas"),this.backCtx=this.require2D(this.backCanvas),this.frontCanvas=document.createElement("canvas"),this.frontCtx=this.require2D(this.frontCanvas),this.litCanvas=document.createElement("canvas"),this.litCtx=this.require2D(this.litCanvas),this.lightFieldCanvas=document.createElement("canvas"),this.lightFieldCtx=this.require2D(this.lightFieldCanvas)}require2D(e){const t=e.getContext("2d");if(!t)throw new Error("Could not initialize offscreen 2D context.");return t}resize(e,t,n){this.width=Math.max(1,e),this.height=Math.max(1,t),this.canvas.width=Math.max(1,Math.round(this.width*n)),this.canvas.height=Math.max(1,Math.round(this.height*n)),this.ctx.setTransform(n,0,0,n,0,0);const s=this.width+Mt*2,a=this.height+Mt*2;this.backCanvas.width=Math.max(1,Math.round(s*n)),this.backCanvas.height=Math.max(1,Math.round(a*n)),this.backCtx.setTransform(n,0,0,n,0,0),this.frontCanvas.width=Math.max(1,Math.round(s*n)),this.frontCanvas.height=Math.max(1,Math.round(a*n)),this.frontCtx.setTransform(n,0,0,n,0,0),this.litCanvas.width=Math.max(1,Math.round(this.width*n)),this.litCanvas.height=Math.max(1,Math.round(this.height*n)),this.litCtx.setTransform(n,0,0,n,0,0),this.fieldW=Math.max(1,Math.floor(this.width/4)),this.fieldH=Math.max(1,Math.floor(this.height/4)),this.lightFieldCanvas.width=this.fieldW,this.lightFieldCanvas.height=this.fieldH,this.renderCanopyLayer(this.backCtx,"#060b16",202711,!0),this.renderCanopyLayer(this.frontCtx,"#02040a",202729,!1),this.initAtmosphere()}initAtmosphere(){const e=this.width<768||this.height>this.width,t=e?12:24;this.fireflies=[];for(let s=0;s<t;s++){const a=Math.random()>.65,r=a?Math.random()>.5?w(this.width*.02,this.width*.24):w(this.width*.76,this.width*.98):w(this.width*.05,this.width*.95),l=a?w(this.height*.14,this.height*.88):w(this.height*.66,this.height*.95);this.fireflies.push({x:r,y:l,vx:w(-12,12),vy:w(-8,8),phase:w(0,Math.PI*2),pulseSpeed:w(1.4,3.2),wanderPhase:w(0,Math.PI*2),size:w(1.5,2.7),isWarmGold:Math.random()>.4})}const n=e?5:10;this.leaves=[];for(let s=0;s<n;s++)this.leaves.push(this.createFallingLeaf(!0))}createFallingLeaf(e){const t=Math.random()>.5,n=this.width<768||this.height>this.width;return{x:t?w(-10,this.width*.35):w(this.width*.65,this.width+10),y:e?w(0,this.height):w(-36,-8),vy:w(22,46),driftX:w(8,26)*(t?1:-1),swayAmp:w(18,42),swayFreq:w(1.1,2.2),swayPhase:w(0,Math.PI*2),angle:w(0,Math.PI*2),spin:w(-2.2,2.2),length:n?w(9,15):w(12,20),width:n?w(3,5):w(4,6.5),alpha:w(.55,.88)}}update(e){const t=this.width,n=this.height;for(let s=0;s<this.fireflies.length;s++){const a=this.fireflies[s];a.wanderPhase+=e*1.1,a.vx+=Math.sin(a.wanderPhase+s)*14*e,a.vy+=Math.cos(a.wanderPhase*.85+s*1.7)*10*e,a.vx*=Math.pow(.96,e*60),a.vy*=Math.pow(.96,e*60),a.x+=a.vx*e,a.y+=a.vy*e,a.x<-12&&(a.x=t+10),a.x>t+12&&(a.x=-10),a.y<n*.08&&(a.vy+=12*e),a.y>n-8&&(a.vy-=12*e)}for(let s=0;s<this.leaves.length;s++){const a=this.leaves[s];a.swayPhase+=a.swayFreq*e,a.x+=(a.driftX+Math.sin(a.swayPhase)*a.swayAmp)*e,a.y+=a.vy*e,a.angle+=(a.spin+Math.cos(a.swayPhase)*1.4)*e,(a.y>n+28||a.x<-48||a.x>t+48)&&(this.leaves[s]=this.createFallingLeaf(!1))}}renderCanopyLayer(e,t,n,s){const a=Ir(n),r=this.width,l=this.height,o=r<768,h=l>r,c=o||h,u=Math.min(r,l),d=c?J(u/880,.4,.78):J(u/860,.58,1.25);e.clearRect(0,0,r+Mt*2,l+Mt*2),e.save(),e.translate(Mt,Mt),e.fillStyle=t,this.drawBottomFoliageBank(e,r,l,d,s,c,a);const f=s?.25:.2,p=c?s?2:3:s?3:4,M=c?s?2:1:s?3:2;for(let b=0;b<M;b++){const g=j(-14,r*(c?.08:.16),b/Math.max(1,M-1))+w(-10,10,a),x=l+18,L=c?w(-Math.PI*.48,-Math.PI*.28,a):w(-Math.PI*.44,-Math.PI*.18,a),C=c?u*w(.13,s?.22:.17,a):l*w(.16,f+.05,a)+r*.21*.22,D=w(10,19,a)*d;this.drawRecursiveBranch(e,{x:g,y:x},L,C,D,p,0,d,a)}const _=c?s?2:1:s?3:2;for(let b=0;b<_;b++){const g=j(r*(c?.92:.84),r+14,b/Math.max(1,_-1))+w(-10,10,a),x=l+18,L=c?w(-Math.PI*.72,-Math.PI*.52,a):w(-Math.PI*.82,-Math.PI*.56,a),C=c?u*w(.13,s?.22:.17,a):l*w(.16,f+.05,a)+r*.21*.22,D=w(10,19,a)*d;this.drawRecursiveBranch(e,{x:g,y:x},L,C,D,p,0,d,a)}const v=w(.16,.24,a),m=w(.15,.22,a),y=c?s?2:3:s?3:4,S=c?s?2:1:s?3:2;for(let b=0;b<S;b++){const g=b%2===0,x=g?{x:w(-12,r*(c?.07:.11),a),y:-18}:{x:-18,y:w(-8,l*(c?.06:.12),a)},L=g?w(Math.PI*.2,Math.PI*.42,a):w(Math.PI*.08,Math.PI*.28,a),C=c?u*w(.12,s?.21:.16,a):Math.hypot(r*v,l*m)*w(.56,.92,a),D=w(7.5,13.5,a)*d;this.drawRecursiveBranch(e,x,L,C,D,y,0,d*(c?.8:.92),a)}const T=c?s?2:1:s?3:2;for(let b=0;b<T;b++){const g=b%2===0,x=g?{x:w(r*(c?.93:.89),r+12,a),y:-18}:{x:r+18,y:w(-8,l*(c?.06:.12),a)},L=g?w(Math.PI*.58,Math.PI*.8,a):w(Math.PI*.72,Math.PI*.92,a),C=c?u*w(.12,s?.21:.16,a):Math.hypot(r*v,l*m)*w(.56,.92,a),D=w(7.5,13.5,a)*d;this.drawRecursiveBranch(e,x,L,C,D,y,0,d*(c?.8:.92),a)}this.drawCornerTufts(e,r,l,d,s,c,a),e.restore()}drawBottomFoliageBank(e,t,n,s,a,r,l){const o=r?18:30,h=r?a?.098:.088:a?.132:.118,c=r?a?.056:.045:a?.082:.068;e.beginPath(),e.moveTo(-Mt-6,n+Mt+8);const u=[];for(let f=0;f<=o;f++){const p=f/o,M=j(-Mt-6,t+Mt+6,p),_=Math.abs(p-.5)*2,v=Math.pow(_,2)*c,m=Math.sin(p*Math.PI)*(r?.012:.018),y=a?Math.sin(p*Math.PI*5.2+.6)*.008:Math.sin(p*Math.PI*4+1.2)*.003,S=n*(1-J(h+v+m+y,.07,.24));u.push({x:M,y:S})}e.lineTo(u[0].x,u[0].y);for(let f=0;f<u.length-1;f++){const p=u[f],M=u[f+1],_=(p.x+M.x)*.5,v=(p.y+M.y)*.5;e.quadraticCurveTo(p.x,p.y,_,v)}const d=u[u.length-1];e.lineTo(d.x,d.y),e.lineTo(t+Mt+6,n+Mt+8),e.closePath(),e.fill();for(let f=0;f<u.length;f++){const p=u[f],M=J(p.x/t,0,1),_=Math.abs(M-.5)*2;if(a){const v=(.72+_*.48)*s*(r?.68:.92),m=_>.65?bt(6,9,l):bt(3,5,l);this.drawLeafCluster(e,p.x,p.y+6,-Math.PI*.5,m,v,Math.PI*1.1,l)}else if(_>.62){const v=(.78+_*.35)*s*(r?.7:.95);this.drawLeafCluster(e,p.x,p.y+6,-Math.PI*.5,bt(4,7,l),v,Math.PI*1.05,l)}else if(l()>.65){const v=s*.42;this.drawLeafCluster(e,p.x,p.y+10,-Math.PI*.5,3,v,Math.PI*.9,l)}}}drawCornerTufts(e,t,n,s,a,r,l){const o=r?a?4:3:a?7:5;for(let h=0;h<o;h++){const c=t*w(0,r?.075:.13,l),u=n*w(0,r?.042:.09,l),d=s*(r?.75:1)*w(.85,1.32,l);this.drawLeafCluster(e,c-4,u-4,Math.PI*.25+w(-.35,.35,l),bt(r?4:6,r?7:10,l),d,Math.PI*1.1,l),this.drawLeafCluster(e,t-c+4,u-4,Math.PI*.75+w(-.35,.35,l),bt(r?4:6,r?7:10,l),d,Math.PI*1.1,l)}}drawRecursiveBranch(e,t,n,s,a,r,l,o,h){const c=w(-.36,.36,h),u=s*w(.32,.44,h),d=s*w(.68,.82,h),f=t,p={x:t.x+Math.cos(n+c*.45)*u,y:t.y+Math.sin(n+c*.45)*u},M={x:t.x+Math.cos(n-c*.35)*d,y:t.y+Math.sin(n-c*.35)*d},_={x:t.x+Math.cos(n+c*.25)*s,y:t.y+Math.sin(n+c*.25)*s},v=Math.max(.85,a*.56);if(this.drawTaperedBezier(e,f,p,M,_,a,v),l>=1){const y=l===r?bt(7,11,h):bt(5,8,h),S=w(.45,.78,h),T=Qa(f,p,M,_,S),b=ja(f,p,M,_,S),g=Math.atan2(b.y,b.x);this.drawLeafCluster(e,T.x,T.y,g+w(-.5,.5,h),bt(5,8,h),o*j(.95,.72,l/Math.max(1,r)),Math.PI*1.15,h),this.drawLeafCluster(e,_.x,_.y,n+c*.25,y,o*j(1.05,.78,l/Math.max(1,r)),Math.PI*1.28,h)}if(l>=r)return;const m=l===0||h()>.32?2:1;for(let y=0;y<m;y++){const S=y===0?w(.76,.98,h):w(.46,.76,h),T=Qa(f,p,M,_,S),b=ja(f,p,M,_,S),g=Math.atan2(b.y,b.x),x=y%2===0?1:-1,L=w(.28,.62,h)*x,C=s*w(.56,.76,h),D=j(a,v,S)*w(.68,.82,h);this.drawRecursiveBranch(e,T,g+L,C,D,r,l+1,o,h)}}drawTaperedBezier(e,t,n,s,a,r,l){const h=[],c=[];for(let u=0;u<=10;u++){const d=u/10,f=Qa(t,n,s,a,d),p=ja(t,n,s,a,d),M=Math.hypot(p.x,p.y)||1,_=-p.y/M,v=p.x/M,m=j(r,l,d)*.5;h.push({x:f.x+_*m,y:f.y+v*m}),c.push({x:f.x-_*m,y:f.y-v*m})}e.beginPath(),e.moveTo(h[0].x,h[0].y);for(let u=1;u<h.length;u++)e.lineTo(h[u].x,h[u].y);for(let u=c.length-1;u>=0;u--)e.lineTo(c[u].x,c[u].y);e.closePath(),e.fill()}drawLeafCluster(e,t,n,s,a,r,l,o){for(let h=0;h<a;h++){const c=w(0,15,o)*r,u=s+w(-l*.65,l*.65,o),d=t+Math.cos(u)*c,f=n+Math.sin(u)*c,p=s+w(-l*.58,l*.58,o),M=w(14,29,o)*r,_=M*w(.28,.44,o);this.drawLanceolateLeaf(e,d,f,p,M,_)}}drawLanceolateLeaf(e,t,n,s,a,r){const l=Math.cos(s),o=Math.sin(s),h=t+l*a,c=n+o*a,u=t+l*(a*.46),d=n+o*(a*.46),f=-o*r,p=l*r;e.beginPath(),e.moveTo(t,n),e.quadraticCurveTo(u+f,d+p,h,c),e.quadraticCurveTo(u-f,d-p,t,n),e.closePath(),e.fill()}render(e,t,n=0,s=0,a=0,r=0){const l=this.ctx,o=this.width,h=this.height;l.clearRect(0,0,o,h);const c=J(n,-8,8),u=J(s,-8,8),d=J(a,-1,1)*14,f=J(r,-1,1)*10,p=J(a,-1,1)*24,M=J(r,-1,1)*16,_=1+.42*Math.sin(e*(Math.PI*2*.095)),v=Math.sin(e*(Math.PI*2*.27))*2.4*_+c*.65+d,m=Math.cos(e*(Math.PI*2*.21)+.8)*1.15+u*.65+f,y=Math.sin(e*(Math.PI*2*.43)+1.4)*4.2*_+c+p,S=Math.cos(e*(Math.PI*2*.34)+.3)*1.7+u+M,T=o+Mt*2,b=h+Mt*2;if(l.drawImage(this.backCanvas,-Mt+v,-Mt+m,T,b),l.drawImage(this.frontCanvas,-Mt+y,-Mt+S,T,b),t.length>0){let g=0,x=0,L=0,C=0;const D=this.lightFieldCtx;D.clearRect(0,0,this.fieldW,this.fieldH),D.save(),D.globalCompositeOperation="lighter";const I=this.fieldW/o,R=this.fieldH/h;for(let U=0;U<t.length;U++){const N=t[U],H=J(N.intensity,0,1);if(H<=.015)continue;g++,x+=H,L+=N.x*H,C+=N.y*H;const B=N.x*I,$=N.y*R,W=Math.max(24,N.radius*.96*Math.max(I,R)),K=D.createRadialGradient(B,$,0,B,$,W),le=J(.14+H*.24,.12,.38),{r:he,g:Ue,b:Q}=N.color;K.addColorStop(0,`rgba(${he},${Ue},${Q},${le.toFixed(3)})`),K.addColorStop(.45,`rgba(${he},${Ue},${Q},${(le*.48).toFixed(3)})`),K.addColorStop(1,`rgba(${he},${Ue},${Q},0)`),D.fillStyle=K,D.fillRect(B-W,$-W,W*2,W*2)}if(D.restore(),g>0&&x>.01){L/=x,C/=x;const U=o*.5-L,N=h*.65-C,H=Math.hypot(U,N)||1,B=2.6,$=U/H*B,W=N/H*B,K=this.litCtx;K.clearRect(0,0,o,h),K.globalAlpha=.55,K.drawImage(this.backCanvas,-Mt+v,-Mt+m,T,b),K.globalAlpha=1,K.drawImage(this.frontCanvas,-Mt+y,-Mt+S,T,b),K.globalCompositeOperation="destination-out",K.globalAlpha=.76,K.drawImage(this.frontCanvas,-Mt+y+$,-Mt+S+W,T,b),K.globalCompositeOperation="source-in",K.globalAlpha=1,K.drawImage(this.lightFieldCanvas,0,0,o,h),K.globalCompositeOperation="source-over",l.save(),l.globalCompositeOperation="lighter",l.globalAlpha=.92,l.drawImage(this.litCanvas,0,0,o,h),l.restore()}}for(let g=0;g<this.leaves.length;g++){const x=this.leaves[g];let L=6,C=11,D=22;for(let I=0;I<t.length;I++){const R=t[I],U=Math.hypot(x.x-R.x,x.y-R.y);if(U<R.radius){const N=(1-U/R.radius)*R.intensity*.4;L+=R.color.r*N,C+=R.color.g*N,D+=R.color.b*N}}l.fillStyle=`rgba(${Math.min(255,Math.round(L))},${Math.min(255,Math.round(C))},${Math.min(255,Math.round(D))},${x.alpha.toFixed(3)})`,this.drawLanceolateLeaf(l,x.x+c*.8+p*.8,x.y+u*.8+M*.8,x.angle,x.length,x.width)}l.save(),l.globalCompositeOperation="lighter";for(let g=0;g<this.fireflies.length;g++){const x=this.fireflies[g],L=.25+.75*Math.pow(.5+.5*Math.sin(e*x.pulseSpeed+x.phase),1.6),C=x.size*5.8,D=x.x+c*.5+d*1.1,I=x.y+u*.5+f*1.1,R=l.createRadialGradient(D,I,0,D,I,C);x.isWarmGold?(R.addColorStop(0,`rgba(255, 244, 178, ${(.9*L).toFixed(3)})`),R.addColorStop(.35,`rgba(255, 206, 92, ${(.38*L).toFixed(3)})`),R.addColorStop(1,"rgba(255, 190, 60, 0)")):(R.addColorStop(0,`rgba(232, 255, 176, ${(.88*L).toFixed(3)})`),R.addColorStop(.35,`rgba(176, 255, 96, ${(.34*L).toFixed(3)})`),R.addColorStop(1,"rgba(140, 240, 70, 0)")),l.fillStyle=R,l.beginPath(),l.arc(D,I,C,0,Math.PI*2),l.fill()}l.restore()}}const Ul=[Ee("#eef4ff"),Ee("#fff7e6"),Ee("#dce7ff"),Ee("#e9e2ff")],Nl=[Ee("#e8f7ff"),Ee("#fff6dc"),Ee("#d8e8ff")],kl=[Ee("#1a2c54"),Ee("#242959"),Ee("#15334d")];class id{constructor(e){E(this,"canvas");E(this,"ctx");E(this,"moonCanvas");E(this,"moonCtx");E(this,"width",1);E(this,"height",1);E(this,"moonX",0);E(this,"moonY",0);E(this,"moonSize",64);E(this,"stars",[]);E(this,"clouds",[]);E(this,"meteors",[]);E(this,"lanterns",[]);E(this,"nextMeteorTimer",2.6);this.canvas=e;const t=e.getContext("2d",{alpha:!1});if(!t)throw new Error("Could not initialize 2D context for SkyRenderer.");this.ctx=t,this.moonCanvas=document.createElement("canvas");const n=this.moonCanvas.getContext("2d");if(!n)throw new Error("Could not initialize offscreen context for moon.");this.moonCtx=n}resize(e,t,n){this.width=Math.max(1,e),this.height=Math.max(1,t),this.canvas.width=Math.max(1,Math.round(this.width*n)),this.canvas.height=Math.max(1,Math.round(this.height*n)),this.ctx.setTransform(n,0,0,n,0,0),this.generateStars(),this.generateClouds(),this.generateMoon(n),this.generateLanterns()}generateMoon(e){const t=this.width<768,n=t?22:J(Math.min(this.width,this.height)*.036,26,38);this.moonSize=Math.ceil(n*2.4),this.moonX=this.width*(t?.78:.79),this.moonY=this.height*(t?.13:.16),this.moonCanvas.width=Math.max(1,Math.round(this.moonSize*e)),this.moonCanvas.height=Math.max(1,Math.round(this.moonSize*e));const s=this.moonCtx;s.setTransform(e,0,0,e,0,0),s.clearRect(0,0,this.moonSize,this.moonSize);const a=this.moonSize*.5,r=this.moonSize*.5,l=s.createRadialGradient(a-n*.25,r-n*.25,n*.1,a,r,n);l.addColorStop(0,"#fffdf5"),l.addColorStop(.7,"#f0e8d4"),l.addColorStop(1,"#cfcaad"),s.fillStyle=l,s.beginPath(),s.arc(a,r,n,0,Math.PI*2),s.fill(),s.globalCompositeOperation="destination-out",s.beginPath(),s.arc(a+n*.44,r-n*.18,n*.9,0,Math.PI*2),s.fill(),s.globalCompositeOperation="source-over"}generateStars(){const e=Ir(20270101),n=this.width<768?85:170,s=this.height*.84;this.stars=[];for(let a=0;a<n;a++){const r=Math.pow(e(),1.25),l=e()>.91,o=Ul[Math.floor(e()*Ul.length)];this.stars.push({x:e()*this.width,y:r*s,radius:l?w(1.25,1.9,e):w(.45,1.15,e),baseAlpha:l?w(.58,.88,e):w(.18,.52,e),twinkleSpeed:w(.7,2.5,e),phase:e()*Math.PI*2,color:o,isHero:l})}}generateClouds(){const e=Ir(20270519),n=this.width<768?4:6;this.clouds=[];for(let s=0;s<n;s++)this.clouds.push({x:e()*this.width,y:w(this.height*.14,this.height*.68,e),radiusX:w(this.width*.18,this.width*.36,e),radiusY:w(this.height*.055,this.height*.11,e),speed:w(4,10,e),baseAlpha:w(.08,.15,e),hue:kl[s%kl.length]})}generateLanterns(){const t=this.width<768?9:16;this.lanterns=[];for(let n=0;n<t;n++)this.lanterns.push(this.createLantern(w(this.height*.08,this.height*.96)))}createLantern(e,t){const n=w(.38,1),r=(this.width<768?9.5:12.5)*n;return{x:t??w(this.width*.05,this.width*.95),y:e,vy:-w(14,30)*(.55+n*.55),depth:n,swayAmp:w(10,26)*n,swayFreq:w(.45,.95),swayPhase:w(0,Math.PI*2),flickerPhase:w(0,Math.PI*2),pulseBoost:0,width:r,height:r*w(1.28,1.48)}}releaseLantern(e){const t=this.width<768?14:24;this.lanterns.length>=t&&this.lanterns.shift();const n=this.createLantern(this.height*.88,J(e,24,this.width-24));n.pulseBoost=.7,this.lanterns.push(n)}pulseNearbyLanterns(e,t){for(let n=0;n<this.lanterns.length;n++){const s=this.lanterns[n],a=Math.hypot(s.x-e,s.y-t);a<170&&(s.pulseBoost=Math.min(1,s.pulseBoost+(1-a/170)*.9))}}spawnMeteor(){const e=Math.random()>.45,t=e?w(this.width*.05,this.width*.55):w(this.width*.45,this.width*.95),n=w(this.height*.04,this.height*.32),s=e?w(Math.PI*.14,Math.PI*.28):w(Math.PI*.72,Math.PI*.86),a=w(480,760);this.meteors.push({x:t,y:n,vx:Math.cos(s)*a,vy:Math.sin(s)*a,age:0,life:w(.55,.95),length:w(90,155),width:w(1.4,2.2),color:Nl[Math.floor(Math.random()*Nl.length)]})}update(e){for(let t=0;t<this.clouds.length;t++){const n=this.clouds[t];n.x+=n.speed*e,n.x-n.radiusX>this.width&&(n.x=-n.radiusX)}for(let t=0;t<this.lanterns.length;t++){const n=this.lanterns[t];n.swayPhase+=n.swayFreq*e,n.x+=Math.sin(n.swayPhase)*n.swayAmp*e,n.y+=n.vy*e,n.pulseBoost>0&&(n.pulseBoost=Math.max(0,n.pulseBoost-e*.85)),n.y<-48?this.lanterns[t]=this.createLantern(this.height*w(.84,.92)):n.x<-30?n.x=this.width+20:n.x>this.width+30&&(n.x=-20)}this.nextMeteorTimer-=e,this.nextMeteorTimer<=0&&(this.spawnMeteor(),this.nextMeteorTimer=w(3.2,7));for(let t=this.meteors.length-1;t>=0;t--){const n=this.meteors[t];if(n.age+=e,n.age>=n.life){this.meteors.splice(t,1);continue}n.x+=n.vx*e,n.y+=n.vy*e}}renderAurora(e,t,n,s){const a=this.width,r=this.height;e.save(),e.translate(n*9,s*6),e.globalCompositeOperation="screen";const l=[{yBase:r*.24,amp:r*.055,freq:1.8,speed:.22,thickness:r*.22,color:"34, 198, 178",phase:0},{yBase:r*.34,amp:r*.048,freq:2.3,speed:-.18,thickness:r*.19,color:"98, 118, 255",phase:2.1},{yBase:r*.18,amp:r*.04,freq:1.5,speed:.14,thickness:r*.16,color:"180, 96, 255",phase:4.3}],o=16;for(let h=0;h<l.length;h++){const c=l[h],u=.058+.032*Math.sin(t*.38+c.phase);e.beginPath();for(let f=0;f<=o;f++){const p=f/o,M=p*a,_=Math.sin(p*Math.PI*c.freq+t*c.speed+c.phase)*c.amp+Math.cos(p*Math.PI*3.1-t*c.speed*.7)*c.amp*.35,v=c.yBase+_-c.thickness*.5;f===0?e.moveTo(M-16,v):e.lineTo(M,v)}for(let f=o;f>=0;f--){const p=f/o,M=p*a,_=Math.sin(p*Math.PI*c.freq+t*c.speed+c.phase)*c.amp+Math.cos(p*Math.PI*3.1-t*c.speed*.7)*c.amp*.35,v=c.yBase+_+c.thickness*.5;e.lineTo(f===0?M-16:f===o?M+16:M,v)}e.closePath();const d=e.createLinearGradient(0,c.yBase-c.thickness*.65,0,c.yBase+c.thickness*.65);d.addColorStop(0,`rgba(${c.color}, 0)`),d.addColorStop(.5,`rgba(${c.color}, ${u.toFixed(3)})`),d.addColorStop(1,`rgba(${c.color}, 0)`),e.fillStyle=d,e.fill()}e.restore()}renderLanterns(e,t,n,s){for(let a=0;a<this.lanterns.length;a++){const r=this.lanterns[a],l=r.x+n*18*r.depth,o=r.y+s*12*r.depth,h=.84+.16*Math.sin(t*6.5+r.flickerPhase)+r.pulseBoost*.45,c=(.34+.62*r.depth)*Math.min(1.2,h),u=r.height*(2.25+r.pulseBoost*.9),d=e.createRadialGradient(l,o+r.height*.12,0,l,o+r.height*.12,u);d.addColorStop(0,`rgba(255, 198, 96, ${(.34*c).toFixed(3)})`),d.addColorStop(.45,`rgba(255, 134, 48, ${(.14*c).toFixed(3)})`),d.addColorStop(1,"rgba(255, 100, 24, 0)"),e.fillStyle=d,e.beginPath(),e.arc(l,o+r.height*.12,u,0,Math.PI*2),e.fill();const f=r.width*.56,p=r.width*.34,M=r.height*.5;e.save(),e.translate(l,o),e.rotate(Math.sin(r.swayPhase)*.12);const _=e.createLinearGradient(0,-M,0,M);_.addColorStop(0,`rgba(255, 152, 66, ${(.72*c).toFixed(3)})`),_.addColorStop(.55,`rgba(255, 206, 108, ${(.88*c).toFixed(3)})`),_.addColorStop(1,`rgba(255, 248, 204, ${(.95*c).toFixed(3)})`),e.fillStyle=_,e.beginPath(),e.moveTo(-p,M),e.quadraticCurveTo(-f*1.05,0,-f*.85,-M),e.quadraticCurveTo(0,-M*1.15,f*.85,-M),e.quadraticCurveTo(f*1.05,0,p,M),e.closePath(),e.fill(),e.fillStyle=`rgba(255, 255, 240, ${(.95*Math.min(1,c)).toFixed(3)})`,e.beginPath(),e.arc(0,M*.65,Math.max(.8,r.width*.14),0,Math.PI*2),e.fill(),e.restore()}}render(e,t,n=0,s=0){const a=this.ctx,r=this.width,l=this.height,o=a.createLinearGradient(0,0,0,l);o.addColorStop(0,"#030612"),o.addColorStop(.52,"#060e22"),o.addColorStop(.84,"#0a162f"),o.addColorStop(1,"#0d1b36"),a.fillStyle=o,a.fillRect(0,0,r,l);const h=a.createRadialGradient(r*.5,l*1.02,l*.08,r*.5,l*1.02,Math.max(r*.72,l*.58));h.addColorStop(0,"rgba(30, 52, 94, 0.24)"),h.addColorStop(.55,"rgba(18, 32, 64, 0.09)"),h.addColorStop(1,"rgba(6, 14, 34, 0)"),a.fillStyle=h,a.fillRect(0,l*.35,r,l*.65),this.renderAurora(a,e,n,s);const c=n*5,u=s*4;for(let m=0;m<this.stars.length;m++){const y=this.stars[m],S=y.x+c,T=y.y+u,b=.65+.35*Math.sin(e*y.twinkleSpeed+y.phase),g=y.baseAlpha*b;if(a.fillStyle=`rgba(${y.color.r},${y.color.g},${y.color.b},${g.toFixed(3)})`,a.beginPath(),a.arc(S,T,y.radius,0,Math.PI*2),a.fill(),y.isHero&&b>.72){const x=y.radius*(3.2+(b-.72)*9.5),L=g*.55;a.strokeStyle=`rgba(${y.color.r},${y.color.g},${y.color.b},${L.toFixed(3)})`,a.lineWidth=.75,a.beginPath(),a.moveTo(S-x,T),a.lineTo(S+x,T),a.moveTo(S,T-x),a.lineTo(S,T+x),a.stroke()}}const d=this.moonX+c*1.1,f=this.moonY+u*1.1,p=this.moonSize*1.65,M=a.createRadialGradient(d,f,this.moonSize*.25,d,f,p);M.addColorStop(0,"rgba(235, 228, 200, 0.16)"),M.addColorStop(.5,"rgba(170, 190, 230, 0.06)"),M.addColorStop(1,"rgba(120, 150, 210, 0)"),a.fillStyle=M,a.beginPath(),a.arc(d,f,p,0,Math.PI*2),a.fill(),a.drawImage(this.moonCanvas,d-this.moonSize*.5,f-this.moonSize*.5,this.moonSize,this.moonSize);const _=n*9,v=s*6;for(let m=0;m<this.clouds.length;m++){const y=this.clouds[m];let S=y.hue.r,T=y.hue.g,b=y.hue.b,g=0;for(let R=0;R<t.length;R++){const U=t[R],N=Math.hypot(y.x-U.x,y.y-U.y),H=U.radius*1.15;if(N<H){const B=(1-N/H)*U.intensity*.48;S+=U.color.r*B,T+=U.color.g*B,b+=U.color.b*B,g+=B*.14}}const x=Math.min(255,Math.round(S)),L=Math.min(255,Math.round(T)),C=Math.min(255,Math.round(b)),D=J(y.baseAlpha+g,.06,.28);a.save(),a.translate(y.x+_,y.y+v),a.scale(1,y.radiusY/Math.max(1,y.radiusX));const I=a.createRadialGradient(0,0,0,0,0,y.radiusX);I.addColorStop(0,`rgba(${x},${L},${C},${D.toFixed(3)})`),I.addColorStop(.6,`rgba(${x},${L},${C},${(D*.42).toFixed(3)})`),I.addColorStop(1,`rgba(${x},${L},${C},0)`),a.fillStyle=I,a.beginPath(),a.arc(0,0,y.radiusX,0,Math.PI*2),a.fill(),a.restore()}if(this.renderLanterns(a,e,n,s),this.meteors.length>0){a.save(),a.globalCompositeOperation="lighter",a.lineCap="round";for(let m=0;m<this.meteors.length;m++){const y=this.meteors[m],S=y.age/y.life,T=Math.sin(S*Math.PI)*.92,b=Math.hypot(y.vx,y.vy)||1,g=y.vx/b,x=y.vy/b,L=y.length*(.45+.55*(1-S*.35)),C=y.x-g*L,D=y.y-x*L,I=a.createLinearGradient(C,D,y.x,y.y);I.addColorStop(0,`rgba(${y.color.r},${y.color.g},${y.color.b},0)`),I.addColorStop(.7,`rgba(${y.color.r},${y.color.g},${y.color.b},${(T*.45).toFixed(3)})`),I.addColorStop(1,`rgba(255,255,255,${T.toFixed(3)})`),a.strokeStyle=I,a.lineWidth=y.width,a.beginPath(),a.moveTo(C,D),a.lineTo(y.x,y.y),a.stroke(),a.fillStyle=`rgba(255,255,255,${T.toFixed(3)})`,a.beginPath(),a.arc(y.x,y.y,y.width*1.15,0,Math.PI*2),a.fill()}a.restore()}if(t.length>0){a.save(),a.globalCompositeOperation="lighter";for(let m=0;m<t.length;m++){const y=t[m],S=J(y.intensity,0,1);if(S<=.008)continue;const T=Math.max(40,y.radius),b=a.createRadialGradient(y.x,y.y,0,y.x,y.y,T),g=.21*S,x=.08*S,{r:L,g:C,b:D}=y.color;b.addColorStop(0,`rgba(${L},${C},${D},${g.toFixed(3)})`),b.addColorStop(.42,`rgba(${L},${C},${D},${x.toFixed(3)})`),b.addColorStop(1,`rgba(${L},${C},${D},0)`),a.fillStyle=b,a.fillRect(y.x-T,y.y-T,T*2,T*2)}a.restore()}}}const ph="canopy2027_quality",Ol={ultra:{tier:"ultra",dprCap:2,antialias:!0,maxParticles:4e4,cloudScale:.5,cloudSteps:20,grassCount:12e3,starCount:3200,enableBloom:!0,anisotropyCap:8,textureSize:512},balanced:{tier:"balanced",dprCap:1.5,antialias:!0,maxParticles:25e3,cloudScale:.4,cloudSteps:12,grassCount:6e3,starCount:2400,enableBloom:!0,anisotropyCap:6,textureSize:512},mobile:{tier:"mobile",dprCap:1.25,antialias:!1,maxParticles:14e3,cloudScale:.33,cloudSteps:8,grassCount:2400,starCount:1500,enableBloom:!1,anisotropyCap:4,textureSize:256}};function mh(i){return i==="ultra"||i==="balanced"||i==="mobile"}function nd(){try{const i=window.localStorage.getItem(ph);return mh(i)?i:null}catch{return null}}function sd(i){try{window.localStorage.setItem(ph,i)}catch{}}function ad(){var o,h;try{const u=(o=new URLSearchParams(window.location.search).get("quality"))==null?void 0:o.toLowerCase();if(mh(u))return u}catch{}const i=nd();if(i)return i;let e=!1;try{e=((h=window.matchMedia)==null?void 0:h.call(window,"(pointer: coarse)").matches)??!1}catch{e=!1}const t=typeof navigator<"u"?navigator.userAgent:"",n=/Android|iPhone|iPad|iPod|Mobile/i.test(t),s=window.innerWidth<768;if(e||n||s)return"mobile";const a=navigator,r=typeof a.deviceMemory=="number"?a.deviceMemory:void 0,l=typeof navigator.hardwareConcurrency=="number"?navigator.hardwareConcurrency:void 0;return r!==void 0&&r<=4||l!==void 0&&l<=4?"balanced":"ultra"}class rd{constructor(e){E(this,"tier");E(this,"adaptiveDprScale",1);E(this,"smoothedFps",60);E(this,"lowFpsDuration",0);E(this,"highFpsDuration",0);E(this,"adaptiveCooldown",2);this.tier=e??ad()}getTier(){return this.tier}getSettings(){return{...Ol[this.tier]}}setTier(e,t=!0){this.tier=e,this.adaptiveDprScale=1,this.resetAdaptiveMonitor(),t&&sd(e)}resetAdaptiveMonitor(){this.smoothedFps=60,this.lowFpsDuration=0,this.highFpsDuration=0,this.adaptiveCooldown=2}recordFrameDelta(e){if(e<=5e-4||e>.12)return!1;const t=1/e;return this.smoothedFps+=(t-this.smoothedFps)*Math.min(1,e*3),this.adaptiveCooldown>0?(this.adaptiveCooldown=Math.max(0,this.adaptiveCooldown-e),!1):this.smoothedFps<42?(this.lowFpsDuration+=e,this.highFpsDuration=0,this.lowFpsDuration>=3&&this.adaptiveDprScale>.68?(this.setAdaptiveDprScale(this.adaptiveDprScale-.12),this.lowFpsDuration=0,this.adaptiveCooldown=4,!0):!1):this.smoothedFps>56?(this.highFpsDuration+=e,this.lowFpsDuration=0,this.highFpsDuration>=6&&this.adaptiveDprScale<1?(this.setAdaptiveDprScale(this.adaptiveDprScale+.08),this.highFpsDuration=0,this.adaptiveCooldown=4,!0):!1):(this.lowFpsDuration=Math.max(0,this.lowFpsDuration-e*.5),this.highFpsDuration=Math.max(0,this.highFpsDuration-e*.5),!1)}setAdaptiveDprScale(e){this.adaptiveDprScale=J(e,.65,1)}getAdaptiveDprScale(){return this.adaptiveDprScale}getSmoothedFps(){return this.smoothedFps}getEffectiveDpr(){const e=window.devicePixelRatio||1;return Math.min(e,Ol[this.tier].dprCap)*this.adaptiveDprScale}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fo="188",od=0,Bl=1,ld=2,_a=1,cd=2,ms=3,yn=0,jt=1,qt=2,_n=0,Mn=1,Wi=2,zl=3,Gl=4,hd=5,Wn=100,ud=101,dd=102,fd=103,pd=104,md=200,gd=201,vd=202,_d=203,gh=204,vh=205,Md=206,yd=207,Sd=208,bd=209,xd=210,Td=211,wd=212,Ed=213,Cd=214,Or=0,Br=1,zr=2,bs=3,Gr=4,Hr=5,Vr=6,Wr=7,_h=0,Ad=1,Pd=2,Xi=0,Uo=1,No=2,ko=3,Ga=4,Oo=5,Bo=6,zo=7,Mh=300,on=301,Sn=302,Ma=303,ya=304,xs=1e3,Hi=1001,Xr=1002,Et=1003,er=1004,Hl=1005,Dt=1006,Rd=1007,Yn=1008,Qt=1009,yh=1010,Sh=1011,Ts=1012,Go=1013,Ii=1014,ni=1015,Yt=1016,Ho=1017,Vo=1018,$n=1020,bh=35902,xh=35899,Th=1021,wh=1022,xi=1023,$i=1026,zi=1027,Wo=1028,Xo=1029,bn=1030,qo=1031,Yo=1033,Sa=33776,ba=33777,xa=33778,Ta=33779,qr=35840,Yr=35841,$r=35842,Kr=35843,Zr=36196,Jr=37492,Qr=37496,jr=37488,eo=37489,Pa=37490,to=37491,io=37808,no=37809,so=37810,ao=37811,ro=37812,oo=37813,lo=37814,co=37815,ho=37816,uo=37817,fo=37818,po=37819,mo=37820,go=37821,vo=36492,_o=36494,Mo=36495,yo=36283,So=36284,Ra=36285,bo=36286,Ld=3200,xo=0,Dd=1,Gi="",xt="srgb",La="srgb-linear",Da="linear",rt="srgb",tr=7680,Id=519,Fd=512,Ud=513,Nd=514,Eh=515,kd=516,Od=517,Ch=518,Ah=519,Bd=35044,Di=35048,Vl="300 es",Ti=2e3,ws=2001;function zd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gd(){const i=Ia("canvas");return i.style.display="block",i}const Wl={};function Xl(...i){const e="THREE."+i.shift();console.log(e,...i)}function Ph(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Be(...i){i=Ph(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function nt(...i){i=Ph(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Vi(...i){const e=i.join(" ");e in Wl||(Wl[e]=!0,Be(...i))}function Hd(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const Vd={[Or]:Or,[zr]:Vr,[Gr]:Gr,[bs]:Hr,[Br]:Br,[Vr]:zr,[Wr]:Wr,[Hr]:bs};class xn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ql=1234567;const _s=Math.PI/180,Es=180/Math.PI;function jn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function $o(i,e){return(i%e+e)%e}function Wd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Xd(i,e,t){return i!==e?(t-i)/(e-i):0}function Ms(i,e,t){return(1-t)*i+t*e}function qd(i,e,t,n){return Ms(i,e,1-Math.exp(-t*n))}function Yd(i,e=1){return e-Math.abs($o(i,e*2)-e)}function $d(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Kd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Zd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Jd(i,e){return i+Math.random()*(e-i)}function Qd(i){return i*(.5-Math.random())}function jd(i){i!==void 0&&(ql=i);let e=ql+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ef(i){return i*_s}function tf(i){return i*Es}function nf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function sf(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Fa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function af(i,e,t,n,s){const a=Math.cos,r=Math.sin,l=a(t/2),o=r(t/2),h=a((e+n)/2),c=r((e+n)/2),u=a((e-n)/2),d=r((e-n)/2),f=a((n-e)/2),p=r((n-e)/2);switch(s){case"XYX":i.set(l*c,o*u,o*d,l*h);break;case"YZY":i.set(o*d,l*c,o*u,l*h);break;case"ZXZ":i.set(o*u,o*d,l*c,l*h);break;case"XZX":i.set(l*c,o*p,o*f,l*h);break;case"YXY":i.set(o*f,l*c,o*p,l*h);break;case"ZYZ":i.set(o*p,o*f,l*c,l*h);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ko(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=Ko(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Lh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=Ko(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const rf={DEG2RAD:_s,RAD2DEG:Es,generateUUID:jn,clamp:Ze,euclideanModulo:$o,mapLinear:Wd,inverseLerp:Xd,lerp:Ms,damp:qd,pingpong:Yd,smoothstep:$d,smootherstep:Kd,randInt:Zd,randFloat:Jd,randFloatSpread:Qd,seededRandom:jd,degToRad:ef,radToDeg:tf,isPowerOfTwo:nf,ceilPowerOfTwo:sf,floorPowerOfTwo:Fa,setQuaternionFromProperEuler:af,normalize:Lh,denormalize:Rh},dl=class dl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dl.prototype.isVector2=!0;let Ce=dl;class Tn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,l){let o=n[s+0],h=n[s+1],c=n[s+2],u=n[s+3],d=a[r+0],f=a[r+1],p=a[r+2],M=a[r+3];if(u!==M||o!==d||h!==f||c!==p){let _=o*d+h*f+c*p+u*M;_<0&&(d=-d,f=-f,p=-p,M=-M,_=-_);let v=1-l;if(_<.9995){const m=Math.acos(_),y=Math.sin(m);v=Math.sin(v*m)/y,l=Math.sin(l*m)/y,o=o*v+d*l,h=h*v+f*l,c=c*v+p*l,u=u*v+M*l}else{o=o*v+d*l,h=h*v+f*l,c=c*v+p*l,u=u*v+M*l;const m=1/Math.sqrt(o*o+h*h+c*c+u*u);o*=m,h*=m,c*=m,u*=m}}e[t]=o,e[t+1]=h,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,a,r){const l=n[s],o=n[s+1],h=n[s+2],c=n[s+3],u=a[r],d=a[r+1],f=a[r+2],p=a[r+3];return e[t]=l*p+c*u+o*f-h*d,e[t+1]=o*p+c*d+h*u-l*f,e[t+2]=h*p+c*f+l*d-o*u,e[t+3]=c*p-l*u-o*d-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,a=e._z,r=e._order,l=Math.cos,o=Math.sin,h=l(n/2),c=l(s/2),u=l(a/2),d=o(n/2),f=o(s/2),p=o(a/2);switch(r){case"XYZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"YXZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"ZXY":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"ZYX":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"YZX":this._x=d*c*u+h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u-d*f*p;break;case"XZY":this._x=d*c*u-h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u+d*f*p;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],l=t[5],o=t[9],h=t[2],c=t[6],u=t[10],d=n+l+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-o)*f,this._y=(a-h)*f,this._z=(r-s)*f}else if(n>l&&n>u){const f=2*Math.sqrt(1+n-l-u);this._w=(c-o)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+h)/f}else if(l>u){const f=2*Math.sqrt(1+l-n-u);this._w=(a-h)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(o+c)/f}else{const f=2*Math.sqrt(1+u-n-l);this._w=(r-s)/f,this._x=(a+h)/f,this._y=(o+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,a=e._z,r=e._w,l=t._x,o=t._y,h=t._z,c=t._w;return this._x=n*c+r*l+s*h-a*o,this._y=s*c+r*o+a*l-n*h,this._z=a*c+r*h+n*o-s*l,this._w=r*c-n*l-s*o-a*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,a=e._z,r=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,a=-a,r=-r,l=-l);let o=1-t;if(l<.9995){const h=Math.acos(l),c=Math.sin(h);o=Math.sin(o*h)/c,t=Math.sin(t*h)/c,this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+a*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+a*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const fl=class fl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,l=e.z,o=e.w,h=2*(r*s-l*n),c=2*(l*t-a*s),u=2*(a*n-r*t);return this.x=t+o*h+r*u-l*c,this.y=n+o*c+l*h-a*u,this.z=s+o*u+a*c-r*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,a=e.z,r=t.x,l=t.y,o=t.z;return this.x=s*o-a*l,this.y=a*r-n*o,this.z=n*l-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ir.copy(this).projectOnVector(e),this.sub(ir)}reflect(e){return this.sub(ir.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fl.prototype.isVector3=!0;let k=fl;const ir=new k,Yl=new Tn,pl=class pl{constructor(e,t,n,s,a,r,l,o,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,l,o,h)}set(e,t,n,s,a,r,l,o,h){const c=this.elements;return c[0]=e,c[1]=s,c[2]=l,c[3]=t,c[4]=a,c[5]=o,c[6]=n,c[7]=r,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],l=n[3],o=n[6],h=n[1],c=n[4],u=n[7],d=n[2],f=n[5],p=n[8],M=s[0],_=s[3],v=s[6],m=s[1],y=s[4],S=s[7],T=s[2],b=s[5],g=s[8];return a[0]=r*M+l*m+o*T,a[3]=r*_+l*y+o*b,a[6]=r*v+l*S+o*g,a[1]=h*M+c*m+u*T,a[4]=h*_+c*y+u*b,a[7]=h*v+c*S+u*g,a[2]=d*M+f*m+p*T,a[5]=d*_+f*y+p*b,a[8]=d*v+f*S+p*g,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],l=e[5],o=e[6],h=e[7],c=e[8];return t*r*c-t*l*h-n*a*c+n*l*o+s*a*h-s*r*o}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],l=e[5],o=e[6],h=e[7],c=e[8],u=c*r-l*h,d=l*o-c*a,f=h*a-r*o,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/p;return e[0]=u*M,e[1]=(s*h-c*n)*M,e[2]=(l*n-s*r)*M,e[3]=d*M,e[4]=(c*t-s*o)*M,e[5]=(s*a-l*t)*M,e[6]=f*M,e[7]=(n*o-h*t)*M,e[8]=(r*t-n*a)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,l){const o=Math.cos(a),h=Math.sin(a);return this.set(n*o,n*h,-n*(o*r+h*l)+r+e,-s*h,s*o,-s*(-h*r+o*l)+l+t,0,0,1),this}scale(e,t){return Vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nr.makeScale(e,t)),this}rotate(e){return Vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nr.makeRotation(-e)),this}translate(e,t){return Vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};pl.prototype.isMatrix3=!0;let We=pl;const nr=new We,$l=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kl=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function of(){const i={enabled:!0,workingColorSpace:La,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===rt&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===rt&&(s.r=Xn(s.r),s.g=Xn(s.g),s.b=Xn(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gi?Da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[La]:{primaries:e,whitePoint:n,transfer:Da,toXYZ:$l,fromXYZ:Kl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:e,whitePoint:n,transfer:rt,toXYZ:$l,fromXYZ:Kl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}}),i}const et=of();function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xn(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Pn;class lf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Pn===void 0&&(Pn=Ia("canvas")),Pn.width=e.width,Pn.height=e.height;const s=Pn.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Pn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ia("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=qi(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qi(t[n]/255)*255):t[n]=qi(t[n]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let cf=0;class Zo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=jn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,l=s.length;r<l;r++)s[r].isDataTexture?a.push(sr(s[r].image)):a.push(sr(s[r]))}else a=sr(s);n.url=a}return t||(e.images[this.uuid]=n),n}}function sr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?lf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}let hf=0;const ar=new k;class Gt extends xn{constructor(e=Gt.DEFAULT_IMAGE,t=Gt.DEFAULT_MAPPING,n=Hi,s=Hi,a=Dt,r=Yn,l=xi,o=Qt,h=Gt.DEFAULT_ANISOTROPY,c=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=jn(),this.name="",this.source=new Zo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ar).x}get height(){return this.source.getSize(ar).y}get depth(){return this.source.getSize(ar).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xs:e.x=e.x-Math.floor(e.x);break;case Hi:e.x=e.x<0?0:1;break;case Xr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xs:e.y=e.y-Math.floor(e.y);break;case Hi:e.y=e.y<0?0:1;break;case Xr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=Mh;Gt.DEFAULT_ANISOTROPY=1;const ml=class ml{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=Ze(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a;const o=e.elements,h=o[0],c=o[4],u=o[8],d=o[1],f=o[5],p=o[9],M=o[2],_=o[6],v=o[10];if(Math.abs(c-d)<.01&&Math.abs(u-M)<.01&&Math.abs(p-_)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+M)<.1&&Math.abs(p+_)<.1&&Math.abs(h+f+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(h+1)/2,S=(f+1)/2,T=(v+1)/2,b=(c+d)/4,g=(u+M)/4,x=(p+_)/4;return y>S&&y>T?y<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(y),s=b/n,a=g/n):S>T?S<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(S),n=b/s,a=x/s):T<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(T),n=g/a,s=x/a),this.set(n,s,a,t),this}let m=Math.sqrt((_-p)*(_-p)+(u-M)*(u-M)+(d-c)*(d-c));return Math.abs(m)<.001&&(m=1),this.x=(_-p)/m,this.y=(u-M)/m,this.z=(d-c)/m,this.w=Math.acos((h+f+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ml.prototype.isVector4=!0;let pt=ml;class uf extends xn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];const s=n.count;for(let a=0;a<s;a++)this.textures[a]=new Gt({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++){const l=this.textures[a],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $t extends uf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Dh extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Et,this.minFilter=Et,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class df extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Et,this.minFilter=Et,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ba=class Ba{constructor(e,t,n,s,a,r,l,o,h,c,u,d,f,p,M,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,l,o,h,c,u,d,f,p,M,_)}set(e,t,n,s,a,r,l,o,h,c,u,d,f,p,M,_){const v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=s,v[1]=a,v[5]=r,v[9]=l,v[13]=o,v[2]=h,v[6]=c,v[10]=u,v[14]=d,v[3]=f,v[7]=p,v[11]=M,v[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ba().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Rn.setFromMatrixColumn(e,0).length(),a=1/Rn.setFromMatrixColumn(e,1).length(),r=1/Rn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),l=Math.sin(n),o=Math.cos(s),h=Math.sin(s),c=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){const d=r*c,f=r*u,p=l*c,M=l*u;t[0]=o*c,t[4]=-o*u,t[8]=h,t[1]=f+p*h,t[5]=d-M*h,t[9]=-l*o,t[2]=M-d*h,t[6]=p+f*h,t[10]=r*o}else if(e.order==="YXZ"){const d=o*c,f=o*u,p=h*c,M=h*u;t[0]=d+M*l,t[4]=p*l-f,t[8]=r*h,t[1]=r*u,t[5]=r*c,t[9]=-l,t[2]=f*l-p,t[6]=M+d*l,t[10]=r*o}else if(e.order==="ZXY"){const d=o*c,f=o*u,p=h*c,M=h*u;t[0]=d-M*l,t[4]=-r*u,t[8]=p+f*l,t[1]=f+p*l,t[5]=r*c,t[9]=M-d*l,t[2]=-r*h,t[6]=l,t[10]=r*o}else if(e.order==="ZYX"){const d=r*c,f=r*u,p=l*c,M=l*u;t[0]=o*c,t[4]=p*h-f,t[8]=d*h+M,t[1]=o*u,t[5]=M*h+d,t[9]=f*h-p,t[2]=-h,t[6]=l*o,t[10]=r*o}else if(e.order==="YZX"){const d=r*o,f=r*h,p=l*o,M=l*h;t[0]=o*c,t[4]=M-d*u,t[8]=p*u+f,t[1]=u,t[5]=r*c,t[9]=-l*c,t[2]=-h*c,t[6]=f*u+p,t[10]=d-M*u}else if(e.order==="XZY"){const d=r*o,f=r*h,p=l*o,M=l*h;t[0]=o*c,t[4]=-u,t[8]=h*c,t[1]=d*u+M,t[5]=r*c,t[9]=f*u-p,t[2]=p*u-f,t[6]=l*c,t[10]=M*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ff,e,pf)}lookAt(e,t,n){const s=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Ji.crossVectors(n,ti),Ji.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Ji.crossVectors(n,ti)),Ji.normalize(),Us.crossVectors(ti,Ji),s[0]=Ji.x,s[4]=Us.x,s[8]=ti.x,s[1]=Ji.y,s[5]=Us.y,s[9]=ti.y,s[2]=Ji.z,s[6]=Us.z,s[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],l=n[4],o=n[8],h=n[12],c=n[1],u=n[5],d=n[9],f=n[13],p=n[2],M=n[6],_=n[10],v=n[14],m=n[3],y=n[7],S=n[11],T=n[15],b=s[0],g=s[4],x=s[8],L=s[12],C=s[1],D=s[5],I=s[9],R=s[13],U=s[2],N=s[6],H=s[10],B=s[14],$=s[3],W=s[7],K=s[11],le=s[15];return a[0]=r*b+l*C+o*U+h*$,a[4]=r*g+l*D+o*N+h*W,a[8]=r*x+l*I+o*H+h*K,a[12]=r*L+l*R+o*B+h*le,a[1]=c*b+u*C+d*U+f*$,a[5]=c*g+u*D+d*N+f*W,a[9]=c*x+u*I+d*H+f*K,a[13]=c*L+u*R+d*B+f*le,a[2]=p*b+M*C+_*U+v*$,a[6]=p*g+M*D+_*N+v*W,a[10]=p*x+M*I+_*H+v*K,a[14]=p*L+M*R+_*B+v*le,a[3]=m*b+y*C+S*U+T*$,a[7]=m*g+y*D+S*N+T*W,a[11]=m*x+y*I+S*H+T*K,a[15]=m*L+y*R+S*B+T*le,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],l=e[5],o=e[9],h=e[13],c=e[2],u=e[6],d=e[10],f=e[14],p=e[3],M=e[7],_=e[11],v=e[15],m=o*f-h*d,y=l*f-h*u,S=l*d-o*u,T=r*f-h*c,b=r*d-o*c,g=r*u-l*c;return t*(M*m-_*y+v*S)-n*(p*m-_*T+v*b)+s*(p*y-M*T+v*g)-a*(p*S-M*b+_*g)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[1],r=e[5],l=e[9],o=e[2],h=e[6],c=e[10];return t*(r*c-l*h)-n*(a*c-l*o)+s*(a*h-r*o)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],l=e[5],o=e[6],h=e[7],c=e[8],u=e[9],d=e[10],f=e[11],p=e[12],M=e[13],_=e[14],v=e[15],m=t*l-n*r,y=t*o-s*r,S=t*h-a*r,T=n*o-s*l,b=n*h-a*l,g=s*h-a*o,x=c*M-u*p,L=c*_-d*p,C=c*v-f*p,D=u*_-d*M,I=u*v-f*M,R=d*v-f*_,U=m*R-y*I+S*D+T*C-b*L+g*x;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/U;return e[0]=(l*R-o*I+h*D)*N,e[1]=(s*I-n*R-a*D)*N,e[2]=(M*g-_*b+v*T)*N,e[3]=(d*b-u*g-f*T)*N,e[4]=(o*C-r*R-h*L)*N,e[5]=(t*R-s*C+a*L)*N,e[6]=(_*S-p*g-v*y)*N,e[7]=(c*g-d*S+f*y)*N,e[8]=(r*I-l*C+h*x)*N,e[9]=(n*C-t*I-a*x)*N,e[10]=(p*b-M*S+v*m)*N,e[11]=(u*S-c*b-f*m)*N,e[12]=(l*L-r*D-o*x)*N,e[13]=(t*D-n*L+s*x)*N,e[14]=(M*y-p*T-_*m)*N,e[15]=(c*T-u*y+d*m)*N,this}scale(e){const t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,l=e.y,o=e.z,h=a*r,c=a*l;return this.set(h*r+n,h*l-s*o,h*o+s*l,0,h*l+s*o,c*l+n,c*o-s*r,0,h*o-s*l,c*o+s*r,a*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,a=t._x,r=t._y,l=t._z,o=t._w,h=a+a,c=r+r,u=l+l,d=a*h,f=a*c,p=a*u,M=r*c,_=r*u,v=l*u,m=o*h,y=o*c,S=o*u,T=n.x,b=n.y,g=n.z;return s[0]=(1-(M+v))*T,s[1]=(f+S)*T,s[2]=(p-y)*T,s[3]=0,s[4]=(f-S)*b,s[5]=(1-(d+v))*b,s[6]=(_+m)*b,s[7]=0,s[8]=(p+y)*g,s[9]=(_-m)*g,s[10]=(1-(d+M))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let r=Rn.set(s[0],s[1],s[2]).length();const l=Rn.set(s[4],s[5],s[6]).length(),o=Rn.set(s[8],s[9],s[10]).length();a<0&&(r=-r),_i.copy(this);const h=1/r,c=1/l,u=1/o;return _i.elements[0]*=h,_i.elements[1]*=h,_i.elements[2]*=h,_i.elements[4]*=c,_i.elements[5]*=c,_i.elements[6]*=c,_i.elements[8]*=u,_i.elements[9]*=u,_i.elements[10]*=u,t.setFromRotationMatrix(_i),n.x=r,n.y=l,n.z=o,this}makePerspective(e,t,n,s,a,r,l=Ti,o=!1){const h=this.elements,c=2*a/(t-e),u=2*a/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let p,M;if(o)p=a/(r-a),M=r*a/(r-a);else if(l===Ti)p=-(r+a)/(r-a),M=-2*r*a/(r-a);else if(l===ws)p=-r/(r-a),M=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,a,r,l=Ti,o=!1){const h=this.elements,c=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s);let p,M;if(o)p=1/(r-a),M=r/(r-a);else if(l===Ti)p=-2/(r-a),M=-(r+a)/(r-a);else if(l===ws)p=-1/(r-a),M=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=p,h[14]=M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ba.prototype.isMatrix4=!0;let st=Ba;const Rn=new k,_i=new st,ff=new k(0,0,0),pf=new k(1,1,1),Ji=new k,Us=new k,ti=new k,Zl=new st,Jl=new Tn;class Ki{constructor(e=0,t=0,n=0,s=Ki.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,a=s[0],r=s[4],l=s[8],o=s[1],h=s[5],c=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(o,h)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(o,a));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(o,a)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-Ze(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(l,a)):(this._x=Math.atan2(-c,f),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jl.setFromEuler(this),this.setFromQuaternion(Jl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ki.DEFAULT_ORDER="XYZ";class Jo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let mf=0;const Ql=new k,Ln=new Tn,Ui=new st,Ns=new k,rs=new k,gf=new k,vf=new Tn,jl=new k(1,0,0),ec=new k(0,1,0),tc=new k(0,0,1),ic={type:"added"},_f={type:"removed"},Dn={type:"childadded",child:null},rr={type:"childremoved",child:null};let or=!0,lr=!0;class Kt extends xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kt.DEFAULT_UP.clone();const e=new k,t=new Ki,n=new Tn,s=new k(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new We}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=or,this.matrixWorldAutoUpdate=lr,this.matrixWorldNeedsUpdate=!1,this.layers=new Jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ln.setFromAxisAngle(e,t),this.quaternion.multiply(Ln),this}rotateOnWorldAxis(e,t){return Ln.setFromAxisAngle(e,t),this.quaternion.premultiply(Ln),this}rotateX(e){return this.rotateOnAxis(jl,e)}rotateY(e){return this.rotateOnAxis(ec,e)}rotateZ(e){return this.rotateOnAxis(tc,e)}translateOnAxis(e,t){return Ql.copy(e).applyQuaternion(this.quaternion),this.position.add(Ql.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jl,e)}translateY(e){return this.translateOnAxis(ec,e)}translateZ(e){return this.translateOnAxis(tc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ns.copy(e):Ns.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(rs,Ns,this.up):Ui.lookAt(Ns,rs,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),Ln.setFromRotationMatrix(Ui),this.quaternion.premultiply(Ln.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ic),Dn.child=e,this.dispatchEvent(Dn),Dn.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_f),rr.child=e,this.dispatchEvent(rr),rr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ic),Dn.child=e,this.dispatchEvent(Dn),Dn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,e,gf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,vf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*s,a[13]+=n-a[1]*t-a[5]*n-a[9]*s,a[14]+=s-a[2]*t-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const a=this.children;for(let r=0,l=a.length;r<l;r++)a[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const o=l.shapes;if(Array.isArray(o))for(let h=0,c=o.length;h<c;h++){const u=o[h];a(e.shapes,u)}else a(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let o=0,h=this.material.length;o<h;o++)l.push(a(e.materials,this.material[o]));s.material=l}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){const o=this.animations[l];s.animations.push(a(e.animations,o))}}if(t){const l=r(e.geometries),o=r(e.materials),h=r(e.textures),c=r(e.images),u=r(e.shapes),d=r(e.skeletons),f=r(e.animations),p=r(e.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function r(l){const o=[];for(const h in l){const c=l[h];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),or}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),or=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lr}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lr=e}}Kt.DEFAULT_UP=new k(0,1,0);class wi extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Mf={type:"move"};class cr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null;const l=this._targetRay,o=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){r=!0;for(const M of e.hand.values()){const _=t.getJointPose(M,n),v=this._getHandJoint(h,M);_!==null&&(v.matrix.fromArray(_.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=_.radius),v.visible=_!==null}const c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,p=.005;h.inputState.pinching&&d>f+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=f-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Mf)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=a!==null),h!==null&&(h.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new wi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Ih={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},un={h:0,s:0,l:0};function hr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class He{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=et.workingColorSpace){if(e=$o(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=hr(r,a,e+1/3),this.g=hr(r,a,e),this.b=hr(r,a,e-1/3)}return et.colorSpaceToWorking(this,s),this}setStyle(e,t=xt){function n(a){a!==void 0&&parseFloat(a)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],l=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){const n=Ih[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=Xn(e.r),this.g=Xn(e.g),this.b=Xn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return et.workingToColorSpace(Xt.copy(this),e),Math.round(Ze(Xt.r*255,0,255))*65536+Math.round(Ze(Xt.g*255,0,255))*256+Math.round(Ze(Xt.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(Xt.copy(this),t);const n=Xt.r,s=Xt.g,a=Xt.b,r=Math.max(n,s,a),l=Math.min(n,s,a);let o,h;const c=(l+r)/2;if(l===r)o=0,h=0;else{const u=r-l;switch(h=c<=.5?u/(r+l):u/(2-r-l),r){case n:o=(s-a)/u+(s<a?6:0);break;case s:o=(a-n)/u+2;break;case a:o=(n-s)/u+4;break}o/=6}return e.h=o,e.s=h,e.l=c,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=xt){et.workingToColorSpace(Xt.copy(this),e);const t=Xt.r,n=Xt.g,s=Xt.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(un),Mi.s===0&&(Mi.h=un.h),un.s===0&&(un.h=Mi.h);const n=Ms(Mi.h,un.h,t),s=Ms(Mi.s,un.s,t),a=Ms(Mi.l,un.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xt=new He;He.NAMES=Ih;class Qo{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=t}clone(){return new Qo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Fh extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ki,this.environmentIntensity=1,this.environmentRotation=new Ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const yi=new k,Ni=new k,ur=new k,ki=new k,In=new k,Fn=new k,nc=new k,dr=new k,fr=new k,pr=new k,mr=new pt,gr=new pt,vr=new pt;class sn{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),yi.subVectors(e,t),s.cross(yi);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){yi.subVectors(s,t),Ni.subVectors(n,t),ur.subVectors(e,t);const r=yi.dot(yi),l=yi.dot(Ni),o=yi.dot(ur),h=Ni.dot(Ni),c=Ni.dot(ur),u=r*h-l*l;if(u===0)return a.set(0,0,0),null;const d=1/u,f=(h*o-l*c)*d,p=(r*c-l*o)*d;return a.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,n,s,a,r,l,o){return this.getBarycoord(e,t,n,s,ki)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(a,ki.x),o.addScaledVector(r,ki.y),o.addScaledVector(l,ki.z),o)}static getInterpolatedAttribute(e,t,n,s,a,r){return mr.setScalar(0),gr.setScalar(0),vr.setScalar(0),mr.fromBufferAttribute(e,t),gr.fromBufferAttribute(e,n),vr.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(mr,a.x),r.addScaledVector(gr,a.y),r.addScaledVector(vr,a.z),r}static isFrontFacing(e,t,n,s){return yi.subVectors(n,t),Ni.subVectors(e,t),yi.cross(Ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),yi.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return sn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return sn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return sn.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return sn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return sn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,a=this.c;let r,l;In.subVectors(s,n),Fn.subVectors(a,n),dr.subVectors(e,n);const o=In.dot(dr),h=Fn.dot(dr);if(o<=0&&h<=0)return t.copy(n);fr.subVectors(e,s);const c=In.dot(fr),u=Fn.dot(fr);if(c>=0&&u<=c)return t.copy(s);const d=o*u-c*h;if(d<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(In,r);pr.subVectors(e,a);const f=In.dot(pr),p=Fn.dot(pr);if(p>=0&&f<=p)return t.copy(a);const M=f*h-o*p;if(M<=0&&h>=0&&p<=0)return l=h/(h-p),t.copy(n).addScaledVector(Fn,l);const _=c*p-f*u;if(_<=0&&u-c>=0&&f-p>=0)return nc.subVectors(a,s),l=(u-c)/(u-c+(f-p)),t.copy(s).addScaledVector(nc,l);const v=1/(_+M+d);return r=M*v,l=d*v,t.copy(n).addScaledVector(In,r).addScaledVector(Fn,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class wn{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,l=a.count;r<l;r++)e.isMesh===!0?e.getVertexPosition(r,Si):Si.fromBufferAttribute(a,r),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ks.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ks.copy(n.boundingBox)),ks.applyMatrix4(e.matrixWorld),this.union(ks)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(os),Os.subVectors(this.max,os),Un.subVectors(e.a,os),Nn.subVectors(e.b,os),kn.subVectors(e.c,os),!_r(yf,Un,Nn,kn,Os)))return!1;Qi.subVectors(Nn,Un),ji.subVectors(kn,Nn),dn.subVectors(Un,kn);let t=[0,-Qi.z,Qi.y,0,-ji.z,ji.y,0,-dn.z,dn.y,Qi.z,0,-Qi.x,ji.z,0,-ji.x,dn.z,0,-dn.x,-Qi.y,Qi.x,0,-ji.y,ji.x,0,-dn.y,dn.x,0];return _r(t,Un,Nn,kn,Os)?(Bs.crossVectors(Qi,ji),t=[Bs.x,Bs.y,Bs.z],_r(t,Un,Nn,kn,Os)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Oi=[new k,new k,new k,new k,new k,new k,new k,new k],Si=new k,ks=new wn,Un=new k,Nn=new k,kn=new k,Qi=new k,ji=new k,dn=new k,os=new k,Os=new k,Bs=new k,fn=new k,yf=[1,0,0,0,1,0,0,0,1];function _r(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){fn.fromArray(i,a);const l=s.x*Math.abs(fn.x)+s.y*Math.abs(fn.y)+s.z*Math.abs(fn.z),o=e.dot(fn),h=t.dot(fn),c=n.dot(fn);if(Math.max(-Math.max(o,h,c),Math.min(o,h,c))>l)return!1}return!0}const At=new k,zs=new Ce;let Sf=0;class yt extends xn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bd,this.updateRanges=[],this.gpuType=ni,this.version=0,this._normalizationScale=e!==void 0?Ko(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zs.fromBufferAttribute(this,t),zs.applyMatrix3(e),this.setXY(t,zs.x,zs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rh(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Lh(e,this.array)}}class Uh extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Nh extends yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ot extends yt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const bf=new wn,ls=new k,Mr=new k;class En{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):bf.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ls.subVectors(e,this.center);const t=ls.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ls,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ls.copy(e.center).add(Mr)),this.expandByPoint(ls.copy(e.center).sub(Mr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let xf=0;const hi=new st,yr=new Kt,On=new k,ii=new wn,cs=new wn,Ci=new k,Gs=new k,Hs=new k;class It extends xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zd(e)?Nh:Uh)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new We().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,n){return hi.makeTranslation(e,t,n),this.applyMatrix4(hi),this}scale(e,t,n){return hi.makeScale(e,t,n),this.applyMatrix4(hi),this}lookAt(e){return yr.lookAt(e),yr.updateMatrix(),this.applyMatrix4(yr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(On).negate(),this.translate(On.x,On.y,On.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ot(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const a=t[n];ii.setFromBufferAttribute(a),this.morphTargetsRelative?(Gs.addVectors(this.boundingBox.min,ii.min),Hs.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(Gs),this.boundingBox.expandByPoint(Hs)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const n=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const l=t[a];cs.setFromBufferAttribute(l),this.morphTargetsRelative?(Gs.addVectors(ii.min,cs.min),Hs.addVectors(ii.max,cs.max),ii.expandByPoint(Gs),ii.expandByPoint(Hs)):(ii.expandByPoint(cs.min),ii.expandByPoint(cs.max))}ii.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)Ci.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(Ci));if(t)for(let a=0,r=t.length;a<r;a++){const l=t[a],o=this.morphTargetsRelative;for(let h=0,c=l.count;h<c;h++)Ci.fromBufferAttribute(l,h),o&&(On.fromBufferAttribute(e,h),Ci.add(On)),s=Math.max(s,n.distanceToSquared(Ci))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,a=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new yt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const l=[],o=[],h=new Uint8Array(n.count);for(let L=0;L<n.count;L++)l[L]=new k,o[L]=new k;const c=new k,u=new k,d=new k,f=new Ce,p=new Ce,M=new Ce,_=new k,v=new k;function m(L,C,D){h[L]=h[C]=h[D]=1,c.fromBufferAttribute(n,L),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,D),f.fromBufferAttribute(a,L),p.fromBufferAttribute(a,C),M.fromBufferAttribute(a,D),u.sub(c),d.sub(c),p.sub(f),M.sub(f);const I=1/(p.x*M.y-M.x*p.y);isFinite(I)&&(_.copy(u).multiplyScalar(M.y).addScaledVector(d,-p.y).multiplyScalar(I),v.copy(d).multiplyScalar(p.x).addScaledVector(u,-M.x).multiplyScalar(I),l[L].add(_),l[C].add(_),l[D].add(_),o[L].add(v),o[C].add(v),o[D].add(v))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let L=0,C=y.length;L<C;++L){const D=y[L],I=D.start,R=D.count;for(let U=I,N=Math.min(e.count,I+R);U<N;U+=3)m(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const S=new k,T=new k,b=new k,g=new k;function x(L){b.fromBufferAttribute(s,L),g.copy(b);const C=l[L];S.copy(C),S.sub(b.multiplyScalar(b.dot(C))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),T.crossVectors(g,C);const I=T.dot(o[L])<0?-1:1;r.setXYZW(L,S.x,S.y,S.z,I)}for(let L=0,C=n.count;L<C;++L)h[L]&&x(L);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new k,a=new k,r=new k,l=new k,o=new k,h=new k,c=new k,u=new k;if(e)for(let d=0,f=e.count;d<f;d+=3){const p=e.getX(d+0),M=e.getX(d+1),_=e.getX(d+2);s.fromBufferAttribute(t,p),a.fromBufferAttribute(t,M),r.fromBufferAttribute(t,_),c.subVectors(r,a),u.subVectors(s,a),c.cross(u),l.fromBufferAttribute(n,p),o.fromBufferAttribute(n,M),h.fromBufferAttribute(n,_),l.add(c),o.add(c),h.add(c),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(M,o.x,o.y,o.z),n.setXYZ(_,h.x,h.y,h.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),c.subVectors(r,a),u.subVectors(s,a),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ci.fromBufferAttribute(e,t),Ci.normalize(),e.setXYZ(t,Ci.x,Ci.y,Ci.z)}toNonIndexed(){function e(l,o){const h=l.array,c=l.itemSize,u=l.normalized,d=new h.constructor(o.length*c);let f=0,p=0;for(let M=0,_=o.length;M<_;M++){l.isInterleavedBufferAttribute?f=o[M]*l.data.stride+l.offset:f=o[M]*c;for(let v=0;v<c;v++)d[p++]=h[f++]}return new yt(d,c,u)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new It,n=this.index.array,s=this.attributes;for(const l in s){const o=s[l],h=e(o,n);t.setAttribute(l,h)}const a=this.morphAttributes;for(const l in a){const o=[],h=a[l];for(let c=0,u=h.length;c<u;c++){const d=h[c],f=e(d,n);o.push(f)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let l=0,o=r.length;l<o;l++){const h=r[l];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const o=this.parameters;for(const h in o)o[h]!==void 0&&(e[h]=o[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const o in n){const h=n[o];e.data.attributes[o]=h.toJSON(e.data)}const s={};let a=!1;for(const o in this.morphAttributes){const h=this.morphAttributes[o],c=[];for(let u=0,d=h.length;u<d;u++){const f=h[u];c.push(f.toJSON(e.data))}c.length>0&&(s[o]=c,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const h in s){const c=s[h];this.setAttribute(h,c.clone(t))}const a=e.morphAttributes;for(const h in a){const c=[],u=a[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let h=0,c=r.length;h<c;h++){const u=r[h];this.addGroup(u.start,u.count,u.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sr=new k,Tf=new k,wf=new We;class nn{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Sr.subVectors(n,t).cross(Tf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Sr),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||wf.getNormalMatrix(e),s=this.coplanarPoint(Sr).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Ef=0;class Cn extends xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=jn(),this.name="",this.type="Material",this.blending=Mn,this.side=yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gh,this.blendDst=vh,this.blendEquation=Wn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Id,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const l in a){const o=a[l];delete o.metadata,r.push(o)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new nn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Bi=new k,br=new k,Vs=new k,Ws=new k;class Ha{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){br.copy(e).add(t).multiplyScalar(.5),Vs.copy(t).sub(e).normalize(),Ws.copy(this.origin).sub(br);const a=e.distanceTo(t)*.5,r=-this.direction.dot(Vs),l=Ws.dot(this.direction),o=-Ws.dot(Vs),h=Ws.lengthSq(),c=Math.abs(1-r*r);let u,d,f,p;if(c>0)if(u=r*o-l,d=r*l-o,p=a*c,u>=0)if(d>=-p)if(d<=p){const M=1/c;u*=M,d*=M,f=u*(u+r*d+2*l)+d*(r*u+d+2*o)+h}else d=a,u=Math.max(0,-(r*d+l)),f=-u*u+d*(d+2*o)+h;else d=-a,u=Math.max(0,-(r*d+l)),f=-u*u+d*(d+2*o)+h;else d<=-p?(u=Math.max(0,-(-r*a+l)),d=u>0?-a:Math.min(Math.max(-a,-o),a),f=-u*u+d*(d+2*o)+h):d<=p?(u=0,d=Math.min(Math.max(-a,-o),a),f=d*(d+2*o)+h):(u=Math.max(0,-(r*a+l)),d=u>0?a:Math.min(Math.max(-a,-o),a),f=-u*u+d*(d+2*o)+h);else d=r>0?-a:a,u=Math.max(0,-(r*d+l)),f=-u*u+d*(d+2*o)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(br).addScaledVector(Vs,d),f}intersectSphere(e,t){if(e.radius<0)return null;Bi.subVectors(e.center,this.origin);const n=Bi.dot(this.direction),s=Bi.dot(Bi)-n*n,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),l=n-r,o=n+r;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,l,o;const h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(n=(e.min.x-d.x)*h,s=(e.max.x-d.x)*h):(n=(e.max.x-d.x)*h,s=(e.min.x-d.x)*h),c>=0?(a=(e.min.y-d.y)*c,r=(e.max.y-d.y)*c):(a=(e.max.y-d.y)*c,r=(e.min.y-d.y)*c),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),u>=0?(l=(e.min.z-d.z)*u,o=(e.max.z-d.z)*u):(l=(e.max.z-d.z)*u,o=(e.min.z-d.z)*u),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,n,s,a){const r=this.origin,l=this.direction,o=l.x,h=l.y,c=l.z,u=e.x-r.x,d=e.y-r.y,f=e.z-r.z,p=t.x-r.x,M=t.y-r.y,_=t.z-r.z,v=n.x-r.x,m=n.y-r.y,y=n.z-r.z,S=Math.abs(o),T=Math.abs(h),b=Math.abs(c);let g,x,L,C,D,I,R,U,N,H,B,$;if(S>=T&&S>=b?(L=o,I=u,N=p,$=v,o>=0?(g=h,x=c,C=d,D=f,R=M,U=_,H=m,B=y):(g=c,x=h,C=f,D=d,R=_,U=M,H=y,B=m)):T>=b?(L=h,I=d,N=M,$=m,h>=0?(g=c,x=o,C=f,D=u,R=_,U=p,H=y,B=v):(g=o,x=c,C=u,D=f,R=p,U=_,H=v,B=y)):(L=c,I=f,N=_,$=y,c>=0?(g=o,x=h,C=u,D=d,R=p,U=M,H=v,B=m):(g=h,x=o,C=d,D=u,R=M,U=p,H=m,B=v)),L===0)return null;const W=g/L,K=x/L,le=1/L,he=C-W*I,Ue=D-K*I,Q=R-W*N,ue=U-K*N,xe=H-W*$,Ie=B-K*$,z=xe*ue-Ie*Q,ee=he*Ie-Ue*xe,Te=Q*Ue-ue*he;if(s){if(z<0||ee<0||Te<0)return null}else if((z<0||ee<0||Te<0)&&(z>0||ee>0||Te>0))return null;const we=z+ee+Te;if(we===0)return null;const Fe=le*(z*I+ee*N+Te*$);return(we>0?Fe<0:Fe>0)?null:this.at(Fe/we,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class jo extends Cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const sc=new st,pn=new Ha,Xs=new En,ac=new k,qs=new k,Ys=new k,$s=new k,rc=new k,oc=new k,lc=new k,Ks=new Ce,Zs=new Ce,Js=new Ce,xr=new pt,Qs=new pt,cc=new k,js=new k;class lt extends Kt{constructor(e=new It,t=new jo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const l=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const s=this.geometry,a=s.attributes[e],r=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(a,t);const o=this.morphTargetInfluences;if(r&&o){Qs.setScalar(0);for(let h=0,c=r.length;h<c;h++){const u=o[h];u!==0&&(xr.fromBufferAttribute(r[h],t),l?Qs.addScaledVector(xr,u):Qs.addScaledVector(xr.sub(n),u))}n.add(Qs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xs.copy(n.boundingSphere),Xs.applyMatrix4(a),pn.copy(e.ray).recast(e.near),!(Xs.containsPoint(pn.origin)===!1&&(pn.intersectSphere(Xs,ac)===null||pn.origin.distanceToSquared(ac)>(e.far-e.near)**2))&&(sc.copy(a).invert(),pn.copy(e.ray).applyMatrix4(sc),!(n.boundingBox!==null&&pn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,pn)))}_computeIntersections(e,t,n){let s;const a=this.geometry,r=this.material,l=a.index,o=a.attributes.position,h=a.attributes.uv,c=a.attributes.uv1,u=a.attributes.normal,d=a.groups,f=a.drawRange;if(l!==null)if(Array.isArray(r))for(let p=0,M=d.length;p<M;p++){const _=d[p],v=r[_.materialIndex],m=Math.max(_.start,f.start),y=Math.min(l.count,Math.min(_.start+_.count,f.start+f.count));for(let S=m,T=y;S<T;S+=3){const b=l.getX(S),g=l.getX(S+1),x=l.getX(S+2);s=ea(this,v,e,n,h,c,u,b,g,x),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let _=p,v=M;_<v;_+=3){const m=l.getX(_),y=l.getX(_+1),S=l.getX(_+2);s=ea(this,r,e,n,h,c,u,m,y,S),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(r))for(let p=0,M=d.length;p<M;p++){const _=d[p],v=r[_.materialIndex],m=Math.max(_.start,f.start),y=Math.min(o.count,Math.min(_.start+_.count,f.start+f.count));for(let S=m,T=y;S<T;S+=3){const b=S,g=S+1,x=S+2;s=ea(this,v,e,n,h,c,u,b,g,x),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let _=p,v=M;_<v;_+=3){const m=_,y=_+1,S=_+2;s=ea(this,r,e,n,h,c,u,m,y,S),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}}}function Cf(i,e,t,n,s,a,r,l){let o;if(e.side===jt?o=n.intersectTriangle(r,a,s,!0,l):o=n.intersectTriangle(s,a,r,e.side===yn,l),o===null)return null;js.copy(l),js.applyMatrix4(i.matrixWorld);const h=t.ray.origin.distanceTo(js);return h<t.near||h>t.far?null:{distance:h,point:js.clone(),object:i}}function ea(i,e,t,n,s,a,r,l,o,h){i.getVertexAttribute("position",l,qs),i.getVertexAttribute("position",o,Ys),i.getVertexAttribute("position",h,$s);const c=Cf(i,e,t,n,qs,Ys,$s,cc);if(c){const u=new k;sn.getBarycoord(cc,qs,Ys,$s,u),s&&(i.getVertexAttribute("uv",l,Ks),i.getVertexAttribute("uv",o,Zs),i.getVertexAttribute("uv",h,Js),c.uv=new Ce().addScaledVector(Ks,u.x).addScaledVector(Zs,u.y).addScaledVector(Js,u.z)),a&&(i.getVertexAttribute("uv1",l,Ks),i.getVertexAttribute("uv1",o,Zs),i.getVertexAttribute("uv1",h,Js),c.uv1=new Ce().addScaledVector(Ks,u.x).addScaledVector(Zs,u.y).addScaledVector(Js,u.z)),r&&(i.getVertexAttribute("normal",l,rc),i.getVertexAttribute("normal",o,oc),i.getVertexAttribute("normal",h,lc),c.normal=new k().addScaledVector(rc,u.x).addScaledVector(oc,u.y).addScaledVector(lc,u.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const d={a:l,b:o,c:h,normal:new k,materialIndex:0};sn.getNormal(qs,Ys,$s,d.normal),c.face=d,c.barycoord=u}return c}class kh extends Gt{constructor(e=null,t=1,n=1,s,a,r,l,o,h=Et,c=Et,u,d){super(null,r,l,o,h,c,s,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class it extends yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Bn=new st,hc=new st,ta=[],uc=new wn,Af=new st,hs=new lt,us=new En;class Pf extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new it(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Af)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bn),uc.copy(e.boundingBox).applyMatrix4(Bn),this.boundingBox.union(uc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new En),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bn),us.copy(e.boundingSphere).applyMatrix4(Bn),this.boundingSphere.union(us)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=e*a+1;for(let l=0;l<n.length;l++)n[l]=s[r+l]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(hs.geometry=this.geometry,hs.material=this.material,hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),us.copy(this.boundingSphere),us.applyMatrix4(n),e.ray.intersectsSphere(us)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Bn),hc.multiplyMatrices(n,Bn),hs.matrixWorld=hc,hs.raycast(e,ta);for(let r=0,l=ta.length;r<l;r++){const o=ta[r];o.instanceId=a,o.object=this,t.push(o)}ta.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new it(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new kh(new Float32Array(s*this.count),s,this.count,Wo,ni));const a=this.morphTexture.source.data.data;let r=0;for(let h=0;h<n.length;h++)r+=n[h];const l=this.geometry.morphTargetsRelative?1:1-r,o=s*e;return a[o]=l,a.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const mn=new En,Rf=new Ce(.5,.5),ia=new k;class Cs{constructor(e=new nn,t=new nn,n=new nn,s=new nn,a=new nn,r=new nn){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(a),l[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ti,n=!1){const s=this.planes,a=e.elements,r=a[0],l=a[1],o=a[2],h=a[3],c=a[4],u=a[5],d=a[6],f=a[7],p=a[8],M=a[9],_=a[10],v=a[11],m=a[12],y=a[13],S=a[14],T=a[15];if(s[0].setComponents(h-r,f-c,v-p,T-m).normalize(),s[1].setComponents(h+r,f+c,v+p,T+m).normalize(),s[2].setComponents(h+l,f+u,v+M,T+y).normalize(),s[3].setComponents(h-l,f-u,v-M,T-y).normalize(),n)s[4].setComponents(o,d,_,S).normalize(),s[5].setComponents(h-o,f-d,v-_,T-S).normalize();else if(s[4].setComponents(h-o,f-d,v-_,T-S).normalize(),t===Ti)s[5].setComponents(h+o,f+d,v+_,T+S).normalize();else if(t===ws)s[5].setComponents(o,d,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mn)}intersectsSprite(e){mn.center.set(0,0,0);const t=Rf.distanceTo(e.center);return mn.radius=.7071067811865476+t,mn.applyMatrix4(e.matrixWorld),this.intersectsSphere(mn)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ia.x=s.normal.x>0?e.max.x:e.min.x,ia.y=s.normal.y>0?e.max.y:e.min.y,ia.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ia)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const dc=new st;class el{constructor(){this.coordinateSystem=Ti,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const a=t[s];dc.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new Cs),n[s].setFromProjectionMatrix(dc,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Cs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new el().copy(this)}}class Lf extends Cn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ua=new k,Na=new k,fc=new st,ds=new Ha,na=new En,Tr=new k,pc=new k;class Df extends Kt{constructor(e=new It,t=new Lf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,a=t.count;s<a;s++)Ua.fromBufferAttribute(t,s-1),Na.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ua.distanceTo(Na);e.setAttribute("lineDistance",new ot(n,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(s),na.radius+=a,e.ray.intersectsSphere(na)===!1)return;fc.copy(s).invert(),ds.copy(e.ray).applyMatrix4(fc);const l=a/s.getMaxScaleOnAxis(),o=l*l,h=this.isLineSegments?2:1,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let M=f,_=p-1;M<_;M+=h){const v=c.getX(M),m=c.getX(M+1),y=sa(this,e,ds,o,v,m,M);y&&t.push(y)}if(this.isLineLoop){const M=c.getX(p-1),_=c.getX(f),v=sa(this,e,ds,o,M,_,p-1);v&&t.push(v)}}else{const f=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let M=f,_=p-1;M<_;M+=h){const v=sa(this,e,ds,o,M,M+1,M);v&&t.push(v)}if(this.isLineLoop){const M=sa(this,e,ds,o,p-1,f,p-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const l=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=a}}}}}function sa(i,e,t,n,s,a,r){const l=i.geometry.attributes.position;if(Ua.fromBufferAttribute(l,s),Na.fromBufferAttribute(l,a),t.distanceSqToSegment(Ua,Na,Tr,pc)>n)return;Tr.applyMatrix4(i.matrixWorld);const h=e.ray.origin.distanceTo(Tr);if(!(h<e.near||h>e.far))return{distance:h,point:pc.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const mc=new k,gc=new k;class If extends Df{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,a=t.count;s<a;s+=2)mc.fromBufferAttribute(t,s),gc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+mc.distanceTo(gc);e.setAttribute("lineDistance",new ot(n,1))}else Be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ff extends Cn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const vc=new st,To=new Ha,aa=new En,ra=new k;class tl extends Kt{constructor(e=new It,t=new Ff){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(s),aa.radius+=a,e.ray.intersectsSphere(aa)===!1)return;vc.copy(s).invert(),To.copy(e.ray).applyMatrix4(vc);const l=a/s.getMaxScaleOnAxis(),o=l*l,h=n.index,u=n.attributes.position;if(h!==null){const d=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let p=d,M=f;p<M;p++){const _=h.getX(p);ra.fromBufferAttribute(u,_),_c(ra,_,o,s,e,t,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let p=d,M=f;p<M;p++)ra.fromBufferAttribute(u,p),_c(ra,p,o,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const l=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=a}}}}}function _c(i,e,t,n,s,a,r){const l=To.distanceSqToPoint(i);if(l<t){const o=new k;To.closestPointToPoint(i,o),o.applyMatrix4(n);const h=s.ray.origin.distanceTo(o);if(h<s.near||h>s.far)return;a.push({distance:h,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class Oh extends Gt{constructor(e=[],t=on,n,s,a,r,l,o,h,c){super(e,t,n,s,a,r,l,o,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Va extends Gt{constructor(e,t,n,s,a,r,l,o,h){super(e,t,n,s,a,r,l,o,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Kn extends Gt{constructor(e,t,n=Ii,s,a,r,l=Et,o=Et,h,c=$i,u=1){if(c!==$i&&c!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,a,r,l,o,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Bh extends Kn{constructor(e,t=Ii,n=on,s,a,r=Et,l=Et,o,h=$i){const c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,t,n,s,a,r,l,o,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class zh extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Rs extends It{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const l=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const o=[],h=[],c=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,t,e,r,a,0),p("z","y","x",1,-1,n,t,-e,r,a,1),p("x","z","y",1,1,e,n,t,s,r,2),p("x","z","y",1,-1,e,n,-t,s,r,3),p("x","y","z",1,-1,e,t,n,s,a,4),p("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(o),this.setAttribute("position",new ot(h,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(u,2));function p(M,_,v,m,y,S,T,b,g,x,L){const C=S/g,D=T/x,I=S/2,R=T/2,U=b/2,N=g+1,H=x+1;let B=0,$=0;const W=new k;for(let K=0;K<H;K++){const le=K*D-R;for(let he=0;he<N;he++){const Ue=he*C-I;W[M]=Ue*m,W[_]=le*y,W[v]=U,h.push(W.x,W.y,W.z),W[M]=0,W[_]=0,W[v]=b>0?1:-1,c.push(W.x,W.y,W.z),u.push(he/g),u.push(1-K/x),B+=1}}for(let K=0;K<x;K++)for(let le=0;le<g;le++){const he=d+le+N*K,Ue=d+le+N*(K+1),Q=d+(le+1)+N*(K+1),ue=d+(le+1)+N*K;o.push(he,Ue,ue),o.push(Ue,Q,ue),$+=6}l.addGroup(f,$,L),f+=$,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class il extends It{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const a=[],r=[];l(s),h(n),c(),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(a.slice(),3)),this.setAttribute("uv",new ot(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(m){const y=new k,S=new k,T=new k;for(let b=0;b<t.length;b+=3)f(t[b+0],y),f(t[b+1],S),f(t[b+2],T),o(y,S,T,m)}function o(m,y,S,T){const b=T+1,g=[];for(let x=0;x<=b;x++){g[x]=[];const L=m.clone().lerp(S,x/b),C=y.clone().lerp(S,x/b),D=b-x;for(let I=0;I<=D;I++)I===0&&x===b?g[x][I]=L:g[x][I]=L.clone().lerp(C,I/D)}for(let x=0;x<b;x++)for(let L=0;L<2*(b-x)-1;L++){const C=Math.floor(L/2);L%2===0?(d(g[x][C+1]),d(g[x+1][C]),d(g[x][C])):(d(g[x][C+1]),d(g[x+1][C+1]),d(g[x+1][C]))}}function h(m){const y=new k;for(let S=0;S<a.length;S+=3)y.x=a[S+0],y.y=a[S+1],y.z=a[S+2],y.normalize().multiplyScalar(m),a[S+0]=y.x,a[S+1]=y.y,a[S+2]=y.z}function c(){const m=new k;for(let y=0;y<a.length;y+=3){m.x=a[y+0],m.y=a[y+1],m.z=a[y+2];const S=_(m)/2/Math.PI+.5,T=v(m)/Math.PI+.5;r.push(S,1-T)}p(),u()}function u(){for(let m=0;m<r.length;m+=6){const y=r[m+0],S=r[m+2],T=r[m+4],b=Math.max(y,S,T),g=Math.min(y,S,T);b>.9&&g<.1&&(y<.2&&(r[m+0]+=1),S<.2&&(r[m+2]+=1),T<.2&&(r[m+4]+=1))}}function d(m){a.push(m.x,m.y,m.z)}function f(m,y){const S=m*3;y.x=e[S+0],y.y=e[S+1],y.z=e[S+2]}function p(){const m=new k,y=new k,S=new k,T=new k,b=new Ce,g=new Ce,x=new Ce;for(let L=0,C=0;L<a.length;L+=9,C+=6){m.set(a[L+0],a[L+1],a[L+2]),y.set(a[L+3],a[L+4],a[L+5]),S.set(a[L+6],a[L+7],a[L+8]),b.set(r[C+0],r[C+1]),g.set(r[C+2],r[C+3]),x.set(r[C+4],r[C+5]),T.copy(m).add(y).add(S).divideScalar(3);const D=_(T);M(b,C+0,m,D),M(g,C+2,y,D),M(x,C+4,S,D)}}function M(m,y,S,T){T<0&&m.x===1&&(r[y]=m.x-1),S.x===0&&S.z===0&&(r[y]=T/2/Math.PI+.5)}function _(m){return Math.atan2(m.z,-m.x)}function v(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new il(e.vertices,e.indices,e.radius,e.detail)}}class Uf{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Be("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),a+=n.distanceTo(s),t.push(a),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const a=n.length;let r;t?r=t:r=e*n[a-1];let l=0,o=a-1,h;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),h=n[s]-r,h<0)l=s+1;else if(h>0)o=s-1;else{o=s;break}if(s=o,n[s]===r)return s/(a-1);const c=n[s],d=n[s+1]-c,f=(r-c)/d;return(s+f)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),l=this.getPoint(a),o=t||(r.isVector2?new Ce:new k);return o.copy(l).sub(r).normalize(),o}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new k,s=[],a=[],r=[],l=new k,o=new st;for(let f=0;f<=e;f++){const p=f/e;s[f]=this.getTangentAt(p,new k)}a[0]=new k,r[0]=new k;let h=Number.MAX_VALUE;const c=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),d<=h&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],l),r[0].crossVectors(s[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),l.crossVectors(s[f-1],s[f]),l.length()>Number.EPSILON){l.normalize();const p=Math.acos(Ze(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(o.makeRotationAxis(l,p))}r[f].crossVectors(s[f],a[f])}if(t===!0){let f=Math.acos(Ze(a[0].dot(a[e]),-1,1));f/=e,s[0].dot(l.crossVectors(a[0],a[e]))>0&&(f=-f);for(let p=1;p<=e;p++)a[p].applyMatrix4(o.makeRotationAxis(s[p],f*p)),r[p].crossVectors(s[p],a[p])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}function nl(){let i=0,e=0,t=0,n=0;function s(a,r,l,o){i=a,e=l,t=-3*a+3*r-2*l-o,n=2*a-2*r+l+o}return{initCatmullRom:function(a,r,l,o,h){s(r,l,h*(l-a),h*(o-r))},initNonuniformCatmullRom:function(a,r,l,o,h,c,u){let d=(r-a)/h-(l-a)/(h+c)+(l-r)/c,f=(l-r)/c-(o-r)/(c+u)+(o-l)/u;d*=c,f*=c,s(r,l,d,f)},calc:function(a){const r=a*a,l=r*a;return i+e*a+t*r+n*l}}}const Mc=new k,yc=new k,wr=new nl,Er=new nl,Cr=new nl;class Nf extends Uf{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){const n=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e;let l=Math.floor(r),o=r-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/a)+1)*a:o===0&&l===a-1&&(l=a-2,o=1);let h,c;this.closed||l>0?h=s[(l-1)%a]:(yc.subVectors(s[0],s[1]).add(s[0]),h=yc);const u=s[l%a],d=s[(l+1)%a];if(this.closed||l+2<a?c=s[(l+2)%a]:(Mc.subVectors(s[a-1],s[a-2]).add(s[a-1]),c=Mc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(h.distanceToSquared(u),f),M=Math.pow(u.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(c),f);M<1e-4&&(M=1),p<1e-4&&(p=M),_<1e-4&&(_=M),wr.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,p,M,_),Er.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,p,M,_),Cr.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,p,M,_)}else this.curveType==="catmullrom"&&(wr.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),Er.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),Cr.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return n.set(wr.calc(o),Er.calc(o),Cr.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class sl extends il{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new sl(e.radius,e.detail)}}class al extends It{constructor(e=[new Ce(0,-.5),new Ce(.5,0),new Ce(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ze(s,0,Math.PI*2);const a=[],r=[],l=[],o=[],h=[],c=1/t,u=new k,d=new Ce,f=new k,p=new k,M=new k;let _=0,v=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:_=e[m+1].x-e[m].x,v=e[m+1].y-e[m].y,f.x=v*1,f.y=-_,f.z=v*0,M.copy(f),f.normalize(),o.push(f.x,f.y,f.z);break;case e.length-1:M.normalize(),o.push(M.x,M.y,M.z);break;default:_=e[m+1].x-e[m].x,v=e[m+1].y-e[m].y,f.x=v*1,f.y=-_,f.z=v*0,p.copy(f),f.x+=M.x,f.y+=M.y,f.z+=M.z,f.normalize(),o.push(f.x,f.y,f.z),M.copy(p)}for(let m=0;m<=t;m++){const y=n+m*c*s,S=Math.sin(y),T=Math.cos(y);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*S,u.y=e[b].y,u.z=e[b].x*T,r.push(u.x,u.y,u.z),d.x=m/t,d.y=b/(e.length-1),l.push(d.x,d.y);const g=o[3*b+0]*S,x=o[3*b+1],L=o[3*b+0]*T;h.push(g,x,L)}}for(let m=0;m<t;m++)for(let y=0;y<e.length-1;y++){const S=y+m*e.length,T=S,b=S+e.length,g=S+e.length+1,x=S+1;a.push(T,b,x),a.push(g,x,b)}this.setIndex(a),this.setAttribute("position",new ot(r,3)),this.setAttribute("uv",new ot(l,2)),this.setAttribute("normal",new ot(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new al(e.points,e.segments,e.phiStart,e.phiLength)}}class pi extends It{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const a=e/2,r=t/2,l=Math.floor(n),o=Math.floor(s),h=l+1,c=o+1,u=e/l,d=t/o,f=[],p=[],M=[],_=[];for(let v=0;v<c;v++){const m=v*d-r;for(let y=0;y<h;y++){const S=y*u-a;p.push(S,-m,0),M.push(0,0,1),_.push(y/l),_.push(1-v/o)}}for(let v=0;v<o;v++)for(let m=0;m<l;m++){const y=m+h*v,S=m+h*(v+1),T=m+1+h*(v+1),b=m+1+h*v;f.push(y,S,b),f.push(S,T,b)}this.setIndex(f),this.setAttribute("position",new ot(p,3)),this.setAttribute("normal",new ot(M,3)),this.setAttribute("uv",new ot(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pi(e.width,e.height,e.widthSegments,e.heightSegments)}}class rl extends It{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,r=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const o=Math.min(r+l,Math.PI);let h=0;const c=[],u=new k,d=new k,f=[],p=[],M=[],_=[];for(let v=0;v<=n;v++){const m=[],y=v/n,S=r+y*l,T=e*Math.cos(S),b=Math.sqrt(e*e-T*T);let g=0;v===0&&r===0?g=.5/t:v===n&&o===Math.PI&&(g=-.5/t);for(let x=0;x<=t;x++){const L=x/t,C=s+L*a;u.x=-b*Math.cos(C),u.y=T,u.z=b*Math.sin(C),p.push(u.x,u.y,u.z),d.copy(u).normalize(),M.push(d.x,d.y,d.z),_.push(L+g,1-y),m.push(h++)}c.push(m)}for(let v=0;v<n;v++)for(let m=0;m<t;m++){const y=c[v][m+1],S=c[v][m],T=c[v+1][m],b=c[v+1][m+1];(v!==0||r>0)&&f.push(y,S,b),(v!==n-1||o<Math.PI)&&f.push(S,T,b)}this.setIndex(f),this.setAttribute("position",new ot(p,3)),this.setAttribute("normal",new ot(M,3)),this.setAttribute("uv",new ot(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Zn(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Sc(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Sc(s[0])){const a=[];for(let r=0,l=s.length;r<l;r++)a[r]=s[r].clone();e[t][n]=a}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Jt(i){const e={};for(let t=0;t<i.length;t++){const n=Zn(i[t]);for(const s in n)e[s]=n[s]}return e}function Sc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function kf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Gh(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const As={clone:Zn,merge:Jt};var Of=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ct extends Cn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Of,this.fragmentShader=Bf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zn(e.uniforms),this.uniformsGroups=kf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new He().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new We().fromArray(s.value);break;case"m4":this.uniforms[n].value=new st().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Hh extends ct{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class wa extends Cn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xo,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class zf extends Cn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Gf extends Cn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ol extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Hf extends ol{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ar=new st,bc=new k,xc=new k;class Vh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=Qt,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;bc.setFromMatrixPosition(e.matrixWorld),t.position.copy(bc),xc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ar.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ar,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,l=s?s.w/a.y:1,o=s?s.x/a.x:0,h=s?s.y/a.y:0;e.coordinateSystem===ws||e.reversedDepth?t.set(.5*r,0,0,.5*r+o,0,.5*l,0,.5*l+h,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+o,0,.5*l,0,.5*l+h,0,0,.5,.5,0,0,0,1),t.multiply(Ar)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const oa=new k,la=new Tn,Ai=new k;class Wh extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(oa,la,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,la,Ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(oa,la,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,la,Ai.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const en=new k,Tc=new Ce,wc=new Ce;class di extends Wh{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(_s*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Es*2*Math.atan(Math.tan(_s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){en.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(en.x,en.y).multiplyScalar(-e/en.z),en.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(en.x,en.y).multiplyScalar(-e/en.z)}getViewSize(e,t){return this.getViewBounds(e,Tc,wc),t.subVectors(wc,Tc)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(_s*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const o=r.fullWidth,h=r.fullHeight;a+=r.offsetX*s/o,t-=r.offsetY*n/h,s*=r.width/o,n*=r.height/h}const l=this.filmOffset;l!==0&&(a+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Vf extends Vh{constructor(){super(new di(90,1,.5,500)),this.isPointLightShadow=!0}}class Wf extends ol{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Vf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Wa extends Wh{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-e,r=n+e,l=s+t,o=s-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,r=a+h*this.view.width,l-=c*this.view.offsetY,o=l-c*this.view.height}this.projectionMatrix.makeOrthographic(a,r,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Xf extends Vh{constructor(){super(new Wa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class qf extends ol{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new Xf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class rn extends It{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const zn=-90,Gn=1;class ll extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new di(zn,Gn,e,t);s.layers=this.layers,this.add(s);const a=new di(zn,Gn,e,t);a.layers=this.layers,this.add(a);const r=new di(zn,Gn,e,t);r.layers=this.layers,this.add(r);const l=new di(zn,Gn,e,t);l.layers=this.layers,this.add(l);const o=new di(zn,Gn,e,t);o.layers=this.layers,this.add(o);const h=new di(zn,Gn,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,l,o]=t;for(const h of t)this.remove(h);if(e===Ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,l,o,h,c]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Yf extends di{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class $f{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Kf.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Kf(){this._document.hidden===!1&&this.reset()}const Ec=new st;class Zf{constructor(e,t,n=0,s=1/0){this.ray=new Ha(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Jo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):nt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ec.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ec),this}intersectObject(e,t=!0,n=[]){return wo(e,this,n,t),n.sort(Cc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,a=e.length;s<a;s++)wo(e[s],this,n,t);return n.sort(Cc),n}}function Cc(i,e){return i.distance-e.distance}function wo(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const a=i.children;for(let r=0,l=a.length;r<l;r++)wo(a[r],e,t,!0)}}function Ac(i,e,t,n){const s=Jf(n);switch(t){case Th:return i*e;case Wo:return i*e/s.components*s.byteLength;case Xo:return i*e/s.components*s.byteLength;case bn:return i*e*2/s.components*s.byteLength;case qo:return i*e*2/s.components*s.byteLength;case wh:return i*e*3/s.components*s.byteLength;case xi:return i*e*4/s.components*s.byteLength;case Yo:return i*e*4/s.components*s.byteLength;case Sa:case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xa:case Ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yr:case Kr:return Math.max(i,16)*Math.max(e,8)/4;case qr:case $r:return Math.max(i,8)*Math.max(e,8)/2;case Zr:case Jr:case jr:case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qr:case Pa:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case no:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case so:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ao:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ro:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case oo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case lo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case co:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ho:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case uo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case fo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case po:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case mo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case go:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case vo:case _o:case Mo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case yo:case So:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ra:case bo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jf(i){switch(i){case Qt:case yh:return{byteLength:1,components:1};case Ts:case Sh:case Yt:return{byteLength:2,components:1};case Ho:case Vo:return{byteLength:2,components:4};case Ii:case Go:case ni:return{byteLength:4,components:1};case bh:case xh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fo}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Xh(){let i=null,e=!1,t=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Qf(i){const e=new WeakMap;function t(o,h){const c=o.array,u=o.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,h,c){const u=h.array,d=h.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){const M=d[f],_=d[p];_.start<=M.start+M.count+1?M.count=Math.max(M.count,_.start+_.count-M.start):(++f,d[f]=_)}d.length=f+1;for(let p=0,M=d.length;p<M;p++){const _=d[p];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(o,h){return o.start-h.start}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const h=e.get(o);h&&(i.deleteBuffer(h.buffer),e.delete(o))}function l(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,h));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,h),c.version=o.version}}return{get:a,remove:r,update:l}}var jf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ep=`#ifdef USE_ALPHAHASH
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
#endif`,tp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ip=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ap=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,rp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,op=`#ifdef USE_BATCHING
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
#endif`,lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,up=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dp=`#ifdef USE_IRIDESCENCE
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
#endif`,fp=`#ifdef USE_BUMPMAP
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
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bp=`#define PI 3.141592653589793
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
} // validated`,xp=`vec3 transformedNormal = objectNormal;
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
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fp=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Np=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Op=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,zp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Wp=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kp=`PhysicalMaterial material;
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
#endif`,Zp=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Jp=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Qp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,jp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,em=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,im=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,om=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lm=`#if defined( USE_POINTS_UV )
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
#endif`,cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,um=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dm=`#if defined( USE_MORPHCOLORS )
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
#endif`,fm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pm=`#ifdef USE_MORPHTARGETS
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
#endif`,mm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sm=`#ifdef USE_NORMALMAP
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
#endif`,bm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,km=`float getShadowMask() {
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
}`,Om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gm=`#ifdef USE_SKINNING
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
#endif`,Hm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qm=`#ifdef USE_TRANSMISSION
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
#endif`,Ym=`#ifdef USE_TRANSMISSION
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
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jm=`uniform sampler2D t2D;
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
}`,e0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s0=`#include <common>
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
}`,a0=`#if DEPTH_PACKING == 3200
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
}`,r0=`#define DISTANCE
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
}`,o0=`#define DISTANCE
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
}`,l0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h0=`uniform float scale;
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
}`,u0=`uniform vec3 diffuse;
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
}`,d0=`#include <common>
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
}`,f0=`uniform vec3 diffuse;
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
}`,p0=`#define LAMBERT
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
}`,m0=`#define LAMBERT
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
}`,g0=`#define MATCAP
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
}`,v0=`#define MATCAP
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
}`,_0=`#define NORMAL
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
}`,M0=`#define NORMAL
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
}`,y0=`#define PHONG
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
}`,S0=`#define PHONG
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
}`,b0=`#define STANDARD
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
}`,x0=`#define STANDARD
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
}`,T0=`#define TOON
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
}`,w0=`#define TOON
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
}`,E0=`uniform float size;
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
}`,C0=`uniform vec3 diffuse;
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
}`,A0=`#include <common>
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
}`,P0=`uniform vec3 color;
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
}`,R0=`uniform float rotation;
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
}`,L0=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:jf,alphahash_pars_fragment:ep,alphamap_fragment:tp,alphamap_pars_fragment:ip,alphatest_fragment:np,alphatest_pars_fragment:sp,aomap_fragment:ap,aomap_pars_fragment:rp,batching_pars_vertex:op,batching_vertex:lp,begin_vertex:cp,beginnormal_vertex:hp,bsdfs:up,iridescence_fragment:dp,bumpmap_pars_fragment:fp,clipping_planes_fragment:pp,clipping_planes_pars_fragment:mp,clipping_planes_pars_vertex:gp,clipping_planes_vertex:vp,color_fragment:_p,color_pars_fragment:Mp,color_pars_vertex:yp,color_vertex:Sp,common:bp,defaultnormal_vertex:xp,displacementmap_pars_vertex:Tp,displacementmap_vertex:wp,emissivemap_fragment:Ep,emissivemap_pars_fragment:Cp,colorspace_fragment:Ap,colorspace_pars_fragment:Pp,envmap_fragment:Rp,envmap_common_pars_fragment:Lp,envmap_pars_fragment:Dp,envmap_pars_vertex:Ip,envmap_physical_pars_fragment:Wp,envmap_vertex:Fp,fog_vertex:Up,fog_pars_vertex:Np,fog_fragment:kp,fog_pars_fragment:Op,gradientmap_pars_fragment:Bp,lightmap_pars_fragment:zp,lights_lambert_fragment:Gp,lights_lambert_pars_fragment:Hp,lights_pars_begin:Vp,lights_toon_fragment:Xp,lights_toon_pars_fragment:qp,lights_phong_fragment:Yp,lights_phong_pars_fragment:$p,lights_physical_fragment:Kp,lights_physical_pars_fragment:Zp,lights_fragment_begin:Jp,lights_fragment_maps:Qp,lights_fragment_end:jp,lightprobes_pars_fragment:em,logdepthbuf_fragment:tm,logdepthbuf_pars_fragment:im,logdepthbuf_pars_vertex:nm,logdepthbuf_vertex:sm,map_fragment:am,map_pars_fragment:rm,map_particle_fragment:om,map_particle_pars_fragment:lm,metalnessmap_fragment:cm,metalnessmap_pars_fragment:hm,morphinstance_vertex:um,morphcolor_vertex:dm,morphnormal_vertex:fm,morphtarget_pars_vertex:pm,morphtarget_vertex:mm,normal_fragment_begin:gm,normal_fragment_maps:vm,normal_pars_fragment:_m,normal_pars_vertex:Mm,normal_vertex:ym,normalmap_pars_fragment:Sm,clearcoat_normal_fragment_begin:bm,clearcoat_normal_fragment_maps:xm,clearcoat_pars_fragment:Tm,iridescence_pars_fragment:wm,opaque_fragment:Em,packing:Cm,premultiplied_alpha_fragment:Am,project_vertex:Pm,dithering_fragment:Rm,dithering_pars_fragment:Lm,roughnessmap_fragment:Dm,roughnessmap_pars_fragment:Im,shadowmap_pars_fragment:Fm,shadowmap_pars_vertex:Um,shadowmap_vertex:Nm,shadowmask_pars_fragment:km,skinbase_vertex:Om,skinning_pars_vertex:Bm,skinning_vertex:zm,skinnormal_vertex:Gm,specularmap_fragment:Hm,specularmap_pars_fragment:Vm,tonemapping_fragment:Wm,tonemapping_pars_fragment:Xm,transmission_fragment:qm,transmission_pars_fragment:Ym,uv_pars_fragment:$m,uv_pars_vertex:Km,uv_vertex:Zm,worldpos_vertex:Jm,background_vert:Qm,background_frag:jm,backgroundCube_vert:e0,backgroundCube_frag:t0,cube_vert:i0,cube_frag:n0,depth_vert:s0,depth_frag:a0,distance_vert:r0,distance_frag:o0,equirect_vert:l0,equirect_frag:c0,linedashed_vert:h0,linedashed_frag:u0,meshbasic_vert:d0,meshbasic_frag:f0,meshlambert_vert:p0,meshlambert_frag:m0,meshmatcap_vert:g0,meshmatcap_frag:v0,meshnormal_vert:_0,meshnormal_frag:M0,meshphong_vert:y0,meshphong_frag:S0,meshphysical_vert:b0,meshphysical_frag:x0,meshtoon_vert:T0,meshtoon_frag:w0,points_vert:E0,points_frag:C0,shadow_vert:A0,shadow_frag:P0,sprite_vert:R0,sprite_frag:L0};class cl extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Oh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rs(5,5,5),a=new ct({name:"CubemapFromEquirect",uniforms:Zn(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:_n});a.uniforms.tEquirect.value=t;const r=new lt(s,a),l=t.minFilter;return t.minFilter===Yn&&(t.minFilter=Dt),new ll(1,10,this).update(e,r),t.minFilter=l,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}}class qh{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ll(1,10,null),this._boxMesh=new lt(new Rs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===on||e.mapping===Sn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=e,a.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function ka(i,e,t){return new cl(i,{minFilter:Yn,generateMipmaps:e,type:Yt,colorSpace:La,depthBuffer:t})}function es(i,e,t){return new ct({name:i,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:jt,blending:_n,depthTest:!1,depthWrite:!1})}function Pc(i){return es(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rc(i){return es(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const D0=256,Lc=256,I0=512;class F0{constructor(e){this._cubeMapGenerator=new qh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const s=t*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(Fa(6/a),16),D0),l=Math.min(2*r,Lc),o=2/l,h=2/r,c=Math.max(Math.sqrt(Math.max(a*a-h*h/3-o*o/6,0)),.25*h);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=ka(r,!1,!1),n.texture.minFilter=Dt);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=U0());const d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(c*c),d.level.value=Math.log2(u.width/l),d.sourceSize.value=l,d.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===on||e.mapping===Sn?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(Fa(s),Lc),I0);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ka(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function U0(){return es("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const Se={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Li={basic:{uniforms:Jt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Jt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Jt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Jt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Jt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new He(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Jt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Jt([Se.points,Se.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Jt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Jt([Se.common,Se.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Jt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Jt([Se.sprite,Se.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:Jt([Se.common,Se.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:Jt([Se.lights,Se.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Li.physical={uniforms:Jt([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const ca={r:0,b:0,g:0},N0=new st,Yh=new We;Yh.set(-1,0,0,0,1,0,0,0,1);function k0(i,e,t,n,s,a){const r=new He(0);let l=s===!0?0:1,o,h,c=null,u=0,d=null,f=new WeakMap,p=null;function M(T){let b=T.isScene===!0?T.background:null;if(b&&b.isTexture){const g=b.mapping;(g===on||g===Sn||g===Ma||g===ya)&&T.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=_(T):b=e.get(b)}return b}function _(T){const b=T.background;let g=f.get(T);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(T,g));const x=T.backgroundBlurriness;if(g.texture!==b||g.version!==b.pmremVersion||g.blurriness!==x){const L=b.image;if(!(L&&(b.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new F0(i)),g.renderTarget=p.fromTexture(b,x,g.renderTarget),g.texture!==b&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),b.addEventListener("dispose",g.onTextureDispose),g.texture=b),g.version=b.pmremVersion,g.blurriness=x}return g.renderTarget.texture}function v(T){let b=!1;const g=M(T);g===null?y(r,l):g&&g.isColor&&(y(g,1),b=!0);const x=i.xr.getEnvironmentBlendMode();x==="additive"?t.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,b){const g=M(b);g&&g.isCubeTexture?(h===void 0&&(h=new lt(new Rs(1,1,1),new ct({name:"BackgroundCubeMaterial",uniforms:Zn(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(x,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=g,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(N0.makeRotationFromEuler(b.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Yh),h.material.toneMapped=et.getTransfer(g.colorSpace)!==rt,(c!==g||u!==g.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,c=g,u=g.version,d=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(o===void 0&&(o=new lt(new pi(2,2),new ct({name:"BackgroundMaterial",uniforms:Zn(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=g,o.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,o.material.toneMapped=et.getTransfer(g.colorSpace)!==rt,g.matrixAutoUpdate===!0&&g.updateMatrix(),o.material.uniforms.uvTransform.value.copy(g.matrix),(c!==g||u!==g.version||d!==i.toneMapping)&&(o.material.needsUpdate=!0,c=g,u=g.version,d=i.toneMapping),o.layers.enableAll(),T.unshift(o,o.geometry,o.material,0,0,null))}function y(T,b){T.getRGB(ca,Gh(i)),t.buffers.color.setClear(ca.r,ca.g,ca.b,b,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return r},setClearColor:function(T,b=1){r.set(T),l=b,y(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,y(r,l)},render:v,addToRenderList:m,dispose:S}}function O0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let a=s,r=!1;function l(D,I,R,U,N){let H=!1;const B=u(D,U,R,I);a!==B&&(a=B,h(a.object)),H=f(D,U,R,N),H&&p(D,U,R,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,S(D,I,R,U),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function o(){return i.createVertexArray()}function h(D){return i.bindVertexArray(D)}function c(D){return i.deleteVertexArray(D)}function u(D,I,R,U){const N=U.wireframe===!0;let H=n[I.id];H===void 0&&(H={},n[I.id]=H);const B=D.isInstancedMesh===!0?D.id:0;let $=H[B];$===void 0&&($={},H[B]=$);let W=$[R.id];W===void 0&&(W={},$[R.id]=W);let K=W[N];return K===void 0&&(K=d(o()),W[N]=K),K}function d(D){const I=[],R=[],U=[];for(let N=0;N<t;N++)I[N]=0,R[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:R,attributeDivisors:U,object:D,attributes:{},index:null}}function f(D,I,R,U){const N=a.attributes,H=I.attributes;let B=0;const $=R.getAttributes();for(const W in $)if($[W].location>=0){const le=N[W];let he=H[W];if(he===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(he=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(he=D.instanceColor)),le===void 0||le.attribute!==he||he&&le.data!==he.data)return!0;B++}return a.attributesNum!==B||a.index!==U}function p(D,I,R,U){const N={},H=I.attributes;let B=0;const $=R.getAttributes();for(const W in $)if($[W].location>=0){let le=H[W];le===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(le=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(le=D.instanceColor));const he={};he.attribute=le,le&&le.data&&(he.data=le.data),N[W]=he,B++}a.attributes=N,a.attributesNum=B,a.index=U}function M(){const D=a.newAttributes;for(let I=0,R=D.length;I<R;I++)D[I]=0}function _(D){v(D,0)}function v(D,I){const R=a.newAttributes,U=a.enabledAttributes,N=a.attributeDivisors;R[D]=1,U[D]===0&&(i.enableVertexAttribArray(D),U[D]=1),N[D]!==I&&(i.vertexAttribDivisor(D,I),N[D]=I)}function m(){const D=a.newAttributes,I=a.enabledAttributes;for(let R=0,U=I.length;R<U;R++)I[R]!==D[R]&&(i.disableVertexAttribArray(R),I[R]=0)}function y(D,I,R,U,N,H,B){B===!0?i.vertexAttribIPointer(D,I,R,N,H):i.vertexAttribPointer(D,I,R,U,N,H)}function S(D,I,R,U){M();const N=U.attributes,H=R.getAttributes(),B=I.defaultAttributeValues;for(const $ in H){const W=H[$];if(W.location>=0){let K=N[$];if(K===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),K!==void 0){const le=K.normalized,he=K.itemSize,Ue=e.get(K);if(Ue===void 0)continue;const Q=Ue.buffer,ue=Ue.type,xe=Ue.bytesPerElement,Ie=ue===i.INT||ue===i.UNSIGNED_INT||K.gpuType===Go;if(K.isInterleavedBufferAttribute){const z=K.data,ee=z.isInterleavedBuffer===!0?z.stride:z.itemSize,Te=K.offset;if(z.isInstancedInterleavedBuffer||z.isInstancedBufferAttribute){for(let we=0;we<W.locationSize;we++)v(W.location+we,z.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let we=0;we<W.locationSize;we++)_(W.location+we);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let we=0;we<W.locationSize;we++)y(W.location+we,he/W.locationSize,ue,le,ee*xe,(Te+he/W.locationSize*we)*xe,Ie)}else{if(K.isInstancedBufferAttribute){for(let z=0;z<W.locationSize;z++)v(W.location+z,K.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let z=0;z<W.locationSize;z++)_(W.location+z);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let z=0;z<W.locationSize;z++)y(W.location+z,he/W.locationSize,ue,le,he*xe,he/W.locationSize*z*xe,Ie)}}else if(B!==void 0){const le=B[$];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(W.location,le);break;case 3:i.vertexAttrib3fv(W.location,le);break;case 4:i.vertexAttrib4fv(W.location,le);break;default:i.vertexAttrib1fv(W.location,le)}}}}m()}function T(){L();for(const D in n){const I=n[D];for(const R in I){const U=I[R];for(const N in U){const H=U[N];for(const B in H)c(H[B].object),delete H[B];delete U[N]}}delete n[D]}}function b(D){if(n[D.id]===void 0)return;const I=n[D.id];for(const R in I){const U=I[R];for(const N in U){const H=U[N];for(const B in H)c(H[B].object),delete H[B];delete U[N]}}delete n[D.id]}function g(D){for(const I in n){const R=n[I];for(const U in R){const N=R[U];if(N[D.id]===void 0)continue;const H=N[D.id];for(const B in H)c(H[B].object),delete H[B];delete N[D.id]}}}function x(D){for(const I in n){const R=n[I],U=D.isInstancedMesh===!0?D.id:0,N=R[U];if(N!==void 0){for(const H in N){const B=N[H];for(const $ in B)c(B[$].object),delete B[$];delete N[H]}delete R[U],Object.keys(R).length===0&&delete n[I]}}}function L(){C(),r=!0,a!==s&&(a=s,h(a.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:L,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:x,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:_,disableUnusedAttributes:m}}function B0(i,e,t){let n;function s(o){n=o}function a(o,h){i.drawArrays(n,o,h),t.update(h,n,1)}function r(o,h,c){c!==0&&(i.drawArraysInstanced(n,o,h,c),t.update(h,n,c))}function l(o,h,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,h,0,c);let d=0;for(let f=0;f<c;f++)d+=h[f];t.update(d,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=l}function z0(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(g){return!(g!==xi&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(g){const x=g===Yt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Qt&&g!==ni&&!x&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const c=o(h);c!==h&&(Be("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:o,textureFormatReadable:r,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:M,maxCubemapSize:_,maxAttributes:v,maxVertexUniforms:m,maxVaryings:y,maxFragmentUniforms:S,maxSamples:T,samples:b}}function G0(i){const e=this;let t=null,n=0,s=!1,a=!1;const r=new nn,l=new We,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){t=c(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,M=u.clipIntersection,_=u.clipShadows,v=i.get(u);if(!s||p===null||p.length===0||a&&!_)a?c(null):h();else{const m=a?0:n,y=m*4;let S=v.clippingState||null;o.value=S,S=c(p,d,y,f);for(let T=0;T!==y;++T)S[T]=t[T];v.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=m}};function h(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(u,d,f,p){const M=u!==null?u.length:0;let _=null;if(M!==0){if(_=o.value,p!==!0||_===null){const v=f+M*4,m=d.matrixWorldInverse;l.getNormalMatrix(m),(_===null||_.length<v)&&(_=new Float32Array(v));for(let y=0,S=f;y!==M;++y,S+=4)r.copy(u[y]).applyMatrix4(m,l),r.normal.toArray(_,S),_[S+3]=r.constant}o.value=_,o.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,_}}const Dc=256,H0=3,V0=20,$h=256,Kh=16,W0=3,X0=new k,q0=new He;class Oa{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new qh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,a={}){const{size:r=256,position:l=X0}=a,o=this._renderer;this._setSize(r);const h=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const u=o.autoClear,d=o.autoClearColor,f=o.autoClearDepth,p=o.autoClearStencil,M=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,M===null&&(e.background=o.getClearColor(q0));const _=new ll(n,s,c);return _.position.copy(l),_.update(o,e),o.autoClear=u,o.autoClearColor=d,o.autoClearDepth=f,o.autoClearStencil=p,e.background=M,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Dc,Fa(e))}_fromTexture(e,t){e.mapping===on||e.mapping===Sn?this._setSize(e.image.length===0?Dc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=ka(e,!1,!1),n=Math.log2(e)-H0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ka(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Y0(),this._integrationMaterial=$0());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Kh);for(let r=0;r<=n;r++){const l=Oa.lodToRoughness(r,n);if(r>n-W0)a.roughness.value=l,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{const o=l>0?Math.log2(t)+.5*Math.log2(6/($h*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=K0());const n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,n)}}function Y0(){return es("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$h}u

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
	`)}function $0(){return es("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kh}},`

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
	`)}function K0(){return es("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${V0}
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
	`)}function Z0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?r(d):a(d)}function a(d){if(d&&d.isTexture){const f=d.mapping;if(f===Ma||f===ya)if(e.has(d)){const p=e.get(d).texture;return l(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const M=new cl(p.height);return M.fromEquirectangularTexture(i,d),e.set(d,M),d.addEventListener("dispose",h),l(M.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,p=f===Ma||f===ya,M=f===on||f===Sn;if(p||M){let _=t.get(d);const v=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==v)return n===null&&(n=new Oa(i)),_=p?n.fromEquirectangular(d,_):n.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,t.set(d,_),_.texture;if(_!==void 0)return _.texture;{const m=d.image;return p&&m&&m.height>0||M&&m&&o(m)?(n===null&&(n=new Oa(i)),_=p?n.fromEquirectangular(d):n.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,t.set(d,_),d.addEventListener("dispose",c),_.texture):null}}}return d}function l(d,f){return f===Ma?d.mapping=on:f===ya&&(d.mapping=Sn),d}function o(d){let f=0;const p=6;for(let M=0;M<p;M++)d[M]!==void 0&&f++;return f===p}function h(d){const f=d.target;f.removeEventListener("dispose",h);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function c(d){const f=d.target;f.removeEventListener("dispose",c);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function J0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Vi("WebGLRenderer: "+n+" extension not supported."),s}}}function Q0(i,e,t,n){const s={},a=new WeakMap,r=new FinalizationRegistry(p=>delete s[p]);function l(p){o(p.target)}function o(p){p.index!==null&&e.remove(p.index);for(const _ in p.attributes)e.remove(p.attributes[_]);p.removeEventListener("dispose",l),delete s[p.id],r.unregister(p);const M=a.get(p);M&&(e.remove(M),a.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function h(p,M){return s[M.id]!==void 0||(M.addEventListener("dispose",l),s[M.id]=new WeakRef(M),r.register(M,M.id,M),t.memory.geometries++),M}function c(p){const M=p.attributes;for(const _ in M)e.update(M[_],i.ARRAY_BUFFER)}function u(p){const M=p.index,_=p.attributes.position;let v=0;if(_===void 0)return;const m=M!==null?M.count:_.count-1,y=_.count>=65535?Nh:Uh,S=new y(Math.ceil(m/3)*6,1),T=S.array;if(M!==null){const g=M.array;v=M.version;for(let x=0,L=0;x<m;x+=3){const C=g[x+0],D=g[x+1],I=g[x+2];T[L++]=C,T[L++]=D,T[L++]=D,T[L++]=I,T[L++]=I,T[L++]=C}}else{v=_.version;for(let g=0,x=0;g<m;g+=3){const L=g+0,C=g+1,D=g+2;T[x++]=L,T[x++]=C,T[x++]=C,T[x++]=D,T[x++]=D,T[x++]=L}}S.version=v;const b=a.get(p);b&&e.remove(b),a.set(p,S)}function d(p){const M=a.get(p);if(M){const _=p.index;_!==null&&M.version<_.version&&u(p)}else u(p);return a.get(p)}function f(){for(const p in s){const M=s[p].deref();M!==void 0&&o(M)}}return{get:h,update:c,getWireframeAttribute:d,dispose:f}}function j0(i,e,t){let n;function s(u){n=u}let a,r;function l(u){a=u.type,r=u.bytesPerElement}function o(u,d){i.drawElements(n,d,a,u*r),t.update(d,n,1)}function h(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,a,u*r,f),t.update(d,n,f))}function c(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,u,0,f);let M=0;for(let _=0;_<f;_++)M+=d[_];t.update(M,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=h,this.renderMultiDraw=c}function eg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,l){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=l*(a/3);break;case i.LINES:t.lines+=l*(a/2);break;case i.LINE_STRIP:t.lines+=l*(a-1);break;case i.LINE_LOOP:t.lines+=l*a;break;case i.POINTS:t.points+=l*a;break;default:nt("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function tg(i,e,t){const n=new WeakMap,s=new pt;function a(r,l,o){const h=r.morphTargetInfluences,c=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=c!==void 0?c.length:0;let d=n.get(l);if(d===void 0||d.count!==u){let C=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",C)};var f=C;d!==void 0&&d.texture.dispose();const p=l.morphAttributes.position!==void 0,M=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,v=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],y=l.morphAttributes.color||[];let S=0;p===!0&&(S=1),M===!0&&(S=2),_===!0&&(S=3);let T=l.attributes.position.count*S,b=1;T>e.maxTextureSize&&(b=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const g=new Float32Array(T*b*4*u),x=new Dh(g,T,b,u);x.type=ni,x.needsUpdate=!0;const L=S*4;for(let D=0;D<u;D++){const I=v[D],R=m[D],U=y[D],N=T*b*4*D;for(let H=0;H<I.count;H++){const B=H*L;p===!0&&(s.fromBufferAttribute(I,H),g[N+B+0]=s.x,g[N+B+1]=s.y,g[N+B+2]=s.z,g[N+B+3]=0),M===!0&&(s.fromBufferAttribute(R,H),g[N+B+4]=s.x,g[N+B+5]=s.y,g[N+B+6]=s.z,g[N+B+7]=0),_===!0&&(s.fromBufferAttribute(U,H),g[N+B+8]=s.x,g[N+B+9]=s.y,g[N+B+10]=s.z,g[N+B+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new Ce(T,b)},n.set(l,d),l.addEventListener("dispose",C)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let p=0;for(let _=0;_<h.length;_++)p+=h[_];const M=l.morphTargetsRelative?1:1-p;o.getUniforms().setValue(i,"morphTargetBaseInfluence",M),o.getUniforms().setValue(i,"morphTargetInfluences",h)}o.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function ig(i,e,t,n,s){let a=new WeakMap;function r(h){const c=s.render.frame,u=h.geometry,d=e.get(h,u);if(a.get(d)!==c&&(e.update(d),a.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),a.get(h)!==c&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),a.set(h,c))),h.isSkinnedMesh){const f=h.skeleton;a.get(f)!==c&&(f.update(),a.set(f,c))}return d}function l(){a=new WeakMap}function o(h){const c=h.target;c.removeEventListener("dispose",o),n.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:l}}const ng={[Uo]:"LINEAR_TONE_MAPPING",[No]:"REINHARD_TONE_MAPPING",[ko]:"CINEON_TONE_MAPPING",[Ga]:"ACES_FILMIC_TONE_MAPPING",[Bo]:"AGX_TONE_MAPPING",[zo]:"NEUTRAL_TONE_MAPPING",[Oo]:"CUSTOM_TONE_MAPPING"};function sg(i,e,t,n,s,a){const r=new $t(e,t,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,o=null,h=null;const c=new It;c.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ot([0,2,0,0,2,0],2));const u=new Hh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new lt(c,u),f=new Wa(-1,1,1,-1,0,1);let p=null,M=null,_=!1,v,m=null,y=[],S=!1,T=performance.now();this.setSize=function(b,g){r.setSize(b,g),l!==null&&l.setSize(b,g),o!==null&&o.setSize(b,g);for(let x=0;x<y.length;x++){const L=y[x];L.setSize&&L.setSize(b,g)}},this.setEffects=function(b){y=b,S=y.length>0&&y[0].isRenderPass===!0;const g=r.width,x=r.height;y.length>0&&l===null&&(l=new $t(g,x,{type:Yt,depthBuffer:!1,stencilBuffer:!1}),o=new $t(g,x,{type:Yt,depthBuffer:!1,stencilBuffer:!1}));const L=s===!0&&y.some(C=>C.needsDepthTexture===!0);L!==(r.depthTexture!==null)&&(L===!0&&h===null&&(h=new Kn(g,x),a===!0&&(h.format=zi,h.type=$n)),r.dispose(),r.depthTexture=L?h:null,r.resolveDepthBuffer=L,r.storeMultisampledDepthBuffer=L);for(let C=0;C<y.length;C++){const D=y[C];D.setSize&&D.setSize(g,x),L&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(h)}},this.begin=function(b,g){if(_||b.toneMapping===Xi&&y.length===0)return!1;if(m=g,g!==null){const x=g.width,L=g.height;(r.width!==x||r.height!==L)&&this.setSize(x,L)}return S===!1&&b.setRenderTarget(r),v=b.toneMapping,b.toneMapping=Xi,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=v,_=!0;const g=performance.now(),x=(g-T)/1e3;T=g;let L=r,C=l;for(let D=0;D<y.length;D++){const I=y[D];I.enabled!==!1&&(I.render(b,C,L,x),I.needsSwap!==!1&&(L=C,C=C===l?o:l))}if(p!==b.outputColorSpace||M!==b.toneMapping){p=b.outputColorSpace,M=b.toneMapping,u.defines={},et.getTransfer(p)===rt&&(u.defines.SRGB_TRANSFER="");const D=ng[M];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,b.setRenderTarget(m),b.render(d,f),m=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){r.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),h!==null&&h.dispose(),c.dispose(),u.dispose()}}const Zh=new Gt,Jh=new Kn(1,1),Qh=new Bh(1),jh=new Dh,eu=new df,tu=new Oh,Ic=[],Fc=[],Uc=new Float32Array(16),Nc=new Float32Array(9),kc=new Float32Array(4);function ts(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let a=Ic[s];if(a===void 0&&(a=new Float32Array(s),Ic[s]=a),e!==0){n.toArray(a,0);for(let r=1,l=0;r!==e;++r)l+=t,i[r].toArray(a,l)}return a}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ut(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Xa(i,e){let t=Fc[e];t===void 0&&(t=new Int32Array(e),Fc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ag(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function rg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),Ut(t,e)}}function og(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),Ut(t,e)}}function lg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),Ut(t,e)}}function cg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Ft(t,n))return;kc.set(n),i.uniformMatrix2fv(this.addr,!1,kc),Ut(t,n)}}function hg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Ft(t,n))return;Nc.set(n),i.uniformMatrix3fv(this.addr,!1,Nc),Ut(t,n)}}function ug(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Ft(t,n))return;Uc.set(n),i.uniformMatrix4fv(this.addr,!1,Uc),Ut(t,n)}}function dg(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function fg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),Ut(t,e)}}function pg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),Ut(t,e)}}function mg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),Ut(t,e)}}function gg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function vg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),Ut(t,e)}}function _g(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),Ut(t,e)}}function Mg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),Ut(t,e)}}function qa(i){return i.version===0&&(i.compareFunction=Ah,i.needsUpdate=!0),i}function yg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=qa(Jh):a=Zh,t.setTexture2D(e||a,s)}function Sg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||eu,s)}function bg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=qa(Qh):a=tu,t.setTextureCube(e||a,s)}function xg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||jh,s)}function Tg(i){switch(i){case 5126:return ag;case 35664:return rg;case 35665:return og;case 35666:return lg;case 35674:return cg;case 35675:return hg;case 35676:return ug;case 5124:case 35670:return dg;case 35667:case 35671:return fg;case 35668:case 35672:return pg;case 35669:case 35673:return mg;case 5125:return gg;case 36294:return vg;case 36295:return _g;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return xg}}function wg(i,e){i.uniform1fv(this.addr,e)}function Eg(i,e){const t=ts(e,this.size,2);i.uniform2fv(this.addr,t)}function Cg(i,e){const t=ts(e,this.size,3);i.uniform3fv(this.addr,t)}function Ag(i,e){const t=ts(e,this.size,4);i.uniform4fv(this.addr,t)}function Pg(i,e){const t=ts(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Rg(i,e){const t=ts(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Lg(i,e){const t=ts(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Dg(i,e){i.uniform1iv(this.addr,e)}function Ig(i,e){i.uniform2iv(this.addr,e)}function Fg(i,e){i.uniform3iv(this.addr,e)}function Ug(i,e){i.uniform4iv(this.addr,e)}function Ng(i,e){i.uniform1uiv(this.addr,e)}function kg(i,e){i.uniform2uiv(this.addr,e)}function Og(i,e){i.uniform3uiv(this.addr,e)}function Bg(i,e){i.uniform4uiv(this.addr,e)}function zg(i,e,t){const n=this.cache,s=e.length,a=Xa(t,s);Ft(n,a)||(i.uniform1iv(this.addr,a),Ut(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=qa(Jh):r=Zh;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||r,a[l])}function Gg(i,e,t){const n=this.cache,s=e.length,a=Xa(t,s);Ft(n,a)||(i.uniform1iv(this.addr,a),Ut(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||eu,a[r])}function Hg(i,e,t){const n=this.cache,s=e.length,a=Xa(t,s);Ft(n,a)||(i.uniform1iv(this.addr,a),Ut(n,a));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=qa(Qh):r=tu;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||r,a[l])}function Vg(i,e,t){const n=this.cache,s=e.length,a=Xa(t,s);Ft(n,a)||(i.uniform1iv(this.addr,a),Ut(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||jh,a[r])}function Wg(i){switch(i){case 5126:return wg;case 35664:return Eg;case 35665:return Cg;case 35666:return Ag;case 35674:return Pg;case 35675:return Rg;case 35676:return Lg;case 5124:case 35670:return Dg;case 35667:case 35671:return Ig;case 35668:case 35672:return Fg;case 35669:case 35673:return Ug;case 5125:return Ng;case 36294:return kg;case 36295:return Og;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return zg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Vg}}class Xg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Tg(t.type)}}class qg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wg(t.type)}}class Yg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const l=s[a];l.setValue(e,t[l.id],n)}}}const Pr=/(\w+)(\])?(\[|\.)?/g;function Oc(i,e){i.seq.push(e),i.map[e.id]=e}function $g(i,e,t){const n=i.name,s=n.length;for(Pr.lastIndex=0;;){const a=Pr.exec(n),r=Pr.lastIndex;let l=a[1];const o=a[2]==="]",h=a[3];if(o&&(l=l|0),h===void 0||h==="["&&r+2===s){Oc(t,h===void 0?new Xg(l,i,e):new qg(l,i,e));break}else{let u=t.map[l];u===void 0&&(u=new Yg(l),Oc(t,u)),t=u}}}class Ea{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const l=e.getActiveUniform(t,r),o=e.getUniformLocation(t,l.name);$g(l,o,this)}const s=[],a=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,n,s){const a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){const l=t[a],o=n[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&n.push(r)}return n}}function Bc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Kg=37297;let Zg=0;function Jg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const l=r+1;n.push(`${l===e?">":" "} ${l}: ${t[r]}`)}return n.join(`
`)}const zc=new We;function Qg(i){et._getMatrix(zc,et.workingColorSpace,i);const e=`mat3( ${zc.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(i)){case Da:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Gc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const l=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+Jg(i.getShaderSource(e),l)}else return a}function jg(i,e){const t=Qg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const ev={[Uo]:"Linear",[No]:"Reinhard",[ko]:"Cineon",[Ga]:"ACESFilmic",[Bo]:"AgX",[zo]:"Neutral",[Oo]:"Custom"};function tv(i,e){const t=ev[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ha=new k;function iv(){et.getLuminanceCoefficients(ha);const i=ha.x.toFixed(4),e=ha.y.toFixed(4),t=ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gs).join(`
`)}function sv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function av(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(e,s),r=a.name;let l=1;a.type===i.FLOAT_MAT2&&(l=2),a.type===i.FLOAT_MAT3&&(l=3),a.type===i.FLOAT_MAT4&&(l=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:l}}return t}function gs(i){return i!==""}function Hc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eo(i){return i.replace(rv,ov)}function ov(i,e){const t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Eo(t)}const lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wc(i){return i.replace(lv,cv)}function cv(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Xc(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const hv={[_a]:"SHADOWMAP_TYPE_PCF",[ms]:"SHADOWMAP_TYPE_VSM"};function uv(i){return hv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const dv={[Sn]:"ENVMAP_MODE_REFRACTION"};function fv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":dv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const pv={[_h]:"ENVMAP_BLENDING_MULTIPLY",[Ad]:"ENVMAP_BLENDING_MIX",[Pd]:"ENVMAP_BLENDING_ADD"};function mv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":pv[i.combine]||"ENVMAP_BLENDING_NONE"}function gv(i,e,t,n){const s=i.getContext(),a=t.defines;let r=t.vertexShader,l=t.fragmentShader;const o=uv(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=fv(t),u=mv(t),d=nv(t),f=sv(a),p=s.createProgram();let M,_,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(gs).join(`
`),M.length>0&&(M+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(gs).join(`
`),_.length>0&&(_+=`
`)):(M=[Xc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gs).join(`
`),_=[Xc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Xi?tv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,jg("linearToOutputTexel",t.outputColorSpace),iv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gs).join(`
`)),r=Eo(r),r=Hc(r,t),r=Vc(r,t),l=Eo(l),l=Hc(l,t),l=Vc(l,t),r=Wc(r),l=Wc(l),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,_=["#define varying in",t.glslVersion===Vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const m=v+M+r,y=v+_+l,S=Bc(s,s.VERTEX_SHADER,m),T=Bc(s,s.FRAGMENT_SHADER,y);s.attachShader(p,S),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(C){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(S)||"",R=s.getShaderInfoLog(T)||"",U=D.trim(),N=I.trim(),H=R.trim();let B=!0,$=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,T);else{const W=Gc(s,S,"vertex"),K=Gc(s,T,"fragment");nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+W+`
`+K)}else U!==""?Be("WebGLProgram: Program Info Log:",U):(N===""||H==="")&&($=!1);$&&(C.diagnostics={runnable:B,programLog:U,vertexShader:{log:N,prefix:M},fragmentShader:{log:H,prefix:_}})}s.deleteShader(S),s.deleteShader(T),g=new Ea(s,p),x=av(s,p)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let x;this.getAttributes=function(){return x===void 0&&b(this),x};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,Kg)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zg++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=T,this}let vv=0;class _v{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Mv(e),t.set(e,n)),n}}class Mv{constructor(e){this.id=vv++,this.code=e,this.usedTimes=0}}function yv(i){return i===bn||i===Pa||i===Ra}function Sv(i,e,t,n,s,a){const r=new Jo,l=new _v,o=new Set,h=[],c=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return o.add(g),g===0?"uv":`uv${g}`}function p(g,x,L,C,D,I){const R=C.fog,U=D.geometry,N=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,B=e.get(g.envMap||N,H),$=d[g.type];let W=n.precision;g.precision!==null&&(W=n.getMaxPrecision(g.precision),W!==g.precision&&Be("WebGLProgram.getParameters:",g.precision,"not supported, using",W,"instead."));const K=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,le=K!==void 0?K.length:0;let he=0;U.morphAttributes.position!==void 0&&(he=1),U.morphAttributes.normal!==void 0&&(he=2),U.morphAttributes.color!==void 0&&(he=3);let Ue,Q,ue,xe;if($){const ye=Li[$];Ue=ye.vertexShader,Q=ye.fragmentShader}else{Ue=g.vertexShader,Q=g.fragmentShader;const ye=l.getVertexShaderStage(g),$e=l.getFragmentShaderStage(g);l.update(g,ye,$e),ue=ye.id,xe=$e.id}const Ie=i.getRenderTarget(),z=i.state.buffers.depth.getReversed(),ee=D.isInstancedMesh===!0,Te=D.isBatchedMesh===!0,we=!!g.map,Fe=!!g.matcap,Xe=!!B,qe=Xe&&B.isPMREMTexture===!0,St=!!g.aoMap,dt=!!g.lightMap,ai=!!g.bumpMap&&g.wireframe===!1,gt=!!g.normalMap,mi=!!g.displacementMap,kt=!!g.emissiveMap,ei=!!g.metalnessMap,ri=!!g.roughnessMap,oi=g.anisotropy>0,V=g.clearcoat>0,li=g.diffuseRoughness>0,vt=g.dispersion>0,_t=g.retroreflectivity>0,pe=g.iridescence>0,Pt=g.sheen>0,ke=g.transmission>0,Ve=oi&&!!g.anisotropyMap,F=V&&!!g.clearcoatMap,A=V&&!!g.clearcoatNormalMap,X=V&&!!g.clearcoatRoughnessMap,ae=li&&!!g.diffuseRoughnessMap,se=pe&&!!g.iridescenceMap,de=pe&&!!g.iridescenceThicknessMap,me=Pt&&!!g.sheenColorMap,ie=Pt&&!!g.sheenRoughnessMap,ne=!!g.specularMap,fe=!!g.specularColorMap,Ae=!!g.specularIntensityMap,O=ke&&!!g.transmissionMap,te=ke&&!!g.thicknessMap,re=!!g.gradientMap,ce=!!g.alphaMap,_e=g.alphaTest>0,Me=!!g.alphaHash,Oe=!!g.extensions;let oe=Xi;g.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(oe=i.toneMapping);const Ye=qe?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,De={shaderID:$,shaderType:g.type,shaderName:g.name,vertexShader:Ue,fragmentShader:Q,defines:g.defines,customVertexShaderID:ue,customFragmentShaderID:xe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:W,batching:Te,batchingColor:Te&&D._colorsTexture!==null,instancing:ee,instancingColor:ee&&D.instanceColor!==null,instancingMorph:ee&&D.morphTexture!==null,outputColorSpace:Ie===null?i.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:we,matcap:Fe,envMap:Xe,envMapMode:Xe&&B.mapping,envMapPMREM:qe,envMapMaxLod:qe?Ye.length-1:null,envMapSize:qe?Ye[0].width:null,aoMap:St,lightMap:dt,bumpMap:ai,normalMap:gt,displacementMap:mi,emissiveMap:kt,normalMapObjectSpace:gt&&g.normalMapType===Dd,normalMapTangentSpace:gt&&g.normalMapType===xo,packedNormalMap:gt&&g.normalMapType===xo&&yv(g.normalMap.format),metalnessMap:ei,roughnessMap:ri,anisotropy:oi,anisotropyMap:Ve,clearcoat:V,clearcoatMap:F,clearcoatNormalMap:A,clearcoatRoughnessMap:X,diffuseRoughness:li,diffuseRoughnessMap:ae,dispersion:vt,retroreflection:_t,iridescence:pe,iridescenceMap:se,iridescenceThicknessMap:de,sheen:Pt,sheenColorMap:me,sheenRoughnessMap:ie,specularMap:ne,specularColorMap:fe,specularIntensityMap:Ae,transmission:ke,transmissionMap:O,thicknessMap:te,gradientMap:re,opaque:g.transparent===!1&&g.blending===Mn&&g.alphaToCoverage===!1,alphaMap:ce,alphaTest:_e,alphaHash:Me,combine:g.combine,mapUv:we&&f(g.map.channel),aoMapUv:St&&f(g.aoMap.channel),lightMapUv:dt&&f(g.lightMap.channel),bumpMapUv:ai&&f(g.bumpMap.channel),normalMapUv:gt&&f(g.normalMap.channel),displacementMapUv:mi&&f(g.displacementMap.channel),emissiveMapUv:kt&&f(g.emissiveMap.channel),metalnessMapUv:ei&&f(g.metalnessMap.channel),roughnessMapUv:ri&&f(g.roughnessMap.channel),anisotropyMapUv:Ve&&f(g.anisotropyMap.channel),clearcoatMapUv:F&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:se&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:de&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:me&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:ie&&f(g.sheenRoughnessMap.channel),specularMapUv:ne&&f(g.specularMap.channel),specularColorMapUv:fe&&f(g.specularColorMap.channel),specularIntensityMapUv:Ae&&f(g.specularIntensityMap.channel),transmissionMapUv:O&&f(g.transmissionMap.channel),thicknessMapUv:te&&f(g.thicknessMap.channel),alphaMapUv:ce&&f(g.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(gt||oi),vertexNormals:!!U.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(we||ce),fog:!!R,useFog:g.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||U.attributes.normal===void 0&&gt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:z,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:he,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(ye=>ye.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:we&&g.map.isVideoTexture===!0&&et.getTransfer(g.map.colorSpace)===rt,decodeVideoTextureEmissive:kt&&g.emissiveMap.isVideoTexture===!0&&et.getTransfer(g.emissiveMap.colorSpace)===rt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===qt,flipSided:g.side===jt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Oe&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&g.extensions.multiDraw===!0||Te)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return De.vertexUv1s=o.has(1),De.vertexUv2s=o.has(2),De.vertexUv3s=o.has(3),o.clear(),De}function M(g){const x=[];if(g.shaderID?x.push(g.shaderID):(x.push(g.customVertexShaderID),x.push(g.customFragmentShaderID)),g.defines!==void 0)for(const L in g.defines)x.push(L),x.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(_(x,g),v(x,g)),x.push(g.customProgramCacheKey),x.join()}function _(g,x){g.push(x.precision),g.push(x.outputColorSpace),g.push(x.envMapMode),g.push(x.envMapPMREM),g.push(x.envMapMaxLod),g.push(x.envMapSize),g.push(x.mapUv),g.push(x.alphaMapUv),g.push(x.lightMapUv),g.push(x.aoMapUv),g.push(x.bumpMapUv),g.push(x.normalMapUv),g.push(x.displacementMapUv),g.push(x.emissiveMapUv),g.push(x.metalnessMapUv),g.push(x.roughnessMapUv),g.push(x.anisotropyMapUv),g.push(x.clearcoatMapUv),g.push(x.clearcoatNormalMapUv),g.push(x.clearcoatRoughnessMapUv),g.push(x.diffuseRoughnessMapUv),g.push(x.iridescenceMapUv),g.push(x.iridescenceThicknessMapUv),g.push(x.sheenColorMapUv),g.push(x.sheenRoughnessMapUv),g.push(x.specularMapUv),g.push(x.specularColorMapUv),g.push(x.specularIntensityMapUv),g.push(x.transmissionMapUv),g.push(x.thicknessMapUv),g.push(x.combine),g.push(x.fogExp2),g.push(x.sizeAttenuation),g.push(x.morphTargetsCount),g.push(x.numSunLights),g.push(x.numDirLights),g.push(x.numPointLights),g.push(x.numSpotLights),g.push(x.numSpotLightMaps),g.push(x.numHemiLights),g.push(x.numRectAreaLights),g.push(x.numSunLightShadows),g.push(x.numDirLightShadows),g.push(x.numPointLightShadows),g.push(x.numSpotLightShadows),g.push(x.numSpotLightShadowsWithMaps),g.push(x.numLightProbeGrids),g.push(x.shadowMapType),g.push(x.toneMapping),g.push(x.numClippingPlanes),g.push(x.numClipIntersection),g.push(x.depthPacking)}function v(g,x){r.disableAll(),x.instancing&&r.enable(0),x.instancingColor&&r.enable(1),x.instancingMorph&&r.enable(2),x.matcap&&r.enable(3),x.envMap&&r.enable(4),x.normalMapObjectSpace&&r.enable(5),x.normalMapTangentSpace&&r.enable(6),x.clearcoat&&r.enable(7),x.iridescence&&r.enable(8),x.alphaTest&&r.enable(9),x.vertexColors&&r.enable(10),x.vertexAlphas&&r.enable(11),x.vertexUv1s&&r.enable(12),x.vertexUv2s&&r.enable(13),x.vertexUv3s&&r.enable(14),x.vertexTangents&&r.enable(15),x.anisotropy&&r.enable(16),x.alphaHash&&r.enable(17),x.batching&&r.enable(18),x.dispersion&&r.enable(19),x.retroreflection&&r.enable(24),x.diffuseRoughness&&r.enable(25),x.batchingColor&&r.enable(20),x.gradientMap&&r.enable(21),x.packedNormalMap&&r.enable(22),x.vertexNormals&&r.enable(23),g.push(r.mask),r.disableAll(),x.fog&&r.enable(0),x.useFog&&r.enable(1),x.flatShading&&r.enable(2),x.logarithmicDepthBuffer&&r.enable(3),x.reversedDepthBuffer&&r.enable(4),x.skinning&&r.enable(5),x.morphTargets&&r.enable(6),x.morphNormals&&r.enable(7),x.morphColors&&r.enable(8),x.premultipliedAlpha&&r.enable(9),x.shadowMapEnabled&&r.enable(10),x.doubleSided&&r.enable(11),x.flipSided&&r.enable(12),x.useDepthPacking&&r.enable(13),x.dithering&&r.enable(14),x.transmission&&r.enable(15),x.sheen&&r.enable(16),x.opaque&&r.enable(17),x.pointsUvs&&r.enable(18),x.decodeVideoTexture&&r.enable(19),x.decodeVideoTextureEmissive&&r.enable(20),x.alphaToCoverage&&r.enable(21),x.numLightProbeGrids>0&&r.enable(22),x.hasPositionAttribute&&r.enable(23),g.push(r.mask)}function m(g){const x=d[g.type];let L;if(x){const C=Li[x];L=As.clone(C.uniforms)}else L=g.uniforms;return L}function y(g,x){let L=c.get(x);return L!==void 0?++L.usedTimes:(L=new gv(i,x,g,s),h.push(L),c.set(x,L)),L}function S(g){if(--g.usedTimes===0){const x=h.indexOf(g);h[x]=h[h.length-1],h.pop(),c.delete(g.cacheKey),g.destroy()}}function T(g){l.remove(g)}function b(){l.dispose()}return{getParameters:p,getProgramCacheKey:M,getUniforms:m,acquireProgram:y,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:b}}function bv(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let l=i.get(r);return l===void 0&&(l={},i.set(r,l)),l}function n(r){i.delete(r)}function s(r,l,o){i.get(r)[l]=o}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function xv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function qc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Yc(){const i=[];let e=0;const t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function l(d,f,p,M,_,v){let m=i[e];return m===void 0?(m={id:d.id,object:d,geometry:f,material:p,materialVariant:r(d),groupOrder:M,renderOrder:d.renderOrder,z:_,group:v},i[e]=m):(m.id=d.id,m.object=d,m.geometry=f,m.material=p,m.materialVariant=r(d),m.groupOrder=M,m.renderOrder=d.renderOrder,m.z=_,m.group=v),e++,m}function o(d,f,p,M,_,v,m){m.reversedDepth===!0&&(_=-_);const y=l(d,f,p,M,_,v);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):t.push(y)}function h(d,f,p,M,_,v){const m=l(d,f,p,M,_,v);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):t.unshift(m)}function c(d,f){t.length>1&&t.sort(d||xv),n.length>1&&n.sort(f||qc),s.length>1&&s.sort(f||qc)}function u(){for(let d=e,f=i.length;d<f;d++){const p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:o,unshift:h,finish:u,sort:c}}function Tv(){let i=new WeakMap;function e(n,s){const a=i.get(n);let r;return a===void 0?(r=new Yc,i.set(n,[r])):s>=a.length?(r=new Yc,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function wv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new He};break;case"SpotLight":t={position:new k,direction:new k,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function Ev(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Cv=0;function Av(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Pv(i){const e=new wv,t=Ev(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,a=new st,r=new st;function l(h){let c=0,u=0,d=0,f=0,p=0,M=0,_=0,v=0,m=0,y=0,S=0,T=0,b=0,g=0,x=0,L=0;h.sort(Av);for(let D=0,I=h.length;D<I;D++){const R=h[D],U=R.color,N=R.intensity,H=R.distance;let B=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===bn?B=R.shadow.map.texture:B=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)c+=U.r*N,u+=U.g*N,d+=U.b*N;else if(R.isSunLight){const $=e.get(R);if($.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const W=R.shadow,K=t.get(R);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=B;const le=W.getViewportCount();for(let he=0;he<le;he++)n.sunShadowMatrix[M+he]=W.getMatrix(he),n.sunShadowCascade[M+he]=W._cascadeData[he];M+=le,p++}n.sun[f]=$,f++}else if(R.isDirectionalLight){const $=e.get(R);if($.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const W=R.shadow,K=t.get(R);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,n.directionalShadow[_]=K,n.directionalShadowMap[_]=B,n.directionalShadowMatrix[_]=R.shadow.matrix,T++}n.directional[_]=$,_++}else if(R.isSpotLight){const $=e.get(R);$.position.setFromMatrixPosition(R.matrixWorld),$.color.copy(U).multiplyScalar(N),$.distance=H,$.coneCos=Math.cos(R.angle),$.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),$.decay=R.decay,n.spot[m]=$;const W=R.shadow;if(R.map&&(n.spotLightMap[x]=R.map,x++,W.updateMatrices(R),R.castShadow&&L++),n.spotLightMatrix[m]=W.matrix,R.castShadow){const K=t.get(R);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,n.spotShadow[m]=K,n.spotShadowMap[m]=B,g++}m++}else if(R.isRectAreaLight){const $=e.get(R);$.color.copy(U).multiplyScalar(N),$.halfWidth.set(R.width*.5,0,0),$.halfHeight.set(0,R.height*.5,0),n.rectArea[y]=$,y++}else if(R.isPointLight){const $=e.get(R);if($.color.copy(R.color).multiplyScalar(R.intensity),$.distance=R.distance,$.decay=R.decay,R.castShadow){const W=R.shadow,K=t.get(R);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,K.shadowCameraNear=W.camera.near,K.shadowCameraFar=W.camera.far,n.pointShadow[v]=K,n.pointShadowMap[v]=B,n.pointShadowMatrix[v]=R.shadow.matrix,b++}n.point[v]=$,v++}else if(R.isHemisphereLight){const $=e.get(R);$.skyColor.copy(R.color).multiplyScalar(N),$.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[S]=$,S++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.sunLength!==f||C.directionalLength!==_||C.pointLength!==v||C.spotLength!==m||C.rectAreaLength!==y||C.hemiLength!==S||C.numSunShadows!==p||C.numDirectionalShadows!==T||C.numPointShadows!==b||C.numSpotShadows!==g||C.numSpotMaps!==x)&&(n.sun.length=f,n.directional.length=_,n.spot.length=m,n.rectArea.length=y,n.point.length=v,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+x-L,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=L,C.sunLength=f,C.directionalLength=_,C.pointLength=v,C.spotLength=m,C.rectAreaLength=y,C.hemiLength=S,C.numSunShadows=p,C.numDirectionalShadows=T,C.numPointShadows=b,C.numSpotShadows=g,C.numSpotMaps=x,n.version=Cv++)}function o(h,c){let u=0,d=0,f=0,p=0,M=0,_=0;const v=c.matrixWorldInverse;for(let m=0,y=h.length;m<y;m++){const S=h[m];if(S.isSunLight){const T=n.sun[u];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(v),u++}else if(S.isDirectionalLight){const T=n.directional[d];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(v),d++}else if(S.isSpotLight){const T=n.spot[p];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(v),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(v),p++}else if(S.isRectAreaLight){const T=n.rectArea[M];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(v),r.identity(),a.copy(S.matrixWorld),a.premultiply(v),r.extractRotation(a),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),M++}else if(S.isPointLight){const T=n.point[f];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(v),f++}else if(S.isHemisphereLight){const T=n.hemi[_];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(v),_++}}}return{setup:l,setupView:o,state:n}}function $c(i){const e=new Pv(i),t=[],n=[],s=[];function a(u){c.camera=u,t.length=0,n.length=0,s.length=0}function r(u){u.isLightProbeGrid?s.push(u):t.push(u)}function l(u){n.push(u)}function o(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function h(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:c,setupLights:o,setupLightsView:h,pushLight:r,pushShadow:l}}function Rv(i){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let l;return r===void 0?(l=new $c(i),e.set(s,[l])):a>=r.length?(l=new $c(i),r.push(l)):l=r[a],l}function n(){e=new WeakMap}return{get:t,dispose:n}}const Lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Iv=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Fv=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Kc=new st,fs=new k,Rr=new k;function Uv(i,e,t){let n=new Cs;const s=new Ce,a=new Ce,r=new pt,l=new zf,o=new Gf,h={},c=t.maxTextureSize,u={[yn]:jt,[jt]:yn,[qt]:qt},d=new ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:Lv,fragmentShader:Dv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new It;p.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new lt(p,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_a;let v=this.type;this.render=function(b,g,x){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||b.length===0)return;this.type===cd&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_a);const L=i.getRenderTarget(),C=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),I=i.state;I.setBlending(_n),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const R=v!==this.type;R&&g.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(N=>N.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,N=b.length;U<N;U++){const H=b[U],B=H.shadow;if(B===void 0){Be("WebGLShadowMap:",H,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const $=B.getFrameExtents();s.multiply($),a.copy(B.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(a.x=Math.floor(c/$.x),s.x=a.x*$.x,B.mapSize.x=a.x),s.y>c&&(a.y=Math.floor(c/$.y),s.y=a.y*$.y,B.mapSize.y=a.y));const W=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||R===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ms){if(H.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new $t(s.x,s.y,{format:bn,type:Yt,minFilter:Dt,magFilter:Dt,generateMipmaps:!1}),B.map.texture.name=H.name+".shadowMap",B.map.depthTexture=new Kn(s.x,s.y,ni),B.map.depthTexture.name=H.name+".shadowMapDepth",B.map.depthTexture.format=$i,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Et,B.map.depthTexture.magFilter=Et}else H.isPointLight?(B.map=new cl(s.x),B.map.depthTexture=new Bh(s.x,Ii)):(B.map=new $t(s.x,s.y),B.map.depthTexture=new Kn(s.x,s.y,Ii)),B.map.depthTexture.name=H.name+".shadowMap",B.map.depthTexture.format=$i,this.type===_a?(B.map.depthTexture.compareFunction=W?Ch:Eh,B.map.depthTexture.minFilter=Dt,B.map.depthTexture.magFilter=Dt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Et,B.map.depthTexture.magFilter=Et);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);const K=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();H.isPointLight!==!0&&B.updateMatrices(H,x);const le=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:x.layers;for(let he=0;he<K;he++){const Ue=B.getCamera(he);if(H.isPointLight){const Q=B.camera,ue=B.matrix,xe=H.distance||Q.far;xe!==Q.far&&(Q.far=xe,Q.updateProjectionMatrix()),fs.setFromMatrixPosition(H.matrixWorld),Q.position.copy(fs),Rr.copy(Q.position),Rr.add(Iv[he]),Q.up.copy(Fv[he]),Q.lookAt(Rr),Q.updateMatrixWorld(),ue.makeTranslation(-fs.x,-fs.y,-fs.z),Kc.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Kc,Q.coordinateSystem,Q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,he),i.clear();else{he===0&&(i.setRenderTarget(B.map),i.clear());const Q=B.getViewport(he);r.set(a.x*Q.x,a.y*Q.y,a.x*Q.z,a.y*Q.w),I.viewport(r)}n=B.getFrustum(he),S(g,x,Ue,H,le,this.type)}B.isPointLightShadow!==!0&&this.type===ms&&m(B,x),B.needsUpdate=!1}v=this.type,_.needsUpdate=!1,i.setRenderTarget(L,C,D)};function m(b,g){const x=e.update(M);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new $t(s.x,s.y,{format:bn,type:Yt}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(g,null,x,d,M,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(g,null,x,f,M,null)}function y(b,g,x,L){let C=null;const D=x.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)C=D;else if(C=x.isPointLight===!0?o:l,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const I=C.uuid,R=g.uuid;let U=h[I];U===void 0&&(U={},h[I]=U);let N=U[R];N===void 0&&(N=C.clone(),U[R]=N,g.addEventListener("dispose",T)),C=N}if(C.visible=g.visible,C.wireframe=g.wireframe,L===ms?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:u[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,x.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const I=i.properties.get(C);I.light=x}return C}function S(b,g,x,L,C,D){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===ms)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,b.matrixWorld);const U=e.update(b),N=b.material;if(Array.isArray(N)){const H=U.groups;for(let B=0,$=H.length;B<$;B++){const W=H[B],K=N[W.materialIndex];if(K&&K.visible){const le=y(b,K,L,D);b.onBeforeShadow(i,b,g,x,U,le,W),i.renderBufferDirect(x,null,U,le,b,W),b.onAfterShadow(i,b,g,x,U,le,W)}}}else if(N.visible){const H=y(b,N,L,D);b.onBeforeShadow(i,b,g,x,U,H,null),i.renderBufferDirect(x,null,U,H,b,null),b.onAfterShadow(i,b,g,x,U,H,null)}}const R=b.children;for(let U=0,N=R.length;U<N;U++)S(R[U],g,x,L,C,D)}function T(b){b.target.removeEventListener("dispose",T);for(const x in h){const L=h[x],C=b.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function Nv(i,e){function t(){let O=!1;const te=new pt;let re=null;const ce=new pt(0,0,0,0);return{setMask:function(_e){re!==_e&&!O&&(i.colorMask(_e,_e,_e,_e),re=_e)},setLocked:function(_e){O=_e},setClear:function(_e,Me,Oe,oe,Ye){Ye===!0&&(_e*=oe,Me*=oe,Oe*=oe),te.set(_e,Me,Oe,oe),ce.equals(te)===!1&&(i.clearColor(_e,Me,Oe,oe),ce.copy(te))},reset:function(){O=!1,re=null,ce.set(-1,0,0,0)}}}function n(){let O=!1,te=!1,re=null,ce=null,_e=null;return{setReversed:function(Me){if(te!==Me){const Oe=e.get("EXT_clip_control");Me?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),te=Me;const oe=_e;_e=null,this.setClear(oe)}},getReversed:function(){return te},setTest:function(Me){Me?z(i.DEPTH_TEST):ee(i.DEPTH_TEST)},setMask:function(Me){re!==Me&&!O&&(i.depthMask(Me),re=Me)},setFunc:function(Me){if(te&&(Me=Vd[Me]),ce!==Me){switch(Me){case Or:i.depthFunc(i.NEVER);break;case Br:i.depthFunc(i.ALWAYS);break;case zr:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case Gr:i.depthFunc(i.EQUAL);break;case Hr:i.depthFunc(i.GEQUAL);break;case Vr:i.depthFunc(i.GREATER);break;case Wr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=Me}},setLocked:function(Me){O=Me},setClear:function(Me){_e!==Me&&(_e=Me,te&&(Me=1-Me),i.clearDepth(Me))},reset:function(){O=!1,re=null,ce=null,_e=null,te=!1}}}function s(){let O=!1,te=null,re=null,ce=null,_e=null,Me=null,Oe=null,oe=null,Ye=null;return{setTest:function(De){O||(De?z(i.STENCIL_TEST):ee(i.STENCIL_TEST))},setMask:function(De){te!==De&&!O&&(i.stencilMask(De),te=De)},setFunc:function(De,ye,$e){(re!==De||ce!==ye||_e!==$e)&&(i.stencilFunc(De,ye,$e),re=De,ce=ye,_e=$e)},setOp:function(De,ye,$e){(Me!==De||Oe!==ye||oe!==$e)&&(i.stencilOp(De,ye,$e),Me=De,Oe=ye,oe=$e)},setLocked:function(De){O=De},setClear:function(De){Ye!==De&&(i.clearStencil(De),Ye=De)},reset:function(){O=!1,te=null,re=null,ce=null,_e=null,Me=null,Oe=null,oe=null,Ye=null}}}const a=new t,r=new n,l=new s;let o={};const h=new WeakMap;let c={},u={},d={},f=new WeakMap,p=[],M=null,_=!1,v=null,m=null,y=null,S=null,T=null,b=null,g=null,x=new He(0,0,0),L=0,C=!1,D=null,I=null,R=null,U=null,N=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,$=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=$>=1):W.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=$>=2);let K=null,le={};const he=i.getParameter(i.SCISSOR_BOX),Ue=i.getParameter(i.VIEWPORT),Q=new pt().fromArray(he),ue=new pt().fromArray(Ue);function xe(O,te,re,ce){const _e=new Uint8Array(4),Me=i.createTexture();i.bindTexture(O,Me),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<re;Oe++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(te+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return Me}const Ie={};Ie[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ie[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ie[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),l.setClear(0),z(i.DEPTH_TEST),r.setFunc(bs),gt(!1),mi(Bl),z(i.CULL_FACE),dt(_n);function z(O){c[O]!==!0&&(i.enable(O),c[O]=!0)}function ee(O){c[O]!==!1&&(i.disable(O),c[O]=!1)}function Te(O,te){return O===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===te&&d[i.READ_FRAMEBUFFER]===te?!1:(i.bindFramebuffer(i.FRAMEBUFFER,te),d[i.DRAW_FRAMEBUFFER]=te,d[i.READ_FRAMEBUFFER]=te,!0):d[O]===te?!1:(i.bindFramebuffer(O,te),d[O]=te,!0)}function we(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),d[O]||null}function Fe(O,te){let re=p,ce=!1;if(O){re=f.get(te),re===void 0&&(re=[],f.set(te,re));const _e=O.textures;if(re.length!==_e.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,Oe=_e.length;Me<Oe;Me++)re[Me]=i.COLOR_ATTACHMENT0+Me;re.length=_e.length,ce=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,ce=!0);ce&&i.drawBuffers(re)}function Xe(O){return M!==O?(i.useProgram(O),M=O,!0):!1}const qe={[Wn]:i.FUNC_ADD,[ud]:i.FUNC_SUBTRACT,[dd]:i.FUNC_REVERSE_SUBTRACT};qe[fd]=i.MIN,qe[pd]=i.MAX;const St={[md]:i.ZERO,[gd]:i.ONE,[vd]:i.SRC_COLOR,[gh]:i.SRC_ALPHA,[xd]:i.SRC_ALPHA_SATURATE,[Sd]:i.DST_COLOR,[Md]:i.DST_ALPHA,[_d]:i.ONE_MINUS_SRC_COLOR,[vh]:i.ONE_MINUS_SRC_ALPHA,[bd]:i.ONE_MINUS_DST_COLOR,[yd]:i.ONE_MINUS_DST_ALPHA,[Td]:i.CONSTANT_COLOR,[wd]:i.ONE_MINUS_CONSTANT_COLOR,[Ed]:i.CONSTANT_ALPHA,[Cd]:i.ONE_MINUS_CONSTANT_ALPHA};function dt(O,te,re,ce,_e,Me,Oe,oe,Ye,De){if(O===_n){_===!0&&(ee(i.BLEND),_=!1);return}if(_===!1&&(z(i.BLEND),_=!0),O!==hd){if(O!==v||De!==C){if((m!==Wn||T!==Wn)&&(i.blendEquation(i.FUNC_ADD),m=Wn,T=Wn),De)switch(O){case Mn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wi:i.blendFunc(i.ONE,i.ONE);break;case zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:nt("WebGLState: Invalid blending: ",O);break}else switch(O){case Mn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zl:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gl:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",O);break}y=null,S=null,b=null,g=null,x.set(0,0,0),L=0,v=O,C=De}return}_e=_e||te,Me=Me||re,Oe=Oe||ce,(te!==m||_e!==T)&&(i.blendEquationSeparate(qe[te],qe[_e]),m=te,T=_e),(re!==y||ce!==S||Me!==b||Oe!==g)&&(i.blendFuncSeparate(St[re],St[ce],St[Me],St[Oe]),y=re,S=ce,b=Me,g=Oe),(oe.equals(x)===!1||Ye!==L)&&(i.blendColor(oe.r,oe.g,oe.b,Ye),x.copy(oe),L=Ye),v=O,C=!1}function ai(O,te){O.side===qt?ee(i.CULL_FACE):z(i.CULL_FACE);let re=O.side===jt;te&&(re=!re),gt(re),O.blending===Mn&&O.transparent===!1?dt(_n):dt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),a.setMask(O.colorWrite);const ce=O.stencilWrite;l.setTest(ce),ce&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ei(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?z(i.SAMPLE_ALPHA_TO_COVERAGE):ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function gt(O){D!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),D=O)}function mi(O){O!==od?(z(i.CULL_FACE),O!==I&&(O===Bl?i.cullFace(i.BACK):O===ld?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ee(i.CULL_FACE),I=O}function kt(O){O!==R&&(B&&i.lineWidth(O),R=O)}function ei(O,te,re){O?(z(i.POLYGON_OFFSET_FILL),(U!==te||N!==re)&&(U=te,N=re,r.getReversed()&&(te=-te,re=-re),i.polygonOffset(te,re))):ee(i.POLYGON_OFFSET_FILL)}function ri(O){O?z(i.SCISSOR_TEST):ee(i.SCISSOR_TEST)}function oi(O){O===void 0&&(O=i.TEXTURE0+H-1),K!==O&&(i.activeTexture(O),K=O)}function V(O,te,re){re===void 0&&(K===null?re=i.TEXTURE0+H-1:re=K);let ce=le[re];ce===void 0&&(ce={type:void 0,texture:void 0},le[re]=ce),(ce.type!==O||ce.texture!==te)&&(K!==re&&(i.activeTexture(re),K=re),i.bindTexture(O,te||Ie[O]),ce.type=O,ce.texture=te)}function li(){const O=le[K];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function vt(){try{i.compressedTexImage2D(...arguments)}catch(O){nt("WebGLState:",O)}}function _t(){try{i.compressedTexImage3D(...arguments)}catch(O){nt("WebGLState:",O)}}function pe(){try{i.texSubImage2D(...arguments)}catch(O){nt("WebGLState:",O)}}function Pt(){try{i.texSubImage3D(...arguments)}catch(O){nt("WebGLState:",O)}}function ke(){try{i.compressedTexSubImage2D(...arguments)}catch(O){nt("WebGLState:",O)}}function Ve(){try{i.compressedTexSubImage3D(...arguments)}catch(O){nt("WebGLState:",O)}}function F(){try{i.texStorage2D(...arguments)}catch(O){nt("WebGLState:",O)}}function A(){try{i.texStorage3D(...arguments)}catch(O){nt("WebGLState:",O)}}function X(){try{i.texImage2D(...arguments)}catch(O){nt("WebGLState:",O)}}function ae(){try{i.texImage3D(...arguments)}catch(O){nt("WebGLState:",O)}}function se(O){return u[O]!==void 0?u[O]:i.getParameter(O)}function de(O,te){u[O]!==te&&(i.pixelStorei(O,te),u[O]=te)}function me(O){Q.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Q.copy(O))}function ie(O){ue.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),ue.copy(O))}function ne(O,te){let re=h.get(te);re===void 0&&(re=new WeakMap,h.set(te,re));let ce=re.get(O);ce===void 0&&(ce=i.getUniformBlockIndex(te,O.name),i.uniformBlockBinding(te,ce,ce),re.set(O,ce))}function fe(O,te,re){const _e=h.get(te).get(O);o[_e]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,_e,re),o[_e]=re)}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},u={},K=null,le={},d={},o={},f=new WeakMap,p=[],M=null,_=!1,v=null,m=null,y=null,S=null,T=null,b=null,g=null,x=new He(0,0,0),L=0,C=!1,D=null,I=null,R=null,U=null,N=null,Q.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),l.reset()}return{buffers:{color:a,depth:r,stencil:l},enable:z,disable:ee,bindFramebuffer:Te,getBoundFramebuffer:we,drawBuffers:Fe,useProgram:Xe,setBlending:dt,setMaterial:ai,setFlipSided:gt,setCullFace:mi,setLineWidth:kt,setPolygonOffset:ei,setScissorTest:ri,activeTexture:oi,bindTexture:V,unbindTexture:li,compressedTexImage2D:vt,compressedTexImage3D:_t,texImage2D:X,texImage3D:ae,pixelStorei:de,getParameter:se,updateUBOMapping:ne,uniformBlockBinding:fe,texStorage2D:F,texStorage3D:A,texSubImage2D:pe,texSubImage3D:Pt,compressedTexSubImage2D:ke,compressedTexSubImage3D:Ve,scissor:me,viewport:ie,reset:Ae}}function kv(i,e,t,n,s,a,r){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ce,c=new WeakMap,u=new Set;let d;const f=new WeakMap,p=new Set,M=new FinalizationRegistry(F=>p.delete(F));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(F,A){return _?new OffscreenCanvas(F,A):Ia("canvas")}function m(F,A,X){let ae=1;const se=Ve(F);if((se.width>X||se.height>X)&&(ae=X/Math.max(se.width,se.height)),ae<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const de=Math.floor(ae*se.width),me=Math.floor(ae*se.height);d===void 0&&(d=v(de,me));const ie=A?v(de,me):d;return ie.width=de,ie.height=me,ie.getContext("2d").drawImage(F,0,0,de,me),Be("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+de+"x"+me+")."),ie}else return"data"in F&&Be("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),F;return F}function y(F){return F.type===ni&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function S(F){i.generateMipmap(F)}function T(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(F,A,X,ae,se,de=!1){if(F!==null){if(i[F]!==void 0)return i[F];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let me;ae&&(me=e.get("EXT_texture_norm16"),me||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=A;if(A===i.RED&&(X===i.FLOAT&&(ie=i.R32F),X===i.HALF_FLOAT&&(ie=i.R16F),X===i.UNSIGNED_BYTE&&(ie=i.R8),X===i.UNSIGNED_SHORT&&me&&(ie=me.R16_EXT),X===i.SHORT&&me&&(ie=me.R16_SNORM_EXT)),A===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(ie=i.R8UI),X===i.UNSIGNED_SHORT&&(ie=i.R16UI),X===i.UNSIGNED_INT&&(ie=i.R32UI),X===i.BYTE&&(ie=i.R8I),X===i.SHORT&&(ie=i.R16I),X===i.INT&&(ie=i.R32I)),A===i.RG&&(X===i.FLOAT&&(ie=i.RG32F),X===i.HALF_FLOAT&&(ie=i.RG16F),X===i.UNSIGNED_BYTE&&(ie=i.RG8),X===i.UNSIGNED_SHORT&&me&&(ie=me.RG16_EXT),X===i.SHORT&&me&&(ie=me.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(ie=i.RG8UI),X===i.UNSIGNED_SHORT&&(ie=i.RG16UI),X===i.UNSIGNED_INT&&(ie=i.RG32UI),X===i.BYTE&&(ie=i.RG8I),X===i.SHORT&&(ie=i.RG16I),X===i.INT&&(ie=i.RG32I)),A===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),X===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),X===i.UNSIGNED_INT&&(ie=i.RGB32UI),X===i.BYTE&&(ie=i.RGB8I),X===i.SHORT&&(ie=i.RGB16I),X===i.INT&&(ie=i.RGB32I)),A===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),X===i.UNSIGNED_INT&&(ie=i.RGBA32UI),X===i.BYTE&&(ie=i.RGBA8I),X===i.SHORT&&(ie=i.RGBA16I),X===i.INT&&(ie=i.RGBA32I)),A===i.RGB&&(X===i.UNSIGNED_SHORT&&me&&(ie=me.RGB16_EXT),X===i.SHORT&&me&&(ie=me.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),A===i.RGBA){const ne=de?Da:et.getTransfer(se);X===i.FLOAT&&(ie=i.RGBA32F),X===i.HALF_FLOAT&&(ie=i.RGBA16F),X===i.UNSIGNED_BYTE&&(ie=ne===rt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&me&&(ie=me.RGBA16_EXT),X===i.SHORT&&me&&(ie=me.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function g(F,A){let X;return F?A===null||A===Ii||A===$n?X=i.DEPTH24_STENCIL8:A===ni?X=i.DEPTH32F_STENCIL8:A===Ts&&(X=i.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ii||A===$n?X=i.DEPTH_COMPONENT24:A===ni?X=i.DEPTH_COMPONENT32F:A===Ts&&(X=i.DEPTH_COMPONENT16),X}function x(F,A){return y(F)===!0||F.isFramebufferTexture&&F.minFilter!==Et&&F.minFilter!==Dt?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function L(F){const A=new WeakRef(F);n.get(F).__ref=A,p.add(A),M.register(F,A,A)}function C(F){const A=n.get(F).__ref;A!==void 0&&(p.delete(A),M.unregister(A))}function D(F){R(F.target)}function I(F){U(F.target)}function R(F){F.removeEventListener("dispose",D),C(F),H(F),F.isVideoTexture&&c.delete(F),F.isHTMLTexture&&u.delete(F)}function U(F){F.removeEventListener("dispose",I),C(F),$(F)}function N(){for(const F of p){const A=F.deref();A!==void 0&&(A.isRenderTarget===!0?U(A):R(A))}p.clear(),u.clear()}function H(F){const A=n.get(F);if(A.__webglInit===void 0)return;const X=F.source,ae=f.get(X);if(ae){const se=ae[A.__cacheKey];se.usedTimes--,se.usedTimes===0&&B(F),Object.keys(ae).length===0&&f.delete(X)}n.remove(F)}function B(F){const A=n.get(F);i.deleteTexture(A.__webglTexture);const X=F.source,ae=f.get(X);delete ae[A.__cacheKey],r.memory.textures--}function $(F){const A=n.get(F);A.__depthDisposeCallback&&A.__depthDisposeCallback();const X=F.depthTexture;if(X&&X.renderTarget===F&&R(X),F.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(A.__webglFramebuffer[se]))for(let de=0;de<A.__webglFramebuffer[se].length;de++)i.deleteFramebuffer(A.__webglFramebuffer[se][de]);else i.deleteFramebuffer(A.__webglFramebuffer[se]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[se])}else{if(Array.isArray(A.__webglFramebuffer))for(let se=0;se<A.__webglFramebuffer.length;se++)i.deleteFramebuffer(A.__webglFramebuffer[se]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let se=0;se<A.__webglColorRenderbuffer.length;se++)A.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[se]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const ae=F.textures;for(let se=0,de=ae.length;se<de;se++){const me=n.get(ae[se]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),r.memory.textures--),n.remove(ae[se])}n.remove(F)}let W=0;function K(){W=0}function le(){return W}function he(F){W=F}function Ue(){const F=W;return F>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,F}function Q(F){const A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.mipmapsAutoUpdate),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function ue(F,A){const X=n.get(F);if(F.isVideoTexture&&Pt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&X.__version!==F.version){const ae=F.image;if(ae===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(X,F,A);return}}else F.isExternalTexture&&(X.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+A)}function xe(F,A){const X=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&X.__version!==F.version){dt(X,F,A);return}else F.isExternalTexture&&(X.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+A)}function Ie(F,A){const X=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&X.__version!==F.version){dt(X,F,A);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+A)}function z(F,A){const X=n.get(F);if(F.version>0&&X.__version!==F.version){ai(X,F,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+A)}const ee={[xs]:i.REPEAT,[Hi]:i.CLAMP_TO_EDGE,[Xr]:i.MIRRORED_REPEAT},Te={[Et]:i.NEAREST,[er]:i.NEAREST_MIPMAP_NEAREST,[Hl]:i.NEAREST_MIPMAP_LINEAR,[Dt]:i.LINEAR,[Rd]:i.LINEAR_MIPMAP_NEAREST,[Yn]:i.LINEAR_MIPMAP_LINEAR},we={[Fd]:i.NEVER,[Ah]:i.ALWAYS,[Ud]:i.LESS,[Eh]:i.LEQUAL,[Nd]:i.EQUAL,[Ch]:i.GEQUAL,[kd]:i.GREATER,[Od]:i.NOTEQUAL};function Fe(F,A){let X=A.magFilter,ae=A.minFilter;if(A.type===ni&&A.format!==$i&&A.format!==zi&&e.has("OES_texture_float_linear")===!1&&((X!==Et||ae!==Et&&ae!==er)&&Vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Et,ae=ae!==Et&&ae!==Dt&&A.mipmaps.length>0?er:Et),i.texParameteri(F,i.TEXTURE_WRAP_S,ee[A.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,ee[A.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,ee[A.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Te[X]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Te[ae]),A.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,we[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Et||A.minFilter!==Hl&&A.minFilter!==Yn||A.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const se=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Xe(F,A){let X=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",D),L(A));const ae=A.source;let se=f.get(ae);se===void 0&&(se={},f.set(ae,se));const de=Q(A);if(de!==F.__cacheKey){se[de]===void 0&&(se[de]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,X=!0),se[de].usedTimes++;const me=se[F.__cacheKey];me!==void 0&&(se[F.__cacheKey].usedTimes--,me.usedTimes===0&&B(A)),F.__cacheKey=de,F.__webglTexture=se[de].texture}return X}function qe(F,A,X){return Math.floor(Math.floor(F/X)/A)}function St(F,A,X,ae){const de=F.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,X,ae,A.data);else{de.sort((Ae,O)=>Ae.start-O.start);let me=0;for(let Ae=1;Ae<de.length;Ae++){const O=de[me],te=de[Ae],re=O.start+O.count,ce=qe(te.start,A.width,4),_e=qe(O.start,A.width,4);te.start<=re+1&&ce===_e&&qe(te.start+te.count-1,A.width,4)===ce?O.count=Math.max(O.count,te.start+te.count-O.start):(++me,de[me]=te)}de.length=me+1;const ie=t.getParameter(i.UNPACK_ROW_LENGTH),ne=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Ae=0,O=de.length;Ae<O;Ae++){const te=de[Ae],re=Math.floor(te.start/4),ce=Math.ceil(te.count/4),_e=re%A.width,Me=Math.floor(re/A.width),Oe=ce,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(i.TEXTURE_2D,0,_e,Me,Oe,oe,X,ae,A.data)}F.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function dt(F,A,X){let ae=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ae=i.TEXTURE_3D);const se=Xe(F,A),de=A.source;t.bindTexture(ae,F.__webglTexture,i.TEXTURE0+X);const me=n.get(de);if(de.version!==me.__version||se===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const oe=et.getPrimaries(et.workingColorSpace),Ye=A.colorSpace===Gi?null:et.getPrimaries(A.colorSpace),De=A.colorSpace===Gi||oe===Ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let ne=m(A.image,!1,s.maxTextureSize);ne=ke(A,ne);const fe=a.convert(A.format,A.colorSpace),Ae=a.convert(A.type);let O=b(A.internalFormat,fe,Ae,A.normalized,A.colorSpace,A.isVideoTexture);Fe(ae,A);let te;const re=A.mipmaps,ce=A.isVideoTexture!==!0,_e=me.__version===void 0||se===!0,Me=de.dataReady,Oe=x(A,ne);if(A.isDepthTexture)O=g(A.format===zi,A.type),_e&&(ce?t.texStorage2D(i.TEXTURE_2D,1,O,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,O,ne.width,ne.height,0,fe,Ae,null));else if(A.isDataTexture)if(re.length>0){ce&&_e&&t.texStorage2D(i.TEXTURE_2D,Oe,O,re[0].width,re[0].height);for(let oe=0,Ye=re.length;oe<Ye;oe++)te=re[oe],ce?Me&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,te.width,te.height,fe,Ae,te.data):t.texImage2D(i.TEXTURE_2D,oe,O,te.width,te.height,0,fe,Ae,te.data);A.generateMipmaps=!1}else ce?(_e&&t.texStorage2D(i.TEXTURE_2D,Oe,O,ne.width,ne.height),Me&&St(A,ne,fe,Ae)):t.texImage2D(i.TEXTURE_2D,0,O,ne.width,ne.height,0,fe,Ae,ne.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ce&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,O,re[0].width,re[0].height,ne.depth);for(let oe=0,Ye=re.length;oe<Ye;oe++)if(te=re[oe],A.format!==xi)if(fe!==null)if(ce){if(Me)if(A.layerUpdates.size>0){const De=Ac(te.width,te.height,A.format,A.type);for(const ye of A.layerUpdates){const $e=te.data.subarray(ye*De/te.data.BYTES_PER_ELEMENT,(ye+1)*De/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,ye,te.width,te.height,1,fe,$e)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,te.width,te.height,ne.depth,fe,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,O,te.width,te.height,ne.depth,0,te.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,te.width,te.height,ne.depth,fe,Ae,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,O,te.width,te.height,ne.depth,0,fe,Ae,te.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ce&&_e&&t.texStorage2D(i.TEXTURE_2D,Oe,O,re[0].width,re[0].height);for(let oe=0,Ye=re.length;oe<Ye;oe++)te=re[oe],A.format!==xi?fe!==null?ce?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,te.width,te.height,fe,te.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,O,te.width,te.height,0,te.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Me&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,te.width,te.height,fe,Ae,te.data):t.texImage2D(i.TEXTURE_2D,oe,O,te.width,te.height,0,fe,Ae,te.data)}else if(A.isDataArrayTexture)if(ce){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,O,ne.width,ne.height,ne.depth),Me)if(A.layerUpdates.size>0){const oe=Ac(ne.width,ne.height,A.format,A.type);for(const Ye of A.layerUpdates){const De=ne.data.subarray(Ye*oe/ne.data.BYTES_PER_ELEMENT,(Ye+1)*oe/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ye,ne.width,ne.height,1,fe,Ae,De)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,fe,Ae,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,O,ne.width,ne.height,ne.depth,0,fe,Ae,ne.data);else if(A.isData3DTexture)ce?(_e&&t.texStorage3D(i.TEXTURE_3D,Oe,O,ne.width,ne.height,ne.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,fe,Ae,ne.data)):t.texImage3D(i.TEXTURE_3D,0,O,ne.width,ne.height,ne.depth,0,fe,Ae,ne.data);else if(A.isFramebufferTexture){if(_e)if(ce)t.texStorage2D(i.TEXTURE_2D,Oe,O,ne.width,ne.height);else{let oe=ne.width,Ye=ne.height;for(let De=0;De<Oe;De++)t.texImage2D(i.TEXTURE_2D,De,O,oe,Ye,0,fe,Ae,null),oe>>=1,Ye>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const oe=i.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),ne.hasAttribute("drawable")||ne.setAttribute("drawable",""),ne.parentNode!==oe){oe.appendChild(ne),u.add(A),oe.onpaint=$e=>{const Ct=$e.changedElements;for(const gi of u)Ct.includes(gi.image)&&(gi.needsUpdate=!0)},oe.requestPaint();return}let Ye;try{Ye=oe.getElementImageDefaultSize(ne)}catch($e){if($e.name!=="InvalidStateError")throw $e;oe.requestPaint();return}const De=Math.ceil(Ye.width),ye=Math.ceil(Ye.height);if(De===0||ye===0)return;(_e||F.__width!==De||F.__height!==ye)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,De,ye,0,i.RGBA,i.UNSIGNED_BYTE,null),F.__width=De,F.__height=ye),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ne,{width:De,height:ye}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(re.length>0){if(ce&&_e){const oe=Ve(re[0]);t.texStorage2D(i.TEXTURE_2D,Oe,O,oe.width,oe.height)}for(let oe=0,Ye=re.length;oe<Ye;oe++)te=re[oe],ce?Me&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,fe,Ae,te):t.texImage2D(i.TEXTURE_2D,oe,O,fe,Ae,te);A.generateMipmaps=!1}else if(ce){if(_e){const oe=Ve(ne);t.texStorage2D(i.TEXTURE_2D,Oe,O,oe.width,oe.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,Ae,ne)}else t.texImage2D(i.TEXTURE_2D,0,O,fe,Ae,ne);y(A)&&A.mipmapsAutoUpdate===!0&&S(ae),me.__version=de.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function ai(F,A,X){if(A.image.length!==6)return;const ae=Xe(F,A),se=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+X);const de=n.get(se);if(se.version!==de.__version||ae===!0){t.activeTexture(i.TEXTURE0+X);const me=et.getPrimaries(et.workingColorSpace),ie=A.colorSpace===Gi?null:et.getPrimaries(A.colorSpace),ne=A.colorSpace===Gi||me===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);const fe=A.isCompressedTexture||A.image[0].isCompressedTexture,Ae=A.image[0]&&A.image[0].isDataTexture,O=[];for(let ye=0;ye<6;ye++)!fe&&!Ae?O[ye]=m(A.image[ye],!0,s.maxCubemapSize):O[ye]=Ae?A.image[ye].image:A.image[ye],O[ye]=ke(A,O[ye]);const te=O[0],re=a.convert(A.format,A.colorSpace),ce=a.convert(A.type);let _e=b(A.internalFormat,re,ce,A.normalized,A.colorSpace);const Me=A.isVideoTexture!==!0,Oe=de.__version===void 0||ae===!0,oe=se.dataReady;let Ye=x(A,te);Fe(i.TEXTURE_CUBE_MAP,A);let De;if(A.isDepthTexture){if(_e=g(A.format===zi,A.type),Oe)if(Me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,_e,te.width,te.height);else for(let ye=0;ye<6;ye++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,_e,te.width,te.height,0,re,ce,null)}else if(fe){Me&&Oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,_e,te.width,te.height);for(let ye=0;ye<6;ye++){De=O[ye].mipmaps;for(let $e=0;$e<De.length;$e++){const Ct=De[$e];A.format!==xi?re!==null?Me?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e,0,0,Ct.width,Ct.height,re,Ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e,_e,Ct.width,Ct.height,0,Ct.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e,0,0,Ct.width,Ct.height,re,ce,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e,_e,Ct.width,Ct.height,0,re,ce,Ct.data)}}}else{if(De=A.mipmaps,Me&&Oe){De.length>0&&Ye++;const ye=Ve(O[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,_e,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Ae){Me?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,O[ye].width,O[ye].height,re,ce,O[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,_e,O[ye].width,O[ye].height,0,re,ce,O[ye].data);for(let $e=0;$e<De.length;$e++){const gi=De[$e].image[ye].image;Me?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e+1,0,0,gi.width,gi.height,re,ce,gi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e+1,_e,gi.width,gi.height,0,re,ce,gi.data)}}else{Me?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,re,ce,O[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,_e,re,ce,O[ye]);for(let $e=0;$e<De.length;$e++){const Ct=De[$e];Me?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e+1,0,0,re,ce,Ct.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e+1,_e,re,ce,Ct.image[ye])}}}y(A)&&A.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),de.__version=se.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function gt(F,A,X,ae,se,de){const me=a.convert(X.format,X.colorSpace),ie=a.convert(X.type),ne=b(X.internalFormat,me,ie,X.normalized,X.colorSpace),fe=n.get(A),Ae=n.get(X);if(Ae.__renderTarget=A,!fe.__hasExternalTextures){const O=Math.max(1,A.width>>de),te=Math.max(1,A.height>>de);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,de,ne,O,te,A.depth,0,me,ie,null):t.texImage2D(se,de,ne,O,te,0,me,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),pe(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,se,Ae.__webglTexture,0,_t(A)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,se,Ae.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function mi(F,A,X){if(i.bindRenderbuffer(i.RENDERBUFFER,F),A.depthBuffer){const ae=A.depthTexture,se=ae&&ae.isDepthTexture?ae.type:null,de=g(A.stencilBuffer,se),me=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t(A),de,A.width,A.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t(A),de,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,de,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,F)}else{const ae=A.textures;for(let se=0;se<ae.length;se++){const de=ae[se],me=a.convert(de.format,de.colorSpace),ie=a.convert(de.type),ne=b(de.internalFormat,me,ie,de.normalized,de.colorSpace);pe(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t(A),ne,A.width,A.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t(A),ne,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ne,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(F,A,X){const ae=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const se=n.get(A.depthTexture);se.__renderTarget=A;const de=ae?A.depthTexture.image[0]:A.depthTexture.image;(!se.__webglTexture||de.width!==A.width||de.height!==A.height)&&(de.width=A.width,de.height=A.height,A.depthTexture.needsUpdate=!0),ae?z(A.depthTexture,0):ue(A.depthTexture,0);const me=se.__webglTexture,ie=_t(A),ne=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,fe=A.depthTexture.format===zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===$i)pe(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,ne,me,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,fe,ne,me,0);else if(A.depthTexture.format===zi)pe(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,ne,me,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,fe,ne,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ei(F){const A=n.get(F),X=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){const ae=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ae){const se=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ae.removeEventListener("dispose",se)};ae.addEventListener("dispose",se),A.__depthDisposeCallback=se}A.__boundDepthTexture=ae}if(F.depthTexture&&!A.__autoAllocateDepthBuffer)if(X)for(let ae=0;ae<6;ae++)kt(A.__webglFramebuffer[ae],F,ae);else F.texture.mipmaps.length>0?kt(A.__webglFramebuffer[0],F,0):kt(A.__webglFramebuffer,F,0);else if(X){A.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ae]),A.__webglDepthbuffer[ae]===void 0)A.__webglDepthbuffer[ae]=i.createRenderbuffer(),mi(A.__webglDepthbuffer[ae],F,!1);else{const se=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=A.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,de)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),mi(A.__webglDepthbuffer,F,!1);else{const se=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,de)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ri(F,A,X){const ae=n.get(F);A!==void 0&&gt(ae.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&ei(F)}function oi(F){const A=F.texture,X=n.get(F),ae=n.get(A);F.addEventListener("dispose",I),L(F);const se=F.textures,de=F.isWebGLCubeRenderTarget===!0,me=se.length>1;if(me||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=A.version,r.memory.textures++),de){X.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(A.mipmaps.length>0){X.__webglFramebuffer[ie]=[];for(let ne=0;ne<A.mipmaps.length;ne++)X.__webglFramebuffer[ie][ne]=i.createFramebuffer()}else X.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(A.mipmaps.length>0){X.__webglFramebuffer=[];for(let ie=0;ie<A.mipmaps.length;ie++)X.__webglFramebuffer[ie]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(me)for(let ie=0,ne=se.length;ie<ne;ie++){const fe=n.get(se[ie]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),r.memory.textures++)}if(F.samples>0&&pe(F)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ie=0;ie<se.length;ie++){const ne=se[ie];X.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[ie]);const fe=a.convert(ne.format,ne.colorSpace),Ae=a.convert(ne.type),O=b(ne.internalFormat,fe,Ae,ne.normalized,ne.colorSpace,F.isXRRenderTarget===!0),te=_t(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,O,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,X.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),mi(X.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),Fe(i.TEXTURE_CUBE_MAP,A);for(let ie=0;ie<6;ie++)if(A.mipmaps.length>0)for(let ne=0;ne<A.mipmaps.length;ne++)gt(X.__webglFramebuffer[ie][ne],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ne);else gt(X.__webglFramebuffer[ie],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);y(A)?S(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(me){for(let ie=0,ne=se.length;ie<ne;ie++){const fe=se[ie],Ae=n.get(fe);let O=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(O=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,Ae.__webglTexture),Fe(O,fe),gt(X.__webglFramebuffer,F,fe,i.COLOR_ATTACHMENT0+ie,O,0),y(fe)&&S(O)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ie=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,ae.__webglTexture),Fe(ie,A),A.mipmaps.length>0)for(let ne=0;ne<A.mipmaps.length;ne++)gt(X.__webglFramebuffer[ne],F,A,i.COLOR_ATTACHMENT0,ie,ne);else gt(X.__webglFramebuffer,F,A,i.COLOR_ATTACHMENT0,ie,0);y(A)?S(ie):A.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&ei(F)}function V(F){const A=F.textures;for(let X=0,ae=A.length;X<ae;X++){const se=A[X];if(y(se)&&se.mipmapsAutoUpdate===!0){const de=T(F),me=n.get(se).__webglTexture;t.bindTexture(de,me),S(de),t.unbindTexture()}}}const li=[];function vt(F){if(F.samples>0){if(pe(F)===!1){const A=F.textures,X=F.width,ae=F.height;let se=i.COLOR_BUFFER_BIT;const de=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(F),ie=A.length>1;if(ie)for(let fe=0;fe<A.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let fe=0;fe<A.length;fe++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);const Ae=n.get(A[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ae,0)}i.blitFramebuffer(0,0,X,ae,0,0,X,ae,se,i.NEAREST),o===!0&&(li.length=0,li.push(i.COLOR_ATTACHMENT0+fe),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&li.push(de),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,li))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let fe=0;fe<A.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);const Ae=n.get(A[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,Ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&o){const A=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function _t(F){return Math.min(s.maxSamples,F.samples)}function pe(F){const A=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Pt(F){const A=r.render.frame;c.get(F)!==A&&(c.set(F,A),F.update())}function ke(F,A){const X=F.colorSpace,ae=F.format,se=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||X!==La&&X!==Gi&&(et.getTransfer(X)===rt?(ae!==xi||se!==Qt)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",X)),A}function Ve(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(h.width=F.naturalWidth||F.width,h.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(h.width=F.displayWidth,h.height=F.displayHeight):(h.width=F.width,h.height=F.height),h}this.allocateTextureUnit=Ue,this.resetTextureUnits=K,this.getTextureUnits=le,this.setTextureUnits=he,this.setTexture2D=ue,this.setTexture2DArray=xe,this.setTexture3D=Ie,this.setTextureCube=z,this.rebindTextures=ri,this.setupRenderTarget=oi,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=ei,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=pe,this.dispose=N}function Ov(i,e){function t(n,s=Gi){let a;const r=et.getTransfer(s);if(n===Qt)return i.UNSIGNED_BYTE;if(n===Ho)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yh)return i.BYTE;if(n===Sh)return i.SHORT;if(n===Ts)return i.UNSIGNED_SHORT;if(n===Go)return i.INT;if(n===Ii)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===Yt)return i.HALF_FLOAT;if(n===Th)return i.ALPHA;if(n===wh)return i.RGB;if(n===xi)return i.RGBA;if(n===$i)return i.DEPTH_COMPONENT;if(n===zi)return i.DEPTH_STENCIL;if(n===Wo)return i.RED;if(n===Xo)return i.RED_INTEGER;if(n===bn)return i.RG;if(n===qo)return i.RG_INTEGER;if(n===Yo)return i.RGBA_INTEGER;if(n===Sa||n===ba||n===xa||n===Ta)if(r===rt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Sa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ta)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Sa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ta)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qr||n===Yr||n===$r||n===Kr)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===qr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$r)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zr||n===Jr||n===Qr||n===jr||n===eo||n===Pa||n===to)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Zr||n===Jr)return r===rt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Qr)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===jr)return a.COMPRESSED_R11_EAC;if(n===eo)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Pa)return a.COMPRESSED_RG11_EAC;if(n===to)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===io||n===no||n===so||n===ao||n===ro||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===io)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===no)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===so)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ao)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ro)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oo)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lo)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===co)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ho)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uo)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fo)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===po)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mo)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===go)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vo||n===_o||n===Mo)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===vo)return r===rt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_o)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Mo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yo||n===So||n===Ra||n===bo)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===yo)return a.COMPRESSED_RED_RGTC1_EXT;if(n===So)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ra)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$n?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zv=`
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

}`;class Gv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new zh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ct({vertexShader:Bv,fragmentShader:zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hv extends xn{constructor(e,t){super();const n=this;let s=null,a=1,r=null,l="local-floor",o=1,h=null,c=null,u=null,d=null,f=null,p=null;const M=typeof XRWebGLBinding<"u",_=new Gv,v={},m=t.getContextAttributes();let y=null,S=null;const T=[],b=[],g=new Ce;let x=null,L=null;const C=new di;C.viewport=new pt;const D=new di;D.viewport=new pt;const I=[C,D],R=new Yf;let U=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ue=T[Q];return ue===void 0&&(ue=new cr,T[Q]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(Q){let ue=T[Q];return ue===void 0&&(ue=new cr,T[Q]=ue),ue.getGripSpace()},this.getHand=function(Q){let ue=T[Q];return ue===void 0&&(ue=new cr,T[Q]=ue),ue.getHandSpace()};function H(Q){const ue=b.indexOf(Q.inputSource);if(ue===-1)return;const xe=T[ue];xe!==void 0&&(xe.update(Q.inputSource,Q.frame,h||r),xe.dispatchEvent({type:Q.type,data:Q.inputSource}))}function B(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",$);for(let Q=0;Q<T.length;Q++){const ue=b[Q];ue!==null&&(b[Q]=null,T[Q].disconnect(ue))}U=null,N=null,_.reset();for(const Q in v)delete v[Q];if(e.setRenderTarget(y),f=null,d=null,u=null,s=null,S=null,Ue.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(g.width,g.height,!1),L!==null){const Q=L.camera;Q.fov=L.fov,Q.zoom=L.zoom,Q.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,n.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){l=Q,n.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||r},this.setReferenceSpace=function(Q){h=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",B),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Ie=null,z=null;m.depth&&(z=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=m.stencil?zi:$i,Ie=m.stencil?$n:Ii);const ee={colorFormat:t.RGBA8,depthFormat:z,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(ee),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new $t(d.textureWidth,d.textureHeight,{format:xi,type:Qt,depthTexture:new Kn(d.textureWidth,d.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const xe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new $t(f.framebufferWidth,f.framebufferHeight,{format:xi,type:Qt,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(o),h=null,r=await s.requestReferenceSpace(l),Ue.setContext(s),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(Q){for(let ue=0;ue<Q.removed.length;ue++){const xe=Q.removed[ue],Ie=b.indexOf(xe);Ie>=0&&(b[Ie]=null,T[Ie].disconnect(xe))}for(let ue=0;ue<Q.added.length;ue++){const xe=Q.added[ue];let Ie=b.indexOf(xe);if(Ie===-1){for(let ee=0;ee<T.length;ee++)if(ee>=b.length){b.push(xe),Ie=ee;break}else if(b[ee]===null){b[ee]=xe,Ie=ee;break}if(Ie===-1)break}const z=T[Ie];z&&z.connect(xe)}}function W(Q,ue){ue===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ue.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ue=Q.near,xe=Q.far;_.texture!==null&&(_.depthNear>0&&(ue=_.depthNear),_.depthFar>0&&(xe=_.depthFar)),R.near=D.near=C.near=ue,R.far=D.far=C.far=xe,(U!==R.near||N!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),U=R.near,N=R.far),R.layers.mask=Q.layers.mask|6,C.layers.mask=R.layers.mask&-5,D.layers.mask=R.layers.mask&-3;const Ie=Q.parent,z=R.cameras;W(R,Ie);for(let ee=0;ee<z.length;ee++)W(z[ee],Ie);R.projectionMatrix.copy(C.projectionMatrix),R.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&Q.isPerspectiveCamera&&(L={camera:Q,fov:Q.fov,zoom:Q.zoom}),K(Q,R,Ie)};function K(Q,ue,xe){xe===null?Q.matrix.copy(ue.matrixWorld):(Q.matrix.copy(xe.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ue.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ue.projectionMatrix),Q.projectionMatrixInverse.copy(ue.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Es*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&f===null))return o},this.setFoveation=function(Q){o=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(R)},this.getCameraTexture=function(Q){return v[Q]};let le=null;function he(Q,ue){if(c=ue.getViewerPose(h||r),p=ue,c!==null){const xe=c.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Ie=!1;xe.length!==R.cameras.length&&(R.cameras.length=0,Ie=!0);for(let we=0;we<xe.length;we++){const Fe=xe[we];let Xe=null;if(f!==null)Xe=f.getViewport(Fe);else{const St=u.getViewSubImage(d,Fe);Xe=St.viewport,we===0&&(e.setRenderTargetTextures(S,St.colorTexture,St.depthStencilTexture),e.setRenderTarget(S))}let qe=I[we];qe===void 0&&(qe=new di,qe.layers.enable(we),qe.viewport=new pt,I[we]=qe),qe.matrix.fromArray(Fe.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(Fe.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),we===0&&(R.matrix.copy(qe.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Ie===!0&&R.cameras.push(qe)}const z=s.enabledFeatures;if(z&&z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();const we=u.getDepthInformation(xe[0]);we&&we.isValid&&we.texture&&_.init(we,s.renderState)}if(z&&z.includes("camera-access")&&M){e.state.unbindTexture(),u=n.getBinding();for(let we=0;we<xe.length;we++){const Fe=xe[we].camera;if(Fe){let Xe=v[Fe];Xe||(Xe=new zh,v[Fe]=Xe);const qe=u.getCameraImage(Fe);Xe.sourceTexture=qe}}}}for(let xe=0;xe<T.length;xe++){const Ie=b[xe],z=T[xe];Ie!==null&&z!==void 0&&z.update(Ie,ue,h||r)}le&&le(Q,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),p=null}const Ue=new Xh;Ue.setAnimationLoop(he),this.setAnimationLoop=function(Q){le=Q},this.dispose=function(){}}}const Vv=new st,iu=new We;iu.set(-1,0,0,0,1,0,0,0,1);function Wv(i,e){function t(_,v){_.matrixAutoUpdate===!0&&_.updateMatrix(),v.value.copy(_.matrix)}function n(_,v){v.color.getRGB(_.fogColor.value,Gh(i)),v.isFog?(_.fogNear.value=v.near,_.fogFar.value=v.far):v.isFogExp2&&(_.fogDensity.value=v.density)}function s(_,v,m,y,S){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?a(_,v):v.isMeshLambertMaterial?(a(_,v),v.envMap&&(_.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(a(_,v),u(_,v)):v.isMeshPhongMaterial?(a(_,v),c(_,v),v.envMap&&(_.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(a(_,v),d(_,v),v.isMeshPhysicalMaterial&&f(_,v,S)):v.isMeshMatcapMaterial?(a(_,v),p(_,v)):v.isMeshDepthMaterial?a(_,v):v.isMeshDistanceMaterial?(a(_,v),M(_,v)):v.isMeshNormalMaterial?a(_,v):v.isLineBasicMaterial?(r(_,v),v.isLineDashedMaterial&&l(_,v)):v.isPointsMaterial?o(_,v,m,y):v.isSpriteMaterial?h(_,v):v.isShadowMaterial?(_.color.value.copy(v.color),_.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function a(_,v){_.opacity.value=v.opacity,v.color&&_.diffuse.value.copy(v.color),v.emissive&&_.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(_.map.value=v.map,t(v.map,_.mapTransform)),v.alphaMap&&(_.alphaMap.value=v.alphaMap,t(v.alphaMap,_.alphaMapTransform)),v.bumpMap&&(_.bumpMap.value=v.bumpMap,t(v.bumpMap,_.bumpMapTransform),_.bumpScale.value=v.bumpScale,v.side===jt&&(_.bumpScale.value*=-1)),v.normalMap&&(_.normalMap.value=v.normalMap,t(v.normalMap,_.normalMapTransform),_.normalScale.value.copy(v.normalScale),v.side===jt&&_.normalScale.value.negate()),v.displacementMap&&(_.displacementMap.value=v.displacementMap,t(v.displacementMap,_.displacementMapTransform),_.displacementScale.value=v.displacementScale,_.displacementBias.value=v.displacementBias),v.emissiveMap&&(_.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,_.emissiveMapTransform)),v.specularMap&&(_.specularMap.value=v.specularMap,t(v.specularMap,_.specularMapTransform)),v.alphaTest>0&&(_.alphaTest.value=v.alphaTest);const m=e.get(v),y=m.envMap,S=m.envMapRotation;y&&(_.envMap.value=y,_.envMapRotation.value.setFromMatrix4(Vv.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(iu),_.reflectivity.value=v.reflectivity,_.ior.value=v.ior,_.refractionRatio.value=v.refractionRatio),v.lightMap&&(_.lightMap.value=v.lightMap,_.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,_.lightMapTransform)),v.aoMap&&(_.aoMap.value=v.aoMap,_.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,_.aoMapTransform))}function r(_,v){_.diffuse.value.copy(v.color),_.opacity.value=v.opacity,v.map&&(_.map.value=v.map,t(v.map,_.mapTransform))}function l(_,v){_.dashSize.value=v.dashSize,_.totalSize.value=v.dashSize+v.gapSize,_.scale.value=v.scale}function o(_,v,m,y){_.diffuse.value.copy(v.color),_.opacity.value=v.opacity,_.size.value=v.size*m,_.scale.value=y*.5,v.map&&(_.map.value=v.map,t(v.map,_.uvTransform)),v.alphaMap&&(_.alphaMap.value=v.alphaMap,t(v.alphaMap,_.alphaMapTransform)),v.alphaTest>0&&(_.alphaTest.value=v.alphaTest)}function h(_,v){_.diffuse.value.copy(v.color),_.opacity.value=v.opacity,_.rotation.value=v.rotation,v.map&&(_.map.value=v.map,t(v.map,_.mapTransform)),v.alphaMap&&(_.alphaMap.value=v.alphaMap,t(v.alphaMap,_.alphaMapTransform)),v.alphaTest>0&&(_.alphaTest.value=v.alphaTest)}function c(_,v){_.specular.value.copy(v.specular),_.shininess.value=Math.max(v.shininess,1e-4)}function u(_,v){v.gradientMap&&(_.gradientMap.value=v.gradientMap)}function d(_,v){_.metalness.value=v.metalness,v.metalnessMap&&(_.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,_.metalnessMapTransform)),_.roughness.value=v.roughness,v.roughnessMap&&(_.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,_.roughnessMapTransform)),v.envMap&&(_.envMapIntensity.value=v.envMapIntensity)}function f(_,v,m){_.ior.value=v.ior,v.diffuseRoughness>0&&(_.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),v.sheen>0&&(_.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),_.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(_.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,_.sheenColorMapTransform)),v.sheenRoughnessMap&&(_.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,_.sheenRoughnessMapTransform))),v.clearcoat>0&&(_.clearcoat.value=v.clearcoat,_.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(_.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,_.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(_.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===jt&&_.clearcoatNormalScale.value.negate())),v.dispersion>0&&(_.dispersion.value=v.dispersion),v.retroreflectivity>0&&(_.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(_.iridescence.value=v.iridescence,_.iridescenceIOR.value=v.iridescenceIOR,_.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(_.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,_.iridescenceMapTransform)),v.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),v.transmission>0&&(_.transmission.value=v.transmission,_.transmissionSamplerMap.value=m.texture,_.transmissionSamplerSize.value.set(m.width,m.height),v.transmissionMap&&(_.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,_.transmissionMapTransform)),_.thickness.value=v.thickness,v.thicknessMap&&(_.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=v.attenuationDistance,_.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(_.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(_.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=v.specularIntensity,_.specularColor.value.copy(v.specularColor),v.specularColorMap&&(_.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,_.specularColorMapTransform)),v.specularIntensityMap&&(_.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,_.specularIntensityMapTransform))}function p(_,v){v.matcap&&(_.matcap.value=v.matcap)}function M(_,v){const m=e.get(v).light;_.referencePosition.value.setFromMatrixPosition(m.matrixWorld),_.nearDistance.value=m.shadow.camera.near,_.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xv(i,e,t,n){let s={},a={};function r(m,y){const S=y.program;n.uniformBlockBinding(m,S,s[m.id])}function l(m,y){let S=s[m.id];S===void 0&&(p(m),S=o(m),s[m.id]=S,m.addEventListener("dispose",_));const T=y.program;n.updateUBOMapping(m,T);const b=e.render.frame;a[m.id]!==b&&(h(m),a[m.id]=b)}function o(m){const y=i.createBuffer(),S=m.__size,T=m.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function h(m){const y=s[m.id],S=m.uniforms,T=m.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,g=S.length;b<g;b++){const x=S[b];if(Array.isArray(x))for(let L=0,C=x.length;L<C;L++)c(x[L],b,L,T);else c(x,b,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(m,y,S,T){if(d(m,y,S,T)===!0){const b=m.__offset,g=m.value;if(Array.isArray(g)){let x=0;for(let L=0;L<g.length;L++){const C=g[L],D=M(C,!0);u(C,m.__data,x),x+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,m.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,m.__data)}}function u(m,y,S){typeof m=="number"||typeof m=="boolean"?y[S]=m:m.isMatrix3?(y[S]=m.elements[0],y[S+1]=m.elements[1],y[S+2]=m.elements[2],y[S+3]=0,y[S+4]=m.elements[3],y[S+5]=m.elements[4],y[S+6]=m.elements[5],y[S+7]=0,y[S+8]=m.elements[6],y[S+9]=m.elements[7],y[S+10]=m.elements[8],y[S+11]=0):ArrayBuffer.isView(m)?y.set(m.subarray(0,y.length-S),S):m.toArray(y,S)}function d(m,y,S,T){const b=m.value,g=y+"_"+S;if(Array.isArray(b)){T[g]===void 0&&(T[g]=[]);const x=T[g];let L=!1;for(let C=0;C<b.length;C++)f(b[C],x,C)===!0&&(L=!0);return L}return f(b,T,g)}function f(m,y,S){if(y[S]===void 0)return typeof m=="number"||typeof m=="boolean"?y[S]=m:ArrayBuffer.isView(m)?y[S]=m.slice():y[S]=m.clone(),!0;{const T=y[S];if(typeof m=="number"||typeof m=="boolean"){if(T!==m)return y[S]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(T.equals(m)===!1)return T.copy(m),!0}}return!1}function p(m){const y=m.uniforms;let S=0;const T=16;for(let g=0,x=y.length;g<x;g++){const L=Array.isArray(y[g])?y[g]:[y[g]];for(let C=0,D=L.length;C<D;C++){const I=L[C],R=Array.isArray(I.value)?I.value:[I.value],U=Array.isArray(y[g])||Array.isArray(I.value);let N=S;for(let B=0,$=R.length;B<$;B++){const W=R[B],K=M(W,U),le=S%T,he=le%K.boundary,Ue=le+he;S+=he,Ue!==0&&T-Ue<K.storage&&(S+=T-Ue),B===0&&(N=S),S+=K.storage}const H=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new H((S-N)/Float32Array.BYTES_PER_ELEMENT),I.__offset=N}}const b=S%T;return b>0&&(S+=T-b),m.__size=S,m.__cache={},this}function M(m,y){const S={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(S.boundary=4,S.storage=4):m.isVector2?(S.boundary=8,S.storage=8):m.isVector3||m.isColor?(S.boundary=16,S.storage=12):m.isVector4?(S.boundary=16,S.storage=16):m.isMatrix3?(S.boundary=16,S.storage=48):m.isMatrix4?(S.boundary=16,S.storage=64):m.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(S.boundary=16,S.storage=m.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",m),y===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function _(m){const y=m.target;y.removeEventListener("dispose",_),i.deleteBuffer(s[y.id]),delete s[y.id],delete a[y.id]}function v(){for(const m in s)i.deleteBuffer(s[m]);s={},a={}}return{bind:r,update:l,dispose:v}}const qv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Pi=null;function Yv(){return Pi===null&&(Pi=new kh(qv,16,16,bn,Yt),Pi.name="DFG_LUT",Pi.minFilter=Dt,Pi.magFilter=Dt,Pi.wrapS=Hi,Pi.wrapT=Hi,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}class $v{constructor(e={}){const{canvas:t=Gd(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Qt}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const M=f,_=new Set([Yo,qo,Xo]),v=new Set([Qt,Ii,Ts,$n,Ho,Vo]),m=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]};let T=null,b=null;const g=[],x=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let D=!1,I=null,R=null,U=null,N=null;this._outputColorSpace=xt;let H=0,B=0,$=null,W=-1,K=null;const le=new pt,he=new pt;let Ue=null;const Q=new He(0);let ue=0,xe=t.width,Ie=t.height,z=1,ee=null,Te=null;const we=new pt(0,0,xe,Ie),Fe=new pt(0,0,xe,Ie);let Xe=!1;const qe=new Cs,St=new el;let dt=!1,ai=!1;const gt=new st,mi=new k,kt=new pt,ei={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ri=!1;function oi(){return $===null?z:1}let V=n;function li(P,G){return t.getContext(P,G)}let vt,_t,pe,Pt,ke,Ve,F,A,X,ae,se,de,me,ie,ne,fe,Ae,O,te,re,ce,_e,Me;try{const P={alpha:!0,depth:s,stencil:a,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Fo}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",ye,!1),V===null){const G="webgl2";if(V=li(G,P),V===null)throw li(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(P){throw t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),nt("WebGLRenderer: "+P.message),P}function Oe(){vt=new J0(V),vt.init(),ce=new Ov(V,vt),_t=new z0(V,vt,e,ce),pe=new Nv(V,vt),_t.reversedDepthBuffer&&d&&pe.buffers.depth.setReversed(!0),R=V.createFramebuffer(),U=V.createFramebuffer(),N=V.createFramebuffer(),Pt=new eg(V),ke=new bv,Ve=new kv(V,vt,pe,ke,_t,ce,Pt),F=new Z0(C),A=new Qf(V),_e=new O0(V,A),X=new Q0(V,A,Pt,_e),ae=new ig(V,X,A,_e,Pt),O=new tg(V,_t,Ve),ne=new G0(ke),se=new Sv(C,F,vt,_t,_e,ne),de=new Wv(C,ke),me=new Tv,ie=new Rv(vt),Ae=new k0(C,F,pe,ae,p,o),fe=new Uv(C,ae,_t),Me=new Xv(V,Pt,_t,pe),te=new B0(V,vt,Pt),re=new j0(V,vt,Pt),Pt.programs=se.programs,C.capabilities=_t,C.extensions=vt,C.properties=ke,C.renderLists=me,C.shadowMap=fe,C.state=pe,C.info=Pt}M!==Qt&&(L=new sg(M,t.width,t.height,l,s,a));const oe=new Hv(C,V);this.xr=oe,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const P=vt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=vt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(P){P===void 0||P===z||(z=P,this.setSize(xe,Ie,!1))},this.getSize=function(P){return P.set(xe,Ie)},this.setSize=function(P,G,Z=!0){if(oe.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=P,Ie=G,t.width=Math.floor(P*z),t.height=Math.floor(G*z),Z===!0&&(t.style.width=P+"px",t.style.height=G+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,P,G)},this.getDrawingBufferSize=function(P){return P.set(xe*z,Ie*z).floor()},this.setDrawingBufferSize=function(P,G,Z){xe=P,Ie=G,z=Z,t.width=Math.floor(P*Z),t.height=Math.floor(G*Z),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,P,G)},this.setEffects=function(P){if(M===Qt){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let G=0;G<P.length;G++)if(P[G].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(le)},this.getViewport=function(P){return P.copy(we)},this.setViewport=function(P,G,Z,q){P.isVector4?we.set(P.x,P.y,P.z,P.w):we.set(P,G,Z,q),pe.viewport(le.copy(we).multiplyScalar(oi()).round())},this.getScissor=function(P){return P.copy(Fe)},this.setScissor=function(P,G,Z,q){P.isVector4?Fe.set(P.x,P.y,P.z,P.w):Fe.set(P,G,Z,q),pe.scissor(he.copy(Fe).multiplyScalar(oi()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(P){pe.setScissorTest(Xe=P)},this.setOpaqueSort=function(P){ee=P},this.setTransparentSort=function(P){Te=P},this.getClearColor=function(P){return P.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(P=!0,G=!0,Z=!0){let q=0;if(P){let Y=!1;if($!==null){const ge=$.texture.format;Y=_.has(ge)}if(Y){const ge=$.texture.type,Pe=v.has(ge),ve=Ae.getClearColor(),be=Ae.getClearAlpha(),Ne=ve.r,ze=ve.g,je=ve.b;Pe?(m[0]=Ne,m[1]=ze,m[2]=je,m[3]=be,V.clearBufferuiv(V.COLOR,0,m)):(y[0]=Ne,y[1]=ze,y[2]=je,y[3]=be,V.clearBufferiv(V.COLOR,0,y))}else q|=V.COLOR_BUFFER_BIT}G&&(q|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&V.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),I=P},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),L!==null&&L.dispose(),Ae.dispose(),me.dispose(),ie.dispose(),Ve.dispose(),ke.dispose(),F.dispose(),ae.dispose(),X.dispose(),_e.dispose(),Me.dispose(),se.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",vl),oe.removeEventListener("sessionend",_l),ln.stop()};function Ye(P){P.preventDefault(),Xl("WebGLRenderer: Context Lost."),D=!0}function De(){Xl("WebGLRenderer: Context Restored."),D=!1;const P=Pt.autoReset,G=fe.enabled,Z=fe.autoUpdate,q=fe.needsUpdate,Y=fe.type;Oe(),Pt.autoReset=P,fe.enabled=G,fe.autoUpdate=Z,fe.needsUpdate=q,fe.type=Y}function ye(P){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function $e(P){const G=P.target;G.removeEventListener("dispose",$e),Ct(G)}function Ct(P){gi(P),ke.remove(P)}function gi(P){const G=ke.get(P).programs;G!==void 0&&(G.forEach(function(Z){se.releaseProgram(Z)}),(P.isShaderMaterial||P.isNodeMaterial)&&se.releaseShaderCache(P))}this.renderBufferDirect=function(P,G,Z,q,Y,ge){G===null&&(G=ei);const Pe=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,ve=ru(P,G,Z,q,Y);pe.setMaterial(q,Pe);let be=Z.index,Ne=1;if(q.wireframe===!0){if(be=X.getWireframeAttribute(Z),be===void 0)return;Ne=2}const ze=Z.drawRange,je=Z.attributes.position;let Le=ze.start*Ne,Je=(ze.start+ze.count)*Ne;ge!==null&&(Le=Math.max(Le,ge.start*Ne),Je=Math.min(Je,(ge.start+ge.count)*Ne)),be!==null?(Le=Math.max(Le,0),Je=Math.min(Je,be.count)):je!=null&&(Le=Math.max(Le,0),Je=Math.min(Je,je.count));const Tt=Je-Le;if(Tt<0||Tt===1/0)return;_e.setup(Y,q,ve,Z,be);let ft,ut=te;if(be!==null&&(ft=A.get(be),ut=re,ut.setIndex(ft)),Y.isMesh)q.wireframe===!0?(pe.setLineWidth(q.wireframeLinewidth*oi()),ut.setMode(V.LINES)):ut.setMode(V.TRIANGLES);else if(Y.isLine){let Ht=q.linewidth;Ht===void 0&&(Ht=1),pe.setLineWidth(Ht*oi()),Y.isLineSegments?ut.setMode(V.LINES):Y.isLineLoop?ut.setMode(V.LINE_LOOP):ut.setMode(V.LINE_STRIP)}else Y.isPoints?ut.setMode(V.POINTS):Y.isSprite&&ut.setMode(V.TRIANGLES);if(Y.isBatchedMesh)if(vt.get("WEBGL_multi_draw"))ut.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Ht=Y._multiDrawStarts,Re=Y._multiDrawCounts,Zt=Y._multiDrawCount,at=be?A.get(be).bytesPerElement:1,cn=ke.get(q).currentProgram.getUniforms();for(let Vt=0;Vt<Zt;Vt++)cn.setValue(V,"_gl_DrawID",Vt),ut.render(Ht[Vt]/at,Re[Vt])}else if(Y.isInstancedMesh)ut.renderInstances(Le,Tt,Y.count);else if(Z.isInstancedBufferGeometry){const Ht=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Re=Math.min(Z.instanceCount,Ht);ut.renderInstances(Le,Tt,Re)}else ut.render(Le,Tt)};function gl(P,G,Z,q){I!==null&&P.isNodeMaterial&&I.setObject(q,P),dt===!0&&ne.setState(P,Z,!1),P.transparent===!0&&P.side===qt&&P.forceSinglePass===!1?(P.side=jt,P.needsUpdate=!0,ns(P,G,q),P.side=yn,P.needsUpdate=!0,ns(P,G,q),P.side=qt):ns(P,G,q)}this.compile=function(P,G,Z=null){Z===null&&(Z=P),I!==null&&I.renderStart(P,G,Z),b=ie.get(Z),b.init(G),x.push(b),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(G.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),P!==Z&&P.traverseVisible(function(Y){Y.isLight&&Y.layers.test(G.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),b.setupLights(),I!==null&&I.updateLights(b.state.lightsArray),ai=this.localClippingEnabled,dt=ne.init(this.clippingPlanes,ai),dt===!0&&ne.setGlobalState(this.clippingPlanes,G),I!==null&&fe.render(b.state.shadowsArray,Z,G);const q=new Set;return P.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const ge=Y.material;if(ge)if(Array.isArray(ge))for(let Pe=0;Pe<ge.length;Pe++){const ve=ge[Pe];gl(ve,Z,G,Y),q.add(ve)}else gl(ge,Z,G,Y),q.add(ge)}),b=x.pop(),I!==null&&I.renderEnd(),q},this.compileAsync=function(P,G,Z=null){const q=this.compile(P,G,Z);return new Promise(Y=>{function ge(){if(q.forEach(function(Pe){const be=ke.get(Pe).currentProgram;(be===void 0||be.isReady())&&q.delete(Pe)}),q.size===0){Y(P);return}setTimeout(ge,10)}vt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let $a=null;function su(P){$a&&$a(P)}function vl(){ln.stop()}function _l(){ln.start()}const ln=new Xh;ln.setAnimationLoop(su),typeof self<"u"&&ln.setContext(self),this.setAnimationLoop=function(P){$a=P,oe.setAnimationLoop(P),P===null?ln.stop():ln.start()},oe.addEventListener("sessionstart",vl),oe.addEventListener("sessionend",_l),this.render=function(P,G){if(G!==void 0&&G.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;I!==null&&I.renderStart(P,G);const Z=oe.enabled===!0&&oe.isPresenting===!0,q=L!==null&&($===null||Z)&&L.begin(C,$);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(G),G=oe.getCamera()),P.isScene===!0&&P.onBeforeRender(C,P,G,$),b=ie.get(P,x.length),b.init(G),b.state.textureUnits=Ve.getTextureUnits(),x.push(b),gt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?St.setFromArrayCamera(G):qe.setFromProjectionMatrix(gt,Ti,G.reversedDepth),ai=this.localClippingEnabled,dt=ne.init(this.clippingPlanes,ai),T=me.get(P,g.length),T.init(),g.push(T),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){const Pe=C.xr.getDepthSensingMesh();Pe!==null&&Ka(Pe,G,-1/0,C.sortObjects)}Ka(P,G,0,C.sortObjects),T.finish(),I!==null&&I.updateLights(b.state.lightsArray),C.sortObjects===!0&&T.sort(ee,Te),ri=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,ri&&Ae.addToRenderList(T,P),this.info.autoReset===!0&&this.info.reset(),dt===!0&&ne.beginShadows();const Y=b.state.shadowsArray;if(fe.render(Y,P,G),dt===!0&&ne.endShadows(),(q&&L.hasRenderPass())===!1){const Pe=T.opaque,ve=T.transmissive;if(b.setupLights(),G.isArrayCamera){const be=G.cameras;if(ve.length>0)for(let Ne=0,ze=be.length;Ne<ze;Ne++){const je=be[Ne];yl(Pe,ve,P,je)}ri&&Ae.render(P);for(let Ne=0,ze=be.length;Ne<ze;Ne++){const je=be[Ne];Ml(T,P,je,je.viewport)}}else ve.length>0&&yl(Pe,ve,P,G),ri&&Ae.render(P),Ml(T,P,G)}$!==null&&B===0&&(Ve.updateMultisampleRenderTarget($),Ve.updateRenderTargetMipmap($)),q&&L.end(C),P.isScene===!0&&P.onAfterRender(C,P,G),_e.resetDefaultState(),W=-1,K=null,x.pop(),x.length>0?(b=x[x.length-1],Ve.setTextureUnits(b.state.textureUnits),dt===!0&&ne.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,I!==null&&I.renderEnd()};function Ka(P,G,Z,q){if(P.visible===!1)return;if(P.layers.test(G.layers)){if(P.isGroup)Z=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(G);else if(P.isLight)b.pushLight(P),P.castShadow&&b.pushShadow(P);else if(P.isSprite){const Pe=G.isArrayCamera?St:qe;if(!P.frustumCulled||P.intersectsFrustum(Pe)){q&&kt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(gt);const ve=ae.update(P),be=P.material;be.visible&&T.push(P,ve,be,Z,kt.z,null,G)}}else if(P.isMesh||P.isLine||P.isPoints){const Pe=G.isArrayCamera?St:qe;if(!P.frustumCulled||P.intersectsFrustum(Pe)){const ve=ae.update(P),be=P.material;if(q&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),kt.copy(P.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),kt.copy(ve.boundingSphere.center)),kt.applyMatrix4(P.matrixWorld).applyMatrix4(gt)),Array.isArray(be)){const Ne=ve.groups;for(let ze=0,je=Ne.length;ze<je;ze++){const Le=Ne[ze],Je=be[Le.materialIndex];Je&&Je.visible&&T.push(P,ve,Je,Z,kt.z,Le,G)}}else be.visible&&T.push(P,ve,be,Z,kt.z,null,G)}}}const ge=P.children;for(let Pe=0,ve=ge.length;Pe<ve;Pe++)Ka(ge[Pe],G,Z,q)}function Ml(P,G,Z,q){const{opaque:Y,transmissive:ge,transparent:Pe}=P;b.setupLightsView(Z),dt===!0&&ne.setGlobalState(C.clippingPlanes,Z),q&&pe.viewport(le.copy(q)),Y.length>0&&Ls(Y,G,Z),ge.length>0&&Ls(ge,G,Z),Pe.length>0&&Ls(Pe,G,Z),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function yl(P,G,Z,q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[q.id]===void 0){const Le=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[q.id]=new $t(1,1,{generateMipmaps:!0,type:Le?Yt:Qt,minFilter:Yn,samples:Math.max(4,_t.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}const ge=b.state.transmissionRenderTarget[q.id],Pe=q.viewport||le;ge.setSize(Pe.z*C.transmissionResolutionScale,Pe.w*C.transmissionResolutionScale);const ve=C.getRenderTarget(),be=C.getActiveCubeFace(),Ne=C.getActiveMipmapLevel();C.setRenderTarget(ge),C.getClearColor(Q),ue=C.getClearAlpha(),ue<1&&C.setClearColor(16777215,.5),C.clear(),ri&&Ae.render(Z);const ze=C.toneMapping;C.toneMapping=Xi;const je=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),b.setupLightsView(q),dt===!0&&ne.setGlobalState(C.clippingPlanes,q),Ls(P,Z,q),Ve.updateMultisampleRenderTarget(ge),Ve.updateRenderTargetMipmap(ge),vt.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let Je=0,Tt=G.length;Je<Tt;Je++){const ft=G[Je],{object:ut,geometry:Ht,material:Re,group:Zt}=ft;if(Re.side===qt&&ut.layers.test(q.layers)){const at=Re.side;Re.side=jt,Re.needsUpdate=!0,Sl(ut,Z,q,Ht,Re,Zt),Re.side=at,Re.needsUpdate=!0,Le=!0}}Le===!0&&(Ve.updateMultisampleRenderTarget(ge),Ve.updateRenderTargetMipmap(ge))}C.setRenderTarget(ve,be,Ne),C.setClearColor(Q,ue),je!==void 0&&(q.viewport=je),C.toneMapping=ze}function Ls(P,G,Z){const q=G.isScene===!0?G.overrideMaterial:null;for(let Y=0,ge=P.length;Y<ge;Y++){const Pe=P[Y],{object:ve,geometry:be,group:Ne}=Pe;let ze=Pe.material;ze.allowOverride===!0&&q!==null&&(ze=q),ve.layers.test(Z.layers)&&Sl(ve,G,Z,be,ze,Ne)}}function Sl(P,G,Z,q,Y,ge){I!==null&&Y.isNodeMaterial&&I.setObject(P,Y),P.onBeforeRender(C,G,Z,q,Y,ge),P.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Y.onBeforeRender(C,G,Z,q,P,ge),Y.transparent===!0&&Y.side===qt&&Y.forceSinglePass===!1?(Y.side=jt,Y.needsUpdate=!0,C.renderBufferDirect(Z,G,q,Y,P,ge),Y.side=yn,Y.needsUpdate=!0,C.renderBufferDirect(Z,G,q,Y,P,ge),Y.side=qt):C.renderBufferDirect(Z,G,q,Y,P,ge),P.onAfterRender(C,G,Z,q,Y,ge)}function bl(P){let G=0;for(const Z of P)Z.texture!==null&&G++;return G}function ns(P,G,Z){G.isScene!==!0&&(G=ei);const q=ke.get(P),Y=b.state.lights,ge=b.state.shadowsArray,Pe=Y.state.version,ve=se.getParameters(P,Y.state,ge,G,Z,b.state.lightProbeGridArray),be=se.getProgramCacheKey(ve);let Ne=q.programs;q.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?G.environment:null,q.fog=G.fog;const ze=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;q.envMap=F.get(P.envMap||q.environment,ze),q.envMapRotation=q.environment!==null&&P.envMap===null?G.environmentRotation:P.envMapRotation,Ne===void 0&&(P.addEventListener("dispose",$e),Ne=new Map,q.programs=Ne,q.programVariants=new Map);let je=Ne.get(be);if(je!==void 0){if(q.currentProgram===je&&q.lightsStateVersion===Pe)return Tl(P,ve),je}else ve.uniforms=se.getUniforms(P),I!==null&&P.isNodeMaterial&&I.build(P,Z,ve),P.onBeforeCompile(ve,C),je=se.acquireProgram(ve,be),Ne.set(be,je),q.uniforms=ve.uniforms;const Le=q.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Le.clippingPlanes=ne.uniform),Tl(P,ve),q.needsLights=lu(P),q.lightsStateVersion=Pe,q.needsLights&&(Le.ambientLightColor.value=Y.state.ambient,Le.sunLights.value=Y.state.sun,Le.sunLightShadows.value=Y.state.sunShadow,Le.directionalLights.value=Y.state.directional,Le.directionalLightShadows.value=Y.state.directionalShadow,Le.spotLights.value=Y.state.spot,Le.spotLightShadows.value=Y.state.spotShadow,Le.rectAreaLights.value=Y.state.rectArea,Le.ltc_1.value=Y.state.rectAreaLTC1,Le.ltc_2.value=Y.state.rectAreaLTC2,Le.pointLights.value=Y.state.point,Le.pointLightShadows.value=Y.state.pointShadow,Le.hemisphereLights.value=Y.state.hemi,Le.sunShadowMatrix.value=Y.state.sunShadowMatrix,Le.sunShadowCascade.value=Y.state.sunShadowCascade,Le.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Le.spotLightMatrix.value=Y.state.spotLightMatrix,Le.spotLightMap.value=Y.state.spotLightMap,Le.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=bl(b.state.lightProbeGridArray),q.currentProgram=je,q.uniformsList=null,je}function au(P,G,Z,q,Y){const ge=ke.get(P),Pe=ge.currentProgram.id+","+q+","+Y;let ve=ge.programVariants.get(Pe);return ve===void 0?(ve=ns(P,G,Z),ge.programVariants.set(Pe,ve)):(ge.currentProgram=ve,ge.uniformsList=null,ge.outputColorSpace=q,ge.toneMapping=Y),ve}function xl(P){if(P.uniformsList===null){const G=P.currentProgram.getUniforms();P.uniformsList=Ea.seqWithValue(G.seq,P.uniforms)}return P.uniformsList}function Tl(P,G){const Z=ke.get(P);Z.outputColorSpace=G.outputColorSpace,Z.batching=G.batching,Z.batchingColor=G.batchingColor,Z.instancing=G.instancing,Z.instancingColor=G.instancingColor,Z.instancingMorph=G.instancingMorph,Z.skinning=G.skinning,Z.morphTargets=G.morphTargets,Z.morphNormals=G.morphNormals,Z.morphColors=G.morphColors,Z.morphTargetsCount=G.morphTargetsCount,Z.numClippingPlanes=G.numClippingPlanes,Z.numIntersection=G.numClipIntersection,Z.vertexAlphas=G.vertexAlphas,Z.vertexTangents=G.vertexTangents,Z.toneMapping=G.toneMapping}function ru(P,G,Z,q,Y){G.isScene!==!0&&(G=ei),Ve.resetTextureUnits();const ge=G.fog,Pe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?G.environment:null,ve=$===null?C.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:et.workingColorSpace,be=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ne=F.get(q.envMap||Pe,be),ze=q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,je=!!Z.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Le=!!Z.morphAttributes.position,Je=!!Z.morphAttributes.normal,Tt=!!Z.morphAttributes.color;let ft=Xi;q.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ft=C.toneMapping);const ut=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ht=ut!==void 0?ut.length:0,Re=ke.get(q),Zt=b.state.lights;if(dt===!0&&(ai===!0||P!==K)){const mt=P===K&&q.id===W;ne.setState(q,P,mt)}let at=!1,cn=!1;q.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==Zt.state.version||Y.isBatchedMesh&&Re.batching===!1||!Y.isBatchedMesh&&Re.batching===!0||Y.isBatchedMesh&&Re.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Re.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Re.instancing===!1||!Y.isInstancedMesh&&Re.instancing===!0||Y.isSkinnedMesh&&Re.skinning===!1||!Y.isSkinnedMesh&&Re.skinning===!0||Y.isInstancedMesh&&Re.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Re.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Re.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Re.instancingMorph===!1&&Y.morphTexture!==null||Re.envMap!==Ne||q.fog===!0&&Re.fog!==ge||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==ne.numPlanes||Re.numIntersection!==ne.numIntersection)||Re.vertexAlphas!==ze||Re.vertexTangents!==je||Re.morphTargets!==Le||Re.morphNormals!==Je||Re.morphColors!==Tt||Re.morphTargetsCount!==Ht||Re.numLightProbeGrids!==bl(b.state.lightProbeGridArray)?at=!0:(Re.outputColorSpace!==ve||Re.toneMapping!==ft)&&(cn=!0):(at=!0,Re.__version=q.version);let Vt=Re.currentProgram;(at===!0||cn===!0)&&(Vt=cn===!0?au(q,G,Y,ve,ft):ns(q,G,Y),I&&q.isNodeMaterial&&I.onUpdateProgram(q,Vt,Re));let Ds=!1,Zi=!1,hn=!1;const tt=Vt.getUniforms(),Nt=Re.uniforms;if(pe.useProgram(Vt.program)&&(Ds=!0,Zi=!0,hn=!0),q.id!==W&&(W=q.id,Zi=!0),Ds||K!==P){pe.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),tt.setValue(V,"projectionMatrix",P.projectionMatrix),tt.setValue(V,"viewMatrix",P.matrixWorldInverse);const Rt=tt.map.cameraPosition;Rt!==void 0&&Rt.setValue(V,mi.setFromMatrixPosition(P.matrixWorld)),_t.logarithmicDepthBuffer&&tt.setValue(V,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&tt.setValue(V,"isOrthographic",P.isOrthographicCamera===!0),K!==P&&(K=P,Zi=!0,hn=!0)}if(Re.needsLights&&(Zt.state.sunShadowMap.length>0&&tt.setValue(V,"sunShadowMap",Zt.state.sunShadowMap,Ve),Zt.state.directionalShadowMap.length>0&&tt.setValue(V,"directionalShadowMap",Zt.state.directionalShadowMap,Ve),Zt.state.spotShadowMap.length>0&&tt.setValue(V,"spotShadowMap",Zt.state.spotShadowMap,Ve),Zt.state.pointShadowMap.length>0&&tt.setValue(V,"pointShadowMap",Zt.state.pointShadowMap,Ve)),Y.isSkinnedMesh){tt.setOptional(V,Y,"bindMatrix"),tt.setOptional(V,Y,"bindMatrixInverse");const mt=Y.skeleton;mt&&(mt.boneTexture===null&&mt.computeBoneTexture(),tt.setValue(V,"boneTexture",mt.boneTexture,Ve))}Y.isBatchedMesh&&(tt.setOptional(V,Y,"batchingTexture"),tt.setValue(V,"batchingTexture",Y._matricesTexture,Ve),tt.setOptional(V,Y,"batchingIdTexture"),tt.setValue(V,"batchingIdTexture",Y._indirectTexture,Ve),tt.setOptional(V,Y,"batchingColorTexture"),Y._colorsTexture!==null&&tt.setValue(V,"batchingColorTexture",Y._colorsTexture,Ve));const vi=Z.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&O.update(Y,Z,Vt),(Zi||Re.receiveShadow!==Y.receiveShadow)&&(Re.receiveShadow=Y.receiveShadow,tt.setValue(V,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&G.environment!==null&&(Nt.envMapIntensity.value=G.environmentIntensity),Nt.dfgLUT!==void 0&&(Nt.dfgLUT.value=Yv()),Zi){if(tt.setValue(V,"toneMappingExposure",C.toneMappingExposure),Re.needsLights&&ou(Nt,hn),ge&&q.fog===!0&&de.refreshFogUniforms(Nt,ge),de.refreshMaterialUniforms(Nt,q,z,Ie,b.state.transmissionRenderTarget[P.id]),Re.needsLights&&Re.numLightProbeGrids>0){const mt=S;let Rt=0;for(const Ei of b.state.lightProbeGridArray)Ei.texture!==null&&(mt.textures[Rt]=Ei.texture,mt.min[Rt]=Ei.boundingBox.min,mt.max[Rt]=Ei.boundingBox.max,mt.resolution[Rt]=Ei.resolution,mt.intensity[Rt]=Ei.intensity,Rt++);for(const Ei in mt)mt[Ei].length=Rt;Nt.probesSH.value=mt.textures,Nt.probesMin.value=mt.min,Nt.probesMax.value=mt.max,Nt.probesResolution.value=mt.resolution,Nt.probesIntensity.value=mt.intensity}Ea.upload(V,xl(Re),Nt,Ve)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ea.upload(V,xl(Re),Nt,Ve),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&tt.setValue(V,"center",Y.center),tt.setValue(V,"modelViewMatrix",Y.modelViewMatrix),tt.setValue(V,"normalMatrix",Y.normalMatrix),tt.setValue(V,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){const mt=q.uniformsGroups;for(let Rt=0,Ei=mt.length;Rt<Ei;Rt++){const El=mt[Rt];Me.update(El,Vt),Me.bind(El,Vt)}}return Vt}function ou(P,G){P.ambientLightColor.needsUpdate=G,P.sunLights.needsUpdate=G,P.sunLightShadows.needsUpdate=G,P.directionalLights.needsUpdate=G,P.directionalLightShadows.needsUpdate=G,P.pointLights.needsUpdate=G,P.pointLightShadows.needsUpdate=G,P.spotLights.needsUpdate=G,P.spotLightShadows.needsUpdate=G,P.rectAreaLights.needsUpdate=G,P.hemisphereLights.needsUpdate=G}function lu(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(P,G,Z){const q=ke.get(P);q.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ke.get(P.texture).__webglTexture=G,ke.get(P.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Z,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,G){const Z=ke.get(P);Z.__webglFramebuffer=G,Z.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(P,G=0,Z=0){$=P,H=G,B=Z;let q=null,Y=!1,ge=!1;if(P){const ve=ke.get(P);if(ve.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(V.FRAMEBUFFER,ve.__webglFramebuffer),le.copy(P.viewport),he.copy(P.scissor),Ue=P.scissorTest,pe.viewport(le),pe.scissor(he),pe.setScissorTest(Ue),W=-1;return}else if(ve.__webglFramebuffer===void 0)Ve.setupRenderTarget(P);else if(ve.__hasExternalTextures)Ve.rebindTextures(P,ke.get(P.texture).__webglTexture,ke.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const ze=P.depthTexture;if(ve.__boundDepthTexture!==ze){if(ze!==null&&ke.has(ze)&&(P.width!==ze.image.width||P.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(P)}}const be=P.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(ge=!0);const Ne=ke.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ne[G])?q=Ne[G][Z]:q=Ne[G],Y=!0):P.samples>0&&Ve.useMultisampledRTT(P)===!1?q=ke.get(P).__webglMultisampledFramebuffer:Array.isArray(Ne)?q=Ne[Z]:q=Ne,le.copy(P.viewport),he.copy(P.scissor),Ue=P.scissorTest}else le.copy(we).multiplyScalar(z).round(),he.copy(Fe).multiplyScalar(z).round(),Ue=Xe;if(Z!==0&&(q=R),pe.bindFramebuffer(V.FRAMEBUFFER,q)&&pe.drawBuffers(P,q),pe.viewport(le),pe.scissor(he),pe.setScissorTest(Ue),Y){const ve=ke.get(P.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+G,ve.__webglTexture,Z)}else if(ge){const ve=G;for(let be=0;be<P.textures.length;be++){const Ne=ke.get(P.textures[be]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+be,Ne.__webglTexture,Z,ve)}}else if(P!==null&&Z!==0){const ve=ke.get(P.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ve.__webglTexture,Z)}W=-1};function wl(P){const G=ke.get(P);return(G.__readFormat!==P.format||G.__readType!==P.type)&&(G.__readFormat=P.format,G.__readType=P.type,G.__formatReadable=_t.textureFormatReadable(P.format),G.__typeReadable=_t.textureTypeReadable(P.type)),G}this.readRenderTargetPixels=function(P,G,Z,q,Y,ge,Pe,ve=0){if(!(P&&P.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=ke.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Pe!==void 0&&(be=be[Pe]),Array.isArray(be)&&(be=be[0]),be){const Ne=pe.getBoundFramebuffer(V.READ_FRAMEBUFFER);pe.bindFramebuffer(V.READ_FRAMEBUFFER,be);try{const ze=P.textures[ve],je=ze.format,Le=ze.type;P.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ve);const Je=wl(ze);if(Je.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Je.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=P.width-q&&Z>=0&&Z<=P.height-Y&&V.readPixels(G,Z,q,Y,ce.convert(je),ce.convert(Le),ge)}finally{pe.bindFramebuffer(V.READ_FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(P,G,Z,q,Y,ge,Pe,ve=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=ke.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Pe!==void 0&&(be=be[Pe]),Array.isArray(be)&&(be=be[0]),be)if(G>=0&&G<=P.width-q&&Z>=0&&Z<=P.height-Y){const Ne=pe.getBoundFramebuffer(V.READ_FRAMEBUFFER);pe.bindFramebuffer(V.READ_FRAMEBUFFER,be);const ze=P.textures[ve],je=ze.format,Le=ze.type;P.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ve);const Je=wl(ze);if(Je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Tt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Tt),V.bufferData(V.PIXEL_PACK_BUFFER,ge.byteLength,V.STREAM_READ),V.readPixels(G,Z,q,Y,ce.convert(je),ce.convert(Le),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(V.READ_FRAMEBUFFER,Ne);const ft=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Hd(V,ft,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Tt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ge),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Tt),V.deleteSync(ft),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,G=null,Z=0){const q=Math.pow(2,-Z),Y=Math.floor(P.image.width*q),ge=Math.floor(P.image.height*q),Pe=G!==null?G.x:0,ve=G!==null?G.y:0;Ve.setTexture2D(P,0),pe.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,Z,0,0,Pe,ve,Y,ge),pe.unbindTexture()},this.copyTextureToTexture=function(P,G,Z=null,q=null,Y=0,ge=0){let Pe,ve,be,Ne,ze,je,Le,Je,Tt;const ft=P.isCompressedTexture?P.mipmaps[ge]:P.image;if(Z!==null)Pe=Z.max.x-Z.min.x,ve=Z.max.y-Z.min.y,be=Z.isBox3?Z.max.z-Z.min.z:1,Ne=Z.min.x,ze=Z.min.y,je=Z.isBox3?Z.min.z:0;else{const tt=Math.pow(2,-Y);Pe=Math.floor(P.width*tt),ve=Math.floor(P.height*tt),P.isDataArrayTexture?be=ft.depth:P.isData3DTexture?be=Math.floor(ft.depth*tt):be=1,Ne=0,ze=0,je=0}q!==null?(Le=q.x,Je=q.y,Tt=q.z):(Le=0,Je=0,Tt=0);const ut=ce.convert(G.format),Ht=ce.convert(G.type);let Re;G.isData3DTexture?(Ve.setTexture3D(G,0),Re=V.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ve.setTexture2DArray(G,0),Re=V.TEXTURE_2D_ARRAY):(Ve.setTexture2D(G,0),Re=V.TEXTURE_2D),pe.activeTexture(V.TEXTURE0),pe.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,G.flipY),pe.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),pe.pixelStorei(V.UNPACK_ALIGNMENT,G.unpackAlignment);const Zt=pe.getParameter(V.UNPACK_ROW_LENGTH),at=pe.getParameter(V.UNPACK_IMAGE_HEIGHT),cn=pe.getParameter(V.UNPACK_SKIP_PIXELS),Vt=pe.getParameter(V.UNPACK_SKIP_ROWS),Ds=pe.getParameter(V.UNPACK_SKIP_IMAGES);pe.pixelStorei(V.UNPACK_ROW_LENGTH,ft.width),pe.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ft.height),pe.pixelStorei(V.UNPACK_SKIP_PIXELS,Ne),pe.pixelStorei(V.UNPACK_SKIP_ROWS,ze),pe.pixelStorei(V.UNPACK_SKIP_IMAGES,je);const Zi=P.isDataArrayTexture||P.isData3DTexture,hn=G.isDataArrayTexture||G.isData3DTexture;if(P.isDepthTexture){const tt=ke.get(P),Nt=ke.get(G),vi=ke.get(tt.__renderTarget),mt=ke.get(Nt.__renderTarget);pe.bindFramebuffer(V.READ_FRAMEBUFFER,vi.__webglFramebuffer),pe.bindFramebuffer(V.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let Rt=0;Rt<be;Rt++)Zi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ke.get(P).__webglTexture,Y,je+Rt),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ke.get(G).__webglTexture,ge,Tt+Rt)),V.blitFramebuffer(Ne,ze,Ne+Pe,ze+ve,Le,Je,Le+Pe,Je+ve,V.DEPTH_BUFFER_BIT,V.NEAREST);pe.bindFramebuffer(V.READ_FRAMEBUFFER,null),pe.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Y!==0||P.isRenderTargetTexture||ke.has(P)){const tt=ke.get(P),Nt=ke.get(G);pe.bindFramebuffer(V.READ_FRAMEBUFFER,U),pe.bindFramebuffer(V.DRAW_FRAMEBUFFER,N);for(let vi=0;vi<be;vi++)Zi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,tt.__webglTexture,Y,je+vi):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,tt.__webglTexture,Y),hn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Nt.__webglTexture,ge,Tt+vi):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Nt.__webglTexture,ge),Y!==0?V.blitFramebuffer(Ne,ze,Ne+Pe,ze+ve,Le,Je,Le+Pe,Je+ve,V.COLOR_BUFFER_BIT,V.NEAREST):hn?V.copyTexSubImage3D(Re,ge,Le,Je,Tt+vi,Ne,ze,Pe,ve):V.copyTexSubImage2D(Re,ge,Le,Je,Ne,ze,Pe,ve);pe.bindFramebuffer(V.READ_FRAMEBUFFER,null),pe.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else hn?P.isDataTexture||P.isData3DTexture?V.texSubImage3D(Re,ge,Le,Je,Tt,Pe,ve,be,ut,Ht,ft.data):G.isCompressedArrayTexture?V.compressedTexSubImage3D(Re,ge,Le,Je,Tt,ft.width,ft.height,be,ut,ft.data):V.texSubImage3D(Re,ge,Le,Je,Tt,Pe,ve,be,ut,Ht,ft):P.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,ge,Le,Je,Pe,ve,ut,Ht,ft.data):P.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,ge,Le,Je,ft.width,ft.height,ut,ft.data):V.texSubImage2D(V.TEXTURE_2D,ge,Le,Je,Pe,ve,ut,Ht,ft);pe.pixelStorei(V.UNPACK_ROW_LENGTH,Zt),pe.pixelStorei(V.UNPACK_IMAGE_HEIGHT,at),pe.pixelStorei(V.UNPACK_SKIP_PIXELS,cn),pe.pixelStorei(V.UNPACK_SKIP_ROWS,Vt),pe.pixelStorei(V.UNPACK_SKIP_IMAGES,Ds),ge===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&V.generateMipmap(Re),pe.unbindTexture()},this.initRenderTarget=function(P){ke.get(P).__webglFramebuffer===void 0&&Ve.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Ve.setTextureCube(P,0):P.isData3DTexture?Ve.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Ve.setTexture2DArray(P,0):Ve.setTexture2D(P,0),pe.unbindTexture()},this.resetState=function(){H=0,B=0,$=null,pe.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}const ys=8,Kv=`
attribute vec3 aOffset;
attribute vec4 aBladeParams; // x: scaleY, y: scaleX, z: rotY, w: phase
attribute vec3 aTint;

uniform float uWindTime;
uniform float uWindStrength;
uniform vec4 uAvatarFeet[${ys}]; // x, z, radius, active
uniform int uAvatarCount;

varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vTint;
varying float vTip;
varying float vFogDepth;

void main() {
  vUv = uv;
  vTint = aTint;
  vTip = uv.y;

  float scaleY = aBladeParams.x;
  float scaleX = aBladeParams.y;
  float rotY = aBladeParams.z;
  float phase = aBladeParams.w;

  // Local scaled & rotated blade vertex
  vec3 local = vec3(position.x * scaleX, position.y * scaleY, position.z * scaleY);
  float c = cos(rotY);
  float s = sin(rotY);
  local = vec3(local.x * c - local.z * s, local.y, local.x * s + local.z * c);

  // Natural curve droop along blade height
  float bend = uv.y * uv.y;
  vec2 leanDir = vec2(c, s);
  local.xz += leanDir * bend * 0.14 * scaleY;

  // Multi-layer traveling wind gusts + fine tip flutter
  float gustWave = sin(uWindTime * 1.15 + aOffset.x * 0.22 + aOffset.z * 0.14) * 0.5 + 0.5;
  float swayMain = sin(uWindTime * 1.9 + aOffset.x * 0.31 + aOffset.z * 0.24 + phase * 6.2831853);
  float swayFine = sin(uWindTime * 4.3 + phase * 19.7 + aOffset.x * 0.9) * 0.25;
  float windPush = (0.14 * gustWave + 0.12 * swayMain + 0.04 * swayFine) * uWindStrength * bend * scaleY;

  local.x += windPush * 1.15;
  local.z += windPush * 0.42;
  local.y -= abs(windPush) * 0.24;

  // Gently bend grass outward under avatar feet so shoes stay clear
  for (int i = 0; i < ${ys}; i++) {
    if (i >= uAvatarCount) break;
    vec4 foot = uAvatarFeet[i];
    if (foot.w < 0.5) continue;
    vec2 toBlade = aOffset.xz - foot.xy;
    float dist = length(toBlade);
    if (dist < foot.z && dist > 0.001) {
      float flatten = (1.0 - dist / foot.z);
      flatten *= flatten;
      local.xz += (toBlade / dist) * flatten * 0.52 * uv.y;
      local.y *= mix(1.0, 0.28, flatten * uv.y);
    }
  }

  vec3 worldPos = aOffset + local;
  vWorldPos = worldPos;

  vec4 mvPosition = modelViewMatrix * vec4(worldPos, 1.0);
  vFogDepth = -mvPosition.z;
  gl_Position = projectionMatrix * mvPosition;
}
`,Zv=`
uniform vec3 uMoonDir;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform vec3 uLightPos[${Ge}];
uniform vec3 uLightColor[${Ge}];
uniform float uLightIntensity[${Ge}];
uniform float uLightRadius[${Ge}];
uniform int uLightCount;

varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vTint;
varying float vTip;
varying float vFogDepth;

void main() {
  // Root-to-tip nocturnal grass color gradient
  vec3 rootColor = vec3(0.012, 0.025, 0.022);
  vec3 tipColor = vec3(0.055, 0.118, 0.068) * vTint;
  vec3 baseCol = mix(rootColor, tipColor, smoothstep(0.0, 0.95, vTip));

  // Soft moonlight ambient + grazing rim on upper tips
  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  vec3 moonDir = normalize(uMoonDir);
  float moonBack = pow(max(dot(-viewDir, moonDir), 0.0), 2.5);
  float moonRim = mix(0.28, 1.0, vTip) * (0.45 + 0.55 * moonBack);
  vec3 color = baseCol * (0.55 + moonRim * 0.85);
  color += vec3(0.028, 0.046, 0.072) * moonRim * vTip * 0.7;

  // Dynamic firework bounce & backlit subsurface glow
  vec3 fwGlow = vec3(0.0);
  for (int i = 0; i < ${Ge}; i++) {
    if (i >= uLightCount) break;
    float intensity = uLightIntensity[i];
    if (intensity <= 0.001) continue;

    vec3 toLight = uLightPos[i] - vWorldPos;
    float dist = length(toLight);
    vec3 lightDir = toLight / max(dist, 0.001);
    float radius = max(uLightRadius[i] * 2.2, 24.0);
    float atten = 1.0 / (1.0 + (dist * dist) / (radius * radius * 0.55));
    float sss = pow(max(dot(-viewDir, lightDir), 0.0), 2.2) * 0.65 + 0.35;
    float tipCatch = mix(0.22, 1.0, vTip);
    fwGlow += uLightColor[i] * intensity * atten * sss * tipCatch * 0.85;
  }

  color += mix(baseCol * 1.4 + vec3(0.02), vec3(1.0), 0.16) * fwGlow;

  // Match Three.js FogExp2 seamlessly
  float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  color = mix(color, uFogColor, clamp(fogFactor, 0.0, 1.0));

  gl_FragColor = vec4(max(color, vec3(0.0)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Jv=`
attribute vec3 aOffset;
attribute vec4 aOrient;   // x: yaw, y: pitch, z: roll, w: scale
attribute vec4 aLeafMeta; // x: swayFactor, y: phase, z: tintVar, w: edgeFactor

uniform float uWindTime;
uniform float uWindStrength;

varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying float vTintVar;
varying float vEdgeFactor;
varying float vFogDepth;

mat3 buildEulerMat(float yaw, float pitch, float roll) {
  float cy = cos(yaw), sy = sin(yaw);
  float cp = cos(pitch), sp = sin(pitch);
  float cr = cos(roll), sr = sin(roll);

  return mat3(
    cy * cr + sy * sp * sr,  cp * sr, -sy * cr + cy * sp * sr,
   -cy * sr + sy * sp * cr,  cp * cr,  sy * sr + cy * sp * cr,
    sy * cp,                -sp,       cy * cp
  );
}

void main() {
  vUv = uv;
  vTintVar = aLeafMeta.z;
  vEdgeFactor = aLeafMeta.w;

  float yaw = aOrient.x;
  float pitch = aOrient.y;
  float roll = aOrient.z;
  float scale = aOrient.w;
  float swayFactor = aLeafMeta.x;
  float phase = aLeafMeta.y;

  // Synchronized macro branch sway + fine leaf flutter
  float gustWave = sin(uWindTime * 1.15 + aOffset.x * 0.22 + aOffset.z * 0.14) * 0.5 + 0.5;
  float macroSway = sin(uWindTime * 1.55 + phase * 6.2831853 + aOffset.y * 0.18);
  float tipFlutter = sin(uWindTime * 4.6 + phase * 17.3 + position.x * 5.0) * 0.08;

  float flutterRot = (0.12 * macroSway + tipFlutter) * uWindStrength * swayFactor;
  mat3 rotMat = buildEulerMat(yaw + flutterRot * 0.55, pitch + flutterRot * 0.4, roll + flutterRot * 0.65);

  vec3 localPos = rotMat * (position * scale);
  vec3 rotatedNormal = normalize(rotMat * normal);

  float swayPush = (0.12 * gustWave + 0.14 * macroSway) * uWindStrength * swayFactor;
  localPos += aOffset + vec3(swayPush, swayPush * 0.18, swayPush * 0.35);

  vec4 worldPos4 = modelMatrix * vec4(localPos, 1.0);
  vWorldPos = worldPos4.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * rotatedNormal);

  vec4 mvPosition = viewMatrix * worldPos4;
  vFogDepth = -mvPosition.z;
  gl_Position = projectionMatrix * mvPosition;
}
`,Qv=`
uniform sampler2D uLeafMap;
uniform vec3 uMoonDir;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform vec3 uLightPos[${Ge}];
uniform vec3 uLightColor[${Ge}];
uniform float uLightIntensity[${Ge}];
uniform float uLightRadius[${Ge}];
uniform int uLightCount;

varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying float vTintVar;
varying float vEdgeFactor;
varying float vFogDepth;

void main() {
  vec4 tex = texture2D(uLeafMap, vUv);
  if (tex.a < 0.45) discard;

  vec3 normal = normalize(vWorldNormal);
  if (!gl_FrontFacing) normal = -normal;

  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  vec3 moonDir = normalize(uMoonDir);

  // Dark nocturnal foliage tinted subtly per cluster
  vec3 deepLeaf = vec3(0.015, 0.036, 0.028);
  vec3 brightLeaf = vec3(0.038, 0.088, 0.056);
  vec3 foliageTint = mix(deepLeaf, brightLeaf, vTintVar);
  vec3 baseCol = foliageTint * (0.6 + 0.75 * tex.rgb);

  // Cool moonlight wrap-diffuse + faint rim highlight on canopy edge
  float moonDiff = clamp(dot(normal, moonDir) * 0.5 + 0.5, 0.0, 1.0);
  float moonBack = pow(clamp(dot(-viewDir, moonDir), 0.0, 1.0), 2.8);
  vec3 color = baseCol * (0.48 + moonDiff * 0.75);
  color += vec3(0.032, 0.056, 0.095) * moonBack * (0.28 + 0.72 * vEdgeFactor);

  // Backlit Subsurface Scattering (SSS) from dynamic firework bursts
  vec3 sssAccum = vec3(0.0);
  for (int i = 0; i < ${Ge}; i++) {
    if (i >= uLightCount) break;
    float intensity = uLightIntensity[i];
    if (intensity <= 0.001) continue;

    vec3 toLight = uLightPos[i] - vWorldPos;
    float dist = length(toLight);
    vec3 lightDir = toLight / max(dist, 0.001);
    float radius = max(uLightRadius[i] * 2.4, 28.0);
    float atten = 1.0 / (1.0 + (dist * dist) / (radius * radius * 0.65));

    float wrapDiff = clamp(dot(normal, lightDir) * 0.45 + 0.55, 0.0, 1.0);
    float backScatter = pow(clamp(dot(-viewDir, lightDir), 0.0, 1.0), 2.4);
    float rimBoost = 0.42 + 1.15 * vEdgeFactor;
    float scatter = (wrapDiff * 0.42 + backScatter * 1.15) * rimBoost;

    sssAccum += uLightColor[i] * intensity * atten * scatter;
  }

  vec3 sssTint = mix(baseCol * 2.2 + vec3(0.03, 0.05, 0.03), vec3(1.0), 0.34);
  color += sssTint * sssAccum * 0.95;

  // Match Three.js FogExp2 seamlessly
  float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  color = mix(color, uFogColor, clamp(fogFactor, 0.0, 1.0));

  gl_FragColor = vec4(max(color, vec3(0.0)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function Zc(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function ua(i,e){const t=Math.sin(i*127.1+e*311.7)*43758.5453123;return t-Math.floor(t)}function jv(i,e){const t=Math.floor(i),n=Math.floor(e),s=i-t,a=e-n,r=s*s*(3-2*s),l=a*a*(3-2*a);return j(j(ua(t,n),ua(t+1,n),r),j(ua(t,n+1),ua(t+1,n+1),r),l)}function Co(i,e,t=4){let n=0,s=.5,a=1;for(let r=0;r<t;r++)n+=jv(i*a,e*a)*s,a*=2.02,s*=.5;return n}function Yi(i,e){const t=(Math.tanh((e-2.6)*.145)*.5+.5)*7.6-7.35,n=-Math.pow(J(Math.abs(i)/36,0,1.3),2.1)*1.45,s=e>11.5?-Math.min((e-11.5)*.14,1.3):0,a=J(1-Math.abs(i)/11.5,0,1),r=J(1-Math.abs(e-7)/3.8,0,1),l=1-a*r*.78,o=(Co(i*.085+3.1,e*.085+7.4,3)-.5)*1.15*l;return t+n+s+o}class e1{constructor(e,t,n,s,a,r){E(this,"scene");E(this,"group");E(this,"meadowMesh");E(this,"grassMaterial");E(this,"grassMesh");E(this,"ownedGeometries",[]);E(this,"ownedMaterials",[]);E(this,"avatarFeetUniforms",Array.from({length:ys},()=>new pt(0,0,.85,0)));E(this,"disposed",!1);this.scene=e,this.group=new wi,this.group.name="terrain-group";const l=new pi(76,48,96,64);l.rotateX(-Math.PI/2);const o=-2,h=l.attributes.position;for(let p=0;p<h.count;p++){const M=h.getX(p),_=h.getZ(p)+o;h.setY(p,Yi(M,_))}l.computeVertexNormals(),this.ownedGeometries.push(l);const c=n.createGrassGroundPBR(14,9);this.meadowMesh=new lt(l,c),this.meadowMesh.position.set(0,0,o),this.meadowMesh.name="hilltop-meadow",this.group.add(this.meadowMesh),this.group.add(this.createValleyRidge(240,44,-98,-11.5,19.5,594212,17)),this.group.add(this.createValleyRidge(360,62,-175,-14,32,726316,43)),this.group.add(this.createMeadowRocks(n));const u=t.getSettings().grassCount,d=this.createGrassBladeGeometry(u);this.ownedGeometries.push(d);const f=new k(-.34,.4,-.85).normalize();this.grassMaterial=new ct({uniforms:{uWindTime:{value:0},uWindStrength:{value:.72},uMoonDir:{value:f},uFogColor:{value:a.clone()},uFogDensity:{value:r},uAvatarFeet:{value:this.avatarFeetUniforms},uAvatarCount:{value:0},uLightPos:{value:s.uLightPos},uLightColor:{value:s.uLightColor},uLightIntensity:{value:s.uLightIntensity},uLightRadius:{value:s.uLightRadius},uLightCount:{value:0}},vertexShader:Kv,fragmentShader:Zv,side:qt}),this.ownedMaterials.push(this.grassMaterial),this.grassMesh=new lt(d,this.grassMaterial),this.grassMesh.name="instanced-meadow-grass",this.grassMesh.frustumCulled=!1,this.group.add(this.grassMesh),this.scene.add(this.group)}createValleyRidge(e,t,n,s,a,r,l){const o=new pi(e,t,88,12);o.rotateX(-Math.PI/2);const h=o.attributes.position;for(let d=0;d<h.count;d++){const f=h.getX(d),p=h.getZ(d),M=J((p+t*.5)/t,0,1),_=Math.sin(M*Math.PI),v=Co(f*.022+l,l*.71,4)*.75+Math.sin(f*.045+l)*.16+.09,m=.62+.38*J(Math.abs(f)/(e*.34),0,1);h.setY(d,s+v*a*_*m)}o.computeVertexNormals(),this.ownedGeometries.push(o);const c=new wa({color:r,roughness:.96,metalness:0});this.ownedMaterials.push(c);const u=new lt(o,c);return u.position.set(0,0,n),u.name=`valley-ridge-${Math.abs(n)}`,u}createMeadowRocks(e){const t=new sl(1,2),n=t.attributes.position;for(let h=0;h<n.count;h++){const c=n.getX(h),u=n.getY(h),d=n.getZ(h),f=.76+Co(c*1.8+5.2,d*1.8+u*1.4,3)*.44;n.setXYZ(h,c*f*1.25,u*f*.68,d*f)}t.computeVertexNormals(),this.ownedGeometries.push(t);const s=e.createRockCliffPBR(2,2),a=14,r=new Pf(t,s,a);r.name="meadow-framing-rocks";const l=Zc(90421),o=new Kt;for(let h=0;h<a;h++){const u=(h%2===0?-1:1)*j(10.2,21.5,l()),d=j(1.5,11.5,l()),f=j(.45,1.35,l()),p=Yi(u,d)-f*.22;o.position.set(u,p,d),o.rotation.set(j(-.2,.2,l()),l()*Math.PI*2,j(-.18,.18,l())),o.scale.set(f*j(.9,1.3,l()),f*j(.65,1,l()),f*j(.85,1.25,l())),o.updateMatrix(),r.setMatrixAt(h,o.matrix)}return r.instanceMatrix.needsUpdate=!0,r.computeBoundingSphere(),r}createGrassBladeGeometry(e){const n=[],s=[],a=[];for(let u=0;u<=3;u++){const d=u/3,f=.045*(1-d*.88),p=d*.52,M=d*d*.05;u===3?(n.push(0,p,M),s.push(.5,d)):(n.push(-f,p,M,f,p,M),s.push(0,d,1,d))}for(let u=0;u<3;u++){const d=u*2;u===2?a.push(d,d+1,d+2):a.push(d,d+1,d+2,d+1,d+3,d+2)}const r=new rn;r.setAttribute("position",new ot(n,3)),r.setAttribute("uv",new ot(s,2)),r.setIndex(a),r.instanceCount=e;const l=new Float32Array(e*3),o=new Float32Array(e*4),h=new Float32Array(e*3),c=Zc(20270303);for(let u=0;u<e;u++){const d=c()<.68,f=j(-24,24,c()),p=d?j(1.5,13.5,c()):j(-5.5,15.5,c()),M=Yi(f,p)-.03;l[u*3]=f,l[u*3+1]=M,l[u*3+2]=p;const _=j(.65,1.55,Math.pow(c(),1.35)),v=j(.8,1.35,c()),m=c()*Math.PI*2,y=c();o[u*4]=_,o[u*4+1]=v,o[u*4+2]=m,o[u*4+3]=y;const S=c();h[u*3]=j(.82,1.2,S),h[u*3+1]=j(.88,1.25,c()),h[u*3+2]=j(.75,1.12,1-S)}return r.setAttribute("aOffset",new it(l,3)),r.setAttribute("aBladeParams",new it(o,4)),r.setAttribute("aTint",new it(h,3)),r}update(e,t,n){this.disposed||(this.grassMaterial.uniforms.uWindTime.value=e,this.grassMaterial.uniforms.uWindStrength.value=n,this.grassMaterial.uniforms.uLightCount.value=t.uLightCount)}setAvatarFootPositions(e){const t=Math.min(e.length,ys);this.grassMaterial.uniforms.uAvatarCount.value=t;for(let n=0;n<ys;n++)n<t?this.avatarFeetUniforms[n].set(e[n].x,e[n].z,e[n].radius??.85,1):this.avatarFeetUniforms[n].set(0,0,.85,0)}getMeadowMesh(){return this.meadowMesh}dispose(){if(!this.disposed){this.disposed=!0,this.scene.remove(this.group);for(const e of this.ownedGeometries)e.dispose();this.ownedGeometries.length=0;for(const e of this.ownedMaterials)e.dispose();this.ownedMaterials.length=0}}}const t1=`
varying vec2 vUv;
varying vec3 vWorldPos;
varying float vFogDepth;

void main() {
  vUv = uv;

  // Cylindrical upright Y-billboard: faces camera horizontally while standing straight on the hill
  vec3 anchorWorld = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  vec3 toCamXZ = cameraPosition - anchorWorld;
  toCamXZ.y = 0.0;
  float lenXZ = length(toCamXZ);
  vec3 forward = lenXZ > 0.001 ? toCamXZ / lenXZ : vec3(0.0, 0.0, 1.0);
  vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), forward));
  vec3 up = vec3(0.0, 1.0, 0.0);

  vec3 worldPos = anchorWorld + right * position.x + up * position.y;
  vWorldPos = worldPos;

  vec4 mvPos = viewMatrix * vec4(worldPos, 1.0);
  vFogDepth = -mvPos.z;
  gl_Position = projectionMatrix * mvPos;
}
`,i1=`
uniform sampler2D uAvatarMap;
uniform vec2 uTexelSize;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform vec3 uLightPos[${Ge}];
uniform vec3 uLightColor[${Ge}];
uniform float uLightIntensity[${Ge}];
uniform float uLightRadius[${Ge}];
uniform int uLightCount;

varying vec2 vUv;
varying vec3 vWorldPos;
varying float vFogDepth;

void main() {
  vec4 tex = texture2D(uAvatarMap, vUv);
  if (tex.a < 0.04) discard;

  // Keep skin tone, glossy eyes & espresso lineart bright and charming at night
  float baseAmbient = 0.80;
  float moonTop = smoothstep(0.25, 0.95, vUv.y) * 0.12;
  vec3 col = tex.rgb * (baseAmbient + moonTop);

  // 4-tap alpha gradient to derive silhouette edge normal around hair, cheeks & shoulders
  vec2 stepUv = uTexelSize * 2.5;
  float aL = texture2D(uAvatarMap, clamp(vUv + vec2(-stepUv.x, 0.0), 0.0, 1.0)).a;
  float aR = texture2D(uAvatarMap, clamp(vUv + vec2(stepUv.x, 0.0), 0.0, 1.0)).a;
  float aD = texture2D(uAvatarMap, clamp(vUv + vec2(0.0, -stepUv.y), 0.0, 1.0)).a;
  float aU = texture2D(uAvatarMap, clamp(vUv + vec2(0.0, stepUv.y), 0.0, 1.0)).a;

  vec2 grad = vec2(aL - aR, aD - aU); // points outward from opaque silhouette
  float edgeMask = smoothstep(0.06, 0.65, length(grad));
  vec2 edgeNormal = length(grad) > 0.001 ? normalize(grad) : vec2(0.0, 1.0);

  // Real-time 3D firework rim-light & gentle atmospheric bounce
  vec3 rimAccum = vec3(0.0);
  vec3 fillAccum = vec3(0.0);

  for (int i = 0; i < ${Ge}; i++) {
    if (i >= uLightCount) break;
    float intensity = uLightIntensity[i];
    if (intensity <= 0.001) continue;

    vec3 toLight = uLightPos[i] - vWorldPos;
    float dist = length(toLight);
    float radius = max(uLightRadius[i] * 2.4, 32.0);
    float atten = 1.0 / (1.0 + (dist * dist) / (radius * radius * 0.72));

    vec2 lightDir2D = normalize(vec2(toLight.x, max(toLight.y, -2.0)) + vec2(0.0001));
    float dirMatch = clamp(dot(edgeNormal, lightDir2D) * 0.5 + 0.5, 0.0, 1.0);

    rimAccum += uLightColor[i] * intensity * atten * (0.25 + 0.85 * dirMatch);
    fillAccum += uLightColor[i] * intensity * atten * 0.14;
  }

  // Clamp intensity below bloom threshold so faces & lineart remain razor-sharp
  vec3 fill = min(fillAccum, vec3(0.18));
  vec3 rim = min(rimAccum * edgeMask * 0.68, vec3(0.58));

  col = col + tex.rgb * fill + rim;
  col = min(col, mix(vec3(0.86), vec3(0.94), edgeMask));

  float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  col = mix(col, uFogColor, clamp(fogFactor * 0.35, 0.0, 1.0));

  gl_FragColor = vec4(max(col, vec3(0.0)), tex.a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,n1=2.35,da=2.95;function s1(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return(e>>>0)/4294967296}function a1(i){const e=i.profile;return`${e.nickname}|${e.gender}|${e.skinTone}|${e.eyeColor??""}|${e.hairStyle}|${e.hairColor}|${e.outfitId}|${e.accessoryId}|${i.facing}`}function r1(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");if(t){const s=t.createRadialGradient(64,64,4,64,64,61.44);s.addColorStop(0,"rgba(0, 0, 0, 0.55)"),s.addColorStop(.55,"rgba(0, 0, 0, 0.24)"),s.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=s,t.fillRect(0,0,128,128)}const n=new Va(e);return n.generateMipmaps=!1,n.minFilter=Dt,n.needsUpdate=!0,n}class Jc{constructor(e,t,n,s,a,r){E(this,"scene");E(this,"group");E(this,"sharedLights");E(this,"fogColor");E(this,"fogDensity");E(this,"overlayEl");E(this,"canvasWidth");E(this,"canvasHeight");E(this,"avatarGeo");E(this,"shadowGeo");E(this,"shadowTexture");E(this,"shadowMaterial");E(this,"entries",new Map);E(this,"emoteNodes",new Map);E(this,"tmpProj",new k);E(this,"disposed",!1);this.scene=e,this.sharedLights=n,this.fogColor=s.clone(),this.fogDensity=a,this.overlayEl=r;const l=t.getTier()==="ultra";this.canvasWidth=l?320:256,this.canvasHeight=l?400:320,this.group=new wi,this.group.name="avatar-3d-stage",this.scene.add(this.group),this.avatarGeo=new pi(n1,da),this.avatarGeo.translate(0,da*.45,0),this.shadowGeo=new pi(1.5,.82),this.shadowGeo.rotateX(-Math.PI/2),this.shadowTexture=r1(),this.shadowMaterial=new jo({map:this.shadowTexture,transparent:!0,depthWrite:!1,opacity:.78})}static mapWorldXToPosX(e,t){const n=t?3.8:8.8;return J(.06+(e+n)/(n*2)*.88,.06,.94)}createEntry(e){const t=document.createElement("canvas");t.width=this.canvasWidth,t.height=this.canvasHeight;const n=t.getContext("2d");if(!n)throw new Error("Failed to create 2D context for 3D Chibi avatar texture");const s=new Va(t);s.colorSpace=xt,s.minFilter=Dt,s.magFilter=Dt,s.generateMipmaps=!1;const a=new ct({uniforms:{uAvatarMap:{value:s},uTexelSize:{value:new Ce(1/this.canvasWidth,1/this.canvasHeight)},uFogColor:{value:this.fogColor.clone()},uFogDensity:{value:this.fogDensity},uLightPos:{value:this.sharedLights.uLightPos},uLightColor:{value:this.sharedLights.uLightColor},uLightIntensity:{value:this.sharedLights.uLightIntensity},uLightRadius:{value:this.sharedLights.uLightRadius},uLightCount:{value:0}},vertexShader:t1,fragmentShader:i1,transparent:!0,depthWrite:!1,side:qt}),r=new lt(this.avatarGeo,a);r.renderOrder=24,r.frustumCulled=!1;const l=new lt(this.shadowGeo,this.shadowMaterial);l.renderOrder=10,this.group.add(l),this.group.add(r);let o=null,h=null;return this.overlayEl&&(o=document.createElement("div"),o.className="avatar3d-name",this.overlayEl.appendChild(o),h=document.createElement("div"),h.className="avatar3d-speech",h.style.display="none",this.overlayEl.appendChild(h)),{id:e.id,canvas:t,ctx:n,texture:s,material:a,mesh:r,shadowMesh:l,zOffset:(s1(e.id)-.5)*.85,profileKey:"",lastDrawTime:-1,worldX:0,worldY:0,worldZ:7.2,nameEl:o,speechEl:h}}removeEntry(e){var t,n;this.group.remove(e.mesh),this.group.remove(e.shadowMesh),e.texture.dispose(),e.material.dispose(),(t=e.nameEl)==null||t.remove(),(n=e.speechEl)==null||n.remove()}update(e,t,n,s,a,r,l,o){if(this.disposed)return[];const h=Date.now(),u=l>r?3.8:8.8,d=new Set,f=[];for(const p of t){d.add(p.id);let M=this.entries.get(p.id);M||(M=this.createEntry(p),this.entries.set(p.id,M));const _=J((p.posX-.06)/.88,0,1);M.worldX=j(-u,u,_),M.worldZ=7.2+M.zOffset,M.worldY=Yi(M.worldX,M.worldZ)-.02,M.mesh.position.set(M.worldX,M.worldY,M.worldZ),M.shadowMesh.position.set(M.worldX,M.worldY+.035,M.worldZ),M.material.uniforms.uLightCount.value=o.uLightCount,f.push({x:M.worldX,z:M.worldZ,radius:.92});const v=Math.abs(p.targetPosX-p.posX)>.004,m=p.reactionType==="cheer"&&h<p.reactionUntil,y=p.reactionType==="wave"&&h<p.reactionUntil,S=a1(p),T=v||m||y?1/18:1/8;if(S!==M.profileKey||e-M.lastDrawTime>=T){M.profileKey=S,M.lastDrawTime=e;const b=this.canvasWidth,g=this.canvasHeight;M.ctx.clearRect(0,0,b,g),Io(M.ctx,b*.5,g*.9,b/128,p.profile,{isMoving:v,facing:p.facing,cheering:m,waving:y,lookUpAmount:o.uLightCount>0?.6:.25},e,void 0,0),M.texture.needsUpdate=!0}if(M.nameEl){const b=p.id===n,g=b?`★ ${p.profile.nickname}`:p.profile.nickname;if(M.nameEl.textContent!==g&&(M.nameEl.textContent=g),M.nameEl.classList.toggle("is-local",b),this.tmpProj.set(M.worldX,M.worldY+da*.94,M.worldZ),this.tmpProj.project(a),this.tmpProj.z>1)M.nameEl.style.display="none",M.speechEl&&(M.speechEl.style.display="none");else{const x=(this.tmpProj.x*.5+.5)*r,L=(-this.tmpProj.y*.5+.5)*l;M.nameEl.style.display="block",M.nameEl.style.transform=`translate(${x.toFixed(1)}px, ${(L-4).toFixed(1)}px) translate(-50%, -100%)`,M.speechEl&&(p.speechText&&h<p.speechUntil?(M.speechEl.textContent!==p.speechText&&(M.speechEl.textContent=p.speechText),M.speechEl.style.display="block",M.speechEl.style.transform=`translate(${x.toFixed(1)}px, ${(L-28).toFixed(1)}px) translate(-50%, -100%)`):M.speechEl.style.display="none")}}}for(const[p,M]of this.entries)d.has(p)||(this.removeEntry(M),this.entries.delete(p));if(this.overlayEl){const p=new Set;for(const M of s){const _=this.entries.get(M.participantId);if(!_)continue;p.add(M.id);let v=this.emoteNodes.get(M.id);v||(v=document.createElement("div"),v.className="avatar3d-emote",v.textContent=M.emoji,this.overlayEl.appendChild(v),this.emoteNodes.set(M.id,v));const m=J(M.age/Math.max(.01,M.life),0,1);if(this.tmpProj.set(_.worldX,_.worldY+da*.96+m*1.45,_.worldZ),this.tmpProj.project(a),this.tmpProj.z>1)v.style.display="none";else{const y=(this.tmpProj.x*.5+.5)*r+M.xOffset,S=(-this.tmpProj.y*.5+.5)*l-16;v.style.display="block",v.style.opacity=String(1-Math.pow(m,1.8)),v.style.transform=`translate(${y.toFixed(1)}px, ${S.toFixed(1)}px) translate(-50%, -50%) scale(${(.9+Math.sin(m*Math.PI)*.25).toFixed(2)})`}}for(const[M,_]of this.emoteNodes)p.has(M)||(_.remove(),this.emoteNodes.delete(M))}return f}setVisible(e){var t;this.group.visible=e,(t=this.overlayEl)==null||t.classList.toggle("is-hidden",!e)}dispose(){if(!this.disposed){this.disposed=!0;for(const e of this.entries.values())this.removeEntry(e);this.entries.clear();for(const e of this.emoteNodes.values())e.remove();this.emoteNodes.clear(),this.scene.remove(this.group),this.avatarGeo.dispose(),this.shadowGeo.dispose(),this.shadowTexture.dispose(),this.shadowMaterial.dispose()}}}const Ya=`
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float hash13(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}

float valueNoise2D(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);

  float a = hash12(i + vec2(0.0, 0.0));
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));

  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float valueNoise3D(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);

  float n000 = hash13(i + vec3(0.0, 0.0, 0.0));
  float n100 = hash13(i + vec3(1.0, 0.0, 0.0));
  float n010 = hash13(i + vec3(0.0, 1.0, 0.0));
  float n110 = hash13(i + vec3(1.0, 1.0, 0.0));
  float n001 = hash13(i + vec3(0.0, 0.0, 1.0));
  float n101 = hash13(i + vec3(1.0, 0.0, 1.0));
  float n011 = hash13(i + vec3(0.0, 1.0, 1.0));
  float n111 = hash13(i + vec3(1.0, 1.0, 1.0));

  float nx00 = mix(n000, n100, u.x);
  float nx10 = mix(n010, n110, u.x);
  float nx01 = mix(n001, n101, u.x);
  float nx11 = mix(n011, n111, u.x);

  float nxy0 = mix(nx00, nx10, u.y);
  float nxy1 = mix(nx01, nx11, u.y);

  return mix(nxy0, nxy1, u.z);
}

float fbm2D(vec2 p) {
  float value = 0.0;
  float amp = 0.5;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    value += amp * valueNoise2D(p);
    p = rot * p * 2.03 + vec2(17.1, 31.7);
    amp *= 0.5;
  }
  return value;
}

float fbm3D(vec3 p) {
  float value = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 4; i++) {
    value += amp * valueNoise3D(p);
    p = p * 2.02 + vec3(13.7, 29.3, 47.1);
    amp *= 0.5;
  }
  return value;
}

float hgPhase(float cosTheta, float g) {
  float g2 = g * g;
  return (1.0 - g2) / (4.0 * 3.14159265 * pow(max(1.0 + g2 - 2.0 * g * cosTheta, 0.0001), 1.5));
}

float interleavedDither(vec2 fragCoord) {
  return (fract(52.9829189 * fract(dot(fragCoord, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
}
`,o1=`
attribute vec3 aOrigin;
attribute vec3 aVel;
attribute vec4 aTiming;      // x: spawnTime, y: life, z: drag, w: gravity
attribute vec3 aColorStart;
attribute vec3 aColorShift;
attribute vec3 aEmber;
attribute vec4 aStyle;       // x: size, y: trailScale, z: twinkleAmp, w: phase
attribute vec2 aExtra;       // x: holdColorFactor, y: flutterAmp

uniform float uTime;
uniform float uAspect;
uniform float uPixelRatio;

varying vec2 vQuad;
varying vec3 vColor;
varying float vAlpha;
varying float vIsHead;
varying float vStretch;

void main() {
  float spawnTime = aTiming.x;
  float life = aTiming.y;
  float t = uTime - spawnTime;

  if (life <= 0.001 || t < 0.0 || t >= life) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    vAlpha = 0.0;
    vQuad = vec2(0.0);
    vColor = vec3(0.0);
    vIsHead = 0.0;
    vStretch = 0.0;
    return;
  }

  float normAge = clamp(t / life, 0.0, 1.0);
  float drag = aTiming.z;
  float gravity = aTiming.w;
  float holdColor = aExtra.x;
  float flutterAmp = aExtra.y;

  // Analytical exponential-drag integral + gravity
  float expDrag = exp(-drag * t);
  float dragIntegral = drag > 0.001 ? (1.0 - expDrag) / drag : t;

  vec3 worldPos = aOrigin + aVel * dragIntegral + vec3(0.0, -0.5 * gravity * t * t, 0.0);
  vec3 velNow = aVel * expDrag + vec3(0.0, -gravity * t, 0.0);

  // Subtle organic breeze flutter for willow / waterfall trails
  if (flutterAmp > 0.001) {
    float p = aStyle.w * 6.2831853;
    float swayX = sin(t * 2.8 + p) * flutterAmp * normAge;
    float swayZ = cos(t * 2.3 + p * 1.7) * flutterAmp * 0.65 * normAge;
    worldPos.x += swayX;
    worldPos.z += swayZ;
    velNow.x += cos(t * 2.8 + p) * 2.8 * flutterAmp * normAge * 0.35;
  }

  float trailScale = aStyle.y;
  float dtTrail = clamp(trailScale * (0.045 + 0.065 * (1.0 - normAge * 0.55)), 0.0, 0.24);
  vec3 tailWorldPos = worldPos - velNow * dtTrail;

  vec4 clipHead = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
  vec4 clipTail = projectionMatrix * viewMatrix * vec4(tailWorldPos, 1.0);

  if (clipHead.w <= 0.05) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    vAlpha = 0.0;
    return;
  }

  // Compute screen-space velocity direction for stretched spark trails
  vec2 ndcHead = clipHead.xy / clipHead.w;
  vec2 ndcTail = clipTail.xy / max(clipTail.w, 0.05);
  vec2 deltaScreen = (ndcHead - ndcTail) * vec2(uAspect, 1.0);
  float screenLen = length(deltaScreen);

  // Perspective-scaled particle radius in NDC height units
  float baseRadius = (aStyle.x * mix(1.0, 0.42, normAge * (1.0 - holdColor * 0.55))) / max(clipHead.w, 1.0);
  baseRadius = clamp(baseRadius, 0.0022 * uPixelRatio * 0.6, 0.068);

  vec2 dir;
  float stretchLen;
  if (screenLen > 0.0005 && trailScale > 0.001) {
    dir = deltaScreen / screenLen;
    stretchLen = clamp(screenLen, baseRadius * 0.4, baseRadius * 14.0 + 0.095);
  } else {
    dir = vec2(0.0, 1.0);
    stretchLen = 0.0;
  }
  vec2 perp = vec2(-dir.y, dir.x);

  // position.x in [-0.5, 0.5] spans across spark width; position.y in [-0.5, 0.5] spans tail(-0.5) -> head(+0.5)
  float along = position.y;
  float across = position.x;

  // Offset backward along motion vector for the tail, keep head centered at worldPos
  vec2 offset = perp * (across * baseRadius * 2.0)
              + dir * (along * (baseRadius * 2.0 + stretchLen) - stretchLen * 0.5);
  offset.x /= max(uAspect, 0.01);

  vec4 finalClip = clipHead;
  finalClip.xy += offset * clipHead.w;
  gl_Position = finalClip;

  vQuad = position.xy * 2.0; // [-1, 1]
  vStretch = clamp(stretchLen / max(baseRadius * 6.0, 0.001), 0.0, 1.0);
  vIsHead = smoothstep(-0.2, 0.65, vQuad.y);

  // Vivid color shift: Start -> Shift -> Ember
  float shiftT = smoothstep(0.18, 0.66, normAge);
  float emberT = smoothstep(0.62, 0.98, normAge) * (1.0 - holdColor * 0.85);
  vec3 col = mix(aColorStart, aColorShift, shiftT);
  col = mix(col, aEmber, emberT);

  // Crisp twinkle strobe
  float twSpeed = 16.0 + fract(aStyle.w * 11.3) * 18.0;
  float twPhase = aStyle.w * 6.2831853 + t * twSpeed;
  float twinkle = 1.0 - aStyle.z * (0.5 + 0.5 * sin(twPhase)) * smoothstep(0.08, 0.45, normAge);

  // Crisp fade-in and organic fade-out (hold longer for text2027 / customText)
  float fadeIn = smoothstep(0.0, 0.035, normAge);
  float fadeOutStart = mix(0.45, 0.78, holdColor);
  float fadeOut = 1.0 - smoothstep(fadeOutStart, 1.0, normAge);
  float hotFlash = (1.0 - smoothstep(0.0, 0.14, normAge)) * (1.0 - holdColor * 0.4);

  // HDR intensity boost ready for ACES Filmic & Phase 7 selective bloom
  float hdrGain = mix(2.15, 1.55, normAge) + hotFlash * 1.45;
  vColor = mix(col, vec3(1.0, 0.98, 0.92), hotFlash * 0.55) * hdrGain;
  vAlpha = clamp(fadeIn * fadeOut * twinkle, 0.0, 1.0);
}
`,l1=`
varying vec2 vQuad;
varying vec3 vColor;
varying float vAlpha;
varying float vIsHead;
varying float vStretch;

void main() {
  if (vAlpha <= 0.005) discard;

  float radialX = vQuad.x;
  float distDot = length(vQuad);

  // Smooth blend between glowing circular spark (dots/text) and velocity-stretched comet streak
  float dotShape = exp(-distDot * distDot * 4.8);
  float alongMask = smoothstep(-1.0, 0.65, vQuad.y) * smoothstep(1.05, 0.55, vQuad.y);
  float streakWidth = mix(0.55, 1.15, vIsHead);
  float streakShape = exp(-(radialX * radialX) / max(streakWidth * 0.18, 0.02)) * alongMask;

  float shape = mix(dotShape, streakShape, vStretch);
  float coreMask = exp(-pow(length(vec2(vQuad.x * 1.15, (vQuad.y - vStretch * 0.38) * 1.2)), 2.0) * 10.5);

  float intensity = shape * vAlpha;
  if (intensity <= 0.006) discard;

  vec3 col = vColor * intensity + vec3(1.0, 0.97, 0.90) * coreMask * vAlpha * 0.85;

  gl_FragColor = vec4(max(col, vec3(0.0)), clamp(intensity, 0.0, 1.0));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,c1=`
attribute vec3 aPos;
attribute vec3 aVel;
attribute vec3 aColor;
attribute vec2 aParams; // x: radius, y: alpha

uniform float uAspect;

varying vec2 vQuad;
varying vec3 vColor;
varying float vAlpha;

void main() {
  if (aParams.y <= 0.005) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    vAlpha = 0.0;
    return;
  }

  vec4 clipHead = projectionMatrix * viewMatrix * vec4(aPos, 1.0);
  vec4 clipTail = projectionMatrix * viewMatrix * vec4(aPos - aVel * 0.095, 1.0);
  if (clipHead.w <= 0.05) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    vAlpha = 0.0;
    return;
  }

  vec2 ndcHead = clipHead.xy / clipHead.w;
  vec2 ndcTail = clipTail.xy / max(clipTail.w, 0.05);
  vec2 d = (ndcHead - ndcTail) * vec2(uAspect, 1.0);
  float dLen = length(d);
  vec2 dir = dLen > 0.0005 ? d / dLen : vec2(0.0, 1.0);
  vec2 perp = vec2(-dir.y, dir.x);

  float radius = clamp(aParams.x / max(clipHead.w, 1.0), 0.008, 0.045);
  float stretch = clamp(dLen, radius * 2.2, 0.14);

  vec2 offset = perp * (position.x * radius * 2.2)
              + dir * (position.y * (radius * 2.0 + stretch) - stretch * 0.45);
  offset.x /= max(uAspect, 0.01);

  vec4 finalClip = clipHead;
  finalClip.xy += offset * clipHead.w;
  gl_Position = finalClip;

  vQuad = position.xy * 2.0;
  vColor = aColor;
  vAlpha = aParams.y;
}
`,h1=`
varying vec2 vQuad;
varying vec3 vColor;
varying float vAlpha;

void main() {
  if (vAlpha <= 0.005) discard;
  float across = exp(-vQuad.x * vQuad.x * 6.5);
  float along = smoothstep(-1.0, 0.72, vQuad.y) * smoothstep(1.0, 0.55, vQuad.y);
  float head = exp(-pow(length(vec2(vQuad.x * 1.4, (vQuad.y - 0.42) * 1.8)), 2.0) * 6.0);

  vec3 col = (vColor * across * along * 2.2 + vec3(1.0, 0.96, 0.84) * head * 2.8) * vAlpha;
  float alpha = clamp((across * along * 0.9 + head) * vAlpha, 0.0, 1.0);
  gl_FragColor = vec4(max(col, vec3(0.0)), alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,u1=`
attribute vec3 aCenter;
attribute vec3 aColor;
attribute vec4 aParams; // x: radius, y: alpha, z: mode (0=ring, 1=flash), w: thickness

varying vec2 vQuad;
varying vec3 vColor;
varying float vAlpha;
varying float vMode;
varying float vThickness;

void main() {
  if (aParams.y <= 0.004 || aParams.x <= 0.01) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    vAlpha = 0.0;
    return;
  }

  vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 worldPos = aCenter + (right * position.x + up * position.y) * aParams.x * 2.0;

  gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
  vQuad = position.xy * 2.0;
  vColor = aColor;
  vAlpha = aParams.y;
  vMode = aParams.z;
  vThickness = aParams.w;
}
`,d1=`
varying vec2 vQuad;
varying vec3 vColor;
varying float vAlpha;
varying float vMode;
varying float vThickness;

void main() {
  if (vAlpha <= 0.004) discard;
  float r = length(vQuad);
  if (r > 1.0) discard;

  float shape;
  vec3 col;
  if (vMode > 0.5) {
    // Hot central detonation bloom flash
    shape = exp(-r * r * 5.2) * 0.9 + exp(-r * 2.8) * 0.35;
    col = mix(vColor, vec3(1.0, 0.98, 0.94), exp(-r * r * 9.0)) * shape * vAlpha * 2.4;
  } else {
    // Thin expanding atmospheric shockwave ring
    float ringDist = abs(r - 0.84) / max(vThickness, 0.02);
    shape = exp(-ringDist * ringDist * 3.8);
    col = mix(vColor, vec3(0.95, 0.97, 1.0), 0.35) * shape * vAlpha * 1.45;
  }

  gl_FragColor = vec4(max(col, vec3(0.0)), clamp(shape * vAlpha, 0.0, 1.0));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,f1=`
attribute vec3 aCenter;
attribute vec3 aBaseColor;
attribute vec4 aParams; // x: radius, y: alpha, z: rotation, w: seed

uniform float uFogDensity;

varying vec2 vQuad;
varying vec3 vWorldPos;
varying vec3 vBaseColor;
varying float vAlpha;
varying float vSeed;
varying float vFogDepth;

void main() {
  if (aParams.y <= 0.004 || aParams.x <= 0.05) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    vAlpha = 0.0;
    return;
  }

  float c = cos(aParams.z);
  float s = sin(aParams.z);
  vec2 rot = vec2(position.x * c - position.y * s, position.x * s + position.y * c);

  vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 worldPos = aCenter + (right * rot.x + up * rot.y) * aParams.x * 2.0;

  vec4 mvPos = viewMatrix * vec4(worldPos, 1.0);
  gl_Position = projectionMatrix * mvPos;

  vQuad = position.xy * 2.0;
  vWorldPos = worldPos;
  vBaseColor = aBaseColor;
  vAlpha = aParams.y;
  vSeed = aParams.w;
  vFogDepth = -mvPos.z;
}
`,p1=`
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform vec3 uLightPos[${Ge}];
uniform vec3 uLightColor[${Ge}];
uniform float uLightIntensity[${Ge}];
uniform float uLightRadius[${Ge}];
uniform int uLightCount;

varying vec2 vQuad;
varying vec3 vWorldPos;
varying vec3 vBaseColor;
varying float vAlpha;
varying float vSeed;
varying float vFogDepth;

${Ya}

void main() {
  if (vAlpha <= 0.004) discard;
  float r = length(vQuad);
  if (r > 1.0) discard;

  float radial = smoothstep(1.0, 0.18, r);
  float puffNoise = fbm2D(vQuad * 2.25 + vec2(vSeed * 13.7, vSeed * 7.3));
  float dens = radial * smoothstep(0.18, 0.85, puffNoise + (1.0 - r) * 0.42);
  if (dens <= 0.01) discard;

  vec3 col = vBaseColor * 0.14 + vec3(0.018, 0.028, 0.056);

  // Light smoke plumes dramatically from nearby subsequent firework bursts
  vec3 lightAccum = vec3(0.0);
  for (int i = 0; i < ${Ge}; i++) {
    if (i >= uLightCount) break;
    float intensity = uLightIntensity[i];
    if (intensity <= 0.001) continue;

    vec3 toLight = uLightPos[i] - vWorldPos;
    float dist = length(toLight);
    float radius = max(uLightRadius[i] * 1.9, 22.0);
    float atten = 1.0 / (1.0 + (dist * dist) / (radius * radius * 0.65));
    lightAccum += uLightColor[i] * intensity * atten;
  }
  col += lightAccum * 0.72;

  float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  col = mix(col, uFogColor, clamp(fogFactor * 0.6, 0.0, 1.0));

  gl_FragColor = vec4(max(col, vec3(0.0)), clamp(dens * vAlpha, 0.0, 0.58));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Qc={small:{particleScale:.62,speedScale:.72,lifeScale:.85,sizeScale:.88,flightTime:[.85,1.15],shakeMag:.4,lightIntensity:.9,lightRadius:24,smokeCount:3},medium:{particleScale:.95,speedScale:.96,lifeScale:1,sizeScale:1,flightTime:[1,1.32],shakeMag:.9,lightIntensity:1.35,lightRadius:34,smokeCount:5},large:{particleScale:1.32,speedScale:1.24,lifeScale:1.18,sizeScale:1.15,flightTime:[1.15,1.48],shakeMag:1.8,lightIntensity:2,lightRadius:46,smokeCount:8},mega:{particleScale:1.9,speedScale:1.62,lifeScale:1.38,sizeScale:1.32,flightTime:[1.28,1.65],shakeMag:3.6,lightIntensity:3.2,lightRadius:68,smokeCount:12}},m1=["peony","chrysanthemum","willow","ring","palm","crossette","heart","star","flower","waterfall"],gn=64,Hn=40,Vn=160,g1=12;class v1{constructor(e,t,n,s,a,r={}){E(this,"scene");E(this,"group");E(this,"callbacks");E(this,"maxParticles");E(this,"particleGeometry");E(this,"particleMaterial");E(this,"attrOrigin");E(this,"attrVel");E(this,"attrTiming");E(this,"attrColorStart");E(this,"attrColorShift");E(this,"attrEmber");E(this,"attrStyle");E(this,"attrExtra");E(this,"writeCursor",0);E(this,"dirtyStart",-1);E(this,"dirtyCount",0);E(this,"dirtyWrapped",!1);E(this,"rocketGeometry");E(this,"rocketMaterial");E(this,"rAttrPos");E(this,"rAttrVel");E(this,"rAttrColor");E(this,"rAttrParams");E(this,"rockets",[]);E(this,"shockGeometry");E(this,"shockMaterial");E(this,"swAttrCenter");E(this,"swAttrColor");E(this,"swAttrParams");E(this,"shockwaves",[]);E(this,"smokeGeometry");E(this,"smokeMaterial");E(this,"smAttrCenter");E(this,"smAttrColor");E(this,"smAttrParams");E(this,"smokePuffs",[]);E(this,"lights",[]);E(this,"staggeredShots",[]);E(this,"pendingCrossettes",[]);E(this,"scratchColor",new He);E(this,"scratchShift",new He);E(this,"scratchEmber",new He);E(this,"shake",{x:0,y:0});E(this,"textCanvas");E(this,"textCtx");E(this,"width",1280);E(this,"height",720);E(this,"currentTime",0);E(this,"crackleCooldown",0);E(this,"shakeMag",0);E(this,"disposed",!1);this.scene=e,this.callbacks=r,this.maxParticles=t.getSettings().maxParticles,this.group=new wi,this.group.name="gpu-fireworks-group",this.textCanvas=document.createElement("canvas"),this.textCanvas.width=512,this.textCanvas.height=192,this.textCtx=this.textCanvas.getContext("2d");const l=new pi(1,1);this.particleGeometry=new rn,this.particleGeometry.setAttribute("position",l.attributes.position.clone()),this.particleGeometry.setAttribute("uv",l.attributes.uv.clone()),this.particleGeometry.setIndex(l.index?l.index.clone():null),this.particleGeometry.instanceCount=this.maxParticles,this.attrOrigin=new it(new Float32Array(this.maxParticles*3),3),this.attrVel=new it(new Float32Array(this.maxParticles*3),3),this.attrTiming=new it(new Float32Array(this.maxParticles*4),4),this.attrColorStart=new it(new Float32Array(this.maxParticles*3),3),this.attrColorShift=new it(new Float32Array(this.maxParticles*3),3),this.attrEmber=new it(new Float32Array(this.maxParticles*3),3),this.attrStyle=new it(new Float32Array(this.maxParticles*4),4),this.attrExtra=new it(new Float32Array(this.maxParticles*2),2);const o=[this.attrOrigin,this.attrVel,this.attrTiming,this.attrColorStart,this.attrColorShift,this.attrEmber,this.attrStyle,this.attrExtra];for(const f of o)f.setUsage(Di);this.particleGeometry.setAttribute("aOrigin",this.attrOrigin),this.particleGeometry.setAttribute("aVel",this.attrVel),this.particleGeometry.setAttribute("aTiming",this.attrTiming),this.particleGeometry.setAttribute("aColorStart",this.attrColorStart),this.particleGeometry.setAttribute("aColorShift",this.attrColorShift),this.particleGeometry.setAttribute("aEmber",this.attrEmber),this.particleGeometry.setAttribute("aStyle",this.attrStyle),this.particleGeometry.setAttribute("aExtra",this.attrExtra),this.particleMaterial=new ct({uniforms:{uTime:{value:0},uAspect:{value:16/9},uPixelRatio:{value:t.getEffectiveDpr()}},vertexShader:o1,fragmentShader:l1,transparent:!0,depthWrite:!1,blending:Wi});const h=new lt(this.particleGeometry,this.particleMaterial);h.name="gpu-firework-particles",h.frustumCulled=!1,h.renderOrder=20,this.group.add(h),this.rocketGeometry=new rn,this.rocketGeometry.setAttribute("position",l.attributes.position.clone()),this.rocketGeometry.setAttribute("uv",l.attributes.uv.clone()),this.rocketGeometry.setIndex(l.index?l.index.clone():null),this.rocketGeometry.instanceCount=gn,this.rAttrPos=new it(new Float32Array(gn*3),3),this.rAttrVel=new it(new Float32Array(gn*3),3),this.rAttrColor=new it(new Float32Array(gn*3),3),this.rAttrParams=new it(new Float32Array(gn*2),2);for(const f of[this.rAttrPos,this.rAttrVel,this.rAttrColor,this.rAttrParams])f.setUsage(Di);this.rocketGeometry.setAttribute("aPos",this.rAttrPos),this.rocketGeometry.setAttribute("aVel",this.rAttrVel),this.rocketGeometry.setAttribute("aColor",this.rAttrColor),this.rocketGeometry.setAttribute("aParams",this.rAttrParams),this.rocketMaterial=new ct({uniforms:{uAspect:{value:16/9}},vertexShader:c1,fragmentShader:h1,transparent:!0,depthWrite:!1,blending:Wi});const c=new lt(this.rocketGeometry,this.rocketMaterial);c.name="gpu-firework-rockets",c.frustumCulled=!1,c.renderOrder=19,this.group.add(c),this.shockGeometry=new rn,this.shockGeometry.setAttribute("position",l.attributes.position.clone()),this.shockGeometry.setAttribute("uv",l.attributes.uv.clone()),this.shockGeometry.setIndex(l.index?l.index.clone():null),this.shockGeometry.instanceCount=Hn,this.swAttrCenter=new it(new Float32Array(Hn*3),3),this.swAttrColor=new it(new Float32Array(Hn*3),3),this.swAttrParams=new it(new Float32Array(Hn*4),4);for(const f of[this.swAttrCenter,this.swAttrColor,this.swAttrParams])f.setUsage(Di);this.shockGeometry.setAttribute("aCenter",this.swAttrCenter),this.shockGeometry.setAttribute("aColor",this.swAttrColor),this.shockGeometry.setAttribute("aParams",this.swAttrParams),this.shockMaterial=new ct({vertexShader:u1,fragmentShader:d1,transparent:!0,depthWrite:!1,blending:Wi});const u=new lt(this.shockGeometry,this.shockMaterial);u.name="gpu-firework-shockwaves",u.frustumCulled=!1,u.renderOrder=18,this.group.add(u),this.smokeGeometry=new rn,this.smokeGeometry.setAttribute("position",l.attributes.position.clone()),this.smokeGeometry.setAttribute("uv",l.attributes.uv.clone()),this.smokeGeometry.setIndex(l.index?l.index.clone():null),this.smokeGeometry.instanceCount=Vn,this.smAttrCenter=new it(new Float32Array(Vn*3),3),this.smAttrColor=new it(new Float32Array(Vn*3),3),this.smAttrParams=new it(new Float32Array(Vn*4),4);for(const f of[this.smAttrCenter,this.smAttrColor,this.smAttrParams])f.setUsage(Di);this.smokeGeometry.setAttribute("aCenter",this.smAttrCenter),this.smokeGeometry.setAttribute("aBaseColor",this.smAttrColor),this.smokeGeometry.setAttribute("aParams",this.smAttrParams),this.smokeMaterial=new ct({uniforms:{uFogColor:{value:s.clone()},uFogDensity:{value:a},uLightPos:{value:n.uLightPos},uLightColor:{value:n.uLightColor},uLightIntensity:{value:n.uLightIntensity},uLightRadius:{value:n.uLightRadius},uLightCount:{value:0}},vertexShader:f1,fragmentShader:p1,transparent:!0,depthWrite:!1,blending:Mn});const d=new lt(this.smokeGeometry,this.smokeMaterial);d.name="gpu-firework-smoke",d.frustumCulled=!1,d.renderOrder=12,this.group.add(d),l.dispose();for(let f=0;f<gn;f++)this.rockets.push({active:!1,origin:new k,pos:new k,vel:new k,target:new k,age:0,flightTime:1,gravity:9.8,wobbleAmp:0,wobbleFreq:8,wobblePhase:0,corkscrew:!1,trailTimer:0,tier:"medium",shape:"peony",palette:wt(),multiColor:!1,xNorm:.5,yNorm:.3});for(let f=0;f<Hn;f++)this.shockwaves.push({active:!1,center:new k,color:new He(1,1,1),radius:0,maxRadius:1,age:0,life:.5,baseAlpha:1,mode:0,thickness:.08});for(let f=0;f<Vn;f++)this.smokePuffs.push({active:!1,center:new k,vel:new k,baseColor:new He(.2,.2,.25),radius:1,growRate:1.5,age:0,life:4,baseAlpha:.2,rotation:0,rotSpeed:.1,seed:f*.37});this.scene.add(this.group)}resize(e,t){this.width=Math.max(1,e),this.height=Math.max(1,t);const n=this.width/this.height;this.particleMaterial.uniforms.uAspect.value=n,this.rocketMaterial.uniforms.uAspect.value=n}setPixelRatio(e){this.particleMaterial.uniforms.uPixelRatio.value=e}getViewportSize(){return{width:this.width,height:this.height}}getLights3D(){return this.lights}getCameraShake(){return this.shake}screenToWorldSky(e,t,n){const a=this.height>this.width?18:34,r=J((t-.09)/(.66-.09),0,1);return new k(j(-a,a,J(e,0,1)),j(45,11.5,r),n)}markParticleDirty(e){if(this.dirtyStart===-1){this.dirtyStart=e,this.dirtyCount=1;return}const t=(this.dirtyStart+this.dirtyCount)%this.maxParticles;e===t&&this.dirtyCount<this.maxParticles?this.dirtyCount++:this.dirtyWrapped=!0}flushParticleBuffers(){if(this.dirtyStart===-1)return;const e=[[this.attrOrigin,3],[this.attrVel,3],[this.attrTiming,4],[this.attrColorStart,3],[this.attrColorShift,3],[this.attrEmber,3],[this.attrStyle,4],[this.attrExtra,2]];if(this.dirtyWrapped||this.dirtyCount>=this.maxParticles)for(const[t]of e)t.clearUpdateRanges(),t.needsUpdate=!0;else{const t=this.dirtyStart,n=this.dirtyCount,s=t+n>this.maxParticles,a=s?this.maxParticles-t:n,r=s?n-a:0;for(const[l,o]of e)l.clearUpdateRanges(),l.addUpdateRange(t*o,a*o),r>0&&l.addUpdateRange(0,r*o),l.needsUpdate=!0}this.dirtyStart=-1,this.dirtyCount=0,this.dirtyWrapped=!1}emitParticle(e,t,n,s,a,r,l,o,h,c,u,d,f,p,M,_,v=0,m=0){const y=this.writeCursor;this.writeCursor=(this.writeCursor+1)%this.maxParticles;const S=y*3,T=y*4,b=y*2,g=this.attrOrigin.array;g[S]=e,g[S+1]=t,g[S+2]=n;const x=this.attrVel.array;x[S]=s,x[S+1]=a,x[S+2]=r;const L=this.attrTiming.array;L[T]=this.currentTime+m,L[T+1]=l,L[T+2]=o,L[T+3]=h,this.scratchColor.setRGB(c.r/255,c.g/255,c.b/255,xt),this.scratchShift.setRGB(u.r/255,u.g/255,u.b/255,xt),this.scratchEmber.setRGB(d.r/255,d.g/255,d.b/255,xt);const C=this.attrColorStart.array;C[S]=this.scratchColor.r,C[S+1]=this.scratchColor.g,C[S+2]=this.scratchColor.b;const D=this.attrColorShift.array;D[S]=this.scratchShift.r,D[S+1]=this.scratchShift.g,D[S+2]=this.scratchShift.b;const I=this.attrEmber.array;I[S]=this.scratchEmber.r,I[S+1]=this.scratchEmber.g,I[S+2]=this.scratchEmber.b;const R=this.attrStyle.array;R[T]=f,R[T+1]=p,R[T+2]=M,R[T+3]=Math.random();const U=this.attrExtra.array;U[b]=_,U[b+1]=v,this.markParticleDirty(y)}spawnShockwave(e,t,n,s,a,r,l){const o=this.shockwaves.find(h=>!h.active)??this.shockwaves[0];o.active=!0,o.center.copy(e),o.color.setRGB(t.r/255,t.g/255,t.b/255,xt),o.radius=r===1?n*.45:n*.08,o.maxRadius=n,o.age=0,o.life=s,o.baseAlpha=a,o.mode=r,o.thickness=l}spawnSmoke(e,t,n,s){for(let a=0;a<n;a++){const r=this.smokePuffs.find(l=>!l.active);if(!r)break;r.active=!0,r.center.set(e.x+w(-s,s),e.y+w(-s*.65,s*.65),e.z+w(-s*.5,s*.5)),r.vel.set(w(-.9,.9),w(.45,1.55),w(-.5,.5)),r.baseColor.setRGB(t.r/255,t.g/255,t.b/255,xt),r.radius=w(2.4,5.2),r.growRate=w(1.3,2.8),r.age=0,r.life=w(3.6,6.2),r.baseAlpha=w(.14,.28),r.rotation=Math.random()*Math.PI*2,r.rotSpeed=w(-.22,.22),r.seed=Math.random()*50}}addLight(e,t,n,s,a){this.lights.length>=g1&&(this.lights.sort((r,l)=>r.intensity-l.intensity),this.lights.shift()),this.lights.push({x:e.x,y:e.y,z:e.z,color:{...t},intensity:n,maxIntensity:n,radius:s,age:0,life:a})}launch(e={}){var y,S;if(this.disposed)return;const t=e.tier??zt(["small","medium","medium","large","large","mega"]),n=e.shape??zt(m1),s=e.palette??wt(),a=e.multiColor??(t==="mega"?Math.random()<.65:Math.random()<.38),r=n==="text2027"||n==="customText",l=e.targetX!==void 0?J(e.targetX/Math.max(1,this.width),.05,.95):r?.5:w(this.width<768?.16:.18,this.width<768?.84:.82),o=e.targetY!==void 0?J(e.targetY/Math.max(1,this.height),.09,.66):r?.26:w(.16,t==="mega"?.32:.48),h=r?-44:w(-54,-32),c=this.screenToWorldSky(l,o,h);if(e.instant){this.spawnBurst3D(c,t,n,s,a,l,e.customText);return}const u=e.startX!==void 0?J(e.startX/Math.max(1,this.width),.08,.92):J(l+w(-.08,.08),.08,.92),d=j(-24,24,u),f=h+w(4,12),p=Math.max(-7.5,Yi(d,J(f,-25,18))),M=Qc[t],_=w(M.flightTime[0],M.flightTime[1]),v=11.5,m=this.rockets.find(T=>!T.active);if(!m){this.spawnBurst3D(c,t,n,s,a,l,e.customText);return}m.active=!0,m.origin.set(d,p,f),m.pos.copy(m.origin),m.target.copy(c),m.flightTime=_,m.age=0,m.gravity=v,m.vel.set((c.x-d)/_,(c.y-p+.5*v*_*_)/_,(c.z-f)/_),m.corkscrew=t==="large"||t==="mega"||Math.random()<.3,m.wobbleAmp=m.corkscrew?w(.7,1.45):w(.15,.4),m.wobbleFreq=m.corkscrew?w(9,13):w(4,7),m.wobblePhase=Math.random()*Math.PI*2,m.trailTimer=0,m.tier=t,m.shape=n,m.palette=s,m.multiColor=a,m.customText=e.customText,m.xNorm=l,m.yNorm=o,(S=(y=this.callbacks).onLaunch)==null||S.call(y,t,l,{x:d,y:p,z:f})}launchFanSalvo(e=6,t=!1){const n=J(Math.round(e),3,9),s=Math.random()<.45;for(let a=0;a<n;a++){const r=t?n-1-a:a,l=n>1?r/(n-1):.5,o=this.width*j(.16,.84,l),h=Math.sin(l*Math.PI),c=this.height*(.44-h*.22),u=Math.abs(l-.5)<.14;this.staggeredShots.push({delay:a*.11,options:{targetX:o,targetY:c,tier:u?"large":"medium",shape:u?"chrysanthemum":zt(["peony","ring","willow"]),palette:s?wt():void 0,multiColor:Math.random()<.4}})}}launchSwipeBarrage(e){if(e.length===0)return;const t=Math.max(1,Math.floor(e.length/6));let n=0;for(let s=0;s<e.length&&n<6;s+=t){const a=e[s];this.staggeredShots.push({delay:n*.08,options:{targetX:a.x,targetY:a.y,tier:n===0?"large":Math.random()<.4?"medium":"small",shape:zt(["peony","chrysanthemum","ring","star","flower"]),palette:wt(),multiColor:Math.random()<.5}}),n++}}spawnCursorSparkle(e,t,n,s){const a=J(e/Math.max(1,this.width),0,1),r=J(t/Math.max(1,this.height),0,1),l=this.screenToWorldSky(a,r,-26),o={r:255,g:226,b:168},h={r:190,g:220,b:255},c={r:255,g:162,b:92};for(let u=0;u<3;u++)this.emitParticle(l.x+w(-.5,.5),l.y+w(-.5,.5),l.z+w(-.5,.5),J(n*.025,-4,4)+w(-1.8,1.8),J(-s*.025,-4,4)+w(-1.2,2.2),w(-1.2,1.2),w(.32,.65),2.2,4.2,o,h,c,w(.32,.58),.55,.65,0)}spawnTapRipple(e,t){const n=J(e/Math.max(1,this.width),0,1),s=J(t/Math.max(1,this.height),0,1),a=this.screenToWorldSky(n,s,-30);this.spawnShockwave(a,{r:255,g:230,b:175},4.5,.42,.65,0,.09)}sampleColor(e,t,n,s){if(t){const r=Math.floor(n/Math.max(1,s)*fi.length)%fi.length,l=fi[r],o=fi[(r+2)%fi.length];return[l,o]}const a=n%5/5;return a<.55?[e.primary,e.secondary]:a<.85?[e.secondary,e.accent]:[e.accent,e.primary]}sampleTextPoints3D(e,t){const n=this.textCtx;if(!n)return[];const s=this.textCanvas.width,a=this.textCanvas.height;if(n.clearRect(0,0,s,a),n.fillStyle="#ffffff",n.textAlign="center",n.textBaseline="middle",e.length===2)n.font='800 44px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif',n.fillText(e[0],s*.5,a*.34),n.font='900 76px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif',n.fillText(e[1],s*.5,a*.72);else{const d=e[0].length,f=J(Math.round(92-d*3.1),36,78);n.font=`900 ${f}px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif`,n.fillText(e[0],s*.5,a*.5)}const r=n.getImageData(0,0,s,a).data,l=[],o=(e.length===2,4),h=a/s,c=t*h;for(let d=0;d<a;d+=o)for(let f=0;f<s;f+=o)if(r[(d*s+f)*4+3]>140){const p=(f/s-.5)*t,M=(.5-d/a)*c;l.push({x:p,y:M})}const u=this.maxParticles>=25e3?1150:680;if(l.length>u){const d=[],f=l.length/u;for(let p=0;p<u;p++)d.push(l[Math.floor(p*f)]);return d}return l}spawnBurst3D(e,t,n,s,a,r,l){var b,g;const o=Qc[t],h=t==="mega",u=this.maxParticles<=16e3?.62:1;(g=(b=this.callbacks).onBurst)==null||g.call(b,{x:r*this.width,y:this.height*.3,tier:t,shape:n,palette:s},r,{x:e.x,y:e.y,z:e.z}),this.addLight(e,s.primary,o.lightIntensity,o.lightRadius,h?1.85:1.15),this.spawnShockwave(e,s.accent,o.lightRadius*.32,h?.34:.24,h?1:.85,1,.5),this.spawnShockwave(e,s.primary,o.lightRadius*(h?.44:.28),h?.82:.56,h?.92:.58,0,h?.065:.085),this.spawnSmoke(e,s.secondary,o.smokeCount,o.speedScale*3.8),this.shakeMag=Math.max(this.shakeMag,o.shakeMag);const d=14.5*o.speedScale,f=1.05*o.sizeScale,p=2*o.lifeScale;if(n==="text2027"||n==="customText"){const x=n==="text2027"?["HAPPY NEW YEAR","2027"]:[((l==null?void 0:l.trim())||"2027").toUpperCase()],L=this.height>this.width,C=L?26:38,D=this.sampleTextPoints3D(x,C);for(let I=0;I<D.length;I++){const R=D[I],[U,N]=this.sampleColor(s,a,I,D.length),H=R.x*1.48+w(-.22,.22),B=R.y*1.48+w(-.22,.22),$=w(-.9,.9);this.emitParticle(e.x,e.y,e.z,H,B,$,w(3.2,4.1),1.62,.95,U,N,s.ember,f*(L?1.05:1.18),.25,.62,.92,.12)}return}if(n==="ring"){const x=h?2:1,L=Math.round(145*o.particleScale*u),C=new Tn().setFromEuler(new Ki(w(-.8,.8),w(-.6,.6),w(0,Math.PI))),D=new k;for(let I=0;I<x;I++){const R=d*(I===0?1.05:.64),U=I===0?s:Ss(s);for(let N=0;N<L;N++){const H=N/L*Math.PI*2;D.set(Math.cos(H),Math.sin(H),0).applyQuaternion(C);const[B,$]=this.sampleColor(U,a,N,L),W=R*w(.95,1.05);this.emitParticle(e.x,e.y,e.z,D.x*W,D.y*W,D.z*W,p*w(.88,1.12),1.15,4.6,B,$,U.ember,f*1.1,1.15,.35,.12)}}return}if(n==="heart"){const x=Math.round(180*o.particleScale*u),L=w(-.35,.35),C=Math.cos(L),D=Math.sin(L);for(let I=0;I<x;I++){const R=I/x*Math.PI*2,U=16*Math.pow(Math.sin(R),3),N=13*Math.cos(R)-5*Math.cos(2*R)-2*Math.cos(3*R)-Math.cos(4*R),H=d*.068*w(.94,1.06),B=U*H*C,$=U*H*D+w(-.8,.8),W=N*H,[K,le]=this.sampleColor(s,a,I,x);this.emitParticle(e.x,e.y,e.z,B,W,$,p*w(.95,1.2),1.28,3.4,K,le,s.ember,f*1.15,.95,.42,.25)}return}if(n==="star"){const x=Math.round(170*o.particleScale*u),L=5,C=w(-.2,.2);for(let D=0;D<x;D++){const I=D/x,R=Math.floor(I*L*2),U=I*L*2-R,N=R/(L*2)*Math.PI*2+C,H=(R+1)/(L*2)*Math.PI*2+C,B=R%2===0?1.12:.48,$=R%2===0?.48:1.12,W=Math.cos(N)*B,K=Math.sin(N)*B,le=Math.cos(H)*$,he=Math.sin(H)*$,Ue=d*w(.94,1.06),[Q,ue]=this.sampleColor(s,a,D,x);this.emitParticle(e.x,e.y,e.z,j(W,le,U)*Ue,j(K,he,U)*Ue,w(-.9,.9),p*w(.92,1.18),1.24,3.8,Q,ue,s.ember,f*1.14,1.05,.48,.2)}return}if(n==="flower"){const L=Math.round(210*o.particleScale*u);for(let D=0;D<L;D++){const I=D/L*Math.PI*2,R=.42+.68*Math.abs(Math.cos(I*6/2)),U=d*R*w(.9,1.08),[N,H]=this.sampleColor(s,a,D,L);this.emitParticle(e.x,e.y,e.z,Math.cos(I)*U,Math.sin(I)*U,w(-2.5,2.5),p*w(.95,1.25),1.22,4.1,N,H,s.ember,f*1.1,1.15,.35,.16)}const C=Math.round(48*o.particleScale*u);for(let D=0;D<C;D++){const I=this.randomSphereDir(),R=d*w(.2,.42);this.emitParticle(e.x,e.y,e.z,I.x*R,I.y*R,I.z*R,p*.72,1.35,3.8,s.accent,s.primary,s.ember,f*1.25,.7,.5,.2)}return}if(n==="waterfall"){const x=Math.round(240*o.particleScale*u),L=(h?24:16)*o.speedScale*.65;for(let C=0;C<x;C++){const D=(C/Math.max(1,x-1)-.5)*2,I=e.x+D*L+w(-.8,.8),R=e.y+w(-1.2,1.6),U=e.z+w(-2.5,2.5),[N,H]=this.sampleColor(s,a,C,x);this.emitParticle(I,R,U,w(-1.8,1.8),w(1.2,5.5),w(-1.5,1.5),p*w(1.3,1.85),.95,7.6,N,H,s.ember,f*1.05,1.85,.65,.08,w(.35,.85))}return}if(n==="palm"){const x=h?11:8,L=Math.round(24*o.particleScale*u);for(let C=0;C<x;C++){const D=C/x*Math.PI*2+w(-.18,.18),I=w(.25,.95),R=Math.cos(D)*Math.cos(I),U=Math.sin(I),N=Math.sin(D)*Math.cos(I),H=d*w(.88,1.18);for(let B=0;B<L;B++){const $=B/L,W=H*j(.32,1.08,$);this.emitParticle(e.x,e.y,e.z,R*W+w(-.7,.7),U*W+w(-.6,.8),N*W+w(-.7,.7),p*w(1.1,1.45),.96,6.8,s.accent,s.primary,s.ember,f*j(.9,1.38,$),1.75,.35,.05,.32)}}return}if(n==="crossette"){const x=Math.round((h?24:16)*u);for(let L=0;L<x;L++){const C=this.randomSphereDir(),D=d*w(.88,1.08),I=C.x*D,R=C.y*D,U=C.z*D,[N,H]=this.sampleColor(s,a,L,x),B=w(.58,.82);this.emitParticle(e.x,e.y,e.z,I,R,U,B+.08,1.05,5.2,N,H,s.ember,f*1.45,1.55,.25,.18),this.pendingCrossettes.push({origin:e.clone(),vel:new k(I,R,U),delay:B,drag:1.05,gravity:5.2,elapsed:0,color:N,ember:s.ember,tier:t,xNorm:r})}return}const M=n==="willow",_=n==="chrysanthemum",v=Math.round((_?290:M?250:220)*o.particleScale*u),m=M?.92:_?1.05:1.24,y=M?7.8:_?5.2:4.6,S=M?1.95:_?1.7:.85,T=M?w(.45,.95):0;for(let x=0;x<v;x++){const L=this.randomSphereDir(),C=_?w(.76,1.08):w(.55,1.12),D=d*C,[I,R]=this.sampleColor(s,a,x,v);this.emitParticle(e.x,e.y,e.z,L.x*D,L.y*D,L.z*D,p*(M?w(1.25,1.65):w(.85,1.2)),m,y,I,R,s.ember,f*(M?.96:w(.9,1.2)),S,M?.55:.35,.1,T)}if(h){const x=Ss(s),L=Math.round(130*u);for(let C=0;C<L;C++){const D=this.randomSphereDir(),I=d*w(.32,.54);this.emitParticle(e.x,e.y,e.z,D.x*I,D.y*I,D.z*I,p*w(.75,1.05),1.32,4.4,x.primary,x.accent,x.ember,f*1.12,1.15,.48,.16)}}}randomSphereDir(){const e=Math.random(),t=Math.random(),n=e*Math.PI*2,s=2*t-1,a=Math.sqrt(Math.max(0,1-s*s));return{x:a*Math.cos(n),y:s,z:a*Math.sin(n)}}update(e,t,n,s){var M,_;if(this.disposed)return;this.currentTime=t,this.particleMaterial.uniforms.uTime.value=t,this.crackleCooldown=Math.max(0,this.crackleCooldown-e);for(let v=this.staggeredShots.length-1;v>=0;v--){const m=this.staggeredShots[v];m.delay-=e,m.delay<=0&&(this.staggeredShots.splice(v,1),this.launch(m.options))}const a=this.rAttrPos.array,r=this.rAttrVel.array,l=this.rAttrColor.array,o=this.rAttrParams.array;for(let v=0;v<gn;v++){const m=this.rockets[v],y=v*3,S=v*2;if(!m.active){o[S+1]=0;continue}if(m.age+=e,m.age>=m.flightTime){m.active=!1,o[S+1]=0,this.spawnBurst3D(m.target,m.tier,m.shape,m.palette,m.multiColor,m.xNorm,m.customText);continue}const T=m.age,b=Math.sin(T*m.wobbleFreq+m.wobblePhase)*m.wobbleAmp,g=m.corkscrew?Math.cos(T*m.wobbleFreq+m.wobblePhase)*m.wobbleAmp:0;m.pos.set(m.origin.x+m.vel.x*T+b*(1-T/m.flightTime),m.origin.y+m.vel.y*T-.5*m.gravity*T*T,m.origin.z+m.vel.z*T+g*(1-T/m.flightTime));const x=m.vel.y-m.gravity*T;a[y]=m.pos.x,a[y+1]=m.pos.y,a[y+2]=m.pos.z,r[y]=m.vel.x,r[y+1]=x,r[y+2]=m.vel.z,l[y]=1,l[y+1]=.86,l[y+2]=.58,o[S]=m.tier==="mega"?1.45:m.tier==="large"?1.2:.95,o[S+1]=1,m.trailTimer-=e,m.trailTimer<=0&&(m.trailTimer=m.tier==="mega"?.018:.026,this.emitParticle(m.pos.x,m.pos.y,m.pos.z,w(-1.4,1.4),w(-3.2,-.6),w(-1.4,1.4),w(.28,.55),2,4.2,{r:255,g:224,b:146},{r:255,g:162,b:78},{r:168,g:72,b:36},m.tier==="mega"?.72:.52,.95,.5,0))}this.rAttrPos.needsUpdate=!0,this.rAttrVel.needsUpdate=!0,this.rAttrColor.needsUpdate=!0,this.rAttrParams.needsUpdate=!0;for(let v=this.pendingCrossettes.length-1;v>=0;v--){const m=this.pendingCrossettes[v];if(m.elapsed+=e,m.elapsed>=m.delay){this.pendingCrossettes.splice(v,1);const y=m.delay,S=(1-Math.exp(-m.drag*y))/m.drag,T=m.origin.x+m.vel.x*S,b=m.origin.y+m.vel.y*S-.5*m.gravity*y*y,g=m.origin.z+m.vel.z*S,x=m.tier==="mega"?11.5:8.5,L=[[1,.3,0],[-1,.3,0],[0,.4,1],[0,-.6,-1]];for(const[C,D,I]of L)this.emitParticle(T,b,g,C*x+w(-1.2,1.2),D*x+w(-1,1.4),I*x+w(-1.2,1.2),w(.85,1.3),1.35,5.2,m.color,{r:255,g:245,b:215},m.ember,.92,1.15,.55,.14);this.crackleCooldown<=0&&(this.crackleCooldown=.085,(_=(M=this.callbacks).onCrackle)==null||_.call(M,m.tier,m.xNorm,{x:T,y:b,z:g}))}}const h=this.swAttrCenter.array,c=this.swAttrColor.array,u=this.swAttrParams.array;for(let v=0;v<Hn;v++){const m=this.shockwaves[v],y=v*3,S=v*4;if(!m.active){u[S+1]=0;continue}if(m.age+=e,m.age>=m.life){m.active=!1,u[S+1]=0;continue}const T=J(m.age/m.life,0,1),b=1-Math.pow(1-T,3);m.radius=j(m.mode===1?m.maxRadius*.45:m.maxRadius*.08,m.maxRadius,b);const g=m.baseAlpha*(1-T)*(1-T);h[y]=m.center.x,h[y+1]=m.center.y,h[y+2]=m.center.z,c[y]=m.color.r,c[y+1]=m.color.g,c[y+2]=m.color.b,u[S]=m.radius,u[S+1]=g,u[S+2]=m.mode,u[S+3]=m.thickness}this.swAttrCenter.needsUpdate=!0,this.swAttrColor.needsUpdate=!0,this.swAttrParams.needsUpdate=!0;const d=this.smAttrCenter.array,f=this.smAttrColor.array,p=this.smAttrParams.array;for(let v=0;v<Vn;v++){const m=this.smokePuffs[v],y=v*3,S=v*4;if(!m.active){p[S+1]=0;continue}if(m.age+=e,m.age>=m.life){m.active=!1,p[S+1]=0;continue}m.center.x+=(m.vel.x+n*.95)*e,m.center.y+=m.vel.y*e,m.center.z+=m.vel.z*e,m.radius+=m.growRate*e,m.rotation+=m.rotSpeed*e;const T=J(m.age/m.life,0,1),b=Math.min(T/.14,1),g=1-Math.pow(T,1.45),x=m.baseAlpha*b*g;d[y]=m.center.x,d[y+1]=m.center.y,d[y+2]=m.center.z,f[y]=m.baseColor.r,f[y+1]=m.baseColor.g,f[y+2]=m.baseColor.b,p[S]=m.radius,p[S+1]=x,p[S+2]=m.rotation,p[S+3]=m.seed}this.smAttrCenter.needsUpdate=!0,this.smAttrColor.needsUpdate=!0,this.smAttrParams.needsUpdate=!0;for(let v=this.lights.length-1;v>=0;v--){const m=this.lights[v];if(m.age+=e,m.age>=m.life)this.lights.splice(v,1);else{const y=J(m.age/m.life,0,1);m.intensity=m.maxIntensity*Math.pow(1-y,2.15)}}this.smokeMaterial.uniforms.uLightCount.value=Math.min(this.lights.length,8),this.shakeMag>.02?(this.shake.x=w(-this.shakeMag,this.shakeMag),this.shake.y=w(-this.shakeMag,this.shakeMag),this.shakeMag*=Math.exp(-8.5*e)):(this.shakeMag=0,this.shake.x=0,this.shake.y=0),this.flushParticleBuffers()}dispose(){this.disposed||(this.disposed=!0,this.scene.remove(this.group),this.particleGeometry.dispose(),this.particleMaterial.dispose(),this.rocketGeometry.dispose(),this.rocketMaterial.dispose(),this.shockGeometry.dispose(),this.shockMaterial.dispose(),this.smokeGeometry.dispose(),this.smokeMaterial.dispose())}}function fa(i,e,t,n){const s=(i%t+t)%t,a=(e%t+t)%t;let r=s*374761393+a*668265263+n*1442695041|0;return r=Math.imul(r^r>>>13,1274126177),r=r^r>>>16,(r>>>0)/4294967296}function pa(i,e,t,n){const s=i*t,a=e*t,r=Math.floor(s),l=Math.floor(a),o=s-r,h=a-l,c=o*o*(3-2*o),u=h*h*(3-2*h),d=fa(r,l,t,n),f=fa(r+1,l,t,n),p=fa(r,l+1,t,n),M=fa(r+1,l+1,t,n);return j(j(d,f,c),j(p,M,c),u)}function tn(i,e,t,n,s,a){let r=0,l=.5,o=0;for(let h=0;h<s;h++){const c=1<<h,u=t*c,d=n*c,f=i*u,p=e*d,M=Math.floor(f),_=Math.floor(p),v=f-M,m=p-_,y=v*v*(3-2*v),S=m*m*(3-2*m),T=(x,L)=>(x%L+L)%L,b=(x,L)=>{const C=T(x,u),D=T(L,d);let I=C*374761393+D*668265263+(a+h*97)*1442695041|0;return I=Math.imul(I^I>>>13,1274126177),I=I^I>>>16,(I>>>0)/4294967296},g=j(j(b(M,_),b(M+1,_),y),j(b(M,_+1),b(M+1,_+1),y),S);r+=g*l,o+=l,l*=.5}return o>0?r/o:0}function Ri(i){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d");if(!t)throw new Error("Failed to create 2D context for procedural PBR texture");return[e,t]}function ma(i,e,t,n,s){const a=new Va(i);return a.wrapS=xs,a.wrapT=xs,a.repeat.set(e,t),a.anisotropy=n,a.colorSpace=s?xt:Gi,a.needsUpdate=!0,a}function _1(i,e,t){const[n,s]=Ri(e),a=s.createImageData(e,e),r=a.data,l=(o,h)=>{const c=(o%e+e)%e,u=(h%e+e)%e;return i[u*e+c]};for(let o=0;o<e;o++)for(let h=0;h<e;h++){const c=l(h-1,o-1),u=l(h,o-1),d=l(h+1,o-1),f=l(h-1,o),p=l(h+1,o),M=l(h-1,o+1),_=l(h,o+1),v=l(h+1,o+1),m=(d+2*p+v-(c+2*f+M))*t,y=(M+2*_+v-(c+2*u+d))*t,S=1,T=1/Math.sqrt(m*m+y*y+S*S),b=(o*e+h)*4;r[b]=Math.round((-m*T*.5+.5)*255),r[b+1]=Math.round((-y*T*.5+.5)*255),r[b+2]=Math.round((S*T*.5+.5)*255),r[b+3]=255}return s.putImageData(a,0,0),n}class M1{constructor(e,t){E(this,"textureSize");E(this,"anisotropy");E(this,"textureSets",[]);E(this,"materials",[]);const n=e.getSettings();this.textureSize=n.textureSize,this.anisotropy=Math.max(1,Math.min(n.anisotropyCap,t||1))}registerSet(e,t,n,s,a,r,l){const o=_1(t,this.textureSize,a),h=ma(e,r,l,this.anisotropy,!0),c=ma(o,r,l,this.anisotropy,!1),u=ma(n,r,l,this.anisotropy,!1),d=ma(s,r,l,this.anisotropy,!1),f={map:h,normalMap:c,roughnessMap:u,aoMap:d,dispose:()=>{h.dispose(),c.dispose(),u.dispose(),d.dispose()}};return this.textureSets.push(f),f}createGrassGroundPBR(e=14,t=9){const n=this.textureSize,s=new Float32Array(n*n),[a,r]=Ri(n),[l,o]=Ri(n),[h,c]=Ri(n),u=r.createImageData(n,n),d=o.createImageData(n,n),f=c.createImageData(n,n);for(let _=0;_<n;_++){const v=_/n;for(let m=0;m<n;m++){const y=m/n,S=tn(y,v,4,4,4,11),T=tn(y,v,16,16,3,29),b=pa(y,v,32,47),g=pa(y,v,8,73),x=J(S*.5+T*.35+b*.15,0,1);s[_*n+m]=x;const L=vn(.32,.72,S),C=vn(.68,.92,1-S)*.45;let D=j(24,38,L)+(T-.5)*16+b*10,I=j(42,68,L)+(T-.5)*20+b*14,R=j(34,44,L)+(T-.5)*10+g*6;D=j(D,38,C),I=j(I,33,C),R=j(R,28,C);const U=J(j(.94,.62,g*.65+L*.35),.62,.94),N=J(j(.55,1,vn(.18,.85,x)),.55,1),H=(_*n+m)*4;u.data[H]=J(Math.round(D),0,255),u.data[H+1]=J(Math.round(I),0,255),u.data[H+2]=J(Math.round(R),0,255),u.data[H+3]=255;const B=Math.round(U*255);d.data[H]=B,d.data[H+1]=B,d.data[H+2]=B,d.data[H+3]=255;const $=Math.round(N*255);f.data[H]=$,f.data[H+1]=$,f.data[H+2]=$,f.data[H+3]=255}}r.putImageData(u,0,0),o.putImageData(d,0,0),c.putImageData(f,0,0);const p=this.registerSet(a,s,l,h,3.2,e,t),M=new wa({map:p.map,normalMap:p.normalMap,roughnessMap:p.roughnessMap,aoMap:p.aoMap,roughness:1,metalness:0,normalScale:new Ce(.85,.85),aoMapIntensity:.85});return this.materials.push(M),M}createBarkPBR(e=2,t=6){const n=this.textureSize,s=new Float32Array(n*n),[a,r]=Ri(n),[l,o]=Ri(n),[h,c]=Ri(n),u=r.createImageData(n,n),d=o.createImageData(n,n),f=c.createImageData(n,n);for(let _=0;_<n;_++){const v=_/n;for(let m=0;m<n;m++){const y=m/n,S=tn(y,v,4,2,3,101)*.09,T=tn(y+S,v,14,3,4,131),b=Math.pow(vn(.18,.86,T),1.3),g=pa(y,v,24,157),x=vn(.76,.92,tn(y,v,8,8,3,193)),L=J(b*.78+g*.22,0,1);s[_*n+m]=L;let C=j(24,62,b)+(g-.5)*10,D=j(19,49,b)+(g-.5)*8,I=j(17,42,b)+(g-.5)*6;C=j(C,42,x*.55),D=j(D,56,x*.55),I=j(I,44,x*.55);const R=J(j(.98,.85,b*.75+g*.25),.85,.98),U=J(j(.42,1,b),.42,1),N=(_*n+m)*4;u.data[N]=J(Math.round(C),0,255),u.data[N+1]=J(Math.round(D),0,255),u.data[N+2]=J(Math.round(I),0,255),u.data[N+3]=255;const H=Math.round(R*255);d.data[N]=H,d.data[N+1]=H,d.data[N+2]=H,d.data[N+3]=255;const B=Math.round(U*255);f.data[N]=B,f.data[N+1]=B,f.data[N+2]=B,f.data[N+3]=255}}r.putImageData(u,0,0),o.putImageData(d,0,0),c.putImageData(f,0,0);const p=this.registerSet(a,s,l,h,4.8,e,t),M=new wa({map:p.map,normalMap:p.normalMap,roughnessMap:p.roughnessMap,aoMap:p.aoMap,roughness:1,metalness:0,normalScale:new Ce(1.05,1.05),aoMapIntensity:.95});return this.materials.push(M),M}createRockCliffPBR(e=2,t=2){const n=this.textureSize,s=new Float32Array(n*n),[a,r]=Ri(n),[l,o]=Ri(n),[h,c]=Ri(n),u=r.createImageData(n,n),d=o.createImageData(n,n),f=c.createImageData(n,n);for(let _=0;_<n;_++){const v=_/n;for(let m=0;m<n;m++){const y=m/n,S=tn(y,v,4,8,4,211),T=Math.abs(tn(y,v,8,8,3,239)*2-1),b=vn(.06,.24,T),g=pa(y,v,32,263),x=vn(.72,.9,tn(y,v,6,6,3,281)),L=J((S*.65+g*.35)*(.4+.6*b),0,1);s[_*n+m]=L;let C=j(38,82,L)+(g-.5)*12,D=j(42,88,L)+(g-.5)*12,I=j(52,102,L)+(g-.5)*14;C=j(C,34,x*.55),D=j(D,58,x*.55),I=j(I,38,x*.55);const R=J(j(.95,.72,g*.55+S*.45),.72,.95),U=J(j(.45,1,b*.8+S*.2),.45,1),N=(_*n+m)*4;u.data[N]=J(Math.round(C),0,255),u.data[N+1]=J(Math.round(D),0,255),u.data[N+2]=J(Math.round(I),0,255),u.data[N+3]=255;const H=Math.round(R*255);d.data[N]=H,d.data[N+1]=H,d.data[N+2]=H,d.data[N+3]=255;const B=Math.round(U*255);f.data[N]=B,f.data[N+1]=B,f.data[N+2]=B,f.data[N+3]=255}}r.putImageData(u,0,0),o.putImageData(d,0,0),c.putImageData(f,0,0);const p=this.registerSet(a,s,l,h,3.8,e,t),M=new wa({map:p.map,normalMap:p.normalMap,roughnessMap:p.roughnessMap,aoMap:p.aoMap,roughness:1,metalness:.02,normalScale:new Ce(.95,.95),aoMapIntensity:.9});return this.materials.push(M),M}dispose(){for(const e of this.materials)e.dispose();this.materials.length=0;for(const e of this.textureSets)e.dispose();this.textureSets.length=0}}function vn(i,e,t){const n=J((t-i)/Math.max(e-i,1e-6),0,1);return n*n*(3-2*n)}const Ca={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class is{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const y1=new Wa(-1,1,1,-1,0,1);class S1 extends It{constructor(){super(),this.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ot([0,2,0,0,2,0],2))}}const b1=new S1;class hl{constructor(e){this._mesh=new lt(b1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,y1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class nu extends is{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ct?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=As.clone(e.uniforms),this.material=new ct({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new hl(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class jc extends is{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,l;this.inverse?(r=0,l=1):(r=1,l=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),a.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),a.buffers.stencil.setClear(l),a.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(s.EQUAL,1,4294967295),a.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),a.buffers.stencil.setLocked(!0)}}class x1 extends is{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class T1{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Ce);this._width=n.width,this._height=n.height,t=new $t(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Yt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new nu(Ca),this.copyPass.material.blending=_n,this.timer=new $f}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,a=this.passes.length;s<a;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){const l=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}jc!==void 0&&(r instanceof jc?n=!0:r instanceof x1&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const ga={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class w1 extends is{constructor(){super(),this.isOutputPass=!0,this.uniforms=As.clone(ga.uniforms),this.material=new Hh({name:ga.name,uniforms:this.uniforms,vertexShader:ga.vertexShader,fragmentShader:ga.fragmentShader}),this._fsQuad=new hl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},et.getTransfer(this._outputColorSpace)===rt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Uo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===No?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ko?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ga?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Bo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===zo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Oo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class E1 extends is{constructor(e,t,n=null,s=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new He}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=s}}const C1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new He(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Jn extends is{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ce(e.x,e.y):new Ce(256,256),this.clearColor=new He(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new $t(a,r,{type:Yt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const u=new $t(a,r,{type:Yt,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+c,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new $t(a,r,{type:Yt,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),a=Math.round(a/2),r=Math.round(r/2)}const l=C1;this.highPassUniforms=As.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ct({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];const o=[6,10,14,18,22];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(o[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Ce(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=As.clone(Ca.uniforms),this.blendMaterial=new ct({uniforms:this.copyUniforms,vertexShader:Ca.vertexShader,fragmentShader:Ca.fragmentShader,premultipliedAlpha:!0,blending:Wi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new He,this._oldClearAlpha=1,this._basic=new jo,this._fsQuad=new hl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(n,s),this.renderTargetsVertical[a].setSize(n,s),this.separableBlurMaterials[a].uniforms.invSize.value=new Ce(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,a){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this._fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[o].uniforms.direction.value=Jn.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[o]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=Jn.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[o]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[o];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);const s=[],a=[];for(let r=1;r<e;r+=2){const l=t[r],o=r+1<e?t[r+1]:0,h=l+o;s.push((r*l+(r+1)*o)/h),a.push(h)}return new ct({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ce(.5,.5)},direction:{value:new Ce(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:a}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new ct({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Jn.BlurDirectionX=new Ce(1,0);Jn.BlurDirectionY=new Ce(0,1);const va=.58,A1=.85,P1=.42,R1=.88,eh=.28,L1={uniforms:{tDiffuse:{value:null},uTime:{value:0},uShockCenter:{value:new Ce(.5,.65)},uShockStrength:{value:0},uShockRadius:{value:0},uVignette:{value:.24},uGrain:{value:.012}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform vec2 uShockCenter;
    uniform float uShockStrength;
    uniform float uShockRadius;
    uniform float uVignette;
    uniform float uGrain;

    varying vec2 vUv;

    float filmHash(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    void main() {
      vec2 uv = vUv;
      vec3 col;

      if (uShockStrength > 0.001) {
        vec2 delta = uv - uShockCenter;
        float dist = length(delta);
        vec2 dir = dist > 0.0001 ? delta / dist : vec2(0.0);

        float band = exp(-pow((dist - uShockRadius) / 0.16, 2.0));
        float warp = band * uShockStrength;
        vec2 sampleUv = clamp(uv - dir * warp * 0.014, vec2(0.001), vec2(0.999));

        float chroma = warp * 0.0065;
        col.r = texture2D(tDiffuse, clamp(sampleUv + dir * chroma, vec2(0.001), vec2(0.999))).r;
        col.g = texture2D(tDiffuse, sampleUv).g;
        col.b = texture2D(tDiffuse, clamp(sampleUv - dir * chroma, vec2(0.001), vec2(0.999))).b;
      } else {
        col = texture2D(tDiffuse, uv).rgb;
      }

      // Soft cinematic edge vignette
      vec2 center = uv - vec2(0.5);
      float vig = 1.0 - smoothstep(0.32, 0.92, length(center * vec2(1.08, 1.0)));
      col *= mix(1.0 - uVignette, 1.0, vig);

      // Ultra-subtle animated film grain against 8-bit sky banding
      float noise = (filmHash(gl_FragCoord.xy + fract(uTime) * 197.3) - 0.5) * uGrain;
      col = max(col + vec3(noise), vec3(0.0));

      gl_FragColor = vec4(col, 1.0);
    }
  `};class D1{constructor(e,t,n,s,a){E(this,"renderTarget");E(this,"composer");E(this,"bloomPass");E(this,"outputPass");E(this,"gradePass");E(this,"enabled");E(this,"shockActive",!1);E(this,"shockAge",0);E(this,"bloomBoost",0);E(this,"disposed",!1);const r=s.getSettings();this.enabled=r.enableBloom;const l=Math.max(1,window.innerWidth),o=Math.max(1,window.innerHeight);this.renderTarget=new $t(l,o,{type:a?Yt:Qt,samples:r.antialias&&e.capabilities.isWebGL2?4:0}),this.composer=new T1(e,this.renderTarget),this.composer.setPixelRatio(s.getEffectiveDpr()),this.composer.setSize(l,o);const h=new E1(t,n);this.composer.addPass(h),this.bloomPass=new Jn(new Ce(l,o),va,P1,R1),this.composer.addPass(this.bloomPass),this.outputPass=new w1,this.composer.addPass(this.outputPass),this.gradePass=new nu(L1),this.composer.addPass(this.gradePass)}triggerMegaPulse(e=.5,t=.35){this.disposed||!this.enabled||(this.shockActive=!0,this.shockAge=0,this.bloomBoost=1,this.gradePass.uniforms.uShockCenter.value.set(J(e,.1,.9),J(1-t,.1,.9)))}update(e,t){if(!this.disposed&&(this.gradePass.uniforms.uTime.value=t,this.bloomBoost>.002?(this.bloomBoost*=Math.exp(-3.4*e),this.bloomPass.strength=j(va,A1,this.bloomBoost)):this.bloomPass.strength!==va&&(this.bloomBoost=0,this.bloomPass.strength=va),this.shockActive))if(this.shockAge+=e,this.shockAge>=eh)this.shockActive=!1,this.gradePass.uniforms.uShockStrength.value=0;else{const n=J(this.shockAge/eh,0,1),s=Math.sin(n*Math.PI)*(1-n*.45);this.gradePass.uniforms.uShockStrength.value=s*.9,this.gradePass.uniforms.uShockRadius.value=j(.04,.72,n)}}resize(e,t,n){if(this.disposed)return;const s=Math.max(1,e),a=Math.max(1,t);this.composer.setPixelRatio(n),this.composer.setSize(s,a)}setEnabled(e){this.enabled=e,e||(this.shockActive=!1,this.gradePass.uniforms.uShockStrength.value=0)}isEnabled(){return this.enabled}render(){this.disposed||!this.enabled||this.composer.render()}dispose(){this.disposed||(this.disposed=!0,this.bloomPass.dispose(),this.outputPass.dispose(),this.gradePass.dispose(),this.renderTarget.dispose(),this.composer.dispose())}}function I1(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),a={},r={},l=i[0].morphTargetsRelative,o=new It;o.morphTargetsRelative=l;let h=0;for(let c=0;c<i.length;++c){const u=i[c];let d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;o.addGroup(h,p,c),h+=p}}if(t){let c=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+c);c+=i[d].attributes.position.count}o.setIndex(u)}for(const c in a){const u=th(a[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;o.setAttribute(c,u)}for(const c in r){const u=r[c][0].length;if(u!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[c]=[];for(let d=0;d<u;++d){const f=[];for(let M=0;M<r[c].length;++M)f.push(r[c][M][d]);const p=th(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;o.morphAttributes[c].push(p)}}}return o}function th(i){let e,t,n,s=-1,a=0;for(let h=0;h<i.length;++h){const c=i[h];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const u=c.isInterleavedBufferAttribute?ni:c.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=c.count*t}const r=new e(a),l=new yt(r,t,n);let o=0;for(let h=0;h<i.length;++h){const c=i[h];if(c.isInterleavedBufferAttribute){const u=o/t;for(let d=0,f=c.count;d<f;d++)for(let p=0;p<t;p++){const M=c.getComponent(d,p);l.setComponent(d+u,p,M)}}else r.set(c.array,o);o+=c.count*t}return s!==void 0&&(l.gpuType=s),l}const F1=new Float64Array(1);new Int32Array(F1.buffer);function ul(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function U1(i,e,t,n,s,a){const r=i.computeFrenetFrames(e,!1),l=i.getLength(),o=a()*Math.PI*2,h=[],c=[],u=[],d=[],f=new k,p=new k,M=new k,_=new k,v=new k;for(let S=0;S<=e;S++){const T=S/e;i.getPointAt(T,f),p.copy(r.normals[S]),M.copy(r.binormals[S]);const b=j(n,s,Math.pow(T,.85));for(let g=0;g<=t;g++){const x=g/t,L=x*Math.PI*2,C=Math.cos(L),D=Math.sin(L),I=1+Math.sin(L*3+T*7.5+o)*.06,R=Math.max(.012,b*I);_.set(p.x*C+M.x*D,p.y*C+M.y*D,p.z*C+M.z*D).normalize(),v.copy(f).addScaledVector(_,R),h.push(v.x,v.y,v.z),c.push(_.x,_.y,_.z),u.push(x,T*l*.35)}}const m=t+1;for(let S=0;S<e;S++)for(let T=0;T<t;T++){const b=S*m+T,g=(S+1)*m+T,x=(S+1)*m+(T+1),L=S*m+(T+1);d.push(b,g,L,g,x,L)}const y=new It;return y.setAttribute("position",new ot(h,3)),y.setAttribute("normal",new ot(c,3)),y.setAttribute("uv",new ot(u,2)),y.setIndex(d),y}function N1(i){const t=document.createElement("canvas");t.width=256,t.height=256;const n=t.getContext("2d");if(!n)throw new Error("Failed to create 2D context for leaf cluster texture");n.clearRect(0,0,256,256);const s=ul(732027);n.strokeStyle="#3c4938",n.lineWidth=4.2,n.lineCap="round",n.beginPath(),n.moveTo(256*.5,256*.96),n.quadraticCurveTo(256*.48,256*.54,256*.51,256*.14),n.stroke();const a=(o,h,c,u,d,f)=>{n.save(),n.translate(o,h),n.rotate(c);const p=n.createLinearGradient(0,0,0,-u),M=Math.round(j(56,98,f)),_=Math.round(j(96,152,f)),v=Math.round(j(64,96,f)),m=Math.round(j(98,162,f)),y=Math.round(j(150,218,f)),S=Math.round(j(94,134,f));p.addColorStop(0,`rgb(${M}, ${_}, ${v})`),p.addColorStop(.65,`rgb(${m}, ${y}, ${S})`),p.addColorStop(1,`rgb(${Math.min(255,m+18)}, ${Math.min(255,y+20)}, ${Math.min(255,S+12)})`),n.fillStyle=p,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(-d,-u*.28,-d*.82,-u*.72,0,-u),n.bezierCurveTo(d*.82,-u*.72,d,-u*.28,0,0),n.closePath(),n.fill(),n.strokeStyle="rgba(210, 240, 200, 0.36)",n.lineWidth=1.4,n.beginPath(),n.moveTo(0,-2),n.lineTo(0,-u*.88),n.stroke(),n.restore()},r=[[.5,.82,-1.08,76,22],[.5,.8,1.05,78,22],[.49,.68,-1.18,90,26],[.51,.66,1.16,88,25],[.49,.52,-.92,92,26],[.51,.5,.9,90,25],[.49,.38,-.68,84,24],[.51,.36,.66,86,24],[.5,.26,-.34,72,20],[.51,.25,.36,70,20],[.5,.2,.02,74,20]];for(const[o,h,c,u,d]of r)a(256*o+(s()-.5)*6,256*h+(s()-.5)*5,c+(s()-.5)*.14,u*j(.92,1.08,s()),d*j(.92,1.08,s()),s());const l=new Va(t);return l.colorSpace=xt,l.anisotropy=i,l.generateMipmaps=!0,l.needsUpdate=!0,l}function k1(i,e,t){const n=[],s=[],a=[],r=[],l=p=>{const M=n.length/3,_=Math.cos(p),v=Math.sin(p),m=.72,y=1.48,S=.22,T=[[-m,0,-S*.4,0,.25,1,0,0],[m,0,-S*.4,0,.25,1,1,0],[-m*.92,y*.5,S*.5,0,.4,1,0,.5],[m*.92,y*.5,S*.5,0,.4,1,1,.5],[-m*.76,y,-S*.35,0,.65,.8,0,1],[m*.76,y,-S*.35,0,.65,.8,1,1]];for(const[b,g,x,L,C,D,I,R]of T){const U=b*_-x*v,N=b*v+x*_,H=L*_-D*v,B=L*v+D*_;n.push(U,g,N),s.push(H,C,B),a.push(I,R)}r.push(M,M+1,M+2,M+1,M+3,M+2,M+2,M+3,M+4,M+3,M+5,M+4)};l(0),l(Math.PI*.42);const o=new rn;o.setAttribute("position",new ot(n,3)),o.setAttribute("normal",new ot(s,3)),o.setAttribute("uv",new ot(a,2)),o.setIndex(r),o.instanceCount=e;const h=new Float32Array(e*3),c=new Float32Array(e*4),u=new Float32Array(e*4),d=ul(t),f=Math.max(1,i.length);for(let p=0;p<e;p++){const M=i[p%f],_=j(.25,1.45,Math.pow(d(),.75)),v=d()*Math.PI*2,m=j(-.55,.85,d());h[p*3]=M.x+Math.cos(v)*Math.cos(m)*_,h[p*3+1]=M.y+Math.sin(m)*_*.72,h[p*3+2]=M.z+Math.sin(v)*Math.cos(m)*_,c[p*4]=d()*Math.PI*2,c[p*4+1]=j(-.95,.95,d()),c[p*4+2]=j(-.8,.8,d()),c[p*4+3]=j(.72,1.55,d()),u[p*4]=J(M.swayFactor*j(.85,1.2,d()),.15,1.5),u[p*4+1]=d(),u[p*4+2]=d(),u[p*4+3]=J(M.edgeFactor+j(-.1,.25,d()),.1,1)}return o.setAttribute("aOffset",new it(h,3)),o.setAttribute("aOrient",new it(c,4)),o.setAttribute("aLeafMeta",new it(u,4)),o}class O1{constructor(e,t,n,s,a,r,l){E(this,"scene");E(this,"sides",[]);E(this,"leafMaterial");E(this,"leafTexture");E(this,"ownedGeometries",[]);E(this,"disposed",!1);this.scene=e;const o=t.getSettings(),h=o.tier,c=h==="ultra"?1600:h==="balanced"?1100:650,u=h==="mobile"?.72:1,d=Math.max(1,Math.min(o.anisotropyCap,l||1));this.leafTexture=N1(d);const f=n.createBarkPBR(2,6),p=new k(-.34,.4,-.85).normalize();this.leafMaterial=new ct({uniforms:{uWindTime:{value:0},uWindStrength:{value:.72},uMoonDir:{value:p},uFogColor:{value:a.clone()},uFogDensity:{value:r},uLeafMap:{value:this.leafTexture},uLightPos:{value:s.uLightPos},uLightColor:{value:s.uLightColor},uLightIntensity:{value:s.uLightIntensity},uLightRadius:{value:s.uLightRadius},uLightCount:{value:0}},vertexShader:Jv,fragmentShader:Qv,side:qt}),this.sides.push(this.buildSide(-1,2.8,c,u,f,20270401)),this.sides.push(this.buildSide(1,3.4,c,u,f,20270409));const M=window.innerWidth/Math.max(1,window.innerHeight),_=M<1?62:52;this.setResponsiveFraming(M,_)}buildSide(e,t,n,s,a,r){const l=new wi;l.name=e<0?"canopy-left":"canopy-right";const o=ul(r),h=[],c=[],u=-e,d=(v,m,y,S,T,b)=>{const g=v.clone().addScaledVector(m,y*.36).add(new k(j(-.4,.4,o())+u*.25,y*.08,j(-.35,.35,o()))),x=v.clone().addScaledVector(m,y*.72).add(new k(j(-.55,.55,o())+u*.38,y*.14,j(-.45,.45,o()))),L=v.clone().addScaledVector(m,y).add(new k(u*y*j(.08,.24,o()),j(-.1,.35,o()),j(-.5,.5,o()))),C=new Nf([v.clone(),g,x,L]),D=S*(T===0?.56:.42),I=T===0?12:T===1?8:5,R=Math.max(4,Math.round((T===0?9:T===1?7:5)*s));if(h.push(U1(C,I,R,S,D,o)),T>=2){const N=T===b?6:3;for(let H=0;H<N;H++){const B=C.getPointAt(j(.35,1,H/Math.max(1,N-1))),$=J(B.y/14.5,0,1),W=J(Math.abs(B.x)*.08+$*.65+(T===b?.35:.15),.15,1);c.push({x:B.x,y:B.y,z:B.z,swayFactor:j(.35,1.25,$*.65+T/b*.35),edgeFactor:W})}}if(T>=b)return;const U=T===0?4:T===1?3:2;for(let N=0;N<U;N++){const H=T===0?j(.56,.96,N/Math.max(1,U-1)):j(.45,1,o()),B=C.getPointAt(H),$=C.getTangentAt(H).normalize(),W=j(-1.25,1.25,o()),K=T===0?j(.28,.68,o()):j(.08,.52,o()),le=$.clone().add(new k(u*j(.32,.92,o())+Math.sin(W)*.55,K,Math.cos(W)*.62)).normalize();d(B,le,y*j(.58,.78,o()),S*j(.42,.6,o()),T+1,b)}};d(new k(0,0,0),new k(u*.24,.96,-.06).normalize(),j(5.8,6.8,o()),.56,0,3),d(new k(e*3.1,-.45,-1.6),new k(u*.16,.98,.08).normalize(),j(4.4,5.2,o()),.42,0,2);const f=I1(h,!1);for(const v of h)v.dispose();if(!f)throw new Error("Failed to merge procedural tree branch geometries");this.ownedGeometries.push(f);const p=new lt(f,a);p.name=e<0?"canopy-bark-left":"canopy-bark-right",l.add(p);const M=k1(c,n,r+557);this.ownedGeometries.push(M);const _=new lt(M,this.leafMaterial);return _.name=e<0?"canopy-leaves-left":"canopy-leaves-right",_.frustumCulled=!1,l.add(_),this.scene.add(l),{group:l,leafGeometry:M,baseInstanceCount:n,sideSign:e,baseZ:t}}setResponsiveFraming(e,t){if(this.disposed)return;const n=e<.95,a=15.5*Math.tan(rf.degToRad(t*.5))*e;for(const r of this.sides){const l=n?r.sideSign*Math.max(a*1.08,4.5):r.sideSign*J(a*.94,10.5,16.5),o=n?.68:1,h=Yi(l,r.baseZ)-.35;r.group.position.set(l,h,r.baseZ),r.group.scale.setScalar(o),r.leafGeometry.instanceCount=n?Math.floor(r.baseInstanceCount*.65):r.baseInstanceCount}}update(e,t,n){this.disposed||(this.leafMaterial.uniforms.uWindTime.value=e,this.leafMaterial.uniforms.uWindStrength.value=n,this.leafMaterial.uniforms.uLightCount.value=t.uLightCount)}dispose(){if(!this.disposed){this.disposed=!0;for(const e of this.sides)this.scene.remove(e.group);this.sides.length=0;for(const e of this.ownedGeometries)e.dispose();this.ownedGeometries.length=0,this.leafMaterial.dispose(),this.leafTexture.dispose()}}}const B1=`
varying vec3 vDir;

void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,z1=`
uniform float uTime;
uniform vec3 uMoonDir;
uniform vec3 uMoonSunDir;
uniform vec3 uLightPos[${Ge}];
uniform vec3 uLightColor[${Ge}];
uniform float uLightIntensity[${Ge}];
uniform float uLightRadius[${Ge}];
uniform int uLightCount;

varying vec3 vDir;

${Ya}

void main() {
  vec3 dir = normalize(vDir);
  float h = dir.y;
  float hClamped = clamp(h, 0.0, 1.0);

  // Rayleigh + Mie night sky gradient (deep sapphire zenith to misty indigo-warm horizon)
  vec3 zenithColor = vec3(0.004, 0.010, 0.032);
  vec3 midSkyColor = vec3(0.010, 0.025, 0.068);
  vec3 horizonCool = vec3(0.032, 0.056, 0.112);
  vec3 horizonWarm = vec3(0.055, 0.036, 0.028);

  float midMix = smoothstep(0.0, 0.45, hClamped);
  float zenithMix = smoothstep(0.28, 0.92, hClamped);
  vec3 sky = mix(horizonCool, midSkyColor, midMix);
  sky = mix(sky, zenithColor, zenithMix);

  float horizonFactor = pow(1.0 - hClamped, 3.6);
  float bandWarm = pow(1.0 - clamp(abs(h) * 4.5, 0.0, 1.0), 2.5);
  sky += horizonCool * horizonFactor * 0.45;
  sky += horizonWarm * bandWarm * 0.85;

  // Faint upper-latitude aurora ribbons
  if (h > 0.12) {
    vec2 aUv = vec2(dir.x / max(dir.y + 0.35, 0.25) * 1.45, dir.z / max(dir.y + 0.35, 0.25) * 0.65);
    float drift = uTime * 0.035;
    float curtain = fbm2D(aUv * vec2(1.9, 1.2) + vec2(drift, -drift * 0.4));
    float ribbon = fbm2D(aUv * vec2(3.6, 0.8) - vec2(drift * 0.7, drift * 0.35) + curtain * 1.3);
    float band = smoothstep(0.46, 0.78, ribbon) * smoothstep(0.15, 0.34, h) * smoothstep(0.88, 0.38, h);
    vec3 auroraTeal = vec3(0.014, 0.095, 0.082);
    vec3 auroraViolet = vec3(0.038, 0.030, 0.110);
    vec3 auroraCol = mix(auroraTeal, auroraViolet, smoothstep(0.35, 0.78, curtain));
    sky += auroraCol * band * 0.38;
  }

  // Softly darken below horizon
  if (h < 0.0) {
    float groundDark = smoothstep(0.0, -0.30, h);
    sky = mix(sky, vec3(0.004, 0.007, 0.016), groundDark);
  }

  // Moon Mie halo + crisp procedural crescent disc
  vec3 moonDir = normalize(uMoonDir);
  float moonCos = dot(dir, moonDir);
  float moonAboveHorizon = smoothstep(-0.02, 0.08, moonDir.y);

  float haloTight = hgPhase(moonCos, 0.78);
  float haloBroad = hgPhase(moonCos, 0.32);
  vec3 moonGlowColor = vec3(0.58, 0.68, 0.86);
  sky += moonGlowColor * (haloTight * 0.038 + haloBroad * 0.042) * moonAboveHorizon;

  float moonRadius = 0.031;
  float angDist = acos(clamp(moonCos, -1.0, 1.0));
  if (angDist < moonRadius * 1.15) {
    vec3 worldUp = vec3(0.0, 1.0, 0.0);
    vec3 moonRight = normalize(cross(worldUp, moonDir));
    vec3 moonUp = normalize(cross(moonDir, moonRight));

    float localX = dot(dir, moonRight) / moonRadius;
    float localY = dot(dir, moonUp) / moonRadius;
    float r2 = localX * localX + localY * localY;
    float discMask = 1.0 - smoothstep(0.95, 1.015, sqrt(max(r2, 0.0)));

    if (discMask > 0.001) {
      float localZ = sqrt(max(1.0 - r2, 0.0));
      vec3 moonN = normalize(moonRight * localX + moonUp * localY - moonDir * localZ);
      float sunDiff = max(dot(moonN, normalize(uMoonSunDir)), 0.0);
      float lit = smoothstep(0.02, 0.24, sunDiff);

      // Subtle lunar maria & crater shading
      float maria = fbm2D(vec2(localX, localY) * 3.1 + vec2(4.2, 1.7));
      float craters = valueNoise2D(vec2(localX, localY) * 11.5);
      float albedo = mix(0.68, 1.0, maria * 0.75 + craters * 0.25);

      vec3 litColor = vec3(0.98, 0.96, 0.91) * albedo * (0.65 + 0.55 * sunDiff);
      vec3 earthshine = vec3(0.035, 0.048, 0.080) * albedo;
      vec3 moonFinal = mix(earthshine, litColor, lit);
      sky = mix(sky, moonFinal, discMask * moonAboveHorizon);
    }
  }

  // Dynamic atmospheric firework sky bounce
  vec3 bounce = vec3(0.0);
  float airmass = 0.72 + horizonFactor * 0.55;
  for (int i = 0; i < ${Ge}; i++) {
    if (i >= uLightCount) break;
    float intensity = uLightIntensity[i];
    if (intensity <= 0.001) continue;

    vec3 lightDir = normalize(uLightPos[i] - cameraPosition);
    float cosAng = dot(dir, lightDir);
    float radiusScale = clamp(uLightRadius[i] / 28.0, 0.55, 2.2);
    float scatter = hgPhase(cosAng, 0.56) * 0.42 + hgPhase(cosAng, 0.14) * 0.25;
    bounce += uLightColor[i] * intensity * scatter * radiusScale * airmass;
  }
  // Soft shoulder compression prevents mega bursts from washing out the sky
  sky += bounce / (vec3(1.0) + bounce * 0.45);

  // Subtle dither against 8-bit banding
  sky += interleavedDither(gl_FragCoord.xy);

  gl_FragColor = vec4(max(sky, vec3(0.0)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,G1=`
attribute float aSize;
attribute vec3 aColor;
attribute float aPhase;
attribute float aHero;

uniform float uTime;
uniform float uPixelRatio;
uniform vec3 uMoonDir;

varying vec3 vColor;
varying float vAlpha;
varying float vHero;

void main() {
  vec3 dir = normalize(position);

  float twinkleSpeed = mix(1.15, 2.45, fract(aPhase * 7.13));
  float twinkle = 0.76 + 0.24 * sin(uTime * twinkleSpeed + aPhase * 6.2831853);
  float twinkleSize = mix(1.0, 0.88 + 0.18 * twinkle, aHero * 0.65 + 0.35);

  float horizonFade = smoothstep(0.01, 0.20, dir.y);
  float moonAng = acos(clamp(dot(dir, normalize(uMoonDir)), -1.0, 1.0));
  float moonMask = smoothstep(0.032, 0.048, moonAng);

  vColor = aColor;
  vAlpha = twinkle * horizonFade * moonMask;
  vHero = aHero;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = clamp(aSize * uPixelRatio * twinkleSize, 1.0, 26.0);
}
`,H1=`
varying vec3 vColor;
varying float vAlpha;
varying float vHero;

void main() {
  if (vAlpha <= 0.004) discard;

  vec2 p = gl_PointCoord - vec2(0.5);
  float d = length(p);
  if (d > 0.5) discard;

  float core = exp(-d * d * 24.0);
  float halo = exp(-d * 6.5) * 0.32;
  float strength = core + halo;

  if (vHero > 0.5) {
    float spikeX = exp(-abs(p.x) * 22.0) * exp(-abs(p.y) * 3.2);
    float spikeY = exp(-abs(p.y) * 22.0) * exp(-abs(p.x) * 3.2);
    strength += (spikeX + spikeY) * 0.62;
  }

  vec3 col = vColor * strength * (1.0 + vHero * 0.55);
  gl_FragColor = vec4(col, vAlpha * clamp(strength, 0.0, 1.0));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,V1=`
attribute float aProgress;
attribute float aSide;
attribute float aOpacity;

varying float vProgress;
varying float vSide;
varying float vOpacity;

void main() {
  vProgress = aProgress;
  vSide = aSide;
  vOpacity = aOpacity;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,W1=`
varying float vProgress;
varying float vSide;
varying float vOpacity;

void main() {
  if (vOpacity <= 0.004) discard;

  float across = exp(-abs(vSide) * 5.2);
  float tailFade = pow(clamp(vProgress, 0.0, 1.0), 2.2);
  float headBoost = smoothstep(0.84, 1.0, vProgress) * 1.15;
  float intensity = across * (tailFade + headBoost * 0.55) * vOpacity;

  vec3 tailColor = vec3(0.45, 0.68, 1.0);
  vec3 headColor = vec3(1.0, 0.96, 0.88);
  vec3 col = mix(tailColor, headColor, smoothstep(0.55, 1.0, vProgress)) * (intensity * 1.8);

  gl_FragColor = vec4(col, clamp(intensity, 0.0, 1.0));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Lr=3,X1=480,Dr=450,q1=420,ih=[[.72,.82,1],[.88,.92,1],[1,.98,.94],[1,.94,.8],[1,.84,.66],[1,.72,.56]];function Y1(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}class $1{constructor(e,t,n){E(this,"scene");E(this,"group");E(this,"domeMaterial");E(this,"domeGeometry");E(this,"starMaterial");E(this,"starGeometry");E(this,"meteorMaterial");E(this,"meteorGeometry");E(this,"meteorPositions");E(this,"meteorOpacities");E(this,"meteors",[]);E(this,"moonDir",new k(-.34,.4,-.85).normalize());E(this,"moonSunDir",new k(.76,.24,.6).normalize());E(this,"rng",Y1(20270101));E(this,"tmpHead",new k);E(this,"tmpTail",new k);E(this,"tmpCenter",new k);E(this,"tmpRight",new k);E(this,"disposed",!1);this.scene=e,this.group=new wi,this.group.name="sky-dome-pass",this.domeGeometry=new rl(X1,48,32),this.domeMaterial=new ct({uniforms:{uTime:{value:0},uMoonDir:{value:this.moonDir},uMoonSunDir:{value:this.moonSunDir},uLightPos:{value:n.uLightPos},uLightColor:{value:n.uLightColor},uLightIntensity:{value:n.uLightIntensity},uLightRadius:{value:n.uLightRadius},uLightCount:{value:0}},vertexShader:B1,fragmentShader:z1,side:jt,depthWrite:!1,depthTest:!0});const s=new lt(this.domeGeometry,this.domeMaterial);s.frustumCulled=!1,s.renderOrder=-100,this.group.add(s);const a=t.getSettings().starCount;this.starGeometry=this.createStarGeometry(a),this.starMaterial=new ct({uniforms:{uTime:{value:0},uPixelRatio:{value:t.getEffectiveDpr()},uMoonDir:{value:this.moonDir}},vertexShader:G1,fragmentShader:H1,transparent:!0,depthWrite:!1,blending:Wi});const r=new tl(this.starGeometry,this.starMaterial);r.frustumCulled=!1,r.renderOrder=-99,this.group.add(r);const l=this.createShootingStarGeometry();this.meteorGeometry=l.geometry,this.meteorPositions=l.positions,this.meteorOpacities=l.opacities,this.meteorMaterial=new ct({vertexShader:V1,fragmentShader:W1,transparent:!0,depthWrite:!1,side:qt,blending:Wi});const o=new lt(this.meteorGeometry,this.meteorMaterial);o.frustumCulled=!1,o.renderOrder=-98,this.group.add(o);for(let h=0;h<Lr;h++)this.meteors.push({active:!1,age:0,life:1,cooldown:2.5+h*4.2+this.rng()*5,start:new k,dir:new k(1,-.5,0).normalize(),speed:140,length:48,halfWidth:.75});this.scene.add(this.group)}createStarGeometry(e){const t=new It,n=new Float32Array(e*3),s=new Float32Array(e),a=new Float32Array(e*3),r=new Float32Array(e),l=new Float32Array(e);for(let o=0;o<e;o++){const h=this.rng(),c=.015+Math.pow(this.rng(),.85)*.985,u=h*Math.PI*2,d=Math.sqrt(Math.max(0,1-c*c));n[o*3]=Math.cos(u)*d*Dr,n[o*3+1]=c*Dr,n[o*3+2]=Math.sin(u)*d*Dr;const f=this.rng()<.025;l[o]=f?1:0,s[o]=f?j(7.5,13,this.rng()):j(1.6,4.4,Math.pow(this.rng(),2.2)),r[o]=this.rng();const p=ih[Math.floor(this.rng()*ih.length)],M=f?j(.95,1.35,this.rng()):j(.45,.95,this.rng());a[o*3]=p[0]*M,a[o*3+1]=p[1]*M,a[o*3+2]=p[2]*M}return t.setAttribute("position",new yt(n,3)),t.setAttribute("aSize",new yt(s,1)),t.setAttribute("aColor",new yt(a,3)),t.setAttribute("aPhase",new yt(r,1)),t.setAttribute("aHero",new yt(l,1)),t}createShootingStarGeometry(){const e=Lr*4,t=new Float32Array(e*3),n=new Float32Array(e),s=new Float32Array(e),a=new Float32Array(e),r=[];for(let c=0;c<Lr;c++){const u=c*4;n[u]=0,n[u+1]=0,n[u+2]=1,n[u+3]=1,s[u]=-1,s[u+1]=1,s[u+2]=-1,s[u+3]=1,r.push(u,u+1,u+2,u+2,u+1,u+3)}const l=new It,o=new yt(t,3);o.setUsage(Di);const h=new yt(a,1);return h.setUsage(Di),l.setAttribute("position",o),l.setAttribute("aProgress",new yt(n,1)),l.setAttribute("aSide",new yt(s,1)),l.setAttribute("aOpacity",h),l.setIndex(r),{geometry:l,positions:o,opacities:h}}spawnMeteor(e){const t=this.rng()<.5?-1:1,n=j(-.95,.95,this.rng()),s=j(.32,.72,this.rng()),a=new k(Math.sin(n)*Math.cos(s),Math.sin(s),-Math.cos(n)*Math.cos(s));e.start.copy(a.multiplyScalar(q1));const r=new k(-t*j(.75,1,this.rng()),-j(.36,.62,this.rng()),j(-.2,.2,this.rng()));e.dir.copy(r).normalize(),e.life=j(.75,1.35,this.rng()),e.age=0,e.speed=j(130,195,this.rng()),e.length=j(38,68,this.rng()),e.halfWidth=j(.65,1.15,this.rng()),e.active=!0}updateShootingStars(e){const t=this.meteorPositions.array,n=this.meteorOpacities.array;let s=!1;for(let a=0;a<this.meteors.length;a++){const r=this.meteors[a],l=a*4,o=l*3;if(!r.active)if(r.cooldown-=e,r.cooldown<=0)this.spawnMeteor(r);else{if(n[l]!==0){n[l]=0,n[l+1]=0,n[l+2]=0,n[l+3]=0;for(let f=0;f<12;f++)t[o+f]=0;s=!0}continue}if(r.age+=e,r.age>=r.life){r.active=!1,r.cooldown=j(4.5,11.5,this.rng()),n[l]=0,n[l+1]=0,n[l+2]=0,n[l+3]=0;for(let f=0;f<12;f++)t[o+f]=0;s=!0;continue}const h=J(r.age/r.life,0,1),c=Math.min(h/.16,1),u=Math.min((1-h)/.28,1),d=c*u;this.tmpHead.copy(r.start).addScaledVector(r.dir,r.age*r.speed),this.tmpTail.copy(this.tmpHead).addScaledVector(r.dir,-r.length),this.tmpCenter.copy(this.tmpHead).normalize(),this.tmpRight.crossVectors(this.tmpCenter,r.dir).normalize().multiplyScalar(r.halfWidth),t[o]=this.tmpTail.x-this.tmpRight.x,t[o+1]=this.tmpTail.y-this.tmpRight.y,t[o+2]=this.tmpTail.z-this.tmpRight.z,t[o+3]=this.tmpTail.x+this.tmpRight.x,t[o+4]=this.tmpTail.y+this.tmpRight.y,t[o+5]=this.tmpTail.z+this.tmpRight.z,t[o+6]=this.tmpHead.x-this.tmpRight.x,t[o+7]=this.tmpHead.y-this.tmpRight.y,t[o+8]=this.tmpHead.z-this.tmpRight.z,t[o+9]=this.tmpHead.x+this.tmpRight.x,t[o+10]=this.tmpHead.y+this.tmpRight.y,t[o+11]=this.tmpHead.z+this.tmpRight.z,n[l]=d,n[l+1]=d,n[l+2]=d,n[l+3]=d,s=!0}s&&(this.meteorPositions.needsUpdate=!0,this.meteorOpacities.needsUpdate=!0)}update(e,t,n,s,a){this.disposed||(this.group.position.copy(n),this.domeMaterial.uniforms.uTime.value=t,this.domeMaterial.uniforms.uLightCount.value=s.uLightCount,this.starMaterial.uniforms.uTime.value=t,this.starMaterial.uniforms.uPixelRatio.value=a,this.updateShootingStars(e))}dispose(){this.disposed||(this.disposed=!0,this.scene.remove(this.group),this.domeGeometry.dispose(),this.domeMaterial.dispose(),this.starGeometry.dispose(),this.starMaterial.dispose(),this.meteorGeometry.dispose(),this.meteorMaterial.dispose())}}const K1=`
attribute vec3 aPos;
attribute vec4 aParams; // x: tiltX, y: tiltZ, z: scale, w: alpha
attribute float aPhase;

varying vec2 vUv;
varying float vHeight;
varying float vAlpha;
varying float vPhase;
varying float vFogDepth;

void main() {
  vUv = uv;
  vHeight = clamp(position.y / 1.05, 0.0, 1.0);
  vAlpha = aParams.w;
  vPhase = aPhase;

  if (aParams.w <= 0.005) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    vFogDepth = 0.0;
    return;
  }

  vec3 local = position * aParams.z;
  // Gentle 2-axis sway tilt around lantern base
  float cx = cos(aParams.x), sx = sin(aParams.x);
  float cz = cos(aParams.y), sz = sin(aParams.y);
  local = vec3(local.x, local.y * cx - local.z * sx, local.y * sx + local.z * cx);
  local = vec3(local.x * cz - local.y * sz, local.x * sz + local.y * cz, local.z);

  vec3 worldPos = aPos + local;
  vec4 mvPos = viewMatrix * vec4(worldPos, 1.0);
  vFogDepth = -mvPos.z;
  gl_Position = projectionMatrix * mvPos;
}
`,Z1=`
uniform float uTime;
uniform vec3 uFogColor;
uniform float uFogDensity;

varying vec2 vUv;
varying float vHeight;
varying float vAlpha;
varying float vPhase;
varying float vFogDepth;

void main() {
  if (vAlpha <= 0.005) discard;

  // Translucent bamboo/rice-paper vertical ribs
  float rib = 0.90 + 0.10 * smoothstep(0.35, 0.95, abs(sin(vUv.x * 3.14159265 * 8.0)));
  float seam = 0.95 + 0.05 * sin(vHeight * 3.14159265 * 5.0);

  // Subtle flickering warm candle flame near the bottom opening
  float flicker = 0.88 + 0.12 * sin(uTime * 6.4 + vPhase * 19.3) * cos(uTime * 3.7 + vPhase * 7.1);

  float bottomGlow = exp(-vHeight * 2.8) * 1.35;
  vec3 coreColor = vec3(1.55, 0.96, 0.36);   // HDR candle core (triggers subtle selective bloom)
  vec3 bodyColor = vec3(0.96, 0.44, 0.13);   // warm amber paper
  vec3 capColor = vec3(0.34, 0.14, 0.07);    // darker crown

  vec3 col = mix(bodyColor, capColor, smoothstep(0.45, 0.98, vHeight));
  col = mix(col, coreColor, clamp(bottomGlow * 0.72, 0.0, 1.0));
  col *= rib * seam * flicker;

  float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  col = mix(col, uFogColor, clamp(fogFactor * 0.55, 0.0, 1.0));

  gl_FragColor = vec4(max(col, vec3(0.0)), clamp(vAlpha, 0.0, 0.95));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,J1=`
attribute float aPhase;
attribute float aSize;
attribute vec3 aDrift;

uniform float uTime;
uniform float uPixelRatio;

varying float vGlow;

void main() {
  float t = uTime * (0.42 + fract(aPhase * 3.7) * 0.35) + aPhase * 6.2831853;
  // Organic 3D Lissajous wander around hilltop anchor
  vec3 offset = vec3(
    sin(t * 1.13) * aDrift.x,
    sin(t * 1.71 + aPhase * 4.0) * aDrift.y,
    cos(t * 0.89 + aPhase * 2.3) * aDrift.z
  );
  vec3 worldPos = position + offset;

  float pulse = pow(0.5 + 0.5 * sin(uTime * (1.35 + fract(aPhase * 9.1) * 1.4) + aPhase * 12.566), 3.0);
  vGlow = 0.18 + 0.95 * pulse;

  vec4 mvPos = viewMatrix * vec4(worldPos, 1.0);
  gl_Position = projectionMatrix * mvPos;
  gl_PointSize = clamp((aSize * uPixelRatio * (0.75 + 0.55 * pulse)) * (18.0 / max(-mvPos.z, 2.0)), 1.5, 18.0);
}
`,Q1=`
varying float vGlow;

void main() {
  vec2 p = gl_PointCoord - vec2(0.5);
  float d = length(p);
  if (d > 0.5) discard;

  float core = exp(-d * d * 20.0);
  float halo = exp(-d * 6.2) * 0.42;
  float alpha = (core + halo) * vGlow;
  vec3 col = mix(vec3(0.55, 0.96, 0.34), vec3(1.18, 1.08, 0.58), core) * alpha * 1.55;

  gl_FragColor = vec4(max(col, vec3(0.0)), clamp(alpha, 0.0, 1.0));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,j1=`
attribute vec3 aPos;
attribute vec4 aRot; // x: yaw, y: pitch, z: roll, w: scale
attribute float aTint;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying float vTint;
varying float vFogDepth;

mat3 buildEuler(float yaw, float pitch, float roll) {
  float cy = cos(yaw), sy = sin(yaw);
  float cp = cos(pitch), sp = sin(pitch);
  float cr = cos(roll), sr = sin(roll);
  return mat3(
    cy * cr + sy * sp * sr,  cp * sr, -sy * cr + cy * sp * sr,
   -cy * sr + sy * sp * cr,  cp * cr,  sy * sr + cy * sp * cr,
    sy * cp,                -sp,       cy * cp
  );
}

void main() {
  mat3 r = buildEuler(aRot.x, aRot.y, aRot.z);
  vec3 worldPos = aPos + r * (position * aRot.w);
  vWorldPos = worldPos;
  vWorldNormal = normalize(r * normal);
  vTint = aTint;

  vec4 mvPos = viewMatrix * vec4(worldPos, 1.0);
  vFogDepth = -mvPos.z;
  gl_Position = projectionMatrix * mvPos;
}
`,e_=`
uniform vec3 uMoonDir;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform vec3 uLightPos[${Ge}];
uniform vec3 uLightColor[${Ge}];
uniform float uLightIntensity[${Ge}];
uniform float uLightRadius[${Ge}];
uniform int uLightCount;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying float vTint;
varying float vFogDepth;

void main() {
  vec3 normal = normalize(vWorldNormal);
  if (!gl_FrontFacing) normal = -normal;
  vec3 viewDir = normalize(cameraPosition - vWorldPos);

  vec3 base = mix(vec3(0.025, 0.056, 0.036), vec3(0.075, 0.068, 0.036), vTint);
  float moonDiff = clamp(dot(normal, normalize(uMoonDir)) * 0.5 + 0.5, 0.0, 1.0);
  vec3 col = base * (0.55 + moonDiff * 0.85);

  // Dynamic firework backlit glow on falling leaves
  for (int i = 0; i < ${Ge}; i++) {
    if (i >= uLightCount) break;
    float intensity = uLightIntensity[i];
    if (intensity <= 0.001) continue;

    vec3 toLight = uLightPos[i] - vWorldPos;
    float dist = length(toLight);
    vec3 lightDir = toLight / max(dist, 0.001);
    float radius = max(uLightRadius[i] * 2.2, 26.0);
    float atten = 1.0 / (1.0 + (dist * dist) / (radius * radius * 0.65));
    float sss = pow(clamp(dot(-viewDir, lightDir), 0.0, 1.0), 2.0) * 0.7 + 0.3;
    col += mix(base * 2.2, uLightColor[i], 0.55) * intensity * atten * sss * 0.75;
  }

  float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

  gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;class t_{constructor(e,t,n,s,a){E(this,"scene");E(this,"group");E(this,"lanternGeo");E(this,"lanternMat");E(this,"lAttrPos");E(this,"lAttrParams");E(this,"lanterns",[]);E(this,"nextReleaseIdx",0);E(this,"fireflyGeo");E(this,"fireflyMat");E(this,"leafGeo");E(this,"leafMat");E(this,"lfAttrPos");E(this,"lfAttrRot");E(this,"leaves",[]);E(this,"tmpVec",new k);E(this,"disposed",!1);this.scene=e,this.group=new wi,this.group.name="sky-lanterns-3d";const r=t.getSettings().tier,l=r==="ultra"?54:r==="balanced"?42:28,o=r==="ultra"?180:r==="balanced"?130:80,h=r==="ultra"?90:r==="balanced"?65:40,c=[new Ce(.18,0),new Ce(.32,.16),new Ce(.41,.45),new Ce(.4,.76),new Ce(.24,.98),new Ce(.015,1.05)],u=new al(c,8);this.lanternGeo=new rn,this.lanternGeo.setAttribute("position",u.attributes.position.clone()),this.lanternGeo.setAttribute("uv",u.attributes.uv.clone()),this.lanternGeo.setIndex(u.index?u.index.clone():null),this.lanternGeo.instanceCount=l,u.dispose();const d=new Float32Array(l*3),f=new Float32Array(l*4),p=new Float32Array(l);for(let R=0;R<l;R++){const U=this.createRandomLantern(!0);this.lanterns.push(U),p[R]=U.phase}this.lAttrPos=new it(d,3),this.lAttrPos.setUsage(Di),this.lAttrParams=new it(f,4),this.lAttrParams.setUsage(Di),this.lanternGeo.setAttribute("aPos",this.lAttrPos),this.lanternGeo.setAttribute("aParams",this.lAttrParams),this.lanternGeo.setAttribute("aPhase",new it(p,1)),this.lanternMat=new ct({uniforms:{uTime:{value:0},uFogColor:{value:s.clone()},uFogDensity:{value:a}},vertexShader:K1,fragmentShader:Z1,transparent:!0,depthWrite:!1,side:qt});const M=new lt(this.lanternGeo,this.lanternMat);M.name="instanced-sky-lanterns",M.frustumCulled=!1,M.renderOrder=15,this.group.add(M),this.fireflyGeo=new It;const _=new Float32Array(o*3),v=new Float32Array(o),m=new Float32Array(o),y=new Float32Array(o*3);for(let R=0;R<o;R++){const U=w(-24,24),N=w(-6,14.5),H=Yi(U,N)+w(.35,3.1);_[R*3]=U,_[R*3+1]=H,_[R*3+2]=N,v[R]=Math.random(),m[R]=w(4,8.2),y[R*3]=w(.45,1.45),y[R*3+1]=w(.25,.85),y[R*3+2]=w(.45,1.25)}this.fireflyGeo.setAttribute("position",new yt(_,3)),this.fireflyGeo.setAttribute("aPhase",new yt(v,1)),this.fireflyGeo.setAttribute("aSize",new yt(m,1)),this.fireflyGeo.setAttribute("aDrift",new yt(y,3)),this.fireflyMat=new ct({uniforms:{uTime:{value:0},uPixelRatio:{value:t.getEffectiveDpr()}},vertexShader:J1,fragmentShader:Q1,transparent:!0,depthWrite:!1,blending:Wi});const S=new tl(this.fireflyGeo,this.fireflyMat);S.name="gpu-fireflies",S.frustumCulled=!1,S.renderOrder=16,this.group.add(S);const T=new Float32Array([0,0,0,-.09,.04,.14,.09,.04,.14,-.07,.02,.3,.07,.02,.3,0,-.02,.42]),b=new Float32Array([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0]),g=[0,1,2,1,3,2,2,3,4,3,5,4];this.leafGeo=new rn,this.leafGeo.setAttribute("position",new yt(T,3)),this.leafGeo.setAttribute("normal",new yt(b,3)),this.leafGeo.setIndex(g),this.leafGeo.instanceCount=h;const x=new Float32Array(h*3),L=new Float32Array(h*4),C=new Float32Array(h);for(let R=0;R<h;R++){const U=R%2===0?-1:1,N=this.createRandomLeaf(U,!0);this.leaves.push(N),C[R]=N.tint}this.lfAttrPos=new it(x,3),this.lfAttrPos.setUsage(Di),this.lfAttrRot=new it(L,4),this.lfAttrRot.setUsage(Di),this.leafGeo.setAttribute("aPos",this.lfAttrPos),this.leafGeo.setAttribute("aRot",this.lfAttrRot),this.leafGeo.setAttribute("aTint",new it(C,1));const D=new k(-.34,.4,-.85).normalize();this.leafMat=new ct({uniforms:{uMoonDir:{value:D},uFogColor:{value:s.clone()},uFogDensity:{value:a},uLightPos:{value:n.uLightPos},uLightColor:{value:n.uLightColor},uLightIntensity:{value:n.uLightIntensity},uLightRadius:{value:n.uLightRadius},uLightCount:{value:0}},vertexShader:j1,fragmentShader:e_,side:qt});const I=new lt(this.leafGeo,this.leafMat);I.name="tumbling-leaves-3d",I.frustumCulled=!1,I.renderOrder=14,this.group.add(I),this.scene.add(this.group)}createRandomLantern(e){const t=w(-46,46),n=w(-88,-14),s=e?w(4,54):w(-2,4);return{pos:new k(t,s,n),impulse:new k,riseSpeed:w(.55,1.35),swayAmp:w(.18,.48),swayFreq:w(.45,.95),phase:Math.random()*10,scale:w(.75,1.55),tiltX:0,tiltZ:0,tiltVelX:0,tiltVelZ:0,alpha:e?w(.68,.92):0}}createRandomLeaf(e,t){const n=e*w(5.5,18.5),s=w(-2.5,10.5),a=t?w(1.5,14.5):w(11,16.5);return{pos:new k(n,a,s),fallSpeed:w(.8,1.65),sideSign:e,swayFreq:w(1.2,2.6),phase:Math.random()*10,yaw:Math.random()*Math.PI*2,pitch:Math.random()*Math.PI*2,roll:Math.random()*Math.PI*2,spinY:w(-2.2,2.2),spinX:w(-1.8,1.8),spinZ:w(-2.6,2.6),scale:w(.68,1.38),tint:Math.random()}}releaseLanternFromScreen(e){if(this.disposed||this.lanterns.length===0)return;const t=this.lanterns[this.nextReleaseIdx%this.lanterns.length];this.nextReleaseIdx++;const n=j(-14,14,J(e,.06,.94)),s=w(1.5,5.5),a=Yi(n,s)+.85;t.pos.set(n,a,s),t.impulse.set(w(-.4,.4),w(.8,1.4),w(-1.2,-.5)),t.riseSpeed=w(1.05,1.65),t.scale=w(.9,1.25),t.tiltX=0,t.tiltZ=0,t.tiltVelX=w(-.35,.35),t.tiltVelZ=w(-.35,.35),t.alpha=.92}pulseNearbyWorld(e,t,n=1){if(this.disposed)return;const s=t*t;for(const a of this.lanterns){this.tmpVec.subVectors(a.pos,e);const r=this.tmpVec.lengthSq();if(r<s&&r>.01){const l=Math.sqrt(r),o=(1-l/t)*n;this.tmpVec.divideScalar(l),a.impulse.addScaledVector(this.tmpVec,o*3.8),a.tiltVelZ+=J(-this.tmpVec.x,-1,1)*o*1.4,a.tiltVelX+=J(this.tmpVec.z,-1,1)*o*1.1}}}setPixelRatio(e){this.fireflyMat.uniforms.uPixelRatio.value=e}update(e,t,n,s){if(this.disposed)return;this.lanternMat.uniforms.uTime.value=t,this.fireflyMat.uniforms.uTime.value=t,this.leafMat.uniforms.uLightCount.value=s.uLightCount;const a=this.lAttrPos.array,r=this.lAttrParams.array;for(let h=0;h<this.lanterns.length;h++){const c=this.lanterns[h],u=h*3,d=h*4,f=Math.sin(t*c.swayFreq+c.phase)*c.swayAmp;if(c.pos.x+=(n*.42+f+c.impulse.x)*e,c.pos.y+=(c.riseSpeed+c.impulse.y)*e,c.pos.z+=(c.impulse.z-.12)*e,c.impulse.multiplyScalar(Math.exp(-2.2*e)),c.tiltVelX+=(-c.tiltX*5.2-c.tiltVelX*2.1+Math.cos(t*.9+c.phase)*.12)*e,c.tiltVelZ+=(-c.tiltZ*5.2-c.tiltVelZ*2.1-f*.25)*e,c.tiltX=J(c.tiltX+c.tiltVelX*e,-.45,.45),c.tiltZ=J(c.tiltZ+c.tiltVelZ*e,-.45,.45),c.pos.y>58||Math.abs(c.pos.x)>64){const p=this.createRandomLantern(!1);c.pos.copy(p.pos),c.impulse.set(0,0,0),c.alpha=0,c.tiltX=0,c.tiltZ=0,c.tiltVelX=0,c.tiltVelZ=0}else c.pos.y>48?c.alpha=j(c.alpha,J((58-c.pos.y)/10,0,.92),Math.min(1,e*4)):c.alpha=Math.min(.92,c.alpha+e*.45);a[u]=c.pos.x,a[u+1]=c.pos.y,a[u+2]=c.pos.z,r[d]=c.tiltX,r[d+1]=c.tiltZ,r[d+2]=c.scale,r[d+3]=c.alpha}this.lAttrPos.needsUpdate=!0,this.lAttrParams.needsUpdate=!0;const l=this.lfAttrPos.array,o=this.lfAttrRot.array;for(let h=0;h<this.leaves.length;h++){const c=this.leaves[h],u=h*3,d=h*4,f=Math.sin(t*c.swayFreq+c.phase);c.pos.x+=(n*1.1+f*.85)*e,c.pos.y-=c.fallSpeed*(.85+.25*Math.cos(t*1.4+c.phase))*e,c.pos.z+=Math.cos(t*c.swayFreq*.8+c.phase)*.55*e,c.yaw+=c.spinY*e,c.pitch+=c.spinX*e,c.roll+=c.spinZ*e;const p=Yi(c.pos.x,c.pos.z);if(c.pos.y<=p+.08||Math.abs(c.pos.x)>28){const M=this.createRandomLeaf(c.sideSign,!1);c.pos.copy(M.pos),c.fallSpeed=M.fallSpeed}l[u]=c.pos.x,l[u+1]=c.pos.y,l[u+2]=c.pos.z,o[d]=c.yaw,o[d+1]=c.pitch,o[d+2]=c.roll,o[d+3]=c.scale}this.lfAttrPos.needsUpdate=!0,this.lfAttrRot.needsUpdate=!0}dispose(){this.disposed||(this.disposed=!0,this.scene.remove(this.group),this.lanternGeo.dispose(),this.lanternMat.dispose(),this.fireflyGeo.dispose(),this.fireflyMat.dispose(),this.leafGeo.dispose(),this.leafMat.dispose())}}const i_=`
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,n_=`
uniform float uTime;
uniform float uWindStrength;
uniform vec3 uMoonDir;
uniform mat4 uInvProjection;
uniform mat4 uCameraWorldMatrix;
uniform int uSteps;
uniform vec3 uLightPos[${Ge}];
uniform vec3 uLightColor[${Ge}];
uniform float uLightIntensity[${Ge}];
uniform float uLightRadius[${Ge}];
uniform int uLightCount;

varying vec2 vUv;

${Ya}

// Fast 2x2x2 cellular Worley billow noise for puffy cloud edges
float worleyBillow3D(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  float minDist = 1.0;

  for (int z = 0; z <= 1; z++) {
    for (int y = 0; y <= 1; y++) {
      for (int x = 0; x <= 1; x++) {
        vec3 neighbor = vec3(float(x), float(y), float(z));
        float h = hash13(i + neighbor);
        vec3 jitter = vec3(h, fract(h * 17.31), fract(h * 43.17));
        vec3 diff = neighbor + jitter * 0.78 - f;
        minDist = min(minDist, dot(diff, diff));
      }
    }
  }
  return clamp(1.0 - sqrt(minDist), 0.0, 1.0);
}

const float CLOUD_BOTTOM = 78.0;
const float CLOUD_TOP = 128.0;
const float MAX_RAY_DIST = 520.0;

float sampleCloudDensity(vec3 pos) {
  float heightFrac = clamp((pos.y - CLOUD_BOTTOM) / (CLOUD_TOP - CLOUD_BOTTOM), 0.0, 1.0);
  // Soft rounded anvil / cumulus vertical envelope
  float verticalProfile = smoothstep(0.0, 0.22, heightFrac) * smoothstep(1.0, 0.42, heightFrac);
  if (verticalProfile <= 0.001) return 0.0;

  vec3 windDrift = vec3(uTime * 2.15 * (0.65 + 0.35 * uWindStrength), 0.0, uTime * 0.72);
  vec3 p = (pos + windDrift) * vec3(0.0115, 0.022, 0.0115);

  // Subtle slow billow evolution
  vec3 evolve = vec3(0.0, uTime * 0.018, -uTime * 0.012);
  float baseShape = fbm3D(p + evolve);
  float billow = worleyBillow3D(p * 2.15 - evolve * 1.6);

  float combined = mix(baseShape, baseShape * 0.55 + billow * 0.45, 0.58);
  float coverage = 0.47;
  float density = smoothstep(coverage, coverage + 0.34, combined) * verticalProfile;
  return density;
}

void main() {
  // Reconstruct 3D world ray direction from clip coordinates
  vec4 clipPos = vec4(vUv * 2.0 - 1.0, -1.0, 1.0);
  vec4 viewPos = uInvProjection * clipPos;
  viewPos = vec4(viewPos.xy, -1.0, 0.0);
  vec3 rayDir = normalize((uCameraWorldMatrix * viewPos).xyz);
  vec3 rayOrigin = (uCameraWorldMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;

  if (rayDir.y <= 0.015) {
    gl_FragColor = vec4(0.0);
    return;
  }

  float tMin = max((CLOUD_BOTTOM - rayOrigin.y) / rayDir.y, 0.0);
  float tMax = (CLOUD_TOP - rayOrigin.y) / rayDir.y;
  if (tMin >= MAX_RAY_DIST || tMax <= tMin) {
    gl_FragColor = vec4(0.0);
    return;
  }
  tMax = min(tMax, MAX_RAY_DIST);

  float segLen = tMax - tMin;
  float stepCountF = float(max(uSteps, 1));
  float stepSize = segLen / stepCountF;
  float jitter = interleavedDither(gl_FragCoord.xy) * 255.0 + 0.5;
  float t = tMin + stepSize * jitter;

  vec3 moonDir = normalize(uMoonDir);
  float moonCos = dot(rayDir, moonDir);
  float moonSilver = hgPhase(moonCos, 0.65) * 1.65 + 0.16;

  vec3 accumLight = vec3(0.0);
  float transmittance = 1.0;

  for (int i = 0; i < 24; i++) {
    if (i >= uSteps) break;
    if (transmittance < 0.02) break;

    vec3 p = rayOrigin + rayDir * t;
    float dens = sampleCloudDensity(p);

    if (dens > 0.002) {
      float heightFrac = clamp((p.y - CLOUD_BOTTOM) / (CLOUD_TOP - CLOUD_BOTTOM), 0.0, 1.0);

      // 1-tap shadow sample toward the moon for soft cloud depth
      float shadowDens = sampleCloudDensity(p + moonDir * 14.0);
      float moonTrans = exp(-shadowDens * 2.1);

      // Nocturnal vertical ambient gradient (dark indigo underside to cool slate top)
      vec3 ambientBottom = vec3(0.014, 0.024, 0.052);
      vec3 ambientTop = vec3(0.045, 0.068, 0.125);
      vec3 sampleLight = mix(ambientBottom, ambientTop, heightFrac);

      // Henyey-Greenstein moonlight silver lining
      sampleLight += vec3(0.28, 0.36, 0.54) * moonSilver * moonTrans * (0.35 + 0.65 * heightFrac);

      // Dynamic firework underside illumination
      float undersideWeight = 1.0 - heightFrac * 0.72;
      vec3 fwBounce = vec3(0.0);
      for (int j = 0; j < ${Ge}; j++) {
        if (j >= uLightCount) break;
        float intensity = uLightIntensity[j];
        if (intensity <= 0.001) continue;

        vec3 toLight = uLightPos[j] - p;
        float dist = length(toLight);
        float radius = max(uLightRadius[j] * 2.8, 42.0);
        float atten = 1.0 / (1.0 + (dist * dist) / (radius * radius * 0.9));
        // Slight directional bias when explosion sits below the cloud sample
        float belowBias = smoothstep(0.6, -0.35, -toLight.y / max(dist, 0.001));
        fwBounce += uLightColor[j] * intensity * atten * (0.45 + 0.75 * belowBias);
      }
      sampleLight += fwBounce * undersideWeight * 1.45;

      float stepExt = dens * stepSize * 0.036;
      float stepTrans = exp(-stepExt);
      float scatterAmount = 1.0 - stepTrans;

      accumLight += transmittance * sampleLight * scatterAmount;
      transmittance *= stepTrans;
    }

    t += stepSize;
  }

  // Smooth distance haze fade near the distant horizon
  float horizonFade = smoothstep(0.015, 0.16, rayDir.y) * smoothstep(MAX_RAY_DIST, MAX_RAY_DIST * 0.42, tMin);
  float alpha = clamp((1.0 - transmittance) * horizonFade, 0.0, 0.92);
  vec3 finalRgb = accumLight * horizonFade;

  // Straight-alpha linear HDR output for GPU bilinear upscaling
  vec3 straightRgb = alpha > 0.002 ? finalRgb / max(alpha, 0.002) : vec3(0.0);
  gl_FragColor = vec4(max(straightRgb, vec3(0.0)), alpha);
}
`,s_=`
varying vec2 vUv;

void main() {
  vUv = uv;
  // Sit at far sky depth so terrain, valley ridges, grass & trees occlude clouds cleanly
  gl_Position = vec4(position.xy, 0.9999, 1.0);
}
`,a_=`
uniform sampler2D uCloudTex;
varying vec2 vUv;

void main() {
  vec4 cloud = texture2D(uCloudTex, vUv);
  if (cloud.a <= 0.002) discard;

  gl_FragColor = vec4(max(cloud.rgb, vec3(0.0)), clamp(cloud.a, 0.0, 1.0));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,r_=`
varying vec2 vUv;
varying vec3 vWorldPos;
varying float vFogDepth;

void main() {
  vUv = uv;
  vec4 worldPos4 = modelMatrix * vec4(position, 1.0);
  vWorldPos = worldPos4.xyz;
  vec4 mvPos = viewMatrix * worldPos4;
  vFogDepth = -mvPos.z;
  gl_Position = projectionMatrix * mvPos;
}
`,o_=`
uniform float uTime;
uniform float uWindStrength;
uniform float uOpacity;
uniform float uSeed;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform vec3 uLightPos[${Ge}];
uniform vec3 uLightColor[${Ge}];
uniform float uLightIntensity[${Ge}];
uniform float uLightRadius[${Ge}];
uniform int uLightCount;

varying vec2 vUv;
varying vec3 vWorldPos;
varying float vFogDepth;

${Ya}

void main() {
  // Soft radial/vertical fade so mist sheet edges are never visible
  float edgeX = smoothstep(0.0, 0.24, vUv.x) * smoothstep(1.0, 0.76, vUv.x);
  float edgeY = smoothstep(0.0, 0.34, vUv.y) * smoothstep(1.0, 0.56, vUv.y);
  float mask = edgeX * edgeY;
  if (mask <= 0.002) discard;

  float drift = uTime * (0.018 + 0.012 * uWindStrength);
  vec2 nUv = vec2(vUv.x * 4.5 + drift + uSeed, vUv.y * 2.2 - drift * 0.25 + uSeed * 0.7);
  float wisps = fbm2D(nUv);
  float billow = fbm2D(nUv * 1.9 + vec2(-drift * 0.6, uSeed * 1.3));
  float dens = smoothstep(0.28, 0.82, wisps * 0.62 + billow * 0.38);

  vec3 baseMist = vec3(0.042, 0.068, 0.125);
  vec3 fwGlow = vec3(0.0);

  for (int i = 0; i < ${Ge}; i++) {
    if (i >= uLightCount) break;
    float intensity = uLightIntensity[i];
    if (intensity <= 0.001) continue;

    vec3 toLight = uLightPos[i] - vWorldPos;
    float dist = length(toLight);
    float radius = max(uLightRadius[i] * 2.6, 36.0);
    float atten = 1.0 / (1.0 + (dist * dist) / (radius * radius * 0.75));
    fwGlow += uLightColor[i] * intensity * atten;
  }

  vec3 color = baseMist + fwGlow * 0.42;
  float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  color = mix(color, uFogColor, clamp(fogFactor * 0.65, 0.0, 1.0));

  float alpha = clamp(mask * dens * uOpacity, 0.0, 0.55);
  if (alpha <= 0.003) discard;

  gl_FragColor = vec4(max(color, vec3(0.0)), alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,nh=960;class l_{constructor(e,t,n,s,a,r){E(this,"scene");E(this,"quality");E(this,"cloudTarget");E(this,"cloudScene");E(this,"cloudCamera");E(this,"raymarchMaterial");E(this,"raymarchGeometry");E(this,"compositeMaterial");E(this,"compositeGeometry");E(this,"compositeMesh");E(this,"mistGroup");E(this,"mistMaterials",[]);E(this,"mistGeometries",[]);E(this,"enabled",!0);E(this,"disposed",!1);this.scene=e,this.quality=t;const l=this.quality.getSettings(),o=new k(-.34,.4,-.85).normalize();this.cloudTarget=new $t(1,1,{minFilter:Dt,magFilter:Dt,format:xi,type:r?Yt:Qt,depthBuffer:!1,stencilBuffer:!1}),this.cloudScene=new Fh,this.cloudCamera=new Wa(-1,1,1,-1,0,1),this.raymarchGeometry=new pi(2,2),this.raymarchMaterial=new ct({uniforms:{uTime:{value:0},uWindStrength:{value:.72},uMoonDir:{value:o},uInvProjection:{value:new st},uCameraWorldMatrix:{value:new st},uSteps:{value:l.cloudSteps},uLightPos:{value:n.uLightPos},uLightColor:{value:n.uLightColor},uLightIntensity:{value:n.uLightIntensity},uLightRadius:{value:n.uLightRadius},uLightCount:{value:0}},vertexShader:i_,fragmentShader:n_,depthTest:!1,depthWrite:!1});const h=new lt(this.raymarchGeometry,this.raymarchMaterial);h.frustumCulled=!1,this.cloudScene.add(h),this.compositeGeometry=new pi(2,2),this.compositeMaterial=new ct({uniforms:{uCloudTex:{value:this.cloudTarget.texture}},vertexShader:s_,fragmentShader:a_,transparent:!0,blending:Mn,depthTest:!0,depthWrite:!1}),this.compositeMesh=new lt(this.compositeGeometry,this.compositeMaterial),this.compositeMesh.name="volumetric-cloud-composite",this.compositeMesh.frustumCulled=!1,this.compositeMesh.renderOrder=-90,this.scene.add(this.compositeMesh),this.mistGroup=new wi,this.mistGroup.name="valley-mist-group";const c=[{z:-24,y:-1.6,w:96,h:15,opacity:.24,seed:1.7},{z:-46,y:-2.4,w:148,h:20,opacity:.28,seed:4.3},{z:-74,y:-1.2,w:208,h:26,opacity:.22,seed:8.1}];for(const u of c){const d=new pi(u.w,u.h),f=new ct({uniforms:{uTime:{value:0},uWindStrength:{value:.72},uOpacity:{value:u.opacity},uSeed:{value:u.seed},uFogColor:{value:s.clone()},uFogDensity:{value:a},uLightPos:{value:n.uLightPos},uLightColor:{value:n.uLightColor},uLightIntensity:{value:n.uLightIntensity},uLightRadius:{value:n.uLightRadius},uLightCount:{value:0}},vertexShader:r_,fragmentShader:o_,transparent:!0,depthTest:!0,depthWrite:!1,side:qt}),p=new lt(d,f);p.position.set(0,u.y,u.z),p.renderOrder=-50,this.mistGroup.add(p),this.mistGeometries.push(d),this.mistMaterials.push(f)}this.scene.add(this.mistGroup)}setEnabled(e){this.enabled=e,this.compositeMesh.visible=e}isEnabled(){return this.enabled}resize(e,t,n){if(this.disposed)return;const s=this.quality.getSettings(),a=Math.max(1,Math.round(e*n*s.cloudScale)),r=Math.max(1,Math.round(t*n*s.cloudScale)),l=a>nh?nh/a:1,o=Math.max(1,Math.round(a*l)),h=Math.max(1,Math.round(r*l));this.cloudTarget.setSize(o,h),this.raymarchMaterial.uniforms.uSteps.value=s.cloudSteps}update(e,t,n){if(!this.disposed){this.raymarchMaterial.uniforms.uTime.value=e,this.raymarchMaterial.uniforms.uWindStrength.value=n,this.raymarchMaterial.uniforms.uLightCount.value=t.uLightCount;for(const s of this.mistMaterials)s.uniforms.uTime.value=e,s.uniforms.uWindStrength.value=n,s.uniforms.uLightCount.value=t.uLightCount}}renderOffscreen(e,t){if(this.disposed||!this.enabled)return;t.updateMatrixWorld(),this.raymarchMaterial.uniforms.uInvProjection.value.copy(t.projectionMatrixInverse),this.raymarchMaterial.uniforms.uCameraWorldMatrix.value.copy(t.matrixWorld);const n=e.getRenderTarget(),s=e.autoClear;e.setRenderTarget(this.cloudTarget),e.autoClear=!0,e.clearColor(),e.render(this.cloudScene,this.cloudCamera),e.setRenderTarget(n),e.autoClear=s}dispose(){if(!this.disposed){this.disposed=!0,this.scene.remove(this.compositeMesh),this.scene.remove(this.mistGroup),this.cloudTarget.dispose(),this.raymarchGeometry.dispose(),this.raymarchMaterial.dispose(),this.compositeGeometry.dispose(),this.compositeMaterial.dispose();for(const e of this.mistGeometries)e.dispose();this.mistGeometries.length=0;for(const e of this.mistMaterials)e.dispose();this.mistMaterials.length=0}}}const Ge=8,c_=3;function h_(){try{const i=document.createElement("canvas");return(i.getContext("webgl2")||i.getContext("webgl")||i.getContext("experimental-webgl"))!==null}catch{return!1}}function u_(i){for(const e of Object.values(i))e instanceof Gt&&e.dispose();i.dispose()}class d_{constructor(e,t,n={}){E(this,"canvas");E(this,"quality");E(this,"renderer");E(this,"scene");E(this,"camera");E(this,"raycaster",new Zf);E(this,"pointerNdc",new Ce);E(this,"callbacks");E(this,"baseCamPos",new k(0,3.2,18));E(this,"baseLookAt",new k(0,14,-45));E(this,"currentCamPos",new k(0,3.2,18));E(this,"currentLookAt",new k(0,14,-45));E(this,"targetCamPos",new k(0,3.2,18));E(this,"targetLookAt",new k(0,14,-45));E(this,"scratchForward",new k);E(this,"scratchUp",new k);E(this,"sharedLights");E(this,"skyDome");E(this,"clouds");E(this,"pbrFactory");E(this,"terrain");E(this,"canopy");E(this,"skyLanterns");E(this,"avatars");E(this,"fireworks");E(this,"postProcessing",null);E(this,"fireworkPointLights",[]);E(this,"windStrength",.72);E(this,"lastWidth",1280);E(this,"lastHeight",720);E(this,"contextLost",!1);E(this,"disposed",!1);E(this,"handleContextLost",e=>{var t,n;e.preventDefault(),this.contextLost=!0,(n=(t=this.callbacks).onContextLost)==null||n.call(t)});this.canvas=e,this.quality=t,this.callbacks=n;const s=this.quality.getSettings();this.renderer=new $v({canvas:this.canvas,antialias:s.antialias,powerPreference:"high-performance",alpha:!1}),this.renderer.outputColorSpace=xt,this.renderer.toneMapping=Ga,this.renderer.toneMappingExposure=1.1,this.scene=new Fh,this.scene.background=new He(198162),this.scene.fog=new Qo(330266,.0045);const a=Math.max(1,window.innerWidth),r=Math.max(1,window.innerHeight),l=r>a;this.camera=new di(l?62:52,a/r,.2,650),this.camera.position.copy(this.baseCamPos),this.camera.lookAt(this.baseLookAt),this.sharedLights={uLightPos:Array.from({length:Ge},()=>new k(0,20,-45)),uLightColor:Array.from({length:Ge},()=>new He(0)),uLightIntensity:Array.from({length:Ge},()=>0),uLightRadius:Array.from({length:Ge},()=>1),uLightCount:0},this.skyDome=new $1(this.scene,this.quality,this.sharedLights);const o=new Hf(3822732,726036,.72);this.scene.add(o);const h=new qf(10139903,.9);h.position.set(-34,40,-85),this.scene.add(h);for(let p=0;p<c_;p++){const M=new Wf(16777215,0,135,1.4);this.scene.add(M),this.fireworkPointLights.push(M)}const c=this.scene.fog,u=this.renderer.capabilities.isWebGL2&&!!(this.renderer.extensions.get("EXT_color_buffer_float")||this.renderer.extensions.get("EXT_color_buffer_half_float"));this.clouds=new l_(this.scene,this.quality,this.sharedLights,c.color,c.density,u);const d=this.renderer.capabilities.getMaxAnisotropy();this.pbrFactory=new M1(this.quality,d),this.terrain=new e1(this.scene,this.quality,this.pbrFactory,this.sharedLights,c.color,c.density),this.canopy=new O1(this.scene,this.quality,this.pbrFactory,this.sharedLights,c.color,c.density,d),this.skyLanterns=new t_(this.scene,this.quality,this.sharedLights,c.color,c.density),this.avatars=new Jc(this.scene,this.quality,this.sharedLights,c.color,c.density,n.avatarOverlayEl??null);const f={onLaunch:(p,M,_)=>{var v,m;return(m=(v=n.fireworkCallbacks)==null?void 0:v.onLaunch)==null?void 0:m.call(v,p,M,_)},onCrackle:(p,M,_)=>{var v,m;return(m=(v=n.fireworkCallbacks)==null?void 0:v.onCrackle)==null?void 0:m.call(v,p,M,_)},onBurst:(p,M,_)=>{var S,T,b;const v=J(p.y/Math.max(1,this.lastHeight),.1,.7);p.tier==="mega"&&((S=this.postProcessing)==null||S.triggerMegaPulse(M,v));const m=_?new k(_.x,_.y,_.z):this.screenToSkyWorld(M,J(v,.09,.66),-38),y=p.tier==="mega"?38:p.tier==="large"?28:20;this.skyLanterns.pulseNearbyWorld(m,y,p.tier==="mega"?1.5:.85),(b=(T=n.fireworkCallbacks)==null?void 0:T.onBurst)==null||b.call(T,p,M,_)}};this.fireworks=new v1(this.scene,this.quality,this.sharedLights,c.color,c.density,f),this.postProcessing=new D1(this.renderer,this.scene,this.camera,this.quality,u),this.canvas.addEventListener("webglcontextlost",this.handleContextLost,!1),this.resize(a,r)}applyAdaptiveDpr(){var t;const e=this.quality.getEffectiveDpr();this.renderer.setPixelRatio(e),this.clouds.resize(this.lastWidth,this.lastHeight,e),this.skyLanterns.setPixelRatio(e),this.fireworks.setPixelRatio(e),(t=this.postProcessing)==null||t.resize(this.lastWidth,this.lastHeight,e)}resize(e,t){if(this.disposed)return;const n=Math.max(1,e),s=Math.max(1,t);this.lastWidth=n,this.lastHeight=s;const a=s>n;this.camera.fov=a?62:52,this.camera.aspect=n/s,this.camera.updateProjectionMatrix();const r=this.quality.getEffectiveDpr();this.renderer.setPixelRatio(r),this.renderer.setSize(n,s,!1),this.clouds&&this.clouds.resize(n,s,r),this.canopy&&this.canopy.setResponsiveFraming(this.camera.aspect,this.camera.fov),this.skyLanterns&&this.skyLanterns.setPixelRatio(r),this.fireworks&&(this.fireworks.resize(n,s),this.fireworks.setPixelRatio(r)),this.postProcessing&&this.postProcessing.resize(n,s,r)}screenToSkyWorld(e,t,n=-45){const s=J((t-.09)/.5700000000000001,0,1),a=j(-34,34,J(e,0,1)),r=j(46,10,s);return new k(a,r,n)}screenToRay(e,t){const n=this.canvas.getBoundingClientRect(),s=Math.max(1,n.width),a=Math.max(1,n.height);return this.pointerNdc.x=(e-n.left)/s*2-1,this.pointerNdc.y=-((t-n.top)/a)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera),this.raycaster}syncLights(e,t,n){const s=Math.max(1,t),a=Math.max(1,n),r=e.filter(o=>o.intensity>.001).sort((o,h)=>h.intensity-o.intensity),l=Math.min(r.length,Ge);this.sharedLights.uLightCount=l;for(let o=0;o<Ge;o++)if(o<l){const h=r[o],c=J(h.x/s,0,1),u=J(h.y/a,0,1),d=this.screenToSkyWorld(c,u,-45);this.sharedLights.uLightPos[o].copy(d),this.sharedLights.uLightColor[o].setRGB(h.color.r/255,h.color.g/255,h.color.b/255,xt),this.sharedLights.uLightIntensity[o]=h.intensity,this.sharedLights.uLightRadius[o]=Math.max(1,h.radius/a*60)}else this.sharedLights.uLightIntensity[o]=0,this.sharedLights.uLightColor[o].setRGB(0,0,0),this.sharedLights.uLightRadius[o]=1;for(let o=0;o<this.fireworkPointLights.length;o++){const h=this.fireworkPointLights[o];o<l?(h.position.copy(this.sharedLights.uLightPos[o]),h.color.copy(this.sharedLights.uLightColor[o]),h.intensity=this.sharedLights.uLightIntensity[o]*1450):h.intensity=0}}syncLights3D(e){const t=e.filter(s=>s.intensity>.001).sort((s,a)=>a.intensity-s.intensity),n=Math.min(t.length,Ge);this.sharedLights.uLightCount=n;for(let s=0;s<Ge;s++)if(s<n){const a=t[s];this.sharedLights.uLightPos[s].set(a.x,a.y,a.z),this.sharedLights.uLightColor[s].setRGB(a.color.r/255,a.color.g/255,a.color.b/255,xt),this.sharedLights.uLightIntensity[s]=a.intensity,this.sharedLights.uLightRadius[s]=Math.max(1,a.radius)}else this.sharedLights.uLightIntensity[s]=0,this.sharedLights.uLightColor[s].setRGB(0,0,0),this.sharedLights.uLightRadius[s]=1;for(let s=0;s<this.fireworkPointLights.length;s++){const a=this.fireworkPointLights[s];s<n?(a.position.copy(this.sharedLights.uLightPos[s]),a.color.copy(this.sharedLights.uLightColor[s]),a.intensity=this.sharedLights.uLightIntensity[s]*1450):a.intensity=0}}updateCameraParallax(e,t,n,s,a){if(this.disposed)return;const r=J(e,-1,1),l=J(t,-1,1);this.targetCamPos.set(this.baseCamPos.x+r*1.4+n*.04,this.baseCamPos.y-l*.55-s*.04,this.baseCamPos.z),this.targetLookAt.set(this.baseLookAt.x+r*2.2+n*.08,this.baseLookAt.y-l*1.2-s*.06,this.baseLookAt.z);const o=1-Math.exp(-6*Math.max(a,.001));this.currentCamPos.lerp(this.targetCamPos,o),this.currentLookAt.lerp(this.targetLookAt,o),this.camera.position.copy(this.currentCamPos),this.camera.lookAt(this.currentLookAt)}update(e,t){var n;this.disposed||this.contextLost||(this.windStrength=.72+.38*Math.sin(t*.43)+.22*Math.sin(t*1.17+1.4),this.fireworks.update(e,t,this.windStrength,this.camera.position),this.syncLights3D(this.fireworks.getLights3D()),this.skyDome.update(e,t,this.camera.position,this.sharedLights,this.quality.getEffectiveDpr()),this.clouds.update(t,this.sharedLights,this.windStrength),this.terrain.update(t,this.sharedLights,this.windStrength),this.canopy.update(t,this.sharedLights,this.windStrength),this.skyLanterns.update(e,t,this.windStrength,this.sharedLights),(n=this.postProcessing)==null||n.update(e,t),this.quality.recordFrameDelta(e)&&this.applyAdaptiveDpr())}raycastMeadow(e,t){const s=this.screenToRay(e,t).intersectObject(this.terrain.getMeadowMesh(),!1);return s.length>0?s[0].point.clone():null}isMeadowHit(e,t){const n=this.raycastMeadow(e,t);return n!==null&&n.z>=-2.5&&n.z<=14.5}resolveMeadowWalkXNorm(e,t){const n=this.raycastMeadow(e,t);if(!n)return null;const s=this.lastHeight>this.lastWidth;return Jc.mapWorldXToPosX(n.x,s)}syncAvatars(e,t,n,s){if(this.disposed||this.contextLost)return;this.camera.updateMatrixWorld();const a=this.avatars.update(e,t,n,s,this.camera,this.lastWidth,this.lastHeight,this.sharedLights);this.terrain.setAvatarFootPositions(a)}releaseLanternAtScreen(e){const t=J(e/Math.max(1,this.lastWidth),.06,.94);this.skyLanterns.releaseLanternFromScreen(t)}pulseLanternsAtScreen(e,t){const n=J(e/Math.max(1,this.lastWidth),0,1),s=J(t/Math.max(1,this.lastHeight),.09,.66),a=this.screenToSkyWorld(n,s,-34);this.skyLanterns.pulseNearbyWorld(a,28,1)}render(){var e;this.disposed||this.contextLost||(this.clouds.renderOffscreen(this.renderer,this.camera),(e=this.postProcessing)!=null&&e.isEnabled()?this.postProcessing.render():this.renderer.render(this.scene,this.camera))}getScene(){return this.scene}getCamera(){return this.camera}getRenderer(){return this.renderer}getSharedLights(){return this.sharedLights}getPBRFactory(){return this.pbrFactory}getTerrain(){return this.terrain}getClouds(){return this.clouds}getFireworks(){return this.fireworks}getFireworkShake(){return this.fireworks.getCameraShake()}getPostProcessing(){return this.postProcessing}getWindStrength(){return this.windStrength}applyQualityTier(e){var n;if(this.disposed)return;this.quality.setTier(e,!0);const t=this.quality.getSettings();(n=this.postProcessing)==null||n.setEnabled(t.enableBloom),this.applyAdaptiveDpr()}getQualityTier(){return this.quality.getTier()}getCameraBasis(){return this.camera.getWorldDirection(this.scratchForward),this.scratchUp.copy(this.camera.up).applyQuaternion(this.camera.quaternion).normalize(),{pos:{x:this.camera.position.x,y:this.camera.position.y,z:this.camera.position.z},forward:{x:this.scratchForward.x,y:this.scratchForward.y,z:this.scratchForward.z},up:{x:this.scratchUp.x,y:this.scratchUp.y,z:this.scratchUp.z}}}getDrawCallCount(){return this.renderer.info.render.calls}dispose(){var e;this.disposed||(this.disposed=!0,this.canvas.removeEventListener("webglcontextlost",this.handleContextLost,!1),(e=this.postProcessing)==null||e.dispose(),this.postProcessing=null,this.skyDome.dispose(),this.clouds.dispose(),this.avatars.dispose(),this.skyLanterns.dispose(),this.fireworks.dispose(),this.canopy.dispose(),this.terrain.dispose(),this.pbrFactory.dispose(),this.scene.traverse(t=>{if(t instanceof lt||t instanceof If||t instanceof tl){t.geometry.dispose();const n=Array.isArray(t.material)?t.material:[t.material];for(const s of n)u_(s)}}),this.scene.clear(),this.renderer.dispose())}}const sh="canopy-2027-client-id-v1";function f_(){try{const i=window.sessionStorage.getItem(sh);if(i)return i;const e=`u_${Math.random().toString(36).slice(2,10)}_${Date.now().toString(36)}`;return window.sessionStorage.setItem(sh,e),e}catch{return`u_${Math.random().toString(36).slice(2,10)}`}}class p_{constructor(e){E(this,"clientId",f_());E(this,"callbacks");E(this,"workerUrl");E(this,"currentRoom",null);E(this,"currentProfile",null);E(this,"currentPosX",.5);E(this,"ws",null);E(this,"reconnectTimer",null);E(this,"pingTimer",null);E(this,"reconnectAttempts",0);E(this,"intentionalClose",!1);E(this,"bc",null);this.callbacks=e;const t="";this.workerUrl=t.trim().replace(/\/+$/,"")}getMode(){return this.workerUrl.length>0?"cloudflare":"local-preview"}getCurrentRoom(){return this.currentRoom}connect(e,t,n){this.disconnect(),this.currentRoom=e,this.currentProfile={...t},this.currentPosX=n,this.intentionalClose=!1,this.reconnectAttempts=0,this.workerUrl.length>0?this.connectWebSocket():this.connectBroadcastChannel()}disconnect(){if(this.intentionalClose=!0,this.reconnectTimer!==null&&(window.clearTimeout(this.reconnectTimer),this.reconnectTimer=null),this.pingTimer!==null&&(window.clearInterval(this.pingTimer),this.pingTimer=null),this.ws){try{this.ws.close(1e3,"Switching room")}catch{}this.ws=null}if(this.bc){try{const e={kind:"leave",id:this.clientId};this.bc.postMessage(e),this.bc.close()}catch{}this.bc=null}}updateProfile(e){if(this.currentProfile={...e},this.ws&&this.ws.readyState===WebSocket.OPEN){const t={type:"update_profile",profile:this.currentProfile};this.ws.send(JSON.stringify(t))}else if(this.bc){const t={kind:"update_profile",id:this.clientId,profile:this.currentProfile};this.bc.postMessage(t)}}sendMove(e){if(this.currentPosX=e,this.ws&&this.ws.readyState===WebSocket.OPEN){const t={type:"move",posX:e};this.ws.send(JSON.stringify(t))}else if(this.bc){const t={kind:"move",id:this.clientId,posX:e};this.bc.postMessage(t)}}sendChat(e){const t=e.trim().slice(0,180);if(!t||!this.currentProfile)return null;if(this.ws&&this.ws.readyState===WebSocket.OPEN){const s={type:"chat",text:t};return this.ws.send(JSON.stringify(s)),null}const n={id:`m_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,senderId:this.clientId,nickname:this.currentProfile.nickname||"Kamu",text:t,timestamp:Date.now()};if(this.bc){const s={kind:"chat",message:n};this.bc.postMessage(s)}return this.callbacks.onChat(n),n}sendEmote(e){if(this.ws&&this.ws.readyState===WebSocket.OPEN){const t={type:"emote",emoji:e};this.ws.send(JSON.stringify(t))}else if(this.bc){const t={kind:"emote",id:this.clientId,emoji:e};this.bc.postMessage(t)}}sendFirework(e){if(this.ws&&this.ws.readyState===WebSocket.OPEN){const t={type:"firework",payload:e};this.ws.send(JSON.stringify(t))}else if(this.bc){const t={kind:"firework",payload:e};this.bc.postMessage(t)}}connectWebSocket(){if(!this.currentRoom||!this.currentProfile)return;const t=`${this.workerUrl.replace(/^https:\/\//i,"wss://").replace(/^http:\/\//i,"ws://")}/ws?room=${encodeURIComponent(this.currentRoom.roomId)}`;this.callbacks.onStatusChange("cloudflare","connecting");try{const n=new WebSocket(t);this.ws=n,n.addEventListener("open",()=>{if(this.reconnectAttempts=0,this.callbacks.onStatusChange("cloudflare","connected"),this.currentProfile){const s={type:"join",id:this.clientId,profile:this.currentProfile,posX:this.currentPosX};n.send(JSON.stringify(s))}this.pingTimer!==null&&window.clearInterval(this.pingTimer),this.pingTimer=window.setInterval(()=>{n.readyState===WebSocket.OPEN&&n.send(JSON.stringify({type:"ping"}))},25e3)}),n.addEventListener("message",s=>{if(typeof s.data=="string")try{const a=JSON.parse(s.data);this.handleServerMessage(a)}catch{}}),n.addEventListener("close",()=>{if(this.pingTimer!==null&&(window.clearInterval(this.pingTimer),this.pingTimer=null),this.intentionalClose)return;this.callbacks.onStatusChange("cloudflare","connecting");const s=Math.min(8e3,1e3*Math.pow(1.6,this.reconnectAttempts++));this.reconnectTimer=window.setTimeout(()=>{this.intentionalClose||this.connectWebSocket()},s)}),n.addEventListener("error",()=>{n.close()})}catch{this.connectBroadcastChannel()}}handleServerMessage(e){switch(e.type){case"welcome":this.callbacks.onWelcome(e.participants,e.history,e.roomId);break;case"participant_joined":this.callbacks.onParticipantJoined(e.participant);break;case"participant_updated":this.callbacks.onParticipantUpdated(e.id,e.profile);break;case"participant_moved":this.callbacks.onParticipantMoved(e.id,e.posX);break;case"participant_left":this.callbacks.onParticipantLeft(e.id);break;case"chat":this.callbacks.onChat(e.message);break;case"emote":this.callbacks.onEmote(e.id,e.emoji);break;case"firework":e.payload.senderId!==this.clientId&&this.callbacks.onFirework(e.payload);break}}connectBroadcastChannel(){if(!this.currentRoom||!this.currentProfile)return;this.callbacks.onStatusChange("local-preview","local");const e={id:this.clientId,profile:{...this.currentProfile},posX:this.currentPosX,joinedAt:Date.now()};if(this.callbacks.onWelcome([e],[],this.currentRoom.roomId),typeof BroadcastChannel>"u")return;const t=new BroadcastChannel(`canopy-2027-room:${this.currentRoom.roomId}`);this.bc=t,t.addEventListener("message",s=>{const a=s.data;if(!(!a||typeof a!="object"))switch(a.kind){case"hello":if(a.participant.id===this.clientId)return;if(this.callbacks.onParticipantJoined(a.participant),this.currentProfile){const r={kind:"hello_ack",to:a.participant.id,participant:{id:this.clientId,profile:{...this.currentProfile},posX:this.currentPosX,joinedAt:e.joinedAt}};t.postMessage(r)}break;case"hello_ack":a.to===this.clientId&&a.participant.id!==this.clientId&&this.callbacks.onParticipantJoined(a.participant);break;case"update_profile":a.id!==this.clientId&&this.callbacks.onParticipantUpdated(a.id,a.profile);break;case"move":a.id!==this.clientId&&this.callbacks.onParticipantMoved(a.id,a.posX);break;case"leave":a.id!==this.clientId&&this.callbacks.onParticipantLeft(a.id);break;case"chat":a.message.senderId!==this.clientId&&this.callbacks.onChat(a.message);break;case"emote":a.id!==this.clientId&&this.callbacks.onEmote(a.id,a.emoji);break;case"firework":a.payload.senderId!==this.clientId&&this.callbacks.onFirework(a.payload);break}});const n={kind:"hello",participant:e};t.postMessage(n),window.addEventListener("beforeunload",()=>{try{t.postMessage({kind:"leave",id:this.clientId})}catch{}},{once:!0})}}class m_{constructor(e,t){E(this,"callbacks");E(this,"modal");E(this,"modalTitle");E(this,"btnModalClose");E(this,"previewCanvas");E(this,"previewCtx");E(this,"nicknameInput");E(this,"btnMale");E(this,"btnFemale");E(this,"skinSwatches");E(this,"eyeSwatches");E(this,"hairStyles");E(this,"hairSwatches");E(this,"outfitList");E(this,"accessoryList");E(this,"roomSection");E(this,"saveAvatarSection");E(this,"btnJoinPublic");E(this,"btnCreatePrivate");E(this,"roomCodeInput");E(this,"btnJoinPrivate");E(this,"btnSaveAvatar");E(this,"roomHud");E(this,"connDot");E(this,"roomLabel");E(this,"onlineCount");E(this,"btnCopyInvite");E(this,"btnEditAvatar");E(this,"btnSwitchRoom");E(this,"chatPanel");E(this,"btnChatToggle");E(this,"btnChatClose");E(this,"chatUnread");E(this,"chatRoomTitle");E(this,"chatMessages");E(this,"emoteBar");E(this,"chatForm");E(this,"chatInput");E(this,"toolbar");E(this,"launchHint");E(this,"toast");E(this,"draftProfile");E(this,"modalMode","lobby");E(this,"activeRoom",null);E(this,"unreadCount",0);E(this,"toastTimer",null);E(this,"previewAnimActive",!0);this.callbacks=e,this.modal=this.el("nobar-modal"),this.modalTitle=this.el("modal-title"),this.btnModalClose=this.el("btn-modal-close"),this.previewCanvas=this.el("avatar-preview-canvas");const n=this.previewCanvas.getContext("2d");if(!n)throw new Error("Could not initialize avatar preview canvas context.");this.previewCtx=n,this.nicknameInput=this.el("nickname-input"),this.btnMale=this.el("btn-gender-male"),this.btnFemale=this.el("btn-gender-female"),this.skinSwatches=this.el("skin-swatches"),this.eyeSwatches=this.el("eye-swatches"),this.hairStyles=this.el("hair-styles"),this.hairSwatches=this.el("hair-swatches"),this.outfitList=this.el("outfit-list"),this.accessoryList=this.el("accessory-list"),this.roomSection=this.el("room-section"),this.saveAvatarSection=this.el("save-avatar-section"),this.btnJoinPublic=this.el("btn-join-public"),this.btnCreatePrivate=this.el("btn-create-private"),this.roomCodeInput=this.el("room-code-input"),this.btnJoinPrivate=this.el("btn-join-private"),this.btnSaveAvatar=this.el("btn-save-avatar"),this.roomHud=this.el("room-hud"),this.connDot=this.el("conn-dot"),this.roomLabel=this.el("room-label"),this.onlineCount=this.el("online-count"),this.btnCopyInvite=this.el("btn-copy-invite"),this.btnEditAvatar=this.el("btn-edit-avatar"),this.btnSwitchRoom=this.el("btn-switch-room"),this.chatPanel=this.el("chat-panel"),this.btnChatToggle=this.el("btn-chat-toggle"),this.btnChatClose=this.el("btn-chat-close"),this.chatUnread=this.el("chat-unread"),this.chatRoomTitle=this.el("chat-room-title"),this.chatMessages=this.el("chat-messages"),this.emoteBar=this.el("emote-bar"),this.chatForm=this.el("chat-form"),this.chatInput=this.el("chat-input"),this.toolbar=this.el("toolbar"),this.launchHint=this.el("launch-hint"),this.toast=this.el("toast"),this.draftProfile=fu()??ch("male",""),this.nicknameInput.value=this.draftProfile.nickname,t&&(this.roomCodeInput.value=Ur(t)),this.renderEmoteButtons(),this.renderCreatorOptions(),this.bindEvents(),this.startPreviewLoop()}el(e){const t=document.getElementById(e);if(!t)throw new Error(`Missing required element #${e}`);return t}isModalOpen(){return!this.modal.classList.contains("is-hidden")}bindEvents(){this.nicknameInput.addEventListener("input",()=>{this.draftProfile.nickname=this.nicknameInput.value.slice(0,16)}),this.btnMale.addEventListener("click",()=>this.switchGender("male")),this.btnFemale.addEventListener("click",()=>this.switchGender("female")),this.btnJoinPublic.addEventListener("click",()=>this.enterRoom(pu())),this.btnCreatePrivate.addEventListener("click",()=>{const e=hh();this.roomCodeInput.value=e,this.enterRoom(Pl(e))}),this.btnJoinPrivate.addEventListener("click",()=>{const e=Ur(this.roomCodeInput.value);if(e.length<2){this.showToast("Masukkan ID Room terlebih dulu"),this.roomCodeInput.focus();return}this.enterRoom(Pl(e))}),this.roomCodeInput.addEventListener("keydown",e=>{e.key==="Enter"&&(e.preventDefault(),this.btnJoinPrivate.click())}),this.btnSaveAvatar.addEventListener("click",()=>{const e=this.ensureNickname();Al(e),this.callbacks.onUpdateProfile(e),this.closeModal(),this.showToast("Karakter chibi diperbarui!")}),this.btnModalClose.addEventListener("click",()=>this.closeModal()),this.btnCopyInvite.addEventListener("pointerdown",e=>e.stopPropagation()),this.btnCopyInvite.addEventListener("click",e=>{e.stopPropagation(),this.copyInviteLink()}),this.btnEditAvatar.addEventListener("pointerdown",e=>e.stopPropagation()),this.btnEditAvatar.addEventListener("click",e=>{e.stopPropagation(),this.openModal("edit-avatar")}),this.btnSwitchRoom.addEventListener("pointerdown",e=>e.stopPropagation()),this.btnSwitchRoom.addEventListener("click",e=>{e.stopPropagation(),this.openModal("lobby")}),this.chatPanel.addEventListener("pointerdown",e=>e.stopPropagation()),this.btnChatToggle.addEventListener("click",()=>{this.chatPanel.classList.add("is-open"),this.btnChatToggle.setAttribute("aria-expanded","true"),this.unreadCount=0,this.updateUnreadBadge(),this.scrollChatBottom()}),this.btnChatClose.addEventListener("click",()=>{this.chatPanel.classList.remove("is-open"),this.btnChatToggle.setAttribute("aria-expanded","false")}),this.chatForm.addEventListener("submit",e=>{e.preventDefault();const t=this.chatInput.value.trim();t&&(this.callbacks.onSendChat(t),this.chatInput.value="")})}ensureNickname(){let e=this.nicknameInput.value.trim().slice(0,16);return e||(e=`Tamu${Math.floor(10+Math.random()*89)}`,this.nicknameInput.value=e),this.draftProfile.nickname=e,{...this.draftProfile}}switchGender(e){this.draftProfile.gender!==e&&(this.draftProfile.gender=e,this.draftProfile.hairStyle=Cl(e)[0].id,this.draftProfile.outfitId=Fr(e)[0].id,this.renderCreatorOptions())}enterRoom(e){const t=this.ensureNickname();Al(t),this.activeRoom=e;const n=new URL(window.location.href);e.type==="private"?n.searchParams.set("room",e.code):n.searchParams.delete("room"),window.history.replaceState({},"",n.toString()),this.roomLabel.textContent=e.type==="private"?`Privat: ${e.code}`:"Publik",this.chatRoomTitle.textContent=e.type==="private"?`Chat All · ${e.code}`:"Chat All · Publik",this.clearChatMessages(),this.addSystemMessage(e.type==="private"?`Masuk room privat ${e.code}. Chat terpisah dari room lain.`:"Masuk room publik. Semua orang di room ini bisa melihat chat ini."),this.closeModal(),this.roomHud.classList.remove("is-hidden"),this.chatPanel.classList.remove("is-hidden"),this.toolbar.classList.remove("is-hidden"),this.launchHint.classList.remove("is-faded"),window.setTimeout(()=>this.launchHint.classList.add("is-faded"),6500),this.callbacks.onEnterRoom(e,t)}openModal(e){this.modalMode=e,this.modal.classList.remove("is-hidden"),this.previewAnimActive=!0;const t=e==="edit-avatar";this.modalTitle.textContent=t?"Edit Karakter Chibi":"Buat Karakter Chibi",this.roomSection.classList.toggle("is-hidden",t),this.saveAvatarSection.classList.toggle("is-hidden",!t),this.btnModalClose.classList.toggle("is-hidden",!this.activeRoom),this.renderCreatorOptions()}closeModal(){this.modal.classList.add("is-hidden"),this.previewAnimActive=!1}setConnectionStatus(e,t){this.connDot.classList.remove("is-connecting","is-local"),t==="connecting"?this.connDot.classList.add("is-connecting"):t==="local"&&this.connDot.classList.add("is-local")}setOnlineCount(e){this.onlineCount.textContent=`${e} online`}clearChatMessages(){this.chatMessages.innerHTML="",this.unreadCount=0,this.updateUnreadBadge()}addSystemMessage(e){const t=document.createElement("div");t.className="chat-msg is-system",t.textContent=e,this.chatMessages.appendChild(t),this.scrollChatBottom()}appendChatMessage(e){const t=document.createElement("div");if(e.isSystem)t.className="chat-msg is-system",t.textContent=e.text;else{const s=e.senderId===this.callbacks.getLocalClientId();t.className=s?"chat-msg":"chat-msg is-remote";const a=document.createElement("span");a.className="chat-nick",a.textContent=`${e.nickname}:`;const r=document.createElement("span");r.textContent=e.text,t.appendChild(a),t.appendChild(r)}for(this.chatMessages.appendChild(t);this.chatMessages.children.length>50;)this.chatMessages.removeChild(this.chatMessages.firstChild);this.scrollChatBottom(),window.innerWidth<=768&&!this.chatPanel.classList.contains("is-open")&&(this.unreadCount++,this.updateUnreadBadge())}showToast(e){this.toast.textContent=e,this.toast.classList.remove("is-hidden"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toast.classList.add("is-hidden")},2400)}copyInviteLink(){if(!this.activeRoom)return;const e=new URL(window.location.href);this.activeRoom.type==="private"?e.searchParams.set("room",this.activeRoom.code):e.searchParams.delete("room");const t=e.toString();navigator.clipboard&&typeof navigator.clipboard.writeText=="function"?navigator.clipboard.writeText(t).then(()=>{var n;this.showToast(((n=this.activeRoom)==null?void 0:n.type)==="private"?`Link room ${this.activeRoom.code} disalin!`:"Link room publik disalin!")}).catch(()=>this.showToast(t)):this.showToast(t)}scrollChatBottom(){this.chatMessages.scrollTop=this.chatMessages.scrollHeight}updateUnreadBadge(){this.chatUnread.textContent=String(this.unreadCount),this.chatUnread.classList.toggle("is-hidden",this.unreadCount===0)}renderEmoteButtons(){this.emoteBar.innerHTML="";for(const e of uu){const t=document.createElement("button");t.type="button",t.className="emote-btn",t.textContent=e,t.title=`Kirim emote ${e}`,t.addEventListener("click",()=>{this.callbacks.onSendEmote(e)}),this.emoteBar.appendChild(t)}}renderCreatorOptions(){const e=this.draftProfile.gender==="male";this.btnMale.classList.toggle("is-active",e),this.btnFemale.classList.toggle("is-active",!e),this.skinSwatches.innerHTML="";for(const n of Po){const s=document.createElement("button");s.type="button",s.className=`swatch-btn${this.draftProfile.skinTone===n.hex?" is-active":""}`,s.style.backgroundColor=n.hex,s.title=n.label,s.addEventListener("click",()=>{this.draftProfile.skinTone=n.hex,this.renderCreatorOptions()}),this.skinSwatches.appendChild(s)}this.eyeSwatches.innerHTML="";const t=this.draftProfile.eyeColor??qn[0].hex;for(const n of qn){const s=document.createElement("button");s.type="button",s.className=`swatch-btn${t===n.hex?" is-active":""}`,s.style.backgroundColor=n.hex,s.title=n.label,s.addEventListener("click",()=>{this.draftProfile.eyeColor=n.hex,this.renderCreatorOptions()}),this.eyeSwatches.appendChild(s)}this.hairStyles.innerHTML="";for(const n of Cl(this.draftProfile.gender)){const s=document.createElement("button");s.type="button",s.className=`pill-btn${this.draftProfile.hairStyle===n.id?" is-active":""}`,s.textContent=n.label,s.addEventListener("click",()=>{this.draftProfile.hairStyle=n.id,this.renderCreatorOptions()}),this.hairStyles.appendChild(s)}this.hairSwatches.innerHTML="";for(const n of Ro){const s=document.createElement("button");s.type="button",s.className=`swatch-btn${this.draftProfile.hairColor===n.hex?" is-active":""}`,s.style.backgroundColor=n.hex,s.title=n.label,s.addEventListener("click",()=>{this.draftProfile.hairColor=n.hex,this.renderCreatorOptions()}),this.hairSwatches.appendChild(s)}this.outfitList.innerHTML="";for(const n of Fr(this.draftProfile.gender)){const s=document.createElement("button");s.type="button",s.className=`pill-btn${this.draftProfile.outfitId===n.id?" is-active":""}`,s.textContent=n.name,s.addEventListener("click",()=>{this.draftProfile.outfitId=n.id,this.renderCreatorOptions()}),this.outfitList.appendChild(s)}this.accessoryList.innerHTML="";for(const n of oh){const s=document.createElement("button");s.type="button",s.className=`pill-btn${this.draftProfile.accessoryId===n.id?" is-active":""}`,s.textContent=`${n.emoji} ${n.label}`,s.addEventListener("click",()=>{this.draftProfile.accessoryId=n.id,this.renderCreatorOptions()}),this.accessoryList.appendChild(s)}this.modalMode}startPreviewLoop(){const t=Math.min(window.devicePixelRatio||1,2);this.previewCanvas.width=Math.round(210*t),this.previewCanvas.height=Math.round(210*t),this.previewCtx.setTransform(t,0,0,t,0,0);const n=s=>{if(this.previewAnimActive&&this.isModalOpen()){const a=this.previewCtx;a.clearRect(0,0,210,210),Io(a,210*.5,210*.9,1.24,this.draftProfile,{isMoving:!1,facing:1,cheering:!1,waving:!0,lookUpAmount:.12},s/1e3,{r:255,g:222,b:148},.35)}window.requestAnimationFrame(n)};window.requestAnimationFrame(n)}}const g_=["peony","chrysanthemum","willow","ring","crossette","palm","heart","star","flower","waterfall"],v_=["chrysanthemum","willow","palm","ring","crossette","heart","star","flower","waterfall"],ah=300,__=3500,M_=95,y_=550;class S_{constructor(e,t,n,s,a){E(this,"engine");E(this,"sequencer");E(this,"audio");E(this,"sky");E(this,"hooks");E(this,"stage");E(this,"toolbar");E(this,"chargeRing");E(this,"launchHint");E(this,"btnSound");E(this,"soundLabel");E(this,"iconSoundOff");E(this,"iconSoundOn");E(this,"btnFinale");E(this,"btnPace");E(this,"paceLabel");E(this,"btnText");E(this,"textPopover");E(this,"customTextInput");E(this,"btnLaunchText");E(this,"btnQuality");E(this,"qualityLabel");E(this,"qualityPopover");E(this,"btnHideUi");E(this,"btnRestoreUi");E(this,"activePointerId",null);E(this,"pointerDownTime",0);E(this,"pointerDownX",0);E(this,"pointerDownY",0);E(this,"pointerX",0);E(this,"pointerY",0);E(this,"swipePoints",[]);E(this,"chargeTimer",null);E(this,"isChargingHero",!1);E(this,"startedOnMeadow",!1);E(this,"idleTimer",null);E(this,"hintTimer",null);E(this,"finaleFlashTimer",null);E(this,"lastSparkleMs",0);E(this,"lastMoveX",0);E(this,"lastMoveY",0);E(this,"hasMoveSample",!1);E(this,"handleStagePointerDown",e=>{if(this.hooks.isModalOpen()||e.button!==0&&e.pointerType==="mouse")return;this.textPopover.classList.contains("is-hidden")||this.setTextPopoverOpen(!1),this.qualityPopover.classList.contains("is-hidden")||this.setQualityPopoverOpen(!1),this.wakeToolbar(),this.fadeHint();const t=this.audio.unlockFromGesture();this.updateSoundUI(t),this.activePointerId===null&&(this.activePointerId=e.pointerId,this.pointerDownTime=performance.now(),this.pointerDownX=e.clientX,this.pointerDownY=e.clientY,this.pointerX=e.clientX,this.pointerY=e.clientY,this.swipePoints=[{x:e.clientX,y:e.clientY}],this.isChargingHero=!1,this.startedOnMeadow=this.hooks.isMeadowHit?this.hooks.isMeadowHit(e.clientX,e.clientY):e.clientY>=this.hooks.getGroundThresholdY(),!this.startedOnMeadow&&(this.clearChargeTimer(),this.chargeTimer=window.setTimeout(()=>{Math.hypot(this.pointerX-this.pointerDownX,this.pointerY-this.pointerDownY)>32||(this.isChargingHero=!0,this.positionChargeRing(this.pointerX,this.pointerY),this.chargeRing.classList.remove("is-charging"),this.chargeRing.offsetWidth,this.chargeRing.classList.add("is-charging"))},ah)))});E(this,"handlePointerMove",e=>{if(this.hooks.isModalOpen())return;if(this.wakeToolbar(),this.activePointerId===e.pointerId){this.pointerX=e.clientX,this.pointerY=e.clientY;const a=this.swipePoints[this.swipePoints.length-1];(!a||Math.hypot(e.clientX-a.x,e.clientY-a.y)>=24)&&(this.swipePoints.push({x:e.clientX,y:e.clientY}),this.swipePoints.length>14&&this.swipePoints.shift()),this.isChargingHero&&this.positionChargeRing(this.pointerX,this.pointerY)}const t=e.target;if(t&&(this.toolbar.contains(t)||this.textPopover.contains(t)||this.qualityPopover.contains(t))){this.hasMoveSample=!1;return}const n=performance.now(),s=this.hooks.isMeadowHit?this.hooks.isMeadowHit(e.clientX,e.clientY):e.clientY>=this.hooks.getGroundThresholdY();if(n-this.lastSparkleMs>=28&&!s){const a=this.hasMoveSample?(e.clientX-this.lastMoveX)*14:0,r=this.hasMoveSample?(e.clientY-this.lastMoveY)*14:0;this.engine.spawnCursorSparkle(e.clientX,e.clientY,a,r),this.lastSparkleMs=n,this.lastMoveX=e.clientX,this.lastMoveY=e.clientY,this.hasMoveSample=!0}});E(this,"handlePointerUp",e=>{var f,p;if(this.activePointerId!==e.pointerId)return;const t=performance.now()-this.pointerDownTime,n=Math.hypot(e.clientX-this.pointerDownX,e.clientY-this.pointerDownY),s=!this.isChargingHero&&n>=M_&&t<y_,a=this.isChargingHero||!s&&t>=ah,r=this.swipePoints.slice(),l=e.clientX,o=e.clientY,h=this.startedOnMeadow,{width:c,height:u}=this.engine.getViewportSize();if(this.resetPointerState(),h&&!s){const M=((p=(f=this.hooks).resolveMeadowWalkX)==null?void 0:p.call(f,l,o))??Math.max(.06,Math.min(.94,l/Math.max(1,c)));this.hooks.onMeadowWalk(M),Math.random()<.4&&this.sky.releaseLantern(l);return}if(s){this.engine.launchSwipeBarrage(r),this.hooks.onLocalFirework({kind:"swipe",points:r.map(M=>({xNorm:M.x/Math.max(1,c),yNorm:M.y/Math.max(1,u)}))}),this.audio.playShimmerChime(),this.engine.spawnTapRipple(l,o);return}this.engine.spawnTapRipple(l,o),this.sky.pulseNearbyLanterns(l,o);const d=wt();if(a){const M=zt(v_),_=Math.random()<.7;this.engine.launch({targetX:l,targetY:o,tier:"mega",shape:M,palette:d,multiColor:_}),this.hooks.onLocalFirework({kind:"mega",xNorm:l/Math.max(1,c),yNorm:o/Math.max(1,u),tier:"mega",shape:M,paletteId:d.id,multiColor:_})}else{const M=zt(g_),_=Math.random(),v=_<.3?"small":_<.75?"medium":"large",m=Math.random()<.45;this.engine.launch({targetX:l,targetY:o,tier:v,shape:M,palette:d,multiColor:m}),this.hooks.onLocalFirework({kind:"single",xNorm:l/Math.max(1,c),yNorm:o/Math.max(1,u),tier:v,shape:M,paletteId:d.id,multiColor:m})}});E(this,"handlePointerCancel",e=>{this.activePointerId===e.pointerId&&this.resetPointerState()});E(this,"handleKeyDown",e=>{e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement||this.hooks.isModalOpen()||(e.key==="h"||e.key==="H"?(this.setTextPopoverOpen(!1),this.setQualityPopoverOpen(!1),this.setUiHidden(!document.body.classList.contains("ui-hidden"))):e.key==="Escape"&&(this.qualityPopover.classList.contains("is-hidden")?document.body.classList.contains("ui-hidden")&&this.setUiHidden(!1):this.setQualityPopoverOpen(!1)))});var r,l;this.engine=e,this.sequencer=t,this.audio=n,this.sky=s,this.hooks=a,this.stage=this.requireElement("stage"),this.toolbar=this.requireElement("toolbar"),this.chargeRing=this.requireElement("charge-ring"),this.launchHint=this.requireElement("launch-hint"),this.btnSound=this.requireElement("btn-sound"),this.soundLabel=this.requireElement("sound-label"),this.iconSoundOff=this.requireElement("icon-sound-off"),this.iconSoundOn=this.requireElement("icon-sound-on"),this.btnFinale=this.requireElement("btn-finale"),this.btnPace=this.requireElement("btn-pace"),this.paceLabel=this.requireElement("pace-label"),this.btnText=this.requireElement("btn-text"),this.textPopover=this.requireElement("text-popover"),this.customTextInput=this.requireElement("custom-text-input"),this.btnLaunchText=this.requireElement("btn-launch-text"),this.btnQuality=this.requireElement("btn-quality"),this.qualityLabel=this.requireElement("quality-label"),this.qualityPopover=this.requireElement("quality-popover"),this.btnHideUi=this.requireElement("btn-hide-ui"),this.btnRestoreUi=this.requireElement("restore-ui-btn"),this.audio.setOnStateChange(o=>this.updateSoundUI(o)),this.updateSoundUI(this.audio.isActive()),this.syncQualityUI(((l=(r=this.hooks).getQualityMode)==null?void 0:l.call(r))??"ultra"),this.bindEvents(),this.resetIdleTimer()}requireElement(e){const t=document.getElementById(e);if(!t)throw new Error(`Missing required UI element #${e}`);return t}bindEvents(){this.stage.addEventListener("pointerdown",this.handleStagePointerDown),window.addEventListener("pointermove",this.handlePointerMove),window.addEventListener("pointerup",this.handlePointerUp),window.addEventListener("pointercancel",this.handlePointerCancel),this.toolbar.addEventListener("pointerdown",e=>{e.stopPropagation(),this.wakeToolbar()}),this.toolbar.addEventListener("pointerenter",()=>this.wakeToolbar()),this.textPopover.addEventListener("pointerdown",e=>e.stopPropagation()),this.qualityPopover.addEventListener("pointerdown",e=>e.stopPropagation()),this.btnSound.addEventListener("click",e=>{e.stopPropagation();const t=this.audio.toggleMute();this.updateSoundUI(t),this.fadeHint(),this.resetIdleTimer()}),this.btnFinale.addEventListener("click",e=>{e.stopPropagation();const t=this.audio.unlockFromGesture();this.updateSoundUI(t),this.sequencer.triggerGrandFinale(),this.hooks.onLocalFirework({kind:"finale"}),this.fadeHint(),this.btnFinale.classList.add("is-bursting"),this.finaleFlashTimer!==null&&window.clearTimeout(this.finaleFlashTimer),this.finaleFlashTimer=window.setTimeout(()=>{this.btnFinale.classList.remove("is-bursting")},1200),this.resetIdleTimer()}),this.btnPace.addEventListener("click",e=>{e.stopPropagation();const t=this.sequencer.getPace()==="normal"?"calm":"normal";this.sequencer.setPace(t);const n=t==="calm";this.paceLabel.textContent=n?"Calm":"Normal",this.btnPace.setAttribute("aria-pressed",String(n)),this.btnPace.classList.toggle("is-active",n),this.resetIdleTimer()}),this.btnText.addEventListener("click",e=>{e.stopPropagation(),this.setQualityPopoverOpen(!1);const t=this.textPopover.classList.contains("is-hidden");this.setTextPopoverOpen(t),this.fadeHint(),this.resetIdleTimer()}),this.btnQuality.addEventListener("click",e=>{e.stopPropagation(),this.setTextPopoverOpen(!1);const t=this.qualityPopover.classList.contains("is-hidden");this.setQualityPopoverOpen(t),this.fadeHint(),this.resetIdleTimer()}),this.qualityPopover.addEventListener("click",e=>{var s,a,r;e.stopPropagation();const t=(s=e.target)==null?void 0:s.closest("[data-quality-mode]");if(!(t instanceof HTMLElement))return;const n=t.dataset.qualityMode;n&&(this.syncQualityUI(n),this.setQualityPopoverOpen(!1),(r=(a=this.hooks).onSelectQualityMode)==null||r.call(a,n),this.resetIdleTimer())}),this.btnLaunchText.addEventListener("click",e=>{e.stopPropagation(),this.submitCustomText()}),this.customTextInput.addEventListener("keydown",e=>{e.key==="Enter"?(e.preventDefault(),this.submitCustomText()):e.key==="Escape"&&this.setTextPopoverOpen(!1)}),this.btnHideUi.addEventListener("click",e=>{e.stopPropagation(),this.setTextPopoverOpen(!1),this.setQualityPopoverOpen(!1),this.setUiHidden(!0)}),this.btnRestoreUi.addEventListener("pointerdown",e=>e.stopPropagation()),this.btnRestoreUi.addEventListener("click",e=>{e.stopPropagation(),this.setUiHidden(!1)}),window.addEventListener("keydown",this.handleKeyDown)}setTextPopoverOpen(e){this.textPopover.classList.toggle("is-hidden",!e),this.btnText.setAttribute("aria-expanded",String(e)),this.btnText.classList.toggle("is-active",e),e?window.setTimeout(()=>this.customTextInput.focus(),40):this.customTextInput.blur()}setQualityPopoverOpen(e){this.qualityPopover.classList.toggle("is-hidden",!e),this.btnQuality.setAttribute("aria-expanded",String(e)),this.btnQuality.classList.toggle("is-active",e),e&&this.hooks.getQualityMode&&this.syncQualityUI(this.hooks.getQualityMode())}syncQualityUI(e){const t={ultra:"3D Ultra",balanced:"3D Bal",mobile:"3D Mob","2d":"2D"};this.qualityLabel.textContent=t[e];const n=this.qualityPopover.querySelectorAll("[data-quality-mode]");for(const s of n)s.classList.toggle("is-active",s.dataset.qualityMode===e)}submitCustomText(){const e=this.customTextInput.value.trim();if(!e){this.customTextInput.focus();return}const t=this.audio.unlockFromGesture();this.updateSoundUI(t);const{width:n,height:s}=this.engine.getViewportSize(),a=wt(),r=Math.random()<.4;this.engine.launch({targetX:n*.5,targetY:s*.25,startX:n*.5,tier:"large",shape:"customText",palette:a,multiColor:r,customText:e}),this.hooks.onLocalFirework({kind:"customText",paletteId:a.id,multiColor:r,customText:e}),this.audio.playShimmerChime(),this.customTextInput.value="",this.setTextPopoverOpen(!1),this.resetIdleTimer()}positionChargeRing(e,t){this.chargeRing.style.left=`${e}px`,this.chargeRing.style.top=`${t}px`}clearChargeTimer(){this.chargeTimer!==null&&(window.clearTimeout(this.chargeTimer),this.chargeTimer=null)}resetPointerState(){this.activePointerId=null,this.isChargingHero=!1,this.startedOnMeadow=!1,this.swipePoints=[],this.clearChargeTimer(),this.chargeRing.classList.remove("is-charging")}updateSoundUI(e){this.btnSound.setAttribute("aria-pressed",String(e)),this.btnSound.classList.toggle("is-active",e),this.soundLabel.textContent=e?"Sound":"Muted",this.iconSoundOn.classList.toggle("is-hidden",!e),this.iconSoundOff.classList.toggle("is-hidden",e)}setUiHidden(e){document.body.classList.toggle("ui-hidden",e),e||this.wakeToolbar()}wakeToolbar(){this.toolbar.classList.remove("is-idle"),this.resetIdleTimer()}resetIdleTimer(){this.idleTimer!==null&&window.clearTimeout(this.idleTimer),this.idleTimer=window.setTimeout(()=>{this.textPopover.classList.contains("is-hidden")&&this.toolbar.classList.add("is-idle")},__)}fadeHint(){this.launchHint.classList.add("is-faded"),this.hintTimer!==null&&(window.clearTimeout(this.hintTimer),this.hintTimer=null)}}const Ao="canopy2027_renderer",b_="canopy2027_quality";function x_(i){var t;const e=(t=i.get("renderer"))==null?void 0:t.toLowerCase();if(e==="2d"||e==="3d")return e;try{const n=window.localStorage.getItem(Ao);if(n==="2d"||n==="3d")return n}catch{}return"3d"}function ps(i){const e=document.getElementById(i);if(!(e instanceof HTMLCanvasElement))throw new Error(`Missing required canvas #${i}`);return e}function T_(){const i=document.getElementById("stage"),e=document.getElementById("avatar-3d-overlay"),t=ps("webgl-canvas"),n=ps("sky-canvas"),s=ps("fireworks-canvas"),a=ps("canopy-canvas"),r=ps("avatar-canvas"),l=new URLSearchParams(window.location.search),h=x_(l)==="3d";let c=null,u=null;const d=z=>{i==null||i.classList.remove("is-3d"),t.classList.add("is-hidden"),e==null||e.classList.add("is-hidden"),c&&(c.dispose(),c=null),z&&(u==null||u.showToast("WebGL tidak tersedia — beralih ke mode 2D."))},f={onLaunch:(z,ee,Te)=>p.playLaunch(z,ee,Te),onBurst:(z,ee,Te)=>{p.playBurst(z.tier,z.shape,ee,Te),(z.tier==="mega"||z.shape==="text2027"||z.shape==="customText")&&x(2200)},onCrackle:(z,ee,Te)=>p.playCrackle(z,ee,Te)};if(h&&h_())try{const z=new rd;c=new d_(t,z,{onContextLost:()=>d(!0),fireworkCallbacks:f,avatarOverlayEl:e}),i==null||i.classList.add("is-3d"),t.classList.remove("is-hidden"),e==null||e.classList.remove("is-hidden")}catch{d(!1)}const p=new Hu,M=new id(n),_=new td(a),v=new Gu(r),m=new Map,y=[];let S=!1,T=w(.32,.68),b=null;const g=(z,ee,Te)=>{const we=m.get(z);we&&(we.reactionType=ee,we.reactionUntil=Math.max(we.reactionUntil,Date.now()+Te))},x=z=>{const ee=Date.now()+z;for(const Te of m.values())Te.reactionType="cheer",Te.reactionUntil=Math.max(Te.reactionUntil,ee)},L=(z,ee)=>{y.push({id:`e_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`,participantId:z,emoji:ee,xOffset:w(-18,18),age:0,life:1.9}),y.length>36&&y.shift()},C=z=>{const ee=m.get(z.id);if(ee){ee.profile={...z.profile},ee.targetPosX=J(z.posX,.06,.94);return}m.set(z.id,{id:z.id,profile:{...z.profile},posX:J(z.posX,.06,.94),targetPosX:J(z.posX,.06,.94),facing:1,joinedAt:z.joinedAt||Date.now(),reactionUntil:Date.now()+1800,reactionType:"wave",speechText:"",speechUntil:0})},D=new Ju(s,f),I={launch:z=>{c?c.getFireworks().launch(z):D.launch(z)},launchFanSalvo:(z,ee)=>{c?c.getFireworks().launchFanSalvo(z,ee):D.launchFanSalvo(z,ee)},launchSwipeBarrage:z=>{c?c.getFireworks().launchSwipeBarrage(z):D.launchSwipeBarrage(z)},spawnCursorSparkle:(z,ee,Te,we)=>{c?c.getFireworks().spawnCursorSparkle(z,ee,Te,we):D.spawnCursorSparkle(z,ee,Te,we)},spawnTapRipple:(z,ee)=>{c?c.getFireworks().spawnTapRipple(z,ee):D.spawnTapRipple(z,ee)},getViewportSize:()=>c?c.getFireworks().getViewportSize():D.getViewportSize()},R=new ed(I),U=new p_({onStatusChange:(z,ee)=>{u==null||u.setConnectionStatus(z,ee)},onWelcome:(z,ee)=>{m.clear();for(const Te of z)C(Te);b&&!m.has(U.clientId)&&C({id:U.clientId,profile:b,posX:T,joinedAt:Date.now()}),u==null||u.setOnlineCount(m.size);for(const Te of ee)u==null||u.appendChatMessage(Te)},onParticipantJoined:z=>{const ee=m.has(z.id);C(z),u==null||u.setOnlineCount(m.size),!ee&&z.id!==U.clientId&&(u==null||u.addSystemMessage(`${z.profile.nickname} bergabung ke room.`))},onParticipantUpdated:(z,ee)=>{const Te=m.get(z);Te&&(Te.profile={...ee})},onParticipantMoved:(z,ee)=>{const Te=m.get(z);if(Te){const we=J(ee,.06,.94);Te.facing=we>=Te.posX?1:-1,Te.targetPosX=we}},onParticipantLeft:z=>{const ee=m.get(z);ee&&(m.delete(z),u==null||u.setOnlineCount(m.size),u==null||u.addSystemMessage(`${ee.profile.nickname} meninggalkan room.`))},onChat:z=>{u==null||u.appendChatMessage(z);const ee=m.get(z.senderId);ee&&(ee.speechText=z.text,ee.speechUntil=Date.now()+4600)},onEmote:(z,ee)=>{L(z,ee),g(z,"cheer",1400)},onFirework:z=>{const{width:ee,height:Te}=I.getViewportSize();if(g(z.senderId,"cheer",1300),z.kind==="finale"){R.triggerGrandFinale(),u==null||u.showToast(`${z.nickname} menyalakan Grand Finale!`);return}if(z.kind==="swipe"&&z.points&&z.points.length>0){I.launchSwipeBarrage(z.points.map(we=>({x:we.xNorm*ee,y:we.yNorm*Te})));return}if(z.kind==="customText"&&z.customText){I.launch({targetX:ee*.5,targetY:Te*.25,startX:ee*.5,tier:"large",shape:"customText",palette:Dl(z.paletteId)??wt(),multiColor:z.multiColor,customText:z.customText}),u==null||u.showToast(`${z.nickname}: "${z.customText}"`);return}I.launch({targetX:z.xNorm!==void 0?z.xNorm*ee:void 0,targetY:z.yNorm!==void 0?z.yNorm*Te:void 0,tier:z.tier??(z.kind==="mega"?"mega":"medium"),shape:z.shape,palette:Dl(z.paletteId)??wt(),multiColor:z.multiColor})}}),N=l.get("room");u=new m_({onEnterRoom:(z,ee)=>{b={...ee},p.unlockFromGesture(),U.connect(z,ee,T),S||(S=!0,R.startOpeningShow())},onUpdateProfile:z=>{b={...z};const ee=m.get(U.clientId);ee&&(ee.profile={...z}),U.updateProfile(z)},onSendChat:z=>{U.sendChat(z)},onSendEmote:z=>{L(U.clientId,z),g(U.clientId,"cheer",1400),U.sendEmote(z)},getLocalClientId:()=>U.clientId},N);const H={releaseLantern:z=>{c?c.releaseLanternAtScreen(z):M.releaseLantern(z)},pulseNearbyLanterns:(z,ee)=>{c?c.pulseLanternsAtScreen(z,ee):M.pulseNearbyLanterns(z,ee)}};new S_(I,R,p,H,{isModalOpen:()=>(u==null?void 0:u.isModalOpen())??!1,getGroundThresholdY:()=>v.getGroundThresholdY(),isMeadowHit:(z,ee)=>c?c.isMeadowHit(z,ee):ee>=v.getGroundThresholdY(),resolveMeadowWalkX:(z,ee)=>c?c.resolveMeadowWalkXNorm(z,ee):null,getQualityMode:()=>c?c.getQualityTier():"2d",onSelectQualityMode:z=>{if(z==="2d"){try{window.localStorage.setItem(Ao,"2d")}catch{}const ee=new URL(window.location.href);ee.searchParams.delete("renderer"),ee.searchParams.set("renderer","2d"),window.location.href=ee.toString();return}if(c){c.applyQualityTier(z);const ee=z==="ultra"?"Ultra 3D":z==="balanced"?"Balanced 3D":"Mobile 3D";u==null||u.showToast(`Kualitas diubah ke ${ee}.`)}else{try{window.localStorage.setItem(Ao,"3d"),window.localStorage.setItem(b_,z)}catch{}const ee=new URL(window.location.href);ee.searchParams.set("renderer","3d"),ee.searchParams.set("quality",z),window.location.href=ee.toString()}},onLocalFirework:z=>{g(U.clientId,"cheer",1200),U.sendFirework({...z,senderId:U.clientId,nickname:(b==null?void 0:b.nickname)??"Kamu"})},onMeadowWalk:z=>{T=J(z,.06,.94);const ee=m.get(U.clientId);ee&&(ee.facing=T>=ee.posX?1:-1,ee.targetPosX=T),U.sendMove(T)}}),p.tryAutoStart();let B=0,$=0,W=0,K=0;window.addEventListener("pointermove",z=>{z.pointerType==="mouse"&&(B=J(z.clientX/Math.max(1,window.innerWidth)*2-1,-1,1),$=J(z.clientY/Math.max(1,window.innerHeight)*2-1,-1,1))},{passive:!0}),window.addEventListener("deviceorientation",z=>{z.gamma===null||z.beta===null||(B=J(z.gamma/28,-1,1),$=J((z.beta-45)/28,-1,1))},{passive:!0});const le=()=>{const z=Math.max(1,window.innerWidth),ee=Math.max(1,window.innerHeight),Te=Math.min(window.devicePixelRatio||1,2);M.resize(z,ee,Te),D.resize(z,ee,Te),_.resize(z,ee,Te),v.resize(z,ee,Te),c==null||c.resize(z,ee)};le(),h&&!c&&window.setTimeout(()=>{u==null||u.showToast("WebGL tidak tersedia — beralih ke mode 2D.")},300);let he=null;const Ue=()=>{he!==null&&window.clearTimeout(he),he=window.setTimeout(()=>{le(),he=null},150)};window.addEventListener("resize",Ue),window.addEventListener("orientationchange",Ue);let Q=0,ue=0,xe=document.hidden;document.addEventListener("visibilitychange",()=>{xe=document.hidden,xe||(Q=0)});const Ie=z=>{if(!xe){Q===0&&(Q=z);const ee=(z-Q)/1e3,Te=Math.min(Math.max(ee,.001),.05);Q=z,ue+=Te;const we=1-Math.exp(-4.5*Te);W=j(W,B,we),K=j(K,$,we);for(const Fe of m.values()){const Xe=Fe.targetPosX-Fe.posX;if(Math.abs(Xe)>.002){const qe=Math.sign(Xe)*Math.min(Math.abs(Xe),Te*.28);Fe.posX+=qe}else Fe.posX=Fe.targetPosX}for(let Fe=y.length-1;Fe>=0;Fe--)y[Fe].age+=Te,y[Fe].age>=y[Fe].life&&y.splice(Fe,1);if(R.update(Te),p.updateAmbience(Te),c){c.update(Te,ue);const Fe=c.getFireworkShake();c.updateCameraParallax(W,K,Fe.x,Fe.y,Te);const Xe=c.getCameraBasis();p.updateListener(Xe.pos,Xe.forward,Xe.up),c.syncAvatars(ue,Array.from(m.values()),U.clientId,y),c.render()}else{M.update(Te),D.update(Te),_.update(Te);const Fe=D.getLightSources(),Xe=D.getCameraShake();M.render(ue,Fe,W,K),D.render(Te,W,K),_.render(ue,Fe,Xe.x,Xe.y,W,K),v.render(ue,Array.from(m.values()),U.clientId,y,Fe,Xe.x,Xe.y,W,K)}}window.requestAnimationFrame(Ie)};window.requestAnimationFrame(Ie)}T_();
