function converter() {
    const valor = parseFloat(document.getElementById("valor").value);
    const tipo = document.getElementById("tipo").value;

    const taxa1 = 5.03;
    const taxa2 = 1.17;
    const taxa3 = 5.89;

    let resultado;

    if(tipo === "real-dolar"){
        resultado = valor / taxa1;
    }
    if(tipo === "dolar-real"){
        resultado = valor * taxa1;
    }
    if(tipo === "dolar-euro"){
        resultado = valor * taxa2;
    }
    if(tipo ==="euro-dolar"){
        resultado = valor / taxa2;
    }
    if(tipo === "real-euro"){
        resultado = valor / taxa3;
    }
    if(tipo === "euro-real"){
        resultado = valor * taxa3;
    }
    document.getElementById("resultado").innerText =
    "Resultado: "+ resultado.toFixed(2);
}