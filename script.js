/**
 * SACI ERP — script.js
 * Módulos: Navbar, Modais, Animações, Máscara Tel, Formulários, Gráfico
 */

/* ─────────────────────────────────────────
   1. NAVBAR — scroll + hamburger
───────────────────────────────────────── */
(function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', false);
    });
  });

  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', false);
    }
  });
})();

/* ─────────────────────────────────────────
   2. MODAIS — abrir / fechar
───────────────────────────────────────── */
function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';

  // Fechar ao clicar no overlay (fora do modal-box)
  modal.addEventListener('click', function handler(e) {
    if (e.target === modal) {
      closeModal(id);
      modal.removeEventListener('click', handler);
    }
  });
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

// Fechar com ESC
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(m => {
      closeModal(m.id);
    });
  }
});

/* ─────────────────────────────────────────
   3. TOGGLE SENHA (mostrar/ocultar)
───────────────────────────────────────── */
function togglePass(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;

  const isPass = input.type === 'password';
  input.type   = isPass ? 'text' : 'password';

  btn.innerHTML = isPass
    ? `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
         <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
         <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
         <line x1="1" y1="1" x2="23" y2="23"/>
       </svg>`
    : `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
         <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
       </svg>`;
}

/* ─────────────────────────────────────────
   4. UPLOAD DE ARQUIVO — feedback visual
───────────────────────────────────────── */
function handleFile(input) {
  const label = document.getElementById('fileLabel');
  const ui    = document.querySelector('.file-upload-ui');
  if (!label || !ui) return;

  if (input.files && input.files[0]) {
    const file = input.files[0];
    const sizeMB = (file.size / 1024 / 1024).toFixed(1);

    if (file.size > 5 * 1024 * 1024) {
      label.textContent = '⚠ Arquivo muito grande. Máx: 5MB';
      ui.classList.remove('has-file');
      input.value = '';
      return;
    }

    label.textContent = `✓ ${file.name} (${sizeMB} MB)`;
    ui.classList.add('has-file');
  } else {
    label.textContent = 'Clique para selecionar o arquivo';
    ui.classList.remove('has-file');
  }
}

/* ─────────────────────────────────────────
   5. MÁSCARA DE TELEFONE — (99) 9 9999-9999
───────────────────────────────────────── */
function applyPhoneMask(input) {
  if (!input) return;
  input.addEventListener('input', function () {
    let v = this.value.replace(/\D/g, '').slice(0, 11);
    if (v.length === 0)       { this.value = ''; return; }
    else if (v.length <= 2)   { this.value = `(${v}`; }
    else if (v.length <= 3)   { this.value = `(${v.slice(0,2)}) ${v.slice(2)}`; }
    else if (v.length <= 7)   { this.value = `(${v.slice(0,2)}) ${v.slice(2,3)} ${v.slice(3)}`; }
    else { this.value = `(${v.slice(0,2)}) ${v.slice(2,3)} ${v.slice(3,7)}-${v.slice(7)}`; }
  });
}

applyPhoneMask(document.getElementById('telefone'));
applyPhoneMask(document.getElementById('tTelefone'));

/* ─────────────────────────────────────────
   6. HELPERS DE FORMULÁRIO
───────────────────────────────────────── */
function showError(id, msg) {
  const el  = document.getElementById(id);
  const err = document.getElementById('erro-' + id);
  if (el)  el.classList.add('error');
  if (err) err.textContent = msg;
}

function clearError(id) {
  const el  = document.getElementById(id);
  const err = document.getElementById('erro-' + id);
  if (el)  el.classList.remove('error');
  if (err) err.textContent = '';
}

function attachClearOnFocus(ids) {
  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('focus', () => clearError(id));
  });
}

function validPhone(v) {
  return v.replace(/\D/g, '').length >= 10;
}

