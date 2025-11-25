function calcularDia() {
    const num = parseInt(document.getElementById("numdia").value);

    if (isNaN(num) || num < 1 || num > 365) {
        mostrarResultado('danger', 'resultado2', "Ingrese un número entre 1 y 365.");
        return;
    }

    const meses = [
        { nombre: "enero", dias: 31 },
        { nombre: "febrero", dias: 28 },
        { nombre: "marzo", dias: 31 },
        { nombre: "abril", dias: 30 },
        { nombre: "mayo", dias: 31 },
        { nombre: "junio", dias: 30 },
        { nombre: "julio", dias: 31 },
        { nombre: "agosto", dias: 31 },
        { nombre: "septiembre", dias: 30 },
        { nombre: "octubre", dias: 31 },
        { nombre: "noviembre", dias: 30 },
        { nombre: "diciembre", dias: 31 }
    ];

    let mes = "";
    let diaMes = num;

    for (let i = 0; i < meses.length; i++) {
        if (diaMes > meses[i].dias) {
            diaMes -= meses[i].dias;
        } else {
            mes = meses[i].nombre;
            break;
        }
    }

    mostrarResultado(
        'success',
        'resultado2',
        `Día ${num} corresponde al ${String(diaMes).padStart(2, '0')} de ${mes}.`
    );
}

function mostrarResultado(tipo, idContenedor, mensaje) {
    const div = document.getElementById(idContenedor);
    div.className = `alert alert-${tipo} mt-3`; 
    div.textContent = mensaje;
}
