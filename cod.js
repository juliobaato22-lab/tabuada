function gerarTabuada() {
    const numero = parseInt(document.getElementById("numero").value);
    const resultado = document.getElementById("resultado");
    
    resultado.innerHTML = "";

    if (isNaN(numero)) {
        resultado.innerHTML = "<p>Por favor, digite um número válido.</p>";
        return;
    }


    for (let i = 1; i <= 50; i++) {
        const linha = document.createElement("p");
        linha.textContent = `${numero} x ${i} = ${numero * i}`;
        resultado.appendChild(linha);
    }
}
