const palabras = [
    "COMPUTADORA",
    "PROGRAMACION",
    "JAVASCRIPT",
    "HTML",
    "CSS",
    "NAVEGADOR",
    "INTERNET",
    "DESARROLLO",
    "ALGORITMO",
    "VARIABLE",
    "FUNCION",
    "OBJETO",
    "ARREGLO",
    "SERVIDOR",
    "CLIENTE",
    "BASEDEDATOS",
    "TECLADO",
    "MONITOR",
    "PANTALLA",
    "IMPRESORA",
    "MOUSE",
    "LAPTOP",
    "CELULAR",
    "APLICACION",
    "SOFTWARE",
    "HARDWARE",
    "ROBOTICA",
    "INTELIGENCIA",
    "TECNOLOGIA",
    "SISTEMA",
    "REDES",
    "SEGURIDAD",
    "ARCHIVO",
    "DIRECTORIO",
    "CODIGO"
];

let palabraSecreta = "";
let letrasAdivinadas = [];
let errores = 0;
let juegoTerminado = false;

const maxErrores = 6;

const palabraDiv = document.getElementById("palabra");
const tecladoDiv = document.getElementById("teclado");
const mensajeDiv = document.getElementById("mensaje");
const erroresSpan = document.getElementById("errores");

function actualizarAhorcado() {

    const partes = [
        "cabeza",
        "cuerpo",
        "brazoIzq",
        "brazoDer",
        "piernaIzq",
        "piernaDer"
    ];

    partes.forEach((id, indice) => {

        const elemento = document.getElementById(id);

        if (errores > indice) {
            elemento.classList.add("visible");
        } else {
            elemento.classList.remove("visible");
        }
    });
}

function seleccionarPalabra() {
    return palabras[Math.floor(Math.random() * palabras.length)];
}

function mostrarPalabra() {

    palabraDiv.textContent = palabraSecreta
        .split("")
        .map(letra =>
            letrasAdivinadas.includes(letra) ? letra : "_"
        )
        .join(" ");
}

function crearTeclado() {

    tecladoDiv.innerHTML = "";

    const letras = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";

    letras.split("").forEach(letra => {

        const boton = document.createElement("button");

        boton.textContent = letra;
        boton.classList.add("letra");

        boton.addEventListener("click", () => {

            if (juegoTerminado) return;

            comprobarLetra(letra);
            boton.disabled = true;
        });

        tecladoDiv.appendChild(boton);
    });
}

function comprobarLetra(letra) {

    if (juegoTerminado) return;

    if (palabraSecreta.includes(letra)) {
        letrasAdivinadas.push(letra);
    } else {
        errores++;
    }

    actualizar();
}

function actualizar() {

    mostrarPalabra();
    actualizarAhorcado();

    erroresSpan.textContent = errores;

    const gano = palabraSecreta
        .split("")
        .every(letra =>
            letrasAdivinadas.includes(letra)
        );

    if (gano) {

        juegoTerminado = true;

        mensajeDiv.textContent = "🎉 ¡Ganaste!";

        desactivarTeclado();

        return;
    }

    if (errores >= maxErrores) {

        juegoTerminado = true;

        mensajeDiv.textContent =
            "💀 Perdiste. La palabra era: " +
            palabraSecreta;

        palabraDiv.textContent =
            palabraSecreta.split("").join(" ");

        desactivarTeclado();
    }
}

function desactivarTeclado() {

    document
        .querySelectorAll(".letra")
        .forEach(btn => btn.disabled = true);
}

function reiniciar() {

    juegoTerminado = false;

    letrasAdivinadas = [];
    errores = 0;

    mensajeDiv.textContent = "";

    crearTeclado();
    actualizar();
}

function nuevaPalabra() {

    juegoTerminado = false;

    palabraSecreta = seleccionarPalabra();

    letrasAdivinadas = [];
    errores = 0;

    mensajeDiv.textContent = "";

    crearTeclado();
    actualizar();
}

nuevaPalabra();