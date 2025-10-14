// --- คลังโจทย์ ---
const practiceProblems = [
    { q: "เข็มสั้นชี้เลข 3 เข็มยาวชี้เลข 12 คือเวลากี่นาฬิกา?", a: "3 นาฬิกา หรือ 15 นาฬิกา" },
    { q: "เข็มสั้นชี้เลข 9 เข็มยาวชี้เลข 12 คือเวลากี่นาฬิกา?", a: "9 นาฬิกา หรือ 21 นาฬิกา" },
    { q: "เข็มสั้นชี้ระหว่างเลข 4 กับ 5 และเข็มยาวชี้เลข 6 คือเวลากี่นาฬิกา กี่นาที?", a: "4 นาฬิกา 30 นาที หรือ 16 นาฬิกา 30 นาที" },
    { q: "10:15 น. เข็มยาวจะชี้ที่เลขอะไร?", a: "เลข 3" }
];

const competitionProblems = [
    { q: "08:00 น. คือเวลากี่นาฬิกา?", a: "8 นาฬิกา" },
    { q: "14:30 น. เข็มสั้นจะอยู่ตำแหน่งไหน?", a: "ระหว่างเลข 2 กับเลข 3" },
    { q: "เข็มยาวชี้เลข 9 หมายถึงกี่นาที?", a: "45 นาที" },
    { q: "20:00 น. คือเวลากี่ทุ่ม?", a: "2 ทุ่ม" },
    { q: "เข็มสั้นและเข็มยาวทับกันสนิทที่เลข 12 คือเวลากี่นาฬิกา?", a: "12 นาฬิกา (เที่ยงวัน) หรือ 24 นาฬิกา (เที่ยงคืน)" },
    { q: "เข็มสั้นชี้เลข 7 เข็มยาวชี้เลข 12 คือเวลากี่นาฬิกา?", a: "7 นาฬิกา หรือ 19 นาฬิกา" },
    { q: "ครึ่งชั่วโมงมีกี่นาที?", a: "30 นาที" }
];

// --- ตัวแปรสำหรับจัดการสถานะของเกม ---
let currentPracticeIndex = 0;
let scoreTeam1 = 0;
let scoreTeam2 = 0;

// --- DOM Elements ---
const pages = document.querySelectorAll('.page');
const practiceQuestionEl = document.getElementById('practice-question');
const practiceAnswerEl = document.getElementById('practice-answer');
const compQuestionEl = document.getElementById('comp-question');
const compAnswerEl = document.getElementById('comp-answer');
const team1ScoreEl = document.getElementById('team1-score');
const team2ScoreEl = document.getElementById('team2-score');


// --- ฟังก์ชันพื้นฐาน ---
function showPage(pageId) {
    pages.forEach(page => {
        page.classList.add('hidden');
    });
    document.getElementById(pageId).classList.remove('hidden');
}

// --- ส่วนของ "ฝึกทำโจทย์" ---
function startPractice() {
    currentPracticeIndex = 0;
    loadPracticeProblem();
    showPage('practice-page');
}

function loadPracticeProblem() {
    const problem = practiceProblems[currentPracticeIndex];
    practiceQuestionEl.innerText = problem.q;
    practiceAnswerEl.innerText = "เฉลย: " + problem.a;
    practiceAnswerEl.classList.add('hidden');
}

function showPracticeAnswer() {
    practiceAnswerEl.classList.remove('hidden');
}

function nextPracticeProblem() {
    currentPracticeIndex++;
    if (currentPracticeIndex >= practiceProblems.length) {
        currentPracticeIndex = 0;
    }
    loadPracticeProblem();
}

// --- ส่วนของ "การแข่งขัน" ---
function startCompetition() {
    scoreTeam1 = 0;
    scoreTeam2 = 0;
    updateScores();
    newCompQuestion();
    showPage('competition-page');
}

function newCompQuestion() {
    const randomIndex = Math.floor(Math.random() * competitionProblems.length);
    const problem = competitionProblems[randomIndex];
    compQuestionEl.innerText = problem.q;
    compAnswerEl.innerText = "เฉลย: " + problem.a;
    compAnswerEl.classList.add('hidden');
}

function showCompAnswer() {
    compAnswerEl.classList.remove('hidden');
}

function addScore(team) {
    if (team === 1) {
        scoreTeam1++;
    } else if (team === 2) {
        scoreTeam2++;
    }
    updateScores();
}

function updateScores() {
    team1ScoreEl.innerText = `ทีม 1: ${scoreTeam1}`;
    team2ScoreEl.innerText = `ทีม 2: ${scoreTeam2}`;
}