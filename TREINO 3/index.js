const numeros = [1, 2, 3, 4];

const dobrados = numeros.map(n => n * 2)

console.log(dobrados)

const alunos = [
    { nome: "Daniel",nota:8 },
    { nome: "Ana",nota:9 }
]

const nomes = alunos.map(a => a.nome)

console.log(nomes)

const notas = alunos.filter(a => a.nota >= 8)

console.log(notas)


const soma = alunos.reduce((total,a) => total + a.nota,0)

console.log(soma)

const alunos1 = [
    {nome:"Daniel",nota:5},
    {nome:"Lucas",nota:10},
    {nome:"Pedro",nota:6},
    {nome:"Julio",nota:8},
    {nome:"Ana",nota:4}
]

const nomesalunos = alunos1.map(a => a.nome)
console.log(nomesalunos)

const aprovados = alunos1.filter(a=> a.nota >= 7)
console.log(aprovados)

const mediaturma = alunos1.reduce((total,a) => total + a.nota,0)

mediageral = mediaturma / alunos1.length

console.log(mediageral)

const passou = alunos1.filter(a => a.nota >= 7)

console.log(passou.length)

const reprovados = alunos1.filter(a=> a.nota < 7)

const nomereprovados = reprovados.map(a => a.nome )

console.log(nomereprovados)




const medicamentos = [
    {nome:"dipirona",preco:10},
    {nome:"paracetamol",preco:40},
    {nome:"rivotril",preco:20}
]

const valores = medicamentos.reduce((total,a) => total + a.preco,0)
console.log(valores)

const nomesmedicamentos = medicamentos.map(a => a.nome)
console.log(nomesmedicamentos)