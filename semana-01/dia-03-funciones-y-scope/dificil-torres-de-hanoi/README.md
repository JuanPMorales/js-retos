# Reto difícil: Torres de Hanói

> "Para mover la torre completa, primero confía en mover una más pequeña."

**Semana 01 · Día 03 · Funciones y scope**

Conceptos que practica: recursión, caso base, closures, funciones como valores (callbacks) y Call Stack.

---

## 1. Enunciado resumido

En las Torres de Hanói hay tres postes (**A**, **B** y **C**) y `n` discos de distinto tamaño apilados en el poste **A**, del más grande (abajo) al más pequeño (arriba). El objetivo es llevar todos los discos al poste **C** cumpliendo dos reglas:

1. Solo se mueve **un disco a la vez**.
2. **Nunca** se puede poner un disco grande sobre uno más pequeño.

El poste **B** sirve como auxiliar. La solución se implementa con una función recursiva `hanoi(n, origen, destino, auxiliar, alMover)` y la cantidad de movimientos se cuenta con un contador creado mediante un closure.

---

## 2. Entradas, salidas y restricciones

### Entradas

| Parámetro  | Tipo     | Descripción                                        |
|------------|----------|----------------------------------------------------|
| `n`        | entero   | Número de discos. Rango permitido: `0 ≤ n ≤ 20`.   |
| `imprimir` | booleano | Indica si se deben mostrar los movimientos.        |

### Salidas

- **Lista de movimientos**, uno por línea, con el formato `Mover disco 1 de A a C`. Solo se muestra si `imprimir` es `true` **y** `n ≤ 10`.
- **Total de movimientos**, que se muestra **siempre** con el formato `Total: X`.

### Restricciones

- Si `n > 10`, **no se imprimen los movimientos** aunque `imprimir` sea `true`; solo se muestra el total. Por ejemplo, con `n = 20` habría más de un millón de líneas.
- **No se permiten arreglos.** Los movimientos no se guardan en una lista: cada uno se procesa en el momento en que ocurre, a través del callback.
- El contador **no puede ser una variable global**: debe vivir dentro de un closure.
- El total debe cumplir la fórmula **2ⁿ − 1**, y se verifica con `console.assert`.

---

## 3. Explicación paso a paso

### 3.1 ¿Qué es la recursión?

Una función es **recursiva** cuando se llama a sí misma para resolver una versión más pequeña del mismo problema. Toda función recursiva necesita dos partes:

- **Caso base:** la situación más simple, que se resuelve sin volver a llamar a la función. Es la que detiene la recursión.
- **Caso recursivo:** la función se llama a sí misma con un problema más pequeño, que se acerca cada vez más al caso base.

Sin caso base, la función se llamaría infinitamente hasta llenar la pila y lanzar `RangeError: Maximum call stack size exceeded`.

### 3.2 El caso base

```js
if (n === 0) return;
```

Si no hay discos que mover (`n === 0`), la función no hace nada y retorna. Todas las llamadas recursivas terminan llegando aquí, porque en cada una `n` disminuye en 1.

### 3.3 El caso recursivo: los tres movimientos

Para mover `n` discos del `origen` al `destino`:

1. **Mover los `n − 1` discos de arriba** del `origen` al `auxiliar`, usando el `destino` como apoyo. Esto deja libre el disco más grande.
2. **Mover el disco `n`** (el más grande) del `origen` al `destino`. Aquí se llama a `alMover`.
3. **Mover los `n − 1` discos** del `auxiliar` al `destino`, usando el `origen` como apoyo.

```js
function hanoi(n, origen, destino, auxiliar, alMover) {
  // Caso base
  if (n === 0) {
    return;
  }

  // 1. Los n - 1 discos superiores pasan al poste auxiliar.
  hanoi(n - 1, origen, auxiliar, destino, alMover);

  // 2. El disco n pasa al destino.
  alMover(n, origen, destino);

  // 3. Los n - 1 discos pasan del auxiliar al destino.
  hanoi(n - 1, auxiliar, destino, origen, alMover);
}
```

**La clave es "confiar":** no hace falta seguir mentalmente todas las llamadas. Basta con asumir que `hanoi(n − 1, ...)` sabe mover una torre más pequeña. En cada llamada los postes **cambian de papel**: el que era auxiliar pasa a ser destino, y así sucesivamente.

