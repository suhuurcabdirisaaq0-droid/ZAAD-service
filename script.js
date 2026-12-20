const screenContent = document.getElementById("screenContent");

let balance = 125;
let history = [];
let currentService = "";
let pendingAmount = 0;
let pendingPhone = "";

const DEMO_PIN = "1234";

function showMainMenu() {
  screenContent.innerHTML = `
    <div class="menu-head"><strong>ZAAD SERVICE</strong><small>Ku soo dhowow adeegga</small></div>
    <p class="menu-message">Dooro adeegga aad rabto:</p>
    <div class="menu-options">
      ${[
        ["1","ZAAD Services","zaad"],
        ["2","Dahabshiil Bank","bank"],
        ["3","Daarasalaam Bank","dara"],
        ["4","TAAJ Services","taaj"],
        ["5","Hubi Haraaga","balance"],
        ["6","Dir Lacag","send"],
        ["7","Ku Shubo Airtime","airtime"],
        ["8","Taariikhda Lacagaha","history"],
        ["9","Caawimaad","help"],
        ["0","Ka Bax","exit"]
      ].map(([n,name,id]) =>
        `<button class="menu-option" data-service="${id}"><span>${n}</span>${name}</button>`
      ).join("")}
    </div>
    <p class="menu-message">Tani waa tijaabo suhur oo keliya.</p>
  `;

  screenContent.querySelectorAll("[data-service]").forEach(btn => {
    btn.addEventListener("click", () => chooseService(btn.dataset.service));
  });
}

function chooseService(service) {
  currentService = service;

  if (["send","airtime","bank","dara","taaj"].includes(service)) {
    showTransaction(service);
    return;
  }

  if (service === "balance") {
    showResult("Haraagaaga", `Haraaga demo-ga: $${balance.toFixed(2)}`);
  } else if (service === "history") {
    showHistory();
  } else if (service === "help") {
    showResult("Caawimaad", "Wac adeegga macaamiisha rasmiga ah si aad u hesho taageero. Tani waa demo.");
  } else if (service === "zaad") {
    showResult("ZAAD SERVICES", "ZAAD waa adeeg lacag diris iyo lacag-bixin. Demo-gan waxaad ku tijaabin kartaa menu-yada.");
  } else if (service === "exit") {
    showResult("Mahadsanid", "Waad ka baxday adeegga ZAAD Demo.");
  }
}

function showTransaction(service) {
  const names = {
    send: "Dir Lacag",
    airtime: "Ku Shubo Airtime",
    bank: "Dahabshiil Bank",
    dara: "Daarasalaam Bank",
    taaj: "TAAJ Services"
  };

  const needsPhone = ["send","airtime"].includes(service);

  screenContent.innerHTML = `
    <div class="menu-head"><strong>${names[service]}</strong><small>DEMO SERVICE</small></div>
    <p class="menu-message">Geli macluumaadka macaamilka.</p>
    ${needsPhone ? '<input id="phone" class="dial-input" type="tel" placeholder="Lambarka telefoonka">' : ""}
    <input id="amount" class="dial-input" type="number" min="0.01" step="0.01" placeholder="Lacagta ($)">
    <button class="small-action" id="continue">Sii wad</button>
    <button class="small-action" id="back">Dib ugu noqo</button>
  `;

  document.getElementById("continue").addEventListener("click", () => {
    const amount = Number(document.getElementById("amount").value);

    if (!Number.isFinite(amount) || amount <= 0) {
      alert("Fadlan geli lacag sax ah.");
      return;
    }

    if (needsPhone) {
      const phone = document.getElementById("phone").value.trim();
      if (!/^\d{7,12}$/.test(phone)) {
        alert("Fadlan geli lambar telefoon sax ah.");
        return;
      }
      pendingPhone = phone;
    }

    if (amount > balance) {
      alert("Haraaga demo-ga kuguma filna.");
      return;
    }

    pendingAmount = amount;
    showPinScreen(service);
  });

  document.getElementById("back").addEventListener("click", showMainMenu);
}

function showPinScreen(service) {
  screenContent.innerHTML = `
    <div class="menu-head"><strong>ZAAD SECURITY</strong><small>PIN CONFIRMATION · DEMO</small></div>
    <h2>Xaqiiji PIN-ka</h2>
    <p class="menu-message">Geli PIN-ka tijaabada ah si aad u sii wadato.</p>
    <input id="demoPin" class="dial-input" type="password" inputmode="numeric" maxlength="4" placeholder="••••">
    <button class="small-action" id="verify">Xaqiiji</button>
    <button class="small-action" id="cancel">Jooji</button>
  `;

  document.getElementById("verify").addEventListener("click", () => {
    const pin = document.getElementById("demoPin").value;

    if (pin !== DEMO_PIN) {
      alert("PIN khaldan. Isku day mar kale.");
      return;
    }

    if (pendingAmount > balance) {
      alert("Haraaga demo-ga kuguma filna.");
      showMainMenu();
      return;
    }

    balance -= pendingAmount;
    history.unshift({
      service,
      amount: pendingAmount,
      phone: pendingPhone,
      date: new Date().toLocaleString()
    });

    showResult(
      "Macaamilka waa guulaystay!",
      `Adeeg: ${service.toUpperCase()}<br>Lacag: $${pendingAmount.toFixed(2)}<br>Haraaga: $${balance.toFixed(2)}<br><br>Tani waa macaamil tijaabo ah.`
    );

    pendingAmount = 0;
    pendingPhone = "";
  });

  document.getElementById("cancel").addEventListener("click", showMainMenu);
}

function showHistory() {
  const entries = history.length
    ? history.map(item => `<p class="menu-message">${item.service.toUpperCase()} — $${item.amount.toFixed(2)}<br>${item.date}</p>`).join("")
    : '<p class="menu-message">Weli macaamil demo ah lama samayn.</p>';

  screenContent.innerHTML = `
    <div class="menu-head"><strong>TAARIIKHDA</strong><small>TRANSACTION HISTORY</small></div>
    ${entries}
    <button class="small-action" id="back">Main Menu</button>
  `;

  document.getElementById("back").addEventListener("click", showMainMenu);
}

function showResult(title, message) {
  screenContent.innerHTML = `
    <div class="menu-head"><strong>ZAAD SERVICE</strong><small>DEMO</small></div>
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

  keypad.addEventListener("click", event => {
    const key = event.target.closest("[data-key]");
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
