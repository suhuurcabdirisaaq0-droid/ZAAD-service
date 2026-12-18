const dialInput = document.getElementById('dialInput');
const screenContent = document.getElementById('screenContent');
const keypad = document.getElementById('keypad');
const callBtn = document.getElementById('callBtn');
const deleteBtn = document.getElementById('deleteBtn');

keypad.addEventListener('click', (event) => {
  const key = event.target.closest('[data-key]');
  if (!key) return;
  dialInput.value += key.dataset.key;
});

deleteBtn.addEventListener('click', () => {
  dialInput.value = dialInput.value.slice(0, -1);
});

callBtn.addEventListener('click', () => {
  if (dialInput.value.trim() === '*888#') {
    showMainMenu();
  } else {
    alert('Lambarka demo-ga waa *888#. Fadlan isku day mar kale.');
  }
});

function showMainMenu() {
  screenContent.innerHTML = `
    <div class="menu-head"><strong>ZAAD</strong><small>ZAAD Main Menu · DEMO</small></div>
    <p class="menu-message">Ku soo dhowow adeegga ZAAD.<br>Dooro adeegga aad rabto:</p>
    <div class="menu-options">
      <button class="menu-option" data-service="balance"><span>1</span> Hubi Haraaga (Check Balance)</button>
      <button class="menu-option" data-service="send"><span>2</span> Dir Lacag (Send Money)</button>
      <button class="menu-option" data-service="withdraw"><span>3</span> Ka Bixi (Withdraw)</button>
      <button class="menu-option" data-service="airtime"><span>4</span> Ku Shubo (Airtime)</button>
      <button class="menu-option" data-service="bill"><span>5</span> Bixi Biil (Pay Bill)</button>
      <button class="menu-option" data-service="other"><span>6</span> Adeegyo Kale (Other Services)</button>
      <button class="menu-option back-option" data-service="exit">0 · Ka bax</button>
    </div>
    <p class="menu-message">Fiiro gaar ah: Tani waa tijaabo muuqaal ah oo keliya.</p>
  `;
  screenContent.querySelectorAll('[data-service]').forEach(button => {
    button.addEventListener('click', () => chooseService(button.dataset.service));
  });
}

function chooseService(service) {
  const screens = {
    balance: ['Hubi Haraaga', 'Haraaga demo-ga: $125.00', 'Lacagtani waa tusaale, mana aha akoon dhab ah.'],
    send: ['Dir Lacag', 'Tijaabada dirista lacagta', 'Adeeggan demo-gu ma dirayo lacag, mana codsanayo PIN.'],
    withdraw: ['Ka Bixi', 'Tijaabada lacag bixinta', 'Adeeggan demo-gu ma bixinayo lacag dhab ah.'],
    airtime: ['Ku Shubo', 'Tijaabada ku shubashada', 'Lama shubayo airtime dhab ah.'],
    bill: ['Bixi Biil', 'Tijaabada bixinta biilka', 'Lacag-bixin dhab ah lama samaynayo.'],
    other: ['Adeegyo Kale', '1. Taageero\n2. Macluumaad\n3. Ku noqo menu-ga', 'Doorashooyinkani waa tusaale.'],
    exit: ['Waad ka baxday', 'Waad ku mahadsan tahay tijaabinta ZAAD Demo.', '']
  };
  const [title, message, note] = screens[service];
  screenContent.innerHTML = `
    <div class="menu-head"><strong>ZAAD</strong><small>DEMO SERVICE</small></div>
    <h2>${title}</h2>
    <p class="menu-message">${message.replaceAll('\n','<br>')}</p>
    <p class="menu-message">${note}</p>
    <button class="small-action" id="backBtn">↩ Dib ugu noqo</button>
    <button class="small-action" id="dialAgainBtn" style="background:#315b43">⌕ Garaac mar kale</button>
  `;
  document.getElementById('backBtn').addEventListener('click', showMainMenu);
  document.getElementById('dialAgainBtn').addEventListener('click', showDialPad);
}

function showDialPad() {
  screenContent.innerHTML = `
    <div class="brand-mark">ZAAD</div>
    <h2>Dial a number</h2>
    <p class="hint">Geli lambarka adeegga</p>
    <input id="dialInput" class="dial-input" type="text" placeholder="*888#" readonly aria-label="Lambarka la garaacayo">
    <div class="keypad" id="keypad">
      ${['1','2','3','4','5','6','7','8','9','*','0','#'].map(n => `<button data-key="${n}">${n}</button>`).join('')}
    </div>
    <div class="call-row"><button id="deleteBtn" class="delete-btn">⌫</button><button id="callBtn" class="call-btn">📞 Call</button></div>
  `;
  const input = document.getElementById('dialInput');
  document.getElementById('keypad').addEventListener('click', e => {
    const key = e.target.closest('[data-key]');
    if (key) input.value += key.dataset.key;
  });
  document.getElementById('deleteBtn').addEventListener('click', () => input.value = input.value.slice(0,-1));
  document.getElementById('callBtn').addEventListener('click', () => {
    if (input.value === '*888#') showMainMenu();
    else alert('Lambarka demo-ga waa *888#.');
  });
}
