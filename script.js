const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let currentValue = '';
let previousValue = '';
let operator = null;

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.getAttribute('data-value');

    if (button.classList.contains('number')) {
      currentValue += value;
      display.value = currentValue;
    } else if (button.classList.contains('operator')) {
      if (currentValue) {
        if (previousValue && operator) {
          currentValue = calculate(previousValue, currentValue, operator);
          display.value = currentValue;
        }
        previousValue = currentValue;
        operator = value;
        currentValue = '';
      }
    } else if (button.classList.contains('equals')) {
      if (previousValue && currentValue && operator) {
        currentValue = calculate(previousValue, currentValue, operator);
        display.value = currentValue;
        previousValue = '';
        operator = null;
      }
    } else if (button.classList.contains('clear')) {
      currentValue = '';
      previousValue = '';
      operator = null;
      display.value = '';
    }
  });
});

function calculate(a, b, op) {
  const num1 = parseFloat(a);
  const num2 = parseFloat(b);
  switch (op) {
    case '+': return (num1 + num2).toString();
    case '-': return (num1 - num2).toString();
    case '*': return (num1 * num2).toString();
    case '/': return num2 === 0 ? 'Error' : (num1 / num2).toString();
    default: return b;
  }
}
