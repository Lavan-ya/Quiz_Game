const start_btn=document.getElementById('start-btn');

startScreen= document.getElementById('start-screen');
quizScreen=document.getElementById('quiz-screen');
resultScreen=document.getElementById('result-screen');

restartButton=document.getElementById('restart-btn');

const questions=[
    {
        question:"capital of france?",
        answer:
        [
        { text: "Berlin",  correct: false },
        { text: "Madrid",  correct: false },
        { text: "Paris",   correct: true },
        { text: "Lisbon",  correct: false }
        ]
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: [
            { text: "Earth",       correct: false },
            { text: "Mars",        correct: true },
            { text: "Jupiter",     correct: false },
            { text: "Saturn",      correct: false }
          ]
    },
    {
        question:"your husband name",
        answer:[
            {text:"amar", correct: true },
            {text:"aaa", correct:false},
            {text:"bbb",correct:false},
            {text:"ccc",correct:false}
        ]
    },
    {
        question:"your father name",
        answer:
        [
            {text:"selvam",correct: true },
            {text:"ddd",correct:false},
            {text:"hhh",correct:false},
            {text:"llll",correct:false}
        ]
    }
]

let questionText=document.getElementById('question-text');
let currentQuestionNumber=document.getElementById('current-question-no');
let scoreEl=document.getElementById('score');
let answersContainer = document.getElementById('answers-container');
let totalQuestions=document.getElementById('total-question');
let finalScore=document.getElementById('final-score');
let resultMessage=document.getElementById('result-message')

totalQuestions.textContent=questions.length;
let currentQuestionIndex=0
let score=0

start_btn.addEventListener('click',()=>{
    startQuiz();
})

restartButton.addEventListener('click',()=>{
    restartQuiz();
})

function startQuiz(){
startScreen.classList.remove('active');
quizScreen.classList.add('active');


showQuestion() 
}

function showQuestion(){
    
    const currentQuestion=questions[currentQuestionIndex];
    currentQuestionNumber.textContent=currentQuestionIndex+1;

    questionText.textContent=currentQuestion.question;

    answersContainer.innerHTML="";
    currentQuestion.answer.forEach(answer=>{
        const button=document.createElement("button")
        button.textContent=answer.text;
        button.classList.add("answer-btn");
        button.dataset.correct=answer.correct;

        button.addEventListener("click",selectAnswer);
        answersContainer.appendChild(button);
    })
}

function selectAnswer(event){
    const selectedButton=event.target;
    const isCorrect=selectedButton.dataset.correct==='true'

    Array.from(answersContainer.children).forEach((btn)=>{
        if (btn.dataset.correct==='true'){
            console.log("Correct is added")
            btn.classList.add("correct");
        }else if (btn===selectedButton){
            console.log("InCorrect is added")
            btn.classList.add('incorrect');
        }
    });

    if(isCorrect){
        score++;
        scoreEl.textContent=score;
    }
setTimeout(()=>{
    currentQuestionIndex++
    if(currentQuestionIndex < questions.length){
        showQuestion()
    }else{
        console.log("end of the questions")
        showResults()
    }
},1000);
}

function showResults(){
    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');
    finalScore.textContent=score

    const percentage=(score/questions.length)*100

    if(percentage==100){
        resultMessage.textContent="Perfect! A Grade. Well done"
    }else if(percentage>=80){
        resultMessage.textContent="B grade"
    }else if(percentage>=70){
        resultMessage.textContent="C grade"
    }else{
        resultMessage.textContent="D grade"
    }
}

function restartQuiz(){
    resultScreen.classList.remove('active')
    currentQuestionIndex=0
    score=0
    scoreEl.textContent=0
    startQuiz()
}
