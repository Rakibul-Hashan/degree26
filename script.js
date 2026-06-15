
// ═══════════════════════════════
// DATA
// ═══════════════════════════════
const COLLEGES = [
  {code:"0101",name:"সরকারি প্রফুল্ল চন্দ্র কলেজ, বাগেরহাট",district:"বাগেরহাট",division:"খুলনা"},
  {code:"0201",name:"সাতক্ষীরা সরকারি কলেজ",district:"সাতক্ষীরা",division:"খুলনা"},
  {code:"0322",name:"সরকারি ব্রজলাল কলেজ, খুলনা",district:"খুলনা",division:"খুলনা"},
  {code:"0501",name:"সরকারি মাইকেল মধুসূদন কলেজ, যশোর",district:"যশোর",division:"খুলনা"},
  {code:"1001",name:"কুষ্টিয়া সরকারি কলেজ, কুষ্টিয়া",district:"কুষ্টিয়া",division:"খুলনা"},
  {code:"1101",name:"সরকারি ব্রজমোহন কলেজ, বরিশাল",district:"বরিশাল",division:"বরিশাল"},
  {code:"1201",name:"সরকারি সোহরাওয়ার্দী কলেজ, পিরোজপুর",district:"পিরোজপুর",division:"বরিশাল"},
  {code:"1401",name:"ভোলা সরকারি কলেজ",district:"ভোলা",division:"বরিশাল"},
  {code:"1501",name:"পটুয়াখালী সরকারি কলেজ, পটুয়াখালী",district:"পটুয়াখালী",division:"বরিশাল"},
  {code:"1601",name:"বরগুনা সরকারি কলেজ, বরগুনা",district:"বরগুনা",division:"বরিশাল"},
  {code:"1701",name:"সরকারি মুরারিচাঁদ কলেজ, সিলেট",district:"সিলেট",division:"সিলেট"},
  {code:"2001",name:"মৌলভীবাজার সরকারি কলেজ",district:"মৌলভীবাজার",division:"সিলেট"},
  {code:"2101",name:"সরকারি এডওয়ার্ড কলেজ, পাবনা",district:"পাবনা",division:"রাজশাহী"},
  {code:"2201",name:"সিরাজগঞ্জ সরকারি কলেজ, সিরাজগঞ্জ",district:"সিরাজগঞ্জ",division:"রাজশাহী"},
  {code:"2401",name:"নওগাঁ সরকারি কলেজ, নওগাঁ",district:"নওগাঁ",division:"রাজশাহী"},
  {code:"2501",name:"রাজশাহী কলেজ, রাজশাহী",district:"রাজশাহী",division:"রাজশাহী"},
  {code:"2701",name:"সরকারি আজিজুল হক কলেজ, বগুড়া",district:"বগুড়া",division:"রাজশাহী"},
  {code:"2906",name:"হাতীবান্ধা আলিমউদ্দিন কলেজ, লালমনিরহাট",district:"লালমনিরহাট",division:"রংপুর"},
  {code:"3001",name:"কুড়িগ্রাম সরকারি কলেজ",district:"কুড়িগ্রাম",division:"রংপুর"},
  {code:"3101",name:"নীলফামারী সরকারি কলেজ, নীলফামারী",district:"নীলফামারী",division:"রংপুর"},
  {code:"3201",name:"কারমাইকেল কলেজ, রংপুর",district:"রংপুর",division:"রংপুর"},
  {code:"3401",name:"দিনাজপুর সরকারি কলেজ, দিনাজপুর",district:"দিনাজপুর",division:"রংপুর"},
  {code:"3701",name:"ভিক্টোরিয়া সরকারি কলেজ, কুমিল্লা",district:"কুমিল্লা",division:"চট্টগ্রাম"},
  {code:"3801",name:"ব্রাহ্মণবাড়িয়া সরকারি কলেজ",district:"ব্রাহ্মণবাড়িয়া",division:"চট্টগ্রাম"},
  {code:"3901",name:"চাঁদপুর সরকারি কলেজ, চাঁদপুর",district:"চাঁদপুর",division:"চট্টগ্রাম"},
  {code:"4001",name:"লক্ষ্মীপুর সরকারি কলেজ, লক্ষ্মীপুর",district:"লক্ষ্মীপুর",division:"চট্টগ্রাম"},
  {code:"4101",name:"ফেনী সরকারি কলেজ, ফেনী",district:"ফেনী",division:"চট্টগ্রাম"},
  {code:"4201",name:"নোয়াখালী সরকারি কলেজ, নোয়াখালী",district:"নোয়াখালী",division:"চট্টগ্রাম"},
  {code:"4301",name:"চট্টগ্রাম কলেজ, চট্টগ্রাম",district:"চট্টগ্রাম",division:"চট্টগ্রাম"},
  {code:"4305",name:"হাজী মুহাম্মদ মহসীন কলেজ, চট্টগ্রাম",district:"চট্টগ্রাম",division:"চট্টগ্রাম"},
  {code:"4306",name:"চট্টগ্রাম কমার্স কলেজ, চট্টগ্রাম",district:"চট্টগ্রাম",division:"চট্টগ্রাম"},
  {code:"4407",name:"কক্সবাজার সিটি কলেজ",district:"কক্সবাজার",division:"চট্টগ্রাম"},
  {code:"4501",name:"বান্দরবান সরকারি কলেজ, বান্দরবান",district:"বান্দরবান",division:"চট্টগ্রাম"},
  {code:"4601",name:"রাঙামাটি সরকারি কলেজ, রাঙামাটি",district:"রাঙামাটি",division:"চট্টগ্রাম"},
  {code:"4801",name:"নেত্রকোনা সরকারি কলেজ, নেত্রকোনা",district:"নেত্রকোনা",division:"ময়মনসিংহ"},
  {code:"4901",name:"গুরুদয়াল সরকারি কলেজ, কিশোরগঞ্জ",district:"কিশোরগঞ্জ",division:"ময়মনসিংহ"},
  {code:"5001",name:"সরকারি আশেক মাহমুদ কলেজ, জামালপুর",district:"জামালপুর",division:"ময়মনসিংহ"},
  {code:"5101",name:"শেরপুর সরকারি কলেজ, শেরপুর",district:"শেরপুর",division:"ময়মনসিংহ"},
  {code:"5201",name:"আনন্দমোহন কলেজ, ময়মনসিংহ",district:"ময়মনসিংহ",division:"ময়মনসিংহ"},
  {code:"5301",name:"সরকারি সা'দত কলেজ, টাঙ্গাইল",district:"টাঙ্গাইল",division:"ঢাকা"},
  {code:"5401",name:"নরসিংদী সরকারি কলেজ, নরসিংদী",district:"নরসিংদী",division:"ঢাকা"},
  {code:"5501",name:"ভাওয়াল বদরে আলম সরকারি কলেজ, গাজীপুর",district:"গাজীপুর",division:"ঢাকা"},
  {code:"5511",name:"টঙ্গী সরকারি কলেজ, গাজীপুর",district:"গাজীপুর",division:"ঢাকা"},
  {code:"5601",name:"সরকারি তোলারাম কলেজ, নারায়ণগঞ্জ",district:"নারায়ণগঞ্জ",division:"ঢাকা"},
  {code:"5801",name:"সরকারি দেবেন্দ্র কলেজ, মানিকগঞ্জ",district:"মানিকগঞ্জ",division:"ঢাকা"},
  {code:"5912",name:"ডা. আবুল হোসেন কলেজ, রাজবাড়ী",district:"রাজবাড়ী",division:"ঢাকা"},
  {code:"6001",name:"সরকারি রাজেন্দ্র কলেজ, ফরিদপুর",district:"ফরিদপুর",division:"ঢাকা"},
  {code:"6101",name:"সরকারি বঙ্গবন্ধু কলেজ, গোপালগঞ্জ",district:"গোপালগঞ্জ",division:"ঢাকা"},
  {code:"6209",name:"শামসুর রহমান কলেজ, গোসাইরহাট, শরীয়তপুর",district:"শরীয়তপুর",division:"ঢাকা"},
  {code:"6301",name:"মাদারীপুর সরকারি কলেজ, মাদারীপুর",district:"মাদারীপুর",division:"ঢাকা"},
  {code:"6410",name:"নিউ মডেল ডিগ্রী কলেজ, ঢাকা",district:"ঢাকা",division:"ঢাকা"},
  {code:"6416",name:"সিদ্ধেশ্বরী কলেজ, ঢাকা",district:"ঢাকা",division:"ঢাকা"},
  {code:"6422",name:"তেজগাঁও কলেজ, ঢাকা",district:"ঢাকা",division:"ঢাকা"},
  {code:"6425",name:"শেখ বোরহানুদ্দিন কলেজ, ঢাকা",district:"ঢাকা",division:"ঢাকা"},
  {code:"6439",name:"আবুজর গিফারী কলেজ, ঢাকা",district:"ঢাকা",division:"ঢাকা"},
  {code:"6447",name:"লালমাটিয়া মহিলা কলেজ, ঢাকা",district:"ঢাকা",division:"ঢাকা"},
  {code:"6458",name:"মোহাম্মদপুর কেন্দ্রীয় কলেজ, ঢাকা",district:"ঢাকা",division:"ঢাকা"},
  {code:"6459",name:"হাবীবুল্লাহ বাহার কলেজ, ঢাকা",district:"ঢাকা",division:"ঢাকা"},
  {code:"6486",name:"আলহাজ্ব মকবুল হোসেন কলেজ, ঢাকা",district:"ঢাকা",division:"ঢাকা"},
  {code:"4806",name:"নওগাঁ সরকারি কলেজ, নওগাঁ",district:"নওগাঁ",division:"রাজশাহী"},
];

