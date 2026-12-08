const baseUrl = "https://se-flashcards-api.en.tripleten-services.com/v1";

const headers = {
  "Content-Type": "application/json",
  Authorization: "01a242de-fa5e-727b-bd86-fcbe48cdbb7c"
};

/**
 * @typedef {Object} ApiCard
 * @property {string} question - Question text displayed on the card.
 * @property {string} answer - Answer text displayed on the card.
 * @property {string} [_id] - Unique card identifier, when returned by the API.
 */

/**
 * @typedef {Object} ApiDeck
 * @property {string} _id - Unique deck identifier.
 * @property {string} name - Deck name.
 * @property {string} color - Deck color as a hex string.
 * @property {ApiCard[]} cards - Cards belonging to the deck.
 */

/**
 * Sends a request to the flashcards API and parses its response.
 *
 * @param {string} url - Absolute API endpoint URL.
 * @param {RequestInit} options - Fetch request options.
 * @returns {Promise<unknown>} Promise resolving to the parsed response body.
 *   Rejects with an error string containing the HTTP status when the response
 *   is not successful.
 */
function request(url, options) {
  return fetch(url, options).then(processResponse);
}

/**
 * Parses a successful API response or rejects with an error string containing
 * the HTTP status.
 *
 * @param {Response} res - Fetch API response.
 * @returns {Promise<unknown>} Promise resolving to the parsed JSON body, or
 *   rejecting with an error string containing the HTTP status when the
 *   response is not successful.
 */
function processResponse(res) {
  if (res.ok) {
      return res.json();
    }
    return Promise.reject(`Error: ${res.status}`);
}

/**
 * Fetches all decks from the API.
 *
 * @returns {Promise<ApiDeck[]>} Promise resolving to the deck list.
 */
function getDecks() {
  return request(`${baseUrl}/decks`, {
    headers,
  });
}


/**
 * Creates a deck through the API.
 *
 * @param {string} name - Deck name.
 * @param {string} color - Hex color for the deck.
 * @param {ApiCard[]} cards - Cards to include in the deck.
 * @returns {Promise<ApiDeck>} Promise resolving to the newly created deck.
 */
export function addDeck(name, color, cards) {
  return request(`${baseUrl}/decks`, {
    method: "POST",
    headers,
    body: JSON.stringify({ name, color, cards }),
  });
}

/**
 * Deletes a deck through the API.
 *
 * @param {string} deckId - Unique deck identifier.
 * @returns {Promise<unknown>} Promise resolving to the API's deletion response.
 */
function deleteDeck(deckId) {
  return request(`${baseUrl}/decks/${deckId}`, {
    method: "DELETE",
    headers,
  });
}


/**
 * Creates a card in the specified deck through the API.
 *
 * @param {string} deckId - Unique identifier of the deck that will contain the card.
 * @param {string} question - Question text for the new card.
 * @param {string} answer - Answer text for the new card.
 * @returns {Promise<ApiCard>} Promise resolving to the created card.
 */
export function createCard(deckId, question, answer) {
  return request(`${baseUrl}/decks/${deckId}/cards`, {
    method: "POST",
    headers,
    body: JSON.stringify({ question, answer }),
  });
}

/**
 * Updates a card's question and answer through the API.
 *
 * @param {string} cardId - Unique identifier of the card to update.
 * @param {string} question - Updated question text.
 * @param {string} answer - Updated answer text.
 * @returns {Promise<ApiCard>} Promise resolving to the updated card.
 */
export function updateCard(cardId, question, answer) {
  return request(`${baseUrl}/cards/${cardId}`, {
    method: "PUT",
    headers,
    body: JSON.stringify({ question, answer }),
  });
}

/**
 * Deletes a card through the API.
 *
 * @param {string} id - Unique identifier of the card to delete.
 * @returns {Promise<unknown>} Promise resolving to the API's deletion response.
 */
export function deleteCard(id) {
  return request(`${baseUrl}/cards/${id}`, {
    method: "DELETE",
    headers,
  });
}

export { getDecks, deleteDeck};


