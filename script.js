{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 // Array de objetos con las preguntas, respuestas y la respuesta correcta\
const questions = [\
    \{\
        question: "\'bfCu\'e1l es la capital de Francia?",\
        answers: ["Londres", "Par\'eds", "Berl\'edn", "Roma"],\
        correctIndex: 1 \
    \},\
    \{\
        question: "\'bfQu\'e9 planeta es conocido como el 'Planeta Rojo'?",\
        answers: ["Venus", "Marte", "J\'fapiter", "Saturno"],\
        correctIndex: 1 \
    \},\
    \{\
        question: "\'bfCu\'e1l es el r\'edo m\'e1s largo del mundo?",\
        answers: ["Amazonas", "Nilo", "Yangts\'e9", "Misisipi"],\
        correctIndex: 0 \
    \},\
    \{\
        question: "\'bfEn qu\'e9 a\'f1o lleg\'f3 el hombre a la Luna?",\
        answers: ["1965", "1969", "1972", "1960"],\
        correctIndex: 1 \
    \}\
];\
\
// Variables de estado\
let currentQuestionIndex = 0;\
let correctCount = 0;\
let incorrectCount = 0;\
let hasAnswered = false; // Flag para evitar m\'faltiples respuestas por pregunta\
\
// Elementos del DOM\
const questionText = document.getElementById('question-text');\
const answersContainer = document.getElementById('answers-container');\
const nextButton = document.getElementById('next-btn');\
const correctCountSpan = document.getElementById('correct-count');\
const incorrectCountSpan = document.getElementById('incorrect-count');\
const quizBox = document.getElementById('quiz-box');\
const resultsBox = document.getElementById('results-box');\
const finalCorrect = document.getElementById('final-correct');\
const finalIncorrect = document.getElementById('final-incorrect');\
const restartButton = document.getElementById('restart-btn');\
\
// --- Funciones del Juego ---\
\
// 1. Muestra la pregunta actual y sus respuestas\
function loadQuestion() \{\
    if (currentQuestionIndex >= questions.length) \{\
        showResults();\
        return;\
    \}\
\
    const currentQuestion = questions[currentQuestionIndex];\
    questionText.textContent = currentQuestion.question;\
    answersContainer.innerHTML = ''; // Limpia botones anteriores\
    nextButton.style.display = 'none';\
    hasAnswered = false;\
\
    // Crea y a\'f1ade los botones de respuesta\
    currentQuestion.answers.forEach((answer, index) => \{\
        const button = document.createElement('button');\
        button.className = 'answer-btn';\
        button.textContent = answer;\
        button.dataset.index = index; // Guarda el \'edndice de la respuesta\
        button.addEventListener('click', () => checkAnswer(index, button, currentQuestion.correctIndex));\
        answersContainer.appendChild(button);\
    \});\
\}\
\
// 2. Verifica la respuesta seleccionada\
function checkAnswer(selectedIndex, selectedButton, correctIndex) \{\
    if (hasAnswered) return; // Evita responder dos veces\
    \
    hasAnswered = true;\
\
    // Deshabilita todos los botones para esta pregunta\
    Array.from(answersContainer.children).forEach(btn => \{\
        btn.disabled = true;\
    \});\
\
    if (selectedIndex === correctIndex) \{\
        // Respuesta correcta\
        correctCount++;\
        selectedButton.classList.add('correct');\
    \} else \{\
        // Respuesta incorrecta\
        incorrectCount++;\
        selectedButton.classList.add('incorrect');\
        // Tambi\'e9n resalta la respuesta correcta\
        const correctButton = answersContainer.querySelector(`.answer-btn[data-index="$\{correctIndex\}"]`);\
        if(correctButton) \{\
            correctButton.classList.add('correct');\
        \}\
    \}\
\
    // Actualiza el contador en la interfaz\
    correctCountSpan.textContent = correctCount;\
    incorrectCountSpan.textContent = incorrectCount;\
\
    // Muestra el bot\'f3n de Siguiente\
    nextButton.style.display = 'block';\
\}\
\
// 3. Pasa a la siguiente pregunta\
function nextQuestion() \{\
    currentQuestionIndex++;\
    loadQuestion();\
\}\
\
// 4. Muestra los resultados finales\
function showResults() \{\
    quizBox.style.display = 'none';\
    resultsBox.style.display = 'block';\
    finalCorrect.textContent = correctCount;\
    finalIncorrect.textContent = incorrectCount;\
\}\
\
// 5. Reinicia el juego\
function restartQuiz() \{\
    currentQuestionIndex = 0;\
    correctCount = 0;\
    incorrectCount = 0;\
    correctCountSpan.textContent = '0';\
    incorrectCountSpan.textContent = '0';\
    quizBox.style.display = 'block';\
    resultsBox.style.display = 'none';\
    loadQuestion();\
\}\
\
// --- Event Listeners y Arranque ---\
\
// Asocia la funci\'f3n nextQuestion al bot\'f3n "Siguiente"\
nextButton.addEventListener('click', nextQuestion);\
\
// Asocia la funci\'f3n restartQuiz al bot\'f3n "Volver a Empezar"\
restartButton.addEventListener('click', restartQuiz);\
\
// Inicia el juego\
document.addEventListener('DOMContentLoaded', loadQuestion);}