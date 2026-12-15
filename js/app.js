/* Smart Play – version corrigée (JavaScript natif, sans bibliothèque) */
(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- 1. Mode sombre ---------- */
  const root = document.documentElement;
  const themeBtn = $(".theme-toggle");
  const STORAGE_KEY = "smartplay-theme";
  const readTheme = () => { try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; } };
  const saveTheme = (v) => { try { localStorage.setItem(STORAGE_KEY, v); } catch (e) { /* indisponible */ } };
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    themeBtn.setAttribute("aria-pressed", String(theme === "dark"));
  }
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(readTheme() || (prefersDark ? "dark" : "light"));
  themeBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    saveTheme(next);
  });

  /* ---------- 3. Menu mobile (panneau) et sous-menu « Nos Activités » ---------- */
  const menuBtn = $(".menu-toggle");
  const nav = $("#menu-principal");
  const backdrop = $(".nav-backdrop");
  const closeBtn = $(".nav-close");
  const subBtn = $(".sub-toggle");
  const desktop = window.matchMedia("(min-width: 1000px)");

  function closeSub() { subBtn.setAttribute("aria-expanded", "false"); }
  function openMenu() {
    nav.classList.add("is-open");
    backdrop.hidden = false;
    document.body.classList.add("menu-open");
    menuBtn.setAttribute("aria-expanded", "true");
    closeBtn.focus();
  }
  function closeMenu(returnFocus) {
    if (!nav.classList.contains("is-open")) return;
    nav.classList.remove("is-open");
    backdrop.hidden = true;
    document.body.classList.remove("menu-open");
    menuBtn.setAttribute("aria-expanded", "false");
    closeSub();
    if (returnFocus) menuBtn.focus();
  }

  menuBtn.addEventListener("click", openMenu);
  closeBtn.addEventListener("click", () => closeMenu(true));
  backdrop.addEventListener("click", () => closeMenu(true));
  subBtn.addEventListener("click", () => {
    subBtn.setAttribute("aria-expanded", String(subBtn.getAttribute("aria-expanded") !== "true"));
  });
  desktop.addEventListener("change", () => closeMenu(false));

  document.addEventListener("click", (e) => { if (desktop.matches && !e.target.closest(".has-sub")) closeSub(); });
  $(".has-sub").addEventListener("focusout", (e) => {
    if (desktop.matches && !e.currentTarget.contains(e.relatedTarget)) closeSub();
  });

  document.addEventListener("keydown", (e) => {
    const open = nav.classList.contains("is-open");
    if (e.key === "Escape") {
      if (subBtn.getAttribute("aria-expanded") === "true" && desktop.matches) { closeSub(); subBtn.focus(); }
      else if (open) closeMenu(true);
    }
    /* Garder le focus dans le panneau ouvert */
    if (e.key === "Tab" && open) {
      const items = $$("a, button", nav).filter((el) => el.offsetParent !== null);
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- 4. Galerie des réalisations ---------- */
  const gallery = $("#galerie");
  const filterStatus = $(".filter-status");

  function cardHtml(r) {
    const cat = CATEGORIES[r.categorie].label;
    const n = r.photos.length;
    const visual = n
      ? `<img src="${photoUrl(r.photos[0][0])}" alt="" loading="lazy" width="1270" height="680">
          <span class="photo-count">${n} photo${n > 1 ? "s" : ""}</span>`
      : `<span class="img-fallback">Photo à fournir par Smart Play</span>`;
    return `<li class="project-card" data-cat="${r.categorie}">
      <a href="#projet/${r.id}" class="project-link">
        <span class="thumb-wrap">${visual}</span>
        <span class="project-meta">${cat} · ${r.date}</span>
        <h3 class="project-name">${esc(r.client)}</h3>
        <span class="project-more">Voir le projet <span aria-hidden="true">→</span></span>
      </a>
    </li>`;
  }

  gallery.innerHTML = REALISATIONS.map(cardHtml).join("");

  $$(".filter").forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      $$(".filter").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      let count = 0;
      $$(".project-card", gallery).forEach((card) => {
        const show = f === "tous" || card.dataset.cat === f;
        card.hidden = !show;
        if (show) count++;
      });
      filterStatus.textContent = `${count} réalisation${count > 1 ? "s" : ""} affichée${count > 1 ? "s" : ""}.`;
    });
  });

  /* ---------- 5. Page détail d'une réalisation ---------- */
  const homeView = $("#vue-accueil");
  const projectView = $("#vue-projet");
  const homeLink = $('.nav-list a[href="#accueil"]');
  const BASE_TITLE = "Affichage publicitaire, publicité bus Guadeloupe, Martinique et Guyane – Smartplay (prototype corrigé)";

  const photoAlt = (r, i) => r.photos[i - 1][1];
  const mainPhoto = (r, i) => r.photos.length
    ? `<img src="${photoUrl(r.photos[i][0])}" alt="${esc(r.photos[i][1])}">`
    : `<div class="img-fallback">Photos à fournir par Smart Play</div>`;

  function renderProject(r) {
    const cat = CATEGORIES[r.categorie];
    const idx = REALISATIONS.indexOf(r);
    const prev = REALISATIONS[(idx - 1 + REALISATIONS.length) % REALISATIONS.length];
    const next = REALISATIONS[(idx + 1) % REALISATIONS.length];
    const similar = REALISATIONS.filter((p) => p.categorie === r.categorie && p.id !== r.id).slice(0, 3);
    const many = r.photos.length > 1;
    const thumbs = r.photos.map((p, i) =>
      `<li><button type="button" class="thumb" data-photo="${i}" aria-pressed="${i === 0}"
          aria-label="Afficher la photo ${i + 1} sur ${r.photos.length}">
        <img src="${photoUrl(p[0])}" alt="" loading="lazy"></button></li>`).join("");
    const steps = ETAPES_TYPES[r.categorie].map((s) => `<li>${s}</li>`).join("");

    projectView.innerHTML = `
      <div class="container">
        <nav class="breadcrumb" aria-label="Fil d’Ariane">
          <ol>
            <li><a href="#accueil">Accueil</a></li>
            <li><a href="#realisations">Nos réalisations</a></li>
            <li aria-current="page">${esc(r.client)}</li>
          </ol>
        </nav>

        <header class="project-header">
          <p class="eyebrow">${cat.label} · ${r.date}</p>
          <h1 id="projet-titre" tabindex="-1">${esc(r.client)}</h1>
          <p class="section-lead">[Résumé du projet en une phrase, à fournir par Smart Play.]</p>
        </header>

        <section class="viewer" aria-label="Photos du projet">
          <figure class="viewer-main">
            <div class="viewer-stage">${mainPhoto(r, 0)}</div>
            <figcaption aria-live="polite">${r.photos.length ? `Photo 1 sur ${r.photos.length} – ${esc(photoAlt(r, 1))}` : "Les photos de ce projet sont à fournir par Smart Play."}</figcaption>
          </figure>
          ${many ? `<div class="viewer-controls">
            <button type="button" class="btn btn-outline viewer-prev"><span aria-hidden="true">←</span> Précédente</button>
            <ul class="thumbs" aria-label="Miniatures">${thumbs}</ul>
            <button type="button" class="btn btn-outline viewer-next">Suivante <span aria-hidden="true">→</span></button>
          </div>` : ""}
        </section>

        <div class="story">
          <section class="story-block">
            <h2>Le client</h2>
            <p>[Présentation de ${esc(r.client)} : activité, secteur, localisation.]</p>
          </section>
          <section class="story-block">
            <h2>Le besoin</h2>
            <p>[Ce que le client souhaitait communiquer, ses contraintes, son délai.]</p>
          </section>
          <section class="story-block">
            <h2>La solution</h2>
            <p>[Les choix de Smart Play : support, matériaux, design, pose.]</p>
          </section>
          <section class="story-block">
            <h2>Les étapes</h2>
            <ol class="steps">${steps}</ol>
            <p class="small">Étapes types de l’activité, à ajuster pour ce projet.</p>
          </section>
        </div>

        <aside class="project-cta" aria-labelledby="cta-titre">
          <h2 id="cta-titre">Un projet similaire en tête ?</h2>
          <p>La demande de devis sera préremplie avec cette réalisation comme référence.</p>
          <a class="btn btn-primary" href="#devis/${r.id}">Demander un devis similaire</a>
          <p class="small" style="margin-top:1rem"><a href="${cat.page}" style="color:inherit">En savoir plus sur l’activité « ${cat.label} »</a></p>
        </aside>

        ${similar.length ? `<section class="similar" aria-labelledby="similaires-titre">
          <h2 id="similaires-titre">Autres réalisations : ${cat.label.toLowerCase()}</h2>
          <ul class="gallery">${similar.map(cardHtml).join("")}</ul>
        </section>` : ""}

        <nav class="project-pager" aria-label="Réalisation précédente ou suivante">
          <a href="#projet/${prev.id}" class="btn btn-outline"><span aria-hidden="true">←</span> ${esc(prev.client)}</a>
          <a href="#projet/${next.id}" class="btn btn-outline">${esc(next.client)} <span aria-hidden="true">→</span></a>
        </nav>
      </div>`;

    if (many) setupViewer(r);
  }

  function setupViewer(r) {
    let current = 0;
    const stage = $(".viewer-stage", projectView);
    const caption = $(".viewer-main figcaption", projectView);
    const thumbBtns = $$(".thumb", projectView);
    function show(i) {
      current = (i + r.photos.length) % r.photos.length;
      stage.innerHTML = mainPhoto(r, current);
      caption.textContent = `Photo ${current + 1} sur ${r.photos.length} – ${photoAlt(r, current + 1)}`;
      thumbBtns.forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.photo) === current)));
    }
    thumbBtns.forEach((b) => b.addEventListener("click", () => show(Number(b.dataset.photo))));
    $(".viewer-prev", projectView).addEventListener("click", () => show(current - 1));
    $(".viewer-next", projectView).addEventListener("click", () => show(current + 1));
    projectView.addEventListener("keydown", (e) => {
      if (!e.target.closest(".viewer")) return;
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
    });
  }

  /* ---------- 6. Navigation par ancres ---------- */
  function showHome() {
    projectView.hidden = true;
    projectView.innerHTML = "";
    homeView.hidden = false;
    homeLink.setAttribute("aria-current", "page");
    document.title = BASE_TITLE;
  }
  function goToSection(id) {
    const target = document.getElementById(id);
    if (!target) return;
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.scrollIntoView();
    target.focus({ preventScroll: true });
  }
  function route(rawHash) {
    const hash = decodeURIComponent((rawHash || "").replace(/^#/, ""));
    const [view, param] = hash.split("/");
    if (view === "projet") {
      const r = REALISATIONS.find((p) => p.id === param);
      if (!r) { showHome(); goToSection("realisations"); return; }
      homeView.hidden = true;
      projectView.hidden = false;
      homeLink.removeAttribute("aria-current");
      renderProject(r);
      document.title = `${r.client} – Nos réalisations – Smartplay (prototype corrigé)`;
      window.scrollTo(0, 0);
      $("#projet-titre").focus();
      return;
    }
    showHome();
    if (view === "devis") {
      const r = REALISATIONS.find((p) => p.id === param);
      if (r) prefillFromProject(r);
      goToSection("contact");
      return;
    }
    if (view === "accueil" || !hash) { window.scrollTo(0, 0); return; }
    goToSection(view);
  }

  function navigate(hash) {
    try { history.pushState(null, "", hash); } catch (err) { /* aperçu protégé : on change juste la vue */ }
    route(hash);
  }

  /* Tous les liens internes (#...) passent par le JavaScript */
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link || link.classList.contains("skip-link") || link.closest(".form-summary")) return;
    e.preventDefault();
    closeMenu(false);
    navigate(link.getAttribute("href"));
  });
  window.addEventListener("popstate", () => route(location.hash));

  $(".skip-link").addEventListener("click", (e) => { e.preventDefault(); $("#contenu").focus(); });

  /* ---------- 7. Formulaire de contact ---------- */
  const form = $("#form-contact");
  const summary = $("#form-summary");
  const success = $("#form-success");

  function prefillFromProject(r) {
    resetForm();
    $("#type").value = r.categorie;
    $("#message").value = `Bonjour, je souhaite un projet similaire à la réalisation « ${r.client} » (${CATEGORIES[r.categorie].label}, ${r.date}).\n`;
  }

  const rules = {
    nom: (v) => (v.trim() ? "" : "Indiquez votre nom."),
    prenom: (v) => (v.trim() ? "" : "Indiquez votre prénom."),
    email: (v) => {
      if (!v.trim()) return "Indiquez votre adresse e-mail.";
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "L’adresse e-mail n’est pas valide. Format attendu : nom@domaine.fr";
    },
    tel: (v) => {
      if (!v.trim()) return "";
      return /^\d{10,15}$/.test(v.replace(/[\s.\-()+]/g, "")) ? "" : "Le numéro doit contenir au moins 10 chiffres. Exemple : 0690 12 34 56";
    },
    type: (v) => (v ? "" : "Choisissez le type de demande."),
    message: (v) => (v.trim().length >= 10 ? "" : "Décrivez votre demande en quelques mots (10 caractères minimum).")
  };

  function validateField(name) {
    const field = form.elements[name];
    const msg = rules[name](field.value);
    $(`#${name}-err`).textContent = msg ? `Erreur : ${msg}` : "";
    field.setAttribute("aria-invalid", msg ? "true" : "false");
    field.closest(".field").classList.toggle("has-error", Boolean(msg));
    return msg;
  }

  Object.keys(rules).forEach((name) => {
    const field = form.elements[name];
    field.addEventListener("blur", () => { if (field.value) validateField(name); });
    field.addEventListener("input", () => { if (field.getAttribute("aria-invalid") === "true") validateField(name); });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const errors = Object.keys(rules).map((name) => ({ name, msg: validateField(name) })).filter((x) => x.msg);
    if (errors.length) {
      summary.innerHTML = `<h3>${errors.length} champ${errors.length > 1 ? "s" : ""} à corriger</h3>
        <ul>${errors.map((x) => `<li><a href="#${x.name}">${x.msg}</a></li>`).join("")}</ul>`;
      summary.hidden = false;
      summary.focus();
      return;
    }
    summary.hidden = true;
    const typeLabel = form.elements.type.selectedOptions[0].textContent;
    $("#success-text").textContent =
      `${form.elements.prenom.value.trim()}, votre demande « ${typeLabel} » a bien été préparée. Smart Play vous répondra à l’adresse ${form.elements.email.value.trim()}.`;
    form.hidden = true;
    success.hidden = false;
    success.focus();
  });

  summary.addEventListener("click", (e) => {
    const link = e.target.closest("a");
    if (!link) return;
    e.preventDefault();
    document.getElementById(link.getAttribute("href").slice(1)).focus();
  });

  function resetForm() {
    form.reset();
    $$(".field-error", form).forEach((p) => (p.textContent = ""));
    $$("[aria-invalid]", form).forEach((f) => f.removeAttribute("aria-invalid"));
    $$(".has-error", form).forEach((f) => f.classList.remove("has-error"));
    summary.hidden = true;
    form.hidden = false;
    success.hidden = true;
  }
  $("#new-request").addEventListener("click", () => { resetForm(); $("#nom").focus(); });

  route(location.hash);
})();
