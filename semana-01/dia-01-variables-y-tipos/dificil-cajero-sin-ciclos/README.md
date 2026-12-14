# Reto difícil: Cajero sin ciclos

## 1. Descripción del problema

Un cajero automático de prueba necesita entregar un monto de dinero utilizando la menor cantidad posible de billetes y monedas.

Para realizar el desglose, se dispone de las siguientes denominaciones:

- 100.000 pesos
- 50.000 pesos
- 20.000 pesos
- 10.000 pesos
- 5.000 pesos
- 2.000 pesos
- 1.000 pesos

El programa debe calcular cuántas unidades de cada denominación se necesitan, comenzando por la de mayor valor y actualizando el monto restante después de cada operación.

Para resolver el problema se utilizará una estrategia voraz, que consiste en seleccionar siempre la denominación de mayor valor posible.

## 2. Entradas

El programa recibe una única entrada:

| Variable | Tipo | Descripción |
|---|---|---|
| monto | Number | Cantidad de dinero que se desea retirar. Debe ser un entero mayor o igual a cero y múltiplo de 1.000. |

## 3. Salidas

El programa debe mostrar:

- Cantidad de billetes de 100.000 pesos.
- Cantidad de billetes de 50.000 pesos.
- Cantidad de billetes de 20.000 pesos.
- Cantidad de billetes de 10.000 pesos.
- Cantidad de billetes de 5.000 pesos.
- Cantidad de billetes de 2.000 pesos.
- Cantidad de monedas de 1.000 pesos.
- Total de piezas entregadas.

### Ejemplo de salida

```text
Billetes de 100.000: 1
Billetes de 50.000: 1
Billetes de 20.000: 1
Billetes de 10.000: 1
Billetes de 5.000: 1
Billetes de 2.000: 1
Monedas de 1.000: 0
Total de piezas: 6
```

## 4. Restricciones

- Utilizar únicamente `let` y `const`.
- No utilizar `var`.
- No utilizar ciclos.
- No utilizar arreglos.
- No utilizar condicionales.
- Utilizar `Math.floor()` para obtener cantidades enteras.
- Utilizar el operador `%=` para actualizar el monto restante.
- Utilizar `+=` para acumular el total de piezas.
- Utilizar template literals para construir la salida.
- Declarar una constante para cada denominación.

## 5. Solución explicada paso a paso

La solución se desarrolla mediante una estrategia voraz, seleccionando siempre la denominación de mayor valor antes de continuar con la siguiente.

### Paso 1. Declarar las constantes

Se declara la variable `monto` con el dinero que se desea retirar.

También se declaran las constantes correspondientes a cada denominación disponible.

### Paso 2. Crear la variable restante

Se utiliza una variable llamada `restante`, que inicialmente contiene el mismo valor de `monto`.

Esta variable permitirá actualizar el dinero que queda después de calcular cada denominación.

### Paso 3. Calcular las cantidades

Para cada denominación se realizan dos operaciones:

1. Se utiliza `Math.floor()` para calcular cuántas unidades de esa denominación se pueden entregar.
2. Se utiliza `%=` para actualizar el monto restante.

Este procedimiento se repite con las siete denominaciones, comenzando por la de mayor valor.

### Paso 4. Calcular el total de piezas

Se utiliza una variable llamada `totalPiezas`, que comienza en cero.

Después de calcular cada denominación, se acumula su cantidad utilizando el operador `+=`.

Al finalizar, se obtiene la cantidad total de billetes y monedas entregados.

### Paso 5. Construir la salida

Se utiliza un único template literal para mostrar las siete denominaciones y el total de piezas.

También se muestran las denominaciones que no fueron utilizadas, indicando cero unidades.

## 6. Traza de ejecución

Se utilizará como ejemplo un retiro de 187.000 pesos.

### Traza del algoritmo

