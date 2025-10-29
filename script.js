// --- คลังโจทย์ใหม่ (ตามที่คุณระบุ) ---
const allProblems = [
    { q: "🎮 ตอนบ่าย ต้นกล้าเริ่มเล่นเกมเวลา บ่ายสี่โมงสิบนาที เขาเล่นด่านแรกใช้เวลา 25 นาที และเล่นด่านที่สองต่ออีก 20 นาที เขาจะเล่นเกมจบในเวลาใด?", a: "บ่ายสี่โมงห้าสิบห้านาที", a_jp: "午後4時55分" },
    { q: "🎬 ตอนบ่าย ครอบครัวของใบบัวไปดูหนังรอบ บ่ายสองโมงครึ่ง ก่อนหนังฉายมีโฆษณา 15 นาที ถ้าตัวหนังยาว 1 ชั่วโมง 45 นาที หนังจะฉายจบในเวลาใด?", a: "สี่โมงครึ่งตอนเย็น", a_jp: "午後4時30分" },
    { q: "🎒 ตอนเช้า นิดาต้องใช้เวลาเตรียมตัว (แปรงฟัน แต่งตัว) 20 นาที และใช้เวลาเดินทางไปโรงเรียนอีก 25 นาที ถ้านิดาอยากไปถึงโรงเรียนตอน เจ็ดโมงสี่สิบนาที เธอต้องตื่นมาเริ่มเตรียมตัวอย่างช้าที่สุดเวลาใด?", a: "หกโมงห้าสิบห้านาทีตอนเช้า", a_jp: "午前6時55分" },
    { q: "🚌 ตอนเช้า รถทัวร์ออกจากสถานีตอน เก้าโมงตรง แวะพักทานข้าวกลางวัน 30 นาที และใช้เวลาเดินทางทั้งหมด (ไม่รวมเวลาพัก) 3 ชั่วโมง 15 นาที รถทัวร์จะถึงที่หมายในเวลาใด?", a: "สิบสองโมงสี่สิบห้านาที (เที่ยงวันสี่สิบห้านาที)", a_jp: "午後12時45分" },
    { q: "🍳 ตอนกลางวัน ปิ่นอยากทอดไข่ดาวให้เสร็จตอน เที่ยงสิบห้านาทีถ้าการทอดไข่ดาวใช้เวลา 10 นาที ปิ่นต้องเริ่มทอดไข่ดาวในเวลาใด?", a: "เที่ยงห้านาที", a_jp: "ラーメンは午前7時7分に、目玉焼きは午前7時6分に作り始めます" },
    { q: "📚 ตอนบ่าย แก้วเริ่มทำการบ้านตอน สี่โมงเย็น เธอใช้เวลาทำการบ้านคณิตศาสตร์ 40 นาที แล้วพักดูการ์ตูน 15 นาที ก่อนจะทำการบ้านภาษาไทยต่ออีก 30 นาที แก้วจะทำการบ้านเสร็จทั้งหมดในเวลาใด?", a: "ห้าโมงยี่สิบห้านาทีตอนเย็น", a_jp: "午後5時25分" },
    { q: "✈️ ตอนกลางวัน ตามตารางเครื่องบินต้องออกเดินทางตอน สิบเอ็ดโมงตรง แต่เครื่องบินออกช้าไป 25 นาที หากใช้เวลาบิน 1 ชั่วโมง 20 นาที ผู้โดยสารจะถึงที่หมายในเวลาใด?", a: "สิบสองโมงสี่สิบห้านาที (เที่ยงวันสี่สิบห้านาที)", a_jp: "午後12時45分" },
    { q: "🛍️ ตอนกลางวัน ห้างสรรพสินค้าเปิดทำการเวลา สิบโมงครึ่ง และปิด ตอนกลางคืน เวลา สามทุ่มตรง ในแต่ละวันห้างเปิดให้บริการนานกี่ชั่วโมง กี่นาที?", a: "10 ชั่วโมง 30 นาที", a_jp: "10時間30分" },
    { q: "ตอนเย็น ตลาดนัดแถวบ้านเปิดขายตั้งแต่ สี่โมงเย็น แม่ไปถึงตลาดตอน ห้าโมงสิบนาที และใช้เวลาเดินซื้อของ 50 นาที แม่จะซื้อของเสร็จในเวลาใด?", a: "หกโมงเย็น", a_jp: "午後6時" },
    { q: "⏰ ตอนเช้า พ่อตั้งนาฬิกาปลุกไว้ตอน หกโมงตรง แต่ท่านกดเลื่อนปลุกไป 4 ครั้ง ครั้งละ 5 นาที นาฬิกาจะปลุกอีกครั้งในเวลาใด?", a: "หกโมงยี่สิบนาทีตอนเช้า", a_jp: "午前6時20分" },
    { q: "🎂 ตอนบ่าย งานวันเกิดของเพื่อนเริ่มตอน บ่ายสามโมงตรง ฟ้าใสใช้เวลาแต่งตัว 35 นาที และใช้เวลาเดินทางอีก 25 นาที ฟ้าใสต้องเริ่มเตรียมตัวที่บ้านอย่างช้าที่สุดเวลาใด?", a: "บ่ายสองโมงตรง", a_jp: "午後2時" },
    { q: "⚽ ตอนเย็น พลเริ่มซ้อมฟุตบอลตอน ห้าโมงสี่สิบนาที และใช้เวลาซ้อมทั้งหมด 1 ชั่วโมง 5 นาที เขาจะซ้อมเสร็จในเวลาใด?", a: "หกโมงสี่สิบห้านาทีตอนเย็น", a_jp: "午後6時45分" },
    { q: "🎵 ตอนบ่าย คลาสเรียนเปียโนเริ่มตอน บ่ายโมงสี่สิบห้านาที ถ้านักเรียนได้ทดลองเรียนฟรี 30 นาที คลาสทดลองเรียนนี้จะจบลงในเวลาใด?", a: "บ่ายสองโมงสิบห้านาที", a_jp: "午後2時15分" },
    { q: "🏊 ตอนเช้า คาบเรียนว่ายน้ำเริ่มตอน เก้าโมงยี่สิบนาที โดยคุณครูให้วอร์มอัพ 10 นาที ก่อนจะให้ลงน้ำ นักเรียนจะได้เริ่มลงน้ำในเวลาใด?", a: "เก้าโมงครึ่งตอนเช้า", a_jp: "午前9時30分" },
    { q: "📺 ตอนเย็น รายการโปรดของปันปันเริ่มฉายเวลา หกโมงห้านาที และจบลงในเวลาที่เข็มยาวชี้เลข 11 พอดี (ก่อนหนึ่งทุ่ม) รายการนี้มีความยาวกี่นาที?", a: "50 นาที", a_jp: "50分間" },
    { q: "💊 ตอนกลางคืน คุณยายทานยามื้อเย็นไปตอน หกโมงครึ่ง และท่านต้องทานยาอีกครั้งในอีก 6 ชั่วโมงข้างหน้า ท่านจะต้องทานยามื้อต่อไปในเวลาใด?", a: "เที่ยงคืนครึ่ง", a_jp: "午前0時30分" },
    { q: "📱 ตอนค่ำ มือถือของขวัญเหลือแบตเตอรี่น้อยมาก เธอจึงเริ่มชาร์จตอน หนึ่งทุ่มตรง ถ้ามือถือใช้เวลาชาร์จ 1 ชั่วโมง 40 นาที แบตเตอรี่จะเต็มในเวลาใด?", a: "สองทุ่มสี่สิบนาที", a_jp: "午後8時40分" },
    { q: "🍪 ตอนบ่าย แพรวเริ่มช่วยแม่ทำคุกกี้ตอน บ่ายสองโมงครึ่ง โดยใช้เวลาผสมแป้ง 20 นาที และใช้เวลาอบอีก 15 นาที คุกกี้จะอบเสร็จในเวลาใด?", a: "บ่ายสามโมงห้านาที", a_jp: "午後3時5分" },
    { q: "🎞️ ตอนเย็น พลอยดูคลิปสอนวาดรูปใน YouTube 3 คลิป คลิปแรกยาว 15 นาที คลิปที่สองยาว 20 นาที และคลิปที่สามยาว 10 นาที พลอยใช้เวลาดูคลิปทั้งหมดกี่นาที?", a: "45 นาที", a_jp: "45分間" },
    { q: "🧹 ตอนบ่าย แดงเลิกเรียนตอน บ่ายสามโมงครึ่ง เขาใช้เวลาเดินทางกลับบ้าน 20 นาที และช่วยแม่กรอกน้ำอีก 15 นาที แดงจะทำงานบ้านเสร็จในเวลาใด?", a: "สี่โมงห้านาทีตอนเย็น", a_jp: "午後4時5分" },
    { q: "🌳 ตอนบ่าย ถ้าตอนนี้เป็นเวลา บ่ายสองโมงยี่สิบนาที และพ่อบอกว่าจะพาไปสวนสาธารณะในอีก 1 ชั่วโมง 30 นาทีข้างหน้า พ่อจะพาไปสวนสาธารณะในเวลาใด?", a: "บ่ายสามโมงห้าสิบนาที", a_jp: "午後3時50分" },
    { q: "🔋 ตอนกลางคืน ป้าเริ่มชาร์จพาวเวอร์แบงค์ตอน สามทุ่มตรง ซึ่งต้องใช้เวลาชาร์จ 3 ชั่วโมง 10 นาที พาวเวอร์แบงค์จะชาร์จเต็มในเวลาใด?", a: "เที่ยงคืนสิบนาที (ของอีกวัน)", a_jp: "午前0時10分" },
    { q: "☀️ ตอนเช้ามืด พรุ่งนี้ต้องไปทัศนศึกษาให้ถึงโรงเรียนตอน หกโมงครึ่ง ถ้าต้องใช้เวลาเตรียมตัวทั้งหมด 45 นาที เราควรตื่นนอนอย่างช้าที่สุดในเวลาใด?", a: "ตีห้าสี่สิบห้านาที", a_jp: "午前5時45分" },
    { q: "📖 ตอนเช้า ต้นกล้าอ่านหนังสือได้ 10 หน้าในเวลา 15 นาที ถ้าเขาเริ่มอ่านตอน เก้าโมงตรง และอ่านไป 45 นาที เขาจะอ่านหนังสือได้ทั้งหมดกี่หน้า?", a: "30 หน้า", a_jp: "30ページ" },
    { q: "🕹️ ตอนกลางวัน ภูมิได้รับอนุญาตให้เล่นเกมได้ 1 ชั่วโมง 30 นาที ถ้าเขาเริ่มเล่นตอน เที่ยงตรง และเล่นไปแล้ว 40 นาที ภูมิจะเหลือเวลาเล่นเกมอีกกี่นาที?", a: "50 นาที", a_jp: "50分間" },
    { q: "🍦 ตอนบ่าย รถไอศกรีมเพิ่งขับผ่านหน้าบ้านไปตอน บ่ายสองโมงสิบนาที และจะมาอีกครั้งใน 40 นาทีข้างหน้า รถไอศกรีมจะมาอีกครั้งในเวลาใด?", a: "บ่ายสองโมงห้าสิบนาที", a_jp: "午後2時50分" },
    { q: "🌙 ตอนกลางคืน ถ้าตอนนี้เป็นเวลา สามทุ่มห้านาที เวลาเมื่อ 2 ชั่วโมง 15 นาทีที่แล้ว คือเวลาใด?", a: "หกโมงห้าสิบนาทีตอนเย็น", a_jp: "午後6時50分" },
    { q: "🎭 ตอนสาย ละครเวทีสำหรับเด็กเริ่มแสดงตอน สิบเอ็ดโมงตรง การแสดงครึ่งแรกยาว 1 ชั่วโมง และพัก 20 นาที การแสดงครึ่งหลังจะเริ่มขึ้นในเวลาใด?", a: "สิบสองโมงยี่สิบนาที (เที่ยงวันยี่สิบนาที)", a_jp: "午後12時20分" },
    { q: "🎧 ตอนเช้า กายฟังเพลงโปรด 5 เพลงติดต่อกัน แต่ละเพลงยาวประมาณ 4 นาที กายใช้เวลาฟังเพลงทั้งหมดประมาณกี่นาที?", a: "ประมาณ 20 นาที", a_jp: "約20分" },
    { q: "🐶 ตอนเย็น พี่สาวทำกิจกรรมกับสุนัข 2 อย่างคือ พาไปเดินเล่น 25 นาที และอาบน้ำให้อีก 30 นาที ถ้าเธอทำทุกอย่างเสร็จตอน หกโมงเย็นพอดี เธอเริ่มกิจกรรมแรกในเวลาใด?", a: "ห้าโมงห้านาทีตอนเย็น", a_jp: "午後5時5分" }
];

