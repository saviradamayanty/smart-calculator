export const PAYMENT_AMOUNTS_IDR = [40000];

export function formatIDR(n) {
  return "Rp " + n.toLocaleString("id-ID");
}

export function showChoiceModal() {
  return new Promise((resolve) => {
    const modal = document.getElementById("choice-modal");
    const adBtn = document.getElementById("choice-ad-btn");
    const payBtn = document.getElementById("choice-pay-btn");
    const amountEl = document.getElementById("choice-pay-amount");

    const amount = PAYMENT_AMOUNTS_IDR[Math.floor(Math.random() * PAYMENT_AMOUNTS_IDR.length)];
    amountEl.textContent = formatIDR(amount);

    modal.classList.remove("hidden");

    const cleanup = () => {
      modal.classList.add("hidden");
      adBtn.removeEventListener("click", onAd);
      payBtn.removeEventListener("click", onPay);
    };

    const onAd = () => {
      cleanup();
      resolve({ choice: "ad" });
    };
    const onPay = () => {
      cleanup();
      resolve({ choice: "pay", amount });
    };

    adBtn.addEventListener("click", onAd);
    payBtn.addEventListener("click", onPay);
  });
}