### 3.4 El callback `alMover`

Un **callback** es una función que se pasa como argumento a otra función para que esta la ejecute después. En JavaScript las funciones son **valores**: se pueden guardar en variables, pasar como parámetros y retornar.

`hanoi` no sabe qué hacer con cada movimiento. Solo avisa llamando a `alMover(disco, origen, destino)`. La función `ejecutarHanoi` define qué pasa en cada movimiento:

```js
const alMover = (disco, origen, destino) => {
  contador.incrementar();

  if (imprimirMovimientos) {
    console.log(`Mover disco ${disco} de ${origen} a ${destino}`);
  }
};

hanoi(n, POSTE_ORIGEN, POSTE_DESTINO, POSTE_AUXILIAR, alMover);
```

Esto separa responsabilidades: `hanoi` resuelve el problema y el callback se encarga de contar e imprimir. Gracias a esto no hace falta ningún arreglo. La variable `imprimirMovimientos` vale `imprimir && n <= 10`, que es como se cumple la restricción de no imprimir con `n > 10`.

Los postes y los límites están definidos como constantes al inicio del archivo (`POSTE_ORIGEN = 'A'`, `POSTE_DESTINO = 'C'`, `POSTE_AUXILIAR = 'B'`, `MAXIMO_DISCOS = 20`, `MAXIMO_DISCOS_A_IMPRIMIR = 10`).

### 3.5 El closure del contador

```js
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
```

Un **closure** se forma cuando una función "recuerda" las variables del ámbito donde fue creada, incluso después de que ese ámbito terminó de ejecutarse.

- `crearContador()` se ejecuta y termina, pero `incrementar` y `valor` siguen teniendo acceso a `cuenta`.
- `cuenta` **no es global**: desde afuera no se puede leer ni modificar directamente (`contador.cuenta` es `undefined`). Solo se puede cambiar a través de los métodos.
- Cada llamada a `crearContador()` crea un contador **independiente**, así que cada prueba empieza en 0.

### 3.6 Verificación

Al final se compara el contador con la fórmula esperada:

```js
const total = contador.valor();
const totalEsperado = 2 ** n - 1;

console.assert(
  total === totalEsperado,
  `Fallo para n = ${n}: se esperaban ${totalEsperado} movimientos y se obtuvieron ${total}.`
);
```

`console.assert` no muestra nada si la condición es verdadera; solo escribe un error en consola si es falsa. No detiene el programa.

### 3.7 Validación de entradas

Antes de resolver, `ejecutarHanoi` llama a `validarEntradas(n, imprimir)`:

- Lanza **`TypeError`** si `n` no es un número o si `imprimir` no es un booleano.
- Lanza **`RangeError`** si `n` no es un entero o está fuera del rango `[0, 20]`.

Así el programa nunca intenta resolver entradas inválidas como `n = -1` o `n = 2.5`.

---

## 4. Traza de ejecución con n = 3

Llamada inicial: `hanoi(3, 'A', 'C', 'B')`, que lleva 3 discos de A a C usando B como auxiliar.

### Árbol de llamadas

```
hanoi(3, A→C, aux B)
├── hanoi(2, A→B, aux C)
│   ├── hanoi(1, A→C, aux B)
│   │   ├── hanoi(0) → caso base
│   │   ├── ① Mover disco 1 de A a C
│   │   └── hanoi(0) → caso base
│   ├── ② Mover disco 2 de A a B
│   └── hanoi(1, C→B, aux A)
│       ├── hanoi(0) → caso base
│       ├── ③ Mover disco 1 de C a B
│       └── hanoi(0) → caso base
├── ④ Mover disco 3 de A a C
└── hanoi(2, B→C, aux A)
    ├── hanoi(1, B→A, aux C)
    │   ├── hanoi(0) → caso base
    │   ├── ⑤ Mover disco 1 de B a A
    │   └── hanoi(0) → caso base
    ├── ⑥ Mover disco 2 de B a C
    └── hanoi(1, A→C, aux B)
        ├── hanoi(0) → caso base
        ├── ⑦ Mover disco 1 de A a C
        └── hanoi(0) → caso base
```

