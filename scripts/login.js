<form action="Index.html">
  <input type="submit" value="Go to Another Page">
</form>

const passwordInput = document.getElementById("password");
const togglePassword = document.querySelector(".toggle-password");

togglePassword.addEventListener("click", function () {

    const isPassword = passwordInput.type === "password";

    passwordInput.type = isPassword ? "text" : "password";

    togglePassword.setAttribute(
        "aria-label",
        isPassword ? "Hide password" : "Show password"
    );

    togglePassword.textContent = isPassword ? "◎" : "◉";

});
