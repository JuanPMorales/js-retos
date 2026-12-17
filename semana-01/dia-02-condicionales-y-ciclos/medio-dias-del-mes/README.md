# Reto Medio: Calendario ¿cúantos días tiene el mes?

## 1. Descripción del reto

Desarrollar un programa en JavaScript que permita determinar la cantidad de días que tiene un mes según el año ingresado.

El programa debe validar que el mes sea un número entero entre 1 y 12 y que el año sea un número entero positivo. También debe identificar si el año es bisiesto para determinar correctamente los días de febrero.

## 2. Entradas, salidas y restricciones

### Entradas
- Mes: número entero entre 1 y 12.
- Año: número entero mayor que cero.

### Salidas
- Cantidad de días del mes ingresado.
- Mensaje de error cuando los datos no cumplen las validaciones.

### Restricciones
- Utilizar `Number()` para convertir las entradas.
- Utilizar `Number.isNaN()` para validar números.
- Utilizar `Number.isInteger()` para comprobar números enteros.
- Utilizar `switch` para determinar los días de cada mes.
- Agrupar los meses que tienen la misma cantidad de días.
- Utilizar un operador ternario para febrero.
- Utilizar `===` para las comparaciones.
- No utilizar arreglos ni objetos.
- Determinar el año bisiesto mediante una sola expresión lógica.

## 3. Explicación del funcionamiento

### Paso 1. Crear la función

Se creó la función `validar(mes, anio)`, que recibe dos parámetros: el mes y el año que se desean evaluar.

Esto permite reutilizar la misma lógica con diferentes valores sin repetir el código.

### Paso 2. Conversión de datos

Se utiliza `Number()` para convertir los valores recibidos en números:

- `validacionMes`: almacena el mes convertido.
- `validacionAnio`: almacena el año convertido.

### Paso 3. Validaciones

Se utiliza una variable llamada `entradaValidar`, cuyo valor inicial es `true`.

El programa realiza las siguientes comprobaciones:

1. Verifica que el mes sea un número.
2. Comprueba que el mes esté entre 1 y 12.
3. Verifica que el mes sea entero.
4. Comprueba que el año sea un número.
5. Verifica que el año sea mayor que cero.
6. Comprueba que el año sea entero.

Cuando encuentra un error, muestra un mensaje con `console.error()` y cambia `entradaValidar` a `false`.

### Paso 4. Determinar el año bisiesto

Para identificar si un año es bisiesto se utiliza la siguiente expresión:

```javascript
const esBisiesto = (anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0;
```

Un año es bisiesto cuando:
- Es divisible entre 4, pero no entre 100.
- O es divisible entre 400.

### Paso 5. Utilizar switch

Se utiliza `switch` para determinar la cantidad de días del mes.

Los meses se agrupan según su duración:

- 31 días: enero, marzo, mayo, julio, agosto, octubre y diciembre.
- 30 días: abril, junio, septiembre y noviembre.
- Febrero: utiliza un operador ternario para determinar si tiene 28 o 29 días.

Para febrero se utiliza:

```javascript
diaMes = esBisiesto ? 29 : 28;
```

Finalmente, se utiliza `default` para contemplar los casos que no coincidan con ningún mes.

### Paso 6. Mostrar el resultado

Cuando las entradas son válidas, se muestra un mensaje indicando el mes, el año y la cantidad de días correspondientes.

## 4. Traza de ejecución

Ejemplo: mes 2, año 2024.

| Paso | Proceso | Resultado |
|---|---|---|
| 1 | Recibir mes y año | 2 y 2024 |
| 2 | Convertir los valores | 2 y 2024 |
| 3 | Validar el mes | Correcto |
| 4 | Validar el año | Correcto |
| 5 | Comprobar si es bisiesto | true |
| 6 | Evaluar el switch | case 2 |
| 7 | Aplicar el ternario | 29 |
| 8 | Mostrar resultado | 29 días |

## 5. Tabla de pruebas

| N.º | Mes | Año | Resultado esperado | Estado |
|---|---:|---:|---|---|
| 1 | 2 | 2024 | 29 días | Correcto |
| 2 | 2 | 1900 | 28 días | Correcto |
| 3 | 2 | 2000 | 29 días | Correcto |
| 4 | 11 | 2026 | 30 días | Correcto |
| 5 | 13 | 2026 | Entrada inválida: el mes debe estar entre 1 y 12 | Correcto |
| 6 | "abc" | 2026 | Entrada inválida: el mes debe ser un número | Correcto |

### Pruebas adicionales

| N.º | Mes | Año | Resultado esperado |
|---|---:|---:|---|
| 7 | 1 | 2026 | 31 días |
| 8 | 2 | 2025 | 28 días |

## 6. Tabla de verdad del año bisiesto

La expresión utilizada es:

`(anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0`

| Divisible entre 4 | Divisible entre 100 | Divisible entre 400 | ¿Es bisiesto? |
|---|---|---|---|
| Sí | No | No | Sí |
| Sí | Sí | No | No |
| Sí | Sí | Sí | Sí |
| No | No | No | No |

## 7. Análisis de complejidad Big O

### Complejidad temporal: O(1)

El programa realiza una cantidad fija de operaciones:

- Conversiones de datos.
- Validaciones.
- Una expresión lógica para determinar el año bisiesto.
- Un `switch` con una cantidad fija de casos.

Por lo tanto, el tiempo de ejecución no depende del valor del mes o del año ingresado.

### Complejidad espacial: O(1)

El programa utiliza una cantidad fija de variables (`validacionMes`, `validacionAnio`, `entradaValidar`, `esBisiesto` y `diaMes`).

No utiliza estructuras de datos que crezcan según la entrada, por lo que el espacio utilizado es constante.

## 8. Conclusión

Con este ejercicio se aplicaron conceptos fundamentales de JavaScript como funciones, variables, conversiones de datos, validaciones, operadores lógicos, operadores ternarios y estructuras condicionales `switch`.

También se comprendió cómo identificar años bisiestos y cómo reutilizar una función para realizar diferentes pruebas sin duplicar código.