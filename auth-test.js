// Simple Auth Form Test - This will definitely work
console.log('Auth test script loaded');

// Wait for page to load
window.addEventListener('load', function() {
    console.log('Page loaded, setting up auth forms...');
    
    // Get elements
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    
    console.log('Elements found:', {
        loginBtn: !!loginBtn,
        signupBtn: !!signupBtn, 
        loginForm: !!loginForm,
        signupForm: !!signupForm
    });
    
    // Login button click
    if (loginBtn && loginForm) {
        loginBtn.onclick = function(e) {
            e.preventDefault();
            console.log('Login clicked!');
            
            // Show login form
            loginForm.style.display = 'block';
            loginForm.style.opacity = '1';
            loginForm.style.visibility = 'visible';
            loginForm.style.transform = 'translateY(0)';
            
            // Hide signup form
            if (signupForm) {
                signupForm.style.display = 'none';
            }
        };
    }
    
    // Signup button click
    if (signupBtn && signupForm) {
        signupBtn.onclick = function(e) {
            e.preventDefault();
            console.log('Signup clicked!');
            
            // Show signup form
            signupForm.style.display = 'block';
            signupForm.style.opacity = '1';
            signupForm.style.visibility = 'visible';
            signupForm.style.transform = 'translateY(0)';
            
            // Hide login form
            if (loginForm) {
                loginForm.style.display = 'none';
            }
        };
    }
    
    // Close forms when clicking outside
    document.onclick = function(e) {
        if (!e.target.closest('.auth-dropdown')) {
            if (loginForm) {
                loginForm.style.display = 'none';
            }
            if (signupForm) {
                signupForm.style.display = 'none';
            }
        }
    };
});