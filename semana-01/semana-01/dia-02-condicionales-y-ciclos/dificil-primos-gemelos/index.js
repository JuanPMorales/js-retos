/*dia-02-mini-reto-2  dificil-primos-gemelos*/

/*en la constante entradaN
cambie el numero dependiendo del caso que quiera
probar*/

const entradaN = "20";
const textoLimpio = String(entradaN).trim();
const N = Number(textoLimpio);



/* este sirve para poner de condiciones para que se inicie el  for*/

if (textoLimpio === "" || Number.isNaN(N)|| !Number.isInteger(N)|| N < 2) {
    
    console.log("Entrada invalida: N debe ser un entero mayor o igual a 2.");

} else if  (N> 100000){
    console.log("entrada invalida: N no puede superar los 100.000");

} else{

    let parejasTexto = "";
    let cantidadParejas= 0;
    let operaciones = 0;

    for (let p= 2 ; p + 2 <= N; p++){
        if(p > 2 && p% 2 ===0){
            continue;
        }

    }

    /*con esto sabemos  si un numero es primo para el primer numero*/

    let n = p;
    let esPrimoP = true;

    for (let d = 2; d * d <= n; d++) {
      operaciones++; 
      if (n % d === 0) {
        esPrimoP = false;
        break; //
      }
    }
    
    /* con este sabemos si es primo el segundo*/

    if (!esPrimoP) {
      continue;
    }

    n = p + 2;
    let esPrimoP2 = true;

    for (let d = 2; d * d <= n; d++) {
      operaciones++; 
      if (n % d === 0) {
        esPrimoP2 = false;
        break; 
      }
    }


    /* con este guardamos la pareja si sabemos que ambos son  primos*/

    if (esPrimoP && esPrimoP2) {
      if (parejasTexto !== "") {
        parejasTexto += " ";
      }
      parejasTexto += `(${p}, ${p + 2})`;
      cantidadParejas++;
    }

    
        const resumenParejas = cantidadParejas === 0 ? "Sin parejas" : parejasTexto;
        console.log(`${resumenParejas} · Parejas: ${cantidadParejas} · Operaciones: ${operaciones}`);
  }















}