/* ==========================================
   ARTE EM PAPEL
   SCRIPT.JS - PARTE 1
========================================== */

// Fecha o menu ao clicar em um link (celular)

const navLinks = document.querySelectorAll(".nav-link");
const menu = document.querySelector(".navbar-collapse");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        if(menu.classList.contains("show")){

            new bootstrap.Collapse(menu).toggle();

        }

    });

});

// Navbar muda de aparência ao rolar

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        navbar.style.padding = "10px 0";
        navbar.style.background = "#ffffffee";
        navbar.style.backdropFilter = "blur(12px)";

    }else{

        navbar.style.padding = "15px 0";
        navbar.style.background = "#ffffff";

    }

});

// Animação suave ao carregar

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});

/* ==========================================
   SCRIPT.JS - PARTE 2
========================================== */

// =============================
// BOTÃO VOLTAR AO TOPO
// =============================

const botaoTopo = document.createElement("button");

botaoTopo.innerHTML = "↑";

botaoTopo.id = "voltarTopo";

document.body.appendChild(botaoTopo);

botaoTopo.style.cssText = `
position:fixed;
bottom:25px;
right:25px;
width:50px;
height:50px;
border:none;
border-radius:50%;
background:#D96B8A;
color:white;
font-size:22px;
cursor:pointer;
display:none;
box-shadow:0 8px 20px rgba(0,0,0,.2);
transition:.3s;
z-index:9999;
`;

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){

        botaoTopo.style.display = "block";

    }else{

        botaoTopo.style.display = "none";

    }

});

botaoTopo.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// =============================
// ANIMAÇÃO DAS SEÇÕES
// =============================

const secoes = document.querySelectorAll("section");

const aparecer = new IntersectionObserver((itens)=>{

    itens.forEach(item=>{

        if(item.isIntersecting){

            item.target.style.opacity = "1";
            item.target.style.transform = "translateY(0px)";

        }

    });

},{
    threshold:.15
});

secoes.forEach(sec=>{

    sec.style.opacity="0";
    sec.style.transform="translateY(40px)";
    sec.style.transition=".8s";

    aparecer.observe(sec);

});


document.getElementById("formPedido").addEventListener("submit", (event) => {

    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const telefone = document.getElementById("telefone").value;
    const produto = document.getElementById("produto");
    const quantidade = document.getElementById("quantidade").value;
    const tema = document.getElementById("tema").value;
    const aniversariante = document.getElementById("aniversariante").value;
    const idade = document.getElementById("idade").value;
    const data = document.getElementById("data").value;
    const observacoes = document.getElementById("observacoes").value;
    const total = document.getElementById("valorTotal").innerText;

    const mensagem =
`🎉 *Novo Pedido - Arte em Papel*

👤 Nome: ${nome}
📱 WhatsApp: ${telefone}

🛍 Produto: ${produto.options[produto.selectedIndex].text}
📦 Quantidade: ${quantidade}

🎨 Tema: ${tema}
🎂 Aniversariante: ${aniversariante}
🎈 Idade: ${idade}
📅 Data da Festa: ${data}

📝 Observações:
${observacoes}

💰 Total: ${total}`;

    window.open(
        "https://wa.me/5515988092372?text=" + encodeURIComponent(mensagem),
        "_blank"
    );

});