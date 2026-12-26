// Applies ?type= and ?size= from the address bar to the All shoes page
const query = new URLSearchParams(location.search);
const wantedType = query.get("type");
const wantedSize = query.get("size");

if (wantedType) {
  document.getElementById("type").value = wantedType;
  document.getElementById("type").dispatchEvent(new Event("change"));
}

if (wantedSize) {
  // The size finder offers adult sizes, so children's shoes are left out
  document.querySelectorAll(".prod").forEach((card) => {
    const select = card.querySelector("select");
    const fits = card.dataset.who !== "kids" && [...select.options].some((o) => o.value === `UK ${wantedSize}`);
    if (fits) select.value = `UK ${wantedSize}`;
    else {
      items.splice(items.indexOf(card), 1);
      card.remove();
    }
  });
  const note = document.getElementById("size-note");
  note.innerHTML = 'Showing adult shoes in your size. <a href="shop.html">Show all sizes</a>';
  update();
}
