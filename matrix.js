
const canvas = document.getElementById("matrixRain");
const ctx = canvas.getContext("2d");

canvas.height = window.innerHeight;
canvas.width = window.innerWidth;

const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";
const charArr = chars.split("");
const fontSize = 16;
const columns = canvas.width / fontSize;

let drops = [];
for (let i = 0; i < columns; i++) drops[i] = 1;

function drawMatrix() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.07)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#00ff41";
  ctx.font = fontSize + "px monospace";

  for (let i = 0; i < drops.length; i++) {
    const char = charArr[Math.floor(Math.random() * charArr.length)];
    ctx.fillText(char, i * fontSize, drops[i] * fontSize);

    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i]++;
  }
}

setInterval(drawMatrix, 40);

window.addEventListener("resize", () => {
  canvas.height = window.innerHeight;
  canvas.width = window.innerWidth;
});



const textArray = [
  "Hello, I'm Alok",
  "Web Developer",
  "Creative UI Builder",
  "Hacker-Style Designer"
];

const typingElement = document.querySelector(".typing");
let textIndex = 0, charIndex = 0;

function typeText() {
  if (charIndex < textArray[textIndex].length) {
    typingElement.textContent += textArray[textIndex].charAt(charIndex);
    charIndex++;
    setTimeout(typeText, 80);
  } else setTimeout(eraseText, 1500);
}

function eraseText() {
  if (charIndex > 0) {
    typingElement.textContent = textArray[textIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(eraseText, 40);
  } else {
    textIndex = (textIndex + 1) % textArray.length;
    setTimeout(typeText, 100);
  }
}

document.addEventListener("DOMContentLoaded", () => setTimeout(typeText, 500));



const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});
function openCert(src) {
  document.getElementById("popupImg").src = src;
  document.getElementById("popupViewer").style.display = "flex";
}

function closeCert() {
  document.getElementById("popupViewer").style.display = "none";
}