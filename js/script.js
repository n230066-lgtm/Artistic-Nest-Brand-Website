// Artistic Nest - External JavaScript (DOMContentLoaded + addEventListener)

// 1. Good Morning / Afternoon / Evening / Night - based on visitor's local time
function setGreeting() {
  var cardEl = document.getElementById("greeting-card");
  var iconEl = document.getElementById("greeting-icon");
  var greetingEl = document.getElementById("greeting");
  var timeEl = document.getElementById("greeting-time");
  var subEl = document.getElementById("greeting-sub");
  if (!greetingEl) return;

  var now = new Date();
  var hour = now.getHours();
  var text = "";
  var sub = "";
  var icon = "";
  var theme = "";

  if (hour >= 5 && hour < 12) {
    text = "Good Morning";
    icon = "\u2600\ufe0f";
    theme = "greeting--morning";
    sub = "Freshly crafted handmade & vegan goodness awaits your day.";
  } else if (hour >= 12 && hour < 17) {
    text = "Good Afternoon";
    icon = "\uD83C\uDF24\uFE0F";
    theme = "greeting--afternoon";
    sub = "Treat yourself to eco-friendly art & healthy sweets.";
  } else if (hour >= 17 && hour < 21) {
    text = "Good Evening";
    icon = "\uD83C\uDF07";
    theme = "greeting--evening";
    sub = "Discover thoughtful gifts shaped by nature.";
  } else {
    text = "Good Night";
    icon = "\uD83C\uDF19";
    theme = "greeting--night";
    sub = "Browse handmade creations at your own calm pace.";
  }

  greetingEl.textContent = text;
  if (iconEl) iconEl.textContent = icon;
  if (subEl) subEl.textContent = sub;
  if (timeEl) {
    var day = now.toLocaleDateString(undefined, { weekday: "long" });
    var clock = now.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
    timeEl.textContent = day + " \u2022 " + clock;
  }
  if (cardEl) {
    cardEl.className = "greeting-card " + theme;
  }
}

// 2. Copyright year - updates automatically
function setYear() {
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

// 3. Background Music toggle (User-controlled Music On / Music Off)
function setupBackgroundMusic() {
  var music = document.getElementById("backgroundMusic");
  var musicBtn = document.getElementById("musicButton");
  if (!music || !musicBtn) return;

  var label = musicBtn.querySelector("span");

  musicBtn.addEventListener("click", function () {
    if (music.paused) {
      music.play().then(function () {
        musicBtn.classList.add("is-playing");
        if (label) label.textContent = "Turn Music Off";
      }).catch(function () {
        alert("Click Turn Music On again to allow audio playback in your browser.");
      });
    } else {
      music.pause();
      musicBtn.classList.remove("is-playing");
      if (label) label.textContent = "Turn Music On";
    }
  });
}

// 4. Personalise Visit - prompt() with validation + DOM update + alert()
function setupPersonaliseVisit() {
  var btn = document.getElementById("personaliseBtn");
  var banner = document.getElementById("personal-welcome");
  if (!btn || !banner) return;

  btn.addEventListener("click", function () {
    var nameInput = prompt("Welcome to Artistic Nest! What is your first name?");
    if (nameInput === null) return;
    var visitorName = nameInput.trim();
    if (!visitorName) {
      alert("Please enter your name so we can personalise your greeting.");
      return;
    }
    banner.textContent = "Warm handmade wishes to you, " + visitorName + "! Everything here is shaped by nature and made with care.";
    banner.hidden = false;
    alert("Hello " + visitorName + "! Your personalised welcome message is now displayed on the page.");
  });
}

// 5. Custom Gift Quote - prompt() + confirm() + scroll to contact form
function setupGiftQuote() {
  var quoteBtn = document.getElementById("quoteBtn");
  if (!quoteBtn) return;

  quoteBtn.addEventListener("click", function () {
    var occasionInput = prompt("What occasion or custom item are you planning? (e.g., Birthday Gift, Botanical Painting)");
    if (occasionInput === null) return;
    var occasion = occasionInput.trim();
    if (!occasion) {
      alert("Please enter an occasion or item name to request a quote.");
      return;
    }
    var proceed = confirm("Pre-fill the contact form for your custom quote on \"" + occasion + "\"?");
    if (!proceed) return;

    var msg = document.getElementById("msg");
    if (msg) {
      msg.value = "Hi! I would love a custom gift quote for: " + occasion + ".";
    }
    var contact = document.getElementById("contact");
    if (contact) contact.scrollIntoView({ behavior: "smooth" });
  });
}

// 6. Enquire buttons - fill contact form and scroll to it
function setupEnquire() {
  var buttons = document.querySelectorAll(".enquire");
  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.getAttribute("data-item");
      var itemSelect = document.getElementById("item");
      var msg = document.getElementById("msg");
      if (itemSelect) itemSelect.value = item;
      if (msg) msg.value = "Hi! I am interested in " + item + ". Please share details.";
      var contact = document.getElementById("contact");
      if (contact) contact.scrollIntoView({ behavior: "smooth" });
    });
  });
}

// 7. Contact form submit & confirm() clear
function setupForm() {
  var form = document.getElementById("contact-form");
  var clearBtn = document.getElementById("clearFormBtn");
  var ok = document.getElementById("ok");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var nameInput = document.getElementById("name");
    var sender = nameInput ? nameInput.value.trim() : "";
    if (ok) ok.style.display = "block";
    alert("Thank you" + (sender ? ", " + sender : "") + "! Your Artistic Nest enquiry has been noted.");
    form.reset();
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      var shouldClear = confirm("Are you sure you want to clear all fields in the contact form?");
      if (shouldClear) {
        form.reset();
        if (ok) ok.style.display = "none";
      }
    });
  }
}

document.addEventListener("DOMContentLoaded", function () {
  setGreeting();
  setInterval(setGreeting, 60000);
  setYear();
  setupBackgroundMusic();
  setupPersonaliseVisit();
  setupGiftQuote();
  setupEnquire();
  setupForm();

  if (window.AOS) {
    AOS.init({
      duration: 700,
      once: true,
      offset: 60
    });
  }
});
