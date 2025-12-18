// Mobile Menu Toggle Functionality
const mobileToggle = document.querySelector('.mobile-toggle');
const nav = document.querySelector('.nav');

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
        mobileToggle.classList.toggle('active');
    });
}

// Auth Form Toggle Functionality
document.addEventListener('DOMContentLoaded', () => {
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');

    console.log('Auth elements found:', { loginBtn, signupBtn, loginForm, signupForm });

    // Toggle Login Form
    if (loginBtn && loginForm) {
        loginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            console.log('Login button clicked');
            
            // Toggle form visibility
            const isActive = loginForm.classList.contains('active');
            loginForm.classList.toggle('active');
            if (signupForm) signupForm.classList.remove('active');
            
            // Update button states
            loginBtn.classList.toggle('active', !isActive);
            if (signupBtn) signupBtn.classList.remove('active');
        });
    }

    // Toggle Signup Form
    if (signupBtn && signupForm) {
        signupBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            console.log('Signup button clicked');
            
            // Toggle form visibility
            const isActive = signupForm.classList.contains('active');
            signupForm.classList.toggle('active');
            if (loginForm) loginForm.classList.remove('active');
            
            // Update button states
            signupBtn.classList.toggle('active', !isActive);
            if (loginBtn) loginBtn.classList.remove('active');
        });
    }

    // Close forms when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.auth-dropdown')) {
            if (loginForm) {
                loginForm.classList.remove('active');
                loginBtn.classList.remove('active');
            }
            if (signupForm) {
                signupForm.classList.remove('active');
                signupBtn.classList.remove('active');
            }
        }
    });

    // Prevent form closing when clicking inside
    if (loginForm) {
        loginForm.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }

    if (signupForm) {
        signupForm.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }

    // Handle form submissions
    document.querySelectorAll('.auth-form form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formType = form.closest('.login-form') ? 'Login' : 'Sign Up';
            const email = form.querySelector('input[type="email"]').value;
            
            // Simple validation
            if (!email) {
                alert('Please enter your email address.');
                return;
            }
            
            // Simulate form processing
            const submitBtn = form.querySelector('.form-submit');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Processing...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                alert(`${formType} successful! Welcome to FitLife.`);
                form.reset();
                
                // Close the form
                form.closest('.auth-form').classList.remove('active');
                document.querySelectorAll('.auth-btn').forEach(btn => btn.classList.remove('active'));
                
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    });
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add active class to current page link
const currentLocation = window.location.hash;
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
    if (link.getAttribute('href') === currentLocation) {
        link.classList.add('active');
    }
});

// Hero Section Animations
document.addEventListener('DOMContentLoaded', () => {
    // Animate hero elements on load
    const heroBadge = document.querySelector('.hero-badge');
    const heroTitle = document.querySelector('.hero-title');
    const heroDescription = document.querySelector('.hero-description');
    const heroFeatures = document.querySelector('.hero-features');
    const heroButtons = document.querySelector('.hero-buttons');
    const heroStats = document.querySelector('.hero-stats');

    // Add animation classes with delays
    setTimeout(() => {
        if (heroBadge) heroBadge.style.animation = 'slideInUp 1s ease forwards';
    }, 100);

    setTimeout(() => {
        if (heroTitle) heroTitle.style.animation = 'slideInUp 1s ease forwards';
    }, 300);

    setTimeout(() => {
        if (heroDescription) heroDescription.style.animation = 'slideInUp 1s ease forwards';
    }, 500);

    setTimeout(() => {
        if (heroFeatures) heroFeatures.style.animation = 'slideInUp 1s ease forwards';
    }, 700);

    setTimeout(() => {
        if (heroButtons) heroButtons.style.animation = 'slideInUp 1s ease forwards';
    }, 900);

    setTimeout(() => {
        if (heroStats) heroStats.style.animation = 'slideInUp 1s ease forwards';
    }, 1100);
});

// Add scroll effect to hero background
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-background');
    
    if (heroBackground) {
        heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Counter animation for stats
const animateCounters = () => {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent.replace(/[^\d]/g, ''));
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                if (counter.textContent.includes('K')) {
                    counter.textContent = Math.ceil(current) + 'K+';
                } else if (counter.textContent.includes('%')) {
                    counter.textContent = Math.ceil(current) + '%';
                } else {
                    counter.textContent = Math.ceil(current) + '+';
                }
                requestAnimationFrame(updateCounter);
            }
        };
        
        updateCounter();
    });
};

// Trigger counter animation when hero section is visible
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            observer.unobserve(entry.target);
        }
    });
});

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    observer.observe(heroStats);
}

// Fitness Tracker Section Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

