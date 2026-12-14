const monto = 187_000;

// dominaciones 
const billete100Mil = 100_000;
const billete50Mil = 50_000;
const billete20Mil = 20_000;
const billete10Mil = 10_000;
const billete5Mil = 5_000;
const billete2Mil = 2_000;
const monedaMil = 1_000;

// monto restante
let restante = monto; 

// calculo de billetes y monedas 
const cantidad100Mil = Math.floor(restante / billete100Mil);
restante %= billete100Mil 

const cantidad50Mil = Math.floor(restante / billete50Mil);
restante %= billete50Mil

const cantidad20Mil = Math.floor(restante / billete20Mil);
restante %= billete20Mil 

const cantidad10Mil = Math.floor(restante / billete10Mil);
restante %= billete10Mil 

const cantidad5Mil = Math.floor(restante / billete5Mil);
restante %= billete5Mil 

const cantidad2Mil = Math.floor(restante / billete2Mil);
restante %= billete2Mil 

const cantidadMil = Math.floor(restante / monedaMil);
restante %= monedaMil

// Total de piezas
let totalPiezas = 0;

totalPiezas += cantidad100Mil;
totalPiezas += cantidad50Mil;
totalPiezas += cantidad20Mil;
totalPiezas += cantidad10Mil;
totalPiezas += cantidad5Mil;
totalPiezas += cantidad2Mil;
totalPiezas += cantidadMil;

// Resultado
console.log(`
Billetes de 100.000: ${cantidad100Mil}
Billetes de 50.000: ${cantidad50Mil}
Billetes de 20.000: ${cantidad20Mil}
Billetes de 10.000: ${cantidad10Mil}
Billetes de 5.000: ${cantidad5Mil}
Billetes de 2.000: ${cantidad2Mil}
Monedas de 1.000: ${cantidadMil}
Total de piezas: ${totalPiezas}
`);