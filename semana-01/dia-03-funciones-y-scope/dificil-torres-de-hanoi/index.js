//parte de juan sebastian ortega
// el mini reto dificl del dia 3 las Torres de Hanói con contador de movimientos.//



'use strict';
// variables globales//
const MAXIMO_DISCOS = 20;               
const MAXIMO_DISCOS_A_IMPRIMIR = 10;    

const POSTE_ORIGEN = 'A';
const POSTE_DESTINO = 'C';
const POSTE_AUXILIAR = 'B';


// Contador con closure //


// solo se usa cuenta ya que solo se accede a ella mediante los métodos retornados.//
function crearContador() {
  let cuenta = 0;

  return {
    incrementar() {
      cuenta += 1;
    },
    valor() {
      return cuenta;
    },
  };
}

// Algoritmo recursivo//

function hanoi(n, origen, destino, auxiliar, alMover) {
  if (n === 0) {
    return;
  }


  //  Los n - 1 discos superiores pasan al poste auxiliar.//
  hanoi(n - 1, origen, auxiliar, destino, alMover);

  //  El disco n pasa al destino.
  alMover(n, origen, destino);

  // Los n - 1 discos pasan del auxiliar al destino.
  hanoi(n - 1, auxiliar, destino, origen, alMover);
}


// Validación y ejecución

// TypeError si el tipo es incorrecto; RangeError si n no es un entero en [0, 20].//
function validarEntradas(n, imprimir) {
  if (typeof n !== 'number') {
    throw new TypeError(`n debe ser un número, se recibió: ${typeof n}`);
  }
  if (!Number.isInteger(n) || n < 0 || n > MAXIMO_DISCOS) {
    throw new RangeError(`n debe ser un entero entre 0 y ${MAXIMO_DISCOS}, se recibió: ${n}`);
  }
  if (typeof imprimir !== 'boolean') {
    throw new TypeError(`imprimir debe ser un booleano, se recibió: ${typeof imprimir}`);
  }
}

// este solo imprime si imprimir es true y n <= 10 si no da con eso, solo cuenta los movimientos y retorna el total.//
function ejecutarHanoi(n, imprimir) {
  validarEntradas(n, imprimir);

  const imprimirMovimientos = imprimir && n <= MAXIMO_DISCOS_A_IMPRIMIR;
  const contador = crearContador();

  const alMover = (disco, origen, destino) => {
    contador.incrementar();

    if (imprimirMovimientos) {
      console.log(`Mover disco ${disco} de ${origen} a ${destino}`);
    }
  };

  hanoi(n, POSTE_ORIGEN, POSTE_DESTINO, POSTE_AUXILIAR, alMover);

  const total = contador.valor();
  const totalEsperado = 2 ** n - 1;

  //  este console.assert no lanza error  solo avisa si la condición es falsa.//
  console.assert(
    total === totalEsperado,
    `Fallo para n = ${n}: se esperaban ${totalEsperado} movimientos y se obtuvieron ${total}.`
  );

  console.log(`Total: ${total}`);
  return total;
}


// Casos de prueba//

function ejecutarCaso(titulo, n, imprimir) {
  console.log(`\n--- ${titulo} ---`);
  ejecutarHanoi(n, imprimir);
}

ejecutarCaso('Enunciado 1: n = 1, imprimir = true', 1, true);
ejecutarCaso('Enunciado 2: n = 3, imprimir = true', 3, true);
ejecutarCaso('Enunciado 3 (borde): n = 0, imprimir = true', 0, true);
ejecutarCaso('Enunciado 4: n = 20, imprimir = false', 20, false);
ejecutarCaso('Caso propio 1: n = 4, imprimir = true (n par)', 4, true);
ejecutarCaso('Caso propio 2: n = 11, imprimir = true (límite n > 10)', 11, true);
ejecutarCaso('Caso propio 3: n = 2, imprimir = false (bandera con n <= 10)', 2, false);

console.log('\n--- Caso propio 4: n = -1, imprimir = true (entrada fuera de rango) ---');
let lanzoRangeError = false;

try {
  ejecutarHanoi(-1, true);
} catch (error) {
  lanzoRangeError = error instanceof RangeError;
}

console.assert(
  lanzoRangeError,
  'Fallo para n = -1: se esperaba un RangeError por valor fuera de rango.'
);
console.log(`RangeError capturado: ${lanzoRangeError}`);