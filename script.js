document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. Mobile Navigation Toggle
    // ----------------------------------------------------
    const mobileMenu = document.getElementById('mobile-menu');
    const navBar = document.querySelector('header nav');
    
    mobileMenu.addEventListener('click', () => {
        // Toggles the 'active' class for the mobile menu visibility
        navBar.classList.toggle('active');
        
        // Optional: Change the icon (e.g., from hamburger to X)
        mobileMenu.textContent = navBar.classList.contains('active') ? '✖' : '☰';
    });
    
    // Close the mobile menu when a link is clicked
    document.querySelectorAll('header nav a').forEach(link => {
        link.addEventListener('click', () => {
            if (navBar.classList.contains('active')) {
                navBar.classList.remove('active');
                mobileMenu.textContent = '☰';
            }
        });
    });

    // ----------------------------------------------------
    // 2. Contact Form Frontend Validation/Feedback
    // Note: This is *not* a functional backend submission.
    // ----------------------------------------------------
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    contactForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Stop the default form submission

        // Basic front-end validation check (modern HTML 'required' handles most)
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (name === "" || email === "" || message === "") {
            formStatus.textContent = "Please fill in all required fields.";
            formStatus.style.color = "red";
            formStatus.style.display = "block";
            return;
        }

        // Simulate a successful submission
        formStatus.textContent = "Thank you for your message! I'll get back to you soon.";
        formStatus.style.color = "green";
        formStatus.style.display = "block";

        // Clear the form after simulated submission
        contactForm.reset();

        // Hide the status message after a few seconds
        setTimeout(() => {
            formStatus.style.display = "none";
        }, 5000);
    });
});