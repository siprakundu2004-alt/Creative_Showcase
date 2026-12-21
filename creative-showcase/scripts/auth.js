// Authentication Module
class Auth {
    constructor() {
        this.currentUser = JSON.parse(localStorage.getItem('currentUser'));
        this.init();
    }

    init() {
        this.updateUI();
        this.setupEventListeners();
    }

    updateUI() {
        const authButtons = document.getElementById('auth-buttons');
        const userMenu = document.getElementById('user-menu');
        
        if (authButtons && userMenu) {
            if (this.currentUser) {
                authButtons.classList.add('hidden');
                userMenu.classList.remove('hidden');
            } else {
                authButtons.classList.remove('hidden');
                userMenu.classList.add('hidden');
            }
        }
    }

    setupEventListeners() {
        // Login form
        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }

        // Signup form
        const signupForm = document.getElementById('signup-form');
        if (signupForm) {
            signupForm.addEventListener('submit', (e) => this.handleSignup(e));
        }

        // Logout button
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.logout());
        }
    }

    async handleLogin(e) {
        e.preventDefault();
        
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        const errorElement = document.getElementById('form-error');

        // Basic validation
        if (!email || !password) {
            this.showError(errorElement, 'Please fill in all fields');
            return;
        }

        try {
            // Simulate API call
            await this.simulateApiCall();
            
            // For demo purposes, create a mock user
            this.currentUser = {
                id: 1,
                username: email.split('@')[0],
                email: email,
                avatar: this.generateAvatar(email.split('@')[0])
            };
            
            localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
            
            // Redirect to profile page
            window.location.href = 'profile.html';
        } catch (error) {
            this.showError(errorElement, 'Invalid email or password');
        }
    }

    async handleSignup(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        const formError = document.getElementById('form-error');
        const successMessage = document.getElementById('success-message');

        // Validation
        if (!username || !email || !password || !confirmPassword) {
            this.showError(formError, 'Please fill in all fields');
            return;
        }

        if (password !== confirmPassword) {
            this.showError(formError, 'Passwords do not match');
            return;
        }

        if (password.length < 8) {
            this.showError(formError, 'Password must be at least 8 characters');
            return;
        }

        try {
            // Simulate API call
            await this.simulateApiCall();
            
            // Create mock user
            this.currentUser = {
                id: Date.now(),
                username: username,
                email: email,
                avatar: this.generateAvatar(username)
            };
            
            localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
            
            // Show success message
            if (successMessage) {
                successMessage.textContent = 'Account created successfully!';
                successMessage.classList.remove('hidden');
                formError.classList.add('hidden');
                
                // Redirect after delay
                setTimeout(() => {
                    window.location.href = 'profile.html';
                }, 1500);
            }
        } catch (error) {
            this.showError(formError, 'Error creating account. Please try again.');
        }
    }

    logout() {
        localStorage.removeItem('currentUser');
        this.currentUser = null;
        this.updateUI();
        window.location.href = '../index.html';
    }

    showError(element, message) {
        if (element) {
            element.textContent = message;
            element.classList.remove('hidden');
        }
    }

    generateAvatar(username) {
        // Generate initials for avatar
        const initials = username
            .split(' ')
            .map(name => name[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
        
        return initials;
    }

    simulateApiCall() {
        return new Promise((resolve) => {
            setTimeout(resolve, 1000);
        });
    }

    isAuthenticated() {
        return !!this.currentUser;
    }

    getCurrentUser() {
        return this.currentUser;
    }
}

// Initialize auth when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.auth = new Auth();
});