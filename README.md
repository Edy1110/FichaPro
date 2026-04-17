# 🕒 Ficha Pro- Restaurante 3 Delicias

Sistema web ligero y eficiente para la gestión de horarios de empleados, diseñado específicamente para entornos de hostelería. Permite el registro de entradas y salidas con geolocalización integrada para garantizar la transparencia en los fichajes.

# 🛡️Seguridad y Privacidad

La aplicación solicita permisos de ubicación siguiendo los estándares de privacidad de la industria. Los datos de geolocalización solo se procesan en el momento exacto del fichaje y no se realiza un seguimiento en segundo plano.

# 🚀 Características Principales

    - Autenticación Individual: Acceso mediante código de empleado y contraseña.

    - Reloj en Vivo: Interfaz dinámica que muestra la hora exacta del servidor local para evitar discrepancias.

    - Geolocalización GPS: Cada registro captura las coordenadas exactas y genera un enlace directo a Google Maps.

    - Persistencia Local: Los datos se almacenan de forma segura en el navegador mediante LocalStorage, permitiendo consultas rápidas sin servidor externo.

    - Diseño Responsive: Optimizado para móviles, tablets y ordenadores (Mobile-First).

    - Gestión de Historial: Los empleados pueden visualizar sus movimientos recientes y gestionar su registro personal.

# 📂 Estructura del Proyecto

├── img/                # Recursos visuales y logotipo
├── style.css           # Estilos generales y diseño responsivo
├── main.js             # Orquestador y manejadores de eventos
├── empleados.js        # "Base de datos" de personal
├── location.js         # Lógica de GPS y mapas
├── localstorage.js     # Gestión de lectura/escritura de datos
└── index.html          # Estructura principal de la App


# 🛠️ Tecnologías Utilizadas

    1- Frontend: HTML5, CSS3 (Variables modernas y Flexbox).

    2- Lógica: JavaScript Vanilla (ES6+) con arquitectura modular.

    3- APIs: Geolocation API para ubicación.

    4- Web Storage API para base de datos local.


## 🚀 Instalación y Despliegue Local

Para ejecutar este proyecto en tu entorno local, sigue estos pasos:

1. **Clonar el repositorio:**
https://git@github.com:Edy1110/FichaPro.git