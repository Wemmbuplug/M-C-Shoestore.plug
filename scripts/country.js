// Country and shoe sizes. To add a country, add one line here: [name, size system].
const COUNTRIES = {
  ZA: ["South Africa", "SA"],
  GB: ["the United Kingdom", "UK"],
  US: ["the United States", "US"],
  DE: ["Germany", "EU"],
  FR: ["France", "EU"],
  NL: ["the Netherlands", "EU"],
};

// Conversions from UK sizes, matching the tables on the size guide
const EU_ADULT = { 3: 35.5, 4: 37, 5: 38, 6: 39.5, 7: 40.5, 8: 42, 9: 43, 10: 44.5, 11: 46, 12: 47, 13: 48 };
const EU_KIDS = { 6: 23, 7: 24, 8: 25.5, 9: 27, 10: 28, 11: 30, 12: 31, 13: 32 };

const MC = (() => {
  let code = "ZA";
  try { code = localStorage.getItem("country") || code; } catch {}
  if (!COUNTRIES[code]) code = "ZA";
  const [name, system] = COUNTRIES[code];

  function size(uk, { kids = false, women = false } = {}) {
    const n = Number(uk);
    if (system === "EU") return `EU ${(kids ? EU_KIDS : EU_ADULT)[n] ?? n}`;
    if (system === "US") return `US ${n + (women ? 2 : 1)}`;
    return `${system} ${n}`;
  }

  function save(newCode) {
    try { localStorage.setItem("country", newCode); } catch {}
  }

  return { code, name, system, size, save };
})();

document.querySelectorAll("[data-country]").forEach((el) => (el.textContent = MC.name));

// Size drop-downs: change what is shown, but keep the UK value that gets saved
document.querySelectorAll(".prod select").forEach((select) => {
  const who = select.closest(".prod").dataset.who;
  [...select.options].forEach((option) => {
    const uk = option.value.match(/^UK (\d+)/)?.[1];
    if (!uk) return;
    option.value = `UK ${uk}`;
    option.textContent = MC.size(uk, { kids: who === "kids", women: who === "women" });
  });
});
document.querySelectorAll(".size-button").forEach((b) => (b.textContent = MC.size(b.dataset.uk).slice(3)));
document.querySelectorAll("#size option").forEach((o) => o.value && (o.textContent = MC.size(o.value)));
const sizeLabel = document.querySelector('label[for="size"]');
if (sizeLabel && document.getElementById("contact-form")) sizeLabel.textContent = `Shoe size (${MC.system})`;
document.querySelectorAll("#adults th:first-child, #kids th:first-child").forEach((th) => {
  th.textContent = MC.system === "SA" || MC.system === "UK" ? `${MC.system} size` : "UK size";
});

// Country picker: in the sign-up form, and at the bottom of every page
const options = Object.entries(COUNTRIES).map(([key, [label]]) => new Option(label.replace(/^the /, ""), key, false, key === MC.code));
document.querySelectorAll("[data-countries]").forEach((s) => s.append(...options.map((o) => o.cloneNode(true))));
if (!document.querySelector("[data-countries]")) {
  const label = document.createElement("label");
  const picker = document.createElement("select");
  label.style.cssText = "display:block;text-align:center;padding:12px";
  picker.append(...options);
  picker.value = MC.code;
  picker.onchange = () => { MC.save(picker.value); location.reload(); };
  label.append("Country: ", picker);
  document.body.append(label);
}
