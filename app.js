// KONFIGIRASYON BIZNIS OU (METE VRÈ NIMEWO PA W LA)
const MON_NUMERO_NATCASH = "50930000000";
const MON_WHATSAPP = "50930000000";
const QR_CODE_URL = "https://qrserver.com:" + MON_NUMERO_NATCASH;
const SECRET_SALT = "AYITI_NS4_UEH_2026_GOLD";

// 1. ID APARÈY INIK ELÈV LA
let devId = localStorage.getItem('student_device_id');
if (!devId) {
    devId = "HT-" + Math.floor(1000 + Math.random() * 9000);
    localStorage.setItem('student_device_id', devId);
}

// Afiche enfòmasyon yo lè paj la chaje
window.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('dev-id-text')) document.getElementById('dev-id-text').innerText = devId;
    if (document.getElementById('nat-num-text')) document.getElementById('nat-num-text').innerText = MON_NUMERO_NATCASH;
    if (document.getElementById('qr-natcash')) document.getElementById('qr-natcash').src = QR_CODE_URL;
    loadProfile();
    refreshVipUi();
});

// 2. PWOFIL ELÈV LA (NON, LEKÒL, PWEN)
function loadProfile() {
    document.getElementById('user-name-display').innerText = localStorage.getItem('st_name') || "Elèv NS4";
    document.getElementById('user-school-display').innerText = localStorage.getItem('st_school') || "Lycée / Collège d'Haïti";
    document.getElementById('user-pts-display').innerText = localStorage.getItem('st_pts') || "0";
}

function editProfile() {
    const name = prompt("Antre Non ak Siyati w :", localStorage.getItem('st_name') || "");
    if (name) localStorage.setItem('st_name', name);
    const school = prompt("Antre Non Lekòl ou :", localStorage.getItem('st_school') || "");
    if (school) localStorage.setItem('st_school', school);
    loadProfile();
}

// 3. SISTÈM ABÒNMAN VIP NATCASH (100 GDS / 400 GDS)
function isVip() {
    const exp = localStorage.getItem('vip_expiry');
    return exp && (new Date().getTime() < parseInt(exp));
}

function refreshVipUi() {
    if (isVip()) {
        const pill = document.getElementById('vip-status-pill');
        if (pill) {
            pill.innerText = "Kont VIP Aktif ⭐ (" + devId + ")";
            pill.classList.add('active');
        }
        const ad = document.getElementById('ad-banner');
        if (ad) ad.style.display = 'none';
    }
}

function computeCode(id, plan) {
    const raw = id + "-" + plan + "-" + SECRET_SALT;
    let hash = 0;
    for (let i = 0; i < raw.length; i++) {
        hash = ((hash << 5) - hash) + raw.charCodeAt(i);
        hash |= 0;
    }
    const sig = Math.abs(hash).toString(36).toUpperCase().padStart(6, 'X').slice(0, 6);
    return plan + "-" + id.replace('HT-', '') + "-" + sig;
}

function checkVipCode() {
    const code = document.getElementById('vip-input').value.trim().toUpperCase();
    let days = 0;
    if (code === computeCode(devId, "M1")) days = 30;
    else if (code === computeCode(devId, "Y1")) days = 365;

    if (days > 0) {
        localStorage.setItem('vip_expiry', new Date().getTime() + (days * 86400000));
        alert("🎉 Felisitasyon ! Kont VIP ou aktive pou " + days + " jou !");
        refreshVipUi();
    } else {
        alert("❌ Kòd sa a pa bon pou aparèy " + devId);
    }
}

function copyNat() {
    navigator.clipboard.writeText(MON_NUMERO_NATCASH);
    alert("Nimewo Natcash kopye : " + MON_NUMERO_NATCASH);
}

function sendWaProof() {
    const msg = encodeURIComponent("Bonjou ! Mwen fèk peye pa Natcash pou Bac & UEH Prep.\nID Aparèy : " + devId + "\nMen prèv peman an :");
    window.open("https://wa.me" + MON_WHATSAPP + "?text=" + msg, '_blank');
}
// 4. KONKOU UEH AK BOUS ETID
function openUehModal() {
    let html = `<p style="margin-bottom:10px;">Chwazi fakilte UEH ou vle prepare a :</p>
                <div style="background:#f8fafc; padding:10px; border-radius:8px; margin-bottom:8px; border-left:4px solid #0038a8;">
                    <strong>FMP (Medsin & Famasi) :</strong> Byoloji, Chimi, Fizik, Kilti Jeneral.
                </div>
                <div style="background:#f8fafc; padding:10px; border-radius:8px; margin-bottom:8px; border-left:4px solid #059669;">
                    <strong>FDS (Fakilte Syans) :</strong> Matematik, Fizik, Chimi.
                </div>
                <div style="background:#f8fafc; padding:10px; border-radius:8px; margin-bottom:10px; border-left:4px solid #d21034;">
                    <strong>FDSE (Dwa & Ekonomi) :</strong> Kilti Jeneral, Fransè, Matematik.
                </div>`;
    if (!isVip()) {
        html += `<button class="btn-blue" onclick="closeModal(); switchPage('page-vip', document.getElementById('nav-vip'))">🔒 Pase VIP (100 Gds) pou Egzamen Konkou UEH yo</button>`;
    } else {
        html += `<div style="background:#ecfdf5; color:#047857; padding:10px; border-radius:8px; font-weight:700;">✅ Aksè VIP Aktif : Tout sijè konkou UEH yo ouvè !</div>`;
    }
    showModal("🏛️ Concours Université (UEH)", html);
}

