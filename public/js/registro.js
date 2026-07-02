const form = document.getElementById('formRegistro');
const nombre = document.getElementById('nombre');
const correo = document.getElementById('correo');
const password = document.getElementById('password');
const confirmar = document.getElementById('confirmar');
const mensajeRegistro = document.getElementById('mensajeRegistro');

function marcar(campo, errorId, correcto, textoError){
    const error = document.getElementById(errorId);

    if(correcto){
        campo.classList.add('valido');
        campo.classList.remove('invalido');
        error.textContent = '';
        return true;
    }else{
        campo.classList.add('invalido');
        campo.classList.remove('valido');
        error.textContent = textoError;
        return false;
    }
}

function validarNombre(){
    return marcar(nombre, 'errorNombre', nombre.value.trim().length >= 3, 'El nombre debe tener al menos 3 caracteres');
}

function validarCorreo(){
    const texto = correo.value.trim();
    return marcar(correo, 'errorCorreo', texto.includes('@') && (texto.endsWith('.com') || texto.endsWith('.cl')), 'Correo invalido');
}

function validarPassword(){
    return marcar(password, 'errorPassword', password.value.length >= 6, 'La contraseña debe tener al menos 6 caracteres');
}

function validarConfirmar(){
    return marcar(confirmar, 'errorConfirmar', confirmar.value === password.value && confirmar.value !== '', 'Las contraseñas no coinciden');
}

function validarTodo(){
    const n = validarNombre();
    const c = validarCorreo();
    const p = validarPassword();
    const r = validarConfirmar();

    return n && c && p && r;
}

nombre.addEventListener('input', validarNombre);
correo.addEventListener('input', validarCorreo);
password.addEventListener('input', validarPassword);
confirmar.addEventListener('input', validarConfirmar);

form.addEventListener('submit', function(event){
    if(!validarTodo()){
        event.preventDefault();
        mensajeRegistro.textContent = 'Debe corregir los campos en rojo';
        mensajeRegistro.className = 'error';
    }
});
