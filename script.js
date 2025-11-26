const WORDS=[
  "dimorfismo","sexual","variabilidad","genética","diploide","haploide","gametos",
  "óvulo","espermatozoide","meiosis","fecundación","reproducción","asexual",
  "ovulíparos","ovíparo","ovíparos","vivíparo","vivíparos","ovovivíparos",
  "polinización","gemación","fragmentación","esporulación","poliembrionía","partenogénesis"
];
const DEFINITIONS={
  "dimorfismo":"Diferencias físicas entre machos y hembras de una misma especie.",
  "sexual":"Tipo de reproducción que mezcla material genético de dos progenitores.",
  "variabilidad":"Diferencias entre individuos de una especie por múltiples causas.",
  "genética":"Estudio de la herencia y la variación de los seres vivos.",
  "diploide":"Célula con dos juegos de cromosomas (2n).",
  "haploide":"Célula con un solo juego de cromosomas (n).",
  "gametos":"Células sexuales: óvulo y espermatozoide.",
  "óvulo":"Gámeto femenino producido en los ovarios.",
  "espermatozoide":"Gámeto masculino producido en los testículos.",
  "meiosis":"División celular que produce gametos haploides y variabilidad.",
  "fecundación":"Unión de óvulo y espermatozoide que forma el cigoto.",
  "reproducción":"Proceso biológico que genera nuevos individuos.",
  "asexual":"Reproducción con un solo progenitor; descendencia muy similar entre sí.",
  "ovulíparos":"Óvulos liberados y fecundados fuera del cuerpo de la hembra.",
  "ovíparo":"Desarrollo del embrión en un huevo fuera del cuerpo.",
  "ovíparos":"Desarrollo del embrión en huevos fuera del cuerpo.",
  "vivíparo":"Desarrollo del embrión dentro de la madre; crías nacen vivas.",
  "vivíparos":"Desarrollo dentro de la madre; crías nacen vivas.",
  "ovovivíparos":"Embrión en huevo dentro del cuerpo sin intercambio placentario.",
  "polinización":"Transferencia de polen que permite formar nuevas semillas.",
  "gemación":"Asexual: nuevo individuo brota del progenitor.",
  "fragmentación":"Asexual: el organismo se divide; cada parte regenera un individuo.",
  "esporulación":"Asexual: producción de esporas que originan nuevos organismos.",
  "poliembrionía":"Asexual: un embrión se divide en varios, generando múltiples crías.",
  "partenogénesis":"Asexual: desarrollo de un embrión sin fecundación."
};
const alphabet=["a","b","c","d","e","f","g","h","i","j","k","l","m","n","ñ","o","p","q","r","s","t","u","v","w","x","y","z"];const attemptsMax=6;const roundEl=document.getElementById("round");const attemptsEl=document.getElementById("attempts");const hangmanEl=document.getElementById("hangman");const wordEl=document.getElementById("word");const keyboardEl=document.getElementById("keyboard");const messageEl=document.getElementById("message");const definitionEl=document.getElementById("definition");const nextBtn=document.getElementById("nextBtn");const restartBtn=document.getElementById("restartBtn");const landingEl=document.getElementById("landing");const gameEl=document.getElementById("game");const startBtn=document.getElementById("startBtn");const timerEl=document.getElementById("timer");
let queue=[];let currentIndex=0;let currentWord="";let normalizedWord="";let revealed=[];let attemptsLeft=attemptsMax;let guessed=new Set();
let timerId=null;let elapsedSec=0;
function formatTime(s){const m=Math.floor(s/60),sec=s%60;return `${String(m).padStart(2,"0")}:${String(sec).padStart(2,"0")}`}
function startTimer(){stopTimer();elapsedSec=0;updateTimer();timerId=setInterval(()=>{elapsedSec++;updateTimer()},1000)}
function stopTimer(){if(timerId){clearInterval(timerId);timerId=null}}
function updateTimer(){if(timerEl)timerEl.textContent=formatTime(elapsedSec)}
function normalize(str){return str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function pickFive(){const copy=[...WORDS];shuffle(copy);return copy.slice(0,5)}
function startGame(){queue=pickFive();currentIndex=0;restartBtn.classList.add("hidden");nextBtn.classList.add("hidden");startTimer();startRound()}
function startRound(){messageEl.textContent="";messageEl.className="message";definitionEl.textContent="";hangmanEl.className="hangman";attemptsLeft=attemptsMax;guessed.clear();currentWord=queue[currentIndex];normalizedWord=normalize(currentWord);revealed=Array.from(currentWord).map(c=>false);roundEl.textContent=`Palabra ${currentIndex+1} de 5`;attemptsEl.textContent=`Intentos: ${attemptsLeft}`;renderWord();renderKeyboard()}
function renderWord(){wordEl.innerHTML="";Array.from(currentWord).forEach((ch,idx)=>{const span=document.createElement("span");span.className="char";span.textContent=revealed[idx]?ch:"";wordEl.appendChild(span)})}
function renderKeyboard(){keyboardEl.innerHTML="";alphabet.forEach(l=>{const btn=document.createElement("button");btn.className="key";btn.textContent=l;btn.disabled=guessed.has(l)||attemptsLeft===0||isFinished();btn.onclick=()=>handleGuess(l);keyboardEl.appendChild(btn)})}
function isFinished(){return revealed.every(Boolean)}
function handleGuess(letter){if(guessed.has(letter)||attemptsLeft===0||isFinished())return;guessed.add(letter);let hit=false;for(let i=0;i<normalizedWord.length;i++){if(normalizedWord[i]===letter){revealed[i]=true;hit=true}}if(!hit){attemptsLeft--;const wrong=attemptsMax-attemptsLeft;hangmanEl.classList.add(`wrong-${wrong}`)}attemptsEl.textContent=`Intentos: ${attemptsLeft}`;renderWord();renderKeyboard();checkEnd()}
function checkEnd(){if(isFinished()){messageEl.textContent="¡Correcto!";messageEl.classList.add("success");definitionEl.textContent=DEFINITIONS[currentWord]||"";showNext()}else if(attemptsLeft===0){messageEl.textContent="Fallaste";messageEl.classList.add("fail");revealed=revealed.map(()=>true);renderWord();definitionEl.textContent=DEFINITIONS[currentWord]||"";showNext()}}
function showNext(){nextBtn.classList.remove("hidden");keyboardEl.querySelectorAll(".key").forEach(b=>b.disabled=true)}
nextBtn.addEventListener("click",()=>{nextBtn.classList.add("hidden");if(currentIndex<queue.length-1){currentIndex++;startRound()}else{endGame()}})
function endGame(){messageEl.textContent="Juego completado";definitionEl.textContent="";restartBtn.classList.remove("hidden");stopTimer()}
restartBtn.addEventListener("click",()=>startGame())
startBtn.addEventListener("click",()=>{landingEl.classList.add("hidden");gameEl.classList.remove("hidden");startGame()})
