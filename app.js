document.addEventListener('DOMContentLoaded', () => {
    // --- Elements ---
    const btnInteract = document.getElementById('btn-interact');
    const btnTheme = document.getElementById('btn-theme');
    const clickCounter = document.getElementById('click-counter');
    const statusText = document.getElementById('status-text');
    const card = document.getElementById('interactive-card');
    const particlesContainer = document.getElementById('particles-container');

    // --- State Variables ---
    let clickCount = 0;
    const statusSequence = [
        "Online",
        "Calibrating...",
        "Optimized",
        "Quantum Lock",
        "Hyperdrive Ready",
        "Singularity Active"
    ];

    // --- Initialize Theme ---
    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeButtonText(savedTheme);

    // --- Theme Switcher Logic ---
    btnTheme.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        // Apply theme attributes
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeButtonText(newTheme);

        // Visual flash overlay for a neat transition effect
        createRippleEffect(btnTheme);
    });

    function updateThemeButtonText(theme) {
        btnTheme.textContent = theme === 'dark' ? 'Warm Ambience' : 'Cyber Ambience';
    }

    // --- Interaction / Click Counter / Sequence Sequence Sequence ---
    btnInteract.addEventListener('click', (e) => {
        // Increment Counter
        clickCount++;
        clickCounter.textContent = clickCount;

        // Change Status message based on clicks
        const statusIndex = Math.min(clickCount, statusSequence.length - 1);
        statusText.textContent = statusSequence[statusIndex];

        // Trigger Ripple/Flash
        createRippleEffect(btnInteract);

        // Spawn Premium Particle Explosion
        spawnParticles(e.clientX, e.clientY);
    });

    // --- Dynamic Particle Explosion ---
    function spawnParticles(x, y) {
        const particleCount = 28;
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            // Random size between 6px and 18px
            const size = Math.random() * 12 + 6;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;

            // Initial positioning at the cursor/button click location
            particle.style.left = `${x - size / 2}px`;
            particle.style.top = `${y - size / 2}px`;

            // Random translation destinations for keyframe (--tx, --ty)
            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 120 + 40;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;
            
            particle.style.setProperty('--tx', `${tx}px`);
            particle.style.setProperty('--ty', `${ty}px`);

            // Append particle
            particlesContainer.appendChild(particle);

            // Clean up particle element after animation completes
            particle.addEventListener('animationend', () => {
                particle.remove();
            });
        }
    }

    // --- Ripple effect helper for buttons ---
    function createRippleEffect(element) {
        // Add dynamic border flash
        element.style.transform = 'scale(0.95)';
        setTimeout(() => {
            element.style.transform = '';
        }, 100);
    }

    // --- Interactive 3D Card Hover Effect ---
    card.addEventListener('mousemove', (e) => {
        const cardRect = card.getBoundingClientRect();
        const cardWidth = cardRect.width;
        const cardHeight = cardRect.height;
        
        // Calculate cursor position relative to the card center (-0.5 to 0.5)
        const mouseX = (e.clientX - cardRect.left) / cardWidth - 0.5;
        const mouseY = (e.clientY - cardRect.top) / cardHeight - 0.5;

        // Apply tilt rotation
        const maxRotation = 8; // degrees
        const rotateX = -mouseY * maxRotation;
        const rotateY = mouseX * maxRotation;

        card.style.transform = `translateY(-5px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        
        // Move the internal card glow dynamic position
        const glow = card.querySelector('.card-glow');
        if (glow) {
            const glowX = (e.clientX - cardRect.left) - 75; // 75 is half glow width
            const glowY = (e.clientY - cardRect.top) - 75;
            glow.style.top = `${glowY}px`;
            glow.style.left = `${glowX}px`;
            glow.style.background = 'radial-gradient(circle, var(--primary-glow) 0%, rgba(0,0,0,0) 80%)';
        }
    });

    card.addEventListener('mouseleave', () => {
        // Reset tilt and glow positioning
        card.style.transform = '';
        const glow = card.querySelector('.card-glow');
        if (glow) {
            glow.style.top = '-50px';
            glow.style.left = '';
            glow.style.right = '-50px';
            glow.style.background = '';
        }
    });
});
