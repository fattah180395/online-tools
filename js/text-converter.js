// Text Converter Tool

function convertText(type) {
    const input = document.getElementById('textInput').value;
    if (!input.trim()) {
        showToast('⚠️ أدخل نصاً أولاً');
        return;
    }

    let result = '';

    switch (type) {
        case 'upper':
            result = input.toUpperCase();
            break;
        case 'lower':
            result = input.toLowerCase();
            break;
        case 'title':
            result = input.replace(/\b\w/g, char => char.toUpperCase());
            break;
        case 'sentence':
            result = input.toLowerCase().replace(/(^\s*\w|[.!?؟]\s*\w)/g, char => char.toUpperCase());
            break;
        case 'toggle':
            result = input.split('').map(char => {
                if (char === char.toUpperCase()) return char.toLowerCase();
                return char.toUpperCase();
            }).join('');
            break;
        case 'reverse':
            result = input.split('').reverse().join('');
            break;
        case 'trim':
            result = input.replace(/  +/g, ' ').trim();
            break;
        case 'removelines':
            result = input.split('\n').filter(line => line.trim() !== '').join('\n');
            break;
    }

    document.getElementById('resultOutput').textContent = result;
    document.getElementById('resultBox').style.display = 'block';
}

function copyResult() {
    const text = document.getElementById('resultOutput').textContent;
    navigator.clipboard.writeText(text).then(() => {
        const btn = document.querySelector('.copy-btn');
        btn.classList.add('copied');
        btn.textContent = '✅ تم النسخ!';
        showToast('✅ تم نسخ النتيجة');
        setTimeout(() => {
            btn.classList.remove('copied');
            btn.textContent = '📋 نسخ';
        }, 2000);
    });
}

function clearText() {
    document.getElementById('textInput').value = '';
    document.getElementById('resultBox').style.display = 'none';
}

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
}