### Estado de los postes en cada paso

| Paso | Movimiento              | A        | B      | C        | Contador |
|------|-------------------------|----------|--------|----------|----------|
| 0    | (inicio)                | 3, 2, 1  | –      | –        | 0        |
| 1    | Mover disco 1 de A a C  | 3, 2     | –      | 1        | 1        |
| 2    | Mover disco 2 de A a B  | 3        | 2      | 1        | 2        |
| 3    | Mover disco 1 de C a B  | 3        | 2, 1   | –        | 3        |
| 4    | Mover disco 3 de A a C  | –        | 2, 1   | 3        | 4        |
| 5    | Mover disco 1 de B a A  | 1        | 2      | 3        | 5        |
| 6    | Mover disco 2 de B a C  | 1        | –      | 3, 2     | 6        |
| 7    | Mover disco 1 de A a C  | –        | –      | 3, 2, 1  | 7        |

(En cada poste, los discos se listan de abajo hacia arriba.)

**Resultado:** 7 movimientos = 2³ − 1 ✅. Los dos primeros movimientos son `Mover disco 1 de A a C` y `Mover disco 2 de A a B`, como pide el enunciado.

---

## 5. Tabla de pruebas

Comando: `node index.js`

| # | Caso | Entrada | Resultado esperado | Resultado obtenido | ¿Pasa? |
|---|------|---------|--------------------|--------------------|--------|
| 1 | Enunciado 1 | `n = 1`, `imprimir = true` | `Mover disco 1 de A a C` · Total: 1 | `Mover disco 1 de A a C` · Total: 1 | ✅ |
| 2 | Enunciado 2 | `n = 3`, `imprimir = true` | 7 movimientos, empezando por `Mover disco 1 de A a C` y `Mover disco 2 de A a B` · Total: 7 | 7 movimientos (ver salida abajo) · Total: 7 | ✅ |
| 3 | Enunciado 3 (borde) | `n = 0`, `imprimir = true` | Sin movimientos · Total: 0 | Sin movimientos · Total: 0 | ✅ |
| 4 | Enunciado 4 | `n = 20`, `imprimir = false` | Total: 1048575 | Total: 1048575 | ✅ |
| 5 | Propio 1 (n par) | `n = 4`, `imprimir = true` | 15 movimientos, el primero `Mover disco 1 de A a B` · Total: 15 | 15 movimientos, el primero `Mover disco 1 de A a B` · Total: 15 | ✅ |
| 6 | Propio 2 (límite) | `n = 11`, `imprimir = true` | No imprime movimientos (n > 10) · Total: 2047 | No imprime movimientos · Total: 2047 | ✅ |
| 7 | Propio 3 (bandera) | `n = 2`, `imprimir = false` | No imprime movimientos · Total: 3 | No imprime movimientos · Total: 3 | ✅ |
| 8 | Propio 4 (inválido) | `n = -1`, `imprimir = true` | Lanza `RangeError` | `RangeError capturado: true` | ✅ |

Ningún `console.assert` mostró errores durante la ejecución.

**Por qué estos casos propios:**
- `n = 4` (par): con `n` par el primer disco va al poste **B** y no al C. Sirve para comprobar que la recursión intercambia bien los postes.
- `n = 11`: prueba el **límite** de la restricción. Aunque `imprimir` sea `true`, no debe mostrar movimientos.
- `n = 2` con `imprimir = false`: comprueba que la bandera se respeta también cuando `n ≤ 10`.
- `n = -1`: comprueba que la validación rechaza entradas fuera del rango `[0, 20]`.

### Salida real de `node index.js`

