const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let firstNumber = "";
let operator = "";
let secondNumber = "";

function updateDisplay() {
  display.textContent = (firstNumber + operator + secondNumber) || "0";
}

function calculate() {
  const a = parseFloat(firstNumber);
  const b = parseFloat(secondNumber);

  if (operator === "+") return a + b;
  if (operator === "-" || operator === "−") return a - b;
  if (operator === "×") return a * b;
  if (operator === "÷") return b === 0 ? "Error" : a / b;
}

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    const value = button.textContent;

    if (value === "C") {
      firstNumber = "";
      operator = "";
      secondNumber = "";
    } else if (value === "=") {
      if (firstNumber !== "" && operator !== "" && secondNumber !== "") {
        const result = calculate();
        operator = "";
        secondNumber = "";
        if (result === "Error") {
          firstNumber = "";
          display.textContent = "Error";
          return;
        }
        firstNumber = String(Math.round(result * 1e10) / 1e10);
      }
    } else if (["+", "-", "−", "×", "÷"].includes(value)) {
      if (firstNumber !== "" && secondNumber === "") {
        operator = value;
      }
    } else {
      if (operator === "") {
        firstNumber += value;
      } else {
        secondNumber += value;
      }
    }

    updateDisplay();
  });
});