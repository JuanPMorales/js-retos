// Comprueba si un carácter es un número entre 0 y 9.
const esDigito = (caracter) => {
    return caracter >= "0" && caracter <= "9";
};

// La X representa 10, pero solamente en la posición 9.
function valorCaracter(caracter, posicion) {
    if (caracter.toUpperCase() === "X" && posicion === 9) {
        return 10;
    }

    if (esDigito(caracter)) {
        return Number(caracter);
    }

    return null;
}

// Comprueba si un ISBN-10 cumple todas las condiciones.
function esIsbn10Valido(isbn) {
    // Comprobar que tenga exactamente 10 caracteres.
    if (isbn.length !== 10) {
        return false;
    }

    let suma = 0;
    for (let i = 0; i < isbn.length; i++) {

        let valor = valorCaracter(isbn[i], i);


        if (valor === null) {
            return false;
        }

        suma += valor * (10 - i);
    }

    return suma % 11 === 0;
}

// Prueba de si es DIgito

console.assert(
    esDigito("5") === true,
    "Error: 5 debería ser un dígito"
);

console.assert(
    esDigito("X") === false,
    "Error: X no debería ser un dígito"
);


console.assert(
    valorCaracter("5", 0) === 5,
    "Error: debería retornar 5"
);

console.assert(
    valorCaracter("X", 9) === 10,
    "Error: X en posición 9 debería valer 10"
);

console.assert(
    valorCaracter("X", 0) === null,
    "Error: X no debería ser válida en posición 0"
);

console.assert(
    valorCaracter("A", 3) === null,
    "Error: A debería retornar null"
);


// Ejemplos del enunciado.

console.assert(
    esIsbn10Valido("0306406152") === true,
    "Error: ISBN válido"
);

console.assert(
    esIsbn10Valido("123456789X") === true,
    "Error: ISBN con X válido"
);

console.assert(
    esIsbn10Valido("0306406153") === false,
    "Error: ISBN inválido"
);

console.assert(
    esIsbn10Valido("12345") === false,
    "Error: longitud incorrecta"
);

console.assert(
    esIsbn10Valido("X123456789") === false,
    "Error: X en posición incorrecta"
);


// Casos propios.

console.assert(
    esIsbn10Valido("0000000000") === true,
    "Error: ISBN de ceros"
);

console.assert(
    esIsbn10Valido("0000000001") === false,
    "Error: último dígito incorrecto"
);

console.log("Todas las pruebas finalizaron correctamente.");