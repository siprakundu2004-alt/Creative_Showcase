// Mosaic Layout Module
class MosaicLayout {
    constructor() {
        this.container = document.querySelector('.mosaic-gallery');
        this.images = [];
        this.init();
    }

    async init() {
        await this.loadImages();
        this.createMosaic();
        this.setupEventListeners();
    }

    async loadImages() {
        // Mock data - in real app, this would be from an API
        const mockImages = Array.from({ length: 12 }, (_, i) => ({
            id: i + 1,
            title: `Artwork ${i + 1}`,
            user: `artist${i + 1}`,
            url: `https://picsum.photos/seed/${i + 1}/${300 + Math.random() * 200}/${400 + Math.random() * 200}`,
            likes: Math.floor(Math.random() * 100)
        }));

        await new Promise(resolve => setTimeout(resolve, 300));
        this.images = mockImages;
    }

    createMosaic() {
        if (!this.container) return;

        this.container.innerHTML = '';
        
        this.images.forEach(image => {
            const item = this.createMosaicItem(image);
            this.container.appendChild(item);
        });

        // Apply masonry effect
        this.applyMasonry();
    }

    createMosaicItem(image) {
        const div = document.createElement('div');
        div.className = 'mosaic-item';
        div.innerHTML = `
            <img src="${image.url}" alt="${image.title}" loading="lazy">
            <div class="mosaic-info">
                <div class="mosaic-user">
                    <div class="user-avatar">${image.user.charAt(0).toUpperCase()}</div>
                    <span class="user-name">@${image.user}</span>
                </div>
                <div class="mosaic-title">${image.title}</div>
                <div class="mosaic-likes">❤️ ${image.likes} likes</div>
            </div>
        `;

        return div;
    }

    applyMasonry() {
        if (!this.container) return;

        // Reset column count based on screen size
        const screenWidth = window.innerWidth;
        let columns = 4;

        if (screenWidth <= 768) columns = 2;
        if (screenWidth <= 480) columns = 1;

        this.container.style.columns = columns.toString();
    }

    setupEventListeners() {
        window.addEventListener('resize', () => {
            this.applyMasonry();
        });
    }
}

// Public Profile Handler
class PublicProfile {
    constructor() {
        this.username = this.getUsernameFromURL();
        this.init();
    }

    getUsernameFromURL() {
        // In a real app, this would come from the URL path
        // For demo, we'll use a query parameter or default
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get('username') || 'demoartist';
    }

    async init() {
        await this.loadPublicProfile();
        this.loadPublicGallery();
        this.setupEventListeners();
    }

    async loadPublicProfile() {
        // Mock profile data
        const profileData = {
            username: this.username,
            bio: "Digital artist passionate about creating beautiful memories",
            imagesCount: 8,
            followers: 124,
            following: 56
        };

        // Update UI
        document.getElementById('public-username').textContent = `@${profileData.username}`;
        document.getElementById('public-user-bio').textContent = profileData.bio;
        document.getElementById('public-image-count').textContent = profileData.imagesCount;
        document.getElementById('public-follower-count').textContent = profileData.followers;
        document.getElementById('public-following-count').textContent = profileData.following;
        
        // Update avatar
        const avatar = document.getElementById('public-user-avatar');
        if (avatar) {
            avatar.textContent = this.username.charAt(0).toUpperCase();
        }
    }

    loadPublicGallery() {
        // Mock gallery data
        const gallery = document.getElementById('public-gallery');
        const emptyGallery = document.getElementById('empty-public-gallery');
        
        if (!gallery || !emptyGallery) return;

        // Generate mock images
        const mockImages = Array.from({ length: 8 }, (_, i) => ({
            id: i + 1,
            title: `Artwork ${i + 1}`,
            url: `https://picsum.photos/seed/${i + 100}/${300 + Math.random() * 200}/${400 + Math.random() * 200}`,
            likes: Math.floor(Math.random() * 100)
        }));

        if (mockImages.length === 0) {
            emptyGallery.classList.remove('hidden');
            return;
        }

        emptyGallery.classList.add('hidden');
        gallery.innerHTML = '';

        mockImages.forEach(image => {
            const item = this.createGalleryItem(image);
            gallery.appendChild(item);
        });
    }

    createGalleryItem(image) {
        const div = document.createElement('div');
        div.className = 'mosaic-item';
        div.innerHTML = `
            <img src="${image.url}" alt="${image.title}" loading="lazy">
            <div class="mosaic-info">
                <div class="mosaic-title">${image.title}</div>
                <div class="mosaic-likes">❤️ ${image.likes} likes</div>
            </div>
        `;
        return div;
    }

    setupEventListeners() {
        const followBtn = document.getElementById('follow-btn');
        if (followBtn) {
            followBtn.addEventListener('click', () => {
                this.toggleFollow();
            });
        }
    }

    toggleFollow() {
        const btn = document.getElementById('follow-btn');
        const isFollowing = btn.textContent === 'Following';
        
        if (isFollowing) {
            btn.textContent = 'Follow';
            btn.classList.remove('btn-secondary');
            btn.classList.add('btn-primary');
        } else {
            btn.textContent = 'Following';
            btn.classList.remove('btn-primary');
            btn.classList.add('btn-secondary');
        }
    }
}

// Initialize based on current page
document.addEventListener('DOMContentLoaded', () => {
    // Initialize mosaic on gallery pages
    if (document.querySelector('.mosaic-gallery')) {
        window.mosaic = new MosaicLayout();
    }
    
    // Initialize public profile if on public profile page
    if (document.getElementById('public-username')) {
        window.publicProfile = new PublicProfile();
    }
});