function mostrarFecha() {
    const dias = ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado", "Domingo"];
    const meses = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto",

                    "Septiembre", "Octubre", "Noviembre", "Diciembre"];

    let hoy = new Date();
    let texto = `${dias[hoy.getDay()]}, ${hoy.getDate()} de ${meses[hoy.getMonth()]} del ${hoy.getFullYear()}`;
    
    document.getElementById("fecha").innerText = texto;
}
