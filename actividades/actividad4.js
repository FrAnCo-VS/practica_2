const lugarTuristico = {
    nombre: "Las torres del Paine",
    ciudad: " Puerto Natales",
    precioEntrada: 15000,
    horario: "8:30 - 18.00",
    calificaciones: [4, 5, 3, 5],
    promedioCalificaciones() {
        let suma = this.calificaciones.reduce((a, b) => a + b, 0);
        return (suma / this.calificaciones.length).toFixed(2);
    },
    aplicarDescuento(porcentaje) {
        this.precioEntrada -= this.precioEntrada * (porcentaje / 100);
    }
};
function mostrarInfo() {
    lugarTuristico.aplicarDescuento(10);
    document.getElementById("info").innerHTML =
    `Nombre: ${lugarTuristico.nombre}<br>
    Ciudad: ${lugarTuristico.ciudad}<br>
    Precio con descuebnto: ${lugarTuristico.precioEntrada} clp<br>
    Horario: ${lugarTuristico.horario}<br>
    Promedio de calificaciones: ${lugarTuristico.promedioCalificaciones()}`;  
}



