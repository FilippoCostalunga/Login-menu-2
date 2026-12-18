const passwordInput = document.getElementById("password");
const toggleButton = document.getElementById("toggle-password");

toggleButton.addEventListener("click", () => {

    const isHidden = passwordInput.type === "password";

    passwordInput.type = isHidden ? "text" : "password";

    toggleButton.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");

    toggleButton.classList.toggle("active", isHidden);
});
