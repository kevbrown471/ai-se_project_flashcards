/**
 * Maps supported lowercase hex colors to their display names.
 *
 * @type {Object<string, string>}
 */
const colorNames = {
  "#64d583": "green",
  "#91a8f9": "blue",
  "#ee92d7": "pink",
  "#aa8ef0": "purple",
  "#ee955e": "orange",
  "#f5d770": "yellow",
};

/**
 * Converts a supported color name to a hex color.
 *
 * @param {string} colorName - Green, blue, pink, purple, orange, or yellow.
 * @returns {string|undefined} Hex color string, or undefined for an unknown name.
 */
export function stringToHex(colorName) {
  const colors = {
    green: "#64D583",
    blue: "#91A8F9",
    pink: "#EE92D7",
    purple: "#AA8EF0",
    orange: "#EE955E",
    yellow: "#F5D770",
  };
  return colors[colorName.toLowerCase()];
}

/**
 * Converts a hex color to its corresponding display name.
 *
 * @param {string} hex - Hex color string.
 * @returns {string|undefined} Color name, or undefined for an unknown hex.
 */
export function hexToString(hex) {
  return colorNames[hex.toLowerCase()];
}

/**
 * Removes element classes that begin with a specified prefix.
 *
 * @param {HTMLElement} element - Element whose classes will be filtered.
 * @param {string} prefix - Class-name prefix to remove.
 * @returns {void}
 */
export function removeColorClasses(element, prefix) {
  [...element.classList]
    .filter((className) => className.startsWith(prefix))
    .forEach((className) => element.classList.remove(className));
}
