// العائلة السعيدة v9 — سمات دردشة + إيموشن + صور متحركة + — شاشة مكالمة بملء الشاشة زي وصال + إصلاحات v5 للصوت/الفيديو + مكبر صوت — دردشة + صوت + فيديو، تسجيل برقم الجوال
const express=require('express'),http=require('http'),{Server}=require('socket.io');
const app=express(),server=http.createServer(app),io=new Server(server);
const ICON_B64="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KAQAAAChEAAAAIRCAAAAEAoBAABAKAQAAAChEAAAAIRCAAAAEAoBAABAKAQAAAChEAAAAIRCAAAAEIplv3Ep3TUAAAAN8AkAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQCAAAAEIhAAAACIUAAAAgFAIAAIBQ/w+/3GF7gZ4IpQAAAABJRU5ErkJggg==";
const PAGE=`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1">
<title>العائلة السعيدة</title><link rel="manifest" href="/manifest.json">
<link rel="apple-touch-icon" href="/icon.png"><meta name="theme-color" content="#178a5b">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="العائلة السعيدة">
<style>
*{box-sizing:border-box}body{font-family:system-ui,sans-serif;background-color:#081426;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='72' viewBox='0 0 72 72'%3E%3Cg fill='none' stroke='%23ffffff' stroke-opacity='0.055'%3E%3Cpath d='M36 6l7 18 19 2-14 13 4 19-16-10-16 10 4-19L10 26l19-2z'/%3E%3Ccircle cx='36' cy='36' r='30'/%3E%3C/g%3E%3C/svg%3E");margin:0;padding:16px 14px 96px;text-align:center;color:#eaf2ff;min-height:100vh}
h1{font-size:30px;margin:10px;color:#fff}.card{background:#10233fd9;border:1px solid #ffffff1f;border-radius:20px;padding:18px;max-width:520px;margin:14px auto;box-shadow:0 2px 12px #0006}
#connBanner{position:fixed;top:0;left:0;right:0;z-index:60;background:#b91c1c;color:#fff;font-size:16px;font-weight:700;padding:12px 10px}
.topbar{max-width:520px;margin:0 auto}
#search{background:#0d1f3c;border-color:#ffffff2e;color:#fff}
.conv{display:flex;align-items:center;gap:12px;max-width:520px;margin:8px auto;background:#10233fd9;border:1px solid #ffffff1a;border-radius:16px;padding:12px 14px;cursor:pointer;text-align:right}
.avatar{flex:0 0 52px;width:52px;height:52px;border-radius:50%;background:#16345f;border:2px solid #2b5ea7;color:#fff;font-size:23px;font-weight:700;display:flex;align-items:center;justify-content:center}
.conv .mid{flex:1;min-width:0}.conv .nm{font-size:19px;font-weight:700;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.conv .pv{font-size:15px;color:#a9bedd;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:3px}
.conv .tm{font-size:13px;color:#7e97bd;flex:0 0 auto}
.empty{color:#a9bedd;font-size:17px;margin:26px 10px}
#tabbar{position:fixed;bottom:0;left:0;right:0;z-index:40;background:#0a1a33f2;border-top:1px solid #ffffff22;display:flex;backdrop-filter:blur(6px)}
#tabbar button{flex:1;background:none;border-radius:0;margin:0;padding:9px 4px 12px;font-size:15px;color:#a9bedd;display:flex;flex-direction:column;align-items:center;gap:2px}
#tabbar button .ic{font-size:23px}
#tabbar button.active{color:#2ecc8f;font-weight:700}
.chatHead{display:flex;align-items:center;gap:10px;max-width:520px;margin:6px auto}
.chatHead .avatar{flex-basis:46px;width:46px;height:46px;font-size:20px}
.chatHead .nm{flex:1;text-align:right;font-size:20px;font-weight:700;color:#fff}
.chatHead button{padding:10px 13px;font-size:17px;margin:2px}
.del{background:none;color:#f87171;font-size:19px;padding:6px;margin:0}
input{display:block;width:92%;margin:10px auto;padding:15px;font-size:19px;border:2px solid #2b5ea7;border-radius:14px;text-align:center;background:#0d1f3c;color:#fff}input::placeholder{color:#7e97bd}
button{border:0;border-radius:14px;padding:15px 22px;font-size:20px;margin:6px;color:#fff;cursor:pointer}
.green{background:#178a5b}.blue{background:#2563eb}.red{background:#c0392b}.gray{background:#666}.orange{background:#d97706}
button.off{background:#999;text-decoration:line-through}
.hidden{display:none!important}#status{font-size:20px;font-weight:600;margin:14px}
#chat{height:52vh;overflow-y:auto;text-align:right;padding:8px;background:var(--chatBg,#0d1f3ccc);border:1px solid #ffffff1a;border-radius:14px;max-width:520px;margin:8px auto}
.msg{max-width:80%;padding:10px 14px;border-radius:16px;margin:6px;font-size:18px;word-wrap:break-word}
.me{background:var(--meBg,#178a5b);color:#fff;margin-right:auto;text-align:right}.them{background:var(--themBg,#1c355c);color:#eaf2ff;margin-left:auto}
#emojiPanel{max-width:520px;margin:6px auto;background:#10233fd9;border:1px solid #ffffff2e;border-radius:16px;padding:10px;display:grid;grid-template-columns:repeat(8,1fr);gap:2px}
#emojiPanel button{background:none;font-size:27px;padding:7px 0;margin:0;border-radius:10px}
.themes{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin:10px 0}
.themeBtn{width:58px;height:58px;border-radius:50%;padding:0;margin:0;border:3px solid transparent;font-size:13px;font-weight:700;color:#fff;text-shadow:0 1px 3px #000a}
.themeBtn.sel{border-color:#fff;box-shadow:0 0 0 3px #ffffff55}
.setLbl{font-size:19px;font-weight:700;color:#fff;margin-top:8px}
#stickerPanel{max-width:520px;margin:6px auto;background:#10233fd9;border:1px solid #ffffff2e;border-radius:16px;padding:10px;display:grid;grid-template-columns:repeat(6,1fr);gap:2px}
#stickerPanel button{background:none;font-size:38px;padding:8px 0;margin:0;border-radius:12px}
.sticker{font-size:84px;line-height:1.15;display:inline-block}
.msg.stickerMsg{background:transparent!important;padding:2px 8px}
.msg img.gif{max-width:230px;width:100%;border-radius:14px;display:block}
@keyframes stPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.25)}}
@keyframes stShake{0%,100%{transform:rotate(0)}25%{transform:rotate(-14deg)}75%{transform:rotate(14deg)}}
@keyframes stBounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-18px)}}
@keyframes stSway{0%,100%{transform:rotate(-10deg)}50%{transform:rotate(10deg)}}
@keyframes stSpin{from{transform:rotate(0)}to{transform:rotate(360deg)}}
@keyframes stWiggle{0%,100%{transform:translateX(0) rotate(0)}25%{transform:translateX(-7px) rotate(-8deg)}75%{transform:translateX(7px) rotate(8deg)}}
@keyframes stFlicker{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.15);opacity:.75}}
@keyframes stFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
@keyframes stFly{0%{transform:translate(-16px,8px)}50%{transform:translate(16px,-10px)}100%{transform:translate(-16px,8px)}}
.anim-pulse{animation:stPulse .9s ease-in-out infinite}.anim-shake{animation:stShake .5s ease-in-out infinite}
.anim-bounce{animation:stBounce .8s ease-in-out infinite}.anim-sway{animation:stSway 1.6s ease-in-out infinite}
.anim-spin{animation:stSpin 2.4s linear infinite}.anim-wiggle{animation:stWiggle .6s ease-in-out infinite}
.anim-flicker{animation:stFlicker .7s ease-in-out infinite}.anim-float{animation:stFloat 2s ease-in-out infinite}
.anim-fly{animation:stFly 2.2s ease-in-out infinite}
.row{display:flex;gap:6px;max-width:520px;margin:0 auto}.row input{flex:1}.row button{flex:0}
video{background:#000}
#inCallBox{position:fixed;inset:0;z-index:50;background:#000;margin:0;padding:0;border-radius:0;max-width:none;box-shadow:none;overflow:hidden}
#remoteVideo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:0}
#localVideo{position:absolute;top:14px;left:14px;width:104px;height:148px;object-fit:cover;border-radius:16px;border:2px solid #ffffffcc;z-index:3;box-shadow:0 2px 10px #0008}
#callLabel{position:absolute;top:22px;left:0;right:0;z-index:2;color:#fff;font-size:23px;font-weight:700;text-shadow:0 1px 6px #000c;padding:0 130px}
#callStatus{position:absolute;top:58px;left:0;right:0;z-index:2;color:#ffffffdd;font-size:16px;text-shadow:0 1px 6px #000c;padding:0 130px}
#callAvatar{position:absolute;top:38%;left:50%;transform:translate(-50%,-50%);width:130px;height:130px;border-radius:50%;background:#178a5b;color:#fff;font-size:58px;display:flex;align-items:center;justify-content:center;z-index:1}
#soundBox{position:absolute;bottom:150px;left:0;right:0;z-index:4}
.ctrl{position:absolute;bottom:26px;left:0;right:0;z-index:4;display:flex;justify-content:center;align-items:flex-end;gap:14px;padding:0 8px}
.ctrl button{width:62px;height:62px;border-radius:50%;padding:0;margin:0;background:#ffffff38;backdrop-filter:blur(4px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px}
.ctrl button .ic{font-size:24px;line-height:1}
.ctrl button .lb{font-size:11px;line-height:1;color:#fff}
.ctrl button.hang{width:72px;height:72px;background:#e02424}
.ctrl button.hang .ic{font-size:30px}
.ctrl button.off{background:#e02424cc;text-decoration:none;opacity:.85}
#ver{color:#888;font-size:13px}
</style></head><body>
<div id="connBanner" class="hidden">انقطع الاتصال بالخادم — جارٍ إعادة الاتصال تلقائياً...</div>
<div id="registerBox" class="card"><h1>📞 العائلة السعيدة</h1>
<input id="name" placeholder="اسمك"><input id="phone" inputmode="tel" placeholder="رقم جوالك">
<button class="green" onclick="login()">تسجيل</button></div>

<div id="mainBox" class="hidden">
<div class="topbar"><h1>📞 العائلة السعيدة</h1>
<input id="search" placeholder="🔍 بحث في المحادثات والرسائل"></div>

<div id="tabChats">
<div id="convList"></div>
<div class="card"><input id="peer" inputmode="tel" placeholder="رقم جوال جديد">
<button class="green" onclick="openChat(peer())">فتح محادثة</button></div>
</div>

<div id="chatView" class="hidden">
<div class="chatHead"><button class="gray" onclick="closeChat()">رجوع</button>
<div class="avatar" id="chatAvatar">👤</div><div class="nm" id="chatTitle"></div>
<button class="green" onclick="startCall(false)">📞</button>
<button class="blue" onclick="startCall(true)">🎥</button>
<button class="gray" onclick="cycleTheme()" title="سمة الدردشة">🎨</button></div>
<div id="chat"></div>
<div id="emojiPanel" class="hidden"></div>
<div id="stickerPanel" class="hidden"></div>
<div class="row"><button class="gray" onclick="toggleEmoji()">😊</button><button class="gray" onclick="toggleStickers()" title="صور متحركة">🎞️</button><input id="text" placeholder="اكتب رسالة"><button class="green" onclick="sendChat()">إرسال</button></div>
</div>

<div id="tabContacts" class="hidden">
<div class="card"><input id="cName" placeholder="اسم جهة الاتصال">
<input id="cPhone" inputmode="tel" placeholder="رقم الجوال">
<button class="green" onclick="addContact()">➕ إضافة جهة اتصال</button></div>
<div id="contactsList"></div>
</div>

<div id="tabSettings" class="hidden">
<div class="card"><div id="me" style="font-size:20px"></div>
<div class="setLbl">🎨 سمة الدردشة</div><div class="themes" id="themeRow"></div>
<div style="margin:12px;color:#a9bedd">النسخة 9</div>
<button class="gray" onclick="logout()">تسجيل برقم تاني</button></div>
</div>

<nav id="tabbar">
<button id="tabBtnChats" class="active" onclick="switchTab('Chats')"><span class="ic">💬</span>المحادثات</button>
<button id="tabBtnContacts" onclick="switchTab('Contacts')"><span class="ic">👥</span>جهات الاتصال</button>
<button id="tabBtnSettings" onclick="switchTab('Settings')"><span class="ic">⚙️</span>الإعدادات</button>
</nav>
</div>

<div id="incomingBox" class="card hidden">
<div id="incomingText" style="font-size:24px"></div>
<button class="green" onclick="acceptCall()">✅ قبول</button>
<button class="red" onclick="rejectCall()">❌ رفض</button></div>

<div id="inCallBox" class="hidden">
<video id="remoteVideo" autoplay playsinline muted></video>
<div id="callAvatar" class="hidden">👤</div>
<video id="localVideo" autoplay playsinline muted></video>
<div id="callLabel">متصل</div>
<div id="callStatus"></div>
<div id="soundBox" class="hidden"><button class="orange" onclick="playRemote()">🔊 اضغط لتشغيل الصوت</button></div>
<div class="ctrl">
<button id="camBtn" onclick="toggleCam()"><span class="ic">🎥</span><span class="lb">الكاميرا</span></button>
<button id="micBtn" onclick="toggleMic()"><span class="ic">🎙️</span><span class="lb">المايك</span></button>
<button id="hangBtn" class="hang" onclick="hangup()"><span class="ic">📞</span><span class="lb">إنهاء</span></button>
<button id="flipBtn" onclick="flipCam()"><span class="ic">🔄</span><span class="lb">قلب</span></button>
<button id="speakerBtn" onclick="toggleSpeaker()"><span class="ic">🔊</span><span class="lb">مكبر</span></button>
</div></div>

<div id="status">سجّل اسمك ورقم جوالك</div>
<div id="ver">النسخة 9</div>
<audio id="remoteAudio" autoplay playsinline></audio>
<script src="/socket.io/socket.io.js"></script><script>
const ICE_SERVERS=__ICE_SERVERS__;
const s=io();let myPhone='',peerPhone='',pc=null,stream=null,pendingOffer=null,incomingVideo=false,iceQueue=[],ringTimer=null;
let peerName='';
let isCaller=false,callVideo=false,speakerOn=true,facing='user',connectTimer=null,restarted=false;
let remoteVideoStream=new MediaStream(),remoteAudioStream=new MediaStream();
const $=id=>document.getElementById(id);
function status(t){$('status').textContent=t;const c=$('callStatus');if(c)c.textContent=t}
function callLabel(){ $('callLabel').textContent='متصل مع '+(peerName||peerPhone||'') }
function show(id){['registerBox','mainBox','incomingBox','inCallBox'].forEach(x=>$(x).classList.toggle('hidden',x!==id))}
function norm(p){let d=(''+p).replace(/\\D/g,'');if(d.startsWith('00966'))d=d.slice(5);else if(d.startsWith('966'))d=d.slice(3);if(d.startsWith('0'))d=d.slice(1);return d}
function login(){const name=$('name').value.trim(),phone=norm($('phone').value);
 if(!name||phone.length<9){status('اكتب اسمك ورقم جوالك صح');return}
 localStorage.setItem('ac_name',name);localStorage.setItem('ac_phone',phone);
 s.emit('login',{name,phone},r=>{if(r&&r.ok){myPhone=r.phone;$('me').textContent='مسجل برقم: '+myPhone+' ('+name+')';show('mainBox');switchTab('Chats');status('جاهز')}else status((r&&r.error)||'حصلت مشكلة في التسجيل')})}
s.on('disconnect',()=>$('connBanner').classList.remove('hidden'));
s.on('connect',()=>{$('connBanner').classList.add('hidden');const n=localStorage.getItem('ac_name'),p=localStorage.getItem('ac_phone');
 if(n&&p){$('name').value=n;$('phone').value=p;login()}});
function peer(){const v=norm($('peer').value);if(v)peerPhone=v;return peerPhone}
// ---- contacts, conversation list, tabs (saved on this device) ----
function contacts(){try{return JSON.parse(localStorage.getItem('ac_contacts')||'[]')}catch(e){return[]}}
function saveContacts(a){localStorage.setItem('ac_contacts',JSON.stringify(a))}
function contactName(ph){const c=contacts().find(x=>x.phone===ph);return c?c.name:''}
function chatHist(ph){try{return JSON.parse(localStorage.getItem('ac_chat_'+ph)||'[]')}catch(e){return[]}}
function fmtTime(ts){if(!ts)return'';const d=new Date(ts),n=new Date();
 return d.toDateString()===n.toDateString()?d.toLocaleTimeString('ar',{hour:'numeric',minute:'2-digit'})
 :d.toLocaleDateString('ar',{day:'numeric',month:'numeric'})}
function rowEl(name,phone,preview,ts,del){
 const d=document.createElement('div');d.className='conv';
 const av=document.createElement('div');av.className='avatar';av.textContent=(name||phone||'؟').trim().charAt(0)||'؟';
 const mid=document.createElement('div');mid.className='mid';
 const nm=document.createElement('div');nm.className='nm';nm.textContent=name||phone;
 const pv=document.createElement('div');pv.className='pv';pv.textContent=preview||phone;
 mid.append(nm,pv);
 const tm=document.createElement('div');tm.className='tm';tm.textContent=fmtTime(ts);
 d.append(av,mid,tm);
 if(del){const b=document.createElement('button');b.className='del';b.textContent='🗑️';
  b.onclick=e=>{e.stopPropagation();saveContacts(contacts().filter(x=>x.phone!==phone));renderContacts();renderConvs()};
  d.appendChild(b)}
 d.onclick=()=>openChat(phone);
 return d}
function renderConvs(){
 const q=($('search').value||'').trim();const box=$('convList');box.innerHTML='';
 const map=new Map();
 contacts().forEach(c=>map.set(c.phone,{name:c.name,phone:c.phone,preview:'',ts:0}));
 for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);
  if(k&&k.startsWith('ac_chat_')){const ph=k.slice(8),h=chatHist(ph),last=h[h.length-1];
   const cur=map.get(ph)||{name:contactName(ph),phone:ph,preview:'',ts:0};
   if(last){cur.preview=(last.me?'أنت: ':'')+previewText(last.text);cur.ts=last.ts||0}
   map.set(ph,cur)}}
 let rows=[...map.values()].sort((a,b)=>(b.ts||0)-(a.ts||0));
 if(q)rows=rows.filter(r=>(r.name+' '+r.phone+' '+r.preview).includes(q));
 if(!rows.length){const e=document.createElement('div');e.className='empty';
  e.textContent=q?'لا توجد نتائج':'لا توجد محادثات بعد: اكتب رقم جوال تحت وافتح محادثة';box.appendChild(e);return}
 rows.forEach(r=>box.appendChild(rowEl(r.name,r.phone,r.preview,r.ts,false)))}
function renderContacts(){
 const q=($('search').value||'').trim();const box=$('contactsList');box.innerHTML='';
 let a=contacts();if(q)a=a.filter(c=>(c.name+' '+c.phone).includes(q));
 if(!a.length){const e=document.createElement('div');e.className='empty';
  e.textContent='لا توجد جهات اتصال بعد: أضف الاسم والرقم فوق';box.appendChild(e);return}
 a.forEach(c=>box.appendChild(rowEl(c.name,c.phone,c.phone,0,true)))}
function addContact(){
 const name=$('cName').value.trim(),phone=norm($('cPhone').value);
 if(!name||phone.length<9){status('اكتب اسم ورقم جهة الاتصال صح');return}
 const a=contacts().filter(x=>x.phone!==phone);a.push({name,phone});saveContacts(a);
 $('cName').value='';$('cPhone').value='';renderContacts();renderConvs();
 status('اتحفظت جهة الاتصال ✅')}
function switchTab(t){
 ['Chats','Contacts','Settings'].forEach(x=>{
  $('tab'+x).classList.toggle('hidden',x!==t);
  $('tabBtn'+x).classList.toggle('active',x===t)});
 $('chatView').classList.add('hidden');$('tabbar').classList.remove('hidden');
 if(t==='Chats')renderConvs();if(t==='Contacts')renderContacts()}
function openChat(ph){
 ph=norm(ph);if(ph.length<9){status('اكتب رقم الجوال صح');return}
 peerPhone=ph;$('peer').value=ph;peerName=contactName(ph);
 $('chatTitle').textContent=peerName||ph;
 $('chatAvatar').textContent=(peerName||ph).trim().charAt(0)||'👤';
 ['tabChats','tabContacts','tabSettings'].forEach(x=>$(x).classList.add('hidden'));
 $('tabbar').classList.add('hidden');$('chatView').classList.remove('hidden');
 loadChat();status('')}
function closeChat(){$('emojiPanel').classList.add('hidden');$('stickerPanel').classList.add('hidden');switchTab('Chats')}
function logout(){localStorage.removeItem('ac_name');localStorage.removeItem('ac_phone');location.reload()}
$('search').addEventListener('input',()=>{renderConvs();renderContacts()});

// ---- chat themes + emoji picker (saved on this device) ----
const THEMES=[
 {id:'navy',name:'كحلي',chatBg:'#0d1f3ccc',meBg:'#178a5b',themBg:'#1c355c'},
 {id:'green',name:'أخضر',chatBg:'#0b2e1fcc',meBg:'#16a34a',themBg:'#14532d'},
 {id:'pink',name:'وردي',chatBg:'#33102acc',meBg:'#db2777',themBg:'#5b2149'},
 {id:'purple',name:'بنفسجي',chatBg:'#1e1038cc',meBg:'#7c3aed',themBg:'#3b2a63'},
 {id:'gold',name:'ذهبي',chatBg:'#2e2208cc',meBg:'#b8860b',themBg:'#57451a'}];
function curTheme(){const id=localStorage.getItem('ac_theme')||'navy';return THEMES.find(t=>t.id===id)||THEMES[0]}
function applyTheme(){const t=curTheme(),r=document.documentElement.style;
 r.setProperty('--chatBg',t.chatBg);r.setProperty('--meBg',t.meBg);r.setProperty('--themBg',t.themBg);
 document.querySelectorAll('.themeBtn').forEach(b=>b.classList.toggle('sel',b.dataset.theme===t.id))}
function setTheme(id){localStorage.setItem('ac_theme',id);applyTheme();
 const t=curTheme();status('سمة الدردشة: '+t.name+' 🎨')}
function cycleTheme(){const i=THEMES.indexOf(curTheme());setTheme(THEMES[(i+1)%THEMES.length].id)}
function renderThemes(){$('themeRow').innerHTML='';THEMES.forEach(t=>{
 const b=document.createElement('button');b.className='themeBtn';b.dataset.theme=t.id;
 b.style.background='linear-gradient(135deg,'+t.meBg+' 50%,'+t.themBg+' 50%)';
 b.textContent=t.name;b.onclick=()=>setTheme(t.id);$('themeRow').appendChild(b)});applyTheme()}
const EMOJIS=['😀','😂','🤣','😊','😍','🥰','😘','😎','🤔','😴','😢','😭','😡','🥳','🤗','🙏','👍','👏','❤️','💕','🌹','🌸','⭐','🎉','🎂','☕','🍰','🚗','✈️','🏠','📞','🎥','✅','🔥','💯','🌙','☀️','🐱','🐶','🦁','🐘','🦒','🐵','🍎','🍌','⚽','📚','✏️'];
function renderEmoji(){$('emojiPanel').innerHTML='';EMOJIS.forEach(e=>{
 const b=document.createElement('button');b.textContent=e;
 b.onclick=()=>{const i=$('text');i.value+=e;i.focus()};$('emojiPanel').appendChild(b)})}
function toggleEmoji(){$('stickerPanel').classList.add('hidden');$('emojiPanel').classList.toggle('hidden')}
renderThemes();renderEmoji();

const STICKERS=[
 {id:'heart',e:'❤️',anim:'pulse'},{id:'laugh',e:'😂',anim:'shake'},
 {id:'party',e:'🎉',anim:'bounce'},{id:'rose',e:'🌹',anim:'sway'},
 {id:'star',e:'⭐',anim:'spin'},{id:'like',e:'👍',anim:'bounce'},
 {id:'love',e:'😍',anim:'pulse'},{id:'celebrate',e:'🥳',anim:'wiggle'},
 {id:'fire',e:'🔥',anim:'flicker'},{id:'moon',e:'🌙',anim:'float'},
 {id:'plane',e:'✈️',anim:'fly'},{id:'cat',e:'🐱',anim:'bounce'}];
function stickerOf(text){const m=/^\\[\\[sticker:(\\w+)\\]\\]$/.exec(text||'');
 return m?STICKERS.find(x=>x.id===m[1]):null}
function previewText(text){const st=stickerOf(text);
 if(st)return 'صورة متحركة '+st.e;
 if(/^https:\\/\\/\\S+\\.(gif|webp)(\\?\\S*)?$/i.test(text||''))return 'صورة متحركة 🎞️';
 return text}
function renderStickers(){$('stickerPanel').innerHTML='';STICKERS.forEach(st=>{
 const b=document.createElement('button');
 const sp=document.createElement('span');sp.className='anim-'+st.anim;sp.style.display='inline-block';
 sp.textContent=st.e;b.appendChild(sp);
 b.onclick=()=>sendSticker(st.id);$('stickerPanel').appendChild(b)})}
function toggleStickers(){$('emojiPanel').classList.add('hidden');$('stickerPanel').classList.toggle('hidden')}
function sendSticker(id){if(!peerPhone||peerPhone.length<9){status('اكتب رقم الطرف الثاني الأول');return}
 const text='[[sticker:'+id+']]';$('stickerPanel').classList.add('hidden');
 s.emit('chat',{to:peerPhone,text},r=>{bubble(text,true);saveChat(text,true);
  status(r&&r.ok?'وصلت الصورة المتحركة ✅':'الرقم ده مش مسجل دلوقتي، خليه يفتح البرنامج ويسجل رقمه الأول')})}
renderStickers();

function bubble(text,me){const d=document.createElement('div');d.className='msg '+(me?'me':'them');const st=stickerOf(text);if(st){d.classList.add('stickerMsg');const sp=document.createElement('span');sp.className='sticker anim-'+st.anim;sp.textContent=st.e;d.appendChild(sp)}else if(/^https:\\/\\/\\S+\\.(gif|webp)(\\?\\S*)?$/i.test(text||'')){const im=document.createElement('img');im.className='gif';im.src=text;im.alt='صورة متحركة';d.appendChild(im)}else d.textContent=text;$('chat').appendChild(d);$('chat').scrollTop=1e9}
function saveChat(text,me,ph){ph=ph||peerPhone;const a=chatHist(ph);a.push({text,me,ts:Date.now()});localStorage.setItem('ac_chat_'+ph,JSON.stringify(a.slice(-100)));renderConvs()}
function loadChat(){$('chat').innerHTML='';chatHist(peerPhone).forEach(m=>bubble(m.text,m.me))}
function sendChat(){const text=$('text').value.trim();if(!peerPhone||peerPhone.length<9){status('اكتب رقم الطرف الثاني الأول');return}
 if(!text)return;$('text').value='';$('emojiPanel').classList.add('hidden');
 s.emit('chat',{to:peerPhone,text},r=>{bubble(text,true);saveChat(text,true);
  status(r&&r.ok?'وصلت الرسالة ✅':'الرقم ده مش مسجل دلوقتي، خليه يفتح البرنامج ويسجل رقمه الأول')})}
s.on('chat-msg',d=>{saveChat(d.text,false,d.from);if(!$('chatView').classList.contains('hidden')&&peerPhone===d.from)bubble(d.text,false);status('رسالة جديدة من '+(contactName(d.from)||d.name||d.from));if(navigator.vibrate)navigator.vibrate(200)});

// ---- media / WebRTC ----
function playRemote(){
 const rv=$('remoteVideo'),ra=$('remoteAudio');
 rv.muted=true; // video element muted so autoplay is allowed; sound comes via remoteAudio
 const p1=rv.play();if(p1&&p1.catch)p1.catch(function(){});
 ra.muted=false;ra.volume=1;
 const p2=ra.play();
 if(p2&&p2.then)p2.then(function(){$('soundBox').classList.add('hidden')})
  .catch(function(){$('soundBox').classList.remove('hidden')});
}
async function flushIce(){
 if(!pc||!pc.remoteDescription)return;
 const q=iceQueue;iceQueue=[];
 for(const c of q){try{await pc.addIceCandidate(c)}catch(e){}}
}
async function media(video){
 callVideo=!!video;
 stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true},
  video:video?{facingMode:facing,width:{ideal:640},height:{ideal:480}}:false});
 const lv=$('localVideo');lv.srcObject=video?stream:null;lv.muted=true;
 lv.classList.toggle('hidden',!video);
 $('remoteVideo').classList.toggle('hidden',!video);
 $('callAvatar').classList.toggle('hidden',video);
 $('camBtn').classList.toggle('hidden',!video);
 $('flipBtn').classList.toggle('hidden',!video);
 if(video){const p=lv.play();if(p&&p.catch)p.catch(function(){})}
 remoteVideoStream=new MediaStream();remoteAudioStream=new MediaStream();
 $('remoteVideo').srcObject=remoteVideoStream;
 $('remoteAudio').srcObject=remoteAudioStream;
 pc=new RTCPeerConnection({iceServers:ICE_SERVERS,iceCandidatePoolSize:4});
 stream.getTracks().forEach(t=>pc.addTrack(t,stream));
 pc.ontrack=e=>{
   const target=(e.track.kind==='video')?remoteVideoStream:remoteAudioStream;
   if(!target.getTracks().includes(e.track))target.addTrack(e.track);
   if(e.track.kind==='video')$('remoteVideo').srcObject=remoteVideoStream;
   else $('remoteAudio').srcObject=remoteAudioStream;
   playRemote();
 };
 pc.onicecandidate=e=>{if(e.candidate)s.emit('ice',{to:peerPhone,candidate:e.candidate})};
 pc.oniceconnectionstatechange=()=>{
   const st=pc.iceConnectionState;
   if(st==='connected'||st==='completed'){status('المكالمة شغالة ✅');playRemote();
     if(connectTimer){clearTimeout(connectTimer);connectTimer=null}}
   else if(st==='checking')status('جاري توصيل الصوت والصورة...');
   else if(st==='disconnected')status('الاتصال ضعف شوية، استنى...');
   else if(st==='failed'){status('الاتصال قطع، بحاول تاني...');iceRestart()}
 };
 // NOTE: do NOT flush iceQueue here — remote description is not set yet (v4 bug).
}
async function iceRestart(){
 if(!pc||restarted)return;restarted=true;
 if(!isCaller)return; // callee waits for caller's new offer
 try{const offer=await pc.createOffer({iceRestart:true});
  await pc.setLocalDescription(offer);
  s.emit('reoffer',{to:peerPhone,offer});
 }catch(e){}
}
function armConnectTimer(){
 if(connectTimer)clearTimeout(connectTimer);
 connectTimer=setTimeout(function(){
  if(pc&&pc.iceConnectionState!=='connected'&&pc.iceConnectionState!=='completed'){
   status('الصوت لسه ما وصلش: جرّبوا تكونوا على نفس الواي فاي، أو اقفل واتصل تاني');
   iceRestart();
  }},20000);
}
async function startCall(video){if(!peerPhone||peerPhone.length<9){status('اكتب رقم الطرف الثاني الأول');return}
 isCaller=true;restarted=false;
 try{await media(video);const offer=await pc.createOffer();await pc.setLocalDescription(offer);
  show('inCallBox');status('جاري الاتصال...');playRemote();
  peerName=contactName(peerPhone);callLabel();
  s.emit('call',{to:peerPhone,video,offer},r=>{if(r&&r.ok){if(r.name){peerName=r.name;callLabel()}status('بيرن عند الطرف الثاني...');armConnectTimer()}
   else{status((r&&r.error)||'مش قادر يتصل');cleanup();show('mainBox')}});
 }catch(e){status('اسمح باستخدام الميكروفون'+(video?' والكاميرا':''));cleanup();show('mainBox')}}
function ring(){stopRing();const beep=()=>{try{const ctx=new(window.AudioContext||window.webkitAudioContext)();const o=ctx.createOscillator();o.frequency.value=880;o.connect(ctx.destination);o.start();o.stop(ctx.currentTime+.4)}catch(e){} if(navigator.vibrate)navigator.vibrate(300)};
 beep();ringTimer=setInterval(beep,1500)}
function stopRing(){if(ringTimer)clearInterval(ringTimer);ringTimer=null}
s.on('incoming',d=>{peerPhone=d.from;$('peer').value=d.from;pendingOffer=d.offer;incomingVideo=d.video;isCaller=false;restarted=false;
 peerName=contactName(d.from)||d.name||'';
 $('incomingText').textContent=(d.video?'🎥 مكالمة فيديو':'📞 مكالمة صوت')+' من '+(d.name||d.from);
 show('incomingBox');status('مكالمة واردة');ring()});
async function acceptCall(){stopRing();try{await media(incomingVideo);
 await pc.setRemoteDescription(pendingOffer);await flushIce();
 const ans=await pc.createAnswer();await pc.setLocalDescription(ans);
 s.emit('answer',{to:peerPhone,answer:ans});show('inCallBox');callLabel();
 status('جاري توصيل الصوت والصورة...');playRemote();armConnectTimer();
 }catch(e){status('اسمح باستخدام الميكروفون'+(incomingVideo?' والكاميرا':''));rejectCall()}}
function rejectCall(){stopRing();s.emit('reject',{to:peerPhone});cleanup();show('mainBox');status('رفضت المكالمة')}
s.on('answered',async d=>{if(d.name){peerName=d.name;callLabel()}try{await pc.setRemoteDescription(d.answer);await flushIce();
 status('جاري توصيل الصوت والصورة...');playRemote()}catch(e){}});
s.on('reoffer',async d=>{if(!pc)return;
 try{await pc.setRemoteDescription(d.offer);await flushIce();
  const ans=await pc.createAnswer();await pc.setLocalDescription(ans);
  s.emit('answer',{to:peerPhone,answer:ans});status('جاري توصيل الصوت والصورة...');playRemote();
 }catch(e){}});
s.on('rejected',()=>{cleanup();show('mainBox');status('الطرف الثاني رفض المكالمة')});
s.on('ice',async d=>{if(pc&&pc.remoteDescription){try{await pc.addIceCandidate(d.candidate)}catch(e){}}else iceQueue.push(d.candidate)});

// ---- in-call controls ----
async function toggleSpeaker(){
 speakerOn=!speakerOn;
 const ra=$('remoteAudio');ra.muted=false;ra.volume=speakerOn?1:0.35;
 $('speakerBtn').classList.toggle('off',!speakerOn);
 $('speakerBtn').querySelector('.ic').textContent=speakerOn?'🔊':'🔈';
 playRemote();
 // Best effort output routing where the browser supports it (Chrome/Android).
 try{
  if(ra.setSinkId&&navigator.mediaDevices&&navigator.mediaDevices.enumerateDevices){
   const devs=await navigator.mediaDevices.enumerateDevices();
   const outs=devs.filter(d=>d.kind==='audiooutput');
   const spk=outs.find(d=>/speaker|مكبر/i.test(d.label||''));
   if(speakerOn&&spk)await ra.setSinkId(spk.deviceId);
   else if(!speakerOn&&outs.length)await ra.setSinkId('');
  }
 }catch(e){}
 status(speakerOn?'مكبر الصوت شغال 🔊 (على الآيفون الصوت بيطلع من سماعة الجهاز، علّي صوت الجوال)'
                :'مكبر الصوت مقفول');
}
function toggleMic(){if(!stream)return;const t=stream.getAudioTracks()[0];if(!t)return;
 t.enabled=!t.enabled;$('micBtn').classList.toggle('off',!t.enabled);
 status(t.enabled?'الميكروفون شغال 🎤':'الميكروفون مقفول 🔇')}
function toggleCam(){if(!stream)return;const t=stream.getVideoTracks()[0];if(!t)return;
 t.enabled=!t.enabled;$('camBtn').classList.toggle('off',!t.enabled);
 status(t.enabled?'الكاميرا شغالة 🎥':'الكاميرا مقفولة')}
async function flipCam(){if(!stream||!pc)return;
 facing=(facing==='user')?'environment':'user';
 try{const ns=await navigator.mediaDevices.getUserMedia({video:{facingMode:facing,width:{ideal:640},height:{ideal:480}}});
  const nt=ns.getVideoTracks()[0];
  const sender=pc.getSenders().find(x=>x.track&&x.track.kind==='video');
  if(sender)await sender.replaceTrack(nt);
  const old=stream.getVideoTracks()[0];
  stream.removeTrack(old);stream.addTrack(nt);old.stop();
  $('localVideo').srcObject=stream;
  const p=$('localVideo').play();if(p&&p.catch)p.catch(function(){});
  status('قلبت الكاميرا 🔄');
 }catch(e){status('مش قادر يقلب الكاميرا على الجهاز ده')}}

function cleanup(){stopRing();if(connectTimer){clearTimeout(connectTimer);connectTimer=null}
 if(pc){pc.close();pc=null}if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}
 pendingOffer=null;iceQueue=[];restarted=false;
 $('remoteVideo').srcObject=null;$('localVideo').srcObject=null;$('remoteAudio').srcObject=null;
 $('soundBox').classList.add('hidden');
 ['speakerBtn','micBtn','camBtn'].forEach(id=>$(id).classList.remove('off'));
 speakerOn=true;$('speakerBtn').querySelector('.ic').textContent='🔊'}
function hangup(){s.emit('hangup',{to:peerPhone});cleanup();show('mainBox');status('المكالمة انتهت')}
s.on('ended',()=>{cleanup();show('mainBox');status('المكالمة انتهت')});
s.on('error-msg',t=>status(t));
</script></body></html>
`;

