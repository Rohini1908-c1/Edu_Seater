function showRegister() {
    document.getElementById('login-form').classList.add('hidden');
    document.getElementById('register-form').classList.remove('hidden');
}

function showLogin() {
    document.getElementById('register-form').classList.add('hidden');
    document.getElementById('login-form').classList.remove('hidden');
}

// Help Button Toggle with Smooth Animation
const helpBtn = document.getElementById('help-btn');
const emailContainer = document.getElementById('email-container');

helpBtn.addEventListener('click', () => {
    if (emailContainer.classList.contains('show')) {
        emailContainer.classList.remove('show');
        emailContainer.classList.add('hide');
        setTimeout(() => {
            emailContainer.style.display = 'none';
        }, 300); // Matches animation duration
    } else {
        emailContainer.style.display = 'block';
        setTimeout(() => {
            emailContainer.classList.remove('hide');
            emailContainer.classList.add('show');
        }, 10);
    }
});
