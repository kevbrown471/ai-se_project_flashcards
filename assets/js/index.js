import {fetchedDecks, getDeckByID } from "./decks.js";
import { hexToString, removeColorClasses } from "./colors.js";
import { renderCarouselView } from "./carousel.js?v=carousel-header-reset";
import { renderDeckView } from "./deck.js?v=carousel-header-reset";
import { generateModal } from "./modal.js";
import { disableSubmitBtn, showError } from "./new-deck-view.js";
import { getDecks, deleteDeck } from "./api.js";

export const openModal = generateModal({
  modalEl: document.querySelector("#confirmation-modal"),
  cancelBtnEl: document.querySelector(".modal__btn_type_cancel"),
  confirmBtnEl: document.querySelector(".modal__btn_type_confirm"),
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