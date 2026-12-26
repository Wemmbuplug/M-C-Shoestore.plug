document.querySelectorAll(".toggle-password").forEach((btn) => {
    btn.addEventListener("click", () => {
        const input = btn.parentElement.querySelector("input");
        const show = input.type === "password";
        input.type = show ? "text" : "password";
        btn.setAttribute("aria-label", show ? "Hide password" : "Show password");
    });
});
const form = document.querySelector(".login-form");
const note = document.createElement("p");
note.setAttribute("role", "alert");
form.querySelector(".login-button").before(note);
form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const f = Object.fromEntries(new FormData(form));
    const signup = "fullname" in f;
    if (signup && f.password !== f["confirm-password"]) return (note.textContent = "Passwords don't match.");
    try {
        const user = await api(signup ? "/api/signup" : "/api/login", {
            name: f.fullname, email: f.email, password: f.password, country: f.country
        });
        if (user.country) MC.save(user.country);
        location.href = "../index.html";
    }
    catch (e) {
        note.textContent = e.message;
    }
});
