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