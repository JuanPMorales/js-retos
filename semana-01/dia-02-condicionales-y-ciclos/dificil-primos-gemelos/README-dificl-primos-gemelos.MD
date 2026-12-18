# Reto Difícil · Primos gemelos hasta N

* **Ruta:** `js-retos/semana-01/dia-02-condicionales-y-ciclos/dificil-primos-gemelos/`
* **Rama:** `feature/reto2-primalidad`
* **Entorno de ejecución:** Node.js `v24.22.2` (GitHub Codespaces / VS Code)
* **Archivos:** `index.js`, `README.md`, `captura-devtools.png`

---

## 📋 Enunciado resumido
Dos números primos son **gemelos** si su diferencia es `2`, por ejemplo `(11, 13)`. El objetivo de este reto es listar todas las parejas de primos gemelos `(p, p + 2)` hasta un límite `N` (cumpliendo `p + 2 <= N`), contar cuántas parejas existen y medir cuántas divisiones realiza el algoritmo en una variable `operaciones`.

### Entradas, salidas y restricciones
* **Entrada:** Un número entero `N` (definido en la constante `entradaN` o leído con `prompt()`), limpio con `.trim()` y convertido con `Number()`.
* **Salidas:**
  * Parejas encontradas en formato `(3, 5) (5, 7) ...` (o `Sin parejas` si no existen).
  * Cantidad total de parejas (`Parejas: X`).
  * Cantidad total de divisiones realizadas (`Operaciones: Y`).
* **Restricciones:**
  * **Sin funciones propias ni arreglos (`[]`):** todo se resuelve con variables y ciclos.
  * Límite válido: entero `N` tal que `2 <= N <= 100.000`.
  * Prueba de primalidad evaluando divisores solo hasta la raíz cuadrada (`d * d <= n`, equivalente a `d <= Math.sqrt(n)`).
  * Uso obligatorio de `break` (para cortar la búsqueda al encontrar un divisor) y `continue` (para saltar números pares mayores que `2` y candidatos no primos).
  * Acumulación de parejas en un `string` usando `+=`.

---

## 💻 Código de la solución (`index.js`)

```javascript
const entradaN = "10000";

const textoLimpio = String(entradaN).trim();
const N = Number(textoLimpio);


if (textoLimpio === "" || Number.isNaN(N) || !Number.isInteger(N) || N < 2) {
  console.log("Entrada inválida: N debe ser un entero mayor o igual a 2.");
} else if (N > 100000) {
  console.log("Entrada inválida: N no puede superar 100.000.");
} else {
  
  let parejasTexto = "";
  let cantidadParejas = 0;
  let operaciones = 0;

  //
  for (let p = 2; p + 2 <= N; p++) {
    if (p > 2 && p % 2 === 0) {
      continue;
    }

    // este mira si el primero es primo//
    let n = p;
    let esPrimoP = true;

    for (let d = 2; d * d <= n; d++) {
      operaciones++; 
      if (n % d === 0) {
        esPrimoP = false; 
        break; 
      }
    }

    
    if (!esPrimoP) {
      continue;
    }

    // con este mira si el segundo es primo //
    n = p + 2;
    let esPrimoP2 = true;

    for (let d = 2; d * d <= n; d++) {

      operaciones++; 
      if (n % d === 0) {
        esPrimoP2 = false;
        break;
      }
    }

    // este guarda los pareja si los dos son primos//
    if (esPrimoP && esPrimoP2) {
      if (parejasTexto !== "") {
        parejasTexto += " ";
      }
      parejasTexto += `(${p}, ${p + 2})`;
      cantidadParejas++;
    }
  }


  const resumenParejas = cantidadParejas === 0 ? "Sin parejas" : parejasTexto;
  console.log(`${resumenParejas} · Parejas: ${cantidadParejas} · Operaciones: ${operaciones}`);
}
```

---

## 🔍 Solución explicada paso a paso

1. **Limpieza y conversión de la entrada:**
   * Se convierte `entradaN` a texto con `String(entradaN)` y se eliminan espacios sobrantes en los extremos con `.trim()`.
   * Se transforma a tipo numérico con `Number(textoLimpio)` y se guarda en `N`.
2. **Validación de entrada:**
   * Si la cadena queda vacía (`""`), no es un número (`Number.isNaN(N)`), tiene decimales (`!Number.isInteger(N)`) o es menor que `2`, se imprime: `Entrada inválida: N debe ser un entero mayor o igual a 2.`.
   * Si `N > 100000`, se detiene con `Entrada inválida: N no puede superar 100.000.` para respetar el límite técnico.
3. **Inicialización de variables:**
   * `parejasTexto`: acumulador `string` (`""`) que guarda cada pareja encontrada usando `+=`.
   * `cantidadParejas`: contador entero de parejas (`0`).
   * `operaciones`: contador de divisiones `%` efectuadas (`0`).
