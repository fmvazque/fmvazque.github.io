// Turns every tile by its own number of quarter turns on each press.
const button = document.getElementById('rearrange');
const tiles = [...document.querySelectorAll('.wall a > span')];
const turns = tiles.map((tile) => parseInt(tile.style.transform.slice(7), 10));

button.hidden = false;
button.addEventListener('click', () => {
  tiles.forEach((tile, i) => {
    turns[i] += 90 * (1 + Math.floor(Math.random() * 3));
    tile.style.transform = `rotate(${turns[i]}deg)`;
  });
});
