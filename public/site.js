// Small progressive enhancements for the static pages. No third-party scripts or trackers.
(() => {
  const $ = (sel, el = document) => el.querySelector(sel);
  const all = (sel, el = document) => Array.from(el.querySelectorAll(sel));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const menu = $("#menu-button");
  if (!menu || menu.dataset.ready) return;
  menu.dataset.ready = "yes";
  // Google Analytics 4: direct gtag.js, loaded only after the visitor allows it.
  // Pages are full loads (no client-side routing), so the config call sends exactly
  // one page_view per page. Only the path and utm_* campaign tags are reported.
  const consentBox = $("#consent"),
    GA = consentBox?.dataset.ga,
    CONSENT = "analytics-consent";
  const saved = () => { try { return localStorage.getItem(CONSENT); } catch { return null; } };
  let analyticsOn = false;
  function startAnalytics() {
    if (analyticsOn || !GA) return;
    analyticsOn = true;
    window["ga-disable-" + GA] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    const campaign = new URLSearchParams(
      [...new URLSearchParams(location.search)].filter(([k]) => k.startsWith("utm_")),
    ).toString();
    gtag("consent", "default", {
      analytics_storage: "granted", ad_storage: "denied",
      ad_user_data: "denied", ad_personalization: "denied",
    });
    gtag("js", new Date());
    gtag("config", GA, {
      page_location: location.origin + location.pathname + (campaign ? "?" + campaign : ""),
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    const load = () => {
      const s = document.createElement("script");
      s.async = true;
      s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA);
      document.head.append(s);
    };
    // Keep Google's script off the critical path.
    document.readyState === "complete" ? load() : addEventListener("load", load, { once: true });
  }
  function stopAnalytics() {
    if (!analyticsOn) return;
    gtag("consent", "update", { analytics_storage: "denied" });
    window["ga-disable-" + GA] = true;
    analyticsOn = false;
    const base = location.hostname.replace(/^www\./, "");
    for (const c of document.cookie.split(";")) {
      const name = c.split("=")[0].trim();
      if (/^_ga(_|$)/.test(name))
        for (const domain of ["", ";domain=" + location.hostname, ";domain=." + base])
          document.cookie = name + "=;Max-Age=0;path=/" + domain;
    }
  }
  // Report a lead to GA (event name only, never form contents).
  const trackLead = (service) => {
    if (analyticsOn)
      gtag("event", "generate_lead", { form_id: "contact", lead_source: "website_form", service: service || "not_selected" });
  };
  if (consentBox && GA) {
    const choose = (choice) => {
      try { localStorage.setItem(CONSENT, choice); } catch {}
      consentBox.hidden = true;
      choice === "granted" ? startAnalytics() : stopAnalytics();
    };
    all("[data-consent]", consentBox).forEach((b) =>
      b.addEventListener("click", () => choose(b.dataset.consent)));
    all("[data-consent-open]").forEach((b) => {
      b.hidden = false;
      b.addEventListener("click", () => {
        consentBox.hidden = false;
        $("[data-consent=granted]", consentBox).focus();
      });
    });
    const choice = saved();
    if (choice === "granted") startAnalytics();
    // No choice yet: ask, unless the browser signals Global Privacy Control (treated as "no").
    else if (!choice && !navigator.globalPrivacyControl) consentBox.hidden = false;
  }
  const expand = (open) => {
    menu.setAttribute("aria-expanded", open);
    $(".header").classList.toggle("expanded", open);
  };
  menu.addEventListener("click", () =>
    expand(menu.getAttribute("aria-expanded") !== "true"),
  );
  document.addEventListener("click", (e) => {
    if (!$(".header").contains(e.target)) expand(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      expand(false);
      menu.focus();
    }
  });
  document.addEventListener("focusin", (e) => {
    if (!$(".header").contains(e.target)) expand(false);
  });
  all("#menu a").forEach((a) => {
    if (location.pathname.startsWith(a.pathname) && a.pathname !== "/")
      a.setAttribute("aria-current", "page");
  });
  for (const box of all("[data-carousel]")) {
    const slides = all("[data-slide]", box);
    let i = 0,
      start = null;
    function change(step) {
      slides[i].hidden = true;
      i = (i + step + slides.length) % slides.length;
      slides[i].hidden = false;
      if (!reduced.matches)
        slides[i].animate(
          [
            { opacity: 0.35, transform: "translateY(6px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          { duration: 360, easing: "ease-out" },
        );
    }
    all("[data-dir]", box).forEach((btn) =>
      btn.addEventListener("click", () => change(+btn.dataset.dir)),
    );
    box.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        change(e.key === "ArrowLeft" ? -1 : 1);
      }
    });
    box.addEventListener(
      "touchstart",
      (e) => {
        start = e.touches[0];
      },
      { passive: true },
    );
    box.addEventListener(
      "touchend",
      (e) => {
        if (!start) return;
        const stop = e.changedTouches[0],
          dx = start.clientX - stop.clientX;
        if (
          Math.abs(dx) > 60 &&
          Math.abs(dx) > 1.5 * Math.abs(start.clientY - stop.clientY)
        )
          change(Math.sign(dx));
        start = null;
      },
      { passive: true },
    );
  }
  const art = all(".service-images img");
  all(".accordion details").forEach((detail, i) =>
    detail.addEventListener("toggle", () => {
      if (detail.open)
        art.forEach((img, j) => {
          img.hidden = i !== j;
        });
    }),
  );
  const faq = $("#more-faq");
  if (faq) {
    const toggle = (on) => {
      all(".questions .extra").forEach((el) => (el.hidden = !on));
      faq.textContent = on ? "Show fewer questions" : "Show all 20 questions";
      faq.setAttribute("aria-expanded", on);
    };
    toggle(false);
    faq.hidden = false;
    faq.addEventListener("click", () => {
      const open = faq.getAttribute("aria-expanded") === "false";
      toggle(open);
      if (open) $(".questions .extra summary").focus({ preventScroll: true });
      else faq.scrollIntoView({ block: "center" });
    });
  }
  const filters = $(".filters");
  if (filters) {
    const cards = all("[data-group]"),
      input = $("input", filters),
      select = $("select", filters);
    const term = location.pathname.includes("/portfolio")
      ? "project"
      : "article";
    const normal = (s) =>
      s.toLowerCase().trim().replace(/[’']/g, "").replace(/[-–]/g, " ");
    const index = cards.map((card) =>
      normal(
        card.dataset.group +
          " " +
          (card.querySelector(".work-title") || card).textContent,
      ),
    );
    function filter() {
      const words = normal(input.value).split(/\s+/);
      let count = 0;
      cards.forEach((card, i) => {
        card.hidden = !!(
          (select.value && card.dataset.group !== select.value) ||
          !words.every((w) => index[i].includes(w))
        );
        if (!card.hidden) count++;
      });
      $("output", filters).textContent =
        count + " " + term + (count === 1 ? "" : "s");
      $(".empty", filters).hidden = count !== 0;
    }
    input.addEventListener("input", filter);
    select.addEventListener("change", filter);
    $("button", filters).addEventListener("click", () => {
      input.value = select.value = "";
      filter();
      input.focus();
    });
    window.addEventListener("pageshow", filter);
    filter();
  }
  const form = $("#brief");
  if (form) enquiry(form);
  // Enquiry form → central CRM. Same flow as the Bizonym website:
  // validate, Cloudflare Turnstile check, one POST, success only on {ok:true}.
  function enquiry(form) {
    const cfg = form.dataset,
      stage = form.parentElement,
      panel = $(".brief-status", stage),
      widgetBox = $(".brief-widget", stage.parentElement),
      button = $("button[type=submit]", form),
      alertBox = $(".notice", form);
    const PHONE = /^\+[1-9][0-9]{6,14}$/,
      EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    // Expected national number lengths by country code; others accept 6–12 digits.
    const RULES = {
      91: ["India", 10, 10, /^[6-9]/], 1: ["US and Canada", 10, 10], 44: ["UK", 10, 10],
      971: ["UAE", 9, 9], 61: ["Australia", 9, 9], 65: ["Singapore", 8, 8],
      966: ["Saudi Arabia", 9, 9], 974: ["Qatar", 8, 8], 968: ["Oman", 8, 8],
      965: ["Kuwait", 8, 8], 973: ["Bahrain", 8, 8], 64: ["New Zealand", 8, 10],
      49: ["Germany", 10, 11], 31: ["Netherlands", 9, 9],
    };
    const digits = (v) => String(v || "").replace(/\D/g, "");
    // Accept "098765 43210" or a pasted "+91 98765 43210".
    const national = (raw, code) => {
      let n = digits(raw);
      if (code && /^\s*(\+|00)/.test(String(raw || "")) && n.replace(/^00/, "").startsWith(code))
        n = n.replace(/^00/, "").slice(code.length);
      return n.replace(/^0+/, "");
    };
    const phoneError = (code, n) => {
      const rule = RULES[code];
      if (!rule)
        return (n.length < 6 || n.length > 12 || (code + n).length > 15) &&
          "Enter a valid phone number (6 to 12 digits).";
      const [country, min, max, start] = rule;
      if (n.length < min || n.length > max)
        return `${country} numbers have ${min === max ? min : min + " to " + max} digits.`;
      if (start && !start.test(n)) return `${country} mobile numbers start with 6, 7, 8 or 9.`;
      return false;
    };
    let ts, widgetId = null, pending = null, submission = null, lock = false, scriptPromise, firstName = "";
    const loadTurnstile = () => {
      if (window.turnstile) return Promise.resolve(window.turnstile);
      if (scriptPromise) return scriptPromise;
      scriptPromise = new Promise((resolve, reject) => {
        const s = document.createElement("script");
        s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        s.async = s.defer = true;
        const fail = () => { clearTimeout(timer); s.remove(); reject(Error("Security verification unavailable. Please try again.")); };
        const timer = setTimeout(fail, 15000);
        s.onload = () => { clearTimeout(timer); window.turnstile ? resolve(window.turnstile) : fail(); };
        s.onerror = fail;
        document.head.append(s);
      }).catch((e) => { scriptPromise = undefined; throw e; });
      return scriptPromise;
    };
    const settle = (method, v) => {
      const p = pending;
      if (!p) return;
      clearTimeout(p.timer);
      pending = null;
      p[method](v);
    };
    async function verify() {
      if (!cfg.sitekey) throw Error("Verification is unavailable. Please try again.");
      ts = await loadTurnstile();
      if (widgetId === null)
        widgetId = ts.render(widgetBox, {
          sitekey: cfg.sitekey,
          action: "lead_submit",
          execution: "execute",
          appearance: "interaction-only",
          "response-field": false,
          retry: "never",
          "refresh-expired": "never",
          callback: (token) => settle("resolve", token),
          "error-callback": () => { settle("reject", Error("Verification failed. Please try again.")); return true; },
          "expired-callback": () => settle("reject", Error("Verification expired. Please try again.")),
          "timeout-callback": () => settle("reject", Error("Verification timed out. Please try again.")),
        });
      else ts.reset(widgetId);
      return new Promise((resolve, reject) => {
        pending = {
          resolve, reject,
          timer: setTimeout(() => settle("reject", Error("Verification timed out. Please try again.")), 120000),
        };
        try { ts.execute(widgetId); } catch { settle("reject", Error("Verification unavailable. Please try again.")); }
      });
    }
    async function post(fields, token) {
      let response, data;
      try {
        response = await fetch(cfg.endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "omit",
          redirect: "error",
          cache: "no-store",
          body: JSON.stringify({
            website: cfg.website, form: cfg.form, version: Number(cfg.version),
            submissionId: submission.id, sourcePath: location.pathname, token, fields,
          }),
          signal: AbortSignal.timeout(20000),
        });
      } catch {
        throw Error("Could not confirm submission. Please retry with the same details.");
      }
      try { data = await response.json(); } catch {}
      if (response.status !== 200 || data?.ok !== true)
        throw Error({
          400: "Check the form information and try again.",
          403: "Security verification failed. Please try again.",
          409: "This submission changed unexpectedly. Please review your details.",
          429: "Too many attempts. Please try again in a minute.",
        }[response.status] || "Could not confirm submission. Please retry; your information has been kept.");
    }
    const TEXT = {
      verifying: ["Verifying secure access", "A quick security check keeps our inbox free of spam. This only takes a moment."],
      submitting: ["Sending your enquiry", "Delivering your brief securely to the Naming.co.in team…"],
      success: [null, "Your enquiry is with the Naming.co.in team. We’ll review your brief and get in touch shortly by email or phone to talk scope, timeline and fee."],
    };
    const ORDER = ["verifying", "submitting", "success"];
    // Submit stays disabled until the pricing acknowledgement is ticked.
    let busy = false;
    const ack = form.elements.pricingAck;
    function sync() { button.disabled = busy || !ack.checked; }
    ack.addEventListener("change", sync);
    function show(phase, message = "") {
      const covered = ORDER.includes(phase);
      stage.classList.toggle("covered", covered);
      form.inert = covered;
      covered ? form.setAttribute("aria-hidden", "true") : form.removeAttribute("aria-hidden");
      busy = phase === "verifying" || phase === "submitting";
      sync();
      alertBox.textContent = phase === "error" ? message : "";
      panel.hidden = !covered;
      if (!covered) return;
      const done = phase === "success", at = ORDER.indexOf(phase);
      panel.className = "brief-status " + phase;
      $(".loader", panel).style.display = done ? "none" : "";
      $(".success-mark", panel).style.display = done ? "" : "none";
      $(".shield", panel).style.display = phase === "verifying" ? "" : "none";
      $(".plane", panel).style.display = phase === "submitting" ? "" : "none";
      $("h3", panel).textContent = done ? "Thank you" + (firstName ? ", " + firstName : "") + "!" : TEXT[phase][0];
      $("p", panel).textContent = TEXT[phase][1];
      $(".again", panel).hidden = !done;
      all("[data-step]", panel).forEach((li, i) =>
        (li.className = i < at || done ? "done" : i === at ? "active" : ""));
      if (done) $("h3", panel).focus();
    }
    const els = form.elements;
    for (const name of ["phoneCountry", "phoneNumber"])
      els[name].addEventListener("input", (e) => {
        const input = e.currentTarget,
          clean = name === "phoneNumber" ? input.value.replace(/[^\d+ ]/g, "") : digits(input.value);
        if (clean !== input.value) input.value = clean;
      });
    form.addEventListener("input", (e) => e.target.setCustomValidity?.(""));
    all("[data-service]").forEach((a) =>
      a.addEventListener("click", () => { els.service.value = a.dataset.service; }));
    $(".again", panel).addEventListener("click", () => {
      if (lock) return;
      show("ready");
      requestAnimationFrame(() => els.name.focus());
    });
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (lock) return;
      const raw = Object.fromEntries(new FormData(form));
      const code = digits(raw.phoneCountry), number = national(raw.phoneNumber, code);
      // The CRM receives one international (E.164) number, e.g. +919876543210.
      const fields = {
        name: String(raw.name || "").trim(),
        email: String(raw.email || "").trim(),
        phone: code && number ? "+" + code + number : "",
        service: String(raw.service || ""),
        brief: String(raw.brief || "").trim(),
      };
      const errors = {
        name: !fields.name && "Please enter your name.",
        email: !fields.email ? "Please enter your email address." : !EMAIL.test(fields.email) && "Enter a valid email address.",
        phoneCountry: !code ? "Enter your country code, for example 91 for India." : !/^[1-9][0-9]{0,3}$/.test(code) && "Enter a valid country code, for example 91.",
        phoneNumber: !number ? "Please enter your phone number." : phoneError(code, number) || (!PHONE.test(fields.phone) && "Enter a valid phone number."),
        brief: !fields.brief && "Please tell us about your project.",
      };
      for (const [key, error] of Object.entries(errors)) els[key].setCustomValidity(error || "");
      if (!form.reportValidity()) return;
      lock = true;
      try {
        const fingerprint = JSON.stringify(Object.entries(fields));
        if (
          submission?.uncertain && submission.fingerprint !== fingerprint &&
          !window.confirm("The previous enquiry may already have been received. Submit these changed details as a new enquiry?")
        ) return;
        if (submission?.fingerprint !== fingerprint)
          submission = { fingerprint, id: crypto.randomUUID() };
        firstName = fields.name.split(/\s+/)[0];
        stage.scrollIntoView({ behavior: reduced.matches ? "auto" : "smooth", block: "nearest" });
        show("verifying");
        const token = await verify();
        if (typeof token !== "string" || !token.trim()) throw Error("Verification failed. Please try again.");
        show("submitting");
        submission.uncertain = true;
        await post(fields, token);
        // Only after the CRM confirmed {ok:true}; sends the service key, never personal details.
        trackLead(fields.service);
        submission = null;
        form.reset();
        show("success");
      } catch (e) {
        show("error", e instanceof Error ? e.message : "Please try again.");
      } finally {
        lock = false;
        if (ts && widgetId !== null) try { ts.reset(widgetId); } catch {}
      }
    });
    sync();
  }
  if (!reduced.matches && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          observer.unobserve(e.target);
          e.target.animate(
            [
              { opacity: 0.4, transform: "translateY(20px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            { duration: 540, easing: "cubic-bezier(.2,.75,.3,1)" },
          );
        }),
      { rootMargin: "0px 0px -20px" },
    );
    all("[data-reveal]").forEach((el) => observer.observe(el));
  }
})();
