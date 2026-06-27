// =============================================
// CONSTANTES Y REFERENCIAS AL DOM
// =============================================

const CLAVE_USUARIOS = 'parcial_p3_usuarios';

const tituloFormulario = document.getElementById('titulo-formulario');
const mensajeGlobal = document.getElementById('mensaje-global');
const formularioLogin = document.getElementById('formulario-login');
const formularioRegistro = document.getElementById('formulario-registro');
const enlaceRegistro = document.getElementById('enlace-registro');
const enlaceLogin = document.getElementById('enlace-login');
const btnLogin = document.getElementById('btn-login');
const btnRegistro = document.getElementById('btn-registro');


// =============================================
// SIMULACIÓN DE SERVIDOR (ASINCRONÍA)
// =============================================

function fakeRequest(data) {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(data);
        }, 1000);
    });
}


// =============================================
// FUNCIONES DE MENSAJES Y ERRORES
// =============================================

function mostrarMensaje(texto, tipo) {
    mensajeGlobal.textContent = texto;
    mensajeGlobal.classList.remove('exito', 'error', 'visible');

    if (texto) {
        mensajeGlobal.classList.add('visible', tipo);
    }
}

function limpiarErrores(formulario) {
    const errores = formulario.querySelectorAll('.error');
    errores.forEach(function (elemento) {
        elemento.textContent = '';
    });

    const inputs = formulario.querySelectorAll('input');
    inputs.forEach(function (input) {
        input.classList.remove('input-error');
    });
}

function mostrarErrorCampo(idError, idInput, mensaje) {
    const elementoError = document.getElementById(idError);
    const elementoInput = document.getElementById(idInput);

    elementoError.textContent = mensaje;
    elementoInput.classList.add('input-error');
}


// =============================================
// FUNCIONES DE VALIDACIÓN
// =============================================

function validarEmail(email) {
    const patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return patron.test(email);
}

function validarPassword(password) {
    if (password.length < 8) {
        return 'La contraseña debe tener al menos 8 caracteres.';
    }

    if (!/\d/.test(password)) {
        return 'La contraseña debe contener al menos un número.';
    }

    return '';
}

function esMayorEdad(fechaNacimiento) {
    const hoy = new Date();
    const nacimiento = new Date(fechaNacimiento);

    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const mes = hoy.getMonth() - nacimiento.getMonth();

    if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
        edad--;
    }

    return edad >= 18;
}


// =============================================
// FUNCIONES DE LOCALSTORAGE
// =============================================

function obtenerUsuarios() {
    const datos = localStorage.getItem(CLAVE_USUARIOS);

    if (datos) {
        return JSON.parse(datos);
    }

    return [];
}

function guardarUsuarios(usuarios) {
    localStorage.setItem(CLAVE_USUARIOS, JSON.stringify(usuarios));
}

function emailExiste(email) {
    const usuarios = obtenerUsuarios();
    return usuarios.some(function (usuario) {
        return usuario.email.toLowerCase() === email.toLowerCase();
    });
}


// =============================================
// CAMBIO ENTRE FORMULARIOS (MANIPULACIÓN DOM)
// =============================================

function mostrarLogin() {
    formularioLogin.classList.add('activo');
    formularioRegistro.classList.remove('activo');
    tituloFormulario.textContent = 'Iniciar sesión';
    mostrarMensaje('', '');
    limpiarErrores(formularioLogin);
    limpiarErrores(formularioRegistro);
    formularioLogin.reset();
    formularioRegistro.reset();
}

function mostrarRegistro() {
    formularioRegistro.classList.add('activo');
    formularioLogin.classList.remove('activo');
    tituloFormulario.textContent = 'Registrarse';
    mostrarMensaje('', '');
    limpiarErrores(formularioLogin);
    limpiarErrores(formularioRegistro);
    formularioLogin.reset();
    formularioRegistro.reset();
}


// =============================================
// ESTADO DE CARGA
// =============================================

function setCargando(boton, cargando) {
    if (cargando) {
        boton.disabled = true;
        boton.textContent = 'Cargando...';
    } else {
        boton.disabled = false;
        boton.textContent = boton.dataset.textoOriginal;
    }
}


// =============================================
// REGISTRO DE USUARIO
// =============================================