// --- ⭐️ (เพิ่ม) โค้ดสำหรับเพิ่มไฟล์เสียงลงใน allProblems ⭐️ ---
// วนลูปโจทย์ทั้งหมด 30 ข้อ
allProblems.forEach((problem, index) => {
    // index จะเริ่มจาก 0-29. เราต้องการเลข 1-30
    // (index + 1) จะได้ 1, 2, 3...
    // .toString().padStart(2, '0') จะแปลงเป็น "01", "02", ..., "30"
    const fileIndex = (index + 1).toString().padStart(2, '0');
  
    // เพิ่ม property ใหม่เข้าไปใน object ของโจทย์แต่ละข้อ
    problem.soundFile = `sound/${fileIndex}.m4a`;
});
// --- (สิ้นสุดส่วนที่เพิ่ม) ---


// --- กำหนดให้ทั้งสองโหมดใช้คลังโจทย์เดียวกัน ---
const practiceProblems = allProblems;
const competitionProblems = allProblems;


// --- ตัวแปรสำหรับจัดการสถานะของเกม ---
let currentPracticeIndex = -1; 
let currentCompIndex = -1; 
let scoreTeam1 = 0;
let scoreTeam2 = 0;
const WINNING_SCORE = 3; 

// === ⭐️ (เพิ่ม) ตัวแปรสำหรับเล่นไฟล์เสียง ⭐️ ===
let currentAudioPlayer = new Audio();
// === (สิ้นสุดส่วนที่เพิ่ม) ===


