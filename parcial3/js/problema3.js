/*problema 3*/
function numAlreves(){
      const num = document.getElementById("numInvertir").value;

    if (num === "") {
        mostrarResultado('danger', 'resultado3', "Debe ingresar un número.");
        return;
    }

    let invertido = num.split("").reverse().join("");

    mostrarResultado('success', 'resultado3', 
        `Número invertido: ${invertido}`
    );
}
function mostrarResultado(tipo, idContenedor, mensaje) {
    const div = document.getElementById(idContenedor);
    div.className = `alert alert-${tipo} mt-3`; 
    div.textContent = mensaje;
}


