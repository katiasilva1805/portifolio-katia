// ======================================
// PORTFÓLIO - KÁTIA MARIA DA SILVA
// ======================================

// Mensagem exibida no Console do navegador
console.log("Portfólio desenvolvido por Kátia Maria da Silva");

// ======================================
// BOTÃO VOLTAR AO TOPO
// ======================================

// Cria o botão
const botaoTopo = document.createElement("button");

botaoTopo.innerHTML = "⬆";

botaoTopo.id = "btnTopo";

document.body.appendChild(botaoTopo);

// Esconde o botão no início
botaoTopo.style.display = "none";

// Quando a página rolar
window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        botaoTopo.style.display = "block";

    } else {

        botaoTopo.style.display = "none";

    }

});

// Quando clicar no botão
botaoTopo.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});