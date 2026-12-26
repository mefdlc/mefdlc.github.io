const form = document.getElementById("request-form");
const result = document.getElementById("result");
const summary = document.getElementById("summary");
const notice = document.getElementById("notice");
const telegram = document.getElementById("telegram");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  summary.value = document.getElementById("message").value.trim();
  const username = (window.SITE_CONFIG?.telegram || "").trim().replace(/^@/, "");
  const valid = /^[a-zA-Z][a-zA-Z0-9_]{4,31}$/.test(username);
  telegram.hidden = !valid;
  if (valid) telegram.href = "https://t.me/" + username + "?text=" + encodeURIComponent(summary.value);
  notice.textContent = "Сообщение готово. Скопируйте его для отправки.";
  result.hidden = false;
});
document.getElementById("copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(summary.value);
    notice.textContent = "Сообщение скопировано.";
  } catch {
    summary.focus();
    summary.select();
    notice.textContent = "Текст выделен. Скопируйте его вручную.";
  }
});