| Denominación | Restante inicial | Operación | Cantidad | Restante final |
|---|---:|---|---:|---:|
| 100.000 | 187.000 | Math.floor(187000 / 100000) | 1 | 87.000 |
| 50.000 | 87.000 | Math.floor(87000 / 50000) | 1 | 37.000 |
| 20.000 | 37.000 | Math.floor(37000 / 20000) | 1 | 17.000 |
| 10.000 | 17.000 | Math.floor(17000 / 10000) | 1 | 7.000 |
| 5.000 | 7.000 | Math.floor(7000 / 5000) | 1 | 2.000 |
| 2.000 | 2.000 | Math.floor(2000 / 2000) | 1 | 0 |
| 1.000 | 0 | Math.floor(0 / 1000) | 0 | 0 |

### Resultado de la traza

| Denominación | Cantidad entregada |
|---|---:|
| 100.000 | 1 |
| 50.000 | 1 |
| 20.000 | 1 |
| 10.000 | 1 |
| 5.000 | 1 |
| 2.000 | 1 |
| 1.000 | 0 |
| **Total de piezas** | **6** |

### ¿Por qué funciona la estrategia voraz?

La estrategia voraz consiste en seleccionar siempre la denominación de mayor valor que pueda utilizarse con el dinero restante.

Con estas denominaciones, esta estrategia permite minimizar la cantidad de piezas porque utilizar una pieza de mayor valor puede reemplazar varias piezas de denominaciones inferiores.

Por ejemplo:

- 100.000 equivale a dos billetes de 50.000.
- 50.000 equivale a dos billetes de 20.000 y uno de 10.000.
- 20.000 equivale a dos billetes de 10.000.
- 10.000 equivale a dos billetes de 5.000.
- 5.000 equivale a dos billetes de 2.000 y una moneda de 1.000.
- 2.000 equivale a dos monedas de 1.000.

Por esta estructura de denominaciones, seleccionar primero las piezas de mayor valor permite obtener un desglose con la menor cantidad de piezas para los montos válidos del ejercicio.

## 7. Tabla de pruebas

Se realizaron las cuatro pruebas proporcionadas en el enunciado y dos pruebas adicionales.

| Caso | Entrada | Resultado esperado | Resultado obtenido |
|---|---:|---|---|
| Ejemplo 1 | 187.000 | 1 de 100.000, 1 de 50.000, 1 de 20.000, 1 de 10.000, 1 de 5.000, 1 de 2.000 y 0 de 1.000. Total: 6. | Correcto. Total: 6 piezas. |
| Ejemplo 2 | 9.000 | 0 de 100.000, 0 de 50.000, 0 de 20.000, 0 de 10.000, 1 de 5.000, 2 de 2.000 y 0 de 1.000. Total: 3. | Pendiente de ejecución. |
| Caso borde 1 | 0 | Todas las denominaciones en 0. Total: 0. | Pendiente de ejecución. |
| Caso borde 2 | 1.000 | 0 de las denominaciones superiores y 1 de 1.000. Total: 1. | Pendiente de ejecución. |
| Prueba propia 1 | 150.000 | 1 de 100.000, 1 de 50.000 y las demás en 0. Total: 2. | Pendiente de ejecución. |
| Prueba propia 2 | 75.000 | 1 de 50.000, 1 de 20.000, 0 de 10.000, 1 de 5.000 y las demás en 0. Total: 3. | Pendiente de ejecución. |

**Nota:** El caso de 187.000 pesos fue ejecutado y su resultado coincide con el esperado. Los demás casos deben ejecutarse para confirmar sus resultados.

## 8. Complejidad algorítmica

### Complejidad temporal: O(1)

El algoritmo realiza una cantidad fija de operaciones, independientemente del monto que se desee retirar.

Se realizan siete cálculos de división entera, siete actualizaciones del monto restante y una cantidad constante de operaciones para acumular las piezas.

No existen ciclos ni recursividad.

Por lo tanto, la complejidad temporal es O(1).

### Complejidad espacial: O(1)

El algoritmo utiliza una cantidad fija de variables y constantes para almacenar el monto inicial, el restante, las cantidades por denominación y el total de piezas.

No utiliza arreglos ni estructuras de datos dinámicas.

Por lo tanto, la complejidad espacial es O(1).

## 9. Ejecución del programa

Para ejecutar el programa desde la terminal se utiliza:

```bash
node .\semana-01\dia-01-variables-y-tipos\dificil-cajero-sin-ciclos\
```

Se debe modificar la constante `monto` para ejecutar los diferentes casos de prueba.