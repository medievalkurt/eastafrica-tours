// Shared progressive-enhancement behaviours for the static tour pages.
document.addEventListener("DOMContentLoaded", () => {
  const tours = window.TOURS || [];
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [
    ...root.querySelectorAll(selector),
  ];
  const money = (value) => `KES ${Number(value).toLocaleString("en-KE")}`;
  const esc = (value) =>
    String(value).replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[char],
    );
  const compareIds = [];
  const compareTray = $("#compare-tray");
  $$("[data-year]").forEach(
    (node) => (node.textContent = new Date().getFullYear()),
  );

  const menuButton = $(".menu-toggle");
  if (menuButton) {
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") !== "true";
      menuButton.setAttribute("aria-expanded", String(open));
      $("#primary-nav").classList.toggle("nav-open", open);
    });
    $$(".nav-group").forEach((group) =>
      group.addEventListener("toggle", () => {
        if (group.open)
          $$(".nav-group")
            .filter((other) => other !== group)
            .forEach((other) => other.removeAttribute("open"));
      }),
    );
    document.addEventListener("click", (event) => {
      if (!event.target.closest(".nav"))
        $$(".nav-group[open]").forEach((group) =>
          group.removeAttribute("open"),
        );
    });
  }

  function tourCard(tour) {
    const place = tour.route.split(" · ").slice(-1)[0];
    return `<article class="tour-card" data-tour-card="${esc(tour.id)}">
      <div class="mini-slider photo-${esc(tour.tone)}" data-frame="0" role="group" aria-label="Photo placeholder slider for ${esc(tour.name)}">
        <div class="slide-art"></div><span class="photo-label">Photo placeholder · ${esc(place)}</span>
        <button class="slide-control slide-prev" type="button" data-slide-step="-1" aria-label="Previous photo placeholder">‹</button>
        <button class="slide-control slide-next" type="button" data-slide-step="1" aria-label="Next photo placeholder">›</button>
        <span class="slide-count" aria-live="polite">1 / 3</span>
      </div>
      <div class="tour-card-body"><p class="tour-eyebrow">${esc(tour.country)} <span>·</span> ${tour.days} days <span>·</span> ${tour.stops} ${tour.stops === 1 ? "stop" : "stops"}</p>
        <h3><a href="tour.html?id=${encodeURIComponent(tour.id)}">${esc(tour.name)}</a></h3><p class="route">${esc(tour.route)}</p>
        <p class="tour-summary">${esc(tour.summary)}</p>
        <div class="tour-price"><span>From</span><strong>${money(tour.price)}</strong><small>per person · example price</small></div>
        <div class="tour-actions"><button class="button button-outline button-small" type="button" data-quick-view="${esc(tour.id)}">Quick view</button><a class="button button-small" href="tour.html?id=${encodeURIComponent(tour.id)}">View trip</a></div>
        <button class="compare-toggle" type="button" data-compare="${esc(tour.id)}" aria-pressed="false">＋ Add to compare</button>
      </div>
    </article>`;
  }

  const trending = $("#trending-grid");
  if (trending) trending.innerHTML = tours.slice(0, 3).map(tourCard).join("");

  const tourList = $("#tour-list");
  if (tourList) {
    const params = new URLSearchParams(location.search);
    const search = $("#tour-search"),
      country = $("#tour-country"),
      style = $("#tour-style");
    const days = $("#tour-days"),
      budget = $("#tour-budget"),
      sort = $("#tour-sort");
    const count = $("#tour-count");
    if (params.has("country")) country.value = params.get("country");
    if (params.has("style")) style.value = params.get("style");
    const hasDeal = params.get("deal") === "1";
    function renderTours() {
      const query = search.value.trim().toLowerCase();
      let results = tours.filter((tour) => {
        const searchable =
          `${tour.name} ${tour.country} ${tour.style} ${tour.route} ${tour.summary}`.toLowerCase();
        const inDays =
          !days.value ||
          (days.value === "short"
            ? tour.days <= 4
            : days.value === "week"
              ? tour.days >= 5 && tour.days <= 8
              : tour.days >= 9);
        return (
          searchable.includes(query) &&
          (!country.value || tour.country === country.value) &&
          (!style.value || tour.style === style.value) &&
          inDays &&
          (!budget.value || tour.price <= Number(budget.value)) &&
          (!hasDeal || tour.deal)
        );
      });
      if (sort.value === "low") results.sort((a, b) => a.price - b.price);
      if (sort.value === "high") results.sort((a, b) => b.price - a.price);
      count.textContent = `${results.length} ${results.length === 1 ? "tour" : "tours"} found${hasDeal ? " · sample offers" : ""}`;
      tourList.innerHTML = results.length
        ? results.map(tourCard).join("")
        : `<p class="empty-state">No tours match those filters. Try broadening your search.</p>`;
      syncCompareButtons();
    }
    $("#tour-filters").addEventListener("input", renderTours);
    $("#tour-filters").addEventListener("change", renderTours);
    $("#tour-reset").addEventListener("click", () =>
      setTimeout(renderTours, 0),
    );
    renderTours();
  }

  const tabs = $$(".tabs [role=tab]");
  if (tabs.length) {
    function selectTab(tab) {
      tabs.forEach((item) => {
        const selected = item === tab;
        item.setAttribute("aria-selected", String(selected));
        item.tabIndex = selected ? 0 : -1;
        $(`#${item.getAttribute("aria-controls")}`).hidden = !selected;
      });
    }
    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => selectTab(tab));
      tab.addEventListener("keydown", (event) => {
        if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key))
          return;
        event.preventDefault();
        const next =
          event.key === "Home"
            ? 0
            : event.key === "End"
              ? tabs.length - 1
              : (index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) %
                tabs.length;
        tabs[next].focus();
        selectTab(tabs[next]);
      });
    });
    const linkedTab = tabs.find((tab) => `#${tab.id}` === location.hash);
    if (linkedTab) selectTab(linkedTab);
    document.addEventListener("click", (event) => {
      const link = event.target.closest("[data-open-tab]");
      if (!link) return;
      const tab = $(`#${link.dataset.openTab}`);
      if (tab) selectTab(tab);
    });
  }

  function syncCompareButtons() {
    $$("[data-compare]").forEach((button) => {
      const checked = compareIds.includes(button.dataset.compare);
      button.setAttribute("aria-pressed", String(checked));
      button.textContent = checked ? "✓ Added to compare" : "＋ Add to compare";
    });
  }
  function renderCompareTray(message = "") {
    if (!compareTray) return;
    compareTray.hidden = compareIds.length === 0;
    $("#compare-count").textContent =
      message || `${compareIds.length} of 3 tours selected`;
    $("#compare-items").innerHTML = compareIds
      .map((id) => {
        const tour = tours.find((item) => item.id === id);
        return `<button type="button" class="compare-chip" data-remove-compare="${esc(id)}" aria-label="Remove ${esc(tour.name)} from comparison">${esc(tour.name)} ×</button>`;
      })
      .join("");
    $("#compare-open").disabled = compareIds.length < 2;
    syncCompareButtons();
  }
  function openQuickView(id) {
    const tour = tours.find((item) => item.id === id),
      dialog = $("#quick-view");
    if (!tour || !dialog) return;
    $("#quick-view-content").innerHTML =
      `<div class="quick-view-photo photo-${esc(tour.tone)}"><span class="photo-label">Photo placeholder · ${esc(tour.route)}</span></div>
      <div class="quick-view-copy"><p class="eyebrow">${esc(tour.country)} · ${tour.days} days · ${tour.stops} stops</p><h2>${esc(tour.name)}</h2><p>${esc(tour.summary)}</p><p class="route">${esc(tour.route)}</p><strong class="quick-price">From ${money(tour.price)} <small>per person · example price</small></strong><a class="button" href="tour.html?id=${encodeURIComponent(tour.id)}">View full trip</a></div>`;
    dialog.showModal();
  }
  function openComparison() {
    const dialog = $("#compare-dialog"),
      target = $("#compare-content");
    if (!dialog || compareIds.length < 2) return;
    const selected = compareIds
      .map((id) => tours.find((tour) => tour.id === id))
      .filter(Boolean);
    target.innerHTML = `<p class="eyebrow">Side by side</p><h2>Compare tours</h2><div class="comparison-table-wrap"><table class="comparison-table"><thead><tr><th scope="col">Details</th>${selected.map((tour) => `<th scope="col">${esc(tour.name)}</th>`).join("")}</tr></thead><tbody>
      <tr><th scope="row">Country</th>${selected.map((tour) => `<td>${esc(tour.country)}</td>`).join("")}</tr>
      <tr><th scope="row">Style</th>${selected.map((tour) => `<td>${esc(tour.style)}</td>`).join("")}</tr>
      <tr><th scope="row">Duration</th>${selected.map((tour) => `<td>${tour.days} days · ${tour.stops} ${tour.stops === 1 ? "stop" : "stops"}</td>`).join("")}</tr>
      <tr><th scope="row">Route</th>${selected.map((tour) => `<td>${esc(tour.route)}</td>`).join("")}</tr>
      <tr><th scope="row">Example price / person</th>${selected.map((tour) => `<td><strong>${money(tour.price)}</strong></td>`).join("")}</tr>
      <tr><th scope="row">Full details</th>${selected.map((tour) => `<td><a class="text-link" href="tour.html?id=${encodeURIComponent(tour.id)}">View tour →</a></td>`).join("")}</tr>
      </tbody></table></div>`;
    dialog.showModal();
  }
  document.addEventListener("click", (event) => {
    const quick = event.target.closest("[data-quick-view]");
    if (quick) openQuickView(quick.dataset.quickView);
    const add = event.target.closest("[data-compare]");
    if (add) {
      const id = add.dataset.compare,
        position = compareIds.indexOf(id);
      if (position >= 0) compareIds.splice(position, 1);
      else if (compareIds.length < 3) compareIds.push(id);
      renderCompareTray(
        compareIds.length === 3 && position < 0
          ? "3 of 3 tours selected · maximum reached"
          : "",
      );
    }
    const remove = event.target.closest("[data-remove-compare]");
    if (remove) {
      compareIds.splice(compareIds.indexOf(remove.dataset.removeCompare), 1);
      renderCompareTray();
    }
    const slide = event.target.closest("[data-slide-step]");
    if (slide) {
      const frame = slide.closest(".mini-slider");
      const current = Number(frame.dataset.frame || 0);
      const next = (current + Number(slide.dataset.slideStep) + 3) % 3;
      frame.dataset.frame = String(next);
      $(".slide-count", frame).textContent = `${next + 1} / 3`;
      const card = slide.closest(".tour-card");
      const tour = tours.find((item) => item.id === card.dataset.tourCard);
      const labels = [
        tour.route.split(" · ").slice(-1)[0],
        tour.country,
        `${tour.name} experience`,
      ];
      $(".photo-label", frame).textContent =
        `Photo placeholder · ${labels[next]}`;
      frame.setAttribute(
        "aria-label",
        `Photo placeholder ${next + 1} of 3 showing ${labels[next]}`,
      );
    }
    if (event.target.closest(".modal-close"))
      event.target.closest("dialog").close();
    if (event.target.closest("#compare-open")) openComparison();
    if (event.target.closest("#compare-clear")) {
      compareIds.length = 0;
      renderCompareTray();
    }
  });

  const detail = $("#tour-detail");
  if (detail) {
    const id = new URLSearchParams(location.search).get("id");
    const tour = tours.find((item) => item.id === id);
    if (!tour) {
      detail.innerHTML = `<section class="wrap section"><p class="eyebrow">Tour not found</p><h1>Let’s find another route.</h1><a class="button" href="tours.html">Browse all tours</a></section>`;
    } else {
      document.title = `${tour.name} | Retro Tours`;
      detail.innerHTML = `<section class="detail-hero photo-${esc(tour.tone)}"><div class="wrap detail-hero-copy"><p class="eyebrow eyebrow-light">${esc(tour.country)} · ${tour.days} days · ${tour.stops} ${tour.stops === 1 ? "stop" : "stops"}</p><h1>${esc(tour.name)}</h1><p>${esc(tour.summary)}</p><span class="detail-route">${esc(tour.route)}</span></div><span class="photo-label">Photo placeholder · ${esc(tour.route)}</span></section>
        <section class="wrap detail-layout section"><div class="detail-main">
          <div class="section-heading"><div><p class="eyebrow">Your route</p><h2>Day by day</h2></div><span class="sample-label">Sample itinerary</span></div>
          <ol class="itinerary">${tour.itinerary.map((day, index) => `<li><span>Day ${index + 1}</span><p>${esc(day)}</p></li>`).join("")}</ol>
          <div class="detail-gallery"><div class="gallery-placeholder photo-${esc(tour.tone)}"><span class="photo-label">Photo placeholder · Landscape</span></div><div class="gallery-placeholder photo-${esc(tour.tone)}"><span class="photo-label">Photo placeholder · Wildlife &amp; culture</span></div><div class="gallery-placeholder photo-${esc(tour.tone)}"><span class="photo-label">Photo placeholder · Local stay</span></div></div>
          <div class="include-grid"><section><h2>What’s included</h2><ul>${tour.includes.map((item) => `<li>${esc(item)}</li>`).join("")}</ul></section><section><h2>Not included</h2><ul>${tour.excludes.map((item) => `<li>${esc(item)}</li>`).join("")}</ul></section></div>
        </div><aside class="price-card"><p class="eyebrow">Example price · per person</p><h2>${money(tour.price)}</h2><p>Final prices depend on your travel dates and availability.</p><label>Adults<input id="calc-adults" type="number" min="1" max="30" value="2"></label><label>Children<input id="calc-children" type="number" min="0" max="30" value="0"></label><small>Child estimate: 70% of adult rate.</small><div class="total-line"><span>Estimated total</span><strong id="calc-total">${money(tour.price * 2)}</strong></div><a class="button button-full" href="booking.html?tour=${encodeURIComponent(tour.id)}">Request this tour</a><p class="fine-print">Example only · no payment is collected.</p></aside></section>`;
      const updateTotal = () => {
        const adults = Math.max(
          1,
          Math.min(30, Number($("#calc-adults").value) || 1),
        );
        const children = Math.max(
          0,
          Math.min(30, Number($("#calc-children").value) || 0),
        );
        $("#calc-total").textContent = money(
          Math.round(tour.price * (adults + children * 0.7)),
        );
      };
      $("#calc-adults").addEventListener("input", updateTotal);
      $("#calc-children").addEventListener("input", updateTotal);
    }
  }

  const bookingTour = $("#booking-tour");
  if (bookingTour) {
    tours.forEach((tour) =>
      bookingTour.add(
        new Option(`${tour.name} · ${money(tour.price)} / person`, tour.id),
      ),
    );
    const requestedTour = new URLSearchParams(location.search).get("tour");
    if (tours.some((tour) => tour.id === requestedTour))
      bookingTour.value = requestedTour;
    const dateInput = $("#travel-date");
    if (dateInput) dateInput.min = new Date().toISOString().slice(0, 10);
    const form = $("#booking-form");
    const phone = form.elements.phone;
    phone.addEventListener("input", () => phone.setCustomValidity(""));
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const normalized = phone.value.replace(/[\s()-]/g, "");
      if (
        !/^(?:07|01)\d{8}$/.test(normalized) &&
        !/^\+254[17]\d{8}$/.test(normalized)
      ) {
        phone.setCustomValidity(
          "Enter a Kenyan number such as 0712345678, 0112345678 or +254712345678.",
        );
        phone.reportValidity();
        return;
      }
      const selected = tours.find((tour) => tour.id === bookingTour.value);
      const message = $("#booking-status");
      message.hidden = false;
      message.textContent = `Demo request confirmed for ${selected.name}. Thank you, ${form.elements.name.value.trim()}. No payment was processed and no details were sent.`;
      form.reset();
      if (tours.some((tour) => tour.id === requestedTour))
        bookingTour.value = requestedTour;
      message.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  ["brochure-form", "newsletter-form"].forEach((formId) => {
    const form = $(`#${formId}`);
    if (!form) return;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const status = $(".form-status", form);
      status.hidden = false;
      status.textContent =
        formId === "brochure-form"
          ? "Thanks! Your sample brochure request is confirmed on this page. Nothing was sent."
          : "Thanks for signing up in this demo. Nothing was sent or stored.";
      form.reset();
    });
  });
});
const heroTitle = document.getElementById("hero-title");
if (heroTitle) {
  heroTitle.style.transform = "translateX(-100vw)";
  heroTitle.getBoundingClientRect();
  heroTitle.style.transition = "transform 3.5s ease-out";
  heroTitle.style.transform = `translateX(${-window.scrollY * 4}px)`;
  window.addEventListener(
    "scroll",
    () => {
      heroTitle.style.transition = "transform .3s ease-out";
      heroTitle.style.transform = `translateX(${-window.scrollY * 4}px)`;
    },
    { passive: true },
  );
}
window.addEventListener("pageshow", () => {
  const t = document.getElementById("hero-title");
  if (t)
    t.animate(
      [{ transform: "translateX(-100vw)" }, { transform: "translateX(0)" }],
      { duration: 3500, delay: 500, easing: "ease-out", fill: "backwards" },
    );
});
const regionTitle = document.querySelector(".intro-section h2");
if (regionTitle) {
  regionTitle.innerHTML = regionTitle.textContent
    .trim()
    .split(/\s+/)
    .map((w) => `<span style="opacity:0">${w}</span>`)
    .join(" ");
  const words = [...regionTitle.children];
  new IntersectionObserver(([entry]) =>
    words.forEach((word, i) => {
      word.getAnimations().forEach((a) => a.cancel());
      if (entry.isIntersecting)
        word.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 500,
          delay: i * 300,
          fill: "forwards",
        });
    }),
  ).observe(regionTitle);
}

// Photos on tour cards: "Tour name": "file in images"
const tourPhotos = {
  "Maasai Mara Explorer": "maasai-mara.jpg",
  "Amboseli & Kilimanjaro": "amboseli.jpg",
};
function addTourPhotos() {
  document.querySelectorAll(".tour-card").forEach((card) => {
    const file = tourPhotos[card.querySelector("h3")?.textContent.trim()];
    const frame = card.querySelector(".mini-slider");
    if (!file || !frame || frame.querySelector(".tour-photo")) return;
    const img = document.createElement("img");
    img.className = "tour-photo";
    img.src = "images/" + file;
    img.alt = card.querySelector("h3").textContent.trim();
    img.style.cssText =
      "position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 70%;z-index:1";
    frame.style.position = "relative";
    frame
      .querySelectorAll(".slide-control, .photo-label, [class*=count]")
      .forEach((e) => (e.style.display = "none"));
    frame.append(img);
  });
}
new MutationObserver(addTourPhotos).observe(document.body, {
  childList: true,
  subtree: true,
});
window.addEventListener("load", addTourPhotos);