// STUN (مجاني) + TURN اختياري من متغيرات البيئة على Render لو الشبكة احتاجته:
// TURN_URLS=turn:host:3478,turns:host:5349  TURN_USERNAME=...  TURN_CREDENTIAL=...
const ICE_SERVERS=[
 {urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302','stun:stun2.l.google.com:19302','stun:stun3.l.google.com:19302','stun:stun4.l.google.com:19302']},
 {urls:'stun:stun.cloudflare.com:3478'},
 {urls:'stun:stun.services.mozilla.com:3478'}
];
if(process.env.TURN_URLS&&process.env.TURN_USERNAME&&process.env.TURN_CREDENTIAL){
 ICE_SERVERS.push({urls:process.env.TURN_URLS.split(',').map(s=>s.trim()).filter(Boolean),
  username:process.env.TURN_USERNAME,credential:process.env.TURN_CREDENTIAL});
}
app.get('/',(req,res)=>{res.set('Cache-Control','no-store');res.type('html').send(PAGE.replace('__ICE_SERVERS__',JSON.stringify(ICE_SERVERS)))});
app.get('/icon.png',(req,res)=>res.type('png').send(Buffer.from(ICON_B64,'base64')));
app.get('/manifest.json',(req,res)=>res.json({name:'العائلة السعيدة',short_name:'العائلة السعيدة',start_url:'/',display:'standalone',background_color:'#178a5b',theme_color:'#178a5b',icons:[{src:'/icon.png',sizes:'512x512',type:'image/png'}]}));
function norm(p){let d=String(p||'').replace(/\D/g,'');if(d.startsWith('00966'))d=d.slice(5);else if(d.startsWith('966'))d=d.slice(3);if(d.startsWith('0'))d=d.slice(1);return d}
const users=new Map(); // phone -> {id,name}
io.on('connection',socket=>{
 socket.on('login',(d,cb)=>{const phone=norm(d&&d.phone),name=String((d&&d.name)||'').trim();
  if(!name||phone.length<9)return cb&&cb({ok:false,error:'اكتب اسمك ورقم جوالك صح'});
  socket.data.phone=phone;socket.data.name=name;users.set(phone,{id:socket.id,name});
  cb&&cb({ok:true,phone})});
 const me=()=>socket.data.phone;
 socket.on('chat',(d,cb)=>{if(!me())return cb&&cb({ok:false,error:'سجّل رقمك الأول'});
  const to=norm(d&&d.to),text=String((d&&d.text)||'').trim().slice(0,2000),u=users.get(to);
  if(!text)return cb&&cb({ok:false});
  if(!u)return cb&&cb({ok:false,error:'offline'});
  io.to(u.id).emit('chat-msg',{from:me(),name:socket.data.name,text,ts:Date.now()});
  cb&&cb({ok:true})});
 socket.on('call',(d,cb)=>{if(!me())return cb&&cb({ok:false,error:'سجّل رقمك الأول'});
  const to=norm(d&&d.to),u=users.get(to);
  if(to===me())return cb&&cb({ok:false,error:'ده رقمك إنت'});
  if(!u)return cb&&cb({ok:false,error:'الرقم ده مش مسجل دلوقتي، خليه يفتح البرنامج ويسجل رقمه الأول'});
  socket.data.peer=to;
  io.to(u.id).emit('incoming',{from:me(),name:socket.data.name,video:!!d.video,offer:d.offer});
  cb&&cb({ok:true,name:u.name})});
 const relay=(ev)=>socket.on(ev,d=>{const to=norm(d&&d.to),u=users.get(to);
  if(u)io.to(u.id).emit(ev==='answer'?'answered':ev==='reject'?'rejected':ev==='hangup'?'ended':'ice',
   ev==='answer'?{from:me(),name:socket.data.name,answer:d.answer}:ev==='ice'?{from:me(),candidate:d.candidate}:{from:me()})});
 relay('answer');relay('reject');relay('hangup');relay('ice');
 socket.on('reoffer',d=>{const to=norm(d&&d.to),u=users.get(to);if(u)io.to(u.id).emit('reoffer',{from:me(),offer:d.offer})});
 socket.on('disconnect',()=>{const p=me();if(p&&users.get(p)&&users.get(p).id===socket.id)users.delete(p)});
});
server.listen(process.env.PORT||3000,()=>console.log('Al-Aila v9 ready'));