4. **Ciclo externo (`for`):**
   * Recorre candidatos `p` desde `2` mientras `p + 2 <= N`.
   * Con `if (p > 2 && p % 2 === 0) { continue; }`, salta de inmediato los números pares mayores que `2`, pues nunca son primos.
5. **Prueba de primalidad interna (`for` + `break`):**
   * Evalúa primero `n = p`. Si `p` no es primo, usa `continue` en el ciclo externo para evitar evaluar `p + 2`.
   * Si `p` sí es primo, repite la prueba con `n = p + 2`.
   * Prueba divisores `d` desde `2` mientras `d * d <= n` (equivalente matemático de `d <= Math.sqrt(n)` sin calcular raíces decimales en cada iteración).
   * Suma `operaciones++` en cada división. Si `n % d === 0`, marca la bandera en `false` y corta el ciclo interno con `break`.
6. **Registro y salida final:**
   * Si tanto `p` como `p + 2` resultan primos (`esPrimoP && esPrimoP2`), concatena `(${p}, ${p + 2})` a `parejasTexto` con `+=` (separando con un espacio) e incrementa `cantidadParejas++`.
   * Al terminar el ciclo, imprime `Sin parejas` (si `cantidadParejas === 0`) o el listado acumulado, junto con el total de parejas y operaciones.

### Traza de ejecución (Ejemplo: `N = 6`)

| Paso | `p` | `p + 2 <= 6` | Acción sobre `p` | Acción sobre `p + 2` | `operaciones` | `parejasTexto` | `cantidadParejas` |
| :-: | :-: | :-: | :--- | :--- | :-: | :--- | :-: |
| 1 | `2` | `true` (`4 <= 6`) | `n = 2`: `2 * 2 <= 2` es `false` (0 ops) → `esPrimoP = true`. | `n = 4`: `d = 2` (`4 <= 4`), `4 % 2 === 0` → `esPrimoP2 = false`, `break`. | `1` | `""` | `0` |
| 2 | `3` | `true` (`5 <= 6`) | `n = 3`: `2 * 2 <= 3` es `false` (0 ops) → `esPrimoP = true`. | `n = 5`: `d = 2` (`4 <= 5`), `5 % 2 = 1`; `d = 3` (`9 <= 5` es `false`) → `esPrimoP2 = true`. | `2` | `"(3, 5)"` | `1` |
| 3 | `4` | `true` (`6 <= 6`) | `4 > 2 && 4 % 2 === 0` → ejecuta `continue` (salta). | No se evalúa. | `2` | `"(3, 5)"` | `1` |
| 4 | `5` | `false` (`7 <= 6`) | Termina el ciclo externo. | — | `2` | `"(3, 5)"` | `1` |

* **Salida impresa:** `(3, 5) · Parejas: 1 · Operaciones: 2`

---

## 🧪 Tabla de pruebas (Bitácora de ejecuciones)

| # | Tipo de caso | Entrada (`entradaN`) | Resultado esperado | Resultado obtenido | Estado |
| :-: | :--- | :---: | :--- | :--- | :-: |
| 1 | Enunciado | `"20"` | `(3, 5) (5, 7) (11, 13) (17, 19) · Parejas: 4` | `(3, 5) (5, 7) (11, 13) (17, 19) · Parejas: 4 · Operaciones: 25` | ✅ |
| 2 | Enunciado | `"6"` | `(3, 5) · Parejas: 1` | `(3, 5) · Parejas: 1 · Operaciones: 2` | ✅ |
| 3 | Enunciado (borde) | `"4"` | `Sin parejas · Parejas: 0` | `Sin parejas · Parejas: 0 · Operaciones: 1` | ✅ |
| 4 | Enunciado (borde) | `"1"` | `Entrada inválida: N debe ser un entero mayor o igual a 2.` | `Entrada inválida: N debe ser un entero mayor o igual a 2.` | ✅ |
| 5 | Caso propio (mínimo válido) | `"2"` | `Sin parejas · Parejas: 0` | `Sin parejas · Parejas: 0 · Operaciones: 0` | ✅ |
| 6 | Caso propio (medición `N = 100`) | `"100"` | `(3, 5) (5, 7) (11, 13) (17, 19) (29, 31) (41, 43) (59, 61) (71, 73) · Parejas: 8` | `(3, 5) (5, 7) (11, 13) (17, 19) (29, 31) (41, 43) (59, 61) (71, 73) · Parejas: 8 · Operaciones: 261` | ✅ |
| 7 | Caso propio (medición `N = 1.000`) | `"1000"` | `(3, 5) ... (881, 883) · Parejas: 35` | `(3, 5) ... (881, 883) · Parejas: 35 · Operaciones: 5904` | ✅ |
| 8 | Caso propio (medición `N = 10.000`) | `"10000"` | `(3, 5) ... (9929, 9931) · Parejas: 205` | `(3, 5) ... (9929, 9931) · Parejas: 205 · Operaciones: 131324` | ✅ |
| 9 | Caso propio (texto no numérico) | `"abc"` | `Entrada inválida: N debe ser un entero mayor o igual a 2.` | `Entrada inválida: N debe ser un entero mayor o igual a 2.` | ✅ |
| 10 | Caso propio (límite > 100.000) | `"100001"` | `Entrada inválida: N no puede superar 100.000.` | `Entrada inválida: N no puede superar 100.000.` | ✅ |

