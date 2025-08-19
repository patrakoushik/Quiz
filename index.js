document.addEventListener('DOMContentLoaded', () => {

  const startbtn = document.getElementById("start-btn");
  const nextbtn = document.getElementById("next-btn");
  const restartbtn = document.getElementById("restart");
  const questioncontainer = document.getElementById("question_container");
  const questiontext = document.getElementById("question-text");
  const choiceslist = document.getElementById("choice-list");
  const resultcontainer = document.getElementById("result_container");
  const scoredisplay = document.getElementById("score");
  const message=document.getElementById('message')
  
  

  const questions = [
    {
      question: "What is the capital of France?",
      choices: ["Paris", "London", "Berlin", "Madrid"],
      answer: "Paris"
    },
    {
      question: "Which planet is known as the Red Planet?",
      choices: ["Mars", "Venus", "Jupiter", "Saturn"],
      answer: "Mars"
    },
    {
      question: "What is the capital of India?",
      choices: ["Kolkata", "Delhi", "Mumbai", "New Delhi"],
      answer: "New Delhi"
    }
  ];
  console.log(questions.length);
  

  let currentquestionindex = 0;
  let score = 0;
  startbtn.addEventListener('click', startquiz);
  nextbtn.addEventListener('click', () => {
    currentquestionindex++;
    if (currentquestionindex < questions.length) {
      showQuestion();
    } else {
      showresult();
    }
  });
 restartbtn.addEventListener('click', () => {
    currentquestionindex = 0;
    score = 0;
    resultcontainer.classList.add('hidden');
    restartbtn.classList.add('hidden');
    scoredisplay.classList.add('hidden');
    startquiz();
  });

  function startquiz() {
    startbtn.classList.add('hidden');
    resultcontainer.classList.add('hidden');
    questioncontainer.classList.remove('hidden');
    showQuestion();
  }

  function showQuestion() {
    nextbtn.classList.remove('hidden');
    questiontext.textContent = questions[currentquestionindex].question;
    choiceslist.innerHTML = "";

    questions[currentquestionindex].choices.forEach((choice) => {
      const li = document.createElement('li');
      li.textContent = choice;
      li.addEventListener('click', () => selectanswer(choice));
      choiceslist.appendChild(li);
    });
  }

  function selectanswer(choice) {
    const correctAnswer = questions[currentquestionindex].answer;
    if (choice === correctAnswer) {
      score++;
    }

    nextbtn.classList.remove("hidden");
  }

  function showresult() {
    questioncontainer.classList.add('hidden');
    resultcontainer.classList.remove('hidden');
    scoredisplay.textContent = `${score} out of ${questions.length}`;
    scoredisplay.classList.remove('hidden');
    restartbtn.classList.remove('hidden');
  if (score === 0) {
  const p = document.createElement('div');
  p.textContent = "Try next time";
message.appendChild(p);
}
  }

});
