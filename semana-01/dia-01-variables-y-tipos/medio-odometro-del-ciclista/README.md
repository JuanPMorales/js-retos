# Odómetro del ciclista
## 1. Enunciado resumido

Un club de ciclismo de Medellín registra cada salida con dos datos: los **kilómetros recorridos** y la **duración en minutos**. Se necesita un programa que convierta esos datos crudos en un resumen legible para los miembros.

El programa debe calcular:

- Los kilómetros convertidos a **millas** (1 km = 0.621371 mi), redondeado a 2 decimales.
- La duración expresada en **horas y minutos** (división entera y residuo).
- La **velocidad promedio** en km/h, redondeada a 1 decimal.

**Conceptos que practica:** `let`/`const`, `number`, operadores aritméticos, `Math.round`, `Math.floor`, `%` y template literals.

## 2. Entradas

Dos constantes al inicio de `index.js`. Hoy no se validan: se asume que los datos son correctos.

| Constante | Tipo | Restricción asumida | Descripción |
|---|---|---|---|
| `km` | Number (decimal) | `km >= 0` | Kilómetros recorridos. |
| `minutos` | Number (entero) | `minutos > 0` | Duración total del recorrido en minutos. |

Además se declara una constante de conversión: `millasPorKilometro = 0.621371`.

## 3. Salidas

Un único texto con este formato:

```text
Recorrido: 42.5 km (26.41 mi) | Duración: 2 h 5 min | Velocidad: 20.4 km/h
```

## 4. Restricciones

- Solo `let` y `const` (nada de `var`).
- Sin condicionales ni ciclos (se ven en el día 2).
- Redondeo con `Math.round(valor * 100) / 100`.
- El resumen se construye con **un único template literal**, sin concatenar con `+`.
- Nombres descriptivos en camelCase.

## 5. Análisis del problema (fórmulas en pseudocódigo)

Escritas como se harían en PSeInt, y luego su equivalente en JavaScript.

### 5.1 Kilómetros a millas

```text
millas <- km * 0.621371
millas <- REDONDEAR(millas * 100) / 100
```

```js
const millas = Math.round(km * millasPorKilometro * 100) / 100;
```

**Por qué:** la conversión es una simple multiplicación. El redondeo a 2 decimales se logra moviendo la coma dos lugares (`* 100`), redondeando al entero más cercano (`Math.round`) y devolviendo la coma a su sitio (`/ 100`). `Math.round` por sí solo siempre redondea a enteros, por eso se necesita este truco.

### 5.2 Minutos a horas y minutos

```text
horas            <- TRUNC(minutos / 60)
minutosRestantes <- minutos MOD 60
```

```js
const horas = Math.floor(minutos / 60);
const minutosRestantes = minutos % 60;
```

**Por qué:** en JavaScript, `/` siempre produce decimales (`125 / 60 = 2.0833...`). `Math.floor` descarta la parte decimal y deja solo las horas completas. El operador `%` (módulo) entrega el **residuo** de la división, que son los minutos sobrantes. Se usa `floor` y no `round` porque `round` subiría a la hora siguiente cuando los minutos pasan de 30 (por ejemplo, 100 minutos darían 2 h en lugar de 1 h). Las horas completas siempre se cuentan hacia abajo.

### 5.3 Velocidad promedio

```text
horasDecimales    <- minutos / 60
velocidadPromedio <- km / horasDecimales
velocidadPromedio <- REDONDEAR(velocidadPromedio * 10) / 10
```

```js
const horasDecimales = minutos / 60;
const velocidadPromedio = Math.round((km / horasDecimales) * 10) / 10;
```

**Por qué:** velocidad = distancia / tiempo, pero el tiempo debe estar en **horas** para obtener km/h. Aquí no se usa `Math.floor` porque se necesita la fracción: 2 h 5 min son 2.0833 horas, no 2 horas. El redondeo usa `* 10` y `/ 10` porque se piden **1** decimal (el mismo truco, con una cifra menos).

## 6. Solución explicada paso a paso

1. **Declarar las entradas** con `const`: `km` y `minutos`. Son `const` porque durante la ejecución su valor no cambia.
2. **Declarar la constante de conversión** `millasPorKilometro`. Darle un nombre evita un "número mágico" suelto en las fórmulas y deja claro qué representa `0.621371`.
3. **Convertir a millas** y redondear a 2 decimales.
4. **Calcular las horas completas** con `Math.floor(minutos / 60)`.
5. **Calcular los minutos restantes** con `minutos % 60`.
6. **Calcular la velocidad promedio** pasando antes el tiempo a horas decimales.
7. **Construir el resumen** con un único template literal, insertando cada valor con `${...}`.
8. **Imprimir** con `console.log`.

### Por qué `const` y no `let`

`const` impide reasignar la variable, lo que protege contra errores y comunica que ese valor no cambia. Cada resultado se calcula una sola vez, así que nunca fue necesario `let`.

### Por qué template literal

