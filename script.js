const INITIAL_GRID_SIZE = 16;
const MIN_GRID_SIZE = 1;
const MAX_GRID_SIZE = 100;

const container = document.querySelector(".grid-container");
const button = document.querySelector("button");

function createGrid(container, gridSize) {
  for (let i = 0; i < gridSize; i++) {
    const row = document.createElement("div");
    row.classList.add("row");
    for (let j = 0; j < gridSize; j++) {
      const square = document.createElement("div");
      square.classList.add("square");
      row.appendChild(square);
    }
    container.appendChild(row);
  }
}

function clearGrid(container) {
  container.replaceChildren();
}

createGrid(container, INITIAL_GRID_SIZE);

container.addEventListener("mouseover", (event) => {
  const square = event.target.closest(".square");
  if (!square) return;

  square.classList.add("colored");
});

button.addEventListener("click", () => {
  const userInput = prompt(
    `What is the number of squares per side? Maximum: ${MAX_GRID_SIZE}`,
  );
  if (userInput === null) return;

  const gridSize = Number(userInput);
  if (
    Number.isInteger(gridSize) &&
    gridSize >= MIN_GRID_SIZE &&
    gridSize <= MAX_GRID_SIZE
  ) {
    clearGrid(container);
    createGrid(container, gridSize);
  } else {
    alert("Input is not valid!");
  }
});
