const screens = [...document.querySelectorAll('.screen')];
function showScreen(id){screens.forEach(s=>s.classList.toggle('active',s.id===id));window.scrollTo({top:0,behavior:'smooth'});}
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>showScreen(b.dataset.go)));

const deliveryEmoji=document.getElementById('deliveryEmoji');
const deliveryMessage=document.getElementById('deliveryMessage');
document.getElementById('hugButton').addEventListener('click',()=>{
  deliveryEmoji.textContent='🤗💚'; deliveryMessage.textContent='Hug delivered from Mumbai! Hold it for at least 5 seconds. No skipping. 😌';
});
document.getElementById('kissButton').addEventListener('click',()=>{
  deliveryEmoji.textContent='😘💋'; deliveryMessage.textContent='One flying kiss successfully delivered to Ahmedabad. Check your cheek! 😂';
});

const questions=[
  'When are you taking me on a proper date?',
  'Will you make time for a little Mumbai-to-Ahmedabad catch-up?',
  'Do you agree that Mr. Busy deserves a break and a smile?',
  'Will you accept one very long hug when we meet?'
];
let q=0;
const qText=document.getElementById('questionText'), qNum=document.getElementById('questionNumber');
const answer=document.getElementById('answerMessage'), next=document.getElementById('nextQuestion');
function renderQuestion(){qText.textContent=questions[q];qNum.textContent=`QUESTION ${q+1} OF ${questions.length}`;answer.textContent='Choose wisely. The auditor is watching.';next.classList.add('hidden');}
document.getElementById('yesButton').addEventListener('click',()=>{answer.textContent=['Approved! This answer has been accepted by the Mumbai department. 😎','Good. Calendar invitation pending!','Correct. Please proceed to smile.','Noted. This is now an official mission. 🤗'][q];next.classList.remove('hidden');});
document.getElementById('noButton').addEventListener('click',()=>{answer.textContent=['Error 404: No is not an acceptable date plan. Recalculate, Mr. Auditor. 😂','Your answer has been sent for review. Try again!','Objection overruled. You still deserve a break.','Please reconsider. The hug department is very serious. 😌'][q];});
next.addEventListener('click',()=>{q=(q+1)%questions.length;renderQuestion();});
document.getElementById('restartButton').addEventListener('click',()=>{q=0;renderQuestion();showScreen('welcome');});

// Add your own media files later in the matching folders.
// Example: voice/virtual-hug.m4a and music/christmas.mp3
const audioFiles={
  hugAudio:'voice/virtual-hug.m4a',
  kissAudio:'voice/virtual-kiss.m4a',
  missingAudio:'voice/missing-me.m4a',
  motivationAudio:'voice/motivation.m4a'
};
Object.entries(audioFiles).forEach(([id,src])=>{document.getElementById(id).src=src;});
const bg=document.getElementById('backgroundMusic');
bg.src='music/christmas.mp3';
const musicToggle=document.getElementById('musicToggle');
let musicOn=false;
musicToggle.addEventListener('click',async()=>{
  if(!musicOn){try{await bg.play();musicOn=true;musicToggle.textContent='♫ Music: On';}catch(e){musicToggle.textContent='♫ Add music file first';}}
  else{bg.pause();musicOn=false;musicToggle.textContent='♫ Music: Off';}
});
renderQuestion();


// Christmas Gyan submission: playful local confirmation (nothing is sent to a server).
const copyGyanButton = document.getElementById('copyGyanButton');
if (copyGyanButton) {
  copyGyanButton.addEventListener('click', () => {
    const field = document.getElementById('gyanMessage');
    const hint = document.getElementById('gyanHint');
    const gyan = field ? field.value.trim() : '';
    if (!gyan) {
      hint.textContent = 'Excuse me, Mr. Auditor! Mumbai HQ cannot accept an empty Gyan report. 😂';
      if (field) field.focus();
      return;
    }
    hint.textContent = '📩 GYAN SUBMITTED SUCCESSFULLY TO MUMBAI HQ! Your report is now under review. Expect a teasing reply from Mumbai. 😂❤️';
    copyGyanButton.textContent = 'Gyan submitted successfully! ✅';
    copyGyanButton.disabled = true;
  });
}
