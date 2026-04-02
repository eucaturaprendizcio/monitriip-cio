const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxt3eiNErnG1UWi0ezHoI8hl5WFeav93rpOiylV9SlYmDqclBrYdyr0kU1bBRlB9JomNA/exec";

const temas = [
  { imagem: "bg.png",  cor: "#350c12" },
  { imagem: "bg1.png", cor: "#b68f04" },
  { imagem: "bg2.png", cor: "#58327a" },
  { imagem: "bg3.png", cor: "#88491c" },
  { imagem: "bg4.png", cor: "#60666b" },
  { imagem: "bg5.png", cor: "#0d381f" }
];

function login(event) {
  event.preventDefault();

  const usuario = document.getElementById("usuario").value.trim().toUpperCase();
  const senha = document.getElementById("senha").value.trim();
  const msg = document.getElementById("msg");

  if (!usuario || !senha) {
    msg.innerText = "Preencha todos os campos";
    msg.style.color = "#ff5252";
    return;
  }

  fetch(`${SCRIPT_URL}?usuario=${encodeURIComponent(usuario)}&senha=${encodeURIComponent(senha)}`)
    .then(res => res.json())
    .then(data => { 
      if (data.sucesso) {

        localStorage.setItem("usuarioLogado", usuario);

        msg.style.color = "#4caf50";
        msg.innerText = "Login autorizado ✅";

        setTimeout(() => {
          window.location.href = "dashboard.html";
        }, 500);

      } else {
        msg.style.color = "#ff5252";
        msg.innerText = data.msg;
      }
    })
    .catch(() => {
      msg.style.color = "#ff5252";
      msg.innerText = "Erro de conexão";
    });
}

function aplicarTemaAleatorio() {
  const indice = Math.floor(Math.random() * temas.length);
  const tema = temas[indice];

  // troca background
  document.body.style.backgroundImage = `url("img/${tema.imagem}")`;

  // troca cor principal (variável CSS)
  document.documentElement.style.setProperty("--cor--primaria", tema.cor);
}

window.addEventListener("load", aplicarTemaAleatorio);