const DOC_ITEMS = [
  {id:"dc1", text:"পাসপোর্ট সাইজ রঙিন ছবি (120×150px, JPG, সর্বোচ্চ 50KB)"},
  {id:"dc2", text:"স্নাতক পাস পরীক্ষার সত্যায়িত নম্বরপত্র/মার্কশিট"},
  {id:"dc3", text:"রেজিস্ট্রেশন কার্ডের সত্যায়িত ফটোকপি"},
  {id:"dc4", text:"অঙ্গীকারনামা (স্বাক্ষরিত, সত্যায়িত কপি + স্ক্যান করা কপি)"},
  {id:"dc5", text:"প্রিন্টেড আবেদন ফর্ম (A4 সাইজ, তারিখসহ স্বাক্ষর করা)"},
  {id:"dc6", text:"আবেদন ফি ১,০০০৳ ও রেজিস্ট্রেশন ফি ১,৬২০৳ প্রস্তুত"},
  {id:"dc7", text:"সক্রিয় মোবাইল নম্বর (OTP গ্রহণের জন্য)"},
  {id:"dc8", text:"রোল নম্বর ও PIN কোড নোট করা (সাবমিটের পর)"},
];

const STORAGE = 'nu_guide_2024';

// ═══════════════════════════════
// TABS
// ═══════════════════════════════
function showPage(id, btn) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');
  btn.classList.add('active');
  if (id === 'colleges') renderColleges(COLLEGES);
  if (id === 'tools') { startCountdown(); loadNotes(); }
}

