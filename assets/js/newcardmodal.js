import { generateModal } from "./modal.js";

const newCardModalEl = document.getElementById("new-card-modal");
const newCardCancelBtnEl = newCardModalEl.querySelector(
	".modal__close_type_card"
);

/**
 * Opens the new-card modal through the shared modal controller.
 *
 * @type {(onConfirm?: () => void) => void}
 */
const openNewCardModal = generateModal({
	modalEl: newCardModalEl,
	cancelBtnEl: newCardCancelBtnEl,
	visibleClass: "modal_visible",
});

const newCardBtn = document.querySelector(
	".gallery__new-card-btn_location_deck-view"
);

/** Opens the new-card modal when the deck-view button is clicked. */
newCardBtn.addEventListener("click", () => {
	openNewCardModal();
});
