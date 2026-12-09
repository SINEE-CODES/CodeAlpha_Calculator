const display = document.getElementById("display");
const calcButtons = document.querySelectorAll(".buttons button");
const historyList = document.getElementById("history-list");
const clearHistoryButton = document.getElementById("clear-history");

let firstNumber = "";
let operator = "";
let secondNumber = "";
let justCalculated = false;
let hasError = false;
let calcHistory = [];

const MAX_DIGITS = 12;
const operators = ["+", "−", "×", "÷"];

function updateDisplay() {
  if (hasError) return;
  let text = firstNumber;
  if (operator !== "") {
    text += " " + operator + " " + secondNumber;
  }
  display.textContent = text || "0";
}

function clearAll() {
  firstNumber = "";
  operator = "";
  secondNumber = "";
  justCalculated = false;
  hasError = false;
  display.classList.remove("error");
  updateDisplay();
}

function showError(message) {
  firstNumber = "";
  operator = "";
  secondNumber = "";
  justCalculated = false;
  hasError = true;
  display.textContent = message;
  display.classList.add("error");
}

function calculate() {
  const a = parseFloat(firstNumber);
  const b = parseFloat(secondNumber);

  if (operator === "+") return a + b;
  if (operator === "−") return a - b;
  if (operator === "×") return a * b;
  if (operator === "÷") return b === 0 ? null : a / b;
}

function formatResult(number) {
  if (!isFinite(number)) return null;
  let text = String(Math.round(number * 1e10) / 1e10);
  if (text.length > 14) {
    text = number.toExponential(6);
  }
  return text;
}

function renderHistory() {
  historyList.innerHTML = "";

  if (calcHistory.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "No calculations yet";
    empty.className = "empty";
    historyList.appendChild(empty);
    return;
  }

  calcHistory.forEach(function (entry) {
    const item = document.createElement("li");
    item.textContent = entry;
    historyList.appendChild(item);
  });
}

function addToHistory(entry) {
  calcHistory.unshift(entry);
  if (calcHistory.length > 10) {
    calcHistory.pop();
  }
  renderHistory();
}

function addDigit(current, value) {
  if (value === ".") {
    if (current.includes(".")) return current;
    if (current === "") return "0.";
    return current + ".";
  }
  if (current.replace(".", "").length >= MAX_DIGITS) return current;
  if (current === "0") return value;
  return current + value;
}

function handleNumber(value) {
  if (justCalculated && operator === "") {
    firstNumber = "";
    justCalculated = false;
  }

  if (operator === "") {
    firstNumber = addDigit(firstNumber, value);
  } else {
    secondNumber = addDigit(secondNumber, value);
  }
}

function handleEquals() {
  if (firstNumber === "" || operator === "" || secondNumber === "") return;

  const result = calculate();

  if (result === null) {
    showError("Cannot divide by 0");
    return;
  }

  const text = formatResult(result);

  if (text === null) {
    showError("Number too large");
    return;
  }

  addToHistory(firstNumber + " " + operator + " " + secondNumber + " = " + text);
  firstNumber = text;
  operator = "";
  secondNumber = "";
  justCalculated = true;
}

function handleOperator(value) {
  if (firstNumber === "") return;

  if (secondNumber !== "") {
    handleEquals();
    if (hasError) return;
  }

  operator = value;
  justCalculated = false;
}

function handleBackspace() {
  if (secondNumber !== "") {
    secondNumber = secondNumber.slice(0, -1);
  } else if (operator !== "") {
    operator = "";
  } else {
    firstNumber = firstNumber.slice(0, -1);
  }
}

function handleInput(value) {
  if (value === "-") value = "−";

  if (hasError) {
    clearAll();
  }

  if (value === "C") {
    clearAll();
  } else if (value === "⌫") {
    handleBackspace();
  } else if (value === "=") {
    handleEquals();
  } else if (operators.includes(value)) {
    handleOperator(value);
  } else {
    handleNumber(value);
  }

  updateDisplay();
}

calcButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    handleInput(button.textContent.trim());
  });
});

document.addEventListener("keydown", function (event) {
  if (event.ctrlKey || event.metaKey || event.altKey) return;

  const key = event.key;
  let value = null;

  if (/^[0-9.]$/.test(key)) value = key;
  else if (key === "+") value = "+";
  else if (key === "-") value = "−";
  else if (key === "*" || key === "x" || key === "X") value = "×";
  else if (key === "/") value = "÷";
  else if (key === "Enter" || key === "=") value = "=";
  else if (key === "Backspace") value = "⌫";
  else if (key === "Escape" || key === "c" || key === "C") value = "C";

  if (value !== null) {
    event.preventDefault();
    handleInput(value);
  }
});

clearHistoryButton.addEventListener("click", function () {
  calcHistory = [];
  renderHistory();
});

renderHistory();
updateDisplay();