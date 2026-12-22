// Hero cards you swipe sideways between, with dots under them showing which
// one it is: History's Spent / Saved, and the Envelopes tab's Envelopes /
// Savings. state[key] keeps the card shown while the app is open.
import { $ } from "./helpers.js";
import { state } from "./render.js";

// The cards' box and dots. act is the dots' data-act (tapping a dot goes to
// its card).
/** @param {string} id @param {string} key @param {string} act @param {string[]} cards @param {string[]} labels */
export function cardsHTML(id, key, act, cards, labels) {
  return `<div class="cards" id="${id}Cards">${cards.join("")}</div>
      <div class="dots" id="${id}Dots">${labels.map((k, i) =>
        `<button data-act="${act}" data-id="${i}" class="${(state[key] || 0) === i ? "on" : ""}" aria-label="${k}"></button>`).join("")}</div>`;
}

// After the cards are drawn: keep showing the card that was showing, and
// follow swipes (onChange(i) runs when another card is showing).
/** @param {string} id @param {string} key @param {(i: number) => void} [onChange] */
export function mountCards(id, key, onChange) {
  const box = $(`#${id}Cards`); if (!box) return;
  const at = i => box.children[i].offsetLeft - box.children[0].offsetLeft;
  box.scrollLeft = at(state[key] || 0);
  box.addEventListener("scroll", () => {
    const i = Math.round(box.scrollLeft / Math.max(1, at(1)));
    if (i === (state[key] || 0)) return;
    state[key] = i;
    document.querySelectorAll(`#${id}Dots button`).forEach((b, k) => b.classList.toggle("on", k === i));
    if (onChange) onChange(i);
  }, { passive: true });
}
/** @param {string} id @param {number} i */
export function showCard(id, i) {
  const box = $(`#${id}Cards`); if (!box) return;
  box.scrollTo({ left: box.children[i].offsetLeft - box.children[0].offsetLeft, behavior: "smooth" });
}
