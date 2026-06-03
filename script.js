/* ===========================
   CONFIG
=========================== */

const FINAL_URL = "https://telegra.ph/birthday-22-06-03";

/* ===========================
   QUEST
=========================== */

const questions = [
{
question: "Сколько лет исполняется имениннице сегодня?",
answers: ["22"]
},
{
question: "Какая цифра повторяется два раза в её возрасте?",
answers: ["2"]
},
{
question: "Что обычно говорят человеку в день рождения?",
answers: [
"поздравляю",
"с днем рождения",
"с днём рождения"
]
},
{
question: "Что обычно загадывают перед тем, как задуть свечи на торте?",
answers: ["желание"]
},
{
question: "Что ждёт тебя в конце этого квеста?",
answers: [
"подарок",
"сюрприз"
]
}
];

const questionText =
document.getElementById("questionText");

if(questionText){

let current = 0;

const questionNumber =
document.getElementById("questionNumber");

const answerInput =
document.getElementById("answerInput");

const message =
document.getElementById("message");

const nextBtn =
document.getElementById("nextBtn");

const checkBtn =
document.getElementById("checkBtn");

function showQuestion(){

    questionNumber.innerText =
    `Вопрос ${current + 1} из ${questions.length}`;

    questionText.innerText =
    questions[current].question;

    answerInput.value = "";

    message.innerHTML = "";

    nextBtn.classList.add("hidden");

    document
    .getElementById("quizBox")
    .classList.remove("fade-in");

    void document
    .getElementById("quizBox")
    .offsetWidth;

    document
    .getElementById("quizBox")
    .classList.add("fade-in");
}

showQuestion();

checkBtn.addEventListener("click",()=>{

    const value =
    answerInput.value
    .trim()
    .toLowerCase();

    const valid =
    questions[current]
    .answers
    .includes(value);

    if(valid){

        message.innerHTML =
        "Верно! 🎉";

        message.style.color =
        "#6effa3";

        nextBtn.classList.remove("hidden");

    }else{

        message.innerHTML =
        "Подумай ещё 😉";

        message.style.color =
        "#ff7fbf";
    }

});

nextBtn.addEventListener("click",()=>{

    current++;

    if(current >= questions.length){

        finishQuest();
        return;
    }

    showQuestion();
});

function finishQuest(){

    document
    .getElementById("quizBox")
    .classList.add("hidden");

    const final =
    document.getElementById("finalScreen");

    final.classList.remove("hidden");

   

    document
    .getElementById("giftBtn")
    .href = FINAL_URL;

    launchConfetti();
}
}

/* ===========================
   CONFETTI
=========================== */

function launchConfetti(){

const canvas =
document.getElementById("confetti");

if(!canvas) return;

const ctx =
canvas.getContext("2d");

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

const pieces = [];

for(let i=0;i<180;i++){

pieces.push({
x:Math.random()*canvas.width,
y:Math.random()*canvas.height-canvas.height,
size:Math.random()*8+4,
speed:Math.random()*3+2,
rotation:Math.random()*360
});
}

function animate(){

ctx.clearRect(
0,
0,
canvas.width,
canvas.height
);

pieces.forEach(p=>{

ctx.save();

ctx.translate(
p.x,
p.y
);

ctx.rotate(
p.rotation
);

ctx.fillStyle =
Math.random() > .5
? "#ff4fd8"
: "#8b5cf6";

ctx.fillRect(
0,
0,
p.size,
p.size
);

ctx.restore();

p.y += p.speed;

if(p.y > canvas.height){
p.y = -20;
}

});

requestAnimationFrame(
animate
);
}

animate();
}