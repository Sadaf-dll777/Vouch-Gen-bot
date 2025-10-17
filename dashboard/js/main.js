
// Input animations
const inputs = document.querySelectorAll(".input");

function addcl() {
    let parent = this.parentNode.parentNode;
    parent.classList.add("focus");
}

function remcl() {
    let parent = this.parentNode.parentNode;
    if (this.value == "") {
        parent.classList.remove("focus");
    }
}

inputs.forEach(input => {
    input.addEventListener("focus", addcl);
    input.addEventListener("blur", remcl);
});

// Floating heart animation
document.addEventListener('DOMContentLoaded', function() {
    const floatingHeart = document.querySelector('.floating-heart');
    if (floatingHeart) {
        floatingHeart.addEventListener('click', () => {
            const tooltip = floatingHeart.querySelector('.tooltip');
            if (tooltip) {
                tooltip.style.display = tooltip.style.display === 'block' ? 'none' : 'block';
            }
        });
    }
});
