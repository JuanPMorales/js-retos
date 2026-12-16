// Parte de Juan Pablo
// Variables


function validar(mes, anio){
    let validacionMes = Number(mes)
    let validacionAnio = Number(anio)

    // console.log(validacionAnio, validacionMes);


    let entradaValidar = true

    // validación mes y año
    if(Number.isNaN(validacionMes)){
        console.error("Entrada inválida: el mes debe ser un número");
        entradaValidar = false
    } else if (validacionMes < 1 || validacionMes > 12){
        console.error("Entrada inválida: el mes debe estar entre 1 y 12")
        entradaValidar = false
    } else if (Number.isInteger(validacionMes) !== true ){
        console.error("Entrada inválida: el mes debe de ser un número entero");
        entradaValidar = false
    } else if(Number.isNaN(validacionAnio)){
        console.error("Entrada inválida: el año debe ser un número");
        entradaValidar = false
    } else if(validacionAnio <= 0){
        console.error("Entrada inválida: el año debe ser mayor que 0");
        entradaValidar = false
    } else if(!Number.isInteger(validacionAnio)){
        console.error("Entrada inválida: el año debe de ser un número entero");
        entradaValidar = false
    }


    // Logica año bisiesto 

    if(entradaValidar) {
        const anio = validacionAnio

        const esBisiesto = (anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0

        let diaMes

        switch (validacionMes) {
            case 1:
            case 3:
            case 5:
            case 7:
            case 8:
            case 10:
            case 12:
                diaMes = 31
                break

            case 2:
                diaMes = esBisiesto ? 29 : 28;
                break

            case 4:
            case 6:
            case 9:
            case 11:
                diaMes = 30
                break
            default:
                console.log("Mes no encontrado ");

        }

        console.log(`El mes ${validacionMes} del año ${validacionAnio} tiene ${diaMes} días.`);
    }

}

validar(2, 2024)
validar(2, 1900)
validar(2, 2000)
validar(11, 2026)
validar(13, 2026)
validar("abc", 2026)