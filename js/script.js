const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("siteNav");
const header = document.querySelector(".site-header");

navToggle.addEventListener("click", () => {
  const open = siteNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  });
});

const track = document.getElementById("trialsTrack");
const dotsWrap = document.getElementById("trialsDots");
const slides = [...track.children];
let index = 0;

function slidesPerView() {
  if (window.innerWidth <= 760) return 1;
  if (window.innerWidth <= 1024) return 2;
  return 3;
}

function maxIndex() {
  return Math.max(0, slides.length - slidesPerView());
}

function renderDots() {
  dotsWrap.innerHTML = "";
  for (let i = 0; i <= maxIndex(); i += 1) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Go to trial ${i + 1}`);
    if (i === index) dot.classList.add("active");
    dot.addEventListener("click", () => goTo(i));
    dotsWrap.appendChild(dot);
  }
}

function goTo(next) {
  index = Math.min(Math.max(next, 0), maxIndex());
  const card = slides[0];
  const gap = 18;
  const distance = (card.getBoundingClientRect().width + gap) * index;
  track.style.transform = `translateX(-${distance}px)`;
  [...dotsWrap.children].forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });
}

document.querySelector(".carousel-btn.prev").addEventListener("click", () => {
  goTo(index === 0 ? maxIndex() : index - 1);
});

document.querySelector(".carousel-btn.next").addEventListener("click", () => {
  goTo(index === maxIndex() ? 0 : index + 1);
});

window.addEventListener("resize", () => {
  renderDots();
  goTo(index);
});

renderDots();
goTo(0);

const audio = document.getElementById("audioEl");
const player = document.getElementById("player");
const playerTitle = document.getElementById("playerTitle");
const playerToggle = document.getElementById("playerToggle");
const playerSeek = document.getElementById("playerSeek");
const playerTime = document.getElementById("playerTime");
const playerClose = document.getElementById("playerClose");

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${mins}:${secs}`;
}

function setPlayingState(isPlaying) {
  playerToggle.textContent = isPlaying ? "❚❚" : "▶";
  playerToggle.setAttribute("aria-label", isPlaying ? "Pause" : "Play");
}

document.querySelectorAll(".play-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const src = button.dataset.audio;
    const title = button.dataset.title;
    if (audio.getAttribute("src") !== src) {
      audio.src = src;
    }
    playerTitle.textContent = title;
    player.hidden = false;
    document.body.classList.add("player-open");
    audio.play();
  });
});

playerToggle.addEventListener("click", () => {
  if (audio.paused) audio.play();
  else audio.pause();
});

playerClose.addEventListener("click", () => {
  audio.pause();
  player.hidden = true;
  document.body.classList.remove("player-open");
});

audio.addEventListener("play", () => setPlayingState(true));
audio.addEventListener("pause", () => setPlayingState(false));
audio.addEventListener("timeupdate", () => {
  const progress = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
  playerSeek.value = String(progress);
  playerTime.textContent = formatTime(audio.currentTime);
});

playerSeek.addEventListener("input", () => {
  if (!audio.duration) return;
  audio.currentTime = (Number(playerSeek.value) / 100) * audio.duration;
});

function showStatus(el, message, isError) {
  el.textContent = message;
  el.classList.toggle("error", Boolean(isError));
}

function bindForm(formId, statusId, successMessage) {
  const form = document.getElementById(formId);
  const status = document.getElementById(statusId);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      showStatus(status, "Please complete every field with a valid email.", true);
      form.reportValidity();
      return;
    }
    form.reset();
    showStatus(status, successMessage, false);
  });
}

bindForm("ideaForm", "ideaStatus", "Thank you. Your investigation idea was received.");
bindForm("subscribeForm", "subscribeStatus", "You are subscribed. Watch your inbox for the next trial.");
bindForm("contactForm", "contactStatus", "Message sent. We will get back to you soon.");
bindForm("guestForm", "guestStatus", "Application received. Thank you for offering your story.");

const shareBtn = document.getElementById("shareBtn");
shareBtn.addEventListener("click", async () => {
  const shareData = {
    title: "Fractured Truth",
    text: "Think you know the truth? Listen to Fractured Truth.",
    url: window.location.href,
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
      return;
    }
    await navigator.clipboard.writeText(window.location.href);
    shareBtn.textContent = "Link Copied";
    setTimeout(() => {
      shareBtn.textContent = "Share the Show";
    }, 1800);
  } catch (error) {
    shareBtn.textContent = "Share the Show";
  }
});

const toTop = document.getElementById("toTop");
window.addEventListener("scroll", () => {
  toTop.classList.toggle("show", window.scrollY > 500);
  header.classList.toggle("scrolled", window.scrollY > 8);
});

toTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal(modal) {
  modal.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll(".open-modal").forEach((trigger) => {
  trigger.addEventListener("click", (event) => {
    event.preventDefault();
    openModal(trigger.dataset.modal);
  });
});

document.querySelectorAll(".modal").forEach((modal) => {
  modal.addEventListener("click", (event) => {
    if (event.target === modal || event.target.classList.contains("modal-close")) {
      closeModal(modal);
    }
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  document.querySelectorAll(".modal").forEach((modal) => {
    if (!modal.hidden) closeModal(modal);
  });
});