Con comillas invertidas (`` ` ``) se escribe el texto y se insertan valores con `${expresión}`. Es más legible que concatenar con `+` y evita errores con espacios y comas, además de ser exactamente lo que pide la restricción.

## 7. Código

```js
// Entradas
const km = 42.5;
const minutos = 125;

// Constante de conversión
const millasPorKilometro = 0.621371;

// Cálculos
const millas = Math.round(km * millasPorKilometro * 100) / 100;
const horas = Math.floor(minutos / 60);
const minutosRestantes = minutos % 60;
const horasDecimales = minutos / 60;
const velocidadPromedio = Math.round((km / horasDecimales) * 10) / 10;

// Salida
const resumen = `Recorrido: ${km} km (${millas} mi) | Duración: ${horas} h ${minutosRestantes} min | Velocidad: ${velocidadPromedio} km/h`;

console.log(resumen);
```

La versión completa y comentada está en [`index.js`](./index.js). Para ejecutarla:

```bash
node index.js
```

## 8. Traza de ejecución

Ejemplo: `km = 42.5` y `minutos = 125`.

| Paso | Operación | Cálculo | Resultado |
|---|---|---|---:|
| 1 | Entrada `km` | — | 42.5 |
| 2 | Entrada `minutos` | — | 125 |
| 3 | Millas sin redondear | 42.5 × 0.621371 | 26.4082675 |
| 4 | Se mueve la coma | 26.4082675 × 100 | 2640.82675 |
| 5 | `Math.round` | redondea a entero | 2641 |
| 6 | Se devuelve la coma | 2641 / 100 | **26.41** |
| 7 | Horas decimales | 125 / 60 | 2.0833... |
| 8 | `Math.floor` | descarta decimales | **2** |
| 9 | Minutos restantes | 125 % 60 | **5** |
| 10 | Velocidad sin redondear | 42.5 / 2.0833... | 20.4 |
| 11 | Redondeo a 1 decimal | `Math.round(20.4 * 10) / 10` | **20.4** |

**Resultado:**

```text
Recorrido: 42.5 km (26.41 mi) | Duración: 2 h 5 min | Velocidad: 20.4 km/h
```

## 9. Tabla de pruebas

Cada caso se ejecutó con `node index.js` cambiando solo las constantes `km` y `minutos`.

| Caso | km | minutos | Resultado esperado | Resultado obtenido | ¿Pasa? |
|---|---:|---:|---|---|:---:|
| Ejemplo 1 | 42.5 | 125 | `Recorrido: 42.5 km (26.41 mi) \| Duración: 2 h 5 min \| Velocidad: 20.4 km/h` | `Recorrido: 42.5 km (26.41 mi) \| Duración: 2 h 5 min \| Velocidad: 20.4 km/h` | Sí |
| Ejemplo 2 | 10 | 60 | `Recorrido: 10 km (6.21 mi) \| Duración: 1 h 0 min \| Velocidad: 10 km/h` | `Recorrido: 10 km (6.21 mi) \| Duración: 1 h 0 min \| Velocidad: 10 km/h` | Sí |
| Caso borde | 0 | 45 | `Recorrido: 0 km (0 mi) \| Duración: 0 h 45 min \| Velocidad: 0 km/h` | `Recorrido: 0 km (0 mi) \| Duración: 0 h 45 min \| Velocidad: 0 km/h` | Sí |
| Prueba propia 1 | 30 | 90 | `Recorrido: 30 km (18.64 mi) \| Duración: 1 h 30 min \| Velocidad: 20 km/h` | `Recorrido: 30 km (18.64 mi) \| Duración: 1 h 30 min \| Velocidad: 20 km/h` | Sí |
| Prueba propia 2 | 100 | 240 | `Recorrido: 100 km (62.14 mi) \| Duración: 4 h 0 min \| Velocidad: 25 km/h` | `Recorrido: 100 km (62.14 mi) \| Duración: 4 h 0 min \| Velocidad: 25 km/h` | Sí |

**Sobre el caso borde (`km = 0`):** la velocidad es `0 / 0.75 = 0`, sin problema. El caso peligroso sería `minutos = 0`, porque `km / 0` da `Infinity`; por eso el enunciado exige `minutos > 0` y hoy no se valida.

## 10. Complejidad algorítmica

### Complejidad temporal: O(1)

El programa ejecuta una cantidad fija de operaciones (unas pocas multiplicaciones, divisiones, redondeos y un módulo), sin importar cuántos kilómetros o minutos tenga el recorrido. No hay ciclos cuyo número de vueltas dependa de la entrada. Un recorrido de 5 km y uno de 5.000 km cuestan lo mismo.

### Complejidad espacial: O(1)

Solo se almacenan unas pocas variables numéricas y un texto de longitud casi constante. No se crean arreglos ni estructuras que crezcan con la entrada.

## 11. Checklist de cumplimiento

- [x] Los 3 ejemplos producen exactamente la salida indicada.
- [x] No se usa `var`, ni condicionales, ni ciclos.
- [x] No se usa concatenación con `+` para el resumen.
- [x] Todas las constantes tienen nombres descriptivos en camelCase.
- [x] El README incluye la tabla de pruebas y la complejidad O(1).