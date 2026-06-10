// Reverse String Logic

const reverseBtn = document.getElementById('reverseBtn');
const copyBtn = document.getElementById('copyBtn');
const inputText = document.getElementById('inputText');
const result = document.getElementById('result');

/**
 * Reverses a given string character by character.
 * @param {string} str - The input string to reverse.
 * @returns {string} The reversed string.
 */
function reverseString(str) {
    return str.split('').reverse().join('');
}

// Handle Reverse button click
reverseBtn.addEventListener('click', () => {
    const input = inputText.value.trim();

    if (!input) {
        result.textContent = '';
        copyBtn.classList.remove('visible');
        return;
    }

    const reversed = reverseString(input);
    result.textContent = reversed;
    copyBtn.classList.add('visible');
});

// Handle Copy button click
copyBtn.addEventListener('click', () => {
    const text = result.textContent;
    if (!text) return;

    navigator.clipboard.writeText(text).then(() => {
        const originalHTML = copyBtn.innerHTML;
        copyBtn.innerHTML = 'Copied! ✅';
        setTimeout(() => {
            copyBtn.innerHTML = originalHTML;
        }, 1500);
    }).catch(() => {
        // Fallback for environments where clipboard API isn't available
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
    });
});

// Also allow triggering reverse with Enter key
inputText.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        reverseBtn.click();
    }
});