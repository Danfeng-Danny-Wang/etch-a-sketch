const GRID_SIZE = 16;

const container = document.querySelector(".container");

for (let i = 0; i < GRID_SIZE; i++) {
  const row = document.createElement("div");
  row.classList.add("row");
  for (let j = 0; j < GRID_SIZE; j++) {
    const square = document.createElement("div");
    square.classList.add("square");
    square.addEventListener("mouseenter", () => {
      square.classList.add("hover");
    });
    row.appendChild(square);
  }
  container.appendChild(row);
}
