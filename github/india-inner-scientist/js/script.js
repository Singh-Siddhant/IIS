/* ============================================================
   India's Inner Scientist — Main Script
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ---- Mobile Nav Toggle ----
    const toggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    if (toggle && navLinks) {
        toggle.addEventListener('click', () => {
            toggle.classList.toggle('active');
            navLinks.classList.toggle('open');
        });

        // Close nav when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                toggle.classList.remove('active');
                navLinks.classList.remove('open');
            });
        });
    }

    // ---- Navbar Scroll Effect ----
    const navbar = document.getElementById('navbar');
    if (navbar && !navbar.classList.contains('scrolled')) {
        const handleScroll = () => {
            if (window.scrollY > 80) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
    }

    // ---- Scroll Animations (Fade In) ----
    const fadeElements = document.querySelectorAll('.fade-in');
    const timelineItems = document.querySelectorAll('.timeline-item');

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.15
    };

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                fadeObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => fadeObserver.observe(el));
    timelineItems.forEach(el => fadeObserver.observe(el));

    // ---- Animated Number Counters ----
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.target, 10);
                animateCounter(el, target);
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => counterObserver.observe(el));

    function animateCounter(el, target) {
        const duration = 2000;
        const startTime = performance.now();
        const startVal = 0;

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(startVal + (target - startVal) * eased);

            if (target >= 1000) {
                el.textContent = current.toLocaleString('en-IN') + '+';
            } else {
                el.textContent = current + (target > 1 ? '+' : '');
            }

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }

    // ---- FAQ Accordion ----
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');

                // Close all
                faqItems.forEach(i => i.classList.remove('active'));

                // Toggle current
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        }
    });

    // ---- Form Handling (Live via Web3Forms) ----
    const queryForm = document.getElementById('queryForm');
    const registerForm = document.getElementById('registerForm');

    if (queryForm) {
        queryForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            if (!validateForm(queryForm)) return;

            const endpoint = queryForm.dataset.endpoint;
            if (!endpoint || endpoint === 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE') {
                showToast('⚠️ Form endpoint not configured. See google-apps-script.js for setup.');
                return;
            }

            const submitBtn = document.getElementById('querySubmitBtn');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';

            try {
                const payload = {
                    name: queryForm.querySelector('[name="name"]').value,
                    email: queryForm.querySelector('[name="email"]').value,
                    topic: queryForm.querySelector('[name="topic"]').value,
                    message: queryForm.querySelector('[name="message"]').value
                };

                const response = await fetch(endpoint, {
                    method: 'POST',
                    mode: 'no-cors',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                // no-cors returns opaque response, so we assume success if no error thrown
                showToast('✅ Message sent successfully! We\'ll get back to you soon.');
                queryForm.reset();
            } catch (error) {
                showToast('❌ Network error. Please try again or email us directly.');
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
            }
        });
    }

    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            if (!validateForm(registerForm)) return;

            const endpoint = registerForm.dataset.endpoint;
            if (!endpoint || endpoint === 'YOUR_REGISTRATION_SCRIPT_URL_HERE') {
                showToast('⚠️ Registration endpoint not configured. See google-apps-script-registration.js for setup.');
                return;
            }

            const submitBtn = registerForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Submitting...';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';

            try {
                const payload = {
                    name: registerForm.querySelector('[name="name"]').value,
                    email: registerForm.querySelector('[name="email"]').value,
                    phone: registerForm.querySelector('[name="phone"]').value,
                    level: registerForm.querySelector('[name="level"]').value,
                    category: registerForm.querySelector('[name="category"]').value,
                    institution: registerForm.querySelector('[name="institution"]').value,
                    project_title: registerForm.querySelector('[name="project_title"]').value,
                    description: registerForm.querySelector('[name="description"]').value
                };

                const response = await fetch(endpoint, {
                    method: 'POST',
                    mode: 'no-cors',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                // no-cors returns opaque response, so we assume success if no error thrown
                showToast('🎉 Registration submitted successfully! We\'ll be in touch soon.');
                registerForm.reset();
            } catch (error) {
                showToast('❌ Network error. Please try again or email us directly.');
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
            }
        });
    }

    function validateForm(form) {
        const required = form.querySelectorAll('[required]');
        let valid = true;

        required.forEach(input => {
            // Reset style
            input.style.borderColor = '';

            if (!input.value.trim()) {
                input.style.borderColor = '#ef4444';
                valid = false;
            }

            // Email validation
            if (input.type === 'email' && input.value.trim()) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(input.value.trim())) {
                    input.style.borderColor = '#ef4444';
                    valid = false;
                }
            }
        });

        if (!valid) {
            showToast('⚠️ Please fill in all required fields correctly.');
        }

        return valid;
    }

    // ---- Toast Notification ----
    const toast = document.getElementById('toast');

    function showToast(message) {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 4000);
    }

    // ---- Smooth Scroll for Hash Links ----
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const href = anchor.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const navHeight = navbar ? navbar.offsetHeight : 0;
                const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;
                window.scrollTo({ top: targetPos, behavior: 'smooth' });
            }
        });
    });

    // ---- Active Link Highlight on Scroll (Home page only) ----
    const sections = document.querySelectorAll('section[id]');
    if (sections.length > 2) {
        const navAnchors = document.querySelectorAll('.navbar-links a:not(.btn)');

        window.addEventListener('scroll', () => {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 150;
                if (window.scrollY >= sectionTop) {
                    current = section.getAttribute('id');
                }
            });

            navAnchors.forEach(a => {
                a.classList.remove('active');
                if (a.getAttribute('href') === '#' + current) {
                    a.classList.add('active');
                }
            });
        }, { passive: true });
    }

});
