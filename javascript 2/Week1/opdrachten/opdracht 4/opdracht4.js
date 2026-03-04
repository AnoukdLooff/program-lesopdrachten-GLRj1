for (let i = 1; i <= 10; i++) {
    let div = document.createElement('div');
    div.setAttribute("id", `div${i}`)
    let tekst = document.createTextNode(`Dit is div ${i}`)
    div.appendChild(tekst);
    document.body.appendChild(div)
}