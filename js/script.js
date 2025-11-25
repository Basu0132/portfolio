// Mobile menu functionality
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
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

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimized scroll event handlers
const optimizedScrollHandler = debounce(() => {
    // Scroll to top button visibility
    const scrollToTopBtn = document.getElementById('scrollToTop');
    if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.add('show');
    } else {
        scrollToTopBtn.classList.remove('show');
    }
    
    // Active section highlighting
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}, 10);

window.addEventListener('scroll', optimizedScrollHandler);

// Dark/Light Mode Toggle
const themeToggle = document.getElementById('themeToggle');
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

// Check for saved theme or prefered scheme
function getCurrentTheme() {
    let theme = window.localStorage.getItem('theme');
    // If theme not saved, check system preference
    if (!theme) {
        theme = prefersDarkScheme.matches ? 'dark' : 'light';
    }
    return theme;
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('theme', theme);
    
    // Update button appearance based on theme
    if (theme === 'dark') {
        themeToggle.style.justifyContent = 'flex-end';
        themeToggle.style.background = '#334155';
    } else {
        themeToggle.style.justifyContent = 'flex-start';
        themeToggle.style.background = '#e2e8f0';
    }
}

// Initialize theme
setTheme(getCurrentTheme());

// Toggle theme on button click
themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
});

// Listen for system theme changes
prefersDarkScheme.addEventListener('change', (e) => {
    if (!window.localStorage.getItem('theme')) {
        setTheme(e.matches ? 'dark' : 'light');
    }
});

// Scroll to Top Functionality
const scrollToTopBtn = document.getElementById('scrollToTop');

// Scroll to top when clicked
scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Animate skills when scrolled into view
function animateSkills() {
    const skills = document.querySelectorAll('.skill');
    const skillsSection = document.getElementById('about');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skills.forEach(skill => {
                    const skillLevel = skill.getAttribute('data-skill');
                    skill.style.setProperty('--skill-level', `${skillLevel}%`);
                    skill.classList.add('animate');
                });
            }
        });
    }, { threshold: 0.5 });
    
    if (skillsSection) {
        observer.observe(skillsSection);
    }
}

// Initialize skills animation
animateSkills();

// Contact Form Validation and Handling
const contactForm = document.getElementById('contactForm');
const submitBtn = contactForm ? contactForm.querySelector('.submit-btn') : null;
const formMessage = document.getElementById('formMessage');

// Validation functions
function validateName(name) {
    const nameRegex = /^[a-zA-Z\s]{2,50}$/;
    return nameRegex.test(name.trim());
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
}

function validateMessage(message) {
    return message.trim().length >= 10;
}

// Show error function
function showError(field, message) {
    const formGroup = field.closest('.form-group');
    const errorElement = formGroup.querySelector('.error-message');
    
    formGroup.classList.add('error');
    errorElement.textContent = message;
}

// Clear error function
function clearError(field) {
    const formGroup = field.closest('.form-group');
    const errorElement = formGroup.querySelector('.error-message');
    
    formGroup.classList.remove('error');
    errorElement.textContent = '';
}

// Real-time validation
if (contactForm) {
    contactForm.addEventListener('input', (e) => {
        const field = e.target;
        
        switch(field.id) {
            case 'name':
                if (!validateName(field.value)) {
                    showError(field, 'Please enter a valid name (2-50 characters, letters only)');
                } else {
                    clearError(field);
                }
                break;
                
            case 'email':
                if (!validateEmail(field.value)) {
                    showError(field, 'Please enter a valid email address');
                } else {
                    clearError(field);
                }
                break;
                
            case 'message':
                if (!validateMessage(field.value)) {
                    showError(field, 'Message must be at least 10 characters long');
                } else {
                    clearError(field);
                }
                break;
        }
    });

    // Form submission
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Validate all fields
        let isValid = true;
        
        if (!validateName(name)) {
            showError(document.getElementById('name'), 'Please enter a valid name');
            isValid = false;
        }
        
        if (!validateEmail(email)) {
            showError(document.getElementById('email'), 'Please enter a valid email address');
            isValid = false;
        }
        
        if (!validateMessage(message)) {
            showError(document.getElementById('message'), 'Message must be at least 10 characters long');
            isValid = false;
        }
        
        if (!isValid) {
            showFormMessage('Please fix the errors above', 'error');
            return;
        }
        
        // Show loading state
        submitBtn.disabled = true;
        submitBtn.classList.add('loading');
        
        try {
            // Simulate form submission (replace with actual form submission)
            await simulateFormSubmission(formData);
            
            showFormMessage('Thank you! Your message has been sent successfully.', 'success');
            contactForm.reset();
            
        } catch (error) {
            showFormMessage('Sorry, there was an error sending your message. Please try again.', 'error');
        } finally {
            // Hide loading state
            submitBtn.disabled = false;
            submitBtn.classList.remove('loading');
        }
    });
}

// Simulate form submission (replace with actual backend integration)
function simulateFormSubmission(formData) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate random success/failure for demo
            const isSuccess = Math.random() > 0.2;
            
            if (isSuccess) {
                console.log('Form data:', Object.fromEntries(formData));
                resolve();
            } else {
                reject(new Error('Network error'));
            }
        }, 2000);
    });
}

// Show form message
function showFormMessage(message, type) {
    if (formMessage) {
        formMessage.textContent = message;
        formMessage.className = `form-message ${type}`;
        
        // Auto-hide success message after 5 seconds
        if (type === 'success') {
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        }
    }
}

// View My Work button functionality
document.querySelector('.cta-button').addEventListener('click', () => {
    document.getElementById('projects').scrollIntoView({
        behavior: 'smooth'
    });
});

// Lazy loading for images (if you add real images later)
document.addEventListener('DOMContentLoaded', function() {
    const lazyImages = [].slice.call(document.querySelectorAll('img.lazy'));
    
    if ('IntersectionObserver' in window) {
        const lazyImageObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const lazyImage = entry.target;
                    lazyImage.src = lazyImage.dataset.src;
                    lazyImage.classList.remove('lazy');
                    lazyImageObserver.unobserve(lazyImage);
                }
            });
        });
        
        lazyImages.forEach(function(lazyImage) {
            lazyImageObserver.observe(lazyImage);
        });
    }
});

// Enhanced error handling
window.addEventListener('error', function(e) {
    console.error('Error occurred:', e.error);
});

// Service Worker registration for PWA (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(error) {
                console.log('ServiceWorker registration failed: ', error);
            });
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Portfolio website loaded successfully!');
});