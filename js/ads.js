const BANNER_ADS = [
  { headline: "Hot singles in your area!", body: "3 mathematicians want to meet you tonight." },
  { headline: "Doctors HATE this one trick!", body: "Local man calculates 2+2 — bankers are FURIOUS." },
  { headline: "You are visitor #1,000,000!", body: "Claim your FREE iPhone 47 Pro Max now!" },
  { headline: "Lose 30 pounds in 3 days!", body: "Using only this calculator. Seriously." },
  { headline: "Make $5,000/week from home!", body: "All you need is a calculator and a dream." },
  { headline: "Your computer is INFECTED!", body: "12 viruses detected. Click to clean NOW." },
  { headline: "She solved this equation...", body: "...and you won't BELIEVE what happened next." },
  { headline: "CONGRATULATIONS!", body: "You've been selected for our exclusive offer!" },
];

const VIDEO_AD_TITLES = [
  { title: "ONE WEIRD TRICK", subtitle: "Mathematicians don't want you to know!" },
  { title: "I MADE $1M WITH A CALCULATOR", subtitle: "Here's exactly how (no clickbait!)" },
  { title: "YOUR LIFE IS A LIE", subtitle: "Until you watch this 30-second video..." },
  { title: "BILLIONAIRES USE THIS APP", subtitle: "And now you can too — for FREE*" },
  { title: "STOP DOING MATH WRONG", subtitle: "This calculator will SHOCK you." },
];

export function showBannerAd() {
  const banner = document.getElementById("banner-ad");
  const headline = document.getElementById("banner-headline");
  const body = document.getElementById("banner-body");
  const closeBtn = document.getElementById("banner-close");

  const ad = BANNER_ADS[Math.floor(Math.random() * BANNER_ADS.length)];
  headline.textContent = ad.headline;
  body.textContent = ad.body;

  banner.classList.remove("hidden");

  // Replace close button to clear any previous listener
  const newClose = closeBtn.cloneNode(true);
  closeBtn.replaceWith(newClose);
  newClose.addEventListener("click", () => {
    banner.classList.add("hidden");
  });
}

export function showVideoAd() {
  return new Promise((resolve) => {
    const modal = document.getElementById("video-ad-modal");
    const titleEl = document.getElementById("video-title");
    const subtitleEl = document.getElementById("video-subtitle");
    const skipBtn = document.getElementById("video-skip");
    const skipText = document.getElementById("video-skip-text");

    const ad = VIDEO_AD_TITLES[Math.floor(Math.random() * VIDEO_AD_TITLES.length)];
    titleEl.textContent = ad.title;
    subtitleEl.textContent = ad.subtitle;

    modal.classList.remove("hidden");

    let secondsLeft = 5;
    skipBtn.disabled = true;
    skipText.textContent = `Skip Ad in ${secondsLeft}`;

    const interval = setInterval(() => {
      secondsLeft -= 1;
      if (secondsLeft > 0) {
        skipText.textContent = `Skip Ad in ${secondsLeft}`;
      } else {
        clearInterval(interval);
        skipBtn.disabled = false;
        skipText.textContent = "Skip Ad ▶";
      }
    }, 1000);

    const onSkip = () => {
      if (skipBtn.disabled) return;
      skipBtn.removeEventListener("click", onSkip);
      clearInterval(interval);
      modal.classList.add("hidden");
      resolve();
    };

    skipBtn.addEventListener("click", onSkip);
  });
}
