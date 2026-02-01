// =========================================
// SPOTLIGHT EFFECT (MOUSE TRACKING)
// =========================================
const cards = document.querySelectorAll('.card');

document.addEventListener('mousemove', (e) => {
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Set CSS variables for the glow effect
        card.style.setProperty('--x', `${x}px`);
        card.style.setProperty('--y', `${y}px`);
    });
});

// =========================================
// LIVE TIME DISPLAY
// =========================================
function updateTime() {
    const timeDisplay = document.getElementById('localTime');
    if (timeDisplay) {
        const now = new Date();
        // Format: HH:MM:SS
        const timeString = now.toLocaleTimeString('en-US', {
            hour12: false,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        timeDisplay.textContent = timeString;
    }
}

setInterval(updateTime, 1000);
updateTime(); // Initial call

// =========================================
// MAGNETIC BUTTONS
// =========================================
const buttons = document.querySelectorAll('.btn-magnetic');

buttons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        // Move button slightly towards cursor
        btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });

    btn.addEventListener('mouseleave', () => {
        // Reset position
        btn.style.transform = 'translate(0, 0)';
    });
});

// =========================================
// 3D TILT EFFECT FOR CARDS (Optional Juice)
// =========================================
cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        if (window.innerWidth < 768) return; // Disable on mobile

        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -2; // Max rotation deg
        const rotateY = ((x - centerX) / centerX) * 2;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });
});