// ═══════════════════════════════
// CARD TOGGLE
// ═══════════════════════════════
function toggleCard(hd) {
  const body = hd.nextElementSibling;
  const ch = hd.querySelector('.chevron');
  body.classList.toggle('hidden');
  ch.style.transform = body.classList.contains('hidden') ? 'rotate(-90deg)' : '';
}

// ═══════════════════════════════
// STEPS / PROGRESS
// ═══════════════════════════════
function getState() { try { return JSON.parse(localStorage.getItem(STORAGE) || '{}'); } catch { return {}; } }
function setState(s) { try { localStorage.setItem(STORAGE, JSON.stringify(s)); } catch {} }

function toggleStep(el) {
  const item = el.closest('.step');
  const id = item.dataset.id;
  el.classList.toggle('done');
  item.classList.toggle('done', el.classList.contains('done'));
  const s = getState(); s[id] = el.classList.contains('done'); setState(s);
  updateProgress();
}

function updateProgress() {
  const all = document.querySelectorAll('.chk');
  const done = document.querySelectorAll('.chk.done');
  const pct = all.length ? Math.round((done.length / all.length) * 100) : 0;
  document.getElementById('progFill').style.width = pct + '%';
  document.getElementById('progTxt').textContent = `${done.length}/${all.length} ধাপ সম্পন্ন (${pct}%)`;
}

