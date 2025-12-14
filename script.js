'use strict';

/* 
    Punto de entrada de la aplicación.
    Cuando la página se carga completamente, se ejecuta la función inicio()
*/
window.onload = inicio;

/*
    Función principal de inicio
*/
function inicio() {
    iniciarSesion();
}

/*
    Gestiona la introducción del nombre del jugador
    - Valida longitud mínima
    - Evita números
    - Si es correcto, permite continuar al juego
*/
function iniciarSesion() {
    const btnNombre = document.getElementById('btnNombre');
    const nombreInput = document.getElementById('nombre');
    btnNombre.addEventListener('click', () => {
        const nombre = nombreInput.value;
        const regexNumeros = /\d/;
        if (nombre.length < 4) {
            alert("El nombre debe tener 4 o más letras");
        }
        else if (regexNumeros.test(nombre)) {
            alert("Números no permitidos");
        }
        else {
            alert("¡A luchar héroe " + nombre + "!");
            mostrarBtnLuchar();
        }

    });

}

/*
    Crea dinámicamente el botón "Luchar"
    Al pulsarlo, limpia la página y carga el juego
*/
function mostrarBtnLuchar() {
    const btnLuchar = document.createElement('button');
    btnLuchar.id = 'btn_luchar';
    btnLuchar.textContent = 'Luchar';
    btnLuchar.style.marginTop = '20px';
    btnLuchar.addEventListener('click', function () {
        document.body.innerHTML = '';
        luchar();
    });
    document.body.appendChild(btnLuchar);
}

