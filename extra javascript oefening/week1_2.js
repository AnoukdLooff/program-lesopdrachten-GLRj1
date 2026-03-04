let zin = window.prompt("Typ een korte zin.");
let strippedzin = zin.replace(/[^A-Z0-9]/ig, "");
let letters = strippedzin.length;
let hoofdletter = zin.charAt(0).toUpperCase() + zin.slice(1);
let alleenE = zin.replace(/[^E0-9]/ig, "_");
let eNaarA = zin.replace(/[^A-DF-Z0-9 ,.:]/ig, "a");
let doei1e5 = zin.slice(5);
document.write("De zin " + zin + " bestaat uit " + letters + " letters.<br>");
document.write("De 4e letter van de zin is een " + strippedzin[3] + "<br>");
document.write(hoofdletter + "<br>");
document.write(alleenE + "<br>");
document.write(eNaarA + "<br>");
document.write(doei1e5 + "<br>");
document.write("<hr>")

let eersteCijfer = window.prompt("Eerste getal:");
let tweedeCijfer = window.prompt("Tweede getal:");

let uitkomstPlus = parseFloat(eersteCijfer) + parseFloat(tweedeCijfer);
document.write(eersteCijfer + " + " + tweedeCijfer + " = " + uitkomstPlus + "<br>");

let uitkomstMin = parseFloat(eersteCijfer) - parseFloat(tweedeCijfer);
document.write(eersteCijfer + " - " + tweedeCijfer + " = " + uitkomstMin + "<br>");

let uitkomstKeer = parseFloat(eersteCijfer) * parseFloat(tweedeCijfer);
document.write(eersteCijfer + " * " + tweedeCijfer + " = " + uitkomstKeer + "<br>");

let uitkomstDelen = parseFloat(eersteCijfer) / parseFloat(tweedeCijfer);
document.write(eersteCijfer + " / " + tweedeCijfer + " = " + uitkomstDelen + "<br>");

let uitkomstModulo = parseFloat(eersteCijfer) % parseFloat(tweedeCijfer);
document.write(eersteCijfer + " % " + tweedeCijfer + " = " + uitkomstModulo + "<br>");