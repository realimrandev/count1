const increaseButtonEl = document.querySelector(".counter_button--increase");
const decreaseButtonEl = document.querySelector(".counter_button--decrease");
const counterValueEl = document.querySelector(".counter_value");
const resetButtonEl = document.querySelector(".counter_reset-button");
const counterEl = document.querySelector(".counter");

const MIN_VALUE = 0;
const MAX_VALUE = 5;

// Brightness mapping (0..5) -> (minBrightness..maxBrightness)
const MIN_BRIGHTNESS = 0.75;
const MAX_BRIGHTNESS = 1.25;

function clamp(num, min, max) {
    return Math.min(Math.max(num, min), max);
}

function valueToBrightness(value) {
    const t = (value - MIN_VALUE) / (MAX_VALUE - MIN_VALUE); // 0..1
    return MIN_BRIGHTNESS + t * (MAX_BRIGHTNESS - MIN_BRIGHTNESS);
}

function applyValue(newValue) {
    const value = clamp(newValue, MIN_VALUE, MAX_VALUE);
    counterValueEl.textContent = value;

    // This is the "sir wala method": counter change ke sath brightness change
    const brightness = valueToBrightness(value);
    counterEl.style.setProperty("--counter-brightness", brightness.toFixed(3));
}

if (!increaseButtonEl || !decreaseButtonEl || !counterValueEl || !resetButtonEl || !counterEl) {
    console.error("Counter elements not found. Check class names in HTML and selectors in JS.");
} else {
    // Initial state
    applyValue(Number(counterValueEl.textContent) || 0);

    resetButtonEl.addEventListener("click", function () {
        applyValue(0);
    });

    decreaseButtonEl.addEventListener("click", function () {
        const currentValueAsNumber = Number(counterValueEl.textContent);
        applyValue(currentValueAsNumber - 1);
    });

    increaseButtonEl.addEventListener("click", function () {
        const currentValueAsNumber = Number(counterValueEl.textContent);
        applyValue(currentValueAsNumber + 1);
    });
}
