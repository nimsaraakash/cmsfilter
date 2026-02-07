(function () {
  const norm = (s) => (s || "").trim().toLowerCase();

  function getSelectedValue(select) {
    // Use selected option value; fallback to text if needed
    const opt = select.options && select.selectedIndex >= 0
      ? select.options[select.selectedIndex]
      : null;
    const v = select.value || (opt ? opt.value : "");
    return norm(v);
  }

  function applyFilter() {
    const select = document.querySelector(".js-industry-filter");
    if (!select) return;

    const selected = getSelectedValue(select);

    const cards = Array.from(document.querySelectorAll(".js-howto-card"));
    let visible = 0;

    cards.forEach((card) => {
      const industryEl = card.querySelector(".js-howto-industry");
      const industry = norm(industryEl ? industryEl.textContent : "");

      const show = !selected || industry === selected;
      card.style.display = show ? "" : "none";
      if (show) visible++;
    });

    const empty = document.querySelector(".js-howto-empty");
    if (empty) empty.style.display = visible === 0 ? "" : "none";
  }

  function init() {
    const select = document.querySelector(".js-industry-filter");
    if (!select) return;

    // Apply once on load
    applyFilter();

    // Apply on change
    select.addEventListener("change", applyFilter);

    // In case Webflow CMS re-renders / animations delay DOM
    setTimeout(applyFilter, 250);
    setTimeout(applyFilter, 1000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
