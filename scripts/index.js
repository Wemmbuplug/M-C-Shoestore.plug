/* =========================================================
           SHOE SIZE SELECTOR
           Lets the customer select one SA shoe size.
        ========================================================= */
        const sizeButtons = document.querySelectorAll(".size-button");
        const showSizeButton = document.getElementById("show-size-button");
        const sizeMessage = document.getElementById("size-message");

        let selectedSize = null;

        sizeButtons.forEach((button) => {
            button.addEventListener("click", () => {
                selectedSize = button.textContent.trim();

                sizeButtons.forEach((sizeButton) => {
                    sizeButton.setAttribute("aria-pressed", "false");
                });

                button.setAttribute("aria-pressed", "true");
                showSizeButton.textContent = `Show shoes in SA ${selectedSize}`;
                sizeMessage.textContent = `SA size ${selectedSize} selected.`;
            });
        });

        showSizeButton.addEventListener("click", (event) => {
            if (!selectedSize) {
                event.preventDefault();
                sizeMessage.textContent = "Please choose your SA shoe size first.";
            }
        });

        /* =========================================================
           NEWSLETTER FORM DEMO
           Connect this form to a mailing-list service or backend
           before using it to collect real email addresses.
        ========================================================= */
        const newsletterForm = document.getElementById("newsletter-form");
        const newsletterMessage = document.getElementById("newsletter-message");

        newsletterForm.addEventListener("submit", (event) => {
            event.preventDefault();

            if (!newsletterForm.checkValidity()) {
                newsletterForm.reportValidity();
                return;
            }

            newsletterMessage.textContent =
                "Your email is valid. Connect a newsletter service to complete sign-up.";
        });