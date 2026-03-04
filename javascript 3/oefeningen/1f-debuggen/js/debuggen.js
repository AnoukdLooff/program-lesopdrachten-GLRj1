function bereken(){
    let a = document.getElementById("veld1").value;
    let b = document.getElementById("veld2").value;
    let c = parseInt(a)+parseInt(b);
    document.getElementById("uitvoerVeld").value = c;
}