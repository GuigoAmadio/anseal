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
  const heroNav = document.querySelector(".hero-nav");
  const navLine = heroNav ? document.createElement("span") : null;
  let navHover = null;

  const placeNavLine = (link, animate = true) => {
    if (!navLine) return;
    if (!animate) navLine.style.transition = "none";
    if (!link) {
      navLine.style.opacity = "0";
    } else {
      const navBox = heroNav.getBoundingClientRect();
      const box = link.getBoundingClientRect();
      navLine.style.opacity = "1";
      navLine.style.left = `${box.left - navBox.left}px`;
      navLine.style.width = `${box.width}px`;
      navLine.style.top = `${box.bottom - navBox.top + 4}px`;
    }
    if (!animate) requestAnimationFrame(() => { navLine.style.transition = ""; });
  };

  if (navLine) {
    navLine.className = "nav-line";
    navLine.setAttribute("aria-hidden", "true");
    heroNav.appendChild(navLine);
    heroNav.addEventListener("mouseover", (event) => {
      const link = event.target.closest("a");
      if (!link || !heroNav.contains(link)) return;
      navHover = link;
      placeNavLine(link);
    });
    heroNav.addEventListener("mouseleave", () => {
      navHover = null;
      placeNavLine(heroNav.querySelector("a.is-active"));
    });
    window.addEventListener("resize", () => {
      placeNavLine(navHover || heroNav.querySelector("a.is-active"), false);
    });
  }

  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      spyLinks.forEach((link) => {
        const active = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
      if (!navHover) placeNavLine(heroNav?.querySelector("a.is-active"), false);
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
  const quoteMore = document.querySelector("#orcamento-resto");
  const continueWrap = document.querySelector(".form-continue");
  const continueButton = document.querySelector("[data-continue]");
  let quoteCloseTimer = 0;

  const parkContinue = (atEnd) => {
    if (!continueWrap || !quoteMore) return;
    if (atEnd) quoteMore.after(continueWrap);
    else quoteMore.before(continueWrap);
  };

  const finishQuoteClose = () => {
    window.clearTimeout(quoteCloseTimer);
    quoteMore?.removeEventListener("transitionend", onQuoteCloseEnd);
    if (quote && !quote.classList.contains("is-more")) parkContinue(false);
  };

  const onQuoteCloseEnd = (event) => {
    if (event.target !== quoteMore || event.propertyName !== "grid-template-rows") return;
    finishQuoteClose();
  };

  const setQuoteMore = (open, animate = true) => {
    if (!quote || !quoteMore) return;
    window.clearTimeout(quoteCloseTimer);
    quoteMore.removeEventListener("transitionend", onQuoteCloseEnd);
    if (open) {
      parkContinue(true);
      quote.classList.add("is-more");
    } else if (animate && quote.classList.contains("is-more")) {
      quote.classList.remove("is-more");
      quoteMore.addEventListener("transitionend", onQuoteCloseEnd);
      quoteCloseTimer = window.setTimeout(finishQuoteClose, reduced ? 0 : 700);
    } else {
      quote.classList.remove("is-more");
      parkContinue(false);
    }
    if ("inert" in quoteMore) quoteMore.inert = !open;
    quoteMore.setAttribute("aria-hidden", open ? "false" : "true");
    continueButton?.setAttribute("aria-expanded", open ? "true" : "false");
  };

  setQuoteMore(false, false);

  continueButton?.addEventListener("click", () => {
    setQuoteMore(!quote.classList.contains("is-more"));
  });

  document.querySelectorAll('a[href="#contato"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const service = link.dataset.service;
      const select = document.querySelector("#servico");
      if (service && select) select.value = service;
      if (location.hash !== "#contato") history.pushState(null, "", "#contato");
      document.getElementById("contato")?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      window.setTimeout(() => {
        document.querySelector("#orcamento [name='nome']")?.focus({ preventScroll: true });
      }, reduced ? 0 : 350);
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

  const passoTrilho = document.querySelector(".passo-trilho");
  const passoPath = passoTrilho?.querySelector("path");
  const passoBola = passoTrilho?.querySelector(".passo-bola");
  if (passoTrilho && passoPath && passoBola) {
    const unit = (x, y) => {
      const len = Math.hypot(x, y) || 1;
      return { x: x / len, y: y / len };
    };
    const curve = (a, b, ta, tb, k) => {
      const dist = Math.hypot(b.x - a.x, b.y - a.y);
      const h = dist * k;
      return [a, { x: a.x + ta.x * h, y: a.y + ta.y * h }, { x: b.x - tb.x * h, y: b.y - tb.y * h }, b];
    };
    const sample = (c, n = 24) => {
      const pts = [];
      for (let i = 0; i <= n; i += 1) {
        const t = i / n;
        const u = 1 - t;
        pts.push({
          x: u ** 3 * c[0].x + 3 * u ** 2 * t * c[1].x + 3 * u * t ** 2 * c[2].x + t ** 3 * c[3].x,
          y: u ** 3 * c[0].y + 3 * u ** 2 * t * c[1].y + 3 * u * t ** 2 * c[2].y + t ** 3 * c[3].y,
        });
      }
      return pts;
    };
    const fitPasso = () => {
      const origin = passoTrilho.getBoundingClientRect();
      if (origin.width < 2 || origin.height < 2) return;
      const centers = [...passoTrilho.parentElement.querySelectorAll(":scope > li:not(.passo-trilho) .step-fig")].map((fig) => {
        const box = fig.getBoundingClientRect();
        return {
          x: box.left + box.width / 2 - origin.left,
          y: box.top + box.height / 2 - origin.top,
        };
      });
      if (centers.length !== 5) return;
      const [p1, p2, p3, p4, p5] = centers;
      let segments;
      let stopAfter;
      if (passoTrilho.parentElement.classList.contains("passos-s")) {
        const caption = passoTrilho.parentElement.querySelector("li:nth-child(3) .step-copy");
        const cap = caption.getBoundingClientRect();
        const textRight = cap.right - origin.left;
        const textBottom = cap.bottom - origin.top;
        const railX = Math.min(origin.width - 40, textRight + 30);
        const hook = {
          x: railX,
          y: p2.y + Math.max(34, (textBottom - p2.y) * 0.36),
        };
        const knee = {
          x: railX - 12,
          y: Math.min(textBottom + 32, p3.y - 24),
        };
        const down = unit(0.02, 1);
        const turn = unit(-0.92, 0.22);
        const intoP3 = unit(-1, 0.04);
        segments = [
          curve(p1, p2, unit(1, 0.14), unit(1, 0.08), 0.34),
          curve(p2, hook, unit(1, 0.18), down, 0.5),
          curve(hook, knee, down, turn, 0.45),
          curve(knee, p3, turn, intoP3, 0.36),
          curve(p3, p4, intoP3, unit(0.8, 0.5), 0.5),
          curve(p4, p5, unit(1, 0.22), unit(1, 0.1), 0.34),
        ];
        stopAfter = new Set([0, 3, 4]);
        passoTrilho._cauda = null;
      } else {
        const span = p5.x - p1.x || 1;
        const amp = p2.y - p1.y;
        const slope = (t) => amp * 2 * Math.PI / span * Math.cos(2 * Math.PI * t);
        const wave = (a, b, ta, tb) => {
          const dx = (b.x - a.x) / 3;
          return [
            a,
            { x: a.x + dx, y: a.y + slope(ta) * dx },
            { x: b.x - dx, y: b.y - slope(tb) * dx },
            b,
          ];
        };
        segments = [
          wave(p1, p2, 0, 0.25),
          wave(p2, p3, 0.25, 0.5),
          wave(p3, p4, 0.5, 0.75),
          wave(p4, p5, 0.75, 1),
        ];
        stopAfter = new Set([0, 1, 2, 3]);
        passoTrilho._cauda = null;
        const title = document.querySelector("#contato-title");
        const order = document.querySelector("#contato");
        const lastCopy = passoTrilho.parentElement.querySelector("li:nth-child(6) .step-copy");
        if (title && order && lastCopy) {
          const inkOf = (root) => {
            let left = Infinity;
            let right = -Infinity;
            let bottom = -Infinity;
            for (const el of root.querySelectorAll("b, p")) {
              const range = document.createRange();
              range.selectNodeContents(el);
              for (const box of range.getClientRects()) {
                left = Math.min(left, box.left);
                right = Math.max(right, box.right);
                bottom = Math.max(bottom, box.bottom);
              }
            }
            return { left, right, bottom };
          };
          const lastInk = inkOf(lastCopy);
          const titleBox = title.getBoundingClientRect();
          const alvo = {
            x: titleBox.left + titleBox.width / 2 - origin.left,
            y: titleBox.top + titleBox.height / 2 - origin.top,
          };
          const edge = order.getBoundingClientRect().right - origin.left - 12;
          const side = Math.min(Math.max(lastInk.right - origin.left + 26, p5.x + 64), edge);
          const bow = {
            x: side,
            y: lastInk.bottom - origin.top + 10,
          };
          const turn = unit(alvo.x - bow.x, alvo.y - bow.y);
          segments.push(curve(p5, bow, unit(1, 0.42), turn, 0.46));
          const descend = curve(bow, alvo, turn, unit(-0.12, 1), 0.42);
          const seam = order.getBoundingClientRect().top - origin.top + 8;
          const atY = (c, t) => {
            const u = 1 - t;
            return u ** 3 * c[0].y + 3 * u ** 2 * t * c[1].y + 3 * u * t ** 2 * c[2].y + t ** 3 * c[3].y;
          };
          const splitAt = (c, t) => {
            const lerp = (p, q, u) => ({ x: p.x + (q.x - p.x) * u, y: p.y + (q.y - p.y) * u });
            const ab = lerp(c[0], c[1], t);
            const bc = lerp(c[1], c[2], t);
            const cd = lerp(c[2], c[3], t);
            const abc = lerp(ab, bc, t);
            const bcd = lerp(bc, cd, t);
            const mid = lerp(abc, bcd, t);
            return [[c[0], ab, abc, mid], [mid, bcd, cd, c[3]]];
          };
          if (atY(descend, 0) >= seam) {
            passoTrilho._cauda = [descend];
          } else if (atY(descend, 1) <= seam) {
            segments.push(descend);
          } else {
            let lo = 0;
            let hi = 1;
            for (let i = 0; i < 20; i += 1) {
              const mid = (lo + hi) / 2;
              if (atY(descend, mid) < seam) lo = mid;
              else hi = mid;
            }
            const [onPaper, onDark] = splitAt(descend, hi);
            segments.push(onPaper);
            passoTrilho._cauda = [onDark];
          }
          title.classList.add("is-lit");
        }
      }
      let total = 0;
      const marks = [];
      segments.forEach((seg, i) => {
        const pts = sample(seg);
        for (let p = 1; p < pts.length; p += 1) total += Math.hypot(pts[p].x - pts[p - 1].x, pts[p].y - pts[p - 1].y);
        if (stopAfter.has(i)) marks.push(total);
      });
      const num = (value) => Math.round(value * 10) / 10;
      const piece = (seg, i, first) => {
        const [a, c1, c2, b] = seg;
        const head = first ? `M${num(a.x)} ${num(a.y)}` : "";
        return `${head}C${num(c1.x)} ${num(c1.y)} ${num(c2.x)} ${num(c2.y)} ${num(b.x)} ${num(b.y)}`;
      };
      const cauda = passoTrilho._cauda || [];
      cauda.forEach((seg) => {
        const pts = sample(seg);
        for (let p = 1; p < pts.length; p += 1) total += Math.hypot(pts[p].x - pts[p - 1].x, pts[p].y - pts[p - 1].y);
      });
      const d = segments.map((seg, i) => piece(seg, i, i === 0)).join("");
      const tail = cauda.map((seg, i) => piece(seg, i, i === 0)).join("");
      const full = d + cauda.map((seg) => piece(seg, 0, false)).join("");
      passoPath.setAttribute("d", d);
      passoTrilho.querySelector(".passo-cauda")?.setAttribute("d", tail);
      passoBola.style.offsetPath = `path('${full}')`;
      ["--d1", "--d2", "--d3", "--d4"].forEach((name, i) => {
        if (marks[i] != null) passoTrilho.style.setProperty(name, `${(marks[i] / total * 100).toFixed(2)}%`);
      });
      passoTrilho.classList.add("is-ready");
    };
    fitPasso();
    new ResizeObserver(fitPasso).observe(passoTrilho);
    const orderBox = document.querySelector("#contato");
    if (orderBox) new ResizeObserver(fitPasso).observe(orderBox);
  }

  if (!reduced) {
    const reveal = (nodes) => nodes.forEach((el) => el.classList.add("is-in"));
    const heroBits = document.querySelectorAll(".hero-logo, .hero-nav, .hero h1, .hero-note, .hero-actions");
    requestAnimationFrame(() => requestAnimationFrame(() => reveal(heroBits)));

    document.querySelectorAll(".site-foot-col").forEach((col, i) => {
      col.style.setProperty("--d", `${0.12 + i * 0.1}s`);
    });
    document.querySelectorAll(".about-facts > li").forEach((li, i) => {
      li.style.setProperty("--d", `${i * 0.1}s`);
    });

    const watched = document.querySelectorAll(
      ".about h2, .about .kicker, .about header p, .about-years, .about-story, .about-place, .about-map, .about-facts > li, .routes .block-head h2, .routes .block-head p, .passo-trilho, .passos-list > li:not(.passo-trilho), .order-head h2, .quote-card, .plain-head h2, .plain-head p, .verdict article, .visit .kicker, .visit h2, .visit-line, .visit-phones, .map, .site-foot-brand, .site-foot-col, .site-foot-end"
    );
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      });
    }, { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });
    watched.forEach((el) => io.observe(el));
  }

  const serviceForm = document.querySelector("#pedido-servico-form");
  const serviceSheet = document.querySelector("#pedido-servico");
  const serviceTitle = document.querySelector("[data-service-title]");
  const serviceLead = document.querySelector("[data-service-lead]");
  const serviceStatus = document.querySelector("[data-service-status]");
  const serviceSuccess = document.querySelector("[data-service-success]");
  const serviceFallback = document.querySelector("[data-service-fallback]");
  const serviceCopy = {
    selos: {
      title: "Fabricação e reparação de selos",
      lead: "Marca da bomba, eixo e o que a peça apresenta já bastam para o primeiro retorno. Medida, fluido e pressão deixam o orçamento mais certo."
    },
    reatores: {
      title: "Reatores",
      lead: "No reator o selo trabalha no agitador. Posição do eixo, rotação, produto e se há vácuo mudam o serviço."
    },
    bombas: {
      title: "Reformas em bomba",
      lead: "Diga a marca e o que a bomba está fazendo. Se ela pode sair da planta, a oficina vê o conjunto inteiro."
    },
    unioes: {
      title: "Reforma em uniões",
      lead: "A união leva fluido para a parte que gira. Fluido, pressão, temperatura e rotação definem a reforma."
    },
    termossifao: {
      title: "Fabricação de termossifão",
      lead: "O vaso fica acima do selo e o fluido circula sozinho. Plano, volume, pressão e temperatura orientam a fabricação."
    }
  };
  const optionText = (select) => select?.selectedOptions[0]?.textContent.trim() || "";
  let openService = "";

  const fieldGroup = () => serviceForm?.querySelector(`[data-fields="${openService}"]`);
  const field = (name) => fieldGroup()?.querySelector(`[name="${name}"]`);

  const setServiceError = (name, message) => {
    const scope = name === "nome" || name === "telefone" || name === "email" ? serviceForm : fieldGroup();
    const input = scope?.querySelector(`[name="${name}"]`);
    const slot = scope?.querySelector(`[data-error-for="${name}"]`);
    if (input) input.setAttribute("aria-invalid", message ? "true" : "false");
    if (slot) slot.textContent = message;
    return !message;
  };

  const placeServiceSheet = (key) => {
    const button = document.querySelector(`[data-pick="${key}"]`);
    if (button && serviceSheet) button.after(serviceSheet);
  };

  let sheetAnim = 0;
  const openSheet = () => {
    if (!serviceSheet) return;
    const token = ++sheetAnim;
    const alreadyOpen = !serviceSheet.hidden && serviceSheet.classList.contains("is-open");
    serviceSheet.hidden = false;
    serviceSheet.classList.remove("is-closing");
    if (alreadyOpen || reduced) {
      serviceSheet.classList.add("is-open");
      return;
    }
    serviceSheet.classList.remove("is-open");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (token !== sheetAnim) return;
        serviceSheet.classList.add("is-open");
      });
    });
  };
  const showService = (key) => {
    if (!serviceForm || !serviceSheet || !serviceCopy[key]) return;
    openService = key;
    placeServiceSheet(key);
    if (serviceSuccess) serviceSuccess.hidden = true;
    serviceForm.hidden = false;
    if (serviceTitle) serviceTitle.textContent = serviceCopy[key].title;
    if (serviceLead) serviceLead.textContent = serviceCopy[key].lead;
    serviceForm.querySelectorAll("[aria-invalid]").forEach((field) => field.setAttribute("aria-invalid", "false"));
    serviceForm.querySelectorAll("[data-error-for]").forEach((slot) => {
      slot.textContent = "";
    });
    if (serviceStatus) serviceStatus.textContent = "";
    serviceForm.querySelectorAll("[data-fields]").forEach((group) => {
      group.hidden = group.dataset.fields !== key;
    });
    serviceSheet.querySelectorAll("[data-prep]").forEach((block) => {
      block.hidden = block.dataset.prep !== key;
    });
    document.querySelectorAll("[data-pick]").forEach((button) => {
      button.setAttribute("aria-pressed", button.dataset.pick === key ? "true" : "false");
    });
    openSheet();
    serviceForm.nome?.focus({ preventScroll: true });
  };

  const closeService = () => {
    document.querySelectorAll("[data-pick]").forEach((button) => button.setAttribute("aria-pressed", "false"));
    openService = "";
    if (!serviceSheet || serviceSheet.hidden) return;
    const token = ++sheetAnim;
    const finish = () => {
      if (token !== sheetAnim) return;
      serviceSheet.hidden = true;
      serviceSheet.classList.remove("is-open", "is-closing");
    };
    if (reduced) {
      finish();
      return;
    }
    serviceSheet.classList.add("is-closing");
    serviceSheet.classList.remove("is-open");
    const onEnd = (event) => {
      if (event.target !== serviceSheet || event.propertyName !== "grid-template-rows") return;
      serviceSheet.removeEventListener("transitionend", onEnd);
      finish();
    };
    serviceSheet.addEventListener("transitionend", onEnd);
    window.setTimeout(() => {
      serviceSheet.removeEventListener("transitionend", onEnd);
      finish();
    }, 520);
  };

  document.querySelectorAll("[data-pick]").forEach((button) => {
    button.addEventListener("click", () => {
      if (openService === button.dataset.pick) {
        closeService();
        return;
      }
      showService(button.dataset.pick);
    });
  });

  document.querySelector("[data-close-service]")?.addEventListener("click", closeService);

  serviceForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const nome = serviceForm.nome.value.trim();
    const telefone = serviceForm.telefone.value.trim();
    const email = serviceForm.email.value.trim();
    const digits = telefone.replace(/\D/g, "");
    let ok = true;
    ok = setServiceError("nome", nome.length >= 2 ? "" : "Diga como podemos chamar você.") && ok;
    ok = setServiceError("telefone", digits.length >= 10 ? "" : "Informe um telefone com DDD.") && ok;
    ok = setServiceError("email", !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Esse e-mail parece incompleto.") && ok;

    const equipamento = field("equipamento")?.value.trim() || "";
    const quantidade = field("quantidade")?.value.trim() || "";
    if (field("equipamento")) {
      ok = setServiceError("equipamento", equipamento.length >= 2 ? "" : "Informe o modelo ou escreva que não sabe.") && ok;
    }
    if (field("pedido")) {
      ok = setServiceError("pedido", field("pedido").value ? "" : "Diga se é para fabricar ou reparar.") && ok;
    }
    if (field("sintoma")) {
      ok = setServiceError("sintoma", field("sintoma").value ? "" : "Diga o que está acontecendo.") && ok;
    }
    if (field("situacao")) {
      ok = setServiceError("situacao", field("situacao").value ? "" : "Diga se o sistema é novo ou se já existe.") && ok;
    }
    if (field("quantidade")) {
      ok = setServiceError("quantidade", !quantidade || Number(quantidade) >= 1 ? "" : "A quantidade precisa ser pelo menos 1.") && ok;
    }
    if (!ok) {
      if (serviceStatus) serviceStatus.textContent = "Revise os campos marcados.";
      serviceForm.querySelector("[aria-invalid='true']")?.focus();
      return;
    }

    const lines = [
      "Olá, Anseal. Quero um orçamento.",
      `Nome: ${nome}`,
      `Telefone: ${telefone}`,
      email ? `E-mail: ${email}` : "",
      `Serviço: ${serviceCopy[openService].title}`
    ];
    const add = (label, name, select) => {
      const node = field(name);
      if (!node) return;
      const value = select ? (node.value ? optionText(node) : "") : node.value.trim();
      if (value) lines.push(`${label}: ${value}`);
    };
    add("Pedido", "pedido", true);
    add("Equipamento", "equipamento");
    add("Situação", "situacao", true);
    add("Diâmetro do eixo", "eixo");
    add("Posição do eixo", "posicao", true);
    add("Rotação", "rotacao");
    add("Quantidade", "quantidade");
    add("Fluido", "fluido");
    add("Temperatura", "temperatura");
    add("Pressão", "pressao");
    add("Selagem atual", "selagem", true);
    add("Onde está", "local", true);
    add("O que apresenta", "sintoma", true);
    add("Tenho em mãos", "referencia", true);
    add("Plano", "plano", true);
    add("Volume", "volume");
    add("Material", "material", true);
    const mensagem = serviceForm.mensagem.value.trim();
    if (mensagem) lines.push(`Observação: ${mensagem}`);

    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`;
    if (serviceFallback) serviceFallback.href = url;
    if (serviceStatus) serviceStatus.textContent = "";
    serviceForm.hidden = true;
    if (serviceSuccess) serviceSuccess.hidden = false;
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
