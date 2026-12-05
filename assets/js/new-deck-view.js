import { fetchedDecks } from "./decks.js";
import { generateModal } from "./modal.js";
import { addDeck } from "./api.js";

const newdeckView = document.querySelector("#new-deck-form");
const newDeckViewBtn = document.querySelector(".new-deck-view__btn");
const modalEl = document.querySelector("#error-modal");
const closeBtnEl = document.querySelector(".modal__close");
const messageEl = document.querySelector(".modal__error");

const openModal = generateModal({
  modalEl: modalEl,
  visibleClass: "modal_visible",
  cancelBtnEl: closeBtnEl, // whatever you named your close button
});

function parseJSON(jsonString) {
  try {
    return JSON.parse(jsonString);
  } catch (error) {
    return null;
  }
}

export function disableSubmitBtn() {
  newDeckViewBtn.disabled = false;
}

newdeckView.addEventListener("submit", function (event) {
  event.preventDefault();
  const formData = new FormData(event.target);
  const data = Object.fromEntries(formData);
  let isValid = true;
  const jsonString = data.deckJson;
  const jsonData = parseJSON(jsonString);
  console.log("form color:", data.color,"json color:", jsonData.color);
  if (jsonData === null) {
    showError("JSON parsing failed");
    isValid = false;
  }
  else {


  if (typeof data.color !== "string") {
      isValid = false; 
      showError("color is required");
  }

   const name = validateName(jsonData.name);
  if (name === null) {
    isValid = false;
     showError("name must be a string between 2 and 80 characters");
  }

  if (!Array.isArray(jsonData.cards)) {
    isValid = false;
    showError("cards must be an array");
  }

  }
  

  
  if (!isValid) {
    return;
  }

  const rawColor = data.color;
  const color = normalizeColor(rawColor);
  modalEl.classList.remove("modal_visible");
  console.log(color);
  addDeck(jsonData.name, color, jsonData.cards).then((newDeck) => {
  fetchedDecks.push(newDeck);
  console.log("navigating to:", "deck/" + newDeck._id);
  window.location.hash = "deck/" + newDeck._id;
  console.log("new deck:", newDeck);
  });
});


function validateName(name) {
  if (typeof name != "string" || name.length < 2 || name.length > 80) {
    return null;
  }
  return name;
}

const HEX_DIGITS = /^[0-9a-fA-F]{6}$/;


/**
 * Returns a consistent lowercase hex color string with a leading "#".
 * Accepts values with or without a leading "#". Returns "#64d583" as a
 * fallback if the value is missing or not a valid 6-digit hex.
 *
 * @param {string|undefined} color
 * @returns {string}
 */
function normalizeColor(color) {
  if (!color) return "#64d583";
  const hex = color.startsWith("#") ? color.slice(1) : color;
  if (!HEX_DIGITS.test(hex)) return "#64d583";
  return "#" + hex.toLowerCase();
}

export function showError(message) {
  messageEl.textContent = message;
  openModal();
}