// === ⭐️ นี่คือฟังก์ชันที่แก้ไข (ใช้ไฟล์เสียงแทน TTS) ⭐️ ===
function speakAnswer(mode) {
    let problem;
    if (mode === 'practice') {
        problem = practiceProblems[currentPracticeIndex];
    } else if (mode === 'competition') {
        problem = competitionProblems[currentCompIndex];
    }

    // 1. ตรวจสอบว่าเฉลยแสดงอยู่หรือยัง (โค้ดเดิม)
    const answerEl = (mode === 'practice') ? practiceAnswerEl : compAnswerEl;
    if (answerEl.classList.contains('hidden')) {
        return; // ยังไม่แสดงเฉลย ก็ยังไม่พูด
    }

    // 2. ⭐️ (ใหม่) หยุดเสียงที่อาจจะเล่นค้างอยู่
    try {
        currentAudioPlayer.pause();
        currentAudioPlayer.currentTime = 0;
    } catch (e) { /* ไม่ต้องทำอะไรถ้ามี error */ }
    
    // 3. ⭐️ (ใหม่) หยุด TTS (ถ้ามีค้างในระบบ)
    window.speechSynthesis.cancel();

    // 4. ⭐️ (ใหม่) ดึงชื่อไฟล์เสียงจาก object ของโจทย์
    const soundToPlay = problem.soundFile;
    
    if (soundToPlay) {
        // 5. ⭐️ (ใหม่) สั่งให้ตัวเล่นเสียง เล่นไฟล์ที่ถูกต้อง
        currentAudioPlayer.src = soundToPlay;
        const playPromise = currentAudioPlayer.play();
    
        if (playPromise !== undefined) {
            playPromise.catch(error => {
                console.error("ไม่สามารถเล่นเสียงได้:", error);
                // (สำหรับมือถือ อาจต้องให้ผู้ใช้คลิกหน้าจอก่อน 1 ครั้ง)
            });
        }
    } else {
        console.error("ไม่พบ 'soundFile' ใน object ของโจทย์:", problem);
    }
}
// === (สิ้นสุดส่วนที่แก้ไข) ===


