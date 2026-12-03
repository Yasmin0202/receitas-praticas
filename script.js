// 1. Controle do Tamanho da Fonte
let tamanhoAtual = 20;
const btnAumentar = document.getElementById("btn-aumentar");
const btnDiminuir = document.getElementById("btn-diminuir");

btnAumentar.addEventListener("click", () => {
  if (tamanhoAtual < 30) {
    tamanhoAtual += 2;
    document.documentElement.style.setProperty("--tamanho-base", tamanhoAtual + "px");
  }
});

btnDiminuir.addEventListener("click", () => {
  if (tamanhoAtual > 16) {
    tamanhoAtual -= 2;
    document.documentElement.style.setProperty("--tamanho-base", tamanhoAtual + "px");
  }
});

// 2. Leitura em Voz Alta com Pausa (speechSynthesis)
let lendo = false;
const btnLer = document.getElementById("btn-ler");
const conteudo = document.getElementById("conteudo-principal");

btnLer.addEventListener("click", () => {
  if (!lendo) {
    window.speechSynthesis.cancel();
    const fala = new SpeechSynthesisUtterance(conteudo.innerText);
    fala.lang = "pt-BR";
    
    fala.onend = () => {
      lendo = false;
      btnLer.innerText = "🔊 Ouvir Receitas";
    };

    window.speechSynthesis.speak(fala);
    lendo = true;
    btnLer.innerText = "⏸️ Pausar Leitura";
  } else {
    window.speechSynthesis.cancel();
    lendo = false;
    btnLer.innerText = "🔊 Ouvir Receitas";
  }
});

// 3. Modal de Ajuda
const modalAjuda = document.getElementById("modal-ajuda");
const btnAjuda = document.getElementById("btn-ajuda");
const btnFecharAjuda = document.getElementById("btn-fechar-ajuda");

btnAjuda.addEventListener("click", () => {
  modalAjuda.classList.add("ativo");
  modalAjuda.setAttribute("aria-hidden", "false");
});

btnFecharAjuda.addEventListener("click", () => {
  modalAjuda.classList.remove("ativo");
  modalAjuda.setAttribute("aria-hidden", "true");
});

// 4. Modal de Direitos Digitais (LGPD e Termos de Uso)
const modalLegal = document.getElementById("modal-legal");
const tituloLegal = document.getElementById("titulo-legal");
const textoLegal = document.getElementById("texto-legal");
const btnLgpd = document.getElementById("btn-lgpd");
const btnTermos = document.getElementById("btn-termos");
const btnFecharLegal = document.getElementById("btn-fechar-legal");

btnLgpd.addEventListener("click", () => {
  tituloLegal.innerText = "Política de Privacidade e LGPD";
  textoLegal.innerText = "Em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018), este site respeita a sua privacidade. Não coletamos nem compartilhamos dados pessoais sem o seu consentimento claro.";
  modalLegal.classList.add("ativo");
  modalLegal.setAttribute("aria-hidden", "false");
});

btnTermos.addEventListener("click", () => {
  tituloLegal.innerText = "Termos de Uso";
  textoLegal.innerText = "As receitas disponibilizadas são gratuitas para uso pessoal e educativo. Os anúncios exibidos são identificados como publicidade e representam ofertas simuladas para fins de aprendizado.";
  modalLegal.classList.add("ativo");
  modalLegal.setAttribute("aria-hidden", "false");
});

btnFecharLegal.addEventListener("click", () => {
  modalLegal.classList.remove("ativo");
  modalLegal.setAttribute("aria-hidden", "true");
});
