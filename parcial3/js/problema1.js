function calcularCalificacion(){

    const p1 = parseFloat(document.getElementById("p1").value);
    const p2 = parseFloat(document.getElementById("p2").value);
    const p3 = parseFloat(document.getElementById("p3").value);

    const resultado = document.getElementById("resultado");

    if (isNaN(p1) || isNaN(p2) || isNaN(p3)) {
        mostrarMensaje('danger', 'Por favor ingresa las tres notas de parciales.');
        return;
    }

    const promedio100 = (p1 + p2 + p3) / 3; 
    
    
    const aporteParciales = promedio100 * 0.60; 
 

    const metas = { A: 91, B: 81, C: 71, D: 61 };

   
   function calcularNecesaria(meta) {
    const necesaria = (meta - aporteParciales) / 0.40;

    
    if (necesaria <= 0) return "0.00 (ya asegurado)";

    if (necesaria > 100) {
        return "Imposible (requiere más de 100%)";
    }

    return necesaria.toFixed(2);
}

   

    const texto = `
     <b>Nota mínima necesaria en el examen final (0-100):</b><br>
     A (>= ${metas.A}): ${calcularNecesaria(metas.A)}<br>
     B (>= ${metas.B}): ${calcularNecesaria(metas.B)}<br>
     C (>= ${metas.C}): ${calcularNecesaria(metas.C)}<br>
     D (>= ${metas.D}): ${calcularNecesaria(metas.D)}<br>
    
    `;

    resultado.innerHTML = texto;
    mostrarMensaje('success', 'Cálculo realizado.');
}

function mostrarMensaje(tipo, mensaje) {
    const msg = document.getElementById("mensaje");
    msg.className = `alert alert-${tipo} mt-3`;
    msg.textContent = mensaje;
}
