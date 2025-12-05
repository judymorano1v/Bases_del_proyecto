// Configuración
const API_URL = 'http://localhost:5000/api';
let usuarioActual = null;
let tokenActual = localStorage.getItem('token');

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
    if (tokenActual) {
        obtenerPerfil();
    }
});

// ==================== FUNCIONES DE NAVEGACIÓN ====================

function mostrarMenu() {
    ocultarTodo();
    document.getElementById('auth-section').style.display = 'block';
}

function mostrarRegistro() {
    ocultarTodo();
    document.getElementById('registro-form').style.display = 'block';
    limpiarFormulario('reg');
}

function mostrarLogin() {
    ocultarTodo();
    document.getElementById('login-form').style.display = 'block';
    limpiarFormulario('login');
}

function mostrarPerfil() {
    ocultarTodo();
    document.getElementById('profile-section').style.display = 'block';
    obtenerPerfil();
}

function mostrarFormularioEditar() {
    if (usuarioActual) {
        document.getElementById('edit-nombre').value = usuarioActual.nombre;
    }
    ocultarTodo();
    document.getElementById('edit-form').style.display = 'block';
    limpiarFormulario('edit');
}

function mostrarFormularioEliminar() {
    ocultarTodo();
    document.getElementById('delete-form').style.display = 'block';
    limpiarFormulario('delete');
}

function ocultarTodo() {
    document.getElementById('auth-section').style.display = 'none';
    document.getElementById('registro-form').style.display = 'none';
    document.getElementById('login-form').style.display = 'none';
    document.getElementById('profile-section').style.display = 'none';
    document.getElementById('edit-form').style.display = 'none';
    document.getElementById('delete-form').style.display = 'none';
}

function limpiarFormulario(tipo) {
    const selectores = {
        reg: ['#reg-error', '#reg-success'],
        login: ['#login-error'],
        edit: ['#edit-error', '#edit-success'],
        delete: ['#delete-error']
    };

    if (selectores[tipo]) {
        selectores[tipo].forEach(selector => {
            const elemento = document.querySelector(selector);
            if (elemento) {
                elemento.textContent = '';
                elemento.classList.remove('show');
            }
        });
    }
}

// ==================== FUNCIONES DE AUTENTICACIÓN ====================

async function handleRegistro(event) {
    event.preventDefault();

    const nombre = document.getElementById('reg-nombre').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const contraseña = document.getElementById('reg-contraseña').value;
    const errorDiv = document.getElementById('reg-error');
    const successDiv = document.getElementById('reg-success');

    errorDiv.textContent = '';
    errorDiv.classList.remove('show');
    successDiv.textContent = '';
    successDiv.classList.remove('show');

    if (!nombre || !email || !contraseña) {
        mostrarError(errorDiv, 'Todos los campos son requeridos');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/auth/registro`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ nombre, email, contraseña })
        });

        const datos = await response.json();

        if (!response.ok) {
            mostrarError(errorDiv, datos.mensaje || 'Error al registrarse');
            return;
        }

        // Guardar token y usuario
        localStorage.setItem('token', datos.token);
        tokenActual = datos.token;
        usuarioActual = datos.usuario;

        mostrarExito(successDiv, 'Registro exitoso. Redirigiendo...');

        setTimeout(() => {
            mostrarPerfil();
        }, 1500);

    } catch (error) {
        console.error('Error en registro:', error);
        mostrarError(errorDiv, 'Error de conexión con el servidor');
    }
}

async function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('login-email').value.trim();
    const contraseña = document.getElementById('login-contraseña').value;
    const errorDiv = document.getElementById('login-error');

    errorDiv.textContent = '';
    errorDiv.classList.remove('show');

    if (!email || !contraseña) {
        mostrarError(errorDiv, 'Email y contraseña requeridos');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, contraseña })
        });

        const datos = await response.json();

        if (!response.ok) {
            mostrarError(errorDiv, datos.mensaje || 'Error al iniciar sesión');
            return;
        }

        // Guardar token y usuario
        localStorage.setItem('token', datos.token);
        tokenActual = datos.token;
        usuarioActual = datos.usuario;

        mostrarPerfil();

    } catch (error) {
        console.error('Error en login:', error);
        mostrarError(errorDiv, 'Error de conexión con el servidor');
    }
}

async function obtenerPerfil() {
    try {
        const response = await fetch(`${API_URL}/usuario/perfil`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${tokenActual}`
            }
        });

        if (!response.ok) {
            if (response.status === 401) {
                cerrarSesion();
            }
            return;
        }

        const datos = await response.json();
        usuarioActual = datos.usuario;

        // Mostrar información en el perfil
        document.getElementById('profile-nombre').textContent = usuarioActual.nombre;
        document.getElementById('profile-email').textContent = usuarioActual.email;
        document.getElementById('profile-fecha').textContent = new Date(usuarioActual.createdAt).toLocaleDateString('es-ES');

        mostrarPerfil();

    } catch (error) {
        console.error('Error al obtener perfil:', error);
    }
}

