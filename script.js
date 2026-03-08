// Form Validation and Handling
document.addEventListener('DOMContentLoaded', function() {
    
    // Login Form Handler
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            const password = this.querySelector('input[type="password"]').value;
            
            if (email && password) {
                alert('Login functionality will be implemented with backend integration.');
                // Here you would typically make an API call to authenticate
            }
        });
    }
    
    // Contact Form Handler
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(this);
            
            alert('Thank you for contacting us! We will get back to you soon.');
            this.reset();
            // Here you would typically send data to a server
        });
    }
    
    // Search Functionality
    const searchInputs = document.querySelectorAll('.search-input');
    searchInputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch(this.value);
            }
        });
    });
    
    const searchButtons = document.querySelectorAll('.search-btn');
    searchButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const input = this.parentElement.querySelector('.search-input');
            if (input) {
                performSearch(input.value);
            }
        });
    });
    
    function performSearch(query) {
        if (query.trim()) {
            alert(`Searching for: ${query}\n\nSearch functionality will be implemented with backend integration.`);
            // Here you would typically make an API call to search
        } else {
            alert('Please enter a search term');
        }
    }
    
    // University Select Handler
    const universitySelects = document.querySelectorAll('.university-select');
    universitySelects.forEach(select => {
        select.addEventListener('change', function() {
            console.log('Selected university:', this.value);
            // Here you would filter content based on university selection
        });
    });
    
    // Download Button Handlers
    const downloadButtons = document.querySelectorAll('.book-card .btn-primary');
    downloadButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            alert('Download functionality will be implemented.\n\nThis will trigger the file download.');
            // Here you would trigger actual file download
        });
    });
    
    // Footer Newsletter Subscription
    const footerSubmitButtons = document.querySelectorAll('.footer-section .btn-secondary');
    footerSubmitButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const input = this.parentElement.querySelector('.footer-input');
            if (input && input.value) {
                if (validateEmail(input.value)) {
                    alert('Thank you for subscribing to our newsletter!');
                    input.value = '';
                } else {
                    alert('Please enter a valid email address');
                }
            } else {
                alert('Please enter your email address');
            }
        });
    });
    
    // Email Validation
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // Smooth Scrolling for Links
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // Active Navigation Highlight
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
    
    // Category Card Click Handlers
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        const btn = card.querySelector('.btn');
        if (btn) {
            btn.addEventListener('click', function() {
                const category = card.querySelector('h3').textContent;
                alert(`Navigating to ${category} section...\n\nThis will show filtered content.`);
                // Here you would navigate to filtered view
            });
        }
    });
    
    // Pagination Handlers
    const pageButtons = document.querySelectorAll('.page-btn');
    pageButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            if (!this.classList.contains('active')) {
                pageButtons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                const pageNum = this.textContent;
                console.log('Navigating to page:', pageNum);
                // Here you would load content for the selected page
                
                // Scroll to top of books section
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Feature Card Hover Effects
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = 'none';
        });
    });
    
    // Mobile Menu Toggle (for future enhancement)
    function createMobileMenu() {
        const navMenu = document.querySelector('.nav-menu');
        if (window.innerWidth <= 768 && navMenu) {
            // Add mobile menu functionality here if needed
            console.log('Mobile view detected');
        }
    }
    
    window.addEventListener('resize', createMobileMenu);
    createMobileMenu();
    
    // Loading Animation (optional)
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.5s';
            document.body.style.opacity = '1';
        }, 100);
    });
    
    // Console welcome message
    console.log('%cKhudkibook', 'font-size: 24px; font-weight: bold; color: #cf5e34;');
    console.log('Welcome to Khudkibook - Your Learning Platform');
    
});

// Utility Functions
function showNotification(message, type = 'info') {
    // Simple notification function
    alert(message);
    // In production, you'd use a proper notification library
}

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

// Export functions for use in other scripts if needed
window.KhudkibookUtils = {
    showNotification,
    debounce
};
