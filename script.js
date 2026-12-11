const allowedNicknames = ["yulloo"];
const accessGate = document.querySelector("#access-gate");
const accessForm = document.querySelector("#access-form");
const nicknameInput = document.querySelector("#nickname");
const accessError = document.querySelector("#access-error");

function unlockSite() {
  accessGate.classList.add("hidden");
  nicknameInput.blur();
}

if (sessionStorage.getItem("mori-preview-access") === "yulloo") {
  unlockSite();
}

accessForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const nickname = nicknameInput.value.trim().toLowerCase();

  if (allowedNicknames.includes(nickname)) {
    sessionStorage.setItem("mori-preview-access", nickname);
    unlockSite();
  } else {
    accessError.textContent = "このニックネームは許可されていません";
    nicknameInput.select();
  }
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index * 80, 240)}ms`;
  observer.observe(element);
});

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  nav.classList.toggle("open", !open);
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
  });
});
