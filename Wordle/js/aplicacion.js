// Lista de palabras válidas
const palabrasValidas = ["CASAS", "PERRO", "GATOS", "NIEVE", "LUCES", "ARBOL", "MESAS", "SILLA", "FRESA", "SALON","JORGE","PLATA", "ESTAN"];

// Variables del juego
let palabraSecreta = "";
let filaActual = 0;
let colActual = 0;

const rejilla = document.getElementById("rejilla");
const tecladoDiv = document.getElementById("teclado");
const mensaje = document.getElementById("mensaje");
const btnNuevoJuego = document.getElementById("nuevoJuego");

// Crear la rejilla de inputs
function crearRejilla() {
  rejilla.innerHTML = "";
  for (let f = 0; f < 6; f++) {
    for (let c = 0; c < 5; c++) {
      const input = document.createElement("input");
      input.maxLength = 1;
      input.dataset.fila = f;
      input.dataset.col = c;

      // Auto-mover al siguiente input
      input.addEventListener("input", () => {
        input.value = input.value.toUpperCase();
        const siguiente = rejilla.querySelector(`input[data-fila="${f}"][data-col="${c+1}"]`);
        if (siguiente) siguiente.focus();
      });

      // Enter para enviar intento desde teclado físico
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") enviarIntento();
      });

      rejilla.appendChild(input);
    }
  }
}

// Crear teclado en pantalla en 3 filas
function crearTeclado() {
  tecladoDiv.innerHTML = "";
  const filas = ["QWERTYUIOP", "ASDFGHJKLÑ", "ZXCVBNM"];

  filas.forEach(filaTeclas => {
    const filaDiv = document.createElement("div");
    filaDiv.classList.add("fila-teclas");

    for (const letra of filaTeclas) {
      const boton = document.createElement("button");
      boton.textContent = letra;
      boton.classList.add("tecla");
      boton.addEventListener("click", () => escribirLetra(letra));
      filaDiv.appendChild(boton);
    }

    tecladoDiv.appendChild(filaDiv);
  });

  // Botón ENTER
  const enter = document.createElement("button");
  enter.textContent = "ENTER";
  enter.classList.add("tecla", "grande");
  enter.addEventListener("click", enviarIntento);
  tecladoDiv.appendChild(enter);

  // Botón BORRAR
  const borrar = document.createElement("button");
  borrar.textContent = "BORRAR";
  borrar.classList.add("tecla", "grande");
  borrar.addEventListener("click", borrarLetra);
  tecladoDiv.appendChild(borrar);
}

// Escribir letra en la celda actual
function escribirLetra(letra) {
  if (colActual >= 5 || filaActual >= 6) return;

  const celda = document.querySelector(`input[data-fila="${filaActual}"][data-col="${colActual}"]`);
  celda.value = letra;
  colActual++;
}

// Borrar letra
function borrarLetra() {
  if (colActual === 0) return;

  colActual--;
  const celda = document.querySelector(`input[data-fila="${filaActual}"][data-col="${colActual}"]`);
  celda.value = "";
}

// Obtener palabra de la fila actual
function palabraDeFila(f) {
  let palabra = "";
  for (let c = 0; c < 5; c++) {
    const celda = document.querySelector(`input[data-fila="${f}"][data-col="${c}"]`);
    palabra += celda.value || "";
  }
  return palabra.toUpperCase();
}

// Enviar intento
function enviarIntento() {
  const intento = palabraDeFila(filaActual);

  if (intento.length < 5) {
    mensaje.textContent = "Faltan letras";
    return;
  }

  if (!palabrasValidas.includes(intento)) {
    mensaje.textContent = "Esa palabra no es válida.";
    return;
  }

  const secretaArray = palabraSecreta.split("");
  const intentoArray = intento.split("");

  for (let c = 0; c < 5; c++) {
    const celda = document.querySelector(`input[data-fila="${filaActual}"][data-col="${c}"]`);
    if (intentoArray[c] === secretaArray[c]) {
      celda.classList.add("correcto");
    } else if (secretaArray.includes(intentoArray[c])) {
      celda.classList.add("presente");
    } else {
      celda.classList.add("incorrecto");
    }
  }

  if (intento === palabraSecreta) {
    mensaje.textContent = "¡Ganaste!";
    filaActual = 6;
    return;
  }

  filaActual++;
  colActual = 0;

  if (filaActual === 6) {
    mensaje.textContent = `Perdiste. La palabra era: ${palabraSecreta}`;
  }
}

// Iniciar juego
function iniciarJuego() {
  palabraSecreta = palabrasValidas[Math.floor(Math.random() * palabrasValidas.length)];
  filaActual = 0;
  colActual = 0;
  mensaje.textContent = "";
  crearRejilla();
  crearTeclado();
}

// Eventos
btnNuevoJuego.addEventListener("click", iniciarJuego);

window.addEventListener("keydown", (e) => {
  const tecla = e.key.toUpperCase();
  if (tecla === "ENTER") enviarIntento();
  else if (tecla === "BACKSPACE") borrarLetra();
  else if (/^[A-ZÑ]$/.test(tecla)) escribirLetra(tecla);
});

// Arranca el juego al cargar la página
iniciarJuego();