function setLoading(btn, loading) {
  if (loading) {
    btn.disabled = true;
    btn.dataset.original = btn.innerHTML;
    btn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
           style="animation:spin .8s linear infinite">
        <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
      </svg> Enviando...`;
    if (!document.querySelector('style#spinStyle')) {
      const s = document.createElement('style');
      s.id = 'spinStyle';
      s.textContent = '@keyframes spin{to{transform:rotate(360deg)}}';
      document.head.appendChild(s);
    }
  } else {
    btn.disabled = false;
    btn.innerHTML = btn.dataset.original || btn.innerHTML;
  }
}

/* ─────────────────────────────────────────
   7. FORMULÁRIO LOGIN (modal)
───────────────────────────────────────── */
(function initLoginForm() {
  const form = document.getElementById('loginForm');
  if (!form) return;

  attachClearOnFocus(['loginEmail', 'loginSenha']);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const email = document.getElementById('loginEmail').value.trim();
    const senha = document.getElementById('loginSenha').value;

    clearError('loginEmail'); clearError('loginSenha');

    if (!email) { showError('loginEmail', 'Informe seu e-mail ou CNPJ.'); valid = false; }
    if (!senha || senha.length < 4) { showError('loginSenha', 'Senha inválida.'); valid = false; }

    if (!valid) return;

    // Simulação — substitua pela integração real
    alert('Login em breve! Esta funcionalidade será ativada em produção.');
  });
})();

/* ─────────────────────────────────────────
   8. FORMULÁRIO TRABALHE CONOSCO (modal)
───────────────────────────────────────── */
(function initTrabalheForm() {
  const form    = document.getElementById('trabalheForm');
  const btnEl   = document.getElementById('btnTrabalhe');
  const success = document.getElementById('trabalheSuccess');
  if (!form) return;

  attachClearOnFocus(['tNome', 'tTelefone', 'tEmail', 'tArea', 'tCidade', 'tMensagem', 'tCurriculo']);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const ids = ['tNome','tTelefone','tEmail','tArea','tCidade','tMensagem','tCurriculo'];
    ids.forEach(clearError);
    let valid = true;

    const nome     = document.getElementById('tNome').value.trim();
    const tel      = document.getElementById('tTelefone').value;
    const email    = document.getElementById('tEmail').value.trim();
    const area     = document.getElementById('tArea').value;
    const cidade   = document.getElementById('tCidade').value.trim();
    const msg      = document.getElementById('tMensagem').value.trim();
    const arquivo  = document.getElementById('tCurriculo').files[0];

    if (nome.length < 3)       { showError('tNome', 'Informe seu nome completo.'); valid = false; }
    if (!validPhone(tel))       { showError('tTelefone', 'Número inválido.'); valid = false; }
    if (!/\S+@\S+\.\S+/.test(email)) { showError('tEmail', 'E-mail inválido.'); valid = false; }
    if (!area)                  { showError('tArea', 'Selecione uma área.'); valid = false; }
    if (cidade.length < 3)      { showError('tCidade', 'Informe sua cidade.'); valid = false; }
    if (msg.length < 20)        { showError('tMensagem', 'Escreva pelo menos 20 caracteres.'); valid = false; }
    if (!arquivo)               { showError('tCurriculo', 'Anexe seu currículo.'); valid = false; }

    if (!valid) return;

    setLoading(btnEl, true);

    // Simulação de envio (substitua por fetch real)
    setTimeout(() => {
      setLoading(btnEl, false);
      btnEl.style.display = 'none';
      success.classList.add('visible');
      form.reset();
      document.getElementById('fileLabel').textContent = 'Clique para selecionar o arquivo';
      document.querySelector('.file-upload-ui')?.classList.remove('has-file');

      setTimeout(() => {
        success.classList.remove('visible');
        btnEl.style.display = '';
        closeModal('modalTrabalhe');
      }, 5000);
    }, 1500);
  });
})();

/* ─────────────────────────────────────────
   9. FORMULÁRIO DEMO (página principal)
───────────────────────────────────────── */
(function initDemoForm() {
  const form    = document.getElementById('demoForm');
  const btnEl   = document.getElementById('btnSubmit');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  attachClearOnFocus(['nome', 'empresa', 'telefone', 'setor']);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    ['nome','empresa','telefone','setor'].forEach(clearError);
    let valid = true;

    const nome    = document.getElementById('nome').value.trim();
    const empresa = document.getElementById('empresa').value.trim();
    const tel     = document.getElementById('telefone').value;
    const setor   = document.getElementById('setor').value;

    if (nome.length < 3)    { showError('nome', 'Informe seu nome completo.'); valid = false; }
    if (empresa.length < 2) { showError('empresa', 'Informe o nome da empresa.'); valid = false; }
    if (!validPhone(tel))    { showError('telefone', 'Número de WhatsApp inválido.'); valid = false; }
    if (!setor)              { showError('setor', 'Selecione o setor do negócio.'); valid = false; }

    if (!valid) return;

    setLoading(btnEl, true);

    setTimeout(() => {
      setLoading(btnEl, false);
      btnEl.style.display = 'none';
      success.classList.add('visible');
      form.reset();
      success.scrollIntoView({ behavior:'smooth', block:'center' });

      setTimeout(() => {
        success.classList.remove('visible');
        btnEl.style.display = '';
      }, 6000);
    }, 1500);
  });
})();

/* ─────────────────────────────────────────
   10. ANIMAÇÕES DE ENTRADA (IntersectionObserver)
───────────────────────────────────────── */
(function initAnimations() {
  const elements = document.querySelectorAll('[data-animate]');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el    = entry.target;
      const delay = parseInt(el.dataset.delay || 0, 10);
      setTimeout(() => el.classList.add('in-view'), delay);
      observer.unobserve(el);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
})();

/* ─────────────────────────────────────────
   11. SCROLL SUAVE (âncoras internas)
───────────────────────────────────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const navH = document.getElementById('navbar').offsetHeight;
      const top  = target.getBoundingClientRect().top + window.pageYOffset - navH - 16;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

/* ─────────────────────────────────────────
   12. ANIMAÇÃO DAS BARRAS DO GRÁFICO (mockup)
───────────────────────────────────────── */
(function initChartBars() {
  const bars = document.querySelectorAll('.mkp-bar');
  if (!bars.length) return;

  bars.forEach(bar => {
    bar.dataset.targetH = bar.style.height;
    bar.style.height    = '0%';
    bar.style.transition = 'height 0.9s ease';
  });

  const chart = document.querySelector('.mkp-chart');
  if (!chart) return;

  const obs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      bars.forEach((bar, i) => {
        setTimeout(() => { bar.style.height = bar.dataset.targetH; }, i * 90);
      });
      obs.disconnect();
    }
  }, { threshold: 0.3 });

  obs.observe(chart);
})();

/* ─────────────────────────────────────────
   13. LINK ATIVO NA NAVBAR (scroll spy)
───────────────────────────────────────── */
(function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-links a[href^="#"]');
  if (!sections.length || !links.length) return;

  window.addEventListener('scroll', () => {
    const navH = document.getElementById('navbar').offsetHeight;
    let current = '';

    sections.forEach(sec => {
      if (window.pageYOffset >= sec.offsetTop - navH - 60) current = sec.id;
    });

    links.forEach(link => {
      link.classList.toggle('active-link', link.getAttribute('href') === '#' + current);
    });
  });
})();
