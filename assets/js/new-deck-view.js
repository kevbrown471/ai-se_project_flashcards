import { fetchedDecks } from "./decks.js";
import { generateModal } from "./modal.js";
import { addDeck } from "./api.js";


const newdeckView = document.querySelector("#new-deck-form");
const newDeckViewBtn = document.querySelector(".new-deck-view__btn");
const modalEl = document.querySelector("#error-modal");
const closeBtnEl = document.querySelector(".modal__close");
const messageEl = document.querySelector(".modal__error");

writePlaceholderJSON();

/** Opens the error modal using the shared modal behavior. */
const openModal = generateModal({
  modalEl: modalEl,
  visibleClass: "modal_visible",
  cancelBtnEl: closeBtnEl, // whatever you named your close button
});

/**
 * Parses a JSON string safely.
 *
 * @param {string} jsonString - JSON text to parse.
 * @returns {unknown|null} Parsed value, or null for malformed JSON or JSON null.
 */
function parseJSON(jsonString) {
  try {
    return JSON.parse(jsonString);
  } catch (error) {
    return null;
  }
}

/**
 * Writes example deck JSON into the deck text area's placeholder.
 *
 * @returns {void}
 */
function writePlaceholderJSON() {
  const deckJsonInput = document.getElementById("deckJson"); const placeholderStr = `{
   "name": "Deck Name",
   "cards": [
     {
       "question": "Question 1",
       "answer": "Answer 1"
     },
     ...
   ]
 }`;
 deckJsonInput.placeholder = placeholderStr;
 }

/**
 * Enables the new-deck submit button.
 *
 * @returns {void}
 */
export function disableSubmitBtn() {
  newDeckViewBtn.disabled = false;
}

/**
 * Validates the deck form and submits valid deck data to the API.
 *
 * @param {SubmitEvent} event - Form submission event.
 * @returns {void}
 */
newdeckView.addEventListener("submit", function (event) {
  event.preventDefault();
  const formData = new FormData(event.target);
  const data = Object.fromEntries(formData);
  let isValid = true;
  const jsonString = data.deckJson;
  const jsonData = parseJSON(jsonString);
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


/**
 * Validates that a deck name is a string of the allowed length.
 *
 * @param {unknown} name - Deck name value to validate.
 * @returns {string|null} Valid name, or null for an invalid value.
 */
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
 * @param {string|undefined} color - Color value with or without a leading "#".
 * @returns {string} Lowercase hex color, or the default green when invalid.
 */
function normalizeColor(color) {
  if (!color) return "#64d583";
  const hex = color.startsWith("#") ? color.slice(1) : color;
  if (!HEX_DIGITS.test(hex)) return "#64d583";
  return "#" + hex.toLowerCase();
}

/**
 * Displays an error message in the error modal.
 *
 * @param {string} message - Error message to display.
 * @returns {void}
 */
export function showError(message) {
  messageEl.textContent = message;
  openModal();
}

