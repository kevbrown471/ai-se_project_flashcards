const baseUrl = "https://se-flashcards-api.en.tripleten-services.com/v1";

const headers = {
  "Content-Type": "application/json",
  Authorization: "01a242de-fa5e-727b-bd86-fcbe48cdbb7c"
};

function processResponse(res) {
  if (res.ok) {
      return res.json();
    }
    return Promise.reject(`Error: ${res.status}`);
}

function getDecks() {
  return fetch(
    `${baseUrl}/decks`, {headers} )
    .then(processResponse); 
}


export function addDeck(name, color, cards) {
  return fetch(
    `${baseUrl}/decks`, { headers, method: "POST", body: JSON.stringify({name, color, cards}) } )
    .then(processResponse); 
}

function deleteDeck(id) {
  return fetch(
    `${baseUrl}/decks/${id}`, { headers, method: "DELETE" } )
    .then(processResponse); 
}


export { getDecks, deleteDeck};


