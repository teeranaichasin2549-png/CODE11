let currentLang = 'th';
let currentPhishRound = 0;
let currentStage = 0; 
let gameLevel = 1;
let gameTimer = null;
let timeLeft = 50; 
let correctAnswer = "";
let selectedDevice = null;
let totalMistakes = 0; // เพิ่มตัวแปรเก็บจำนวนครั้งที่พลาด

const symbols = ["🔒", "🛡️", "🔑", "🆔", "💻", "🛰️", "⚙️", "🔋"];
const colorData = [
    {n: "RED", v: "#ff4444"}, {n: "BLUE", v: "#33b5e5"}, 
    {n: "GREEN", v: "#00C851"}, {n: "DARKGREEN", v: "#007d7d"}
];

const trans = {
    th: {
        label: "ฉลาดใช้สื่อ",
        s0Title: "เตรียมพร้อมเริ่มภารกิจ?", s0Desc: "โปรดเลือกอุปกรณ์ที่คุณใช้งานเพื่อประสิทธิภาพสูงสุด",
        optPhone: "สมาร์ทโฟน", optIpad: "ไอแพด / แท็บเล็ต",
        s1Title: "วินิจฉัยลิงก์", s1Desc: "วิเคราะห์ URL ด้านล่าง: ตอบถูก 3 ครั้งเพื่อผ่านด่าน (ระบบจำลอง)",
        round: "ด่านที่ ", real: "ของจริง", phish: "ของปลอม",
        passTitle: "สถาปนิกปัญญาประดิษฐ์", passDesc: "สร้างรหัสผ่านระดับ Elite",
        s3Title: "แจ้งเตือนระบบ", warningMsg: "รหัสผ่านคุณยังปลอดภัยไม่เพียงพอ ต้องใช้ตรรกะระดับสูงในการอัปเกรด",
        s2faTitle: "เกราะป้องกัน 2 ชั้น (2FA)",
        s2faDesc: "ความปลอดภัยขั้นสูง: ผ่านบททดสอบ 3 ระดับเพื่อยืนยันตัวตน (ห้ามพลาด!)",
        levelLabel: "ระดับ", timeout: "หมดเวลา!", denied: "ถูกปฏิเสธ!", restarting: "กำลังเริ่มใหม่...",
        instr1: "จดจำและกดสัญลักษณ์ให้ตรง:", 
        instr2: "เลือก 'สี' ของตัวอักษรด้านล่าง:", 
        instr3: "คำนวณรหัสผ่าน (คิดเลขเร็ว):",
        s5Title: "ภารกิจสำเร็จ", certTitle: "ฉลาดใช้สื่อ",
        passStatus: "ผ่านการทดสอบ",
        rankLabel: "ระดับของคุณ : ",
        ranks: ["อ่อนต่อโลก", "ไม่ถูกใครหลอกง่ายๆ", "รู้เท่าทันสื่อ", "เชี่ยวชาญสื่อ"],
        midl1t: "1. เข้าถึง (Access)", midl1d: "ปกป้องความเป็นส่วนตัวด้วยการสร้างรหัสผ่านที่ซับซ้อน (Cyber Architect)",
        midl2t: "2. วิเคราะห์ (Analyze)", midl2d: "แยกแยะลิงก์ปลอมและ Phishing (Link Diagnostic) เพื่อความปลอดภัย",
        midl3t: "3. สร้างสรรค์ (Create)", midl3d: "ฝึกทักษะการตอบสนองและตรรกะผ่านระบบยืนยันตัวตน (2FA Shield)",
        midl4t: "4. สะท้อนคิด (Reflect)", midl4d: "ตระหนักถึงความปลอดภัยไซเบอร์เพื่อการเป็นพลเมืองดิจิทัลที่มีคุณภาพ",
        st1Name: "ชั้นที่ 1: ขอบเขต", st1Desc: "ความยาวต้องอยู่ระหว่าง 12 ถึง 14 ตัวอักษรพอดี",
        st2Name: "ชั้นที่ 2: ตรรกะอักษรใหญ่", st2Desc: "มีตัวพิมพ์ใหญ่ 3 ตัว (ห้ามวางติดกัน และห้ามอยู่ตัวแรก)",
        st3Name: "ชั้นที่ 3: ระบบตัวเลข", st3Desc: "ต้องมีเลข 2, 0, 6 โดยห้ามวางตัวเลขใดๆ ติดกัน",
        st4Name: "ชั้นที่ 4: รหัส Cyber", st4Desc: "ต้องมีคำว่า 'Cyber' (ตัวพิมพ์ตามนี้เป๊ะๆ)",
        st5Name: "ชั้นที่ 5: สถาปัตยกรรมสัญลักษณ์", st5Desc: "มีสัญลักษณ์ 2 ชนิดที่ต่างกัน และต้องมี '@' อยู่ตรงกลางรหัส",
        st6Name: "ชั้นที่ 6: อัตลักษณ์ไม่ซ้ำ", st6Desc: "ห้ามมีตัวอักษรหรือตัวเลขใดๆ ซ้ำกันในรหัสทั้งหมด (Unique Only)",
        st7Name: "ชั้นที่ 7: จุดสิ้นสุด", st7Desc: "รหัสต้องลงท้ายด้วยสัญลักษณ์พิเศษ (! หรือ # เท่านั้น)",
        hackLabel: "การจำลอง BRUTE-FORCE", secure: "ปลอดภัยสูงสุด", idle: "สถานะว่าง", analyzing: "กำลังวิเคราะห์...",
        next1: "ขั้นตอนต่อไป", progressPrefix: "ด่านที่สำเร็จ: ",
        startBtn: "เข้าสู่ห้องปฏิบัติการ", realBtn: "ของจริง", phishBtn: "ของปลอม",
        upgradeBtn: "อัปเกรดความปลอดภัย", saveBtn: "บันทึกรูปภาพ", restartBtn: "เริ่มใหม่"
    },
    en: {
        label: "MEDIA LITERACY",
        s0Title: "READY TO START?", s0Desc: "Please select your device to optimize the experience.",
        optPhone: "Smartphone", optIpad: "iPad / Tablet",
        s1Title: "URL Diagnostic", s1Desc: "Analyze the URL: Correct 3 times in a row to pass.",
        round: "ROUND ", real: "REAL", phish: "PHISHING",
        passTitle: "Cyber Architect", passDesc: "Build your Elite layers.",
        s3Title: "System Alert", warningMsg: "Still not secure enough. Advanced logic required for upgrade.",
        s2faTitle: "2FA SHIELD",
        s2faDesc: "Advanced Security: Complete 3 mini-games to verify (No mistakes!).",
        levelLabel: "LEVEL", timeout: "TIMEOUT!", denied: "DENIED!", restarting: "RESTARTING...",
        instr1: "Remember & repeat the symbol:",
        instr2: "Select the 'COLOR' of the word below:",
        instr3: "Solve the code (Fast Math):",
        s5Title: "MISSION COMPLETE", certTitle: "MEDIA LITERACY",
        passStatus: "PASSED",
        rankLabel: "YOUR RANK : ",
        ranks: ["Digital Novice", "Cyber Aware", "Media Literate", "Media Expert"],
        midl1t: "1. Access", midl1d: "Protect privacy by building complex security (Cyber Architect).",
        midl2t: "2. Analyze", midl2d: "Identify fake links and phishing (Link Diagnostic).",
        midl3t: "3. Create", midl3d: "Develop digital skills and logic via authentication (2FA Shield).",
        midl4t: "4. Reflect", midl4d: "Value cybersecurity to become a quality digital citizen.",
        st1Name: "Step 1: Boundary", st1Desc: "Length must be exactly 12-14 characters.",
        st2Name: "Step 2: Uppercase Logic", st2Desc: "3 Uppercases (No consecutive, No first-char uppercase).",
        st3Name: "Step 3: Logic Protocol", st3Desc: "Must contain digits 2, 0, 6. NO digits can be side-by-side.",
        st4Name: "Step 4: Identity", st4Desc: "Must include 'Cyber' (Case Sensitive).",
        st5Name: "Step 5: Symbolism", st5Desc: "2 different symbols, '@' must be in the middle of the string.",
        st6Name: "Step 6: Unique", st6Desc: "No character or digit can repeat at all (Unique Only).",
        st7Name: "Step 7: Lockdown", st7Desc: "Must end with a special symbol (! or # only).",
        secure: "ENCRYPTED & SECURE", hackLabel: "BRUTE-FORCE SIMULATION", idle: "IDLE", analyzing: "ANALYZING...",
        next1: "NEXT STEP", progressPrefix: "Passed: ",
        startBtn: "ENTER LAB", realBtn: "REAL SITE", phishBtn: "PHISHING SITE",
        upgradeBtn: "UPGRADE SECURITY", saveBtn: "SAVE AS IMAGE", restartBtn: "RESTART"
    }
};

