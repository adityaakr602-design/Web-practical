const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => (b === 0 ? "Cannot divide by zero" : a / b);

function calculate(operation) {
  const x = document.getElementById("a").value;
  const y = document.getElementById("b").value;
  const result = document.getElementById("result");
  if (x === "" || y === "") {
    result.textContent = "Enter both numbers";
    return;
  }
  let answer = operation(Number(x), Number(y));
  if (typeof answer === "number") answer = Number(answer.toFixed(10));
  result.textContent = "Result: " + answer;
}

document.getElementById("add").addEventListener("click", () => calculate(add));
document.getElementById("sub").addEventListener("click", () => calculate(subtract));
document.getElementById("mul").addEventListener("click", () => calculate(multiply));
document.getElementById("div").addEventListener("click", () => calculate(divide));
