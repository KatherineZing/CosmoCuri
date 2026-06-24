window.addEventListener('error', (event)=>{
  const statusMessage = document.getElementById('statusMessage');
  if(statusMessage){
    statusMessage.textContent = 'Cosmo Curi encountered an error. Open the browser console for details.';
  }
  console.error('Unhandled error:', event.error || event.message || event);
});

window.addEventListener('unhandledrejection', (event)=>{
  const statusMessage = document.getElementById('statusMessage');
  if(statusMessage){
    statusMessage.textContent = 'Cosmo Curi encountered a promise error. Open the browser console for details.';
  }
  console.error('Unhandled promise rejection:', event.reason);
});

document.addEventListener('DOMContentLoaded',()=>{
  const get = (id)=>document.getElementById(id);
  const startBtn = get('startBtn');
  const statusMessage = get('statusMessage');
  const backBtn = get('backBtn');
  const lessonBackBtn = get('lessonBackBtn');
  const continueBtn = get('continueBtn');
  const backToLessonBtn = get('backToLessonBtn');
  const bluePlanet = get('bluePlanet');
  const welcome = document.querySelector('.welcome-screen');
  const grades = document.querySelector('.grades-screen');
  const lessonScreen = document.querySelector('.lesson-screen');
  const lessonScrollScreen = document.querySelector('.lesson-scroll-screen');
  const gradesGrid = get('gradesGrid');

  const missing = [];
  if(!startBtn) missing.push('startBtn');
  if(!statusMessage) missing.push('statusMessage');
  if(!backBtn) missing.push('backBtn');
  if(!lessonBackBtn) missing.push('lessonBackBtn');
  if(!continueBtn) missing.push('continueBtn');
  if(!backToLessonBtn) missing.push('backToLessonBtn');
  if(!welcome) missing.push('welcome screen');
  if(!grades) missing.push('grades screen');
  if(!lessonScreen) missing.push('lesson screen');
  if(!lessonScrollScreen) missing.push('lesson scroll screen');
  if(!gradesGrid) missing.push('gradesGrid');

  if(missing.length){
    const message = `Cosmo Curi is missing required DOM elements: ${missing.join(', ')}.`;
    if(statusMessage){
      statusMessage.textContent = message;
    }
    console.error(message);
    return;
  }

  function setBluePlanetPosition(x, y){
    if(bluePlanet){
      bluePlanet.setAttribute('transform', `translate(${x},${y})`);
    }
  }

  function showGrades(){
    welcome.classList.add('hidden');
    lessonScreen.classList.add('hidden');
    grades.classList.remove('hidden');
    setBluePlanetPosition(740,500);
    window.scrollTo({top:0,behavior:'smooth'});
  }
  function showWelcome(){
    grades.classList.add('hidden');
    lessonScreen.classList.add('hidden');
    welcome.classList.remove('hidden');
    setBluePlanetPosition(740,500);
    window.scrollTo({top:0,behavior:'smooth'});
  }
  function showLessonScreen(){
    grades.classList.add('hidden');
    lessonScrollScreen.classList.add('hidden');
    lessonScreen.classList.remove('hidden');
    setBluePlanetPosition(880,620);
    window.scrollTo({top:0,behavior:'smooth'});
  }
  function showLessonScroll(){
    lessonScreen.classList.add('hidden');
    lessonScrollScreen.classList.remove('hidden');
    window.scrollTo({top:0,behavior:'smooth'});
  }

  startBtn.addEventListener('click',showGrades);
  backBtn.addEventListener('click',showWelcome);
  lessonBackBtn.addEventListener('click',showGrades);
  continueBtn.addEventListener('click',showLessonScroll);
  backToLessonBtn.addEventListener('click',showLessonScreen);

  if(statusMessage){
    statusMessage.textContent = 'Cosmo Curi is ready!';
  }

  const gradeLabels = ['Kindergarten'];
  for(let i=1;i<=12;i++) gradeLabels.push(`Grade ${i}`);

  gradeLabels.forEach((label)=>{
    const b = document.createElement('button');
    b.className = 'grade-btn';
    b.textContent = label;
    b.addEventListener('click',()=>{
      if(label === 'Kindergarten'){
        showLessonScreen();
      } else {
        alert(`You picked ${label}. (Lesson pages can be added here)`);
      }
    });
    gradesGrid.appendChild(b);
  });
});
