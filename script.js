const form = document.getElementById("brief-form");
const result = document.getElementById("result");
const summary = document.getElementById("summary");
const notice = document.getElementById("notice");
const telegram = document.getElementById("telegram");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = (id) => document.getElementById(id).value.trim();
  summary.value = ["Заявка на разработку", "Тип: " + value("type"),
    "Бюджет: " + (value("budget") || "Не указан"),
    "Срок: " + (value("deadline") || "Не указан"), "", value("details")].join("\n");
  const username = (window.SITE_CONFIG?.telegram || "").replace(/^@/, "").trim();
  const valid = /^[a-zA-Z][a-zA-Z0-9_]{4,31}$/.test(username);
  telegram.hidden = !valid;
  if (valid) telegram.href = "https://t.me/" + username + "?text=" + encodeURIComponent(summary.value);
  result.hidden = false;
  notice.textContent = valid ? "Отправьте заявку через Telegram или скопируйте текст." : "Скопируйте текст заявки для отправки.";
  result.scrollIntoView({behavior: "smooth", block: "nearest"});
});
document.getElementById("copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(summary.value);
    notice.textContent = "Заявка скопирована.";
  } catch {
    summary.focus(); summary.select();
    notice.textContent = "Текст выделен. Нажмите Ctrl+C или скопируйте его вручную.";
  }
});
