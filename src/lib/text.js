const replacements = [
  ["Ã€", "À"],
  ["Ã©", "é"],
  ["Ã¨", "è"],
  ["Ãª", "ê"],
  ["Ã¢", "â"],
  ["Ã´", "ô"],
  ["Ã§", "ç"],
  ["Ã‰", "É"],
  ["Ã ", "à"],
  ["Â©", "©"],
  ["Å“", "œ"],
];

export function displayText(value) {
  if (typeof value !== "string") {
    return value;
  }

  return replacements.reduce(
    (text, [broken, fixed]) => text.replaceAll(broken, fixed),
    value,
  );
}