function resetAll() {
  if (!confirm('সব চেকমার্ক মুছে ফেলবেন?')) return;
  document.querySelectorAll('.chk.done').forEach(el => {
    el.classList.remove('done');
    el.closest('.step').classList.remove('done');
  });
  setState({}); updateProgress();
}

function loadSteps() {
  const s = getState();
  document.querySelectorAll('.step[data-id]').forEach(item => {
    if (s[item.dataset.id]) {
      item.querySelector('.chk').classList.add('done');
      item.classList.add('done');
    }
  });
  updateProgress();
}

// ═══════════════════════════════
// TOOLS
// ═══════════════════════════════
function openTool(id) {
  document.querySelectorAll('.tool-panel').forEach(p => p.classList.remove('open'));
  document.getElementById(id).classList.add('open');
  document.getElementById(id).scrollIntoView({behavior:'smooth', block:'start'});
  if (id === 'deadline-tool') startCountdown();
  if (id === 'checklist-tool') renderDocChecklist();
  if (id === 'notes-tool') loadNotes();
}
function closeTool(id) { document.getElementById(id).classList.remove('open'); }

// ═══════════════════════════════
// PHOTO TOOL
// ═══════════════════════════════
let originalFile = null;

function handlePhotoUpload(input) {
  const file = input.files[0];
  if (!file) return;
  processPhoto(file);
}
function handlePhotoDrop(e) {
  e.preventDefault();
  document.getElementById('photoDrop').classList.remove('drag');
  const file = e.dataTransfer.files[0];
  if (file && file.type.startsWith('image/')) processPhoto(file);
}
function processPhoto(file) {
  originalFile = file;
  const reader = new FileReader();
  reader.onload = function(ev) {
    const img = new Image();
    img.onload = function() {
      document.getElementById('origImg').src = ev.target.result;
      const kb = (file.size / 1024).toFixed(1);
      document.getElementById('origInfo').textContent = `আসল: ${img.width}×${img.height}px · ${kb}KB`;
      document.getElementById('photoPreview').style.display = 'flex';
      document.getElementById('photoActions').style.display = 'block';
      renderResized(img);
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}
function renderResized(img) {
  const canvas = document.getElementById('outputCanvas');
  const ctx = canvas.getContext('2d');
  canvas.width = 120; canvas.height = 150;
  ctx.drawImage(img, 0, 0, 120, 150);
  updateFileSizeInfo();
}
function updateQuality(val) {
  document.getElementById('qVal').textContent = val;
  updateFileSizeInfo();
}
function updateFileSizeInfo() {
  const canvas = document.getElementById('outputCanvas');
  const q = parseInt(document.getElementById('qualitySlider').value) / 100;
  const dataURL = canvas.toDataURL('image/jpeg', q);
  const bytes = Math.round((dataURL.length - 22) * 3 / 4);
  const kb = (bytes / 1024).toFixed(1);
  const el = document.getElementById('fileSizeInfo');
  el.innerHTML = `আনুমানিক ফাইল সাইজ: <strong>${kb}KB</strong> ${parseFloat(kb) > 50 ? '⚠️ <span style="color:var(--r1)">50KB-এর বেশি! Quality কমান।</span>' : '✅ <span style="color:var(--g3)">ঠিক আছে!</span>'}`;
}
function downloadPhoto() {
  const canvas = document.getElementById('outputCanvas');
  const q = parseInt(document.getElementById('qualitySlider').value) / 100;
  const link = document.createElement('a');
  link.download = 'nu_admission_photo_120x150.jpg';
  link.href = canvas.toDataURL('image/jpeg', q);
  link.click();
  const note = document.getElementById('downloadNote');
  note.style.display = 'flex';
  setTimeout(() => note.style.display = 'none', 4000);
}

// ═══════════════════════════════
// ELIGIBILITY TOOL
// ═══════════════════════════════
function checkEligibility() {
  const method = document.getElementById('examMethod').value;
  document.getElementById('eligTraditional').style.display = method === 'traditional' ? 'block' : 'none';
  document.getElementById('eligCredit').style.display = method === 'credit' ? 'block' : 'none';

  const year = document.getElementById('passYear').value;
  const course = document.getElementById('courseType').value;
  const res = document.getElementById('eligResult');
  if (!method || !year || !course) { res.innerHTML = ''; return; }

  const checks = [];
  let eligible = true;

  // Year check
  const y = parseInt(year);
  if (y >= 2015 && y <= 2023) checks.push({ok:true, text:`পাসের সন ${year} — সঠিক পরিসরে (২০১৫–২০২৩) ✅`});
  else { checks.push({ok:false, text:`পাসের সন ${year} — বাইরে (শুধু ২০১৫–২০২৩ গ্রহণযোগ্য) ❌`}); eligible = false; }

  // Course check
  if (course === '4yr') {
    checks.push({ok:false, text:'চার বছর মেয়াদী সম্মান (Honours) ডিগ্রি — সরাসরি প্রিলিমিনারি প্রোগ্রামে আবেদন করা যাবে না। তবে Certificate Course করলে পারবেন। ❌'});
    eligible = false;
  } else {
    checks.push({ok:true, text:`${course === '3yr' ? 'তিন বছর মেয়াদী স্নাতক (পাস)' : 'সার্টিফিকেট কোর্স'} — গ্রহণযোগ্য ✅`});
  }

  if (method === 'traditional') {
    const overall = parseFloat(document.getElementById('pctOverall').value);
    const subj = parseFloat(document.getElementById('pctSubject').value);
    if (!isNaN(overall)) {
      if (overall >= 45) checks.push({ok:true, text:`সামগ্রিক নম্বর ${overall}% — ন্যূনতম ৪৫% পূরণ হয়েছে ✅`});
      else { checks.push({ok:false, text:`সামগ্রিক নম্বর ${overall}% — ৪৫% প্রয়োজন ❌`}); eligible = false; }
    }
    if (!isNaN(subj)) {
      if (subj >= 40) checks.push({ok:true, text:`নির্বাচিত বিষয়ে ${subj}% — ৪০% এর বেশি ✅`});
      else { checks.push({ok:false, text:`নির্বাচিত বিষয়ে ${subj}% — ৪০% প্রয়োজন ❌`}); eligible = false; }
    }
  }
  if (method === 'credit') {
    const cgpa = parseFloat(document.getElementById('cgpaOverall').value);
    const gpa = parseFloat(document.getElementById('gpaSubject').value);
    if (!isNaN(cgpa)) {
      if (cgpa >= 2.25) checks.push({ok:true, text:`সামগ্রিক সিজিপিএ ${cgpa} — ন্যূনতম ২.২৫ পূরণ ✅`});
      else { checks.push({ok:false, text:`সামগ্রিক সিজিপিএ ${cgpa} — ২.২৫ প্রয়োজন ❌`}); eligible = false; }
    }
    if (!isNaN(gpa)) {
      if (gpa >= 2.0) checks.push({ok:true, text:`বিষয়ভিত্তিক জিপিএ ${gpa} — ন্যূনতম ২.০ পূরণ ✅`});
      else { checks.push({ok:false, text:`বিষয়ভিত্তিক জিপিএ ${gpa} — ২.০ প্রয়োজন ❌`}); eligible = false; }
    }
  }

  const listHTML = checks.map(c => `<div class="elig-check"><span class="elig-ico">${c.ok ? '✅' : '❌'}</span><span>${c.text}</span></div>`).join('');
  const verdict = eligible
    ? `<div class="result-box"><strong style="font-size:16px;color:var(--g3)">🎉 আপনি আবেদন করতে পারবেন!</strong><br>সব শর্ত পূরণ হয়েছে।</div>`
    : `<div class="result-box err"><strong style="font-size:15px;">❌ আবেদনের যোগ্যতা নেই</strong><br>উপরের শর্তগুলো দেখুন।</div>`;
  res.innerHTML = `<div style="border:1.5px solid var(--bd);border-radius:9px;padding:12px;margin-bottom:10px;">${listHTML}</div>${verdict}`;
}

// ═══════════════════════════════
// COUNTDOWN
// ═══════════════════════════════
function startCountdown() {
  updateCountdown();
  setInterval(updateCountdown, 1000);
}
function updateCountdown() {
  const target = new Date('2026-06-30T23:59:59');
  const now = new Date();
  const diff = target - now;
  const el = document.getElementById('countdownDisplay');
  if (!el) return;
  if (diff <= 0) { el.innerHTML = '<div style="grid-column:1/-1;text-align:center;color:var(--r1);font-weight:700;font-size:18px;">আবেদনের সময়সীমা শেষ হয়েছে।</div>'; return; }
  const days = Math.floor(diff / 86400000);
  const hrs = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);
  const boxes = [
    {v:days, l:'দিন'}, {v:hrs, l:'ঘণ্টা'}, {v:mins, l:'মিনিট'}, {v:secs, l:'সেকেন্ড'}
  ];
  el.innerHTML = boxes.map(b => `<div style="background:var(--g1);color:#fff;border-radius:10px;padding:14px;text-align:center;">
    <div style="font-size:28px;font-weight:800;font-family:'Inter',sans-serif;">${String(b.v).padStart(2,'0')}</div>
    <div style="font-size:11px;opacity:.8;margin-top:2px;">${b.l}</div>
  </div>`).join('');

  const milestones = [
    {id:'s1', date: new Date('2026-06-15')},
    {id:'s2', date: new Date('2026-06-30T23:59:59')},
    {id:'s3', date: new Date('2026-07-01T23:59:59')},
    {id:'s4', date: new Date('2026-07-02T23:59:59')},
    {id:'s5', date: new Date('2026-07-09T23:59:59')},
    {id:'s6', date: new Date('2026-07-26T23:59:59')},
  ];
  milestones.forEach(m => {
    const el2 = document.getElementById(m.id);
    if (!el2) return;
    if (now > m.date) el2.innerHTML = '<span style="color:var(--mute);font-size:12px;">✓ পার হয়েছে</span>';
    else {
      const d = Math.ceil((m.date - now) / 86400000);
      el2.innerHTML = `<span style="color:var(--r1);font-size:12px;font-weight:700;">${d} দিন বাকি</span>`;
    }
  });
}

// ═══════════════════════════════
// DOC CHECKLIST
// ═══════════════════════════════
function renderDocChecklist() {
  const state = getState();
  const el = document.getElementById('docChecklist');
  el.innerHTML = DOC_ITEMS.map(item => {
    const checked = state['doc_'+item.id] ? 'done' : '';
    const tick = checked ? 'done' : '';
    return `<div class="step" data-id="doc_${item.id}">
      <div class="chk ${tick}" onclick="toggleStep(this)"></div>
      <div class="step-c"><div class="step-t">${item.text}</div></div>
    </div>`;
  }).join('');
  const s = getState();
  document.querySelectorAll('#docChecklist .step[data-id]').forEach(item => {
    if (s[item.dataset.id]) { item.querySelector('.chk').classList.add('done'); item.classList.add('done'); }
  });
  checkDocResult();
}
function checkDocResult() {
  const total = DOC_ITEMS.length;
  const done = document.querySelectorAll('#docChecklist .chk.done').length;
  const res = document.getElementById('docResult');
  if (!res) return;
  if (done === total) res.innerHTML = '<div class="result-box"><strong>✅ সব ডকুমেন্ট প্রস্তুত!</strong> এখন কলেজে যেতে পারবেন।</div>';
  else res.innerHTML = `<div class="result-box warn"><strong>⚠️ ${total - done}টি আইটেম বাকি আছে।</strong> কলেজে যাওয়ার আগে সব নিশ্চিত করুন।</div>`;
}

// ═══════════════════════════════
// COLLEGES SEARCH
// ═══════════════════════════════
function searchColleges() {
  const q = document.getElementById('collegeSearch').value.toLowerCase();
  const div = document.getElementById('divisionFilter').value;
  const filtered = COLLEGES.filter(c =>
    (c.name.toLowerCase().includes(q) || c.code.includes(q) || c.district.toLowerCase().includes(q)) &&
    (div === '' || c.division === div)
  );
  document.getElementById('collegeCount').textContent = `${filtered.length}টি কলেজ পাওয়া গেছে`;
  renderColleges(filtered);
}
function renderColleges(list) {
  const el = document.getElementById('collegeResult');
  if (!el) return;
  if (list.length === 0) { el.innerHTML = '<div class="alert ai"><div class="alert-ico">🔍</div><div>কোনো কলেজ পাওয়া যায়নি। অন্য কীওয়ার্ড চেষ্টা করুন।</div></div>'; return; }
  el.innerHTML = list.map(c => `
    <div class="c-card" onclick="selectCollege('${c.code}','${c.name}')">
      <div class="c-code">কোড: ${c.code}</div>
      <div class="c-name">${c.name}</div>
      <div class="c-dist">📍 ${c.district} · ${c.division} বিভাগ</div>
    </div>`).join('');
  document.getElementById('collegeCount').textContent = `${list.length}টি কলেজ পাওয়া গেছে`;
}
function selectCollege(code, name) {
  const s = getState(); s.selectedCollege = {code, name}; setState(s);
  const ni = document.getElementById('n_college');
  if (ni) { ni.value = `${name} (কোড: ${code})`; saveNotes(); }
  alert(`✅ কলেজ নির্বাচিত হয়েছে:\n${name} (কোড: ${code})\n\nএই তথ্য নোটপ্যাডে সেভ হয়েছে।`);
}

// ═══════════════════════════════
// NOTES
// ═══════════════════════════════
const NOTE_FIELDS = ['n_roll','n_reg','n_mobile','n_formroll','n_pin','n_college','n_subject','n_extra'];
function saveNotes() {
  const data = {};
  NOTE_FIELDS.forEach(id => { const el = document.getElementById(id); if (el) data[id] = el.value; });
  try { localStorage.setItem('nu_notes_2024', JSON.stringify(data)); } catch {}
}
function loadNotes() {
  try {
    const data = JSON.parse(localStorage.getItem('nu_notes_2024') || '{}');
    NOTE_FIELDS.forEach(id => { const el = document.getElementById(id); if (el && data[id]) el.value = data[id]; });
  } catch {}
}
function clearNotes() {
  if (!confirm('সব নোট মুছে ফেলবেন?')) return;
  NOTE_FIELDS.forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  try { localStorage.removeItem('nu_notes_2024'); } catch {}
}
function printNotes() {
  const lines = [
    ['রোল নম্বর', document.getElementById('n_roll')?.value],
    ['রেজিস্ট্রেশন নম্বর', document.getElementById('n_reg')?.value],
    ['মোবাইল নম্বর', document.getElementById('n_mobile')?.value],
    ['আবেদন রোল নম্বর', document.getElementById('n_formroll')?.value],
    ['PIN কোড', document.getElementById('n_pin')?.value],
    ['কলেজ', document.getElementById('n_college')?.value],
    ['বিষয়', document.getElementById('n_subject')?.value],
    ['অতিরিক্ত নোট', document.getElementById('n_extra')?.value],
  ].filter(r => r[1]).map(r => `<tr><td style="padding:8px 12px;border-bottom:1px solid #ddd;font-weight:700;width:200px;">${r[0]}</td><td style="padding:8px 12px;border-bottom:1px solid #ddd;">${r[1]}</td></tr>`).join('');
  const w = window.open('', '_blank');
  w.document.write(`<html><head><title>NU ভর্তি তথ্য</title><style>body{font-family:sans-serif;padding:20px;}h2{color:#0a3d2b;}table{border-collapse:collapse;width:100%;}</style></head><body><h2>NU প্রিলিমিনারি টু মাস্টার্স ভর্তি তথ্য ২০২৩–২৪</h2><table>${lines}</table></body></html>`);
  w.print();
}

// ═══════════════════════════════
// INIT
// ═══════════════════════════════
window.addEventListener('DOMContentLoaded', () => {
  loadSteps();
  renderColleges(COLLEGES);
  document.getElementById('collegeCount').textContent = `${COLLEGES.length}টি কলেজ পাওয়া গেছে`;
  startCountdown();

  // Image re-render on quality change
  document.getElementById('qualitySlider').addEventListener('input', function() {
    document.getElementById('qVal').textContent = this.value;
    if (originalFile) {
      const reader = new FileReader();
      reader.onload = ev => {
        const img = new Image();
        img.onload = () => renderResized(img);
        img.src = ev.target.result;
      };
      reader.readAsDataURL(originalFile);
    }
    updateFileSizeInfo();
  });
});
