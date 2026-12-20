const screenContent = document.getElementById("screenContent");

let balance = 125.00;
let currentService = "";

function showMainMenu() {
  screenContent.innerHTML = `
    <div class="menu-head">
      <strong>ZAAD</strong>
      <small>ZAAD MAIN MENU · DEMO</small>
    </div>
    <p class="menu-message">Ku soo dhowow ZAAD Service. Dooro adeegga aad rabto:</p>
    <div class="menu-options">
      <button class="menu-option" data-service="balance"><span>1</span> Hubi Haraaga</button>
      <button class="menu-option" data-service="send"><span>2</span> Dir Lacag</button>
      <button class="menu-option" data-service="withdraw"><span>3</span> Ka Bixi</button>
      <button class="menu-option" data-service="airtime"><span>4</span> Ku Shubo</button>
      <button class="menu-option" data-service="bill"><span>5</span> Bixi Biil</button>
      <button class="menu-option" data-service="other"><span>6</span> Adeegyo Kale</button>
      <button class="menu-option back-option" data-service="exit">0 · Ka bax</button>
    </div>
    <p class="menu-message">DEMO KELIYA — lacag dhab ah lama dirayo.</p>
  `;

  screenContent.querySelectorAll("[data-service]").forEach(button => {
    button.addEventListener("click", () => chooseService(button.dataset.service));
  });
}

function chooseService(service) {
  currentService = service;

  if (service === "balance") {
    showResult("Hubi Haraaga", `Haraagaaga demo-ga waa $${balance.toFixed(2)}.`);
    return;
  }

  if (service === "send") {
    showAmountForm("Dir Lacag", "Geli lambarka qofka demo-ga ah:");
    return;
  }

  if (service === "withdraw") {
    showAmountForm("Ka Bixi Lacag", "Geli lacagta aad rabto inaad kala baxdo:");
    return;
  }

  if (service === "airtime") {
    showAmountForm("Ku Shubo Airtime", "Geli lacagta airtime-ka:");
    return;
  }

  if (service === "bill") {
    showAmountForm("Bixi Biil", "Geli lacagta biilka:");
    return;
  }

  if (service === "other") {
    showResult("Adeegyo Kale", "Ku soo dhowow adeegyada kale ee ZAAD DEMO.");
    return;
  }

  if (service === "exit") {
    showResult("Waad Baxday", "Waad ku mahadsan tahay isticmaalka ZAAD Demo.");
  }
}

function showAmountForm(title, description) {
  const needsNumber = currentService === "send";

  screenContent.innerHTML = `
    <div class="menu-head">
      <strong>ZAAD</strong>
      <small>DEMO SERVICE</small>
    </div>
    <h2>${title}</h2>
    <p class="menu-message">${description}</p>
    ${needsNumber ? `<input id="phoneNumber" class="dial-input" type="tel" placeholder="63XXXXXXX">` : ""}
    <input id="amount" class="dial-input" type="number" min="0.01" step="0.01" placeholder="Lacagta ($)">
    <button class="small-action" id="confirmBtn">Continue</button>
    <button class="small-action" id="backBtn">↩ Dib ugu noqo</button>
  `;

  document.getElementById("confirmBtn").addEventListener("click", processTransaction);
  document.getElementById("backBtn").addEventListener("click", showMainMenu);
}

function processTransaction() {
  const amountInput = document.getElementById("amount");
  const amount = Number(amountInput.value);

  if (!amountInput.value || !Number.isFinite(amount) || amount <= 0) {
    alert("Fadlan geli lacag sax ah.");
    return;
  }

  if (currentService === "send") {
    const phone = document.getElementById("phoneNumber").value.trim();

    if (!/^\d{7,12}$/.test(phone)) {
      alert("Fadlan geli lambar telefoon demo oo sax ah.");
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
    withdraw: "Codsiga bixinta demo-ga waa la dhammeeyay.",
    airtime: "Airtime demo ah ayaa lagu shubay.",
    bill: "Biilka demo-ga waa la bixiyay."
  };

  showResult(
    "Guul!",
    `${messages[currentService]}<br>Lacagta: $${amount.toFixed(2)}<br>Haraaga cusub: $${balance.toFixed(2)}`
  );
}

function showResult(title, message) {
  screenContent.innerHTML = `
    <div class="menu-head">
      <strong>ZAAD</strong>
      <small>DEMO SERVICE</small>
    </div>
    <h2>${title}</h2>
    <p class="menu-message">${message}</p>
    <button class="small-action" id="backBtn">↩ Main Menu</button>
    <button class="small-action" id="dialAgainBtn">Garaac Mar Kale</button>
  `;

  document.getElementById("backBtn").addEventListener("click", showMainMenu);
  document.getElementById("dialAgainBtn").addEventListener("click", showDialPad);
}

function showDialPad() {
  screenContent.innerHTML = `
    <div class="brand-mark">ZAAD</div>
    <h2>Dial a number</h2>
    <p class="hint">Geli lambarka adeegga</p>
    <input id="dialInput" class="dial-input" placeholder="*888#" readonly>
    <div class="keypad" id="keypad">
      ${["1","2","3","4","5","6","7","8","9","*","0","#"].map(key =>
        `<button data-key="${key}">${key}</button>`
      ).join("")}
    </div>
    <div class="call-row">
      <button class="delete-btn" id="deleteBtn">⌫</button>
      <button class="call-btn" id="callBtn">📞 Call</button>
    </div>
  `;

  const input = document.getElementById("dialInput");

  document.getElementById("keypad").addEventListener("click", event => {
    const button = event.target.closest("[data-key]");
    if (button) input.value += button.dataset.key;
  });

  document.getElementById("deleteBtn").addEventListener("click", () => {
    input.value = input.value.slice(0, -1);
  });

  document.getElementById("callBtn").addEventListener("click", () => {
    if (input.value === "*888#") {
      showMainMenu();
    } else {
      alert("Lambarka saxda ah waa *888#.");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const call = document.getElementById("callBtn");
  if (call) {
    call.addEventListener("click", () => {
      const input = document.getElementById("dialInput");
      if (input.value === "*888#") {
        showMainMenu();
      } else {
        alert("Lambarka saxda ah waa *888#.");
      }
    });
  }
});
