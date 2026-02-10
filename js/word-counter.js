// Word Counter Tool
function countText() {
    const text = document.getElementById('textInput').value;

    // Word count
    const words = text.trim() ? text.trim().split(/\s+/) : [];
    document.getElementById('wordCount').textContent = words.length;

    // Character count
    document.getElementById('charCount').textContent = text.length;

    // Characters without spaces
    document.getElementById('charNoSpaceCount').textContent = text.replace(/\s/g, '').length;

    // Sentence count
    const sentences = text.split(/[.!?؟。！？]+/).filter(s => s.trim().length > 0);
    document.getElementById('sentenceCount').textContent = sentences.length;

    // Paragraph count
    const paragraphs = text.split(/\n\s*\n/).filter(p => p.trim().length > 0);
    document.getElementById('paragraphCount').textContent = text.trim() ? paragraphs.length : 0;

    // Reading time (200 words per minute)
    const readTime = Math.ceil(words.length / 200);
    document.getElementById('readTime').textContent = readTime;
}
