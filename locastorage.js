
const KEY = "fichajes_data";

export function guardarFichaje(registro) {
    const datos = JSON.parse(localStorage.getItem(KEY)) || [];
    datos.push(registro);
    localStorage.setItem(KEY, JSON.stringify(datos));
}

export function obtenerDatosPorEmpleado(id) {
    const datos = JSON.parse(localStorage.getItem(KEY)) || [];
    // Filtramos para devolver solo los registros del usuario logueado
    return datos.filter(f => f.empleadoId === id);
}

/*Borra del historial únicamente los registros del empleado actual*/
export function borrarHistorialEmpleado(id) {
    const datos = JSON.parse(localStorage.getItem(KEY)) || [];
    
    // Filtramos: mantenemos todos los registros EXCEPTO los del ID indicado
    const nuevosDatos = datos.filter(f => f.empleadoId !== id);
    
    localStorage.setItem(KEY, JSON.stringify(nuevosDatos));
}