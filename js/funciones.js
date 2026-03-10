function validarFormulario(){
    let nombre = document.getElementById("nombre").value;
    let email = document.getElementById("email").value;
    let clave = document.getElementById("clave").value;
    let celular = document.getElementById("celular").value;
    let mensaje = document.getElementById("mensaje");

    let regexNombre = /^[A-Za-zÑñ\s]{3,30}$/; //→ permite letras, ñ y espacios entre 3 y 30 caracteres
    let regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; //usuario@dominio.com
    //?= revisa si el texto cumple una condición
    //.*cualquier cantidad de caracteres
    //en alguna parte del texto debe aparecer algo
    let regexClave = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/; //(?=.*[A-Za-z]) → al menos una letra (?=.*\d) → al menos un número [A-Za-z\d]{8,} → mínimo 8 caracteres, solo letras y números
    let regexCelular = /^[0-9]{10}$/; // solo números exactamente 10 dígitos

    if(!regexNombre.test(nombre)){ //El texto que escribió el usuario cumple el patrón?
        mensaje.textContent = " Nombre inválido. Debe tener solo letras y mínimo 3 caracteres. ";
        mensaje.className = "mensaje error";
        return;
    }
    if(!regexEmail.test(email)){
        mensaje.textContent = " Correo inválido. Ejemplo correcto: usuario@gmail.com ";
        mensaje.className = "mensaje error";
        return;
    }
    if(!regexClave.test(clave)){
        mensaje.textContent = "Contraseña inválida. Debe tener mínimo 8 caracteres, letras y números. ";
        mensaje.className = "mensaje error";
        return;
    }
    if(!regexCelular.test(celular)){
        mensaje.textContent = "Celular inválido. Debe tener exactamente 10 números. ";
        mensaje.className = "mensaje error";
        return;
    }
    mensaje.textContent = "Formulario válido. Todos los datos son correctos. ";
        mensaje.className = "mensaje correcto" ;
}