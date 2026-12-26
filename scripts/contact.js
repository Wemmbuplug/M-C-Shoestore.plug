// Change these to your shop's details
const SHOP_EMAIL = "info@example.com";
const SHOP_ADDRESS = "123 Street, City, Country";
// Day 0 is Sunday. Each entry is [opening hour, closing hour]
const HOURS = { 1: [9, 17], 2: [9, 17], 3: [9, 17], 4: [9, 17], 5: [9, 17], 6: [9, 13] };

const $ = (id) => document.getElementById(id);
const form = $("contact-form");
let topic = "Sizing";

// Shoe size options
for (let size = 3; size <= 13; size++) {
    $("size").add(new Option(size, size));
}

// Topic buttons show the fields that matter
document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
        document.querySelectorAll(".chip").forEach((c) => {
            c.classList.toggle("active", c === chip);
            c.setAttribute("aria-pressed", c === chip);
        });
        topic = chip.dataset.topic;
        $("size-field").hidden = topic !== "Sizing";
        $("order-field").hidden = !["Order", "Return"].includes(topic);
    });
});

// Character counter
$("message").addEventListener("input", () => {
    $("count").textContent = $("message").value.length;
});

// Validation
function validate(input) {
    let error = "";
    if (!input.value.trim()) error = "Please fill in this field.";
    else if (!input.validity.valid) error = "Please enter a valid email address.";

    const field = input.closest(".field");
    field.classList.toggle("invalid", error !== "");
    field.querySelector(".error").textContent = error;
    return error === "";
}

const required = [$("name"), $("email"), $("message")];
required.forEach((input) => {
    input.addEventListener("input", () => {
        if (input.closest(".field").classList.contains("invalid")) validate(input);
    });
});

// Opens the visitor's email app with the message filled in
form.addEventListener("submit", (event) => {
    event.preventDefault();
    const allValid = required.map(validate).every(Boolean);
    if (!allValid) {
        $("feedback").textContent = "";
        form.querySelector(".invalid input, .invalid textarea").focus();
        return;
    }

    const lines = [`Name: ${$("name").value.trim()}`, `Email: ${$("email").value.trim()}`];
    if (topic === "Sizing" && $("size").value) lines.push(`Shoe size (UK): ${$("size").value}`);
    if (!$("order-field").hidden && $("order").value) lines.push(`Order number: ${$("order").value}`);
    lines.push("", $("message").value.trim());

    const subject = encodeURIComponent(`${topic} enquiry`);
    const body = encodeURIComponent(lines.join("\n"));
    window.location.href = `mailto:${SHOP_EMAIL}?subject=${subject}&body=${body}`;
    $("feedback").textContent = "Your email app should open. Press send there to finish.";
});

// Copy address
$("copy").addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(SHOP_ADDRESS);
        $("copy").textContent = "Copied!";
    } catch {
        $("copy").textContent = "Couldn't copy, please select the address";
    }
    setTimeout(() => ($("copy").textContent = "Copy address"), 2500);
});

// Open or closed badge, using South African time
function updateStatus() {
    const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Africa/Johannesburg" }));
    const today = HOURS[now.getDay()];
    const open = Boolean(today) && now.getHours() >= today[0] && now.getHours() < today[1];
    $("status").textContent = open ? "Open now" : "Closed now";
    $("status").classList.toggle("open", open);
}

updateStatus();
setInterval(updateStatus, 60000);
$("year").textContent = new Date().getFullYear();
