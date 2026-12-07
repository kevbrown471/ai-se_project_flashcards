/**
 * Modal elements and class configuration used by {@link generateModal}.
 *
 * @typedef {Object} ModalConfig
 * @property {HTMLElement} modalEl - Modal container.
 * @property {string} visibleClass - CSS class that makes the modal visible.
 * @property {HTMLButtonElement|null} [confirmBtnEl] - Optional confirm button.
 * @property {HTMLButtonElement} cancelBtnEl - Required cancel button.
 */

/**
 * Creates an open-modal function from modal element configuration.
 *
 * @param {ModalConfig} config - Modal element configuration.
 * @returns {(onConfirm?: () => void) => void} Function that opens the modal.
 */
function generateModal(config) {
  /**
   * Opens the configured modal and optionally binds a confirmation callback.
   *
   * @param {() => void} [onConfirm] - Callback invoked when confirmation is selected.
   * @returns {void}
   */
  return function openModal(onConfirm) {
    config.modalEl.classList.add(config.visibleClass);
   
   config.confirmBtnEl && config.confirmBtnEl.addEventListener("click", function () {
    onConfirm && onConfirm();
    config.modalEl.classList.remove(config.visibleClass);
   }, { once: true });

    config.cancelBtnEl.addEventListener("click", () => {
     config.modalEl.classList.remove(config.visibleClass);
   }, { once: true });

  }
}


export {generateModal}

