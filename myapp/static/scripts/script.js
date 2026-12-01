// JavaScript to move the image using keyboard
const img = document.getElementById('movable-image');

// Set initial position
let x = 50;
let y = 50;

// Function to handle keyboard input
document.addEventListener('keydown', (event) => {
    const key = event.key; // Get the pressed key

    const step = 10; // How many pixels to move

    // Move based on the arrow keys
    switch (key) {
        case 'ArrowUp':
            y -= step; // Move up
            break;
        case 'ArrowDown':
            y += step; // Move down
            break;
        case 'ArrowLeft':
            x -= step; // Move left
            break;
        case 'ArrowRight':
            x += step; // Move right
            break;
        default:
            break;
    }

    // Set the new position of the image
    img.style.top = y + 'px';
    img.style.left = x + 'px';
});
