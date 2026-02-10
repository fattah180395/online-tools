// Password Generator Tool
function generatePassword() {
  const length = parseInt(document.getElementById('passwordLength').value);
  const useUpper = document.getElementById('uppercase').checked;
  const useLower = document.getElementById('lowercase').checked;
  const useNumbers = document.getElementById('numbers').checked;
  const useSymbols = document.getElementById('symbols').checked;

  if (!useUpper && !useLower && !useNumbers && !useSymbols) {
    showToast('⚠️ اختر نوعاً واحداً على الأقل من الحروف');
    return;
  }

  const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lower = 'abcdefghijklmnopqrstuvwxyz';
  const numbers = '0123456789';
  const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

  let chars = '';
  let password = '';

  if (useUpper) chars += upper;
  if (useLower) chars += lower;
  if (useNumbers) chars += numbers;
  if (useSymbols) chars += symbols;

  // Ensure at least one character from each selected type
  if (useUpper) password += upper[Math.floor(Math.random() * upper.length)];
  if (useLower) password += lower[Math.floor(Math.random() * lower.length)];
  if (useNumbers) password += numbers[Math.floor(Math.random() * numbers.length)];
  if (useSymbols) password += symbols[Math.floor(Math.random() * symbols.length)];

  // Fill the rest
  for (let i = password.length; i < length; i++) {
    password += chars[Math.floor(Math.random() * chars.length)];
  }

  // Shuffle password
  password = password.split('').sort(() => Math.random() - 0.5).join('');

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
