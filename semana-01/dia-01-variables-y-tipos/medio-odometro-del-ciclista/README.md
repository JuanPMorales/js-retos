# Odómetro del ciclista

## 1. Descripción del reto

Un club de ciclismo de Medellín necesita un programa que permita convertir los datos de cada recorrido en un resumen fácil de entender.

El programa recibe los kilómetros recorridos y la duración del recorrido en minutos.

A partir de estos datos calcula:

- Kilómetros convertidos a millas.
- Duración expresada en horas y minutos.
- Velocidad promedio en kilómetros por hora.

## 2. Objetivos

- Practicar el uso de variables y constantes.
- Utilizar operadores aritméticos.
- Aplicar Math.round() para redondear resultados.
- Aplicar Math.floor() para obtener divisiones enteras.
- Utilizar el operador módulo (%).
- Construir textos utilizando template literals.

## 3. Entradas

| Variable | Tipo | Descripción |
|---|---|---|
| km | Number | Kilómetros recorridos. |
| minutos | Number | Duración total del recorrido en minutos. |

## 4. Salidas

Un resumen con el siguiente formato:

```text
Recorrido: 42.5 km (26.41 mi) | Duración: 2 h 5 min | Velocidad: 20.4 km/h
```

## 5. Restricciones

- Utilizar únicamente let y const.
- No utilizar var.
- No utilizar condicionales.
- No utilizar ciclos.
- No utilizar concatenación con el operador + para construir el resumen.
- Utilizar Math.round(valor * 100) / 100 para redondear a dos decimales.
- Utilizar template literals para construir la salida.

## 6. Análisis del problema

### Fórmulas

**Conversión de kilómetros a millas:**

```text
millas = km * 0.621371
millas = Math.round(millas * 100) / 100
```

**Conversión de minutos a horas:**

```text
horas = Math.floor(minutos / 60)
```

**Obtención de minutos restantes:**

```text
minutosRestantes = minutos % 60
```

**Cálculo de velocidad promedio:**

```text
velocidad = km / (minutos / 60)
velocidad = Math.round(velocidad * 10) / 10
```

## 7. Solución explicada

El procedimiento consiste en:

1. Declarar las constantes correspondientes a los datos de entrada.
2. Declarar la constante de conversión de kilómetros a millas.
3. Convertir los kilómetros a millas y redondear el resultado a dos decimales.
4. Calcular las horas utilizando Math.floor().
5. Obtener los minutos restantes utilizando el operador módulo (%).
6. Calcular la velocidad promedio en kilómetros por hora.
7. Construir el resumen utilizando un único template literal.

## 8. Traza de ejecución

Ejemplo: km = 42.5 y minutos = 125.

| Operación | Resultado |
|---|---:|
| Kilómetros iniciales | 42.5 |
| Conversión a millas | 26.41 |
| Horas | 2 |
| Minutos restantes | 5 |
| Velocidad promedio | 20.4 km/h |

**Resultado esperado:**

```text
Recorrido: 42.5 km (26.41 mi) | Duración: 2 h 5 min | Velocidad: 20.4 km/h
```

## 9. Tabla de pruebas

| Caso | km | minutos | Resultado esperado | Resultado obtenido |
|---|---:|---:|---|---|
| Ejemplo 1 | 42.5 | 125 | 42.5 km (26.41 mi) \| 2 h 5 min \| 20.4 km/h | Pendiente |
| Ejemplo 2 | 10 | 60 | 10 km (6.21 mi) \| 1 h 0 min \| 10 km/h | Pendiente |
| Caso borde | 0 | 45 | 0 km (0 mi) \| 0 h 45 min \| 0 km/h | Pendiente |
| Prueba propia 1 | 30 | 90 | 30 km (18.64 mi) \| 1 h 30 min \| 20 km/h | Pendiente |
| Prueba propia 2 | 100 | 240 | 100 km (62.14 mi) \| 4 h 0 min \| 25 km/h | Pendiente |

*Los resultados obtenidos se completarán después de implementar y ejecutar las pruebas.*

## 10. Complejidad algorítmica

### Complejidad temporal: O(1)

El algoritmo realiza una cantidad constante de operaciones matemáticas, independientemente de los kilómetros recorridos o la duración del viaje.

Por lo tanto, su complejidad temporal es O(1).

### Complejidad espacial: O(1)

Se utilizan únicamente variables y constantes para almacenar los datos y resultados.

No se utilizan arreglos, estructuras dinámicas ni ciclos.

Por lo tanto, su complejidad espacial es O(1).