const screenContent = document.getElementById("screenContent");

let balance = 125;
let currentService = "";

function startDialer() {
  const input = document.getElementById("dialInput");
  const keypad = document.getElementById("keypad");
  const callBtn = document.getElementById("callBtn");
  const deleteBtn = document.getElementById("deleteBtn");

  if (!input || !keypad || !callBtn || !deleteBtn) return;

  keypad.addEventListener("click", (e) => {
    const key = e.target.closest("[data-key]");
    if (key) input.value += key.dataset.key;
  });

  deleteBtn.addEventListener("click", () => {
    input.value = input.value.slice(0, -1);
  });

  callBtn.addEventListener("click", () => {
    if (input.value === "*888#") showMainMenu();
    else alert("Garaac *888# fadlan.");
  });
}

function showMainMenu() {
  screenContent.innerHTML = `
    <div class="menu-head"><strong>ZAAD</strong><small>MAIN MENU · DEMO</small></div>
    <p class="menu-message">Ku soo dhowow ZAAD. Dooro adeegga:</p>
    <div class="menu-options">
      <button class="menu-option" data-service="balance"><span>1</span> Hubi Haraaga</button>
      <button class="menu-option" data-service="send"><span>2</span> Dir Lacag</button>
      <button class="menu-option" data-service="withdraw"><span>3</span> Ka Bixi</button>
      <button class="menu-option" data-service="airtime"><span>4</span> Ku Shubo</button>
      <button class="menu-option" data-service="bill"><span>5</span> Bixi Biil</button>
      <button class="menu-option" data-service="other"><span>6</span> Adeegyo Kale</button>
      <button class="menu-option" data-service="exit">0 · Ka bax</button>
    </div>
    <p class="menu-message">DEMO KELIYA.</p>
  `;

  screenContent.querySelectorAll("[data-service]").forEach(btn => {
    btn.addEventListener("click", () => chooseService(btn.dataset.service));
  });
}

function chooseService(service) {
  currentService = service;

  if (service === "balance") {
    showResult("Haraagaaga", `Haraaga demo-ga waa $${balance.toFixed(2)}`);
    return;
  }

  if (service === "exit") {
    showResult("Mahadsanid", "Waad ka baxday ZAAD Demo.");
    return;
  }

  if (service === "other") {
    showResult("Adeegyo Kale", "Ku soo dhowow adeegyada kale.");
    return;
  }

  const titles = {
    send: "Dir Lacag",
    withdraw: "Ka Bixi Lacag",
    airtime: "Ku Shubo Airtime",
    bill: "Bixi Biil"
  };

  screenContent.innerHTML = `
    <div class="menu-head"><strong>ZAAD</strong><small>DEMO SERVICE</small></div>
    <h2>${titles[service]}</h2>
    ${service === "send" ? '<input id="phone" class="dial-input" placeholder="Lambarka telefoonka">' : ""}
    <input id="amount" class="dial-input" type="number" min="0.01" placeholder="Lacagta ($)">
    <button class="small-action" id="confirm">Xaqiiji</button>
    <button class="small-action" id="back">Dib ugu noqo</button>
  `;

  document.getElementById("confirm").addEventListener("click", processPayment);
  document.getElementById("back").addEventListener("click", showMainMenu);
}

function processPayment() {
  const amount = Number(document.getElementById("amount").value);

  if (!Number.isFinite(amount) || amount <= 0) {
    alert("Geli lacag sax ah.");
    return;
  }

  if (currentService === "send") {
    const phone = document.getElementById("phone").value.trim();
    if (!/^\d{7,12}$/.test(phone)) {
      alert("Geli lambar telefoon sax ah.");
      return;
    }
  }

  if (amount > balance) {
    alert("Haraaga demo-ga kuguma filna.");
    return;
  }

  balance -= amount;

  const messages = {
    send: "Lacagta demo-ga waa la diray.",
    withdraw: "Lacag bixinta demo-ga waa la dhammeeyay.",
    airtime: "Airtime demo ah ayaa lagu shubay.",
    bill: "Biilka demo-ga waa la bixiyay."
  };

  showResult("Guul!", `${messages[currentService]}<br>Lacagta: $${amount.toFixed(2)}<br>Haraaga: $${balance.toFixed(2)}`);
}

function showResult(title, message) {
  screenContent.innerHTML = `
    <div class="menu-head"><strong>ZAAD</strong><small>DEMO SERVICE</small></div>
    <h2>${title}</h2>
    <p class="menu-message">${message}</p>
    <button class="small-action" id="back">Main Menu</button>
    <button class="small-action" id="again">Garaac mar kale</button>
  `;

  document.getElementById("back").addEventListener("click", showMainMenu);
  document.getElementById("again").addEventListener("click", showDialPad);
}

function showDialPad() {
  screenContent.innerHTML = `
    <div class="brand-mark">ZAAD</div>
    <h2>Dial a number</h2>
    <p class="hint">Geli lambarka adeegga</p>
    <input id="dialInput" class="dial-input" placeholder="*888#" readonly>
    <div class="keypad" id="keypad">
      ${["1","2","3","4","5","6","7","8","9","*","0","#"].map(n => `<button data-key="${n}">${n}</button>`).join("")}
    </div>
    <div class="call-row">
      <button id="deleteBtn" class="delete-btn">⌫</button>
      <button id="callBtn" class="call-btn">📞 Call</button>
    </div>
  `;

  startDialer();
}

startDialer();
