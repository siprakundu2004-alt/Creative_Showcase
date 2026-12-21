// Gallery Module
class Gallery {
    constructor() {
        this.images = [];
        this.currentPage = 1;
        this.imagesPerPage = 20;
        this.init();
    }

    async init() {
        await this.loadImages();
        this.renderGallery();
        this.setupEventListeners();
    }

    async loadImages() {
        // Mock data for demonstration
        const mockImages = [
            { id: 1, title: "Sunset Dreams", user: "artist1", likes: 42, url: "https://picsum.photos/seed/1/400/500" },
            { id: 2, title: "Ocean Waves", user: "artist2", likes: 28, url: "https://picsum.photos/seed/2/500/400" },
            { id: 3, title: "Mountain Peak", user: "artist3", likes: 35, url: "https://picsum.photos/seed/3/400/600" },
            { id: 4, title: "Forest Path", user: "artist4", likes: 19, url: "https://picsum.photos/seed/4/600/400" },
            { id: 5, title: "Urban Lights", user: "artist5", likes: 56, url: "https://picsum.photos/seed/5/450/550" },
            { id: 6, title: "Desert Sunrise", user: "artist6", likes: 31, url: "https://picsum.photos/seed/6/550/450" },
            { id: 7, title: "Abstract Colors", user: "artist7", likes: 47, url: "https://picsum.photos/seed/7/400/450" },
            { id: 8, title: "Winter Magic", user: "artist8", likes: 23, url: "https://picsum.photos/seed/8/450/400" },
            { id: 9, title: "Spring Blossoms", user: "artist9", likes: 39, url: "https://picsum.photos/seed/9/500/500" },
            { id: 10, title: "Summer Vibes", user: "artist10", likes: 44, url: "https://picsum.photos/seed/10/600/500" },
        ];

        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 500));
        
        this.images = mockImages;
    }

    renderGallery() {
        const gallery = document.getElementById('mosaic-gallery');
        if (!gallery) return;

        gallery.innerHTML = '';

        const startIndex = (this.currentPage - 1) * this.imagesPerPage;
        const endIndex = startIndex + this.imagesPerPage;
        const pageImages = this.images.slice(startIndex, endIndex);

        pageImages.forEach(image => {
            const imageElement = this.createImageCard(image);
            gallery.appendChild(imageElement);
        });
    }

    createImageCard(image) {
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

        div.addEventListener('click', () => {
            this.viewImage(image);
        });

        return div;
    }

    viewImage(image) {
        // In a real app, this would open a modal or navigate to image detail page
        alert(`Viewing: ${image.title}\nBy: @${image.user}\nLikes: ${image.likes}`);
    }

    setupEventListeners() {
        const loadMoreBtn = document.getElementById('load-more');
        if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', () => this.loadMore());
        }
    }

    async loadMore() {
        this.currentPage++;
        await this.loadImages();
        this.renderGallery();
        
        // Check if we've loaded all images
        const loadMoreBtn = document.getElementById('load-more');
        if (this.currentPage * this.imagesPerPage >= this.images.length) {
            loadMoreBtn.style.display = 'none';
        }
    }
}

// Initialize gallery when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.gallery = new Gallery();
});