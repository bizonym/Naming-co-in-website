// Small progressive enhancements for the static pages. No third-party scripts or trackers.
(() => {
  const $ = (sel, el = document) => el.querySelector(sel);
  const all = (sel, el = document) => Array.from(el.querySelectorAll(sel));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const menu = $("#menu-button");
  if (!menu || menu.dataset.ready) return;
  menu.dataset.ready = "yes";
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
  if (form) {
    all("button[type=submit]", form).forEach(b => b.disabled = false);
    all("[data-service]").forEach((a) =>
      a.addEventListener("click", () => {
        form.elements.service.value = a.dataset.service;
      }),
    );
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const field = (key) => String(new FormData(form).get(key) || "").trim();
      for (const f of ["person", "message"]) {
        if (!field(f)) {
          form.elements[f].focus();
          $("output", form).textContent = "Please enter your name and brief.";
          return;
        }
      }
      const chat = e.submitter?.value === "chat";
      const message = [
        "Hello Naming.co.in,",
        "I’d like to discuss " + field("service").toLowerCase() + ".",
        "",
        field("message"),
        "",
        field("person"),
        field("email"),
        field("phone"),
      ].join("\n");
      const dest = chat
        ? form.dataset.chat + "?text="
        : "mailto:" +
          form.dataset.address +
          "?subject=" +
          encodeURIComponent(field("service") + " enquiry") +
          "&body=";
      $("output", form).textContent =
        "Review and send from your " +
        (chat ? "WhatsApp" : "email") +
        " app. If it doesn’t open, contact us at " +
        form.dataset.address +
        ".";
      if (chat)
        window.open(
          dest + encodeURIComponent(message),
          "_blank",
          "noopener,noreferrer",
        );
      else location.href = dest + encodeURIComponent(message);
    });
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
