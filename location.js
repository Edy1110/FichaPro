export function obtenerCoordenadas() {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) reject("No soportado");
        navigator.geolocation.getCurrentPosition(
            (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
            (err) => reject(err),
            { enableHighAccuracy: true, timeout: 5000 }
        );
    });
}

export function generarEnlaceMapa(lat, lng) {
    return `https://www.google.com/maps?q=${lat},${lng}`;
}