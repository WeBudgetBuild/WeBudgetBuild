const cursor = document.getElementById('custom-cursor');

// Move cursor with slight delay for smoothness
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Cursor Grow Effect on specific targets
const hoverTargets = document.querySelectorAll('.hover-target, button, a, input, select, textarea');

hoverTargets.forEach(target => {
    target.addEventListener('mouseenter', () => {
        cursor.classList.add('cursor-grow');
    });
    target.addEventListener('mouseleave', () => {
        cursor.classList.remove('cursor-grow');
    });
});

// Modal Controls
function openModal() {
    document.getElementById("contactModal").style.display = "block";
    document.body.style.overflow = "hidden"; // Prevent scrolling
}

function closeModal() {
    document.getElementById("contactModal").style.display = "none";
    document.body.style.overflow = "auto";
}

// Close modal if user clicks outside
window.onclick = function(event) {
    let modal = document.getElementById("contactModal");
    if (event.target == modal) {
        closeModal();
    }
}