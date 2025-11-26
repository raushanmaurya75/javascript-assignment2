
let num1 = parseFloat(prompt("Enter the first number:"));
let num2 = parseFloat(prompt("Enter the second number:"));
let operator = prompt("Enter the operator (+, -, *, or /):");
let result;
if (operator === '+') {
  result = num1 + num2;
} else if (operator === '-') {
  result = num1 - num2;
} else if (operator === '*') {
  result = num1 * num2;
} else if (operator === '/') {
  if (num2 !== 0) {
    result = num1 / num2;
  } else {
    result = "Division by zero is not allowed.";
    }
}
console.log("your result is: ",result);
alert("your result is: " + result);
