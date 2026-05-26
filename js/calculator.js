export function createCalculator() {
  let currentInput = "0";
  let previousValue = null;
  let operator = null;
  let waitingForNewInput = false;

  function inputDigit(d) {
    if (waitingForNewInput) {
      currentInput = d;
      waitingForNewInput = false;
    } else {
      currentInput = currentInput === "0" ? d : currentInput + d;
    }
  }

  function inputDecimal() {
    if (waitingForNewInput) {
      currentInput = "0.";
      waitingForNewInput = false;
      return;
    }
    if (!currentInput.includes(".")) currentInput += ".";
  }

  function inputOperator(op) {
    const value = parseFloat(currentInput);
    if (previousValue !== null && operator && !waitingForNewInput) {
      const result = compute(previousValue, value, operator);
      currentInput = formatResult(result);
      previousValue = result;
    } else {
      previousValue = value;
    }
    operator = op;
    waitingForNewInput = true;
  }

  function evaluate() {
    if (operator === null || previousValue === null) {
      return currentInput;
    }
    const value = parseFloat(currentInput);
    const result = compute(previousValue, value, operator);
    currentInput = formatResult(result);
    previousValue = null;
    operator = null;
    waitingForNewInput = true;
    return currentInput;
  }

  function clear() {
    currentInput = "0";
    previousValue = null;
    operator = null;
    waitingForNewInput = false;
  }

  function getDisplay() {
    return currentInput;
  }

  return { inputDigit, inputDecimal, inputOperator, evaluate, clear, getDisplay };
}

function compute(a, b, op) {
  switch (op) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return b === 0 ? NaN : a / b;
    default: return b;
  }
}

function formatResult(n) {
  if (!Number.isFinite(n)) return "Error";
  const rounded = Math.round(n * 1e10) / 1e10;
  return String(rounded);
}
