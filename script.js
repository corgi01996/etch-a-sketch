const container = document.querySelector("#container");

function createGrid(squaresPerSide) {
    const squareSize = 640 / squaresPerSide;

    for (let i = 0; i < squaresPerSide * squaresPerSide; i++) {
        const square = document.createElement("div");
        square.classList.add("square");
        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;
        container.appendChild(square);
        square.addEventListener("mouseenter", () => {
            square.style.backgroundColor = "black";
        });
    }
}

createGrid(16);