function openBoursesModal() {
    const shareMsg = encodeURIComponent("Dekouvri aplikasyon Bac & UEH Prep la (NS4, Konkou UEH, Bous) : " + window.location.href);
    const html = `<div style="background:#fffbeb; border:1px solid #f59e0b; padding:10px; border-radius:8px; margin-bottom:10px;">
                    <strong>🎁 Pwogram Ambassadeur :</strong> Pataje app la ak 5 zanmi. Lè yo peye VIP 100 Gds, ou jwenn 1 mwa gratis !
                    <a href="https://wa.me{shareMsg}" target="_blank" style="display:block; background:#059669; color:white; text-align:center; padding:8px; border-radius:6px; text-decoration:none; font-weight:700; margin-top:6px;">📲 Pataje sou WhatsApp</a>
                  </div>
                  <div style="margin-bottom:8px;"><strong>🇨🇦 Bous Kanada & Lafrans :</strong> Pwogram 1er cycle (Lisans) pou bachelye ayisyen.</div>
                  <div><strong>🇭🇹 Bous Lokal Ayiti :</strong> Pwogram bous MENFP ak inivèsite prive yo.</div>`;
    showModal("🌍 Bourses & Ambassadeur", html);
}

// 5. QUIZ KWONOMETRE AK PWEN
const questions = [
    { q: "Ki otè ki ekri : « Je pense, donc je suis » ?", opts: ["Freud", "Descartes", "Rousseau"], a: 1 },
    { q: "Derive f(x) = ln(3x) se :", opts: ["1/x", "3/x", "1/3x"], a: 0 },
    { q: "Dat okipasyon amerikèn nan an Ayiti :", opts: ["1803", "1915", "1986"], a: 1 },
    { q: "Ane kreyasyon UEH :", opts: ["1944", "1804", "1987"], a: 0 },
    { q: "Inite entènasyonal fòs nan Fizik :", opts: ["Joule", "Newton", "Watt"], a: 1 }
];
let qIdx = 0, qScore = 0, timerInt, timeLeft = 120;

function startQuiz() {
    qIdx = 0; qScore = 0; timeLeft = 120;
    document.getElementById('quiz-start').style.display = 'none';
    document.getElementById('quiz-box').style.display = 'block';
    clearInterval(timerInt);
    timerInt = setInterval(() => {
        timeLeft--;
        let m = Math.floor(timeLeft / 60), s = timeLeft % 60;
        document.getElementById('quiz-timer').innerText = "0" + m + ":" + (s < 10 ? "0" : "") + s;
        if (timeLeft <= 0) { clearInterval(timerInt); alert("Tan an fini !"); }
    }, 1000);
    renderQ();
}

function renderQ() {
    const item = questions[qIdx];
    document.getElementById('q-progress').innerText = "Kesyon " + (qIdx + 1) + " / " + questions.length;
    document.getElementById('q-text').innerText = item.q;
    document.getElementById('q-fb').style.display = 'none';
    document.getElementById('q-next').style.display = 'none';
    const div = document.getElementById('q-opts');
    div.innerHTML = "";
    item.opts.forEach((o, i) => {
        div.innerHTML += `<button onclick="ansQ(${i})" style="width:100%; text-align:left; padding:10px; margin-bottom:6px; border:1px solid #cbd5e1; border-radius:8px; background:#f8fafc; font-weight:700; cursor:pointer;">${o}</button>`;
    });
}

function ansQ(i) {
    const item = questions[qIdx];
    const fb = document.getElementById('q-fb');
    fb.style.display = 'block';
    if (i === item.a) {
        qScore++;
        fb.style.background = "#dcfce7"; fb.style.color = "#166534"; fb.innerText = "✅ Bon repons ! (+20 pts)";
        let pts = parseInt(localStorage.getItem('st_pts') || "0") + 20;
        localStorage.setItem('st_pts', pts);
        loadProfile();
    } else {
        fb.style.background = "#fee2e2"; fb.style.color = "#991b1b"; fb.innerText = "❌ Move repons ! Bon repons lan se : " + item.opts[item.a];
    }
    document.getElementById('q-next').style.display = 'block';
}

function nextQ() {
    qIdx++;
    if (qIdx < questions.length) renderQ();
    else {
        clearInterval(timerInt);
        alert("🎉 Quiz fini ! Ou fè " + qScore + "/" + questions.length);
        document.getElementById('quiz-start').style.display = 'block';
        document.getElementById('quiz-box').style.display = 'none';
    }
}

// 6. KALKILATRIS MWAYÈN BAC
function calcBac() {
    const tot = (parseFloat(document.getElementById('n1').value)||0) + (parseFloat(document.getElementById('n2').value)||0) + (parseFloat(document.getElementById('n3').value)||0) + (parseFloat(document.getElementById('n4').value)||0);
    const r = document.getElementById('bac-res');
    r.style.display = 'block';
    if (tot >= 500) { r.style.background = "#dcfce7"; r.style.color = "#166534"; r.innerText = "🎉 Total : " + tot + "/1000 — OU ADMIS !"; }
    else { r.style.background = "#fef3c7"; r.style.color = "#92400e"; r.innerText = "⚠️ Total : " + tot + "/1000 — Ou manke " + (500-tot) + " pwen."; }
}

// 7. NAVIGASYON & FENÈT POPUP + OFFLINE
function switchPage(pageId, btn) {
    document.querySelectorAll('.tab-page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    if (btn) btn.classList.add('active');
}

function showModal(title, bodyHtml) {
    document.getElementById('modal-title').innerText = title;
    document.getElementById('modal-body').innerHTML = bodyHtml;
    document.getElementById('info-modal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('info-modal').style.display = 'none';
}

if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js');
                                                   }
