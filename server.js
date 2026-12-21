// مكالمات أحمد — نسخة الرابط (آيفون وأندرويد من المتصفح)
// التسجيل برقم الجوال، والاتصال برقم الطرف الثاني، مع رنين وقبول/رفض وإنهاء.
// ملاحظة: الطرفان لازم يفتحوا الرابط ويكونوا مسجلين عشان المكالمة ترن.
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const users = new Map(); // phone -> { id, name, busy }

function normPhone(p) {
  let d = String(p || '').replace(/[^0-9]/g, '');
  // توحيد الصيغ: 05xxxxxxxx و 9665xxxxxxxx و 5xxxxxxxx تبقى نفس الرقم
  if (d.startsWith('00966')) d = d.slice(5);
  else if (d.startsWith('966')) d = d.slice(3);
  if (d.startsWith('0')) d = d.slice(1);
  return d;
}

app.get('/health', (req, res) => res.json({ ok: true, online: users.size }));
app.get('/', (req, res) => res.type('html').send(PAGE));

io.on('connection', (socket) => {
  socket.on('login', (data) => {
    const phone = normPhone(data && data.phone);
    const name = String((data && data.name) || '').trim().slice(0, 40);
    if (phone.length < 9) return socket.emit('error-msg', 'اكتب رقم جوال صحيح');
    const old = users.get(phone);
    if (old && old.id !== socket.id) {
      io.to(old.id).emit('error-msg', 'تم تسجيل نفس الرقم من جهاز تاني');
      io.sockets.sockets.get(old.id)?.disconnect(true);
    }
    socket.data.phone = phone;
    socket.data.name = name;
    users.set(phone, { id: socket.id, name, busy: false });
    socket.emit('logged-in', { phone, name });
  });

  socket.on('call', (data) => {
    const from = socket.data.phone;
    if (!from) return socket.emit('error-msg', 'سجّل رقمك الأول');
    const to = normPhone(data && data.to);
    if (!to || to === from) return socket.emit('error-msg', 'اكتب رقم الطرف التاني صح');
    const target = users.get(to);
    if (!target) return socket.emit('call-failed', 'الرقم ده مش مسجل دلوقتي، خليه يفتح الرابط ويسجل رقمه الأول');
    if (target.busy) return socket.emit('call-failed', 'الطرف التاني مشغول في مكالمة');
    users.get(from).busy = true;
    target.busy = true;
    socket.data.peer = to;
    const peerSocket = io.sockets.sockets.get(target.id);
    if (peerSocket) peerSocket.data.peer = from;
    io.to(target.id).emit('incoming', { from, name: socket.data.name || '', offer: data.offer });
  });

  socket.on('answer', (data) => {
    const to = normPhone(data && data.to);
    const target = users.get(to);
    if (target) io.to(target.id).emit('answered', { answer: data.answer });
  });

  socket.on('reject', () => endCall(socket, 'الطرف التاني رفض المكالمة'));
  socket.on('hangup', () => endCall(socket, 'المكالمة انتهت'));

  socket.on('ice', (data) => {
    const to = normPhone(data && data.to);
    const target = users.get(to);
    if (target) io.to(target.id).emit('ice', { candidate: data.candidate });
  });

  socket.on('disconnect', () => {
    const phone = socket.data.phone;
    endCall(socket, 'الطرف التاني قفل الصفحة');
    if (phone && users.get(phone)?.id === socket.id) users.delete(phone);
  });

  function endCall(sock, msg) {
    const phone = sock.data.phone;
    const peer = sock.data.peer;
    if (phone && users.has(phone)) users.get(phone).busy = false;
    if (peer && users.has(peer)) {
      users.get(peer).busy = false;
      const peerSocket = io.sockets.sockets.get(users.get(peer).id);
      if (peerSocket) {
        peerSocket.data.peer = null;
        peerSocket.emit('ended', msg);
      }
    }
    sock.data.peer = null;
  }
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log('ahmed-calls ready on ' + PORT));

const PAGE = `<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>مكالمات أحمد</title>
<style>
body{font-family:sans-serif;text-align:center;padding:24px;background:#f6f8f7;color:#17352b}
h1{font-size:34px} input{display:block;width:88%;max-width:360px;margin:12px auto;padding:16px;font-size:22px;border:2px solid #9fc7b8;border-radius:14px;text-align:center}
button{padding:16px 30px;font-size:22px;border:0;border-radius:16px;margin:8px;background:#178a5b;color:#fff;min-width:140px}
button.red{background:#c0392b} button.gray{background:#7f8c8d}
#st{font-size:21px;min-height:32px;font-weight:bold}
.box{background:#fff;border-radius:20px;padding:20px;max-width:440px;margin:18px auto;box-shadow:0 2px 14px rgba(0,0,0,.08)}
.hidden{display:none}
</style></head><body>
<h1>📞 مكالمات أحمد</h1>
<div class="box" id="loginBox">
<input id="name" placeholder="اسمك (أحمد / ملك / نداء / ماما)">
<input id="my" inputmode="tel" placeholder="رقم جوالي">
<button onclick="login()">تسجيل</button>
</div>
<div class="box hidden" id="callBox">
<p id="who"></p>
<input id="to" inputmode="tel" placeholder="رقم جوال الطرف التاني">
<button onclick="call()">اتصال 📞</button>
</div>
<div class="box hidden" id="ringBox">
<p id="ringText" style="font-size:24px;font-weight:bold"></p>
<button onclick="accept()">قبول ✅</button>
<button class="red" onclick="reject()">رفض ❌</button>
</div>
<div class="box hidden" id="inCallBox">
<button class="red" onclick="hangup()">إنهاء المكالمة</button>
</div>
<p id="st"></p>
<audio id="remote" autoplay playsinline></audio>
<script src="/socket.io/socket.io.js"></script>
<script>
var s = io(), pc = null, stream = null, pendingOffer = null, peerPhone = '', iceQueue = [], ringTimer = null;
var $ = function(id){ return document.getElementById(id); };
function show(id){ ['loginBox','callBox','ringBox','inCallBox'].forEach(function(x){ $(x).classList.toggle('hidden', x !== id); }); }
function status(t){ $('st').textContent = t; }
function beep(){
  try{
    var ctx = new (window.AudioContext || window.webkitAudioContext)();
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.value = 880; g.gain.value = 0.12;
    o.connect(g); g.connect(ctx.destination); o.start();
    setTimeout(function(){ o.stop(); ctx.close(); }, 450);
  }catch(e){}
}
function startRing(){ beep(); ringTimer = setInterval(beep, 1400); }
function stopRing(){ if(ringTimer) clearInterval(ringTimer); ringTimer = null; }
try{
  $('my').value = localStorage.getItem('myPhone') || '';
  $('name').value = localStorage.getItem('myName') || '';
  $('to').value = localStorage.getItem('lastTo') || '';
}catch(e){}
function login(){
  if(!$('my').value.trim()){ status('اكتب رقم جوالك الأول'); return; }
  try{ localStorage.setItem('myPhone', $('my').value); localStorage.setItem('myName', $('name').value); }catch(e){}
  s.emit('login', { phone: $('my').value, name: $('name').value });
}
s.on('logged-in', function(d){
  $('who').textContent = 'مسجل برقم: ' + d.phone + (d.name ? ' (' + d.name + ')' : '');
  show('callBox'); status('جاهز للمكالمات ✅ خلي الطرف التاني يسجل رقمه كمان');
});
s.on('error-msg', function(m){ status(m); });
s.on('call-failed', function(m){ status(m); cleanup(); show('callBox'); });
async function media(){
  stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] });
  stream.getTracks().forEach(function(t){ pc.addTrack(t, stream); });
  pc.ontrack = function(e){ $('remote').srcObject = e.streams[0]; };
  pc.onicecandidate = function(e){ if(e.candidate) s.emit('ice', { to: peerPhone, candidate: e.candidate }); };
}
async function flushIce(){
  for(var i = 0; i < iceQueue.length; i++){ try{ await pc.addIceCandidate(iceQueue[i]); }catch(e){} }
  iceQueue = [];
}
async function call(){
  if(!$('to').value.trim()){ status('اكتب رقم الطرف التاني'); return; }
  peerPhone = $('to').value;
  try{ localStorage.setItem('lastTo', peerPhone); }catch(e){}
  try{
    await media();
    var offer = await pc.createOffer();
    await pc.setLocalDescription(offer);
    s.emit('call', { to: peerPhone, offer: offer });
    status('جاري الاتصال… بيرن عند الطرف التاني 📞');
    show('inCallBox');
  }catch(e){ status('اسمح باستخدام الميكروفون الأول'); cleanup(); }
}
s.on('incoming', function(d){
  pendingOffer = d.offer; peerPhone = d.from;
  $('ringText').textContent = 'مكالمة جاية من ' + (d.name || d.from) + ' 📞';
  show('ringBox'); status(''); startRing();
  if(navigator.vibrate) navigator.vibrate([400,200,400,200,400]);
});
async function accept(){
  stopRing();
  try{
    await media();
    await pc.setRemoteDescription(pendingOffer);
    await flushIce();
    var answer = await pc.createAnswer();
    await pc.setLocalDescription(answer);
    s.emit('answer', { to: peerPhone, answer: answer });
    show('inCallBox'); status('مكالمة جارية 🎙️');
  }catch(e){ status('اسمح باستخدام الميكروفون الأول'); }
}
function reject(){ stopRing(); s.emit('reject'); cleanup(); show('callBox'); status('رفضت المكالمة'); }
function hangup(){ s.emit('hangup'); cleanup(); show('callBox'); status('المكالمة انتهت'); }
s.on('answered', async function(d){
  if(!pc) return;
  await pc.setRemoteDescription(d.answer);
  await flushIce();
  status('مكالمة جارية 🎙️');
});
s.on('ice', async function(d){
  if(pc && pc.remoteDescription){ try{ await pc.addIceCandidate(d.candidate); }catch(e){} }
  else iceQueue.push(d.candidate);
});
s.on('ended', function(m){ stopRing(); cleanup(); show('callBox'); status(m); });
function cleanup(){
  stopRing();
  if(pc){ pc.close(); pc = null; }
  if(stream){ stream.getTracks().forEach(function(t){ t.stop(); }); stream = null; }
  pendingOffer = null; iceQueue = [];
}
</script></body></html>`;
