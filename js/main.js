(() => {
  'use strict';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.querySelector('.site-header');
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const navLinks = [...document.querySelectorAll('.main-nav a[href^="#"]')];
  const form = document.querySelector('#quote-form');
  const whatsappNumber = '5562982190265';
  document.querySelector('#year').textContent = new Date().getFullYear();

  const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 12);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  const closeMenu = () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
    document.body.classList.remove('menu-open');
  };
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  });
  navLinks.forEach(link => link.addEventListener('click', closeMenu));
  addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });

  const revealItems = document.querySelectorAll('.reveal');
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }), { threshold: .12, rootMargin: '0px 0px -45px' });
    revealItems.forEach(item => revealObserver.observe(item));
  } else revealItems.forEach(item => item.classList.add('is-visible'));

  if ('IntersectionObserver' in window) {
    const sections = document.querySelectorAll('main section[id]');
    const activeObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => link.classList.toggle('is-active', link.hash === `#${entry.target.id}`));
    }), { rootMargin: '-42% 0px -50% 0px' });
    sections.forEach(section => activeObserver.observe(section));
  }

  if (!reduceMotion && matchMedia('(min-width: 900px)').matches) {
    const truck = document.querySelector('.hero__media img');
    addEventListener('scroll', () => {
      const offset = Math.max(-16, Math.min(16, scrollY * .018));
      truck.style.translate = `${offset}px 0`;
    }, { passive: true });
  }

  document.querySelectorAll('.marquee__group').forEach(group => {
    const items = [...group.children];
    items.sort(() => Math.random() - .5).forEach(item => group.appendChild(item));
  });

  document.querySelectorAll('.flip-card').forEach(card => {
    const toggle = event => {
      if (event?.target.closest('a')) return;
      card.classList.toggle('is-flipped');
      card.setAttribute('aria-expanded', String(card.classList.contains('is-flipped')));
    };
    card.addEventListener('click', toggle);
    card.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle(event); }
    });
  });

  document.querySelectorAll('.accordion details').forEach(detail => detail.addEventListener('toggle', () => {
    if (!detail.open) return;
    document.querySelectorAll('.accordion details[open]').forEach(other => { if (other !== detail) other.removeAttribute('open'); });
  }));

  if (!reduceMotion && matchMedia('(pointer:fine)').matches) {
    document.querySelectorAll('.button').forEach(button => {
      button.addEventListener('pointermove', event => {
        const rect = button.getBoundingClientRect();
        button.style.transform = `translate(${(event.clientX - rect.left - rect.width / 2) * .06}px, ${(event.clientY - rect.top - rect.height / 2) * .08}px)`;
      });
      button.addEventListener('pointerleave', () => button.style.transform = '');
    });
  }

  if (!form) return;
  const states = ['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO'];
  form.querySelectorAll('[data-states]').forEach(select => {
    select.innerHTML = '<option value="">Selecione</option>' + states.map(state => `<option>${state}</option>`).join('');
  });
  const steps = [...form.querySelectorAll('.form-step')];
  const progressItems = [...form.querySelectorAll('.form-progress li')];
  const progressBar = form.querySelector('.form-progress__bar i');
  const prevButton = form.querySelector('[data-prev]');
  const nextButton = form.querySelector('[data-next]');
  const submitButton = form.querySelector('[data-submit]');
  const status = form.querySelector('#form-status');
  const phone = form.querySelector('[name="telefone"]');
  let currentStep = 0;

  const digits = value => value.replace(/\D/g, '').slice(0, 11);
  const phoneMask = value => {
    const number = digits(value);
    if (number.length <= 2) return number.replace(/(\d{0,2})/, '($1');
    if (number.length <= 6) return number.replace(/(\d{2})(\d+)/, '($1) $2');
    if (number.length <= 10) return number.replace(/(\d{2})(\d{4})(\d+)/, '($1) $2-$3');
    return number.replace(/(\d{2})(\d{5})(\d+)/, '($1) $2-$3');
  };
  phone.addEventListener('input', () => phone.value = phoneMask(phone.value));

  const saveDraft = () => {
    const data = Object.fromEntries(new FormData(form).entries());
    delete data.privacidade;
    localStorage.setItem('fm-quote-draft', JSON.stringify(data));
  };
  const restoreDraft = () => {
    try {
      const draft = JSON.parse(localStorage.getItem('fm-quote-draft') || '{}');
      Object.entries(draft).forEach(([name, value]) => { const field = form.elements[name]; if (field) field.value = value; });
    } catch (_) { localStorage.removeItem('fm-quote-draft'); }
  };
  restoreDraft();
  form.addEventListener('input', saveDraft);

  const setInvalid = (field, invalid) => {
    field.classList.toggle('is-invalid', invalid);
    field.setAttribute('aria-invalid', String(invalid));
  };
  const validateStep = index => {
    let valid = true;
    const required = [...steps[index].querySelectorAll('[required]')];
    required.forEach(field => {
      const invalid = field.type === 'checkbox' ? !field.checked : !String(field.value).trim();
      setInvalid(field, invalid);
      if (invalid) valid = false;
    });
    if (index === 2 && digits(phone.value).length < 10) { setInvalid(phone, true); valid = false; }
    status.textContent = valid ? '' : 'Revise os campos destacados para continuar.';
    if (!valid) steps[index].querySelector('[aria-invalid="true"]')?.focus();
    return valid;
  };

  const updateSummary = () => {
    const data = new FormData(form);
    const rows = [
      ['Veículo', `${data.get('marca') || '—'} ${data.get('modelo') || ''} · ${data.get('ano') || '—'}`],
      ['Quantidade e condição', `${data.get('quantidade') || '—'} · ${data.get('condicao') || '—'}`],
      ['Origem', `${data.get('origem') || '—'} / ${data.get('estado_origem') || '—'}`],
      ['Destino', `${data.get('destino') || '—'} / ${data.get('estado_destino') || '—'}`],
      ['Contato', `${data.get('nome') || '—'} · ${data.get('telefone') || '—'}`],
      ['Preferência', data.get('preferencia') || '—']
    ];
    document.querySelector('#quote-summary').innerHTML = rows.map(([label, value]) => `<div><small>${label}</small><strong>${value}</strong></div>`).join('');
  };
  const showStep = index => {
    currentStep = index;
    steps.forEach((step, i) => step.classList.toggle('is-active', i === index));
    progressItems.forEach((item, i) => item.classList.toggle('is-active', i <= index));
    progressBar.style.width = `${(index + 1) * 25}%`;
    prevButton.hidden = index === 0;
    nextButton.hidden = index === steps.length - 1;
    submitButton.hidden = index !== steps.length - 1;
    status.textContent = '';
    if (index === 3) updateSummary();
    form.querySelector('legend')?.focus?.();
  };
  nextButton.addEventListener('click', () => { if (validateStep(currentStep)) showStep(currentStep + 1); });
  prevButton.addEventListener('click', () => showStep(Math.max(0, currentStep - 1)));
  form.addEventListener('input', event => { if (event.target.matches('[aria-invalid="true"]')) setInvalid(event.target, false); });

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!validateStep(3)) return;
    const data = new FormData(form);
    const message = [
      '*SOLICITAÇÃO DE COTAÇÃO — F.M. TRANSPORTES*','',
      `*Veículo:* ${data.get('marca')} ${data.get('modelo')} (${data.get('ano')})`,
      `*Quantidade:* ${data.get('quantidade')} · *Condição:* ${data.get('condicao')}`,
      `*Origem:* ${data.get('origem')} / ${data.get('estado_origem')}`,
      `*Destino:* ${data.get('destino')} / ${data.get('estado_destino')}`,
      `*Modalidade:* ${data.get('modalidade')}`,'',
      `*Responsável:* ${data.get('nome')}`,
      `*E-mail:* ${data.get('email')}`,
      `*Telefone:* ${data.get('telefone')}`,
      `*Preferência:* ${data.get('preferencia')}`,
      data.get('observacoes') ? `*Observações:* ${data.get('observacoes')}` : ''
    ].filter(Boolean).join('\n');
    status.style.color = 'var(--success)';
    status.textContent = 'Cotação organizada. Abrindo o WhatsApp…';
    localStorage.removeItem('fm-quote-draft');
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  });
  showStep(0);
})();
