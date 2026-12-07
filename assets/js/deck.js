import { hexToString, removeColorClasses } from "./colors.js";
import { showView } from "./index.js?v=carousel-header-reset";
import { openModal } from "./index.js?v=carousel-header-reset";
import {createCard, updateCard, deleteCard} from "./api.js"
import { showError } from "./new-deck-view.js";

const deckView = document.querySelector("#deck-view");
const cardList = deckView.querySelector(".gallery__list");
const cardTemplate = deckView.querySelector("#flashcard-template");
const newFlashcardTemplate = deckView.querySelector("#new-flashcard-template");

const newCardBtn = deckView.querySelector(".gallery__new-card-btn_location_deck-view");
/**
 * Deck currently displayed and targeted by the new-card form.
 *
 * @type {Deck|null}
 */
let currentDeck = null;

newCardBtn.addEventListener("click", () => {
  const formEl = createNewCardForm();
  cardList.appendChild(formEl);
});


/**
 * Represents a flashcard.
 *
 * @typedef {Object} Card
 * @property {string} _id - Unique card identifier.
 * @property {string} question - Text displayed on the question side.
 * @property {string} answer - Text displayed on the answer side.
 */

/**
 * Represents a deck of flashcards.
 *
 * @typedef {Object} Deck
 * @property {string} _id - Unique deck identifier.
 * @property {string} name - Name displayed for the deck.
 * @property {string} color - Hex color used by the deck's cards.
 * @property {Card[]} cards - Cards contained in the deck.
 */

/**
 * Creates a flashcard element with flip and delete controls.
 *
 * @param {Card} card - Flashcard data used to populate the element.
 * @param {string} deckColor - Hex color used for the card's theme.
 * @param {Deck} deck - Deck that owns the card.
 * @returns {HTMLElement} The newly created flashcard element.
 */
export function createCardEl(card, deckColor, deck) {
  console.log(card);
  const cardElement = cardTemplate.content.firstElementChild.cloneNode(true);
  const title = cardElement.querySelector(".card__title");
  const flipButton = cardElement.querySelector(".card__flip-btn");
  let isFlipped = false;

  removeColorClasses(cardElement, "card--color-");
  cardElement.classList.add(`card--color-${hexToString(deckColor)}`);


  const editBtn = cardElement.querySelector(".card__btn_type_edit");

  editBtn.addEventListener("click", () => {
  const editForm = createEditCardForm(card, deck);
  cardElement.replaceWith(editForm);
  });

  /**
   * Updates the card text and styling to reflect its current side.
   *
   * @returns {void}
   */
  const updateDisplay = () => {
    title.textContent = isFlipped ? card.answer : card.question;
    title.title = title.textContent;
    cardElement.classList.toggle("deck__card_color_white", isFlipped);
  };

  flipButton.addEventListener("click", () => {
    isFlipped = !isFlipped;
    updateDisplay();
  });

  cardElement
  .querySelector(".card__btn_type_delete")
  .addEventListener("click", () =>
    openModal(function () {
      deleteCard(card._id)
        .then(() => {
          const index = deck.cards.findIndex(c => c._id === card._id);
          if (index !== -1) {
            deck.cards.splice(index, 1);
          }

          cardElement.remove();
        })
        .catch(err => {
          console.error("Error deleting card:", err);
          showError("Could not delete card. Please try again.");
        });
    })
  );

  updateDisplay();
  return cardElement;
}

/**
 * Clones and configures the editor for an existing flashcard.
 *
 * @param {Card} card - Flashcard whose question and answer will be edited.
 * @param {Deck} deck - Deck that owns the flashcard.
 * @returns {HTMLElement} The configured flashcard editor element.
 */
