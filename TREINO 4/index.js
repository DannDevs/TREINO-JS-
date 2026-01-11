const titulo = document.getElementById("titulo");
titulo.innerHTML = "Olá Daniel!";



// const input = document.querySelector("#nome")
// const inputpreco = document.querySelector("#preco")


// const mostrarnome = (input) => {
//     console.log(input)
// } 


// document.getElementById("btn").addEventListener("click", () =>{
//     alert("Clicou!");
//     mostrarnome(input.value)
// })

// fetch("http://127.0.0.1:8000/produtos/")
//     .then(res => res.json())
//     .then(date => {
//         const html = date.map(produto => 
//             `
//             <input type="text" value="${produto.referencia}">
//             <input type="text" value="${produto.descricao}">
//             <input type="text" value="${produto.preco}">
//             <input type="text" value="${produto.saldo}">
//             <br>
//             `).join("") 
//             document.getElementById("form-produtos").innerHTML = html
//     })


const deletarcliente = (id) => {
    fetch(`http://127.0.0.1:8000/clientes/${id}`,{
        method:"DELETE",
    })
    .then(res => {
        if(res.ok){
            console.log("Deletado com sucesso")
            carregarclientes()
        }
        else{
            console.log("Erro")
        }
    })
}




const carregarclientes = () => {
    fetch("http://127.0.0.1:8000/clientes/")
    .then(res => res.json())
    .then(clientes => {
        const container = document.getElementById("form-clientes")
        container.innerHTML = "";
        console.log(clientes)
        clientes.forEach(cliente =>{
            const inputid = document.createElement("input")
            inputid.value = cliente.id
            const inputa = document.createElement("input")
            inputa.value = cliente.ativo
            const inputnome = document.createElement("input")
            inputnome.value = cliente.nome
            const btndeletar = document.createElement("button")
            btndeletar.innerHTML = "Excluir"

            btndeletar.addEventListener("click", () => {
                    deletarcliente(cliente.id)
                })

            const br = document.createElement("br")

            container.appendChild(inputid)
            container.appendChild(inputa)
            container.appendChild(inputnome)
            container.appendChild(btndeletar)
            container.appendChild(br)
            
        })
    })
}

carregarclientes()

document.getElementById("salvarcli").addEventListener("click", () =>{
    const nome = document.querySelector("#nome").value
    fetch("http://127.0.0.1:8000/clientes/cadastro/",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            nome:nome
        })

    })
    .then(res => {
        if(res.ok){
            console.log("Cadastrado com sucesso")
            carregarclientes()
        }
        else{
            console.log("Erro ao cadastrar")
        }
        return res.json()
    })
})


const deletarproduto = (id) => {
    fetch(`http://127.0.0.1:8000/produtos/${id}`,{
        method:"DELETE",
    })
    .then(res => {
        if(res.ok){
            console.log("Deletado Com Sucesso")
            carregarprodutos()
        }
    })
}







function carregarprodutos(){
    fetch("http://127.0.0.1:8000/produtos/")
    .then(res => res.json())
    .then(produtos =>{
        const container = document.getElementById("form-produtos")
        container.innerHTML = "";

        produtos.forEach(produto => {
            const inputRef = document.createElement("input")
            inputRef.value = produto.referencia
            const inputDesc = document.createElement("input")
            inputDesc.value = produto.descricao
            const inputPre = document.createElement("input")
            inputPre.value = produto.preco
            const inputSaldo = document.createElement("input")
            inputSaldo.value = produto.saldo
            const btndeletar = document.createElement("button")
            btndeletar.innerHTML = "Excluir"
            
            btndeletar.addEventListener("click", () => {
                deletarproduto(produto.id)
            })

            const br = document.createElement("br")
            
            container.appendChild(inputRef)
            container.appendChild(inputDesc)
            container.appendChild(inputPre)
            container.appendChild(inputSaldo)
            container.appendChild(btndeletar)
            container.appendChild(br)
        });

    })
}


carregarprodutos();

    document.getElementById("salvar").addEventListener("click", () =>{
    const descricao = document.querySelector("#descricao").value
    const preco = document.querySelector("#preco").value
    const referencia = document.querySelector("#referencia").value

    fetch("http://127.0.0.1:8000/produtos/cadastro/",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            descricao: descricao,
            referencia:referencia,
            preco: preco
        })
    })
    .then(res => res.json())
    .then(date =>{
        
        console.log("Salvo:",date)
    })
})
