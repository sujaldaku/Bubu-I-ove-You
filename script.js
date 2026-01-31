function goYes() {
  showPage("yesPage");
  heartExplosion();
}

function goNo() {
  showPage("noPage");
  shakeScreen();
}

function goHome() {
  showPage("homePage");
}

function showPage(pageId) {
  document.getElementById("homePage").classList.add("hidden");
  document.getElementById("yesPage").classList.add("hidden");
  document.getElementById("noPage").classList.add("hidden");

  document.getElementById(pageId).classList.remove("hidden");
}

/* 💖 HEARTS */
function heartExplosion() {
  for (let i = 0; i < 20; i++) {
    let heart = document.createElement("div");
    heart.innerText = "💖";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "70vh";
    heart.style.fontSize = "24px";
    heart.style.animation = "floatUp 2s ease-out";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 2000);
  }
}

/* 💔 SHAKE */
function shakeScreen() {
  document.body.classList.add("shake");
  setTimeout(() => {
    document.body.classList.remove("shake");
  }, 400);
}

/* Extra animations */
const style = document.createElement("style");
style.innerHTML = `
@keyframes floatUp {
  from { transform: translateY(0); opacity: 1; }
  to { transform: translateY(-150px); opacity: 0; }
}
.shake {
  animation: shake 0.4s;
}
@keyframes shake {
  0% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  50% { transform: translateX(5px); }
  75% { transform: translateX(-5px); }
  100% { transform: translateX(0); }
}
`;
document.head.appendChild(style);
