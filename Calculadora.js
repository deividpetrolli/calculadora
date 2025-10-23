function soma(){
    n = parseFloat(document.getElementById('num').value)
    n2 = parseFloat(document.getElementById('num2').value)

    let soma= n + n2
    alert("A soma dos numéros é: " + soma)
}

function subtracao(){
    n = parseFloat(document.getElementById('num').value)
    n2 = parseFloat(document.getElementById('num2').value)

    let sub = n - n2
    alert("A soma dos numéros é: " + sub)
}

function divisao(){
    n = parseFloat(document.getElementById('num').value)
    n2 = parseFloat(document.getElementById('num2').value)

    let div = n / n2
    alert("A soma dos numéros é: " + div)
}

function multiplicacao(){
    n = parseFloat(document.getElementById('num').value)
    n2 = parseFloat(document.getElementById('num2').value)

    let mul = n * n2
    alert("A soma dos numéros é: " + mul)
}

function encerrar(){
    window.close()
}