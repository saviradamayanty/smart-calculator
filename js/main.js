import { createCalculator } from "./calculator.js";
import { showPaymentModal } from "./payment.js";
import { showBannerAd, showVideoAd } from "./ads.js";
import { showChoiceModal } from "./choice.js";

const calc = createCalculator();
const display = document.getElementById("display");
const keys = document.querySelectorAll(".key");

let busy = false;

function render() {
  display.textContent = calc.getDisplay();
}

async function handleEquals() {
  if (busy) return;
  busy = true;

  // ~50% chance of a banner ad sliding in (non-blocking)
  if (Math.random() < 0.5) showBannerAd();

  const decision = await showChoiceModal();
  if (decision.choice === "ad") {
    await showVideoAd();
  } else {
    await showPaymentModal(decision.amount);
  }

  const result = calc.evaluate();
  display.textContent = result;
  busy = false;
}

keys.forEach((key) => {
  key.addEventListener("click", () => {
    if (busy) return;
    const action = key.dataset.action;
    const value = key.dataset.value;

    switch (action) {
      case "digit":
        calc.inputDigit(value);
        render();
        break;
      case "decimal":
        calc.inputDecimal();
        render();
        break;
      case "operator":
        calc.inputOperator(value);
        render();
        break;
      case "clear":
        calc.clear();
        render();
        break;
      case "equals":
        handleEquals();
        break;
    }
  });
});

render();
