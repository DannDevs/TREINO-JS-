let nome = "Daniel";
let idade = 17;

const nomet = "Daniel";
const idadet = 20;
const ativo = true;
const tipo = null;
let valor;

const pessoa = {
    nome:"Daniel",
    idade:8
};

const numeros = [1,2,3,4]
console.log(typeof(ativo))

if (idade >= 18) {
    console.log("Maior De Idade")
}
else if(idade < 18){
    console.log("Menor De Idade")   
}
else{
    console.log("Menor de idade")
}

idade = 20
let temcnh = true

if(idade >= 18 && temcnh === true){
    console.log("HABILITADO")
}
else if(idade <= 18 || temcnh == false){
    console.log("NAO HABILITADO")
}

for(let i = 1; i <= 5; i++){
    console.log(i)
}

let a = 20;
let b = 10;

function soma(a,b){
    return console.log(a + b)
}

soma(a,b)

const soma2 = (a,b) => {
    return a + b;
};

console.log(soma2(a,b))


// PARTE 2


const usuario = {
    nome:"Daniel",
    idade:20,
    ativo:true
}

if (usuario.ativo === true){
    console.log("Usuario Ativo")
}

let idadec = 10

if(idade >=18){
    console.log("Maior de idade")
}
else{
    console.log("Menor de idade")
}


for(let i = 1;i < 5;i++){
    console.log(i)
}