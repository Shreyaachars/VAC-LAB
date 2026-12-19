let current = "";
let historyLog = document.getElementById("history");
let display = document.getElementById("display");

// Append numbers
function appendNumber(num) {
  current += num;
  display.value = current;
}

// Append operators
function appendOperator(op) {
  if (op === '^') current += '**';
  else current += op;
  display.value = current;
}

// Append math functions
function appendFunction(fn) {
  current += fn + '(';
  display.value = current;
}

// Append constants
function appendConstant(c) {
  current += c;
  display.value = current;
}

// Clear all
function clearAll() {
  current = "";
  display.value = "";
  historyLog.textContent = "";
}

// Delete last character
function deleteLast() {
  current = current.slice(0, -1);
  display.value = current;
}

// Calculate factorial
function factorial(n) {
  if (n < 0) return NaN;
  if (n === 0) return 1;
  let res = 1;
  for (let i = 1; i <= n; i++) res *= i;
  return res;
}

// Calculate result
function calculate() {
  try {
    let expression = current;

    // Handle factorial
    expression = expression.replace(/(\d+)!/g, (_, n) => factorial(parseInt(n)));

    let result = eval(expression);

    if (!isFinite(result)) {
      display.value = "Error";
      return;
    }

    historyLog.textContent = current + " =";
    display.value = result;
    current = result.toString();

  } catch {
    display.value = "Error";
  }
}

// Percentage
function calculatePercentage() {
  try {
    let result = eval(current)/100;
    historyLog.textContent = current + "% =";
    display.value = result;
    current = result.toString();
  } catch {
    display.value = "Error";
  }
}

// Square
function calculateSquare() {
  try {
    let result = Math.pow(eval(current),2);
    historyLog.textContent = current + "² =";
    display.value = result;
    current = result.toString();
  } catch {
    display.value = "Error";
  }
}

// Square root
function calculateSqrt() {
  try {
    let result = Math.sqrt(eval(current));
    historyLog.textContent = "√" + current + " =";
    display.value = result;
    current = result.toString();
  } catch {
    display.value = "Error";
  }
}

// Toggle dark/light theme
function toggleTheme() {
  document.body.classList.toggle("light-mode");
}

// Keyboard support
document.addEventListener("keydown", (e) => {
  if (!isNaN(e.key) || e.key === ".") appendNumber(e.key);
  if (["+", "-", "*", "/", "^"].includes(e.key)) appendOperator(e.key);
  if (e.key === "Enter") calculate();
  if (e.key === "Backspace") deleteLast();
  if (e.key === "Escape") clearAll();
});