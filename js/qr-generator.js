// QR Code Generator Tool

let qrCode = null;

function generateQR() {
    const text = document.getElementById('qrInput').value.trim();
    if (!text) {
        showToast('⚠️ أدخل نصاً أو رابطاً أولاً');
        return;
    }

    const size = parseInt(document.getElementById('qrSize').value);
    const color = document.getElementById('qrColor').value;
    const bgColor = document.getElementById('qrBgColor').value;

    const container = document.getElementById('qrCanvas');
    container.innerHTML = '';

    try {
        qrCode = new QRCode(container, {
            text: text,
            width: size,
            height: size,
            colorDark: color,
            colorLight: bgColor,
            correctLevel: QRCode.CorrectLevel.H
        });

        document.getElementById('qrOutput').style.display = 'flex';
        showToast('✅ تم إنشاء رمز QR بنجاح');
    } catch (e) {
        showToast('❌ حدث خطأ في إنشاء رمز QR');
        console.error(e);
    }
}

function downloadQR() {
    const canvas = document.querySelector('#qrCanvas canvas');
    const img = document.querySelector('#qrCanvas img');

    let dataURL;

    if (canvas) {
        dataURL = canvas.toDataURL('image/png');
    } else if (img) {
        // Fallback: create canvas from image
        const c = document.createElement('canvas');
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        const ctx = c.getContext('2d');
        ctx.drawImage(img, 0, 0);
        dataURL = c.toDataURL('image/png');
    } else {
        showToast('⚠️ أنشئ رمز QR أولاً');
        return;
    }

    const link = document.createElement('a');
    link.download = 'qr-code.png';
    link.href = dataURL;
    link.click();

    showToast('✅ تم تحميل رمز QR');
}

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
}
