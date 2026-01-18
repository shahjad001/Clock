// Main Button
const btnContainer = document.querySelector(".btn-container");
const btn = document.createElement("button");
btn.innerText = "See Magic";
btn.classList.add("btn");
btnContainer.append(btn);

// Tick Sound + Theme
const tick = document.getElementById("tick");
btn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  tick.currentTime = 0;
  tick.play();
});

// Clock Logic
function updateRomanClocks() {
  document.querySelectorAll(".roman-clock").forEach(clock => {
    const zone = clock.dataset.zone;
    const now = new Date(
      new Date().toLocaleString("en-US", { timeZone: zone })
    );

    const sec = now.getSeconds();
    const min = now.getMinutes();
    const hr  = now.getHours() % 12;

    clock.querySelector(".second").style.transform = `rotate(${sec * 6}deg)`;
    clock.querySelector(".minute").style.transform = `rotate(${min * 6 + sec * 0.1}deg)`;
    clock.querySelector(".hour").style.transform   = `rotate(${hr * 30 + min * 0.5}deg)`;
  });
}

setInterval(updateRomanClocks, 1000);
updateRomanClocks();

// Mini button interaction
document.querySelectorAll(".mini-btn").forEach(btn => {
  btn.addEventListener("click", e => {
    const box = e.target.closest(".divProperty");
    box.style.transform = "scale(1.05)";
    setTimeout(() => box.style.transform = "", 300);
  });
});