// Animate elements when they come into view
const animateOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply animation to fitness tracker elements
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll(
        '.tracker-overview, .user-card, .feature-card, .tracker-cta'
    );
    
    animatedElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease';
        element.style.transitionDelay = `${index * 0.1}s`;
        
        animateOnScroll.observe(element);
    });
});

// User card hover effects
document.querySelectorAll('.user-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Feature card interactions
document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('click', () => {
        // Add a subtle pulse effect when clicked
        card.style.animation = 'pulse 0.6s ease';
        setTimeout(() => {
            card.style.animation = '';
        }, 600);
    });
});

// Smooth scrolling for CTA buttons
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading animation for user registration
document.querySelectorAll('.cta-btn, .btn').forEach(button => {
    button.addEventListener('click', function(e) {
        if (this.getAttribute('href') === '#signup' || this.getAttribute('href') === '#get-started') {
            e.preventDefault();
            
            // Add loading state
            const originalText = this.innerHTML;
            this.innerHTML = '<span>Loading...</span>';
            this.style.pointerEvents = 'none';
            
            // Simulate loading (in real app, this would trigger actual registration)
            setTimeout(() => {
                this.innerHTML = originalText;
                this.style.pointerEvents = 'auto';
                alert('Registration form would open here!');
            }, 1500);
        }
    });
});

// Newsletter Subscription
document.querySelector('.newsletter-btn').addEventListener('click', (e) => {
    e.preventDefault();
    const emailInput = document.querySelector('.newsletter-input');
    const email = emailInput.value.trim();
    
    if (email && email.includes('@')) {
        alert('Thank you for subscribing to our newsletter!');
        emailInput.value = '';
    } else {
        alert('Please enter a valid email address.');
    }
});

// Footer link smooth scrolling
document.querySelectorAll('.footer-links a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Contact Form Functionality
document.querySelector('.contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(e.target);
    const firstName = formData.get('firstName');
    const lastName = formData.get('lastName');
    const email = formData.get('email');
    const userType = formData.get('userType');
    const subject = formData.get('subject');
    const message = formData.get('message');
    
    // Basic validation
    if (!firstName || !lastName || !email || !userType || !subject || !message) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Simulate form submission
    const submitBtn = document.querySelector('.contact-submit-btn');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        alert(`Thank you ${firstName}! Your message has been sent. We'll get back to you within 24 hours.`);
        e.target.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
});

// Enhanced smooth scrolling for all navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        
        if (target) {
            // Close any open dropdowns
            document.querySelectorAll('.dropdown-menu').forEach(menu => {
                menu.style.opacity = '0';
                menu.style.visibility = 'hidden';
            });
            
            // Close auth forms
            document.querySelectorAll('.auth-form').forEach(form => {
                form.classList.remove('active');
            });
            
            // Smooth scroll to target
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add active navigation highlighting
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add animation on scroll for new sections
const observeElements = document.querySelectorAll(
    '.workout-card, .nutrition-card, .equipment-category, .supplement-card, .class-card, .mission-point, .team-member, .contact-method'
);

const animateOnScrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

observeElements.forEach((element, index) => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'all 0.6s ease';
    element.style.transitionDelay = `${index * 0.1}s`;
    
    animateOnScrollObserver.observe(element);
});// Simpl
e test function to manually show forms
window.testForms = function() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    
    if (loginForm) {
        loginForm.classList.add('active');
        console.log('Login form should be visible now');
    }
    
    if (signupForm) {
        signupForm.classList.add('active');
        console.log('Signup form should be visible now');
    }
};

// Auto-test after 2 seconds
setTimeout(() => {
    console.log('Running auto-test...');
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
        console.log('Login button found, simulating click...');
        loginBtn.click();
    }
}, 2000);// New
sletter subscription functionality
document.addEventListener('DOMContentLoaded', function() {
    const newsletterBtn = document.querySelector('.newsletter-btn');
    const newsletterInput = document.querySelector('.newsletter-input');
    
    if (newsletterBtn && newsletterInput) {
        newsletterBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const email = newsletterInput.value.trim();
            
            if (email === '') {
                alert('Please enter your email address.');
                return;
            }
            
            if (!isValidEmail(email)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            // Simulate newsletter subscription
            alert('Thank you for subscribing to our newsletter! You will receive fitness tips and updates.');
            newsletterInput.value = '';
        });
        
        // Allow Enter key to submit
        newsletterInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                newsletterBtn.click();
            }
        });
    }
});

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}// E
nhanced footer link functionality
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for all internal anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add active state to footer links on hover
    document.querySelectorAll('.footer-links a').forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(5px)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
});