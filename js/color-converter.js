// Color Converter Tool

function updateFromPicker() {
    const hex = document.getElementById('colorPicker').value;
    document.getElementById('hexInput').value = hex;
    updateDisplay(hex);
}

function updateFromHex() {
    let hex = document.getElementById('hexInput').value.trim();
    if (!hex.startsWith('#')) hex = '#' + hex;
    if (/^#[0-9A-Fa-f]{6}$/.test(hex)) {
        document.getElementById('colorPicker').value = hex;
        updateDisplay(hex);
    }
}

function updateFromRGB() {
    const r = clamp(parseInt(document.getElementById('rInput').value) || 0, 0, 255);
    const g = clamp(parseInt(document.getElementById('gInput').value) || 0, 0, 255);
    const b = clamp(parseInt(document.getElementById('bInput').value) || 0, 0, 255);
    const hex = rgbToHex(r, g, b);
    document.getElementById('colorPicker').value = hex;
    document.getElementById('hexInput').value = hex;
    updateDisplay(hex);
}

function setColor(hex) {
    document.getElementById('colorPicker').value = hex;
    document.getElementById('hexInput').value = hex;
    updateDisplay(hex);
}

function updateDisplay(hex) {
    const rgb = hexToRgb(hex);
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);

    document.getElementById('colorPreview').style.background = hex;
    document.getElementById('hexValue').textContent = hex.toUpperCase();
    document.getElementById('rgbValue').textContent = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
    document.getElementById('hslValue').textContent = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;

    document.getElementById('rInput').value = rgb.r;
    document.getElementById('gInput').value = rgb.g;
    document.getElementById('bInput').value = rgb.b;
}

function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : { r: 0, g: 0, b: 0 };
}

function rgbToHex(r, g, b) {
    return '#' + [r, g, b].map(x => {
        const hex = x.toString(16);
        return hex.length === 1 ? '0' + hex : hex;
    }).join('');
}

function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h, s, l = (max + min) / 2;

    if (max === min) {
        h = s = 0;
    } else {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
            case g: h = ((b - r) / d + 2) / 6; break;
            case b: h = ((r - g) / d + 4) / 6; break;
        }
    }

    return {
        h: Math.round(h * 360),
        s: Math.round(s * 100),
        l: Math.round(l * 100)
    };
}

function clamp(val, min, max) {
    return Math.min(Math.max(val, min), max);
}

function copyValue(elementId) {
    const text = document.getElementById(elementId).textContent;
    navigator.clipboard.writeText(text).then(() => {
        showToast('✅ تم نسخ ' + text);
    });
}

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
}
