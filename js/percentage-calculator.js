// Percentage Calculator Tool

function switchTab(tabId, btn) {
    // Hide all panels
    document.querySelectorAll('.calc-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.calc-tab').forEach(t => t.classList.remove('active'));

    // Show active panel
    document.getElementById(tabId).classList.add('active');
    btn.classList.add('active');
}

// Tab 1: X% of Y
function calcTab1() {
    const percent = parseFloat(document.getElementById('t1_percent').value);
    const number = parseFloat(document.getElementById('t1_number').value);
    const result = document.getElementById('t1_result');

    if (!isNaN(percent) && !isNaN(number)) {
        const answer = (percent / 100) * number;
        result.textContent = `${percent}% من ${number} = ${formatNumber(answer)}`;
        result.style.color = 'var(--accent-3)';
    } else {
        result.textContent = '—';
        result.style.color = '';
    }
}

// Tab 2: X is what % of Y
function calcTab2() {
    const part = parseFloat(document.getElementById('t2_part').value);
    const total = parseFloat(document.getElementById('t2_total').value);
    const result = document.getElementById('t2_result');

    if (!isNaN(part) && !isNaN(total) && total !== 0) {
        const answer = (part / total) * 100;
        result.textContent = `${part} من ${total} = ${formatNumber(answer)}%`;
        result.style.color = 'var(--accent-3)';
    } else {
        result.textContent = '—';
        result.style.color = '';
    }
}

// Tab 3: Increase/Decrease by %
function calcTab3() {
    const number = parseFloat(document.getElementById('t3_number').value);
    const percent = parseFloat(document.getElementById('t3_percent').value);
    const type = document.getElementById('t3_type').value;
    const result = document.getElementById('t3_result');

    if (!isNaN(number) && !isNaN(percent)) {
        const change = (percent / 100) * number;
        const answer = type === 'increase' ? number + change : number - change;
        const label = type === 'increase' ? 'زيادة' : 'نقصان';
        result.textContent = `${number} ${label === 'زيادة' ? '+' : '-'} ${percent}% = ${formatNumber(answer)}`;
        result.style.color = type === 'increase' ? '#22c55e' : '#ef4444';
    } else {
        result.textContent = '—';
        result.style.color = '';
    }
}

// Tab 4: Percentage change
function calcTab4() {
    const from = parseFloat(document.getElementById('t4_from').value);
    const to = parseFloat(document.getElementById('t4_to').value);
    const result = document.getElementById('t4_result');

    if (!isNaN(from) && !isNaN(to) && from !== 0) {
        const change = ((to - from) / Math.abs(from)) * 100;
        const direction = change >= 0 ? 'زيادة' : 'نقصان';
        result.textContent = `التغيّر: ${direction} بنسبة ${formatNumber(Math.abs(change))}%`;
        result.style.color = change >= 0 ? '#22c55e' : '#ef4444';
    } else {
        result.textContent = '—';
        result.style.color = '';
    }
}

function formatNumber(num) {
    if (Number.isInteger(num)) return num.toString();
    return parseFloat(num.toFixed(4)).toString();
}
