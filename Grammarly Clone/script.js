let val = prompt("Enter the character limit");
let charCount = document.getElementById("textarea");
let totalCount = document.getElementById("total-count");
let remainingCount = document.getElementById("remaining-count");
remainingCount.innerText = val;

let userChar = 0;

const updateCounter = () => {
  userChar = charCount.value.length;
  totalCount.innerText = userChar;
  remainingCount.innerText = val - userChar;
};

charCount.addEventListener("keyup", () => updateCounter());

const copyText = () => {
  charCount.select();
  navigator.clipboard.writeText(charCount.value);
};