// --- DOM Elements ---
const pages = document.querySelectorAll('.page');
const practiceQuestionEl = document.getElementById('practice-question');
const practiceAnswerEl = document.getElementById('practice-answer');
const compQuestionEl = document.getElementById('comp-question');
const compAnswerEl = document.getElementById('comp-answer');
const team1ScoreEl = document.getElementById('team1-score');
const team2ScoreEl = document.getElementById('team2-score');
// Winner overlay and sound
const winnerOverlayEl = document.getElementById('winner-overlay');
const winnerTextEl = winnerOverlayEl ? winnerOverlayEl.querySelector('.winner-text') : null;
const tadaSoundEl = document.getElementById('tada-sound');

// ⭐️ (เพิ่ม) DOM Element สำหรับหน้ากติกา
const rulesOverlayEl = document.getElementById('rules-overlay');


// --- ฟังก์ชันพื้นฐาน ---
function showPage(pageId) {
    pages.forEach(page => {
        page.classList.add('hidden');
    });
    document.getElementById(pageId).classList.remove('hidden');
}

// --- ส่วนของ "ฝึกทำโจทย์" ---
function startPractice() {
    nextPracticeProblem(); 
    showPage('practice-page');
    // Hide the speak button
    document.querySelector('#practice-page .speak-btn').classList.add('hidden');
}

