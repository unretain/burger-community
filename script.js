// ===== MOBILE MENU TOGGLE =====
const hamburger = document.querySelector('.nav-hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-menu a');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
});

mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// ===== SCROLL FADE-IN ANIMATIONS =====
const fadeElements = document.querySelectorAll('.fade-in');

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

fadeElements.forEach(el => fadeObserver.observe(el));

// ===== NUMBER COUNTER ANIMATION =====
const statNumbers = document.querySelectorAll('.stat-number');

const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = parseInt(entry.target.getAttribute('data-target'));
            animateNumber(entry.target, target);
            countObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.5
});

function animateNumber(element, target) {
    const duration = 2000;
    const start = 0;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Apple's signature easing
        const easeOut = 1 - Math.pow(1 - progress, 3);

        const current = Math.floor(start + (target - start) * easeOut);
        element.textContent = current;

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

statNumbers.forEach(num => countObserver.observe(num));

// ===== SMOOTH SCROLL FOR NAV LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navHeight = 48;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== NAV BACKGROUND ON SCROLL =====
const nav = document.querySelector('.nav');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Could add additional nav effects here if needed

    lastScroll = currentScroll;
});

// ===== ZOINBASE APP FOLDER =====
const zoinbaseTrigger = document.querySelector('.zoinbase-trigger');
const appFolder = document.getElementById('appFolder');
const appFolderClose = document.querySelector('.app-folder-close');
const openFullscreenBtn = document.getElementById('openFullscreen');
const fullscreenViewer = document.getElementById('fullscreenViewer');
const closeFullscreenBtn = document.getElementById('closeFullscreen');

const zoinbaseTriggerMobile = document.querySelector('.zoinbase-trigger-mobile');

// Open app folder
zoinbaseTrigger.addEventListener('click', (e) => {
    e.preventDefault();
    appFolder.classList.add('active');
    document.body.style.overflow = 'hidden';
});

