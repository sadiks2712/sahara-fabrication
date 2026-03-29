// ============================================================
// EMAILJS CONFIGURATION — Fill these in after signing up at
// https://www.emailjs.com (it's free, no backend needed)
// ============================================================
const EMAILJS_PUBLIC_KEY  = '7Tln06aUcpTM4zjuW';
const EMAILJS_SERVICE_ID  = 'service_ztjjhcw';
const EMAILJS_TEMPLATE_ID = 'template_y3s8vxe';
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header');
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const contactPageForm = document.getElementById('contact-page-form');
    const leadForm = document.getElementById('lead-form');

    // Init EmailJS
    if (typeof emailjs !== 'undefined') {
        emailjs.init(EMAILJS_PUBLIC_KEY);
    }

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

    // ── Real EmailJS Form Submission ──────────────────────────────
    const sendEmail = (form) => {
        if (!form) return;

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerText;

            btn.innerText = 'Sending...';
            btn.disabled = true;

            try {
                // Collect all named fields into a template params object
                const formData = new FormData(form);
                const templateParams = {};
                formData.forEach((value, key) => { templateParams[key] = value; });

                // Combine first + last name into 'name' to match EmailJS template variable
                const first = templateParams.first_name || '';
                const last  = templateParams.last_name  || '';
                templateParams.name  = `${first} ${last}`.trim();
                templateParams.email = templateParams.from_email || '';

                await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams);

                btn.innerText = '✓ Message Sent!';
                btn.style.background = '#22c55e';

                setTimeout(() => {
                    form.reset();
                    btn.innerText = originalText;
                    btn.disabled = false;
                    btn.style.background = '';
                }, 3000);

            } catch (error) {
                console.error('EmailJS error:', error);
                btn.innerText = '✗ Failed — Try Again';
                btn.style.background = '#ef4444';
                btn.disabled = false;
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.style.background = '';
                }, 3000);
            }
        });
    };

    sendEmail(contactPageForm);
    sendEmail(leadForm);
    // ─────────────────────────────────────────────────────────────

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