function loadPracticeProblem() {
    // ⭐️ (เพิ่ม) หยุดเสียงก่อนโหลดข้อใหม่
    try { currentAudioPlayer.pause(); currentAudioPlayer.currentTime = 0; } catch(e){}

    const problem = practiceProblems[currentPracticeIndex];
    practiceQuestionEl.innerText = problem.q;
    practiceAnswerEl.innerText = "เฉลย: " + problem.a;
    practiceAnswerEl.classList.add('hidden');
    // Hide the speak button
    document.querySelector('#practice-page .speak-btn').classList.add('hidden');
}

function showPracticeAnswer() {
    practiceAnswerEl.classList.remove('hidden');
    // Show the speak button
    document.querySelector('#practice-page .speak-btn').classList.remove('hidden');
}

function nextPracticeProblem() {
    let newIndex;
    do {
        newIndex = Math.floor(Math.random() * practiceProblems.length);
    } while (newIndex === currentPracticeIndex); // สุ่มใหม่ถ้าได้ข้อเดิม
    
    currentPracticeIndex = newIndex;
    loadPracticeProblem();
}

// --- ส่วนของ "การแข่งขัน" (และกติกา) ---

// ⭐️ (แก้ไข) ฟังก์ชันนี้จะถูกเรียกจากปุ่ม "การแข่งขัน"
// ⭐️ หน้าที่ของมันคือ 'แสดงกติกา' ก่อน
function startCompetition() {
    showRulesPopup();
    // (โค้ดเดิมที่ใช้เริ่มเกม ถูกย้ายไปที่ proceedToCompetition())
}

// ⭐️ (เพิ่ม) ฟังก์ชันนี้จะถูกเรียกจากปุ่ม "เริ่มเกม!" ในหน้ากติกา
function proceedToCompetition() {
    // ซ่อนหน้ากติกา
    hideRulesPopup();

    // ⭐️ (ย้ายมา) นี่คือโค้ดเดิมจาก startCompetition()
    // ⭐️ (เพิ่ม) หยุดเสียงก่อนเริ่มแข่ง
    try { currentAudioPlayer.pause(); currentAudioPlayer.currentTime = 0; } catch(e){}

    scoreTeam1 = 0;
    scoreTeam2 = 0;
    currentCompIndex = -1; // รีเซ็ตข้อที่เคยสุ่มไป
    updateScores();
    newCompQuestion();
    showPage('competition-page');
    // Hide the speak button
    document.querySelector('#competition-page .speak-btn').classList.add('hidden');
}

