const dialog = document.getElementById("rsvpDialog");
const openRsvp = document.getElementById("openRsvp");
const form = document.getElementById("rsvpForm");
const toast = document.getElementById("toast");
const closeRsvp = document.getElementById("closeRsvp");
const musicToggle = document.getElementById("musicToggle");
const musicText = musicToggle.querySelector(".music-button__text");
const musicPlayer = document.getElementById("musicPlayer");

let isPlaying = false;

musicToggle.addEventListener("click", () => {
  isPlaying = !isPlaying;
  musicToggle.classList.toggle("is-playing", isPlaying);
  musicToggle.setAttribute("aria-pressed", String(isPlaying));
  musicToggle.setAttribute("aria-label", isPlaying ? "Выключить музыку" : "Включить музыку");
  musicText.textContent = isPlaying ? "Звук вкл." : "Музыка";

  if (isPlaying) {
    musicPlayer.play().catch(() => {
      isPlaying = false;
      musicToggle.classList.remove("is-playing");
      musicToggle.setAttribute("aria-pressed", "false");
      musicToggle.setAttribute("aria-label", "Включить музыку");
      musicText.textContent = "Музыка";
    });
  } else {
    musicPlayer.pause();
  }
});

const eventDate = new Date(2026, 11, 25, 18, 0, 0);

function updateCountdown() {
  const remaining = eventDate.getTime() - Date.now();

  if (remaining <= 0) {
    document.getElementById("countdownDays").textContent = "00";
    document.getElementById("countdownHours").textContent = "00";
    document.getElementById("countdownMinutes").textContent = "00";
    document.getElementById("countdownSeconds").textContent = "00";
    return;
  }

  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  document.getElementById("countdownDays").textContent = String(days).padStart(2, "0");
  document.getElementById("countdownHours").textContent = String(hours).padStart(2, "0");
  document.getElementById("countdownMinutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("countdownSeconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
window.setInterval(updateCountdown, 1000);

openRsvp.addEventListener("click", () => {
  dialog.showModal();
});

closeRsvp.addEventListener("click", () => {
  dialog.close();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const nameInput = form.elements.name;
  if (!nameInput.value.trim()) {
    nameInput.reportValidity();
    return;
  }

  const name = nameInput.value.trim();
  const status = form.elements.status.value;
  const comment = form.elements.comment.value.trim();
  const data = new FormData(form);
  const selectedValues = (name) => data.getAll(name);

  if (!status) {
    form.elements.status.reportValidity();
    return;
  }

  const message = [
    "Ответ на новогодний корпоратив",
    "",
    `Имя и фамилия: ${name}`,
    `Статус: ${status}`,
    `Участвовать в конкурсах: ${data.get("contests") || "Не указано"}`,
    `Планирует танцевать: ${data.get("dancing") || "Не указано"}`,
    `Роль на корпоративе: ${data.get("role") || "Не указано"}`,
    `Самое важное: ${selectedValues("priority").join(", ") || "Не указано"}`,
    `Предпочитаемые напитки: ${selectedValues("drinks").join(", ") || "Не указано"}`,
    `Комментарий: ${comment || "Нет"}`
  ].join("\n");

  const whatsappUrl = `https://wa.me/996501966500?text=${encodeURIComponent(message)}`;
  dialog.close();
  toast.textContent = "Ответ открывается в WhatsApp";
  toast.classList.add("is-visible");
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  window.setTimeout(() => toast.classList.remove("is-visible"), 3200);
});
