(() => {
  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");
  const progress = document.querySelector("[data-progress]");
  const year = document.querySelector("[data-year]");
  const WHATSAPP = "5519997458987";

  if (year) year.textContent = String(new Date().getFullYear());

  document.documentElement.classList.add("js");

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const closeMenu = () => {
    header?.classList.remove("is-open");
    document.body.classList.remove("nav-open");
    toggle?.setAttribute("aria-expanded", "false");
    const label = toggle?.querySelector(".sr-only");
    if (label) label.textContent = "Abrir menu";
  };

  const openMenu = () => {
    header?.classList.add("is-open");
    document.body.classList.add("nav-open");
    toggle?.setAttribute("aria-expanded", "true");
    const label = toggle?.querySelector(".sr-only");
    if (label) label.textContent = "Fechar menu";
  };

  toggle?.addEventListener("click", () => {
    if (header?.classList.contains("is-open")) closeMenu();
    else openMenu();
  });

  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) closeMenu();
  });

  let ticking = false;
  const onScroll = () => {
    header?.classList.toggle("is-solid", window.scrollY > 8);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? window.scrollY / max : 0;
    if (progress) progress.style.transform = `scaleX(${ratio})`;
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(onScroll);
  }, { passive: true });
  onScroll();

  const spyLinks = [...document.querySelectorAll("[data-spy]")];
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      spyLinks.forEach((link) => {
        const active = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });

  document.querySelectorAll("main section[id]").forEach((section) => spy.observe(section));

  const revealNodes = [...document.querySelectorAll(".reveal")];
  if (reduced) {
    revealNodes.forEach((node) => node.classList.add("is-in"));
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });
    revealNodes.forEach((node) => revealObserver.observe(node));
  }

  const tabs = [...document.querySelectorAll("[data-mode]")];
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const mode = tab.dataset.mode;
      tabs.forEach((item) => {
        const selected = item === tab;
        item.setAttribute("aria-selected", selected ? "true" : "false");
      });
      document.querySelectorAll("[data-panel]").forEach((panel) => {
        panel.hidden = panel.dataset.panel !== mode;
      });
    });
  });

  const hub = document.querySelector("[data-hub-index]");
  const layerButtons = [...document.querySelectorAll(".layer-btn")];

  const selectLayer = (id) => {
    layerButtons.forEach((button) => {
      const on = button.dataset.layer === id;
      button.setAttribute("aria-pressed", on ? "true" : "false");
      if (on && hub) hub.textContent = button.querySelector("em")?.textContent || "";
    });
    document.querySelectorAll(".ring").forEach((ring) => {
      const on = ring.dataset.id === id;
      ring.classList.toggle("is-on", on);
      ring.classList.toggle("is-dim", !on);
    });
  };

  layerButtons.forEach((button) => {
    button.addEventListener("click", () => selectLayer(button.dataset.layer));
  });

  document.querySelector("[data-layers]")?.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    const current = layerButtons.indexOf(document.activeElement);
    if (current < 0) return;
    event.preventDefault();
    const next = event.key === "ArrowDown"
      ? (current + 1) % layerButtons.length
      : (current - 1 + layerButtons.length) % layerButtons.length;
    layerButtons[next].focus();
    selectLayer(layerButtons[next].dataset.layer);
  });

  selectLayer("rotary");

  const serviceNames = {
    fabricacao: "Fabricação de selo mecânico",
    recuperacao: "Recuperação de selo",
    bombas: "Manutenção de bomba",
    unioes: "União rotativa",
    redutores: "Redutor",
    auxiliares: "Equipamento auxiliar",
    orientacao: "Orientação técnica"
  };

  const quote = document.querySelector(".quote");
  const quotePanel = document.querySelector("#orcamento-painel");
  const openButton = document.querySelector("[data-open-quote]");

  const revealQuote = () => {
    quotePanel?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    window.setTimeout(() => {
      document.querySelector("#orcamento [name='nome']")?.focus({ preventScroll: true });
    }, reduced ? 0 : 350);
  };

  const setQuoteOpen = (open) => {
    if (!quote || !quotePanel) return;
    quote.classList.toggle("is-open", open);
    if ("inert" in quotePanel) quotePanel.inert = !open;
    quotePanel.setAttribute("aria-hidden", open ? "false" : "true");
    openButton?.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) revealQuote();
  };

  setQuoteOpen(false);

  openButton?.addEventListener("click", () => {
    setQuoteOpen(!quote?.classList.contains("is-open"));
  });

  document.querySelector("[data-close-quote]")?.addEventListener("click", () => {
    setQuoteOpen(false);
    openButton?.focus();
  });

  document.querySelectorAll('a[href="#contato"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const service = link.dataset.service;
      const select = document.querySelector("#servico");
      if (service && select) select.value = service;
      if (location.hash !== "#contato") history.pushState(null, "", "#contato");
      setQuoteOpen(true);
    });
  });

  const form = document.querySelector("#orcamento");
  const success = document.querySelector("[data-success]");
  const status = document.querySelector("[data-form-status]");
  const fallback = document.querySelector("[data-wa-fallback]");

  const setError = (name, message) => {
    const field = form?.querySelector(`[name="${name}"]`);
    const slot = form?.querySelector(`[data-error-for="${name}"]`);
    if (field) field.setAttribute("aria-invalid", message ? "true" : "false");
    if (slot) slot.textContent = message;
    return !message;
  };

  const fluidoNames = {
    agua: "Água",
    oleo: "Óleo",
    quimico: "Produto químico",
    outro: "Outro",
    "nao-sei": "Não sei"
  };
  const sintomaNames = {
    vaza: "Está vazando",
    desgaste: "Faces gastas",
    quebra: "Peça quebrada ou incompleta",
    preventivo: "Manutenção preventiva",
    "nao-sei": "Ainda não sei"
  };
  const referenciaNames = {
    peca: "Tenho a peça",
    desenho: "Tenho desenho",
    medidas: "Só tenho medidas",
    nao: "Ainda não tenho"
  };

  const validate = () => {
    const nome = form.nome.value.trim();
    const telefone = form.telefone.value.trim();
    const email = form.email.value.trim();
    const servico = form.servico.value;
    const equipamento = form.equipamento.value.trim();
    const quantidade = form.quantidade.value.trim();
    const sintoma = form.sintoma.value;
    const digits = telefone.replace(/\D/g, "");
    let ok = true;

    ok = setError("nome", nome.length >= 2 ? "" : "Diga como podemos chamar você.") && ok;
    ok = setError("telefone", digits.length >= 10 ? "" : "Informe um telefone com DDD.") && ok;
    ok = setError("email", !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Esse e-mail parece incompleto.") && ok;
    ok = setError("servico", servico ? "" : "Escolha um serviço.") && ok;
    ok = setError("equipamento", equipamento.length >= 2 ? "" : "Informe o modelo ou escreva que não sabe.") && ok;
    ok = setError("sintoma", sintoma ? "" : "Diga o que a peça apresenta.") && ok;
    ok = setError("quantidade", !quantidade || Number(quantidade) >= 1 ? "" : "A quantidade precisa ser pelo menos 1.") && ok;
    return ok;
  };

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validate()) {
      if (status) status.textContent = "Revise os campos marcados.";
      form.querySelector("[aria-invalid='true']")?.focus();
      return;
    }

    const nome = form.nome.value.trim();
    const telefone = form.telefone.value.trim();
    const email = form.email.value.trim();
    const servico = serviceNames[form.servico.value] || form.servico.value;
    const equipamento = form.equipamento.value.trim();
    const eixo = form.eixo.value.trim();
    const quantidade = form.quantidade.value.trim();
    const fluido = fluidoNames[form.fluido.value] || "";
    const sintoma = sintomaNames[form.sintoma.value] || form.sintoma.value;
    const referencia = referenciaNames[form.referencia.value] || "";
    const mensagem = form.mensagem.value.trim();
    const lines = [
      "Olá, Anseal. Quero um orçamento.",
      `Nome: ${nome}`,
      `Telefone: ${telefone}`,
      email ? `E-mail: ${email}` : "",
      `Serviço: ${servico}`,
      `Equipamento: ${equipamento}`,
      eixo ? `Diâmetro do eixo: ${eixo}` : "",
      quantidade ? `Quantidade: ${quantidade}` : "",
      fluido ? `Fluido: ${fluido}` : "",
      `O que apresenta: ${sintoma}`,
      referencia ? `Tenho em mãos: ${referencia}` : "",
      mensagem ? `Observação: ${mensagem}` : ""
    ].filter(Boolean);
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`;

    if (fallback) fallback.href = url;
    if (status) status.textContent = "";
    form.hidden = true;
    if (success) success.hidden = false;

    const opened = window.open(url, "_blank", "noopener,noreferrer");
    if (!opened) window.location.href = url;
  });

  document.querySelector("[data-reset]")?.addEventListener("click", () => {
    if (success) success.hidden = true;
    if (form) {
      form.hidden = false;
      form.reset();
      form.querySelectorAll("[aria-invalid]").forEach((field) => field.setAttribute("aria-invalid", "false"));
      form.querySelectorAll("[data-error-for]").forEach((slot) => {
        slot.textContent = "";
      });
    }
  });
})();
