let step = 0;
let typing = false;
const music = document.getElementById("music");

// FECHA DE INICIO DE SU HISTORIA ❤️
const startDate = new Date("2026-01-23T15:40:00");
const counter = document.getElementById("counter");

const textBox = document.getElementById("text");
const img1 = document.getElementById("img1");
const img2 = document.getElementById("img2");

const steps = [
  {
    text: "Solo quería decirte algo...\nGracias por permitirme conocerte.",
    img: null
  },
  {
    text: "En poco tiempo he podido notar que eres una chica increíble,\nesforzada, trabajadora y con una energía muy especial.",
    img: img1
  },
  {
    text:"Sé que tienes tu carácter,\ny eso también es parte de quien eres.\nAl final, para eso estamos...\npara conocernos poco a poco. 😌",
    img: null
  },
  {
    text: "Ojalá con el tiempo pueda acercarme un poco más a ti.\n\nGracias por ser tú,\nchica influencer 😌✨\n\nY bueno...\nfeliz San Valentín súper adelantado 💙",
    img: img2
  }
];

function typeWriter(text, callback) {
  typing = true;
  textBox.innerHTML = "";
  let i = 0;

  const interval = setInterval(() => {
    textBox.innerHTML += text.charAt(i);
    i++;
    if (i >= text.length) {
      clearInterval(interval);
      typing = false;
      if (callback) callback();
    }
  }, 45);
}

function nextStep() {
  if (typing || step >= steps.length) return;

  textBox.innerHTML = "";
  img1.classList.add("hidden");
  img2.classList.add("hidden");

  const current = steps[step];

  if (current.img) {
    current.img.classList.remove("hidden");
  }

  typeWriter(current.text);
  step++;
}

// Pétalos
function createPetal() {
  const petal = document.createElement("div");
  petal.classList.add("petal");
  petal.innerHTML = "❤";
  petal.style.left = Math.random() * 100 + "vw";
  petal.style.fontSize = (12 + Math.random() * 20) + "px";
  petal.style.animationDuration = (3 + Math.random() * 5) + "s";
  document.body.appendChild(petal);
  setTimeout(() => petal.remove(), 8000);
}

setInterval(createPetal, 300);

function updateCounter() {
  const now = new Date();
  let diff = Math.floor((now - startDate) / 1000);

  const days = Math.floor(diff / 86400);
  diff %= 86400;
  const hours = Math.floor(diff / 3600);
  diff %= 3600;
  const minutes = Math.floor(diff / 60);
  const seconds = diff % 60;

counter.innerHTML =
  `❤️ ${days} días ${hours}h ${minutes}m ${seconds}s conociéndonos ❤️`;

}

setInterval(updateCounter, 1000);
updateCounter();

function nextStep() {
  if (typing || step >= steps.length) return;

  // Iniciar música en el primer toque
  if (step === 0) {
    music.play();
  }

  textBox.innerHTML = "";
  img1.classList.add("hidden");
  img2.classList.add("hidden");

  const current = steps[step];

  if (current.img) {
    current.img.classList.remove("hidden");
  }

  typeWriter(current.text);
  step++;
}

