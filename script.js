const appData = {
    looks: [
        {
            title: "Midnight Aurora",
            image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1920&auto=format&fit=crop",
            accent: "#00b7af"
        },
        {
            title: "Golden Hour",
            image: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=1920&auto=format&fit=crop",
            accent: "#c5a059"
        },
        {
            title: "Silk Petal",
            image: "https://images.unsplash.com/photo-1481325544412-f995839403d8?q=80&w=1920&auto=format&fit=crop",
            accent: "#e07a5f"
        }
    ],
    products: [
        {
            category: "Lipstick",
            name: "Velvet Aurora",
            desc: "Metallic teal with silk-matte finish.",
            price: "$32.00",
            image: "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?q=80&w=400&auto=format&fit=crop"
        },
        {
            category: "Palette",
            name: "Gilded Dusk",
            desc: "12 high-pigment celestial shades.",
            price: "$54.00",
            image: "https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?q=80&w=400&auto=format&fit=crop"
        },
        {
            category: "Skin",
            name: "Hydra-Glow",
            desc: "Weightless serum with pearl particles.",
            price: "$48.00",
            image: "https://images.unsplash.com/photo-1599733594230-6b823276abcc?q=80&w=400&auto=format&fit=crop"
        }
    ],
    tips: [
        "Apply metallic shades with a damp brush for maximum brilliance.",
        "Use a fan brush for a subtle, ethereal highlight on cheekbones.",
        "Blend foundation from the center of the face outward for a natural finish.",
        "Set cream products with a translucent powder to prevent creasing."
    ]
};

let currentIndex = 0;
const cycleInterval = 10000; // 10 seconds
let startTime = Date.now();

function updateDisplay() {
    const look = appData.looks[currentIndex % appData.looks.length];
    const product = appData.products[currentIndex % appData.products.length];
    const tip = appData.tips[currentIndex % appData.tips.length];

    // Update Hero
    const heroImage = document.querySelector('.hero-image');
    const lookTitle = document.querySelector('.look-title');
    const labelAccent = document.querySelector('.label-accent');

    // Smooth transition
    heroImage.style.opacity = 0.5;
    setTimeout(() => {
        heroImage.src = look.image;
        heroImage.style.opacity = 1;
        lookTitle.innerText = look.title;
        labelAccent.style.backgroundColor = look.accent;
        document.documentElement.style.setProperty('--primary', look.accent);
    }, 500);

    // Update Product Module
    const productModule = document.querySelector('.product-module');
    productModule.classList.remove('active');

    setTimeout(() => {
        document.querySelector('.category').innerText = product.category;
        document.querySelector('.product-name').innerText = product.name;
        document.querySelector('.description').innerText = product.desc;
        document.querySelector('.price').innerText = product.price;
        document.querySelector('.product-image img').src = product.image;
        productModule.classList.add('active');
    }, 500);

    // Update Tip
    document.getElementById('dynamic-tip').innerText = tip;

    currentIndex++;
    startTime = Date.now();
}

function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    document.getElementById('current-time').innerText = timeString;
}

function updateProgress() {
    const now = Date.now();
    const elapsed = now - startTime;
    const progress = Math.min((elapsed / cycleInterval) * 100, 100);
    document.querySelector('.progress-fill').style.width = `${progress}%`;

    if (elapsed >= cycleInterval) {
        updateDisplay();
    }

    requestAnimationFrame(updateProgress);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Set initial state
    updateDisplay();
    updateClock();
    setInterval(updateClock, 1000);
    // Start progress loop
    updateProgress();
});
