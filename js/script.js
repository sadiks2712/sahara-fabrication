document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header');
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const leadForm = document.getElementById('lead-form');
    const contactPageForm = document.getElementById('contact-page-form');

    // Sticky Header
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '0.5rem 0';
            header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.4)';
            header.style.background = 'rgba(10, 10, 10, 0.98)';
        } else {
            header.style.padding = '1rem 0';
            header.style.boxShadow = 'none';
            header.style.background = 'rgba(18, 18, 18, 0.95)';
        }
    });

    // Mobile Menu Toggle
    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = menuBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close menu when link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = menuBtn?.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    // Unified Form Submission Handler
    const handleFormSubmit = (form, successMsg) => {
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const btn = form.querySelector('button[type="submit"]');
                const originalText = btn.innerText;

                // Simple loading state
                btn.innerText = 'Sending...';
                btn.disabled = true;

                setTimeout(() => {
                    // Show success state
                    btn.innerText = 'Sent Successfully!';
                    btn.classList.add('btn-success');
                    
                    // Trigger alert (optional)
                    alert(successMsg);

                    // Reset
                    setTimeout(() => {
                        form.reset();
                        btn.innerText = originalText;
                        btn.disabled = false;
                        btn.classList.remove('btn-success');
                    }, 2000);
                }, 1000);
            });
        }
    };

    handleFormSubmit(leadForm, 'Thank you! We will get back to you with a quote soon.');
    handleFormSubmit(contactPageForm, 'Your message has been sent. Sahara Fabrication team will contact you shortly.');

    // Smooth Scrolling for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});