// Open app folder (mobile)
if (zoinbaseTriggerMobile) {
    zoinbaseTriggerMobile.addEventListener('click', (e) => {
        e.preventDefault();
        mobileMenu.classList.remove('active');
        hamburger.classList.remove('active');
        appFolder.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
}

// Close app folder
appFolderClose.addEventListener('click', () => {
    appFolder.classList.remove('active');
    document.body.style.overflow = '';
});

// Close on overlay click
appFolder.addEventListener('click', (e) => {
    if (e.target === appFolder) {
        appFolder.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Open fullscreen viewer
openFullscreenBtn.addEventListener('click', () => {
    appFolder.classList.remove('active');
    fullscreenViewer.classList.add('active');
});

// Close fullscreen viewer
closeFullscreenBtn.addEventListener('click', () => {
    fullscreenViewer.classList.remove('active');
    document.body.style.overflow = '';
});

// Close fullscreen on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (fullscreenViewer.classList.contains('active')) {
            fullscreenViewer.classList.remove('active');
            document.body.style.overflow = '';
        } else if (appFolder.classList.contains('active')) {
            appFolder.classList.remove('active');
            document.body.style.overflow = '';
        } else if (mapsOverlay && mapsOverlay.classList.contains('active')) {
            mapsOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
});

// ===== BURGER FINDER MAP =====
const mapsOverlay = document.getElementById('mapsOverlay');
const closeMapsBtn = document.getElementById('closeMaps');
const findBurgerBtn = document.querySelector('.cta-button');

// Mapbox setup
mapboxgl.accessToken = 'pk.eyJ1Ijoic2Rmc2Rmc2RmYWFzZCIsImEiOiJjbWw5MTRndG4wYzRoM2ZwdHkyYnR4NnIwIn0.gci1yPXkkEPe4PkwyjmcNg';

let map = null;
let mapInitialized = false;

// Burger locations worldwide
const burgerLocations = [
    // North America
    { lng: -73.9857, lat: 40.7484 },
    { lng: -118.2437, lat: 34.0522 },
    { lng: -122.4194, lat: 37.7749 },
    { lng: -87.6298, lat: 41.8781 },
    { lng: -95.3698, lat: 29.7604 },
    { lng: -112.0740, lat: 33.4484 },
    { lng: -122.3321, lat: 47.6062 },
    { lng: -80.1918, lat: 25.7617 },
    { lng: -104.9903, lat: 39.7392 },
    { lng: -71.0589, lat: 42.3601 },
    { lng: -79.3832, lat: 43.6532 },
    { lng: -123.1207, lat: 49.2827 },
    { lng: -99.1332, lat: 19.4326 },
    { lng: -106.4850, lat: 31.7619 },
    // Europe
    { lng: -0.1276, lat: 51.5074 },
    { lng: 2.3522, lat: 48.8566 },
    { lng: 13.4050, lat: 52.5200 },
    { lng: -3.7038, lat: 40.4168 },
    { lng: 12.4964, lat: 41.9028 },
    { lng: 4.9041, lat: 52.3676 },
    { lng: 18.0686, lat: 59.3293 },
    { lng: 16.3738, lat: 48.2082 },
    { lng: 21.0122, lat: 52.2297 },
    { lng: 14.4378, lat: 50.0755 },
    { lng: -9.1393, lat: 38.7223 },
    { lng: 10.7522, lat: 59.9139 },
    // Asia
    { lng: 139.6917, lat: 35.6895 },
    { lng: 121.4737, lat: 31.2304 },
    { lng: 116.4074, lat: 39.9042 },
    { lng: 126.9780, lat: 37.5665 },
    { lng: 114.1694, lat: 22.3193 },
    { lng: 103.8198, lat: 1.3521 },
    { lng: 100.5018, lat: 13.7563 },
    { lng: 106.8456, lat: -6.2088 },
    { lng: 77.2090, lat: 28.6139 },
    { lng: 72.8777, lat: 19.0760 },
    { lng: 55.2708, lat: 25.2048 },
    // Australia & Oceania
    { lng: 151.2093, lat: -33.8688 },
    { lng: 144.9631, lat: -37.8136 },
    { lng: 153.0251, lat: -27.4698 },
    { lng: 174.7633, lat: -36.8485 },
    { lng: 115.8605, lat: -31.9505 },
    // South America
    { lng: -43.1729, lat: -22.9068 },
    { lng: -46.6333, lat: -23.5505 },
    { lng: -58.3816, lat: -34.6037 },
    { lng: -70.6693, lat: -33.4489 },
    { lng: -77.0428, lat: -12.0464 },
    { lng: -74.0721, lat: 4.7110 },
    // Africa
    { lng: 18.4241, lat: -33.9249 },
    { lng: 31.2357, lat: 30.0444 },
    { lng: 36.8219, lat: -1.2921 },
    { lng: 3.3792, lat: 6.5244 },
    { lng: -7.6114, lat: 33.5731 },
    // More random spots
    { lng: -157.8583, lat: 21.3069 },
    { lng: -149.4500, lat: -17.6509 },
    { lng: 28.9784, lat: 41.0082 },
    { lng: 37.6173, lat: 55.7558 },
    { lng: -3.1883, lat: 55.9533 },
    { lng: 8.5417, lat: 47.3769 },
    { lng: -6.2603, lat: 53.3498 },
    { lng: 24.9384, lat: 60.1699 },
    { lng: 19.0402, lat: 47.4979 },
    { lng: 23.3219, lat: 42.6977 }
];

function initMap() {
    if (mapInitialized) return;

    map = new mapboxgl.Map({
        container: 'burgerMap',
        style: {
            version: 8,
            sources: {
                'osm': {
                    type: 'raster',
                    tiles: [
                        'https://api.mapbox.com/styles/v1/mapbox/light-v11/tiles/{z}/{x}/{y}?access_token=' + mapboxgl.accessToken
                    ],
                    tileSize: 512
                }
            },
            layers: [{
                id: 'osm-tiles',
                type: 'raster',
                source: 'osm',
                minzoom: 0,
                maxzoom: 22
            }]
        },
        center: [0, 20],
        zoom: 2,
        attributionControl: false
    });

    map.on('load', () => {
        // Add burger markers
        burgerLocations.forEach((location, index) => {
            const el = document.createElement('div');
            el.className = 'burger-marker';
            el.innerHTML = `<img src="download (3).png" alt="Burger">`;
            el.style.animationDelay = `${index * 0.1}s`;

            new mapboxgl.Marker(el)
                .setLngLat([location.lng, location.lat])
                .addTo(map);
        });

    });

    mapInitialized = true;
}

// Open maps
if (findBurgerBtn) {
    findBurgerBtn.addEventListener('click', (e) => {
        e.preventDefault();
        mapsOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        setTimeout(initMap, 100);
    });
}

// Hero find burger link
const heroFindBurger = document.getElementById('heroFindBurger');
if (heroFindBurger) {
    heroFindBurger.addEventListener('click', (e) => {
        e.preventDefault();
        mapsOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        setTimeout(initMap, 100);
    });
}

// Close maps
if (closeMapsBtn) {
    closeMapsBtn.addEventListener('click', () => {
        mapsOverlay.classList.remove('active');
        document.body.style.overflow = '';
    });
}

// ===== PHANTOM WALLET CONNECTION =====
const connectWalletBtns = document.querySelectorAll('.connect-wallet');

connectWalletBtns.forEach(btn => {
    btn.addEventListener('click', async (e) => {
        e.preventDefault();

        // Check if Phantom is installed
        const provider = window.phantom?.solana;

        if (provider?.isPhantom) {
            try {
                const resp = await provider.connect();
                console.log('Connected:', resp.publicKey.toString());
                showNotification('Phantom Wallet', 'Connected successfully', resp.publicKey.toString().slice(0, 8) + '...');
            } catch (err) {
                console.error('Connection failed:', err);
            }
        } else {
            // Open Phantom website if not installed
            window.open('https://phantom.app/', '_blank');
        }
    });
});

// ===== iOS NOTIFICATION SYSTEM =====
const iosNotification = document.getElementById('iosNotification');

function showNotification(app, title, body) {
    const notifApp = iosNotification.querySelector('.notification-app');
    const notifTitle = iosNotification.querySelector('.notification-title');
    const notifBody = iosNotification.querySelector('.notification-body');

    notifApp.textContent = app;
    notifTitle.textContent = title;
    notifBody.textContent = body;

    iosNotification.classList.add('active');

    // Haptic feedback if supported
    if (navigator.vibrate) navigator.vibrate(10);

    // Auto dismiss after 4 seconds
    setTimeout(() => {
        iosNotification.classList.remove('active');
    }, 4000);
}

// Tap to dismiss notification
iosNotification.addEventListener('click', () => {
    iosNotification.classList.remove('active');
});

// ===== INDIA VPN TRIGGER =====
const indiaVpnTriggers = document.querySelectorAll('.india-vpn-trigger');

indiaVpnTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
        e.preventDefault();

        // Close mobile menu if open
        if (mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            hamburger.classList.remove('active');
            document.body.style.overflow = '';
        }

        showNotification('VPN', 'Connected to India VPN', 'Your connection is now secure');
    });
});