function validarFormularioRegistro() {
    limpiarErrores(formularioRegistro);

    const nombre = document.getElementById('registro-nombre').value.trim();
    const email = document.getElementById('registro-email').value.trim();
    const password = document.getElementById('registro-password').value;
    const confirmacion = document.getElementById('registro-confirmacion').value;
    const nacimiento = document.getElementById('registro-nacimiento').value;
    const terminos = document.getElementById('registro-terminos').checked;

    let esValido = true;

    if (nombre === '') {
        mostrarErrorCampo('error-registro-nombre', 'registro-nombre', 'El nombre y apellido es obligatorio.');
        esValido = false;
    }

    if (email === '') {
        mostrarErrorCampo('error-registro-email', 'registro-email', 'El email es obligatorio.');
        esValido = false;
    } else if (!validarEmail(email)) {
        mostrarErrorCampo('error-registro-email', 'registro-email', 'El email no tiene un formato válido.');
        esValido = false;
    } else if (emailExiste(email)) {
        mostrarErrorCampo('error-registro-email', 'registro-email', 'Este email ya está registrado.');
        esValido = false;
    }

    if (password === '') {
        mostrarErrorCampo('error-registro-password', 'registro-password', 'La contraseña es obligatoria.');
        esValido = false;
    } else {
        const errorPassword = validarPassword(password);
        if (errorPassword !== '') {
            mostrarErrorCampo('error-registro-password', 'registro-password', errorPassword);
            esValido = false;
        }
    }

    if (confirmacion === '') {
        mostrarErrorCampo('error-registro-confirmacion', 'registro-confirmacion', 'Debe confirmar la contraseña.');
        esValido = false;
    } else if (confirmacion !== password) {
        mostrarErrorCampo('error-registro-confirmacion', 'registro-confirmacion', 'Las contraseñas no coinciden.');
        esValido = false;
    }

    if (nacimiento === '') {
        mostrarErrorCampo('error-registro-nacimiento', 'registro-nacimiento', 'La fecha de nacimiento es obligatoria.');
        esValido = false;
    } else if (!esMayorEdad(nacimiento)) {
        mostrarErrorCampo('error-registro-nacimiento', 'registro-nacimiento', 'Debe ser mayor de 18 años.');
        esValido = false;
    }

    if (!terminos) {
        mostrarErrorCampo('error-registro-terminos', 'registro-terminos', 'Debe aceptar los términos y condiciones.');
        esValido = false;
    }

    return esValido;
}

async function registrarUsuario(evento) {
    evento.preventDefault();
    mostrarMensaje('', '');

    if (!validarFormularioRegistro()) {
        return;
    }

    const nuevoUsuario = {
        nombre: document.getElementById('registro-nombre').value.trim(),
        email: document.getElementById('registro-email').value.trim(),
        password: document.getElementById('registro-password').value,
        fechaNacimiento: document.getElementById('registro-nacimiento').value
    };

    setCargando(btnRegistro, true);

    await fakeRequest(nuevoUsuario);

    const usuarios = obtenerUsuarios();
    usuarios.push(nuevoUsuario);
    guardarUsuarios(usuarios);

    setCargando(btnRegistro, false);

    mostrarMensaje('Registro exitoso. Ya puede iniciar sesión.', 'exito');
    formularioRegistro.reset();
    limpiarErrores(formularioRegistro);

    setTimeout(function () {
        mostrarLogin();
        mostrarMensaje('Registro completado. Inicie sesión con su cuenta.', 'exito');
    }, 1500);
}


// =============================================
// INICIO DE SESIÓN
// =============================================

function validarFormularioLogin() {
    limpiarErrores(formularioLogin);

    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;

    let esValido = true;

    if (email === '') {
        mostrarErrorCampo('error-login-email', 'login-email', 'El email es obligatorio.');
        esValido = false;
    } else if (!validarEmail(email)) {
        mostrarErrorCampo('error-login-email', 'login-email', 'El email no tiene un formato válido.');
        esValido = false;
    }

    if (password === '') {
        mostrarErrorCampo('error-login-password', 'login-password', 'La contraseña es obligatoria.');
        esValido = false;
    }

    return esValido;
}

async function iniciarSesion(evento) {
    evento.preventDefault();
    mostrarMensaje('', '');

    if (!validarFormularioLogin()) {
        return;
    }

    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;

    setCargando(btnLogin, true);

    const datosLogin = { email: email, password: password };
    await fakeRequest(datosLogin);

    const usuarios = obtenerUsuarios();
    const usuarioEncontrado = usuarios.find(function (usuario) {
        return usuario.email.toLowerCase() === email.toLowerCase();
    });

    setCargando(btnLogin, false);

    if (!usuarioEncontrado) {
        mostrarMensaje('No existe una cuenta con ese email.', 'error');
        mostrarErrorCampo('error-login-email', 'login-email', 'Usuario no encontrado.');
        return;
    }

    if (usuarioEncontrado.password !== password) {
        mostrarMensaje('La contraseña es incorrecta.', 'error');
        mostrarErrorCampo('error-login-password', 'login-password', 'Contraseña incorrecta.');
        return;
    }

    mostrarMensaje('¡Bienvenido, ' + usuarioEncontrado.nombre + '!', 'exito');
    limpiarErrores(formularioLogin);
}


// =============================================
// INICIALIZACIÓN Y EVENT LISTENERS
// =============================================

function inicializar() {
    btnLogin.dataset.textoOriginal = 'Iniciar sesión';
    btnRegistro.dataset.textoOriginal = 'Registrarse';

    enlaceRegistro.addEventListener('click', function (evento) {
        evento.preventDefault();
        mostrarRegistro();
    });

    enlaceLogin.addEventListener('click', function (evento) {
        evento.preventDefault();
        mostrarLogin();
    });

    formularioLogin.addEventListener('submit', iniciarSesion);
    formularioRegistro.addEventListener('submit', registrarUsuario);
}

inicializar();
