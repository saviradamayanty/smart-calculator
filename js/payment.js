import { formatIDR, PAYMENT_AMOUNTS_IDR } from "./choice.js";

const PROCESSING_MESSAGES = [
  "Processing payment...",
  "Contacting bank...",
  "Verifying funds...",
  "Encrypting card details...",
  "Calling 17 third-party APIs...",
  "Selling your data... (just kidding) (maybe)",
];

const FAIL_MESSAGES = [
  "Payment declined. Please try again.",
  "Card not supported. Try a different one.",
  "Bank flagged this as suspicious. Retry?",
];

export function showPaymentModal(amount) {
  return new Promise((resolve) => {
    const modal = document.getElementById("payment-modal");
    const form = document.getElementById("payment-form");
    const submitBtn = document.getElementById("payment-submit");
    const statusEl = document.getElementById("payment-status");
    const amountEl = document.getElementById("payment-amount-value");

    const chosenAmount = amount ?? PAYMENT_AMOUNTS_IDR[Math.floor(Math.random() * PAYMENT_AMOUNTS_IDR.length)];
    const formatted = formatIDR(chosenAmount);
    amountEl.textContent = formatted;
    submitBtn.textContent = `Pay ${formatted} & Continue`;

    // Reset form state
    form.reset();
    document.getElementById("payment-subscribe").checked = true;
    statusEl.classList.add("hidden");
    submitBtn.disabled = false;

    modal.classList.remove("hidden");

    let alreadyFailedOnce = false;

    const onSubmit = (e) => {
      e.preventDefault();
      submitBtn.disabled = true;
      statusEl.classList.remove("hidden");

      let stepIndex = 0;
      statusEl.textContent = PROCESSING_MESSAGES[0];
      const interval = setInterval(() => {
        stepIndex = (stepIndex + 1) % PROCESSING_MESSAGES.length;
        statusEl.textContent = PROCESSING_MESSAGES[stepIndex];
      }, 600);

      // ~25% chance of fake fail-then-succeed for extra trolling.
      // Only fail once per modal session so the joke doesn't trap users.
      const shouldFail = !alreadyFailedOnce && Math.random() < 0.25;
      const totalDelay = shouldFail ? 1800 : 1600;

      setTimeout(() => {
        clearInterval(interval);
        if (shouldFail) {
          alreadyFailedOnce = true;
          statusEl.textContent = FAIL_MESSAGES[Math.floor(Math.random() * FAIL_MESSAGES.length)];
          statusEl.style.color = "#e53e3e";
          submitBtn.disabled = false;
          submitBtn.textContent = "Retry Payment";
        } else {
          statusEl.textContent = "Payment successful! ✓";
          statusEl.style.color = "#38a169";
          setTimeout(() => {
            form.removeEventListener("submit", onSubmit);
            modal.classList.add("hidden");
            statusEl.style.color = "";
            resolve();
          }, 500);
        }
      }, totalDelay);
    };

    form.addEventListener("submit", onSubmit);
  });
}
