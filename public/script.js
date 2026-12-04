// НАСТРОЙКИ: замени значения на свои перед публикацией.
const CONFIG = {
  telegramUrl: "https://t.me/YOUR_CHANNEL",
  telegramUsername: "YOUR_USERNAME", // без символа @
  purchaseUrl: "https://t.me/YOUR_USERNAME",
  reviewUrl: "https://t.me/YOUR_USERNAME",
  price: "799 ₽",
  // Путь к твоему видео в папке public
  videoUrl: "/guide8876.mp4",
  // ДЕМО-КОД. Не используй как настоящую защиту платного контента.
  demoAccessCode: "VIOLET2026"
};

const $ = (id) => document.getElementById(id);
$("buyButton").href = CONFIG.purchaseUrl;
$("buyButton").setAttribute("target", "_blank");
$("buyButton").setAttribute("rel", "noopener noreferrer");
$("buyButton").setAttribute("aria-label", `Оформить доступ за ${CONFIG.price} в Telegram`);
$("buyButton").addEventListener("click", () => {
  const msg = `Здравствуйте! Хочу приобрести доступ к VIOLET за ${CONFIG.price}. Подскажите, пожалуйста, как оплатить и получить код доступа.`;
  try { navigator.clipboard.writeText(msg); } catch (_) {}
});
$("reviewTelegram").href = CONFIG.reviewUrl;
$("footerTelegram").href = CONFIG.telegramUrl;

function showCourseVideo() {
  if (!CONFIG.videoUrl) {
    showToast("Добавь путь к видео в public/script.js");
    return;
  }

  const videoFrame = $("videoFrame");
  const placeholder = document.querySelector(".video-placeholder");
  const videoLock = $("videoLock");
  const oldIframe = $("courseVideo");

  // Прячем заглушку, замок и старый пустой iframe
  if (placeholder) placeholder.hidden = true;
  if (videoLock) videoLock.hidden = true;
  if (oldIframe) oldIframe.remove();
  videoFrame.classList.remove("locked");

  // Если красивый плеер ещё не создан — создаём его
  if (!$("violetPlayer")) {
    const videoEl = document.createElement("video");
    videoEl.id = "violetPlayer";
    videoEl.setAttribute("playsinline", "");
    videoEl.setAttribute("controls", "");
    videoEl.style.width = "100%";
    videoEl.style.height = "100%";
    videoEl.innerHTML = `<source src="${CONFIG.videoUrl}" type="video/mp4" />`;
    
    videoFrame.appendChild(videoEl);

    // Запускаем Plyr, если он подключен в HTML
    if (window.Plyr) {
      new Plyr("#violetPlayer", {
        ratio: "16:9",
        controls: ["play-large", "play", "progress", "current-time", "duration", "mute", "volume", "settings", "pip", "fullscreen"],
        settings: ["speed"]
      });
    }
  }
}

if (localStorage.getItem("violet_demo_user")) showCourseVideo();
$("unlockVideo").addEventListener("click", openModal);

const modal = $("loginModal");
function openModal() { modal.classList.add("open"); modal.setAttribute("aria-hidden", "false"); }
function closeModal() { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); }
$("openLogin").addEventListener("click", openModal);
$("accessLogin").addEventListener("click", openModal);
$("closeLogin").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
$("menuToggle").addEventListener("click", () => document.querySelector(".nav").classList.toggle("mobile-open"));

$("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = $("emailInput").value.trim();
  const code = $("codeInput").value.trim();
  const message = $("formMessage");
  if (code === CONFIG.demoAccessCode) {
    localStorage.setItem("violet_demo_user", email);
    message.textContent = "Демо-доступ активирован. Открываем учебный материал…";
    showCourseVideo();
    message.style.color = "#a9e3be";
    showToast("Демо-вход выполнен");
  } else {
    message.textContent = "Код не подошёл. Проверь его или свяжись с поддержкой.";
    message.style.color = "#ff9caa";
  }
});

function showToast(text) {
  const toast = $("toast");
  toast.textContent = text;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}
