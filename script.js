function ejecutarPrograma() {
    let sumaImpares = 0;
    let sumaPares = 0;
    let cantidadPares = 0;
    while (true) {
        let numero = parseInt(prompt("Ingrese un número (0 para terminar):"));
        if (numero === 0) break;
        if (isNaN(numero)) continue;
        if (numero % 2 === 0) {
            sumaPares += numero;
            cantidadPares++;
        } else {
            sumaImpares += numero;
        }
    }
    let promedioPares = cantidadPares ? (sumaPares / cantidadPares).toFixed(2) : 0;
    document.getElementById("resultado").innerHTML = `
        <div class="alert alert-info">
            Suma de impares: ${sumaImpares}<br>
            Promedio de pares: ${promedioPares}
        </div>`;
}