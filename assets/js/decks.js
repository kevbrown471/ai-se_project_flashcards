

export const fetchedDecks = [
  
];

export function getDeckByID(_id) {
  return fetchedDecks.find((deck) => deck._id === _id);
}

