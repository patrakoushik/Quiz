document.addEventListener('DOMContentLoaded',()=>{

    const startbtn=document.getElementById("start-btn");
   const nextbtn=document.getElementById("next-btn");
   const restartbtn=document.getElementById("restart")
   const questioncontainer=document.getElementById("question_container");
   const questiontext=document.getElementById("question-text")
   const choiceslist=document.getElementById("choice-list");
   const resultcontainer=document.getElementById("result_container") 
   const scoredisplay=document.getElementById("score")
   
    const questions=[
        {
          question:"what is a capital of france ?",
          choices:["paris","london","berlin","madrid"],
          answer:"paris"
        },
        {
        question:"whice planet is know as red planet?",
          choices:["mars","venus","jupiter","saturn"],
          answer:"mars" 
        },
        {
        question:"what is a capital of india?",
          choices:["kolkata","delhi","mumbai","newdelhi"],
          answer:"newdelhi"
        }
    ];
    
    let currentquestionindex=0
    let score=0

     startbtn.addEventListener('click',startquiz)
     nextbtn.addEventListener('click',()=>{
        currentquestionindex++
        if(currentquestionindex < questions.length){
            showQuestion()
        }
        else{
            showresult()
        }
     })
     restartbtn.addEventListener('click',()=>{
        currentquestionindex=0
        score=0
        resultcontainer.classList.add('hidden')
        startquiz();
     })


     function startquiz(){
        startbtn.classList.add('hidden');
        resultcontainer.classList.add('hidden')
        questioncontainer.classList.remove('hidden')
        showQuestion()
     }
     function showQuestion(){
        nextbtn.classList.add('hidden'),
        questiontext.textContent=questions[currentquestionindex].question;
        choiceslist.innerHTML=""//
        questions[currentquestionindex].choices.forEach(choice =>{
            const li=document.createElement('li')
            li.textContent=choice
            li.addEventListener('click',()=>selectanswer(choice))
            choiceslist.appendChild(li);
        })
     }
     function selectanswer(choice){
      const correctAnswer=questions[currentquestionindex].answer
      if(choice === correctAnswer){
        score++
      }
      nextbtn.classList.remove("hidden");
     }
     function showresult(){
        //  questioncontainer.classList.add('hidden');
        //  resultcontainer.classList.remove('hidden');
        //  scoredisplay.textContent=`${score} out of ${questions.length}`
        questioncontainer.classList.add('hidden');   // hide questions
    resultcontainer.classList.remove('hidden'); // show results

    scoreElement.textContent = `Your score: ${score}`;
    scoreElement.classList.remove('hidden');    // make score visible

    restartbtn.classList.remove('hidden');
        
     }
//     function showresult() {
    // questioncontainer.classList.add('hidden');   // hide questions
    // resultcontainer.classList.remove('hidden'); // show results

    // scoreElement.textContent = `Your score: ${score}`;
    // scoreElement.classList.remove('hidden');    // make score visible

    // restartbtn.classList.remove('hidden');      // show restart button
// }


})
