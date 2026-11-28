// Show / Hide Password

const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", function () {

    if (password.type === "password") {
        password.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        password.type = "password";
        togglePassword.textContent = "Show";
    }

});


// Login Form Validation

const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");
const loginBtn = document.getElementById("loginBtn");
const getting=document.getElementById('m');

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = document.getElementById("email").value;
    const passwordValue = password.value;

    if (email ==="" || passwordValue === "") {

        message.style.color = "#ff6b6b";
        message.textContent = "Please fill in all fields.";

        return;
    }
    else if ((email==='testpage')&&(passwordValue==='pass')){


        loginBtn.textContent = "Logging in...";
        loginBtn.disabled = true;

         message.style.color = "#90ee90";
         message.textContent = "Login form validated successfully!";
         getting.style.color='#90ee90'
         getting.textContent='getting user details ......'
    }
    
    setTimeout(() => {
        loginBtn.textContent = "Login Now";
        loginBtn.disabled = false;
        window.location.href='product.html';
    }, 2000);

});