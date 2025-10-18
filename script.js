
buscarCep();
async function buscarCep() {
    const cep = "28630503";
    const url = `https://viacep.com.br/ws/${cep}/json/`;

    try {
        const res = await fetch(url);

        if (!res.ok) throw new Error("Erro na requisição: " + res.status);

        const data = await res.json();

        if (data.erro) {
            console.log("CEP não encontrado"); 
            return;
        }

        inserirCep(data)
    } catch(err) {
        console.error("Ocorreu um erro: " + err);
    }
}

function inserirCep(data) {
    document.querySelector(".inputRua").value = data.logradouro;
}