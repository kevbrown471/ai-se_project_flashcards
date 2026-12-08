# Project 1: Triple Peak Library

My first project in TripleTen's AI-Assisted Software Engineering program. Triple Peak Library is a flashcard app where users can browse decks and study their cards in a carousel.

## Features

### Flashcard experience

- **Open Deck View:** Open a specific deck in a focused, full-page view and navigate its cards one at a time using the carousel.
- **Create a Deck:** Click the new-deck button, choose a color, and enter a deck name and flashcards in the provided JSON format. After submission, the app creates the deck and opens it in Deck View.
- **Error Modal:** Invalid JSON or incomplete deck details such as a missing color, invalid name, or cards that are not in an array trigger an error modal. The user sees a clear message explaining the issue and can close the modal to correct the form.
- **Remote API:** The app fetches saved decks from the remote API when it loads and sends new deck names, colors, and flashcards to the API when a deck is created. This lets decks persist on the server rather than existing only in the current browser session.
- **Confirmation Modal:** Confirm or cancel important actions, such as deleting a deck or card, to help prevent accidental changes.
- **Responsive Design:** Browse decks and study flashcards on desktop, tablet, and mobile screens.

### Layout and styling

- Semantic HTML5
- Flexbox
- CSS positioning and `z-index`

## Technologies

- HTML
- CSS
- JavaScript
- JSDoc comments on named functions documenting their parameters and return values

## Commit Message Conventions

Use the format `<type>: <short description>`. Common types include:

- `feat` for a new feature, such as `feat: fetch and display saved decks`
- `fix` for a bug fix, such as `fix: correct modal button wiring`
- `docs` for documentation changes, such as `docs: describe project features`

## Deployed Site

[View Triple Peak Library on GitHub Pages](https://kevbrown471.github.io/ai-se_project_flashcards/)
