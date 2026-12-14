ENTRADAS 

const km = 42.5;      
const minutos = 125;  

//2 CONSTANTE DE CONVERSIÓN //
const millasPorKilometro = 0.621371;

//3. CÁLCULOS
const millas = Math.round(km * millasPorKilometro * 100) / 100;

// Minutos totales  horas completas.
const horas = Math.floor(minutos / 60);


//lo que sobra de las horas completas//
const minutosRestantes = minutos % 60;

//Velocidad promedio

const horasDecimales = minutos / 60;

const velocidadPromedio = Math.round((km / horasDecimales) * 10) / 10;

//SALIDAS//

const resumen = `Recorrido: ${km} km (${millas} mi) | Duración: ${horas} h ${minutosRestantes} min | Velocidad: ${velocidadPromedio} km/h`;

console.log(resumen);




