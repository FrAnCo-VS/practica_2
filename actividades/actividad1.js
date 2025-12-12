function calcular() {
    let t = document.getElementById("temp").value;
    let clima = "";
    if(t >= -10 && t <= 15) {
        clima = "Frio";
    }
    else if(t >= 16 && t <= 25) {
        clima = "Templado";
    }
    else if(t >= 26 && t <= 40) {
        clima = "Calor";
    }
    else {
        clima = "  no se puede calcular esa temperatura"
    }

    document.getElementById("resultado").innerHTML = "Clima" + clima;

}