# Validador de ISBN-10

> "Un dígito de control es una pregunta que el número se hace a sí mismo."

La biblioteca Libro Abierto recibe ISBN-10 escritos a mano y muchos traen errores. Este reto es un validador que detecta cuáles son correctos, armado con funciones pequeñas y puras.

## Enunciado

Un ISBN-10 tiene 10 caracteres: 9 dígitos y un dígito de control, que puede ser de 0 a 9 o una `X` (que vale 10). Es válido si la suma de cada carácter multiplicado por su peso (10, 9, 8 ... 1) es divisible entre 11.

- **Entrada:** un string `isbn` sin guiones.
- **Salida:** `true` si el ISBN es válido, `false` si no.
- **Restricciones:**
  - Cada función tiene una sola responsabilidad.
  - No se usan variables globales.
  - Sin arreglos ni métodos de string avanzados (solo `length`, índice `[i]` y `toUpperCase`).

## Funciones

| Función | Qué hace |
|---|---|
| `esDigito(caracter)` | Devuelve `true` si el carácter está entre `"0"` y `"9"`. |
| `valorCaracter(caracter, posicion)` | Devuelve el valor numérico del carácter. La `X` vale 10 solo en la posición 9; si el carácter no es válido, devuelve `null`. |
| `esIsbn10Valido(isbn)` | Recorre el ISBN, suma los valores ponderados y revisa si el total es múltiplo de 11. |

## Cómo funciona

1. **Revisar la longitud.** Si el string no tiene exactamente 10 caracteres, se devuelve `false` de una vez.
2. **Recorrer cada carácter** con un `for`, con `i` de 0 a 9.
3. **Convertir el carácter a número** con `valorCaracter(isbn[i], i)`. Si devuelve `null` (letra rara, símbolo o una `X` fuera de la última posición), el ISBN es inválido y se corta ahí.
4. **Aplicar el peso.** El peso de la posición `i` es `10 - i`, así que el primer carácter pesa 10 y el último pesa 1. Se suma `valor * (10 - i)` a la suma total.
5. **Comprobar el módulo.** Al terminar, el ISBN es válido si `suma % 11 === 0`.

Como `valorCaracter` pasa el carácter por `toUpperCase()`, una `x` minúscula en la última posición también se acepta.

### Traza de `"0306406152"`

| i | Carácter | Valor | Peso | Producto |
|---|---|---|---|---|
| 0 | 0 | 0 | 10 | 0 |
| 1 | 3 | 3 | 9 | 27 |
| 2 | 0 | 0 | 8 | 0 |
| 3 | 6 | 6 | 7 | 42 |
| 4 | 4 | 4 | 6 | 24 |
| 5 | 0 | 0 | 5 | 0 |
| 6 | 6 | 6 | 4 | 24 |
| 7 | 1 | 1 | 3 | 3 |
| 8 | 5 | 5 | 2 | 10 |
| 9 | 2 | 2 | 1 | 2 |

Suma total = 132, y `132 % 11 = 0`, así que devuelve `true`.

### Traza de `"123456789X"`

Los nueve primeros productos suman 210 (10 + 18 + 24 + 28 + 30 + 30 + 28 + 24 + 18). La `X` está en la posición 9, así que vale 10, y 10 × 1 = 10. La suma total es 220, que es 11 × 20, así que devuelve `true`.

## Pruebas

Las pruebas están en `pruebas.js` y usan `console.assert`. Primero se prueban las funciones auxiliares por separado y después la función principal.

| Entrada | Esperado | Obtenido | Nota |
|---|---|---|---|
| `"0306406152"` | `true` | `true` | Ejemplo del enunciado (suma 132) |
| `"123456789X"` | `true` | `true` | Ejemplo con X (suma 220) |
| `"0306406153"` | `false` | `false` | Último dígito alterado (suma 133) |
| `"12345"` | `false` | `false` | Caso borde: longitud distinta de 10 |
| `"X123456789"` | `false` | `false` | Caso borde: X fuera de la última posición |
| `"0000000000"` | `true` | `true` | Caso propio: suma 0, que es múltiplo de 11 |
| `"0000000001"` | `false` | `false` | Caso propio: suma 1, no es múltiplo de 11 |

Para correrlas: `node pruebas.js`. Si todo pasa, la consola muestra "Todas las pruebas finalizaron correctamente." y `console.assert` no imprime ningún error.

## Complejidad

Sea `n` la longitud del string de entrada.

- **Tiempo: O(n).** Lo único que depende del tamaño es el ciclo de `esIsbn10Valido`, que visita cada carácter una vez. Dentro del ciclo, `valorCaracter` y `esDigito` hacen un número constante de comparaciones. Como la longitud se valida primero, el ciclo nunca pasa de 10 vueltas, así que en la práctica el costo es constante.
- **Espacio: O(1).** Solo se guardan unas pocas variables numéricas (`suma`, `i`, `valor`), sin importar el tamaño de la entrada. No se crean arreglos ni copias del string.