
let europa = ["Nederland", "Duitsland", "Engeland", "Oostenrijk"];
let afrika = ["Zuid-Afrika", "Egypte", "Lesotho", "Swaziland"];
let azie = ["Japan", "Mongolie", "Zuid-korea", "China"]
let noordAmerika = ["United States of America", "Canada", "Mexico", "Cuba"];
let zuidAmerika = ["Brazilië", "Chili", "Argentinië", "Colombia"];
let oceanie = ["Australië", "Fiji", "Nieuw-Zeeland", "Guam"];

let continenten = [
    `Europa: ${europa.join(" / ")}`, 
    `Afrika: ${afrika.join(" / ")}`, 
    `Azie: ${azie.join(" / ")}`, 
    `Noord Amerika: ${noordAmerika.join(" / ")}`, 
    `Zuid Amerika: ${zuidAmerika.join(" / ")}`, 
    `Oceanie: ${oceanie.join(" / ")}`];
    
for (let i = 0; i < continenten.length; i++) {
    document.write(`<p>${continenten[i]}<p>`);
}