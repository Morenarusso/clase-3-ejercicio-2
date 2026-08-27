// PASO 1: seleccionar el input de nombre, el input de edad,
// el botón y el contenedor del resultado.

const botonVerificar = document.querySelector("#verificar")

const nombreInput = document.querySelector("#nombre");

const edadInput = document.querySelector("#edad")

const resultadoContenedor = document.querySelector("#resultado")

function crearMensaje(nombre, edad) {
  if (edadUsuario >= 18) {
    return `Felicidades ${nombre}, podes ingresar al evento`;
  }
  else {
    return `Lamentablemente ${nombre}, no podes ingresar al evento`
  }
}


botonVerificar.addEventListener("click", function () {
  const nombreUsuario = nombreInput.value.trim();  // trim filtra los espacios (     Morena) 
  const edadUsuario = Number(edadInput.value);

  resultadoContenedor.classList.remove("error", "exito");
  // === significa igualdad 
  if (nombreUsuario === "") {
    resultadoContenedor.textContent = "No está habilitado";
  }
  if (edadUsuario <= 0) {
    resultadoContenedor.textContent = "No está habilitado";
  }
  //invalidos
  if (nombreUsuario === "" || edadUsuario <= 0) {
    // si es verdadero se ejecuta esto
    resultadoContenedor.textContent = "Datos invalidos";
    resultadoContenedor.classList.add("error");
    return;
  }

  //la funcion se va a ejecutar aca  y va a devolver el mensaje
    resultadoContenedor.textContent = crearMensaje (nombreUsuario, edadUsuario);
    resultadoContenedor.classList.add("exito");

});


// IF no necesariamente tiene que tener else
// if (condicion1) ==> if (verdadero) o if (falso)
//if (condicion1 && condicion2)
//     true      Y    false     ==> false 
//     true      Y   true      ==> true
//     false     Y    false     ==> false
//if (condicion1 || condicion2)
//      true          true     => true
//      true          false     => true
//      false          true     => true
//      false         false     => false


//const miSuma = sum(1, 2);
//console.log(miSuma);

//function crearMensaje(nombre, edad) {
// if (edad > 18) {
// console.log("Está habilitado");
//}
// else {
//console.log("No está habilitado");
//}
//}

