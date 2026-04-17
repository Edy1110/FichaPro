import { empleados } from './empleados.js';
import { 
    guardarFichaje, 
    obtenerDatosPorEmpleado, 
    borrarHistorialEmpleado 
} from './locastorage.js';
import { obtenerCoordenadas, generarEnlaceMapa } from './location.js';

let usuarioActual = null;

setInterval(() => {
    const clock = document.getElementById('live-clock');
    if (clock) clock.innerText = new Date().toLocaleTimeString();
}, 1000);

//FUNCIONES DE LÓGICA

const login = () => {
    const code = document.getElementById('user-code').value;
    const pass = document.getElementById('user-pass').value;
    const error = document.getElementById('login-error');

    if (empleados[code] && empleados[code].pass === pass) {
        usuarioActual = { ...empleados[code], id: code };
        mostrarDashboard();
    } else {
        error.innerText = "Código o contraseña incorrectos";
    }
};

const mostrarDashboard = () => {
    document.getElementById('login-section').style.display = 'none';
    document.getElementById('dashboard-section').style.display = 'block';
    
    document.getElementById('info-nombre').innerText = usuarioActual.nombre;
    document.getElementById('info-cat').innerText = usuarioActual.cat;
    document.getElementById('info-fecha').innerText = new Date().toLocaleDateString();
    
    cargarDatosUI();
};

const registrar = async (tipo) => {
    if (!usuarioActual) return;

    const btnId = tipo === 'Entrada' ? 'btn-registrar-entrada' : 'btn-registrar-salida';
    const btn = document.getElementById(btnId);
    const btnOriginalText = btn.innerText;

    // Feedback visual: mensaje 
    btn.innerText = "Obteniendo ubicación...";
    btn.disabled = true;

    let mapaUrl = "Ubicación no disponible";

    try {
        const coords = await obtenerCoordenadas();
        mapaUrl = generarEnlaceMapa(coords.lat, coords.lng);
    } catch (error) {
        console.warn("No se pudo obtener la ubicación:", error);
        alert("Aviso: Se registrará sin ubicación.");
    }

    const nuevoFichaje = {
        empleadoId: usuarioActual.id,
        tipo: tipo,
        fecha: new Date().toLocaleDateString(),
        hora: new Date().toLocaleTimeString(),
        mapa: mapaUrl
    };

    guardarFichaje(nuevoFichaje);
    renderizarEnLista(nuevoFichaje);
    
    btn.innerText = btnOriginalText;
    btn.disabled = false;

    alert(`${tipo} registrada con éxito.`);
};

const cargarDatosUI = () => {
    const logList = document.getElementById('log-list');
    logList.innerHTML = '';
    const misRegistros = obtenerDatosPorEmpleado(usuarioActual.id);
    [...misRegistros].reverse().forEach(reg => renderizarEnLista(reg));
};

const renderizarEnLista = (reg) => {
    const logList = document.getElementById('log-list');
    const entry = document.createElement('li');
    
    const htmlMapa = reg.mapa.startsWith('http') 
        ? `<br><a href="${reg.mapa}" target="_blank" style="color: #3498db; font-size: 0.85em;">📍 Ver en Google Maps</a>`
        : `<br><span style="font-size: 0.85em; color: gray;">📍 Ubicación no registrada</span>`;

    entry.innerHTML = `<strong>${reg.tipo}:</strong> ${reg.hora} <small>(${reg.fecha})</small>${htmlMapa}`;
    entry.style.color = reg.tipo === 'Entrada' ? 'green' : 'red';
    entry.style.padding = "8px 0";
    entry.style.borderBottom = "1px solid #eee";
    
    logList.prepend(entry);
};

const limpiarHistorial = () => {
    if (confirm("¿Estás seguro de que deseas borrar todo tu historial? Esta acción no se puede deshacer.")) {
        borrarHistorialEmpleado(usuarioActual.id);
        cargarDatosUI();
    }
};

const logout = () => location.reload();

// Manejar eventos
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('btn-login-submit')?.addEventListener('click', login);
    document.getElementById('btn-logout-submit')?.addEventListener('click', logout);
    
    // Registro, guardar datos
    document.getElementById('btn-registrar-entrada')?.addEventListener('click', () => registrar('Entrada'));
    document.getElementById('btn-registrar-salida')?.addEventListener('click', () => registrar('Salida'));

    // Borrar datos 
    document.getElementById('btn-limpiar-historial')?.addEventListener('click', limpiarHistorial);
});