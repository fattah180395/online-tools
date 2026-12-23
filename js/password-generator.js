// Return an unbiased random index using the browser's cryptographic RNG.
function randomIndex(limit) {
  const range = 0x100000000;
  const ceiling = range - (range % limit);
  const value = new Uint32Array(1);
  do {
    crypto.getRandomValues(value);
  } while (value[0] >= ceiling);
  return value[0] % limit;
}

function generatePassword() {
  const length = parseInt(document.getElementById('passwordLength').value, 10);
  const groups = [
    ['uppercase', 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'],
    ['lowercase', 'abcdefghijklmnopqrstuvwxyz'],
    ['numbers', '0123456789'],
    ['symbols', '!@#$%^&*()_+-=[]{}|;:,.<>?']
  ].filter(([id]) => document.getElementById(id).checked)
    .map(([, characters]) => characters);

  if (!groups.length) {
    showToast('⚠️ اختر نوعاً واحداً على الأقل من الحروف');
    return;
  }

  const chars = groups.join('');
  const passwordChars = groups.map(group => group[randomIndex(group.length)]);
  while (passwordChars.length < length) {
    passwordChars.push(chars[randomIndex(chars.length)]);
  }

  // Shuffle with Fisher-Yates so required characters have random positions.
  for (let i = passwordChars.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1);
    [passwordChars[i], passwordChars[j]] = [passwordChars[j], passwordChars[i]];
  }
  const password = passwordChars.join('');

  document.getElementById('passwordOutput').textContent = password;
  document.getElementById('passwordResult').style.display = 'block';

  // Show strength meter
  updateStrengthMeter(password);
}

function updateStrengthMeter(password) {
  const meter = document.getElementById('strengthMeter');
  const bar = document.getElementById('strengthBar');
  const text = document.getElementById('strengthText');
  meter.style.display = 'block';

  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (password.length >= 16) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  const levels = [
    { min: 0, label: 'ضعيفة جداً', color: '#ef4444', width: '15%' },
    { min: 2, label: 'ضعيفة', color: '#f97316', width: '30%' },
    { min: 3, label: 'متوسطة', color: '#eab308', width: '50%' },
    { min: 5, label: 'قوية', color: '#22c55e', width: '75%' },
    { min: 6, label: 'قوية جداً', color: '#10b981', width: '100%' },
  ];

  let level = levels[0];
  for (const l of levels) {
    if (score >= l.min) level = l;
  }

  bar.style.width = level.width;
  bar.style.background = level.color;
  text.textContent = level.label;
  text.style.color = level.color;
}

function copyPassword() {
  const password = document.getElementById('passwordOutput').textContent;
  if (!password) return;

  navigator.clipboard.writeText(password).then(() => {
    const btn = document.querySelector('.copy-btn');
    btn.classList.add('copied');
    btn.textContent = '✅ تم النسخ!';
    showToast('✅ تم نسخ كلمة المرور');
    setTimeout(() => {
      btn.classList.remove('copied');
      btn.textContent = '📋 نسخ';
    }, 2000);
  });
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// Range slider update
const slider = document.getElementById('passwordLength');
const valueDisplay = document.getElementById('lengthValue');
slider.addEventListener('input', () => {
  valueDisplay.textContent = slider.value;
});

// Generate on load
generatePassword();
