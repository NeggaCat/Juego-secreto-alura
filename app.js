//Variables
let intentos = 0;
let numerSecreto = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;


//_____________________________________________________________________________
//título//Subtitulo//Genera numero aleatoreo//Limpia Caja
condicionesIniciales();

function condicionesIniciales(){

    //Título del juego
    asignarTextoElemento("h1","Juego del numero secreto")
    //Subtitulo del juego
    asignarTextoElemento("p",`Selecciona un número del 1 al ${numeroMaximo}`)
    //generar el número aleatoreo
    numerSecreto = generarNumeroSecreto();
    //reiniciar número de intentos
    intentos = 1;
    
}

function generarNumeroSecreto() {
    numerGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    console.log(numerGenerado);
    console.log(listaNumerosSorteados);

    //Si ya sorteamos todos los números
    if(listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento("p","Ya se sortearon todos los números")
        asignarTextoElemento("#numeroIntentos","")
    } else {
        //Si el número generado está incluido en la lista
        if(listaNumerosSorteados.includes(numerGenerado)){
            return generarNumeroSecreto();
        } else{
            listaNumerosSorteados.push(numerGenerado)
            return numerGenerado;
        }
    }   
}

function limpiarCaja(){
    document.getElementById("valorUsuario").value = "";
}
//_____________________________________________________________________________

function asignarTextoElemento(elemento,texto){
    let elementoHTML = document.querySelector(elemento)
    elementoHTML.innerHTML = texto;
    return;
}

function verificaIntento(){
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);

    actualizaTextoIntentos();

    if(numerSecreto===numeroDeUsuario){
        asignarTextoElemento("p",`Acertaste el número secreto en ${intentos} ${(intentos===1)? "intento": "intentos"}!!!`)
            document.getElementById("reiniciar").removeAttribute("disabled")
    }else{
        if (numeroDeUsuario > numerSecreto)
            asignarTextoElemento("p","El número secreto es menor")
        else{
            if (numeroDeUsuario < numerSecreto)
            asignarTextoElemento("p","El número secreto es Mayor")
        }
    }
    intentos ++
    limpiarCaja();

    return;
}

function reiniciarJuego(){
    //limpiar caja
    limpiarCaja();
    //Re indicar mensaje de intervalo de números
    condicionesIniciales();
    //Deshabilitar botón de nuevo 
    document.querySelector("#reiniciar").setAttribute("disabled", "true");
    
}

function actualizaTextoIntentos(){
        document.getElementById("numeroIntentos").value = intentos
        document.getElementById("numeroIntentos").textContent = `Intento número: ${intentos}`
}