// ⭐️ (เพิ่ม) ฟังก์ชันสำหรับแสดง/ซ่อนหน้ากติกา
function showRulesPopup() {
    if (rulesOverlayEl) {
        rulesOverlayEl.classList.remove('hidden');
        rulesOverlayEl.classList.add('visible');
    }
}

function hideRulesPopup() {
    if (rulesOverlayEl) {
        rulesOverlayEl.classList.remove('visible');
        rulesOverlayEl.classList.add('hidden');
    }
}
// --- (สิ้นสุดส่วนที่เพิ่ม/แก้ไข) ---


function newCompQuestion() {
    // ⭐️ (เพิ่ม) หยุดเสียงก่อนโหลดข้อใหม่
    try { currentAudioPlayer.pause(); currentAudioPlayer.currentTime = 0; } catch(e){}

    let newIndex;
    do {
        newIndex = Math.floor(Math.random() * competitionProblems.length);
    } while (newIndex === currentCompIndex); // สุ่มใหม่ถ้าได้ข้อเดิม
    
    currentCompIndex = newIndex;
    const problem = competitionProblems[currentCompIndex];

    compQuestionEl.innerText = problem.q;
    compAnswerEl.innerText = "เฉลย: " + problem.a;
    compAnswerEl.classList.add('hidden');
    // Hide the speak button
    document.querySelector('#competition-page .speak-btn').classList.add('hidden');
}

function showCompAnswer() {
    compAnswerEl.classList.remove('hidden');
    // Show the speak button
    document.querySelector('#competition-page .speak-btn').classList.remove('hidden');
}

function addScore(team) {
    if (team === 1) {
        scoreTeam1++;
    } else if (team === 2) {
        scoreTeam2++;
    }
    updateScores();
    checkWinner();
}

function updateScores() {
    team1ScoreEl.innerText = `ทีม 1: ${scoreTeam1}`;
    team2ScoreEl.innerText = `ทีม 2: ${scoreTeam2}`;
}

function checkWinner() {
    let winner = null;

    if (scoreTeam1 >= WINNING_SCORE) {
        winner = "ทีม 1";
    } else if (scoreTeam2 >= WINNING_SCORE) {
        winner = "ทีม 2";
    }

    if (winner) {
        // ⭐️ (เพิ่ม) หยุดเสียงพูดก่อนแสดงผู้ชนะ
        try { currentAudioPlayer.pause(); currentAudioPlayer.currentTime = 0; } catch(e){}
        // show popup and play sound
        showWinnerPopup(winner);
    }
}   

function showWinnerPopup(winner) {
    if (!winnerOverlayEl) {
        // ถ้าไม่มี popup (เกิดข้อผิดพลาด) ให้เริ่มเกมใหม่ไปเลย
        proceedToCompetition(); // ⭐️ แก้ไข: เรียก proceedToCompetition แทน startCompetition
        return;
    }
    
    if (winnerTextEl) winnerTextEl.innerText = `🎉 ${winner} เป็นผู้ชนะ!`;
    // show overlay
    winnerOverlayEl.classList.remove('hidden');
    winnerOverlayEl.classList.add('visible');

    // play tada sound if available
    try {
        if (tadaSoundEl) {
            tadaSoundEl.currentTime = 0;
            // play returns a promise in modern browsers
            const p = tadaSoundEl.play();
            if (p && p.catch) p.catch(() => { /* autoplay blocked */ });
        }
    } catch (e) { /* ignore */ }

    // Auto hide after 3.5s and restart competition
    setTimeout(() => {
        hideWinnerPopup();
        // small delay to allow UI to settle then restart
        // ⭐️ แก้ไข: เมื่อเกมจบ ให้กลับไปหน้าหลัก (main-menu)
        setTimeout(() => showPage('main-menu'), 300);
    }, 3500);
}

function hideWinnerPopup() {
    if (!winnerOverlayEl) return;
    winnerOverlayEl.classList.remove('visible');
    winnerOverlayEl.classList.add('hidden');
    try { if (tadaSoundEl) { tadaSoundEl.pause(); tadaSoundEl.currentTime = 0; } } catch(e){}
}