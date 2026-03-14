// Calculator functionality
const currentDisplay = document.getElementById('current');
const historyDisplay = document.getElementById('history');

let currentInput = "";
let historyContent = "";

function appendNumber(num) {
    if (num === '.' && currentInput.includes('.')) return;
    if (currentInput.length > 15) return;
    
    if (currentInput === "0" && num !== '.') {
        currentInput = num;
    } else {
        currentInput += num;
    }
    updateDisplay();
}

function appendOperator(operator) {
    if (currentInput === "") return;
    
    // Auto calculate if there's already an expression
    if (historyContent !== "" && isOperator(historyContent.slice(-1))) {
        // Just replace operator or do nothing
    }
    
    historyContent += currentInput + " " + operator + " ";
    currentInput = "";
    updateDisplay();
}

function clearDisplay() {
    currentInput = "0";
    historyContent = "";
    updateDisplay();
}

function deleteDigit() {
    if (currentInput.length > 0) {
        currentInput = currentInput.slice(0, -1);
        if (currentInput === "") currentInput = "0";
        updateDisplay();
    }
}

function calculate() {
    if (currentInput === "" && historyContent === "") return;
    
    let expression = historyContent + currentInput;
    try {
        // Simple safety check replacement
        const result = eval(expression.replace(/÷/g, '/').replace(/×/g, '*'));
        historyContent = expression + " =";
        currentInput = String(result);
        updateDisplay();
        // Clear history after result so next input starts fresh
        historyContent = ""; 
    } catch (e) {
        currentDisplay.textContent = "Error";
        setTimeout(clearDisplay, 1500);
    }
}

function isOperator(char) {
    return ['+', '-', '*', '/', '%'].includes(char);
}

function updateDisplay() {
    currentDisplay.textContent = currentInput || "0";
    historyDisplay.textContent = historyContent || "0";
}

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') appendNumber(e.key);
    if (['+', '-', '*', '/', '%'].includes(e.key)) appendOperator(e.key);
    if (e.key === 'Enter' || e.key === '=') calculate();
    if (e.key === 'Backspace') deleteDigit();
    if (e.key === 'Escape') clearDisplay();
    if (e.key === '.') appendNumber('.');
});