const rules = [
    { check: (v) => v.length >= 12 && v.length <= 14 },
    { check: (v) => (v.match(/[A-Z]/g) || []).length === 3 && !/^[A-Z]/.test(v) && !/[A-Z]{2,}/.test(v) },
    { check: (v) => v.includes('2') && v.includes('0') && v.includes('6') && !/\d{2,}/.test(v) },
    { check: (v) => v.includes('Cyber') },
    { check: (v) => (new Set(v.match(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/g) || [])).size >= 2 && v.indexOf('@') > 0 && v.indexOf('@') < v.length - 1 },
    { check: (v) => new Set(v.split('')).size === v.length },
    { check: (v) => /[!#]$/.test(v) }
];

function toggleLang() { 
    currentLang = document.getElementById('lang-toggle').checked ? 'en' : 'th'; 
    updateUI(); 
}

function selectDevice(type) {
    selectedDevice = type;
    const card = document.getElementById('main-card');
    document.getElementById('opt-phone').classList.remove('selected');
    document.getElementById('opt-ipad').classList.remove('selected');
    if(type === 'ipad') { card.style.maxWidth = '768px'; document.getElementById('opt-ipad').classList.add('selected'); } 
    else { card.style.maxWidth = '480px'; document.getElementById('opt-phone').classList.add('selected'); }
    document.getElementById('start-lab-btn').disabled = false;
}

function updateUI() {
    const t = trans[currentLang];
    document.getElementById('ui-label').innerText = t.label;
    document.getElementById('ui-s0-title').innerText = t.s0Title;
    document.getElementById('ui-s0-desc').innerText = t.s0Desc;
    document.getElementById('ui-opt-phone').innerText = t.optPhone;
    document.getElementById('ui-opt-ipad').innerText = t.optIpad;
    document.getElementById('ui-s1-title').innerText = t.s1Title;
    document.getElementById('ui-s1-desc').innerText = t.s1Desc;
    document.getElementById('ui-real').innerText = t.realBtn;
    document.getElementById('ui-phish').innerText = t.phishBtn;
    document.getElementById('ui-pass-title').innerText = t.passTitle;
    document.getElementById('ui-pass-desc').innerText = t.passDesc;
    document.getElementById('ui-s3-title').innerText = t.s3Title;
    document.getElementById('ui-warning-msg').innerText = t.warningMsg;
    document.getElementById('ui-2fa-title').innerText = t.s2faTitle;
    document.getElementById('ui-2fa-desc').innerText = t.s2faDesc;
    document.getElementById('ui-s5-title').innerText = t.s5Title;
    document.getElementById('ui-cert-title').innerText = t.certTitle;
    document.getElementById('ui-pass-status').innerText = t.passStatus;
    document.getElementById('ui-rank-label').innerText = t.rankLabel;
    
    // คำนวณ Rank เพื่อแสดงผลใน UI
    let rIdx = 3;
    if (totalMistakes === 0) rIdx = 3;
    else if (totalMistakes <= 2) rIdx = 2;
    else if (totalMistakes <= 5) rIdx = 1;
    else rIdx = 0;
    document.getElementById('ui-rank-value').innerText = t.ranks[rIdx];

    document.getElementById('midl-1-t').innerText = t.midl1t;
    document.getElementById('midl-1-d').innerText = t.midl1d;
    document.getElementById('midl-2-t').innerText = t.midl2t;
    document.getElementById('midl-2-d').innerText = t.midl2d;
    document.getElementById('midl-3-t').innerText = t.midl3t;
    document.getElementById('midl-3-d').innerText = t.midl3d;
    document.getElementById('midl-4-t').innerText = t.midl4t;
    document.getElementById('midl-4-d').innerText = t.midl4d;
    
    document.getElementById('game-level-text').innerText = `${t.levelLabel} ${gameLevel} / 3`;
    const instr = document.getElementById('game-instruction');
    if(gameLevel === 1) instr.innerText = t.instr1;
    else if(gameLevel === 2) instr.innerText = t.instr2;
    else if(gameLevel === 3) instr.innerText = t.instr3;

    document.getElementById('ui-hack-label').innerText = t.hackLabel;
    const bruteEl = document.getElementById('brute-text');
    if (bruteEl.innerText !== "IDLE" && bruteEl.innerText !== "สถานะว่าง") {
        if (bruteEl.style.color.includes("rgb(0, 200, 81)") || bruteEl.style.color === "var(--success)") {
            bruteEl.innerText = t.secure;
        }
    } else {
        bruteEl.innerText = t.idle;
    }

    document.getElementById('next-btn').innerText = t.next1;
    document.getElementById('start-lab-btn').innerText = t.startBtn;
    document.getElementById('upgrade-btn').innerText = t.upgradeBtn;
    document.getElementById('save-cert-btn').innerText = t.saveBtn;
    document.getElementById('restart-btn').innerText = t.restartBtn;

    for(let i=1; i<=7; i++) {
        document.getElementById(`ui-st${i}-name`).innerText = t[`st${i}Name`];
        document.getElementById(`ui-st${i}-desc`).innerText = t[`st${i}Desc`];
    }
    updatePhishUI();
    validatePass(document.getElementById('pwd-input').value);
}

const scenarios = [
    { url: "https://www.faceb00k.com/login", isPhish: true, icon: "👤", msg: "Facebook" },
    { url: "https://accounts.google.com/signin", isPhish: false, icon: "📧", msg: "Google" },
    { url: "https://www.paypaI.com/auth", isPhish: true, icon: "💳", msg: "PayPal" }
];

function updatePhishUI() {
    if (currentPhishRound < scenarios.length) {
        const s = scenarios[currentPhishRound];
        document.getElementById('mock-url').innerText = s.url;
        document.getElementById('mock-icon').innerText = s.icon;
        document.getElementById('ui-mock-msg').innerText = s.msg;
        document.getElementById('round-text').innerText = `${trans[currentLang].round} ${currentPhishRound + 1} / 3`;
    }
}

function handlePhishChoice(isPhishChoice) {
    const fb = document.getElementById('phish-feedback');
    const box = document.getElementById('browser-box');
    if (isPhishChoice === scenarios[currentPhishRound].isPhish) {
        currentPhishRound++;
        fb.innerText = "✅ OK"; fb.style.color = "var(--success)";
        if (currentPhishRound >= scenarios.length) document.getElementById('next-btn').disabled = false;
        else setTimeout(() => { fb.innerText = ""; updatePhishUI(); }, 600);
    } else {
        totalMistakes++; // นับพลาดในด่าน URL
        fb.innerText = "❌ FAILED / RESET"; fb.style.color = "var(--danger)";
        box.classList.add('shake'); currentPhishRound = 0;
        setTimeout(() => { box.classList.remove('shake'); updatePhishUI(); }, 800);
    }
}

function start2FAGame() {
    clearInterval(gameTimer);
    const t = trans[currentLang];
    document.getElementById('game-level-text').innerText = `${t.levelLabel} ${gameLevel} / 3`;
    const instr = document.getElementById('game-instruction');
    const target = document.getElementById('game-target');
    const grid = document.getElementById('game-options');
    const tBar = document.getElementById('timer-bar');
    grid.innerHTML = ""; target.style.color = "var(--su-green)";
    timeLeft = 50; tBar.style.width = "100%";
    
    if (gameLevel === 1) {
        instr.innerText = t.instr1;
        correctAnswer = symbols[Math.floor(Math.random() * symbols.length)];
        target.innerText = correctAnswer;
        let opts = [...symbols].sort(() => 0.5 - Math.random()).slice(0, 4);
        if (!opts.includes(correctAnswer)) opts[0] = correctAnswer;
        opts.sort(() => 0.5 - Math.random()).forEach(s => createGameBtn(s, s));
    } else if (gameLevel === 2) {
        instr.innerText = t.instr2;
        let textObj = colorData[Math.floor(Math.random() * colorData.length)];
        let colorObj = colorData[Math.floor(Math.random() * colorData.length)];
        target.innerText = textObj.n; target.style.color = colorObj.v;
        correctAnswer = colorObj.v; colorData.forEach(c => createGameBtn(c.n, c.v));
    } else if (gameLevel === 3) {
        instr.innerText = t.instr3;
        let a = Math.floor(Math.random() * 20) + 10; 
        let b = Math.floor(Math.random() * 10) + 1;
        let op = Math.random() > 0.5 ? '+' : '-';
        correctAnswer = (op === '+' ? a + b : a - b).toString();
        target.innerText = `${a} ${op} ${b} = ?`;
        
        let opts = [correctAnswer];
        while(opts.length < 4) {
            let f = (parseInt(correctAnswer) + Math.floor(Math.random() * 6) - 3).toString();
            if(!opts.includes(f)) opts.push(f);
        }
        opts.sort(() => 0.5 - Math.random()).forEach(n => createGameBtn(n, n));
    }
    gameTimer = setInterval(() => {
        timeLeft--; tBar.style.width = (timeLeft * 2) + "%";
        if(timeLeft <= 0) resetGame("TIMEOUT");
    }, 100);
}

function createGameBtn(label, val) {
    const btn = document.createElement('button');
    btn.className = "game-btn"; btn.innerText = label;
    btn.onclick = () => {
        if(val === correctAnswer) {
            if(gameLevel < 3) { gameLevel++; start2FAGame(); } 
            else { clearInterval(gameTimer); handleNextStage(); }
        } else { resetGame("DENIED"); }
    };
    document.getElementById('game-options').appendChild(btn);
}

function resetGame(type) {
    totalMistakes++; // นับพลาดในด่าน 2FA
    clearInterval(gameTimer); gameLevel = 1;
    const t = trans[currentLang];
    const fb = document.getElementById('2fa-feedback');
    const msg = (type === "TIMEOUT") ? t.timeout : t.denied;
    fb.innerText = `${msg} - ${t.restarting}`;
    fb.style.color = "var(--danger)";
    document.getElementById('stage-2fa').classList.add('shake');
    setTimeout(() => { document.getElementById('stage-2fa').classList.remove('shake'); start2FAGame(); }, 1000);
}

function handleNextStage() {
    document.querySelectorAll('.stage').forEach(s => s.classList.remove('active'));
    if (currentStage === 0) currentStage = 1;
    else if (currentStage === 1) currentStage = 2;
    else if (currentStage === 2) currentStage = 3;
    else if (currentStage === 3) currentStage = 4;
    else if (currentStage === 4) {
        currentStage = "2FA_MODE"; document.getElementById('stage-2fa').classList.add('active');
        document.getElementById('next-btn').style.display = 'none';
        start2FAGame(); updateUI(); return;
    } else if (currentStage === "2FA_MODE") currentStage = 5;

    if (currentStage === 2 || currentStage === 4) {
        document.getElementById('stage-pass').classList.add('active');
        document.getElementById('next-btn').style.display = 'block';
    } else {
        document.getElementById(`stage${currentStage}`).classList.add('active');
    }
    document.getElementById('next-btn').style.display = (currentStage === 0 || currentStage === 3 || currentStage === 5 || currentStage === "2FA_MODE") ? 'none' : 'block';
    updateUI();
}

document.getElementById('pwd-input').addEventListener('input', (e) => {
    validatePass(e.target.value);
    const limit = currentStage === 2 ? 3 : 7;
    const passed = rules.slice(0, limit).filter(r => r.check(e.target.value)).length;
    const t = trans[currentLang];
    
    if (passed === limit) {
        document.getElementById('brute-text').innerText = t.secure;
        document.getElementById('brute-text').style.color = "var(--success)";
    } else {
        document.getElementById('brute-text').innerText = `${t.analyzing} [${Math.random().toString(16).slice(2,8).toUpperCase()}]`;
        document.getElementById('brute-text').style.color = "var(--danger)";
    }
});

function validatePass(val) {
    let passed = 0; 
    const limit = (currentStage === 2) ? 3 : 7;
    const t = trans[currentLang];

    for(let i=0; i<7; i++) {
        const el = document.getElementById(`st${i+1}`);
        if(rules[i].check(val)) {
            el.className = "step-item done";
            if(document.getElementById(`st${i+2}`) && i < limit - 1) document.getElementById(`st${i+2}`).classList.add('active');
            passed++;
        } else {
            if(i < limit) {
                el.classList.add('active');
                for(let j=i+1; j<7; j++) document.getElementById(`st${j+1}`).classList.remove('active', 'done');
            }
            break;
        }
    }
    
    const progressPercent = (passed / limit) * 100;
    document.getElementById('pass-progress-bar').style.width = `${progressPercent}%`;
    document.getElementById('progress-status').innerText = `${t.progressPrefix}${passed} / ${limit}`;

    const btn = document.getElementById('next-btn');
    if (currentStage === 2) { btn.disabled = passed < 3; } 
    else if (currentStage === 4) { btn.disabled = passed < 7; }
}

function saveCertificate() {
    html2canvas(document.querySelector("#capture-area")).then(canvas => {
        const link = document.createElement('a');
        link.download = 'SU-CyberCert.png'; link.href = canvas.toDataURL(); link.click();
    });
}

updateUI();