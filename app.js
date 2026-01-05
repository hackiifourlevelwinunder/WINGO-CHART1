
function updateClock(){
  const now = new Date();
  document.getElementById('time').innerText = now.toLocaleTimeString();
  document.getElementById('date').innerText = now.toDateString();

  const sec = now.getSeconds();
  document.getElementById('timer').innerText =
    String(59-sec).padStart(2,'0');

  let state = 'ENGINE SYNCING';
  if(sec < 20) state = 'DECIDING';
  else if(sec < 41) state = 'ENGINE RUNNING';
  else if(sec < 59) state = 'PREVIOUS';
  else state = 'FINAL LOCK';

  document.getElementById('state').innerText = state;
}
setInterval(updateClock,1000);
updateClock();
