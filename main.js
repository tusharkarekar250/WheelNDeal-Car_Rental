// Wait for the DOM to be fully loaded before running any scripts
document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. UNIVERSAL LOGIC (Mobile Menu) ---
    // This runs on every page
    const menuIcon = document.querySelector(".menu-icon");
    const navbar = document.querySelector(".navbar");

    if (menuIcon && navbar) {
        // A. Toggle menu on icon click
        menuIcon.onclick = () => {
            menuIcon.classList.toggle("move");
            navbar.classList.toggle("active");
        };

        // B. Close menu when clicking outside of it
        document.addEventListener('click', (e) => {
            if (!navbar.contains(e.target) && !menuIcon.contains(e.target) && navbar.classList.contains('active')) {
                menuIcon.classList.remove("move");
                navbar.classList.remove("active");
            }
        });

        // C. Close menu on scroll
        window.addEventListener('scroll', () => {
            if (navbar.classList.contains('active')) {
                menuIcon.classList.remove("move");
                navbar.classList.remove("active");
            }
        });
    }

    // --- 2. LOGIN PAGE LOGIC ---
    // We check if the login container exists before running login scripts
    const loginContainer = document.getElementById('login-container');
    
    if (loginContainer) {
        // A. Login/Register Toggle Logic
        const registerBtn = document.getElementById('register');
        const loginBtn = document.getElementById('login');
        const mobileRegisterLink = document.getElementById('mobileRegisterLink');
        const mobileLoginLink = document.getElementById('mobileLoginLink');

        registerBtn?.addEventListener('click', () => {
            loginContainer.classList.add("active");
        });

        loginBtn?.addEventListener('click', () => {
            loginContainer.classList.remove("active");
        });
        
        mobileRegisterLink?.addEventListener('click', (e) => {
            e.preventDefault(); 
            loginContainer.classList.add("active");
        });

        mobileLoginLink?.addEventListener('click', (e) => {
            e.preventDefault(); 
            loginContainer.classList.remove("active");
        });

        // B. Sign-In Form (Demo) Validation
        const signInForm = document.getElementById('signInForm');
        signInForm?.addEventListener("submit", function(event) {
            event.preventDefault(); 
            const email = document.getElementById('signInEmail').value;
            const password = document.getElementById('signInPassword').value;

            if (email.trim() === '' || password.trim() === '') {
                alert('Please fill in both email and password.');
            } else {
                console.log('Sign-in successful!');
                window.location.href = "index.html";
            }
        });

        // C. Sign-Up Form (Demo) Validation
        const signUpForm = document.getElementById('signUpForm');
        signUpForm?.addEventListener("submit", function(event) {
            event.preventDefault(); 
            const name = document.getElementById('signUpName').value;
            const email = document.getElementById('signUpEmail').value;
            const password = document.getElementById('signUpPassword').value;

            if (name.trim() === '' || email.trim() === '' || password.trim() === '') {
                alert('Please fill in all the required fields to sign up.');
            } else {
                console.log('Sign-up successful!');
                window.location.href = "index.html";
            }
        });
    }

    // --- 3. CONTACT PAGE LOGIC ---
    // We check if the contact form exists before running its script
    const contactForm = document.getElementById('supportForm');

    if (contactForm) {
        const statusMessage = document.getElementById('statusMessage');
        const submitBtn = contactForm.querySelector('.submit-btn');

        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const data = new FormData(contactForm);
            const action = contactForm.action;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Submitting...';
            statusMessage.style.display = 'none';

            try {
                const response = await fetch(action, {
                    method: 'POST',
                    body: data,
                    headers: { 'Accept': 'application/json' }
                });

                if (response.ok) {
                    contactForm.reset();
                    statusMessage.textContent = 'Thanks! Your message has been sent successfully.';
                    statusMessage.className = 'status-message success';
                    statusMessage.style.display = 'block';
                } else {
                    throw new Error('Form submission failed.');
                }
            } catch (error) {
                console.error('Submission Error:', error);
                statusMessage.textContent = 'Oops! There was a problem. Please try again.';
                statusMessage.className = 'status-message error';
                statusMessage.style.display = 'block';
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = 'Submit Request <i class="fa-solid fa-paper-plane"></i>';
            }
        });
    }

});