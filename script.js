// ============================================================================
// Header: sombra/borda ao rolar a pagina
// ============================================================================

const siteHeader = document.getElementById('siteHeader');

function atualizarHeader() {
  siteHeader.classList.toggle('is-scrolled', window.scrollY > 8);
}
window.addEventListener('scroll', atualizarHeader, { passive: true });
atualizarHeader();

// ============================================================================
// Menu mobile
// ============================================================================

const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

navToggle.addEventListener('click', () => {
  const aberto = mainNav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(aberto));
});

// Fecha o menu mobile ao clicar em um link
mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ============================================================================
// Scroll reveal - anima elementos ao entrarem na tela
// ============================================================================

const elementosReveal = document.querySelectorAll('.reveal');

const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('is-visible');
        observador.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.15 }
);

elementosReveal.forEach((elemento) => observador.observe(elemento));

// ============================================================================
// Carrossel de depoimentos
// ============================================================================

const track = document.getElementById('testimonialTrack');
const slides = Array.from(track.children);
const dotsContainer = document.getElementById('testimonialDots');
const btnPrev = document.getElementById('testimonialPrev');
const btnNext = document.getElementById('testimonialNext');

let indiceAtual = 0;
let intervaloAutoplay = null;

// Cria um "dot" de navegacao para cada depoimento
slides.forEach((_, indice) => {
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.setAttribute('aria-label', `Ir para depoimento ${indice + 1}`);
  dot.addEventListener('click', () => irParaSlide(indice));
  dotsContainer.appendChild(dot);
});

const dots = Array.from(dotsContainer.children);

function irParaSlide(indice) {
  indiceAtual = (indice + slides.length) % slides.length;
  track.style.transform = `translateX(-${indiceAtual * 100}%)`;
  dots.forEach((dot, i) => dot.classList.toggle('is-active', i === indiceAtual));
}

function iniciarAutoplay() {
  intervaloAutoplay = setInterval(() => irParaSlide(indiceAtual + 1), 6000);
}

function pausarAutoplay() {
  clearInterval(intervaloAutoplay);
}

btnPrev.addEventListener('click', () => {
  irParaSlide(indiceAtual - 1);
  pausarAutoplay();
  iniciarAutoplay();
});

btnNext.addEventListener('click', () => {
  irParaSlide(indiceAtual + 1);
  pausarAutoplay();
  iniciarAutoplay();
});

irParaSlide(0);
iniciarAutoplay();

// ============================================================================
// Formulario de agendamento - validacao + ticket de confirmacao
// ============================================================================

const bookingForm = document.getElementById('bookingForm');
const ticketStage = document.getElementById('ticketStage');
const ticketNumber = document.getElementById('ticketNumber');
const ticketDetails = document.getElementById('ticketDetails');
const ticketResetBtn = document.getElementById('ticketReset');

const REGEX_TELEFONE = /^\(?\d{2}\)?\s?9?\d{4}-?\d{4}$/;

function limparErro(campo) {
  const grupo = campo.closest('.field');
  const spanErro = grupo.querySelector('.field-error');
  grupo.classList.remove('has-error');
  spanErro.textContent = '';
}

function mostrarErro(campo, mensagem) {
  const grupo = campo.closest('.field');
  const spanErro = grupo.querySelector('.field-error');
  grupo.classList.add('has-error');
  spanErro.textContent = mensagem;
}

function validarFormulario(dados) {
  let valido = true;

  if (!dados.nome.value.trim()) {
    mostrarErro(dados.nome, 'Informe seu nome.');
    valido = false;
  }

  if (!REGEX_TELEFONE.test(dados.telefone.value.trim())) {
    mostrarErro(dados.telefone, 'Telefone invalido. Ex: (79) 90000-0000');
    valido = false;
  }

  if (!dados.servico.value) {
    mostrarErro(dados.servico, 'Escolha um servico.');
    valido = false;
  }

  if (!dados.data.value) {
    mostrarErro(dados.data, 'Escolha uma data.');
    valido = false;
  } else {
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    const dataEscolhida = new Date(dados.data.value + 'T00:00:00');
    if (dataEscolhida < hoje) {
      mostrarErro(dados.data, 'A data precisa ser hoje ou no futuro.');
      valido = false;
    }
  }

  if (!dados.horario.value) {
    mostrarErro(dados.horario, 'Escolha um horario.');
    valido = false;
  }

  return valido;
}

function gerarNumeroTicket() {
  const letra = String.fromCharCode(65 + Math.floor(Math.random() * 4)); // A-D
  const numero = String(Math.floor(Math.random() * 90) + 10); // 10-99
  return `${letra}-${numero}`;
}

function formatarData(valorISO) {
  const [ano, mes, dia] = valorISO.split('-');
  return `${dia}/${mes}/${ano}`;
}

bookingForm.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const campos = bookingForm.elements;
  ['nome', 'telefone', 'servico', 'data', 'horario'].forEach((nomeCampo) =>
    limparErro(campos[nomeCampo])
  );

  if (!validarFormulario(campos)) {
    return;
  }

  // Monta o ticket com os dados preenchidos
  ticketNumber.textContent = gerarNumeroTicket();
  ticketDetails.innerHTML = `
    <div><dt>Cliente</dt><dd>${campos.nome.value.trim()}</dd></div>
    <div><dt>Servico</dt><dd>${campos.servico.value}</dd></div>
    <div><dt>Data</dt><dd>${formatarData(campos.data.value)}</dd></div>
    <div><dt>Horario</dt><dd>${campos.horario.value}</dd></div>
  `;

  bookingForm.hidden = true;
  ticketStage.hidden = false;
});

ticketResetBtn.addEventListener('click', () => {
  bookingForm.reset();
  bookingForm.hidden = false;
  ticketStage.hidden = true;
});

// ============================================================================
// Botao "voltar ao topo"
// ============================================================================

const backToTop = document.getElementById('backToTop');

window.addEventListener(
  'scroll',
  () => {
    backToTop.hidden = window.scrollY < 500;
  },
  { passive: true }
);

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================================================
// Ano atual no rodape
// ============================================================================

document.getElementById('anoAtual').textContent = new Date().getFullYear();
