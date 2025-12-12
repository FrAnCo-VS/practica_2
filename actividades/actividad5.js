class Hotel {
    constructor(nombre, ciudad, habitacionesDisponibles) {
        this.nombre = nombre;
        this.ciudad = ciudad;
        this.habitacionesDisponibles = habitacionesDisponibles;
    }
    reservar(cantidad) {
        if (cantidad <= this.habitacionesDisponibles) {
            this.habitacionesDisponibles -= cantidad;
        } else {
            return "No hay suficientes habitaciones";
        }
    }
    liberar(cantidad) {
        this.habitacionesDisponibles += cantidad;
    }
    info() {
        return `Hotel: ${this.nombre}<br>
        Ciudad: ${this.ciudad}<br>
        Habitaciones Disponibles: ${this.habitacionesDisponibles}`;
    }
}

function probarHotel() {
    let h = new Hotel("Hotel Real", "Santa Cruz", 20);
    h.reservar(5);
    h.liberar(2);
    document.getElementById("hotel").innerHTML = h.info();

}