// ==================== FUNCIONES DE PERFIL ====================

async function handleEditarNombre(event) {
    event.preventDefault();

    const nuevoNombre = document.getElementById('edit-nombre').value.trim();
    const errorDiv = document.getElementById('edit-error');
    const successDiv = document.getElementById('edit-success');

    errorDiv.textContent = '';
    errorDiv.classList.remove('show');
    successDiv.textContent = '';
    successDiv.classList.remove('show');

    if (!nuevoNombre) {
        mostrarError(errorDiv, 'El nombre no puede estar vacío');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/usuario/editar-nombre`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${tokenActual}`
            },
            body: JSON.stringify({ nuevoNombre })
        });

        const datos = await response.json();

        if (!response.ok) {
            mostrarError(errorDiv, datos.mensaje || 'Error al editar nombre');
            return;
        }

        usuarioActual = datos.usuario;
        mostrarExito(successDiv, 'Nombre actualizado exitosamente');

        setTimeout(() => {
            mostrarPerfil();
        }, 1500);

    } catch (error) {
        console.error('Error al editar nombre:', error);
        mostrarError(errorDiv, 'Error de conexión con el servidor');
    }
}

async function handleEliminarCuenta(event) {
    event.preventDefault();

    const contraseña = document.getElementById('delete-contraseña').value;
    const errorDiv = document.getElementById('delete-error');

    errorDiv.textContent = '';
    errorDiv.classList.remove('show');

    if (!contraseña) {
        mostrarError(errorDiv, 'Contraseña requerida');
        return;
    }

    // Confirmación adicional
    if (!confirm('¿Estás seguro de que deseas eliminar tu cuenta? Esta acción es irreversible.')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/usuario/eliminar-cuenta`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${tokenActual}`
            },
            body: JSON.stringify({ contraseña })
        });

        const datos = await response.json();

        if (!response.ok) {
            mostrarError(errorDiv, datos.mensaje || 'Error al eliminar cuenta');
            return;
        }

        alert('Tu cuenta ha sido eliminada exitosamente');
        cerrarSesion();

    } catch (error) {
        console.error('Error al eliminar cuenta:', error);
        mostrarError(errorDiv, 'Error de conexión con el servidor');
    }
}

function cerrarSesion() {
    localStorage.removeItem('token');
    tokenActual = null;
    usuarioActual = null;
    mostrarMenu();
}

// ==================== FUNCIONES DE UTILIDAD ====================

function mostrarError(elemento, mensaje) {
    elemento.textContent = '❌ ' + mensaje;
    elemento.classList.add('show');
    elemento.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function mostrarExito(elemento, mensaje) {
    elemento.textContent = '✅ ' + mensaje;
    elemento.classList.add('show');
    elemento.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
