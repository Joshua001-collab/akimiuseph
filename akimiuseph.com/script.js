/* ============================================
   AKIMIUSEPH CONSORTIUM LIMITED
   Premium Marine Services Website - JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {

    // ============================================
    // LOADING SCREEN
    // ============================================
    const loadingScreen = document.getElementById('loading-screen');

    window.addEventListener('load', function() {
        setTimeout(function() {
            if (loadingScreen) {
                loadingScreen.classList.add('hidden');
            }
        }, 800);
    });

    // ============================================
    // STICKY NAVIGATION
    // ============================================
    const navbar = document.getElementById('navbar');

    function handleScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on load

    // ============================================
    // MOBILE NAVIGATION
    // ============================================
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const mobileOverlay = document.getElementById('mobile-overlay');
    const navLinks = document.querySelectorAll('.nav-link');

    function toggleMobileMenu() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        mobileOverlay.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    }

    function closeMobileMenu() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        mobileOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }

    if (mobileOverlay) {
        mobileOverlay.addEventListener('click', closeMobileMenu);
    }

    navLinks.forEach(function(link) {
        link.addEventListener('click', closeMobileMenu);
    });

    // ============================================
    // ACTIVE NAVIGATION HIGHLIGHTING
    // ============================================
    const sections = document.querySelectorAll('section[id]');

    function highlightNav() {
        const scrollY = window.scrollY + 100;

        sections.forEach(function(section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(function(link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNav);
    highlightNav(); // Check on load

    // ============================================
    // SCROLL REVEAL ANIMATIONS
    // ============================================
    const scrollRevealElements = document.querySelectorAll('.scroll-reveal');

    function revealOnScroll() {
        scrollRevealElements.forEach(function(element) {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            const revealPoint = 100;

            if (elementTop < windowHeight - revealPoint) {
                element.classList.add('revealed');
            }
        });
    }

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Check on load

    // ============================================
    // BACK TO TOP BUTTON
    // ============================================
    const backToTop = document.getElementById('back-to-top');

    function toggleBackToTop() {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }

    if (backToTop) {
        window.addEventListener('scroll', toggleBackToTop);
        backToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ============================================
    // CONTACT FORM VALIDATION
    // ============================================
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');
    const formSuccess = document.getElementById('form-success');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Clear previous errors
            document.querySelectorAll('.form-error').forEach(function(el) {
                el.textContent = '';
            });

            let isValid = true;

            // Validate Name
            const nameInput = document.getElementById('name');
            const nameError = document.getElementById('name-error');
            if (!nameInput.value.trim()) {
                nameError.textContent = 'Please enter your full name.';
                isValid = false;
            } else if (nameInput.value.trim().length < 2) {
                nameError.textContent = 'Name must be at least 2 characters.';
                isValid = false;
            }

            // Validate Email
            const emailInput = document.getElementById('email');
            const emailError = document.getElementById('email-error');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailInput.value.trim()) {
                emailError.textContent = 'Please enter your email address.';
                isValid = false;
            } else if (!emailRegex.test(emailInput.value.trim())) {
                emailError.textContent = 'Please enter a valid email address.';
                isValid = false;
            }

            // Validate Subject
            const subjectInput = document.getElementById('subject');
            const subjectError = document.getElementById('subject-error');
            if (!subjectInput.value.trim()) {
                subjectError.textContent = 'Please enter a subject.';
                isValid = false;
            }

            // Validate Message
            const messageInput = document.getElementById('message');
            const messageError = document.getElementById('message-error');
            if (!messageInput.value.trim()) {
                messageError.textContent = 'Please enter your message.';
                isValid = false;
            } else if (messageInput.value.trim().length < 10) {
                messageError.textContent = 'Message must be at least 10 characters.';
                isValid = false;
            }

            if (isValid) {
                // Show loading state
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<span>Sending...</span>';

                // Simulate form submission
                setTimeout(function() {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<span>Send Message</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>';

                    // Show success message
                    formSuccess.classList.add('show');

                    // Reset form
                    contactForm.reset();

                    // Hide success message after 5 seconds
                    setTimeout(function() {
                        formSuccess.classList.remove('show');
                    }, 5000);
                }, 1500);
            }
        });
    }

    // ============================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // PARALLAX EFFECT FOR HERO IMAGE
    // ============================================
    const heroImage = document.querySelector('.hero-image');

    function parallaxHero() {
        if (heroImage && window.innerWidth > 768) {
            const scrolled = window.scrollY;
            const rate = scrolled * 0.3;
            heroImage.style.transform = 'translateY(' + rate + 'px)';
        }
    }

    window.addEventListener('scroll', parallaxHero);

    // ============================================
    // NAVBAR LINK HOVER EFFECT (underline animation)
    // ============================================
    navLinks.forEach(function(link) {
        link.addEventListener('mouseenter', function() {
            if (!this.classList.contains('active')) {
                this.style.color = 'var(--color-gold)';
            }
        });

        link.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                if (!navbar.classList.contains('scrolled')) {
                    this.style.color = 'rgba(255, 255, 255, 0.9)';
                } else {
                    this.style.color = 'var(--color-navy)';
                }
            }
        });
    });

    // ============================================
    // COUNTER ANIMATION FOR STATS
    // ============================================
    function animateCounter(element, target, suffix) {
        let current = 0;
        const increment = target / 60;
        const timer = setInterval(function() {
            current += increment;
            if (current >= target) {
                element.textContent = target + suffix;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current) + suffix;
            }
        }, 25);
    }

    const statNumbers = document.querySelectorAll('.stat-number');
    let statsAnimated = false;

    function checkStatsAnimation() {
        if (statsAnimated) return;

        const heroSection = document.querySelector('.hero');
        if (heroSection) {
            const rect = heroSection.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                statsAnimated = true;
                statNumbers.forEach(function(stat) {
                    const text = stat.textContent;
                    const num = parseInt(text);
                    const suffix = text.replace(/\d+/, '');
                    if (!isNaN(num)) {
                        stat.textContent = '0' + suffix;
                        setTimeout(function() {
                            animateCounter(stat, num, suffix);
                        }, 1000);
                    }
                });
            }
        }
    }

    window.addEventListener('scroll', checkStatsAnimation);
    checkStatsAnimation(); // Check on load

    // ============================================
    // SERVICE CARD INTERACTION ENHANCEMENT
    // ============================================
    const serviceCards = document.querySelectorAll('.service-card');

    serviceCards.forEach(function(card) {
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });

        card.addEventListener('mouseleave', function() {
            setTimeout(function() {
                card.style.zIndex = '1';
            }, 300);
        });
    });

    // ============================================
    // WHY CARD INTERACTION
    // ============================================
    const whyCards = document.querySelectorAll('.why-card');

    whyCards.forEach(function(card) {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.why-icon-wrapper');
            if (icon) {
                icon.style.transform = 'scale(1.1)';
                icon.style.transition = 'transform 0.3s ease';
            }
        });

        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.why-icon-wrapper');
            if (icon) {
                icon.style.transform = 'scale(1)';
            }
        });
    });

    // ============================================
    // FORM INPUT FOCUS EFFECTS
    // ============================================
    const formInputs = document.querySelectorAll('.form-group input, .form-group textarea, .form-group select');

    formInputs.forEach(function(input) {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });

        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });

    // ============================================
    // NAVBAR LOGO CLICK - SCROLL TO TOP
    // ============================================
    const logoLink = document.querySelector('.nav-logo');
    if (logoLink) {
        logoLink.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ============================================
    // FOOTER LOGO CLICK - SCROLL TO TOP
    // ============================================
    const footerLogo = document.querySelector('.footer-logo');
    if (footerLogo) {
        footerLogo.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ============================================
    // PERFORMANCE: THROTTLE SCROLL EVENTS
    // ============================================
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(function() {
                    inThrottle = false;
                }, limit);
            }
        };
    }

    // Re-attach throttled scroll listeners
    window.removeEventListener('scroll', handleScroll);
    window.addEventListener('scroll', throttle(handleScroll, 16));

    window.removeEventListener('scroll', highlightNav);
    window.addEventListener('scroll', throttle(highlightNav, 50));

    window.removeEventListener('scroll', revealOnScroll);
    window.addEventListener('scroll', throttle(revealOnScroll, 50));

    window.removeEventListener('scroll', toggleBackToTop);
    window.addEventListener('scroll', throttle(toggleBackToTop, 50));

    window.removeEventListener('scroll', parallaxHero);
    window.addEventListener('scroll', throttle(parallaxHero, 16));

    window.removeEventListener('scroll', checkStatsAnimation);
    window.addEventListener('scroll', throttle(checkStatsAnimation, 100));

    console.log('Akimiuseph Consortium Limited website loaded successfully.');
});
