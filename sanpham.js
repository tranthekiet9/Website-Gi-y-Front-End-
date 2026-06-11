document.addEventListener('DOMContentLoaded', () => {
    const thumbnails = document.querySelectorAll('.thumbnail');
    const mainImage = document.getElementById('main-image');

    thumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('mouseover', () => {
            const fullImageSrc = thumbnail.getAttribute('data-full');
            mainImage.src = fullImageSrc;
        });
    });
});

function increaseQuantity() {
    var quantity = parseInt(document.getElementById('quantity').value);
    quantity = quantity + 1;
    document.getElementById('quantity').value = quantity;
}

function decreaseQuantity() {
    var quantity = parseInt(document.getElementById('quantity').value);
    quantity = quantity - 1;
    if (quantity < 1) {
        quantity = 1;
    }
    document.getElementById('quantity').value = quantity;
}