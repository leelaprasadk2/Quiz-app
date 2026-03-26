document.addEventListener("DOMContentLoaded",()=>
{
    const startBtn=document.getElementById("start-btn");
    const restartBtn=document.getElementById("restart-btn");
    const nextBtn=document.getElementById("next-btn");
    const resultContainer=document.getElementById("result-container");
    const questionContainer=document.getElementById("question-container");
    const questionText=document.getElementById("question-text");
    const choices_list=document.getElementById("choices-list");
    const scores=document.getElementById("score");
    
    const questions=[
        {
      question: "What is the capital of France?",
      choices: ["Paris", "London", "Berlin", "Madrid"],
      answer: "Paris",
    },
    {
      question: "Which planet is known as the Red Planet?",
      choices: ["Mars", "Venus", "Jupiter", "Saturn"],
      answer: "Mars",
    },
    {
      question: "Who wrote 'Hamlet'?",
      choices: [
        "Charles Dickens",
        "Jane Austen",
        "William Shakespeare",
        "Mark Twain",
      ],
      answer: "William Shakespeare",
    },
    ]
    let currentindex=0;
    let score=0;

    startBtn.addEventListener("click",startQuiz);
    restartBtn.addEventListener("click",()=>
    {
        score=0;
        currentindex=0;
        startQuiz();

    })
    nextBtn.addEventListener("click",()=>
    {
        currentindex++;
        if(currentindex<questions.length)
        {
            showQuestions();
        }
        else{
            showResult();
        }
    })

    function startQuiz()
    {
        startBtn.classList.add("hidden");
        questionContainer.classList.remove("hidden");
        resultContainer.classList.add("hidden");
        showQuestions();
    }

    function showQuestions()
    {
      nextBtn.classList.add("hidden");
      questionText.textContent=questions[currentindex].question
      choices_list.innerHTML="";
      questions[currentindex].choices.forEach(c=>
      {
        const li=document.createElement("li");
        li.textContent=c;
        li.addEventListener("click",()=>correctans(c));
        choices_list.appendChild(li);
        
      });
    }
    function correctans(choice)
    {
      if(choice===questions[currentindex].answer)
      {
        score++;
      }
      nextBtn.classList.remove("hidden");
    }

    function showResult()
    {
        questionContainer.classList.add("hidden");
        resultContainer.classList.remove("hidden"); 
        restartBtn.classList.remove("hidden");
        scores.textContent=`${score} out of ${questions.length}`;

    }

   



})