//pasamos el siguiente algoritmo a un funcion llamada asiganr texto al elemento
/*  let titulo = document.querySelector('h1');
    titulo.innerHTML = 'Juego del número secreto'; */

//  pasamos el siguiente algoritmo nuevamente a ser llamado por una función.
//    let parrafo = document.querySelector('p');
//    parrafo.innerHTML = 'Dame un número del 1 al 10';

//variables//
let numeroAleatorio = 0;
let numeroIntentos = 1;
let listaNumeroAleatorios = [];
let numeroMaximo = 10;

//funciones//
function asiganrTextoElemento (elemento, texto){ //el apartado elemento es para seleccionar en HTML el head, parrafo etc.
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return; //return en todas las funciones es una buena practica.
}

function verificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    
    if (numeroDeUsuario === numeroAleatorio){
        asiganrTextoElemento('p' , `Acertaste el número secreto en ${numeroIntentos} ${(numeroIntentos === 1) ? 'intento' : 'intentos'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else{
        if(numeroDeUsuario > numeroAleatorio){
            asiganrTextoElemento('p', 'El número secreto es menor! ')
        } else{
            asiganrTextoElemento('p', 'El número secreto es mayor');
        }
        numeroIntentos++;
        limpiarCaja();
    }
    
    return;
}

function reiniciarJuego(){
    //limpiar caja
    limpiarCaja();
    //Indicar mensaje de inicio
    //Generar el número aleatorio
    //Inicializar numero de intento
    condicionesIniciales();
    //Deshabilitar boto nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');
    return;
}

function condicionesIniciales(){
    asiganrTextoElemento('h1', 'Juego del número secreto');
    asiganrTextoElemento('p', `Indica un número del 1 al ${numeroMaximo}`);
    numeroAleatorio = generarNumeroAleatorio();
    numeroIntentos = 1;
}

function limpiarCaja(){
    document.getElementById('valorUsuario').value = '';
}

function generarNumeroAleatorio() {
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;
    console.log(numeroGenerado);
    console.log(listaNumeroAleatorios);
    // Si ya hemos jugado con todos los números posibles
    if (listaNumeroAleatorios.length == numeroMaximo) {
        asiganrTextoElemento('p', 'Ya se sortearon todos los números posibles. ¡Fin del juego!');
        return; // Detiene la ejecución para no causar un bucle infinito
    }else{
        // Si el número generado ya está en la lista, generamos otro
        if (listaNumeroAleatorios.includes(numeroGenerado)) {
            return generarNumeroAleatorio(); // Recursividad para obtener un número nuevo
        } else {
            listaNumeroAleatorios.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}   

condicionesIniciales();