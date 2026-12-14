// Odómetro del ciclista
// paso 1 ENTRADAS 

const km = 42.5;       // kilómetros recorridos
const minutos = 125;   // duración total en minutos

//2. CONSTANTE DE CONVERSIÓN
// 1 kilómetro equivale a 0.621371 millas.
const millasPorKilometro = 0.621371;

//3. CÁLCULOS
const millas = Math.round(km * millasPorKilometro * 100) / 100;

// 3.2 Minutos totales -> horas completas.
// minutos / 60 da un decimal (125 / 60 = 2.0833...);
// Math.floor descarta los decimales y deja solo las horas enteras (2).
const horas = Math.floor(minutos / 60);

// 3.3 Minutos que sobran después de sacar las horas completas.
// El operador % (módulo) devuelve el residuo de la división (125 % 60 = 5).
const minutosRestantes = minutos % 60;

// 3.4 Velocidad promedio = distancia / tiempo, con el tiempo en HORAS.
// Primero se convierte el tiempo a horas decimales (125 / 60 = 2.0833...).
const horasDecimales = minutos / 60;
// Mismo truco del redondeo, pero con 1 decimal (por eso * 10 y / 10).
const velocidadPromedio = Math.round((km / horasDecimales) * 10) / 10;

// ---------- 4. SALIDA ----------
// Un único template literal (comillas invertidas `...`).
// Todo lo que va dentro de ${...} se evalúa y se inserta en el texto.
const resumen = `Recorrido: ${km} km (${millas} mi) | Duración: ${horas} h ${minutosRestantes} min | Velocidad: ${velocidadPromedio} km/h`;

console.log(resumen);


