//estoy definiedo mi variable numeroSecreto como mi funcion
let numeroSecreto = 0;
//console.log se usa para ver que esta funcionando
let intentos = 0;
// creamos nua lsta 
let listaNumeroSorteados=[]; 
let numeroMaximo = 10;


// eso fue para poner titulo y subtitulo usando los elementos h1 y p del index.html
//los vamos a poner en una funcion (encapsularlos)


function verificarIntento() {
    let numeroUsuario = parseInt(document.getElementById("valorUsuario").value);
    console.log(typeof(numeroUsuario)); //para verificar el tipo de dato
    console.log(numeroUsuario);
    console.log(typeof(numeroSecreto)); //para verificar el tipo de dato
    //console.log(numeroSecreto);
    //console.log(numeroUsuario === numeroSecreto); //para comparar los valores == de cualquier tipo
    // cuando usamos el === estamos comparando valores del mismo tipo

   
    console.log(intentos);
    if   (numeroUsuario === numeroSecreto){
        asignarTextoElemento('p', `Acertaste el número en ${intentos} ${(intentos ===1)? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else{
        // el suario no acertó
        if (numeroUsuario>numeroSecreto){
            asignarTextoElemento('p', 'el número secreto es menor');
        } else {
            asignarTextoElemento('p', ' el número secreto es mayor');
        }
        intentos++;
        limpaiarCaja();
    }

    return;
}
 function limpaiarCaja() {
   document.querySelector('#valorUsuario').value ='';
   return;
 }

//ahora haremos uso de los 2 botones que aparecen
// ese codigo creó una funcion que hemos usado desde el index.html


/* 
//este era el codigo anterior
function asignarTetoElemento(){
    let titulo = document.querySelector('h1');
    titulo.innerHTML = "el juego de alfa nuevo";
}
asignarTetoElemento();
*/

//mejorado quedaria:
function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo) +1;
      console.log (numeroGenerado);
      console.log (listaNumeroSorteados);
      // si ya sorteamos todos los numeros
    if (listaNumeroSorteados.length == numeroMaximo){
        asignarTextoElemento('p', 'ya se sortearotodos los numero posibles');
    }else{
        // si el numero generado esta en la lista, hacemos la operacion
        if(listaNumeroSorteados.includes(numeroGenerado)){
            // si no existe en la lista, lo guardamos en la lista
        
            return generarNumeroSecreto ();
        } else {
            listaNumeroSorteados.push(numeroGenerado);
            return (numeroGenerado);
            // cuado el numero ya existe debe guardarse en la lista par que no vuela a salir 
        }
    }  
}
//este return numeroSecreto es pedirle que de el valor de la variable numeroSecreto
// a su vez da el valor de la funcion


function condicionesIniciales (){
    asignarTextoElemento('h1','juego del numero secreto'); 
    asignarTextoElemento('p',` indica un numero del 1 al ${numeroMaximo}` ); 
    //c)
    numeroSecreto = generarNumeroSecreto();
    //d)
            intentos = 1;
    return;


}

 //vamos a crear una función al dar click al boton nuevo juego con el id reinicar
    //esta funcion va: a)limpiar la caja , b)mensaje de ndicaciones , c) generar el numero aleatorio
    //d) inicializar el numro de intentos , e) desabilitar el boton del juego
    function reiniciarJuego(){
        //a) 
        limpaiarCaja();
        //b)
        condicionesIniciales(); 
        //e)
        document.getElementById('reiniciar').setAttribute('disabled', 'true');
        return; 
        

    }
    condicionesIniciales ();


