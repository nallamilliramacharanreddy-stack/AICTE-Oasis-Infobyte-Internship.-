// Auth Toggle and Validation
const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.getElementById('container');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const modal = document.getElementById('success-modal');
const modalTitle = document.getElementById('modal-title');
const modalMessage = document.getElementById('modal-message');

signUpButton.addEventListener('click', () => {
    container.classList.add("right-panel-active");
});

signInButton.addEventListener('click', () => {
    container.classList.remove("right-panel-active");
});

// Mock login logic
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    
    // Simulate successful login
    showModal("Welcome Back!", `Successfully logged in as ${email}`);
});

// Mock signup logic
signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('signup-name').value;
    
    // Simulate successful registration
    showModal("Success!", `Account created for ${name}. You can now sign in.`);
});

function showModal(title, msg) {
    modalTitle.textContent = title;
    modalMessage.textContent = msg;
    modal.style.display = 'flex';
}

function closeModal() {
    modal.style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}
