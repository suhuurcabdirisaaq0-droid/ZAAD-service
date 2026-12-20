const screenContent = document.getElementById("screenContent");

let balance = 125;
let currentService = "";

function showMainMenu() {
  screenContent.innerHTML = `
    <div class="menu-head">
      <strong>ZAAD</strong>
      <small>WELCOME TO MOBILE SERVICES</small>
    </div>
    <p class="menu-message">Dooro adeegga aad rabto:</p>
    <div class="menu-options">
      <button class="menu-option" data-service="zaad"><span>1</span> ZAAD Services</button>
      <button class="menu-option" data-service="bank"><span>2</span> Dahabshiil Bank</button>
      <button class="menu-option" data-service="dara"><span>3</span> Daarasalaam Bank</button>
      <button class="menu-option" data-service="taaj"><span>4</span> TAAJ Services</button>
      <button class="menu-option" data-service="balance"><span>5</span> Hubi Haraaga</button>
      <button class="menu-option" data-service="send"><span>6</span> Dir Lacag</button>
      <button class="menu-option" data-service="airtime"><span>7</span> Ku Shubo</button>
      <button class="menu-option" data-service="history"><span>8</span> Taariikhda</button>
      <button class="menu-option" data-service="support"><span>9</span> Caawimaad</button>
      <button class="menu-option back-option" data-service="exit">0 · Ka bax</button>
    </div>
    <p class="menu-message">DEMO KELIYA — adeegyada bangiyada iyo lacag diristu ma aha kuwo dhab ah.</p>
  `;

  screenContent.querySelectorAll("[data-service]").forEach(btn => {
    btn.addEventListener("click", () => chooseService(btn.dataset.service));
  });
}

function chooseService(service) {
  currentService = service;

  const services = {
    zaad: ["ZAAD SERVICES", "Adeegyada ZAAD: Hubi haraaga, dir lacag, ku shubo."],
    bank: ["DAHABSHIIL BANK", "Adeegga Dahabshiil Bank waa DEMO."],
    dara: ["DAARASALAAM BANK", "Adeegga Daarasalaam Bank waa DEMO."],
    taaj: ["TAAJ SERVICES", "Adeegga TAAJ waa DEMO."],
    balance: ["HARAAGA", `Haraagaaga demo-ga waa $${balance.toFixed(2)}.`],
    history: ["TAARIIKHDA", "Wax lacag-bixin dhab ah lama samayn."],
    support: ["CAAWIMAAD", "Ku soo dhowow adeegga caawimaadda ZAAD."],
    exit: ["MAHADSANID", "Waad ka baxday ZAAD Demo."]
  };

  if (service === "send" || service === "airtime") {
    showPaymentForm(service);
    return;
  }

  const [title, message] = services[service];

  screenContent.innerHTML = `
    <div class="menu-head"><strong>${title}</strong><small>DEMO SERVICE</small></div>
    <p class="menu-message">${message}</p>
    <button class="small-action" id="back">↩ Main Menu</button>
  `;

  document.getElementById("back").addEventListener("click", showMainMenu);
}

function showPaymentForm(service) {
  const title = service === "send" ? "DIR LACAG" : "KU SHUBO";

  screenContent.innerHTML = `
    <div class="menu-head"><strong>ZAAD</strong><small>${title}</small></div>
    ${service === "send" ? '<input id="phone" class="dial-input" placeholder="Telefoonka">' : ""}
    <input id="amount" class="dial-input" type="number" min="0.01" placeholder="Lacagta ($)">
    <button class="small-action" id="confirm">Xaqiiji DEMO</button>
    <button class="small-action" id="back">Dib ugu noqo</button>
  `;

  document.getElementById("confirm").addEventListener("click", () => {
    const amount = Number(document.getElementById("amount").value);

    if (!Number.isFinite(amount) || amount <= 0) {
      alert("Geli lacag sax ah.");
      return;
    }

    if (service === "send") {
      const phone = document.getElementById("phone").value.trim();
      if (!/^\d{7,12}$/.test(phone)) {
        alert("Geli telefoon sax ah.");
        return;
      }
    }

    if (amount > balance) {
      alert("Haraaga suhur-ga kuguma filna.");
      return;
    }

    balance -= amount;
    showResult("GUUL!", `Hawsha suhuur-ga waa dhammaatay. Haraaga cusub: $${balance.toFixed(2)}`);
  });

  document.getElementById("back").addEventListener("click", showMainMenu);
}

function showResult(title, message) {
  screenContent.innerHTML = `
    <div class="menu-head"><strong>ZAAD</strong><small>DEMO</small></div>
    <h2>${title}</h2>
    <p class="menu-message">${message}</p>
    <button class="small-action" id="back">Main Menu</button>
  `;

  document.getElementById("back").addEventListener("click", showMainMenu);
}

function startDialer() {
  const input = document.getElementById("dialInput");
  const keypad = document.getElementById("keypad");
  const call = document.getElementById("callBtn");
  const del = document.getElementById("deleteBtn");

  if (!input || !keypad || !call || !del) return;

  keypad.addEventListener("click", e => {
    const key = e.target.closest("[data-key]");
    if (key) input.value += key.dataset.key;
  });

  del.addEventListener("click", () => {
    input.value = input.value.slice(0, -1);
  });

  call.addEventListener("click", () => {
    if (input.value === "*888#") showMainMenu();
    else alert("Garaac *888#.");
  });
}

startDialer();