```
--- Enunciado 1: n = 1, imprimir = true ---
Mover disco 1 de A a C
Total: 1

--- Enunciado 2: n = 3, imprimir = true ---
Mover disco 1 de A a C
Mover disco 2 de A a B
Mover disco 1 de C a B
Mover disco 3 de A a C
Mover disco 1 de B a A
Mover disco 2 de B a C
Mover disco 1 de A a C
Total: 7

--- Enunciado 3 (borde): n = 0, imprimir = true ---
Total: 0

--- Enunciado 4: n = 20, imprimir = false ---
Total: 1048575

--- Caso propio 1: n = 4, imprimir = true (n par) ---
Mover disco 1 de A a B
Mover disco 2 de A a C
Mover disco 1 de B a C
Mover disco 3 de A a B
Mover disco 1 de C a A
Mover disco 2 de C a B
Mover disco 1 de A a B
Mover disco 4 de A a C
Mover disco 1 de B a C
Mover disco 2 de B a A
Mover disco 1 de C a A
Mover disco 3 de B a C
Mover disco 1 de A a B
Mover disco 2 de A a C
Mover disco 1 de B a C
Total: 15

--- Caso propio 2: n = 11, imprimir = true (límite n > 10) ---
Total: 2047

--- Caso propio 3: n = 2, imprimir = false (bandera con n <= 10) ---
Total: 3

--- Caso propio 4: n = -1, imprimir = true (entrada fuera de rango) ---
RangeError capturado: true
```

---

## 6. Complejidad

### Temporal: O(2ⁿ)

Sea `T(n)` el número de movimientos para `n` discos. Cada llamada hace **dos** llamadas con `n − 1` y un movimiento:

```
T(0) = 0
T(n) = 2·T(n − 1) + 1
```

Al desarrollarla:

| n | T(n) | 2ⁿ − 1 |
|---|------|--------|
| 0 | 0    | 0      |
| 1 | 1    | 1      |
| 2 | 3    | 3      |
| 3 | 7    | 7      |
| 4 | 15   | 15     |

Por lo tanto `T(n) = 2ⁿ − 1`, que es **O(2ⁿ)**. Cada disco adicional **duplica** el trabajo: con `n = 20` son 1 048 575 movimientos. No se puede hacer mejor: está demostrado que 2ⁿ − 1 es el mínimo de movimientos posible.

### Espacial: O(n)

- **No se usan arreglos** ni estructuras que crezcan con `n`. El contador ocupa memoria constante, O(1).
- La memoria que sí crece es la **pila de llamadas (Call Stack)**. Aunque hay muchas llamadas en total, la recursión baja **una rama a la vez**: cuando una llamada termina, se saca de la pila antes de que empiece la siguiente.
- La pila nunca tiene más de `n + 1` llamadas a `hanoi` abiertas al mismo tiempo (de `hanoi(n)` hasta `hanoi(0)`).

Por lo tanto la complejidad espacial es **O(n)**.

---

## 7. Call Stack (n = 3)

### Cómo se tomó la captura

1. Se ejecutó el programa en modo depuración:
   ```bash
   node --inspect-brk index.js
   ```
2. Se abrió Chrome en `chrome://inspect` → **inspect**.
3. El primer caso que ejecuta el archivo es `n = 1`, así que un breakpoint directo en el caso base se detendría ahí primero. Para llegar al caso `n = 3`:
   - En la pestaña **Sources**, se puso un **breakpoint condicional** en la línea `hanoi(n, POSTE_ORIGEN, ...)` de `ejecutarHanoi` (clic derecho en el número de línea → *Add conditional breakpoint*) con la condición `n === 3`, y se presionó ▶ (Resume).
   - Cuando el programa se detuvo ahí, se agregó un breakpoint normal en la línea `return;` del caso base y se presionó ▶ (Resume) otra vez.
4. El programa se detuvo en el caso base dentro del caso `n = 3` y se capturó el panel **Call Stack**.

### Captura

![Call Stack con n = 3](./call-stack.png)

### Qué se observa

La pila muestra (de arriba hacia abajo):

```
hanoi          ← n = 0  (caso base, aquí se detuvo)
hanoi          ← n = 1
hanoi          ← n = 2
hanoi          ← n = 3
ejecutarHanoi  ← valida, crea el contador y el callback
ejecutarCaso   ← imprime el título del caso
(anonymous)    ← el módulo index.js
```

Hay **4 llamadas a `hanoi` apiladas** (n + 1 = 4), lo que confirma la complejidad espacial **O(n)**. Al hacer clic en cada marco de la pila se puede ver en el panel **Scope** el valor de `n`, `origen`, `destino` y `auxiliar` de esa llamada.

---

## Autores

- Implementación (`index.js`): Sebastián
- Documentación (`README.md`): Daniel Quintero
