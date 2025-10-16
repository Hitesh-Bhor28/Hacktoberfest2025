export function generatePalette() {
  const colors = [];
  for (let i = 0; i < 5; i++) {
    colors.push(randomHex());
  }
  return colors;
}

function randomHex() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}
