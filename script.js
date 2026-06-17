// Cadastrar Cliente: O usuário pode inserir um nome e um e-mail e salvar na API.
const enviar = document.getElementById("button")


enviar.addEventListener("click", ()=>{
const email = document.getElementById("email").value
const nome = document.getElementById("nome").value.toUpperCase()
    const url = "https://crudcrud.com/api/4a8989f03d5b4a4d80db42c38904f3e0/clientes"
    fetch(url, {
        method: "POST",
        headers: {
            "Content-Type" : "application/json"
        },
        body: JSON.stringify({
            email : email,
            nome : nome
        })
    })

        .then(res =>{
            if(!res.ok){
                throw new Error("Erro na requisição");               
            }

            return res.json()
        })


        .then(data=>{
                          
            const li = document.createElement("li")
            li.innerHTML = `NOME: ${data.nome} | EMAIL: ${data.email} <button onclick="deletar('${data._id}')">X</button>`
            const ul = document.getElementById("listaDeclientes")
            ul.appendChild(li);
        })

        


})

// busca a lista de clientes no crucrud
addEventListener("DOMContentLoaded",()=>{
    fetch("https://crudcrud.com/api/4a8989f03d5b4a4d80db42c38904f3e0/clientes")


    .then(res =>{
        if(!res.ok){
            throw new Error("Erro na requisição");                       
        }
        return res.json()

        })

        .then(data=>{
            const ul = document.getElementById("listaDeclientes")
            data.forEach(cliente => {
            const li = document.createElement("li")
            li.innerHTML = `NOME: ${cliente.nome} | EMAIL: ${cliente.email} <button onclick="deletar('${cliente._id}')">X</button>`
            ul.appendChild(li);
    
            });
        })


        .catch(error =>{
            console.error("erro:", error)
        })
    
})



// função deletar cliente 

        function deletar(id){
            const url = `https://crudcrud.com/api/4a8989f03d5b4a4d80db42c38904f3e0/clientes/${id}`
            fetch(url,{
                method : "DELETE",
                
            })
            .then(res=>{
                if(!res.ok){
                    throw new Error("erro ao tentar deletar cliente");
                }
                console.log("Cliente deletado")
                location.reload();

            })

            .catch(erro=>{
                console.error("erro:",erro)
            })
            
            
        }