function createEditCardForm(card, deck) {
  const editEl = newFlashcardTemplate.content.firstElementChild.cloneNode(true);

  // FIXED: match createNewCardForm()
  const frontEl = editEl.querySelector(".flashcard__front");
  const backEl  = editEl.querySelector(".flashcard__back");
  const flipBtn = editEl.querySelector(".flashcard__flip-btn");

  let isFlipped = false;

  flipBtn.addEventListener("click", () => {
    isFlipped = !isFlipped;
    backEl.classList.toggle("card__back_hidden", !isFlipped);
    frontEl.classList.toggle("flashcard__front_hidden", isFlipped);
  });

  const questionInput = editEl.querySelector(".flashcard__input_type_question");
  const answerInput   = editEl.querySelector(".flashcard__input_type_answer");

  // PRE-FILL INPUTS
  questionInput.value = card.question;
  answerInput.value   = card.answer;

  // FIXED: match createNewCardForm()
  const confirmBtn = editEl.querySelector(".flashcard__confirm-btn");

  confirmBtn.addEventListener("click", () => {
    const newQuestion = questionInput.value;
    const newAnswer   = answerInput.value;

    updateCard(card._id, newQuestion, newAnswer)
      .then(() => {
        card.question = newQuestion;
        card.answer   = newAnswer;

        const updatedCardEl = createCardEl(card, deck.color, deck);
        editEl.replaceWith(updatedCardEl);
      })
      .catch(err => {
        console.error("Error updating card:", err);
        showError("Could not update card. Please try again.");
      });
  });

  return editEl;
}

/**
 * Creates a flashcard element and appends it to the deck gallery.
 *
 * @param {Card} card - Flashcard data to render.
 * @param {string} deckColor - Hex color used for the card's theme.
 * @param {Deck} deck - Deck that owns the card.
 * @returns {void}
 */
function renderCard(card, deckColor, deck) {
  const cardEl = createCardEl(card, deckColor, deck);
  cardList.append(cardEl);
  
}

/**
 * Renders a deck title and cards, then displays the deck view.
 *
 * @param {Deck} deck - Deck data to render.
 * @returns {void}
 */
console.log
export function renderDeckView(deck) {
  currentDeck = deck;
  const practiceBtn = document.querySelector(".gallery__practice-btn");
  practiceBtn.addEventListener("click", () => {
  window.location.hash = `#carousel/${deck._id}`;
});
  const title = deckView.querySelector(".gallery__title");
  title.textContent = deck.name;
  cardList.replaceChildren();
  deck.cards.forEach((card) => renderCard(card, deck.color, deck));
  showView(deckView, "flex");
  
}


/**
 * Clones the new-flashcard template and wires its flip and confirm controls.
 *
 * @returns {HTMLElement} The configured new-flashcard form element.
 */
function createNewCardForm() {
const newCardEl = newFlashcardTemplate.content.firstElementChild.cloneNode(true);

const frontEl = newCardEl.querySelector(".flashcard__front");
const backEl = newCardEl.querySelector(".flashcard__back");
const flipBtn = newCardEl.querySelector(".flashcard__flip-btn");

let isFlipped = false;

flipBtn.addEventListener("click", () => {
  isFlipped = !isFlipped;

  backEl.classList.toggle("card__back_hidden", !isFlipped);
  frontEl.classList.toggle("flashcard__front_hidden", isFlipped);
 
});

const confirmBtn = newCardEl.querySelector(".flashcard__confirm-btn");
confirmBtn.addEventListener("click", () => {
  const questionInput = newCardEl.querySelector(".flashcard__input_type_question");
  const answerInput   = newCardEl.querySelector(".flashcard__input_type_answer");

  const question = questionInput.value;
  const answer   = answerInput.value;

  createCard(currentDeck._id, question, answer)
    .then((newCard) => {
      currentDeck.cards.push(newCard);
      renderCard(newCard, currentDeck.color, currentDeck);
      newCardEl.remove();
    })
    .catch(err => {
      console.error("Error creating card:", err);
      showError("Could not create card. Please try again.");
    });
});  

return newCardEl;
}     