### Registro de incidencias resueltas
* **`SyntaxError: Illegal continue statement`:** Ocurrió cuando una llave `}` adicional cerró prematuramente el ciclo `for` externo antes del `if (!esPrimoP) { continue; }`. Al reubicar las llaves, los 10 casos pasaron correctamente.
* **Ruta de entrega duplicada:** Se corrigió la carpeta `semana-01/semana-01/` para dejar la entrega en `js-retos/semana-01/dia-02-condicionales-y-ciclos/dificil-primos-gemelos/`.
* **Ajuste del breakpoint y panel `Watch`:** El breakpoint se movió de la línea en blanco `45` a la instrucción `operaciones++;` en la línea `46`, y en `Watch` se corrigió una expresión `+` residual (`Uncaught SyntaxError`) reemplazándola por `operaciones`.

---

## 📊 Tabla `N | operaciones`

| `N` | Parejas encontradas | `operaciones` | Factor de crecimiento vs. fila anterior |
| :---: | :---: | :---: | :---: |
| `100` | `8` | `261` | — |
| `1.000` | `35` | `5904` | `×22.6` (al multiplicar `N` por `10`) |
| `10.000` | `205` | `131324` | `×22.2` (al multiplicar `N` por `10`) |

*(Referencia adicional: para `N = 20`, el algoritmo realiza `25` divisiones).*

---

## ⚡ Complejidad algorítmica (Big O)

* **Complejidad temporal: `O(N · √N)`**
  * **Justificación:** El ciclo externo recorre aproximadamente `N / 2` candidatos impares hasta `N` (crecimiento lineal `O(N)`). Para cada candidato `p` (y para `p + 2` cuando `p` es primo), el ciclo interno prueba divisores desde `2` hasta `√n` gracias a la condición `d * d <= n` (costo máximo `O(√N)`). Al estar anidados, la cota superior en el peor caso es `O(N · √N)`, mucho más eficiente que probar divisores hasta `n - 1` (`O(N²)`).
  * **Evidencia en los datos medidos:** Al multiplicar `N` por `10`, las operaciones crecieron **`×22.6`** (de `100` a `1.000`) y **`×22.2`** (de `1.000` a `10.000`), y de `100` a `10.000` (`N × 100`) las divisiones subieron **`~503×`** en lugar de `10.000×` como ocurriría en `O(N²)`. Además, se mantiene por debajo del salto teórico puro de `10 × √10 ≈ 31.6` gracias a los cortes con `break`, el filtrado con `continue` y la menor densidad de números primos en rangos altos.
* **Complejidad espacial: `O(1)` auxiliar**
  * **Justificación:** No se utilizan arreglos ni objetos; solo se reservan variables primitivas de tamaño fijo (`parejasTexto`, `cantidadParejas`, `operaciones`, `p`, `d`, `n`, `esPrimoP`, `esPrimoP2`). Si se contabiliza el texto final acumulado en `parejasTexto`, su longitud crece de manera proporcional al número de parejas de primos gemelos encontradas hasta `N`.

---

## 🐛 Depuración (Breakpoint y Panel Watch)

Captura tomada con el depurador de **VS Code (GitHub Codespaces · `Run And Debug`)** pausado en la **línea 46** (`operaciones++;`), dentro del ciclo `for` interno que verifica si `p + 2` es primo, con las variables **`n`**, **`d`** y **`operaciones`** monitoreadas en el panel **Watch**:

| Elemento observado | Valor en pausa | Significado en ese instante |
| :--- | :---: | :--- |
| Archivo y línea | `index.js:46` | Justo antes de ejecutar `operaciones++;` en el segundo ciclo interno |
| `p` (en `Variables`) | `3` | Candidato actual del ciclo externo (`esPrimoP = true`) |
| `n` (en `Watch`) | `5` | Compañero `p + 2` siendo evaluado (`3 + 2`) |
| `d` (en `Watch`) | `2` | Primer divisor probado (`2 * 2 <= 5`) |
| `operaciones` (en `Watch`) | `1` | Divisiones acumuladas hasta ese momento (`4 % 2` de la iteración anterior) |

![Captura del breakpoint en línea 46 con n, d y operaciones en el panel Watch](./captura-devtools.png).
