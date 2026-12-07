import {fetchedDecks, getDeckByID } from "./decks.js";
import { hexToString, removeColorClasses } from "./colors.js";
import { renderCarouselView } from "./carousel.js?v=carousel-header-reset";
import { renderDeckView } from "./deck.js?v=carousel-header-reset";
import { generateModal } from "./modal.js";
import { disableSubmitBtn, showError } from "./new-deck-view.js";
import { getDecks, deleteDeck } from "./api.js";

/**
 * @typedef {Object} AppCard
 * @property {string} question - Text displayed on the question side.
 * @property {string} answer - Text displayed on the answer side.
 * @property {string} [_id] - Unique card identifier, when provided.
 */

/**
 * @typedef {Object} AppDeck
 * @property {string} _id - Unique deck identifier.
 * @property {string} name - Deck name.
 * @property {string} color - Hex color used by the deck.
 * @property {AppCard[]} cards - Cards contained in the deck.
 */

/**
 * Opens the delete-confirmation modal.
 *
 * @type {(onConfirm?: () => void) => void}
 */
export const openModal = generateModal({
  modalEl: document.querySelector("#confirmation-modal"),
  cancelBtnEl: document.querySelector(".modal__btn_type_cancel"),
  confirmBtnEl: document.querySelector(".modal__btn_type_confirm"),
  visibleClass: "modal_visible",
});

/**
 * Opens the error modal.
 *
 * @type {(onConfirm?: () => void) => void}
 */
export const openErrorModal = generateModal({
  modalEl: document.querySelector("#error-modal"),
  cancelBtnEl: document.querySelector("#error-modal .modal__close"),
  visibleClass: "modal_visible",
});

const main = document.querySelector(".page__main-content");
const decksView = document.querySelector("#home");
const deckView = document.querySelector("#deck-view");
const carouselView = document.querySelector("#carousel-view");
const notFoundView = document.querySelector("#not-found");
const deckList = document.querySelector(".gallery__list");
const deckTemplate = document.querySelector("#card-template");
const newDeckView = document.querySelector("#new-deck-view");
const aboutView = document.querySelector("#about");


/**
 * Creates a deck card element and binds deck deletion behavior.
 *
 * @param {AppDeck} card - Deck data used to populate the card.
 * @returns {HTMLElement} The newly created deck element.
 */
function createDeckEl(card) {
  const deckElement = deckTemplate.content.firstElementChild.cloneNode(true);
  const link = deckElement.querySelector(".card__link");

  link.href = `#deck/${card._id}`;
  link.textContent = card.name;

  const countEl = deckElement.querySelector(".card__count");
  const count = card.cards.length;
  countEl.textContent = `${count} ${count === 1 ? "card" : "cards"}`;

  removeColorClasses(deckElement, "card--color-");
  deckElement.classList.add(`card--color-${hexToString(card.color)}`);

  deckElement
    .querySelector(".card__btn_type_delete")
    .addEventListener("click", () => openModal(function () {
      deleteDeck(card._id).then(() => {
        const deckIndex = fetchedDecks.findIndex((deck) => deck._id ===card._id);
        fetchedDecks.splice(deckIndex, 1);
        deckElement.remove();
      })

    .catch((err) => {
       console.log(err);
    });
    
    }));

  return deckElement;
 }

/**
 * Creates a deck element and prepends it to the deck gallery.
 *
 * @param {AppDeck} card - Deck data to render.
 * @returns {void}
 */
function renderDeck(card) {
  const deckEl = createDeckEl(card);
  deckList.prepend(deckEl);
}

document.addEventListener("DOMContentLoaded", () => {
  getDecks()
    .then((decks) => {
      decks.forEach((deck) => {
        renderDeck(deck);
        fetchedDecks.push(deck);
    });
    })
    .catch((err) => {
      showError(err);
    })
    .finally(() => {
      renderView();
    });
});

/**
 * Resolves the current URL hash and renders the matching application view.
 *
 * @returns {void}
 */
function renderView() {
  const route = window.location.hash.slice(1);

  main.classList.remove("page__main-content_location_carousel");

  if (!route || route === "home") {
    showView(decksView, "flex");
    return;
  }

  const [view, deckId] = route.split("/");
  if (view === "deck" && deckId) {
    const deck = getDeckByID(deckId);
    
    if (deck) {
      renderDeckView(deck);
      return;
    }
  }

  if (view === "carousel" && deckId) {
    const deck = getDeckByID(deckId);
    if (deck) {
      main.classList.add("page__main-content_location_carousel");
      renderCarouselView(deck);
      return;
    }
  }

  if (route === "new-deck-view") {
  showView(newDeckView, "flex");
  disableSubmitBtn();
  return;
}

if (route === "about") {
  showView(aboutView, "block");
  return;
}

  showView(notFoundView, "block");
  
}

window.addEventListener("hashchange", renderView);


/**
 * Hides all application views and displays the requested view.
 *
 * @param {HTMLElement} currentSection - Section to display.
 * @param {string} display - CSS display value for the section.
 * @returns {void}
 */
export function showView(currentSection, display) {
  const sections = [decksView, deckView, carouselView, notFoundView, newDeckView, aboutView];

  sections.forEach((section) => {
    section.style.display = "none";
  });
  currentSection.style.display = display;
}

const newDeckBtn = document.querySelector("#home .gallery__new-card-btn")

newDeckBtn.addEventListener("click", function () {
 window.location.hash = "new-deck-view";
});


