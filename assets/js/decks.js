import { showError } from "./new-deck-view.js";

/**
 * A flashcard stored in a loaded deck.
 *
 * @typedef {Object} LoadedCard
 * @property {string} question - Text displayed on the question side.
 * @property {string} answer - Text displayed on the answer side.
 * @property {string} [_id] - Unique card identifier, when provided.
 */

/**
 * A deck loaded during the current page session.
 *
 * @typedef {Object} LoadedDeck
 * @property {string} _id - Unique deck identifier.
 * @property {string} name - Deck name.
 * @property {string} color - Hex color used by the deck.
 * @property {LoadedCard[]} cards - Flashcards belonging to the deck.
 */

/**
 * Decks loaded during the current page session.
 *
 * @type {LoadedDeck[]}
 */
export const fetchedDecks = [];

/**
 * Finds a loaded deck by its unique identifier.
 *
 * @param {string} _id - Deck identifier to find.
 * @returns {LoadedDeck|undefined} Matching deck, or undefined if not found.
 */
export function getDeckByID(_id) {
  return fetchedDecks.find((deck) => deck._id === _id);
}

