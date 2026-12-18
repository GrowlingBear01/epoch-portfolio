(function () {
  'use strict';

  const content = window.PORTFOLIO_CONTENT;
  if (!content) return;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const person = content.person;
  const tokens = {
    name: person.name,
    role: person.role,
    city: person.location,
    availability: person.availability,
    email: person.email,
    phone: person.phone,
    github: person.github,
    linkedin: person.linkedin
  };
  const fill = (value = '') => String(value).replace(/\{\{(\w+)\}\}/g, (match, key) => (
    Object.prototype.hasOwnProperty.call(tokens, key) ? tokens[key] : match
  ));
  const esc = (value = '') => fill(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[character]));
  const list = (items, render) => items.map(render).join('');
  const pad = (number) => String(number).padStart(2, '0');

  function applyMeta() {
    document.title = fill(content.site.title);
    const description = $('meta[name="description"]');
    if (description) description.setAttribute('content', fill(content.site.description));
  }

  function renderHeader() {
    $('#site-header').innerHTML = `
      <a class="brand" href="#top" aria-label="${esc(content.site.brand)} — back to top">
        <span class="brand-mark" aria-hidden="true"></span>
        <span>${esc(content.site.brand)}<sup>®</sup></span>
      </a>
      <nav class="nav" aria-label="Main navigation">
        ${list(content.nav, (item) => `<a href="${esc(item.href)}">${esc(item.label)}</a>`)}
      </nav>
      <a class="header-cta" href="#contact">${esc(content.navCta)} <span aria-hidden="true">↗</span></a>
    `;
  }

  function renderHero() {
    const hero = content.hero;
    $('#home').innerHTML = `
      <div class="hero-inner">
        <div class="hero-copy">
          <div class="hero-eyebrow-row">
            <p class="eyebrow">${esc(hero.eyebrow)}</p>
            <p class="eyebrow hero-index">${esc(hero.index)}</p>
          </div>
          <h1 class="hero-title" id="hero-title">
            ${list(hero.lines, (line, index) => `<span class="line line-${index + 1}">${esc(line)}</span>`)}
          </h1>
          <p class="hero-intro">${esc(hero.intro)}</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="#work">${esc(hero.primaryCta)} <span aria-hidden="true">↓</span></a>
            <a class="btn btn-secondary" href="#contact">${esc(hero.secondaryCta)} <span aria-hidden="true">↗</span></a>
          </div>
          <ul class="hero-disciplines" aria-label="Areas of focus">
            ${list(hero.disciplines, (item, index) => `<li><span aria-hidden="true">${pad(index + 1)}</span> ${esc(item)}</li>`)}
          </ul>
        </div>
        <div class="hero-visual">
          <figure class="hero-figure">
            <div class="poster-frame">
              <div class="poster-bar">
                <span class="poster-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                <span>pipeline.log</span>
                <span class="poster-path">~/portfolio</span>
              </div>
              <img src="assets/hero-poster.svg" width="900" height="1080" alt="Dark poster with a blueprint grid, a four-step machine learning pipeline diagram, a 90.74% accuracy readout and the word EPOCH.">
              <span class="poster-sticker">Portfolio / 2026</span>
            </div>
            <figcaption class="poster-caption">
              <span>${esc(hero.posterCaption)}</span>
              <span aria-hidden="true">↘</span>
            </figcaption>
          </figure>
        </div>
      </div>
    `;
  }

  function renderTicker() {
    const items = list(content.ticker, (item) => `
      <span class="ticker-item">${esc(item)}</span>
      <span class="ticker-star" aria-hidden="true">//</span>
    `);
    $('#ticker').innerHTML = `
      <div class="ticker-track">
        <div class="ticker-group">${items}</div>
        <div class="ticker-group" aria-hidden="true">${items}</div>
      </div>
    `;
  }

  function renderWork() {
    const work = content.work;
    const total = pad(content.projects.length);
    const moreItems = work.more && work.more.items ? work.more.items : [];
    $('#work').innerHTML = `
      <div class="container">
        <div class="section-head">
          <div>
            <p class="eyebrow">${esc(work.eyebrow)}</p>
            <h2 id="work-title">${esc(work.heading)}</h2>
          </div>
          <div class="section-head-side">
            <p>${esc(work.intro)}</p>
            <p class="work-note"><span aria-hidden="true">✦</span> ${esc(work.note)}</p>
          </div>
        </div>
        <div class="work-grid">
          ${list(content.projects, (project) => `
            <article class="project-card-wrap">
              <a class="project-card" href="#/work/${encodeURIComponent(project.id)}" data-project="${esc(project.id)}" aria-haspopup="dialog" style="--accent:${esc(project.accent)}">
                <div class="project-bar">
                  <span class="project-number">${esc(project.number)} / ${total}</span>
                  <span class="project-badge">${esc(project.badge)}</span>
                </div>
                <div class="project-art">
                  <img src="${esc(project.image)}" alt="${esc(project.imageAlt)}" width="1200" height="900">
                </div>
                <div class="project-body">
                  <div class="project-meta">
                    <span>${esc(project.type)}</span>
                    <span>${esc(project.focus)}</span>
                  </div>
                  <h3 class="project-title">${esc(project.title)}</h3>
                  <p class="project-summary">${esc(project.summary)}</p>
                  <ul class="card-tags" aria-hidden="true">
                    ${list(project.tags.slice(0, 3), (tag) => `<li>${esc(tag)}</li>`)}
                  </ul>
                  <span class="project-cta">${esc(work.cardCta)} <span class="arrow" aria-hidden="true">↗</span></span>
                </div>
              </a>
            </article>
          `)}
        </div>
        ${moreItems.length ? `
          <div class="more-work">
            <p class="eyebrow">${esc(work.more.label)}</p>
            <ul class="more-work-list">
              ${list(moreItems, (item) => `
                <li>
                  <a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">
                    <span class="more-work-title">${esc(item.title)} <span aria-hidden="true">↗</span></span>
                    <span class="more-work-type">${esc(item.type)}</span>
                  </a>
                </li>
              `)}
            </ul>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderAbout() {
    const about = content.about;
    $('#about').innerHTML = `
      <div class="container about-grid">
        <div class="about-copy">
          <p class="eyebrow">${esc(about.eyebrow)}</p>
          <h2 id="about-title">${esc(about.heading)}</h2>
          ${list(about.body, (paragraph) => `<p>${esc(paragraph)}</p>`)}
        </div>
        <div class="about-side">
          <dl class="about-facts">
            ${list(about.facts, (fact) => `
              <div class="fact">
                <dt>${esc(fact.label)}</dt>
                <dd>${esc(fact.value)}</dd>
              </div>
            `)}
          </dl>
          <p class="about-note">${esc(about.note)}</p>
        </div>
      </div>
    `;
  }

  function renderContact() {
    const contact = content.contact;
    const form = contact.form;
    $('#contact').innerHTML = `
      <div class="container contact-grid">
        <div class="contact-copy">
          <p class="eyebrow">${esc(contact.eyebrow)}</p>
          <h2 id="contact-title">${esc(contact.heading)}</h2>
          <p>${esc(contact.body)}</p>
          <div class="contact-email-row">
            <a class="contact-email" href="mailto:${esc(content.person.email)}">${esc(content.person.email)} <span aria-hidden="true">↗</span></a>
            <button class="copy-btn" id="copy-email" type="button">${esc(contact.copyLabel)}</button>
          </div>
          <span class="sr-only" id="copy-status" role="status" aria-live="polite"></span>
          <ul class="contact-links" aria-label="Profiles and resume">
            ${list(contact.links, (link) => `
              <li>
                <a class="contact-link" href="${esc(link.url)}" target="_blank" rel="noopener noreferrer">${esc(link.label)} <span aria-hidden="true">↗</span></a>
              </li>
            `)}
          </ul>
          <dl class="contact-details">
            ${list(contact.details, (detail) => `
              <div class="contact-detail">
                <dt>${esc(detail.label)}</dt>
                <dd>${esc(detail.value)}</dd>
              </div>
            `)}
          </dl>
          <p class="contact-footnote">${esc(contact.footnote)}</p>
        </div>
        <div class="contact-form-card">
          <form id="contact-form" novalidate>
            <div class="form-field">
              <label for="contact-name">${esc(form.nameLabel)}</label>
              <input id="contact-name" name="name" type="text" autocomplete="name" placeholder="${esc(form.namePlaceholder)}" required>
            </div>
            <div class="form-field">
              <label for="contact-email-input">${esc(form.emailLabel)}</label>
              <input id="contact-email-input" name="email" type="email" autocomplete="email" placeholder="${esc(form.emailPlaceholder)}" required>
            </div>
            <div class="form-field">
              <label for="contact-message">${esc(form.messageLabel)}</label>
              <textarea id="contact-message" name="message" placeholder="${esc(form.messagePlaceholder)}" required></textarea>
            </div>
            <button class="btn btn-primary form-submit" type="submit">${esc(form.submitLabel)} <span aria-hidden="true">↗</span></button>
            <p class="form-note">${esc(form.note)}</p>
            <p class="form-status" id="form-status" role="status" aria-live="polite"></p>
          </form>
        </div>
      </div>
    `;
  }

  function renderFooter() {
    const footer = content.footer;
    $('#site-footer').innerHTML = `
      <div class="container">
        <div class="footer-top">
          <div>
            <p class="footer-brand">${esc(content.site.brand)}<sup>®</sup></p>
            <p class="footer-tagline">${esc(footer.tagline)}</p>
          </div>
          <nav class="footer-nav" aria-label="Footer navigation">
            ${list(content.nav, (item) => `<a href="${esc(item.href)}">${esc(item.label)}</a>`)}
            <a href="#top">${esc(footer.backToTop)} ↑</a>
          </nav>
        </div>
        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} ${esc(content.person.name)}. All rights reserved.</span>
          <span>${esc(content.site.footerNote)}</span>
        </div>
      </div>
    `;
  }

  const dialog = $('#project-dialog');
  const dialogBody = $('#dialog-body');
  const dialogKicker = $('#dialog-kicker');
  const dialogClose = $('#dialog-close');
  const PROJECT_HASH = '#/work/';

  function projectMarkup(project, index) {
    const labels = content.dialog;
    const total = pad(content.projects.length);
    const previous = content.projects[(index - 1 + content.projects.length) % content.projects.length];
    const next = content.projects[(index + 1) % content.projects.length];

    return `
      <div class="detail-grid">
        <figure class="detail-art" style="--accent:${esc(project.accent)}">
          <img src="${esc(project.image)}" alt="${esc(project.imageAlt)}" width="1200" height="900">
          <figcaption>${esc(project.label)} — project visual</figcaption>
        </figure>
        <div class="detail-copy">
          <p class="eyebrow">${esc(project.label)} / ${esc(project.number)} of ${total}</p>
          <h2 id="dialog-title">${esc(project.title)}</h2>
          <p class="detail-summary">${esc(project.summary)}</p>
          <dl class="detail-meta">
            <div><dt>Type</dt><dd>${esc(project.type)}</dd></div>
            <div><dt>Status</dt><dd>${esc(project.stage)}</dd></div>
          </dl>
          <ul class="tag-list" aria-label="Project tags">
            ${list(project.tags, (tag) => `<li>${esc(tag)}</li>`)}
          </ul>
          <div class="detail-links">
            ${list(project.links || [], (link) => `<a class="project-link-btn" href="${esc(link.url)}" target="_blank" rel="noopener noreferrer">${esc(link.label)} <span aria-hidden="true">↗</span></a>`)}
          </div>
        </div>
      </div>
      <div class="detail-sections">
        <section>
          <h3>${esc(labels.briefLabel)}</h3>
          <p>${esc(project.details.brief)}</p>
        </section>
        <section>
          <h3>${esc(labels.approachLabel)}</h3>
          <p>${esc(project.details.approach)}</p>
        </section>
        <section>
          <h3>${esc(labels.outcomeLabel)}</h3>
          <p>${esc(project.details.outcome)}</p>
        </section>
      </div>
      <aside class="detail-aside" aria-label="Project highlights and status note">
        <div>
          <h3>${esc(labels.deliverablesLabel)}</h3>
          <ul>${list(project.details.deliverables, (item) => `<li>${esc(item)}</li>`)}</ul>
        </div>
        <p class="project-note">${esc(project.details.note)}</p>
      </aside>
      <div class="dialog-nav">
        <button type="button" data-goto="${esc(previous.id)}">← ${esc(labels.prevLabel)}: ${esc(previous.title)}</button>
        <button type="button" data-goto="${esc(next.id)}">${esc(labels.nextLabel)}: ${esc(next.title)} →</button>
      </div>
    `;
  }

  function openProject(id, push = true) {
    const index = content.projects.findIndex((project) => project.id === id);
    if (index === -1) return;

    const project = content.projects[index];
    dialog.dataset.projectId = project.id;
    dialogKicker.textContent = fill(project.label);
    dialogBody.innerHTML = projectMarkup(project, index);
    dialogBody.scrollTop = 0;

    if (!dialog.open) dialog.showModal();
    document.body.classList.add('modal-open');

    if (push) {
      history.pushState({ project: project.id }, '', `${PROJECT_HASH}${encodeURIComponent(project.id)}`);
    }

    dialogClose.focus({ preventScroll: true });
  }

  function syncFromHash() {
    const match = location.hash.match(/^#\/work\/(.+)$/);
    const id = match ? decodeURIComponent(match[1]) : null;
    const project = id ? content.projects.find((item) => item.id === id) : null;

    if (project) {
      if (!dialog.open || dialog.dataset.projectId !== project.id) {
        openProject(project.id, false);
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }

  function initProjectDialog() {
    dialogClose.setAttribute('aria-label', content.dialog.closeLabel);

    dialogClose.addEventListener('click', () => dialog.close());

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener('close', () => {
      document.body.classList.remove('modal-open');
      dialog.dataset.projectId = '';
      if (location.hash.startsWith(PROJECT_HASH)) {
        history.replaceState({}, '', location.pathname + location.search);
      }
    });

    dialogBody.addEventListener('click', (event) => {
      const button = event.target.closest('[data-goto]');
      if (button) openProject(button.dataset.goto, true);
    });

    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[data-project]');
      if (!link) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      openProject(link.dataset.project, true);
    });

    window.addEventListener('popstate', syncFromHash);
    window.addEventListener('hashchange', syncFromHash);
  }

  function fallbackCopy(text) {
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();

    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch (error) {
      copied = false;
    }

    field.remove();
    return copied;
  }

  async function copyEmail() {
    const email = content.person.email;
    let copied = false;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
        copied = true;
      } else {
        copied = fallbackCopy(email);
      }
    } catch (error) {
      copied = fallbackCopy(email);
    }

    const button = $('#copy-email');
    const status = $('#copy-status');
    if (!button || !status) return;

    if (copied) {
      button.textContent = content.contact.copiedLabel;
      status.textContent = `${content.contact.copiedLabel}: ${email}`;
      window.setTimeout(() => {
        button.textContent = content.contact.copyLabel;
        status.textContent = '';
      }, 2600);
    } else {
      status.textContent = `Could not copy. Select the email address instead: ${email}`;
    }
  }

  function initCopyEmail() {
    const button = $('#copy-email');
    if (button) button.addEventListener('click', copyEmail);
  }

  function initContactForm() {
    const form = $('#contact-form');
    if (!form) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const email = String(data.get('email') || '').trim();
      const message = String(data.get('message') || '').trim();
      const subject = encodeURIComponent(`Project enquiry from ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
      const status = $('#form-status');

      if (status) {
        status.textContent = fill(content.contact.form.status);
        status.classList.add('is-visible');
      }

      window.location.href = `mailto:${content.person.email}?subject=${subject}&body=${body}`;
    });
  }

  function init() {
    applyMeta();
    renderHeader();
    renderHero();
    renderTicker();
    renderWork();
    renderAbout();
    renderContact();
    renderFooter();
    initProjectDialog();
    initCopyEmail();
    initContactForm();
    syncFromHash();
  }

  init();
})();
