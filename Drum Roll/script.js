function removeTransition(e) {
  // e would have lot of functions, but we take e.propertyName which is that matters here
  if (e.propertyName !== "transform") return;
  e.target.classList.remove("playing");
}

function playSound(e) {
  const audio = document.querySelector(`audio[data-key="${e.keyCode}"]`);
  const key = document.querySelector(`div[data-key="${e.keyCode}"]`);
  if (!audio) return;

  key.classList.add("playing");
  console.log(audio);
  audio.currentTime = 0;
  audio.play();
}

const keys = Array.from(document.querySelectorAll(".key"));
keys.forEach((key) => key.addEventListener("transitionend", removeTransition));
window.addEventListener("keydown", playSound);

// Simple when we pressed a key on keyboard, play sound is triggered,

// It looks for an audio element that has a data-key attribute matching the key code of the key that was pressed. The e.keyCode represents the code of the key that was pressed.
