const container = document.getElementById("container");
let mode = "solid";

function createGrid(size){
    container.innerHTML = ""; // clear existing grid

    // get width from css
    const containerWidth = container.clientWidth;
    const cellSize = containerWidth / size ;
    

    for (let i = 0; i < size * size; i++){
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.style.width = `${cellSize}px`;
        cell.style.height = `${cellSize}px`;
        cell.style.backgroundColor = "white";

        cell.dataset.darken = 0; //darken mode

        cell.addEventListener("mouseover", () => paintCell(cell));

        container.appendChild(cell);
    }
}

function paintCell(cell){
    if (mode === "solid"){
        cell.style.backgroundColor = "black";
    } else if(mode === "rgb"){
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        cell.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    } else if(mode === "darken"){
        let level = parseInt(cell.dataset.darken);
        if (level < 10)level++;
        cell.dataset.darken = level;
        
        const darkness = 255 - (level * 25.5);
        cell.style.backgroundColor = `rgb(${darkness}, ${darkness}, ${darkness} )`;

    }
}
// resize grid
document.getElementById("resize").addEventListener("click", () => {
    let newSize = parseInt(prompt("Enter grid size (max 100): "));
    if (newSize && newSize > 0 && newSize <= 100){
        createGrid(newSize);
    } else {
        alert("Invalid size. Enter number between 1 and 100");
    }

});

// reset to white
document.getElementById("clear").addEventListener("click", () => {
    const cells = document.querySelectorAll(".cell");
    cells.forEach(cell => {
        cell.style.backgroundColor = "white";
        cell.dataset.darken = 0;
    });
});

document.getElementById("solid").addEventListener("click", () => mode = "solid");
document.getElementById("rgb").addEventListener("click", () => mode = "rgb");
document.getElementById("darken").addEventListener("click", () => mode = "darken");

window.addEventListener("load", () => {
    createGrid(16);
});


