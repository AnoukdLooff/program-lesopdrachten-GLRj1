function feliciteren() {
    let invoer = document.getElementById("invoer").value;
    let uitvoer = document.getElementById("uitvoer");

    let invoerInt = parseInt(invoer);

    uitvoer.innerHTML = "";

    let i = 1

    while (i <= invoerInt) {
        uitvoer.innerHTML += `<div>Ik feliciteer je ${i} keer</div>`
        i += 1
    }
}