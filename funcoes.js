'use strict'

//Exercício 2
const res = document.getElementById("result") 

function somar(){
    let v1 = Number(document.getElementById('n1').value)
    let v2 = Number(document.getElementById('n2').value)
    res.innerHTML = `A operação escolhida foi SOMA<br> ${v1} + ${v2} = ${v1 + v2}`
}
function subtrair(){
    let v1 = Number(document.getElementById('n1').value)
    let v2 = Number(document.getElementById('n2').value)
    res.innerHTML = `A operação escolhida foi SUBTRAÇÃO<br> ${v1} - ${v2} = ${v1 - v2}`
}
function dividir(){
    let v1 = Number(document.getElementById('n1').value)
    let v2 = Number(document.getElementById('n2').value)
    res.innerHTML = `A operação escolhida foi DIVISÃO<br> ${v1} / ${v2} = ${v1 / v2}`
}
function multiplicar(){
    let v1 = Number(document.getElementById('n1').value)
    let v2 = Number(document.getElementById('n2').value)
    res.innerHTML = `A operação escolhida foi MULTIPLICAÇÃO<br> ${v1} * ${v2} = ${v1 * v2}`
}

//Exercício 2
const exibir = document.getElementById("exibir2")

function calcularDesconto(){
    let quant = Number(document.getElementById("quant").value)
    let preco = Number(document.getElementById("preco").value)
    let total = quant * preco

    if (quant <= 5 && quant > 0){
        let d2 = total * 0.02
        exibir.innerHTML = `
        Total a pagar sem desconto: R$${total}<br>
        Total a pagar com desconto de 2%: R$${(total - d2).toFixed(2)}<br>
        O desconto foi de R$${d2.toFixed(2)}`
        
    }
    else if (quant < 10){
        let d3 = total * 0.03
        exibir.innerHTML = `
        Total a pagar sem desconto: R$${total}<br>
        Total a pagar com desconto de 3%: R$${(total - d3).toFixed(2)}<br>
        O desconto foi de R$${d3.toFixed(2)}`
    }
    else if (quant >= 10){
        let d5 = total * 0.05
        exibir.innerHTML = `
        Total a pagar sem desconto: R$${total}<br>
        Total a pagar com desconto de 5%: R$${(total - d5).toFixed(2)}<br>
        O desconto foi de R$${d5.toFixed(2)}`
    }
    else {
        exibir.innerHTML = ("A quantidade não pode ser negativa")
    }
}

//Exercício 3
const resp = document.getElementById("resp3")

function exibirSalario(){
    let nivel = Number(document.getElementById("niv").value)
    let aulas = Number(document.getElementById("aulas").value)

    if(nivel = 1){
        resp.innerHTML = `Seu salário será de: R$${12.00 * aulas}`
    }
    else if(nivel = 2){
        resp.innerHTML = `Seu salário será de: R$${17.00 * aulas}`
    }
    else if(nivel = 3){
        resp.innerHTML = `Seu salário será de: R$${25.00 * aulas}`
    }
}

//Exercício 4
const imcResp = document.getElementById("imcResult")

function calcularImc(){
    let peso = Number(document.getElementById("peso").value)
    let altura = Number(document.getElementById("alt").value)
    let calc = (peso / (altura * altura))

    if (calc <= 16.9){
        imcResp.innerHTML = `
        Seu IMC é de ${(calc).toFixed(2)}<br>
        Você está MUITO ABAIXO DO PESO
        `
    }
    else if (calc <= 18.4){
        imcResp.innerHTML = `
        Seu IMC é de ${calc.toFixed(2)}<br>
        Você está ABAIXO DO PESO
        `
    }
    else if (calc <= 24.9){
        imcResp.innerHTML = `
        Seu IMC é de ${calc.toFixed(2)}<br>
        Você está com PESO NA MÉDIA
        `
    }
    else if (calc <= 29.9){
        imcResp.innerHTML = `
        Seu IMC é de ${calc.toFixed(2)}<br>
        Você está ACIMA DO PESO
        `
    }
    else if (calc <= 34.9){
        imcResp.innerHTML = `
        Seu IMC é de ${calc.toFixed(2)}<br>
        Você está com OBESIDADE GRAU I
        `
    }
    else if (calc <= 39.9){
        imcResp.innerHTML = `
        Seu IMC é de ${calc.toFixed(2)}<br>
        Você está com OBESIDADE GRAU II
        `
    }
    else {
        imcResp.innerHTML = `
        Seu IMC é de ${calc.toFixed(2)}<br>
        Você está com OBESIDADE GRAU III
        `
    }
}
