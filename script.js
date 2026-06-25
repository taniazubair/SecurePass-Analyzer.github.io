const passwordInput = document.getElementById("password");
const strengthBar = document.getElementById("strength-bar");
const strengthText = document.getElementById("strength-text");
const toggleBtn = document.getElementById("toggleBtn");
const generateBtn = document.getElementById("generateBtn");

passwordInput.addEventListener("input", checkPassword);

function checkPassword() {

    let password = passwordInput.value;
    let score = 0;

    const checks = {
        length: password.length >= 8,
        uppercase: /[A-Z]/.test(password),
        lowercase: /[a-z]/.test(password),
        number: /[0-9]/.test(password),
        special: /[^A-Za-z0-9]/.test(password)
    };

    for(let key in checks){
        if(checks[key]) score++;

        document.getElementById(key).innerHTML =
            checks[key]
            ? "✅ " + document.getElementById(key).textContent.slice(2)
            : "❌ " + document.getElementById(key).textContent.slice(2);
    }

    if(score <= 2){
        strengthBar.style.width = "33%";
        strengthBar.style.background = "red";
        strengthText.textContent = "Weak Password";
    }
    else if(score <= 4){
        strengthBar.style.width = "66%";
        strengthBar.style.background = "orange";
        strengthText.textContent = "Medium Password";
    }
    else{
        strengthBar.style.width = "100%";
        strengthBar.style.background = "green";
        strengthText.textContent = "Strong Password";
    }

    if(password.length === 0){
        strengthBar.style.width = "0%";
        strengthText.textContent = "Enter a password";
    }
}

toggleBtn.addEventListener("click", () => {
    if(passwordInput.type === "password"){
        passwordInput.type = "text";
        toggleBtn.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        toggleBtn.textContent = "Show";
    }
});

generateBtn.addEventListener("click", () => {
    const chars =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

    let password = "";

    for(let i = 0; i < 12; i++){
        password += chars.charAt(
            Math.floor(Math.random() * chars.length)
        );
    }

    passwordInput.value = password;
    checkPassword();
});