const questions = [
{q:"What does HTML stand for?",a:["Hyper Text Markup Language","High Text Machine Language","Hyper Tabular Markup Language","None"],c:0},
{q:"Which language is used for styling web pages?",a:["HTML","CSS","Java","Python"],c:1},
{q:"Which is a JavaScript framework?",a:["Laravel","Django","React","Flask"],c:2},
{q:"Which tag is used for JavaScript?",a:["<js>","<script>","<javascript>","<code>"],c:1},
{q:"Which is not a programming language?",a:["Python","HTML","Java","C++"],c:1},
{q:"What does CPU stand for?",a:["Central Processing Unit","Computer Personal Unit","Central Program Unit","Control Processing Unit"],c:0},
{q:"Which is frontend language?",a:["Node.js","React","MongoDB","SQL"],c:1},
{q:"Which company developed Java?",a:["Google","Microsoft","Sun Microsystems","IBM"],c:2},
{q:"Which is database?",a:["React","MongoDB","HTML","CSS"],c:1},
{q:"Which protocol is used for web?",a:["HTTP","FTP","SMTP","POP"],c:0},

{q:"What does CSS stand for?",a:["Cascading Style Sheets","Computer Style Sheets","Creative Style System","Color Style Sheets"],c:0},
{q:"Which is not OS?",a:["Windows","Linux","Mac","Oracle"],c:3},
{q:"Which is backend language?",a:["HTML","CSS","Node.js","Bootstrap"],c:2},
{q:"Which stores temporary data?",a:["RAM","ROM","Hard Disk","SSD"],c:0},
{q:"What is Git?",a:["Compiler","Version control","Browser","Database"],c:1},
{q:"Which is cloud platform?",a:["Firebase","Photoshop","VS Code","Chrome"],c:0},
{q:"What is SQL?",a:["Query Language","Programming Language","OS","Browser"],c:0},
{q:"Which is AI language?",a:["Python","HTML","CSS","XML"],c:0},
{q:"Which is NOT browser?",a:["Chrome","Firefox","Edge","Ubuntu"],c:3},
{q:"What does WWW stand for?",a:["World Wide Web","Wide World Web","Web World Wide","None"],c:0},

{q:"Which is mobile OS?",a:["Windows","Linux","Android","DOS"],c:2},
{q:"Which is coding platform?",a:["LeetCode","YouTube","Instagram","WhatsApp"],c:0},
{q:"Which is NoSQL DB?",a:["MySQL","PostgreSQL","MongoDB","Oracle"],c:2},
{q:"Which is markup language?",a:["Python","HTML","Java","C"],c:1},
{q:"Which company made Windows?",a:["Google","Apple","Microsoft","IBM"],c:2},
{q:"Which is CSS framework?",a:["React","Angular","Bootstrap","Node"],c:2},
{q:"Which is programming paradigm?",a:["OOP","WWW","DNS","FTP"],c:0},
{q:"Which is IDE?",a:["VS Code","Chrome","Firebase","Git"],c:0},
{q:"Which is scripting language?",a:["Python","HTML","SQL","CSS"],c:0}
];

let index = 0;
let score = 0;
let timer = 15;
let interval;

function startQuiz(){
  const name = document.getElementById("name").value.trim();
  if(!name){
    alert("Please enter your name");
    return;
  }
  localStorage.setItem("name", name);
  document.getElementById("startBox").classList.add("hidden");
  document.getElementById("quizBox").classList.remove("hidden");
  showQuestion();
  startTimer();
}

function showQuestion(){
  const q = questions[index];
  document.getElementById("question").innerText = `Q${index+1}. ${q.q}`;
  const optBox = document.getElementById("options");
  optBox.innerHTML = "";
  document.getElementById("feedback").innerText = "";

  q.a.forEach((opt,i)=>{
    const div = document.createElement("div");
    div.className = "option";
    div.innerText = opt;
    div.onclick = ()=>checkAnswer(i);
    optBox.appendChild(div);
  });
}

function checkAnswer(i){
  clearInterval(interval);
  if(i === questions[index].c){
    score++;
    document.getElementById("feedback").innerText = "✅ Good! Correct Answer";
    document.getElementById("feedback").className = "correct";
  } else {
    document.getElementById("feedback").innerText = "❌ Wrong Answer";
    document.getElementById("feedback").className = "wrong";
  }
}

function nextQuestion(){
  index++;
  if(index < questions.length){
    timer = 15;
    showQuestion();
    startTimer();
  } else {
    finishQuiz();
  }
}

function startTimer(){
  document.getElementById("timer").innerText = `⏱ ${timer}s`;
  interval = setInterval(()=>{
    timer--;
    document.getElementById("timer").innerText = `⏱ ${timer}s`;
    if(timer <= 0) nextQuestion();
  },1000);
}

function finishQuiz(){
  localStorage.setItem("score", score);
  window.location.href = "certificate.html";
}