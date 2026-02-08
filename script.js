const CHAR_SETS = {
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    numbers: '0123456789',
    symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?'
};

const passwordOutput = document.getElementById('passwordOutput');
const lengthSlider = document.getElementById('length');
const lengthValue = document.getElementById('lengthValue');
const uppercaseCheck = document.getElementById('uppercase');
const lowercaseCheck = document.getElementById('lowercase');
const numbersCheck = document.getElementById('numbers');
const symbolsCheck = document.getElementById('symbols');
const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');
const strengthBar = document.getElementById('strengthBar');
const strengthText = document.getElementById('strengthText');
const historyList = document.getElementById('historyList');

let passwordHistory = [];

// Update length display
lengthSlider.addEventListener('input', (e) => {
    lengthValue.textContent = e.target.value;
});

// Generate password function
function generatePassword() {
    const length = parseInt(lengthSlider.value);
    let availableChars = '';
    
    if (uppercaseCheck.checked) availableChars += CHAR_SETS.uppercase;
    if (lowercaseCheck.checked) availableChars += CHAR_SETS.lowercase;
    if (numbersCheck.checked) availableChars += CHAR_SETS.numbers;
    if (symbolsCheck.checked) availableChars += CHAR_SETS.symbols;
    
    // Validate
    if (availableChars === '') {
        showNotification('Please select at least one character type!', 'error');
        return;
    }
    
    // Generate password
    let password = '';
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * availableChars.length);
        password += availableChars[randomIndex];
    }
    
    password = ensureCharacterTypes(password, length, availableChars);
    
    passwordOutput.value = password;
    
    updateStrengthIndicator(password);
    
    addToHistory(password);
}

function ensureCharacterTypes(password, length, availableChars) {
    let result = password.split('');
    let position = 0;
    
    if (uppercaseCheck.checked && !/[A-Z]/.test(password)) {
        result[position] = CHAR_SETS.uppercase[Math.floor(Math.random() * CHAR_SETS.uppercase.length)];
        position++;
    }
    if (lowercaseCheck.checked && !/[a-z]/.test(password)) {
        result[position] = CHAR_SETS.lowercase[Math.floor(Math.random() * CHAR_SETS.lowercase.length)];
        position++;
    }
    if (numbersCheck.checked && !/[0-9]/.test(password)) {
        result[position] = CHAR_SETS.numbers[Math.floor(Math.random() * CHAR_SETS.numbers.length)];
        position++;
    }
    if (symbolsCheck.checked && !/[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(password)) {
        result[position] = CHAR_SETS.symbols[Math.floor(Math.random() * CHAR_SETS.symbols.length)];
        position++;
    }
    
    return result.join('');
}

function calculateStrength(password) {
    let strength = 0;
    
    if (password.length >= 8) strength += 1;
    if (password.length >= 12) strength += 1;
    if (password.length >= 16) strength += 1;

    if (/[a-z]/.test(password)) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    if (/[^a-zA-Z0-9]/.test(password)) strength += 1;
    
    return strength;
}

function updateStrengthIndicator(password) {
    const strength = calculateStrength(password);
    
    strengthBar.className = 'strength-fill';
    
    if (strength <= 3) {
        strengthBar.classList.add('weak');
        strengthText.textContent = 'Strength: Weak';
        strengthText.style.color = '#ff6b6b';
    } else if (strength <= 5) {
        strengthBar.classList.add('medium');
        strengthText.textContent = 'Strength: Medium';
        strengthText.style.color = '#ffd93d';
    } else {
        strengthBar.classList.add('strong');
        strengthText.textContent = 'Strength: Strong';
        strengthText.style.color = '#51cf66';
    }
}

// Copy password
function copyToClipboard() {
    if (!passwordOutput.value) {
        showNotification('Generate a password first!', 'error');
        return;
    }
    
    passwordOutput.select();
    document.execCommand('copy');
    
    showNotification('Password copied to clipboard!', 'success');
}

// Notification
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = 'copied-notification';
    notification.textContent = message;
    
    if (type === 'error') {
        notification.style.background = '#ff6b6b';
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 2000);
}

function addToHistory(password) {
    if (passwordHistory.includes(password)) return;
    
    passwordHistory.unshift(password);
    
    if (passwordHistory.length > 5) {
        passwordHistory.pop();
    }
    
    updateHistoryDisplay();
}

function updateHistoryDisplay() {
    if (passwordHistory.length === 0) {
        historyList.innerHTML = '<p class="no-history">No passwords generated yet</p>';
        return;
    }
    
    historyList.innerHTML = '';
    
    passwordHistory.forEach((password) => {
        const item = document.createElement('div');
        item.className = 'history-item';
        
        const passwordText = document.createElement('span');
        passwordText.textContent = password.length > 20 ? password.substring(0, 20) + '...' : password;
        passwordText.title = password;
        
        const copyButton = document.createElement('button');
        copyButton.textContent = 'Copy';
        copyButton.addEventListener('click', () => {
            navigator.clipboard.writeText(password).then(() => {
                showNotification('Password copied!', 'success');
            });
        });
        
        item.appendChild(passwordText);
        item.appendChild(copyButton);
        historyList.appendChild(item);
    });
}

generateBtn.addEventListener('click', generatePassword);
copyBtn.addEventListener('click', copyToClipboard);

window.addEventListener('load', generatePassword);