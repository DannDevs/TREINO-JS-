let nome = "Daniel";
let idade = 10;
let ativo = true



if (idade >= 18) {
    console.log("Pode Dirigir")
}
else{
    console.log("Nao Pode Dirigir")
}


for(let i = 0;i <= 5;i++){
    console.log(i)
}

let num1 = 10
let num2 = 20

function soma(a,b){
    return a + b
}

console.log(soma(num1,num2))

const soma2 = (a,b) => a + b

console.log(soma2(num1,num2))



const pessoa = {
    nome:"Daniel",
    idade:10,
    ativo: true
}

if (pessoa.ativo == true){
    console.log("Usuario Ativo")
}

const numeros = [1,2,3,4]

console.log(numeros[0])
console.log(numeros.length)


const usuario = {
    nome:"Daniel",
    idade:28,
    ativo:true,
    notas:[7,8,6]
}

console.log(usuario.nome)

if (usuario.idade >= 18){
    console.log("Maior de idade")
}
else{
    console.log("Menor de idade")
}

let media = 0;

for(let i = 0;i < usuario.notas.length;i++){
    media += usuario.notas[i]
}
media = media / usuario.notas.length

if(media >= 7){
    console.log(`Nota Media foi ${media} = Aprovado`)
}
else{
    console.log("Reprovado")
}





