const byId = id => document.getElementById(id);

window.addEventListener("load", () => {
  setTimeout(() => {
    document.querySelector(".boot-loader").classList.add("done");
    document.querySelector(".app-shell").classList.add("ready");
  }, 450);
});

function updateCountdown() {
  const now = new Date();
  let target = new Date(now.getFullYear(), 11, 25, 0, 0, 0);
  if (now >= target) target = new Date(now.getFullYear() + 1, 11, 25, 0, 0, 0);
  const seconds = Math.max(0, Math.floor((target - now) / 1000));
  byId("days").textContent = Math.floor(seconds / 86400);
  byId("hours").textContent = Math.floor(seconds % 86400 / 3600);
  byId("minutes").textContent = Math.floor(seconds % 3600 / 60);
  byId("seconds").textContent = seconds % 60;
}
updateCountdown();
setInterval(updateCountdown, 1000);

function showScene(name) {
  document.querySelectorAll(".scene").forEach(scene => scene.classList.toggle("active", scene.id === name));
  window.scrollTo({top: 0, behavior: "smooth"});
}
document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => showScene(button.dataset.go));
});

const modal = byId("interlude");
const buildingCopy = {
  "Elf Workshop": ["🏭", "Elf Workshop", "The elves are busy building toys, wrapping gifts and checking their lists. This is your workshop preview!"],
  "Gingerbread House": ["🍪", "Gingerbread House", "The kitchen smells like cinnamon and warm cookies. Your festive kitchen visit starts here!"],
  "Reindeer Stables": ["🦌", "Reindeer Stables", "The reindeer are getting ready for their most important night of the year."],
  "Elf Clubhouse": ["🎄", "Elf Clubhouse", "The elves are taking a little break and getting ready for more Christmas fun."],
  "Post Office": ["📮", "Post Office", "The North Pole post office is ready for letters from around the world."]
};
function openModal(icon, title, copy) {
  byId("modal-icon").textContent = icon;
  byId("modal-title").textContent = title;
  byId("modal-copy").textContent = copy;
  modal.hidden = false;
}
document.querySelectorAll("[data-building]").forEach(button => {
  button.addEventListener("click", () => {
    const item = buildingCopy[button.dataset.building];
    openModal(...item);
  });
});
document.querySelectorAll("[data-game]").forEach(button => {
  button.addEventListener("click", () => openModal("🎮", button.dataset.game, "This is a game placeholder. Add your own game rules, artwork and interactions to turn it into a playable activity."));
});
document.querySelectorAll(".modal-close,.modal-ok").forEach(button => button.addEventListener("click", () => modal.hidden = true));
modal.addEventListener("click", event => { if (event.target === modal) modal.hidden = true; });

let soundOn = false;
byId("sound-toggle").addEventListener("click", event => {
  soundOn = !soundOn;
  event.currentTarget.textContent = soundOn ? "♫ On" : "♫";
  event.currentTarget.setAttribute("aria-label", soundOn ? "Turn sound off" : "Turn sound on");
});
