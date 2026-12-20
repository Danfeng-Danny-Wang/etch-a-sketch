const INITIAL_GRID_SIZE = 16;

const container = document.querySelector(".container");
const button = document.querySelector("button");

function createSquares(container, gridSize) {
  for (let i = 0; i < gridSize; i++) {
    const row = document.createElement("div");
    row.classList.add("row");
    for (let j = 0; j < gridSize; j++) {
      const square = document.createElement("div");
      square.classList.add("square");
      square.addEventListener("mouseenter", () => {
        square.classList.add("hover");
      });
      row.appendChild(square);
    }
    container.appendChild(row);
  }
}

function removeSquares(container) {
  container.replaceChildren();
}

createSquares(container, INITIAL_GRID_SIZE);

button.addEventListener("click", () => {
  const userInput = prompt(
    "What is the number of squares per side? Maximum: 100",
  );
  if (userInput === null) return;

  const gridSize = Number(userInput);
  if (Number.isInteger(gridSize) && gridSize >= 1 && gridSize <= 100) {
    removeSquares(container);
    createSquares(container, Number(gridSize));
  } else {
    alert("Input is not valid!");
  }
});
