function feliciteren() {
    let invoer = document.getElementById("invoer").value;
    let uitvoer = document.getElementById("uitvoer");

    let invoerInt = parseInt(invoer);

    uitvoer.innerHTML = "";

    for (let i = 1; i <= invoerInt; i++) {
        uitvoer.innerHTML += `<div>Ik feliciteer je ${i} keer</div>`
    }
}