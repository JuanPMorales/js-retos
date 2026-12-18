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