/*
    Función principal del juego
    Crea todos los elementos, gestiona el estado y la lógica
*/
function luchar() {
    /* --- ELEMENTOS DE INTERFAZ --- */
    const mensajeRecord = document.createElement('p');
    mensajeRecord.id = 'mensajeRecord';
    document.body.appendChild(mensajeRecord);

    const btnStart = document.createElement('button');
    btnStart.id = 'start';
    btnStart.textContent = 'Start';
    document.body.appendChild(btnStart);

    const record = document.createElement('h1');
    record.id = 'record';
    document.body.appendChild(record);

    const contenedorTabla = document.createElement('div');
    contenedorTabla.id = 'contenedorTabla';
    document.body.appendChild(contenedorTabla);

    const btnTirar = document.createElement('button');
    btnTirar.id = 'btn_tirar';
    btnTirar.textContent = 'Tirar';
    document.body.appendChild(btnTirar);

    const salida = document.createElement('p');
    salida.id = 'salida';
    document.body.appendChild(salida);

    /* --- VARIABLES DE JUEGO --- */
    let tabla;
    let jugador;
    let dado = 0;
    let imagenDado;
    let contadorMovimientos = 0;

    /* --- GESTIÓN DEL RECORD CON localStorage --- */
    if (localStorage.getItem("record") === null) {
        localStorage.setItem("record", 999999);
        record.textContent = "No hay records aún!!!";
    } else {
        record.textContent = "Record: " + localStorage.getItem("record");
    }


    console.log("inicial: " + localStorage.getItem("record"));

    btnTirar.disabled = true;

    /* --- CLASE PERSONAJE --- */
    class Personaje {
        constructor(x, y) {
            this.x = x;
            this.y = y;
        }
    }

    /* 
       Crea dinámicamente la tabla 10x10 y la imagen del dado
   */
    function creartTablaDado() {
        tabla = document.createElement("table");
        tabla.setAttribute("id", "tabla");

        for (let i = 0; i < 10; i++) {
            const fila = document.createElement("tr");

            for (let j = 0; j < 10; j++) {
                const celda = document.createElement("td");
                const boton = document.createElement("button");

                boton.disabled = true; // por defecto desactivado
                celda.appendChild(boton);
                fila.appendChild(celda);
            }
            tabla.appendChild(fila);
        }
        contenedorTabla.innerHTML = ""; // limpiar si ya había una tabla
        contenedorTabla.appendChild(tabla);

        imagenDado = document.createElement("img");
        imagenDado.setAttribute("src", "dado.png");
        imagenDado.setAttribute("alt", "Dado");
        imagenDado.setAttribute("id", "dado");
        imagenDado.style.width = "60px";
        imagenDado.style.height = "60px";
        contenedorTabla.appendChild(imagenDado);
    }

    /*
        Dibuja el tablero, el jugador y el cofre
    */
    function dibujarJugador() {
        for (let i = 0; i < 10; i++) {
            for (let j = 0; j < 10; j++) {
                const celda = tabla.rows[i].cells[j];
                const boton = celda.firstChild;

                celda.style.backgroundColor = ""; // limpiar colores de movimiento

                if (i === jugador.x && j === jugador.y) {
                    boton.style.backgroundImage = 'url("heroe.png")';
                } else if (i === 9 && j === 9) {
                    boton.style.backgroundImage = 'url("cofre.jpg")';
                } else {
                    boton.style.backgroundImage = 'url("suelo.jpg")';
                }

                boton.style.backgroundSize = "cover";
            }
        }
    }

    /*
       Comprueba si el jugador ha llegado al cofre
       Gestiona el récord y finaliza la partida
   */
    function verificarVictoria() {
        if (jugador.x === 9 && jugador.y === 9) {
            salida.textContent = `¡Has ganado en ${contadorMovimientos} movimientos!`;
            btnTirar.disabled = true;

            const recordActual = parseInt(localStorage.getItem("record"));
            console.log("record: " + recordActual);
            console.log("Mov: " + contadorMovimientos)

            if (contadorMovimientos < recordActual) {
                localStorage.setItem("record", contadorMovimientos);
                record.textContent = "Record: " + contadorMovimientos;
                mensajeRecord.textContent = "¡NUEVO RECORD 🥳!";
            } else {
                mensajeRecord.textContent = "RECORD NO SUPERADO 😥";
            }

            // desactivar tablero
            for (let i = 0; i < 10; i++) {
                for (let j = 0; j < 10; j++) {
                    tabla.rows[i].cells[j].firstChild.disabled = true;
                }
            }

            contadorMovimientos = 0;
            btnTirar.disabled = true;
            btnStart.disabled = false;

            return true;
        }
        return false;
    }

    /*
        Lanza el dado con animación visual
    */
    function habilitarMovimientos() {

        btnTirar.disabled = true;

        // añadir animación
        imagenDado.classList.add("dado-animado");

        let intervalos = 0;

        const animacion = setInterval(() => {
            const caraRandom = Math.floor(Math.random() * 6) + 1;
            imagenDado.src = caraRandom + ".png";
            intervalos++;
        }, 80);

        setTimeout(() => {
            clearInterval(animacion);

            dado = Math.floor(Math.random() * 6) + 1;
            imagenDado.src = dado + ".png";

            imagenDado.classList.remove("dado-animado");

            salida.textContent = "Has sacado un " + dado;
            contadorMovimientos++;

            activarMovimientos(dado);

        }, 600);
    }

    /*
        Activa las casillas válidas según el valor del dado
    */
    function activarMovimientos(dado) {
    const metaX = 9;
    const metaY = 9;

    // desactivar todo
    for (let i = 0; i < 10; i++) {
        for (let j = 0; j < 10; j++) {
            tabla.rows[i].cells[j].firstChild.disabled = true;
            tabla.rows[i].cells[j].style.backgroundColor = "";
        }
    }

    for (let i = 0; i < 10; i++) {
        for (let j = 0; j < 10; j++) {
            const celda = tabla.rows[i].cells[j];
            const boton = celda.firstChild;

            const movH = Math.abs(i - jugador.x) <= dado && j === jugador.y;
            const movV = Math.abs(j - jugador.y) <= dado && i === jugador.x;

            // Distancia restante hasta la meta
            const distanciaX = metaX - jugador.x;
            const distanciaY = metaY - jugador.y;

            // Solo habilitar movimientos que no excedan la meta
            let permitido = true;
            if (i === metaX && j === metaY) {
                permitido = (distanciaX === dado || distanciaY === dado);
            }

            if ((movH || movV) && permitido) {
                boton.disabled = false;
                if (!(i === jugador.x && j === jugador.y) && !(i === metaX && j === metaY)) {
                    boton.style.backgroundImage = 'url("suelo_verde.avif")';
                    boton.style.backgroundSize = "cover";
                    celda.style.backgroundColor = "green";
                }
            }
        }
    }
}



    /*
        Inicio de partida
    */
    btnStart.addEventListener("click", () => {
        creartTablaDado(); // crear la tabla desde JS

        jugador = new Personaje(0, 0);
        dibujarJugador();

        salida.textContent = "";
        mensajeRecord.textContent = "";

        btnStart.disabled = true;
        btnTirar.disabled = false;

        // agregar eventos a los botones
        for (let i = 0; i < 10; i++) {
            for (let j = 0; j < 10; j++) {
                let boton = tabla.rows[i].cells[j].firstChild;

                boton.addEventListener("click", function () {
                    jugador.x = i;
                    jugador.y = j;

                    dibujarJugador();

                    if (!verificarVictoria()) {
                        btnTirar.disabled = false;
                    }
                });
            }
        }
    });

    /* Evento del botón Tirar */
    btnTirar.addEventListener("click", habilitarMovimientos);
}