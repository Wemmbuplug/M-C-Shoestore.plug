/* =========================================================
           SHOE SIZE SELECTOR
           Lets the customer select one shoe size.
        ========================================================= */
const sizeButtons = document.querySelectorAll(".size-button");
const showSizeButton = document.getElementById("show-size-button");
const sizeMessage = document.getElementById("size-message");
let selectedSize = null;
sizeButtons.forEach((button) => {
    button.addEventListener("click", () => {
        selectedSize = button.dataset.uk;
        sizeButtons.forEach((sizeButton) => {
            sizeButton.setAttribute("aria-pressed", "false");
        });
        button.setAttribute("aria-pressed", "true");
        const label = MC.size(selectedSize);
        showSizeButton.textContent = `Show shoes in ${label}`;
        showSizeButton.href = `pages/shop.html?size=${selectedSize}`;
        sizeMessage.textContent = `${label} selected.`;
    });
});
showSizeButton.addEventListener("click", (event) => {
    if (!selectedSize) {
        event.preventDefault();
        sizeMessage.textContent = "Please choose your shoe size first.";
    }
});
/* =========================================================
           NEWSLETTER FORM DEMO
           Connect this form to a mailing-list service or backend
           before using it to collect real email addresses.
        ========================================================= */
const newsletterForm = document.getElementById("newsletter-form");
const newsletterMessage = document.getElementById("newsletter-message");
newsletterForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!newsletterForm.reportValidity()) return;
    try {
        await api("/api/newsletter", {
            email: newsletterForm.querySelector("input[type=email]").value
        });
        newsletterMessage.textContent = "You're subscribed.";
        newsletterForm.reset();
    }
    catch (e) {
        newsletterMessage.textContent = e.message;
    }
});
// New arrivals come from the server so prices are real
api("/api/products").then((products) => {
    document.querySelector(".product-grid").innerHTML = products.filter((p) => p.new).slice(0, 4).map((p) => `<a class="product-card" href="pages/new.html"><div><h3 class="product-name">${p.name}</h3>
        <span class="product-category">${p.type}</span> <span class="product-price">R${p.price}</span></div></a>`).join("");
});
// Show who is signed in; clicking the account icon then logs out
api("/api/me").then((user) => {
    const link = document.querySelector('[aria-label="Account"]');
    if (!user || !link) return;
    link.title = `Signed in as ${user.name}. Click to log out.`;
    link.setAttribute("aria-label", link.title);
    link.onclick = async (e) => {
        e.preventDefault();
        await api("/api/logout", {
        });
        location.reload();
    }
    ;
});
