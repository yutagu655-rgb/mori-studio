const allowedNicknames = ["yulloo"];
const gate = document.querySelector("#access-gate");
const form = document.querySelector("#access-form");
const nickname = document.querySelector("#nickname");
const error = document.querySelector("#access-error");
const tabs = [...document.querySelectorAll(".app-tab[data-app]")];
const views = [...document.querySelectorAll(".view[data-view]")];
const toast = document.querySelector("#toast");
let toastTimer;

function unlock() {
  gate.classList.add("hidden");
  nickname.blur();
}

if (sessionStorage.getItem("autoos-preview-access") === "yulloo") unlock();

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = nickname.value.trim().toLowerCase();
  if (!allowedNicknames.includes(value)) {
    error.textContent = "このニックネームは許可されていません";
    nickname.select();
    return;
  }
  sessionStorage.setItem("autoos-preview-access", value);
  unlock();
});

function openApp(name) {
  tabs.forEach((tab) => {
    const active = tab.dataset.app === name;
    tab.classList.toggle("active", active);
    if (active) tab.setAttribute("aria-current", "page");
    else tab.removeAttribute("aria-current");
  });
  views.forEach((view) => {
    const active = view.dataset.view === name;
    view.hidden = !active;
    view.classList.toggle("active", active);
  });
}

tabs.forEach((tab) => tab.addEventListener("click", () => openApp(tab.dataset.app)));
document.querySelectorAll("[data-open-app]").forEach((button) => {
  button.addEventListener("click", () => openApp(button.dataset.openApp));
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2600);
}

function togglePlayback(button) {
  const paused = button.textContent.trim() === "Ⅱ";
  button.textContent = paused ? "▶" : "Ⅱ";
  button.setAttribute("aria-label", paused ? "再生" : "一時停止");
  showToast(paused ? "デモを一時停止しました" : "デモを再生しています");
}

document.querySelector("#play-button").addEventListener("click", (event) => togglePlayback(event.currentTarget));
document.querySelector("[data-play]").addEventListener("click", (event) => togglePlayback(event.currentTarget));

document.querySelector(".favorite-button").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const favorite = button.getAttribute("aria-pressed") !== "true";
  button.setAttribute("aria-pressed", String(favorite));
  button.textContent = favorite ? "♥" : "♡";
  showToast(favorite ? "お気に入りに追加しました" : "お気に入りから削除しました");
});

document.querySelector("#accent-toggle").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const enabled = button.getAttribute("aria-pressed") !== "true";
  button.setAttribute("aria-pressed", String(enabled));
  document.body.classList.toggle("accent-on", enabled);
  showToast(enabled ? "アンビエントライトを変更しました" : "標準カラーに戻しました");
});

function assistantDemo() {
  showToast("音声アシスタントはコンセプト機能です");
}

document.querySelector("#voice-button").addEventListener("click", assistantDemo);
document.querySelector("#assistant-shortcut").addEventListener("click", assistantDemo);

function updateClock() {
  document.querySelector("#clock").textContent = new Intl.DateTimeFormat("ja-JP", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

updateClock();
window.setInterval(updateClock, 30_000);
