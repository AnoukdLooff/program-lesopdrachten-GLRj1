let kleuren = ["blue", "purple", "red", "green", "orange", "pink", "plum", "saddlebrown", "orangered", "cyan"];

function kleurenWisselen() {
    let randomIndex = Math.floor(Math.random() * kleuren.length);
    let kleurDiv = document.getElementById("kleurDiv");
    kleurDiv.style.backgroundColor = kleuren[randomIndex];
}