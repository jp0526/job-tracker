//LOGIN PASSWORD EYE FUNCTION
const password = document.getElementById('password');
const eyeButton = document.getElementById('toggle-password');
const eyeOpen = eyeButton.querySelector(".eye-open");
const eyeOff = eyeButton.querySelector(".eye-off");

eyeButton.addEventListener("click", function() {
    if (password.type === "password") {
        password.type = "text";
        eyeOff.style.display = "none";
        eyeOpen.style.display = "block";
    } else {
        password.type = "password";
        eyeOff.style.display = "block";
        eyeOpen.style.display = "none";
    }
});

//Register
const registerDialog = document.getElementById('register-dialog');
const createAccountButton = document.getElementById('open-register');
const closeRegister = document.getElementById('close-register');
const toggleButtons = document.querySelectorAll('.toggle-password');
const registerForm = registerDialog.querySelector('form');
const passwordInput = document.getElementById('user-password');
const confirmPasswordInput = document.getElementById('confirm-password');
const passwordError = document.getElementById('password-error');

createAccountButton.addEventListener('click', function(){
    registerDialog.showModal();
});

toggleButtons.forEach(function(button){
    button.addEventListener('click', function(){
        const targetId = button.dataset.target
        const passwordInput = document.getElementById(targetId)

        const eyeOpen = button.querySelector('.eye-open');
        const eyeClosed = button.querySelector('.eye-closed')

        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            eyeOpen.style.display = 'block';
            eyeClosed.style.display = 'none';
        } else {
            passwordInput.type = 'password';
            eyeOpen.style.display = 'none';
            eyeClosed.style.display = 'block';
        }
    });
});

function checkPasswordMatch() {
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    if (confirmPassword === '') {
        passwordError.textContent = '';
        passwordError.style.display = 'none';
    } 
    else if (password !== confirmPassword) {
        passwordError.textContent = 'Passwords do not match.';
        passwordError.style.display = 'block';
    } 
    else {
        passwordError.textContent = '';
        passwordError.style.display = 'none';
    }
}
passwordInput.addEventListener('input', checkPasswordMatch);
confirmPasswordInput.addEventListener('input', checkPasswordMatch);

registerForm.addEventListener('submit', function(event) {
    if (passwordInput.value !== confirmPasswordInput.value) {
        event.preventDefault();
        checkPasswordMatch();
    }
});

closeRegister.addEventListener('click', function(){
    registerDialog.close();
});

const params = new URLSearchParams(window.location.search);

if (params.get('open_register') === '1') {
    registerDialog.showModal();
}

//Notification animation
const flashMessages = document.querySelectorAll('.login-content .flash.error');

flashMessages.forEach(function(message) {
    setTimeout(function() {
        message.classList.add('fade-out')
        setTimeout(function(){
            message.remove();
        }, 1200);
    }, 4000);
});

//Forgot pass
const openForgotPassword = document.getElementById('open-forgot-password');
const forgotPasswordDialog = document.getElementById('forgot-password-dialog');
const closeForgotPassword = document.getElementById('close-forgot-password');

openForgotPassword.addEventListener('click', function() {
    forgotPasswordDialog.showModal();
});

closeForgotPassword.addEventListener('click', function() {
    forgotPasswordDialog.close();
});