// Profile Module
class UserProfile {
    constructor() {
        this.user = JSON.parse(localStorage.getItem('currentUser'));
        this.userImages = JSON.parse(localStorage.getItem('userImages')) || [];
        this.init();
    }

    init() {
        this.loadUserData();
        this.renderUserImages();
        this.setupEventListeners();
    }

    loadUserData() {
        if (!this.user) {
            // Redirect to login if not authenticated
            window.location.href = 'pages/login.html';
            return;
        }

        // Update UI with user data
        const usernameDisplay = document.getElementById('username-display');
        const userEmail = document.getElementById('user-email');
        const userAvatar = document.getElementById('user-avatar');
        const imageCount = document.getElementById('image-count');

        if (usernameDisplay) usernameDisplay.textContent = this.user.username;
        if (userEmail) userEmail.textContent = this.user.email;
        if (userAvatar) userAvatar.textContent = this.user.avatar || this.generateAvatar(this.user.username);
        if (imageCount) imageCount.textContent = this.userImages.length;
    }

    generateAvatar(username) {
        const initials = username
            .split(' ')
            .map(name => name[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
        return initials;
    }

    renderUserImages() {
        const gallery = document.getElementById('user-gallery');
        const emptyGallery = document.getElementById('empty-gallery');
        
        if (!gallery || !emptyGallery) return;

        gallery.innerHTML = '';

        if (this.userImages.length === 0) {
            emptyGallery.classList.remove('hidden');
            return;
        }

        emptyGallery.classList.add('hidden');

        this.userImages.forEach((image, index) => {
            const imageCard = this.createImageCard(image, index);
            gallery.appendChild(imageCard);
        });
    }

    createImageCard(image, index) {
        const div = document.createElement('div');
        div.className = 'image-card';
        div.innerHTML = `
            <img src="${image.url}" alt="${image.title}">
            <div class="image-overlay">
                <div class="image-actions">
                    <button class="delete-btn" data-index="${index}">Delete</button>
                </div>
            </div>
        `;

        return div;
    }

    setupEventListeners() {
        // Upload form
        const uploadForm = document.getElementById('upload-form');
        if (uploadForm) {
            uploadForm.addEventListener('submit', (e) => this.handleUpload(e));
        }

        // File input
        const fileInput = document.getElementById('file-input');
        const dropArea = document.getElementById('drop-area');
        
        if (fileInput && dropArea) {
            dropArea.addEventListener('click', () => fileInput.click());
            
            dropArea.addEventListener('dragover', (e) => {
                e.preventDefault();
                dropArea.style.backgroundColor = 'rgba(108, 99, 255, 0.1)';
            });
            
            dropArea.addEventListener('dragleave', () => {
                dropArea.style.backgroundColor = '';
            });
            
            dropArea.addEventListener('drop', (e) => {
                e.preventDefault();
                dropArea.style.backgroundColor = '';
                if (e.dataTransfer.files.length) {
                    fileInput.files = e.dataTransfer.files;
                    this.previewImage(e.dataTransfer.files[0]);
                }
            });
            
            fileInput.addEventListener('change', (e) => {
                if (e.target.files.length) {
                    this.previewImage(e.target.files[0]);
                }
            });
        }

        // Cancel upload
        const cancelBtn = document.getElementById('cancel-upload');
        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => this.resetUploadForm());
        }

        // Delete image buttons
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('delete-btn')) {
                const index = e.target.dataset.index;
                this.deleteImage(index);
            }
        });
    }

    async handleUpload(e) {
        e.preventDefault();
        
        const fileInput = document.getElementById('file-input');
        const title = document.getElementById('image-title').value;
        const description = document.getElementById('image-description').value;
        const tags = document.getElementById('image-tags').value;

        if (!fileInput.files.length) {
            alert('Please select an image to upload');
            return;
        }

        if (!title) {
            alert('Please enter a title for your artwork');
            return;
        }

        try {
            // In a real app, this would upload to a server
            // For demo, we'll create a mock image URL
            const file = fileInput.files[0];
            const imageUrl = URL.createObjectURL(file);

            const newImage = {
                id: Date.now(),
                title: title,
                description: description,
                tags: tags.split(',').map(tag => tag.trim()),
                url: imageUrl,
                timestamp: new Date().toISOString(),
                likes: 0
            };

            // Save to localStorage
            this.userImages.unshift(newImage);
            localStorage.setItem('userImages', JSON.stringify(this.userImages));

            // Update UI
            this.renderUserImages();
            this.updateImageCount();
            
            // Reset form
            this.resetUploadForm();
            
            alert('Image uploaded successfully!');
        } catch (error) {
            console.error('Upload error:', error);
            alert('Error uploading image. Please try again.');
        }
    }

    previewImage(file) {
        // Preview logic would go here
        console.log('Selected file:', file.name);
    }

    resetUploadForm() {
        const form = document.getElementById('upload-form');
        if (form) form.reset();
        
        const fileInput = document.getElementById('file-input');
        if (fileInput) fileInput.value = '';
    }

    deleteImage(index) {
        if (confirm('Are you sure you want to delete this image?')) {
            this.userImages.splice(index, 1);
            localStorage.setItem('userImages', JSON.stringify(this.userImages));
            this.renderUserImages();
            this.updateImageCount();
        }
    }

    updateImageCount() {
        const imageCount = document.getElementById('image-count');
        if (imageCount) {
            imageCount.textContent = this.userImages.length;
        }
    }
}

// Initialize profile when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.userProfile = new UserProfile();
});